# Operations

How to add lesson videos, change the app, verify it on the live site, and reach the teacher side.
Plain technical notes for whoever works on this next. Nothing here is user-facing.

## What lives where

- **Repo:** `https://github.com/devadoushka222-commits/g9-math`, branch `main`. Public.
- **Live site:** `https://devadoushka222-commits.github.io/g9-math/` (GitHub Pages, served from `main` / repo root).
- **This repo holds the built output**: `index.html`, `main.js`, `main.css`, `sw.js`, `manifest.webmanifest`, `assets/`, `fonts/`, `icons/`.
- **App source:** `app-src/src/` in this repo (React + TypeScript). It is a mirror: the build runs from a sandbox copy at `/downloads/app-v2`, which is a File project (`file-01MACRETJDSMY629P3DYB58130`). If `/downloads/app-v2` is ever missing, recreate it by copying `app-src/src` into `/downloads/app-v2/src` and building again.
- **Tooling:** `/downloads/g9-pwa-tools/` (`export.sh`, `push.sh`, `build.mjs`, `fonts.py`). `/downloads/ops/` holds the admin scripts and the teacher credentials (never commit those).
- **Deep links:** `#/math/N` (1-12), `#/physics/N` (1-10), `#/chemistry/N` (1-6). 28 units.

## Access

The GitHub push uses a fine-grained token stored in the vault as a login item named **GitHub token**. Write it to a file, use it, and it is deleted again by `push.sh`:

```
tools vault write-file --key password --name "GitHub token" --return-channel app_chat --json
# -> {"path":"/home/sandbox/.vault/github-token-2ddc96/password"}
```

It must be written **before every push**: `push.sh` removes the file after use. Do not ask anyone to paste a token or a Cloudflare key in chat; if the token is gone, report it and get a new one through the vault.

The sandbox `tools` box has no `curl`; run network checks in the workspace box.

## Adding a lesson video

Videos live in `assets/video/` in this repo and are served by GitHub Pages.

Naming:

- Arabic (the default every student falls back to): `<subject>-NN.mp4` — `math-01.mp4`, `physics-07.mp4`, `chemistry-02.mp4`.
- French: `<subject>-NN.fr.mp4`. English: `<subject>-NN.en.mp4`. Two-digit numbers, lowercase.
- `subject` is `math`, `physics` or `chemistry`.

Steps for a localized (fr/en) video — **no rebuild, no code change**:

1. Copy the file to `/downloads/g9-pwa/assets/video/<subject>-NN.<lang>.mp4`.
2. Check it: `ffprobe -v error -show_entries format=duration -of csv=p=0 <file>` and confirm 1080x1920.
3. `tools vault write-file ...` (above), then `cd /downloads/g9-pwa && bash /downloads/g9-pwa-tools/push.sh "<what changed>"`.
4. Wait 30-90 s, then confirm the file is live:
   `curl -sS -o /dev/null -w "%{http_code}\n" "https://devadoushka222-commits.github.io/g9-math/assets/video/math-01.fr.mp4?cb=$RANDOM"` → `200`.

Steps for an Arabic video (rare now, all 28 exist): same, plus one line in `app-src/src/videos.ts` under `UNIT_FILES` (`<n>: 'assets/video/<subject>-NN.mp4',`) and a full rebuild (below), because the list of Arabic files is in the bundle.

How the player picks a language: `unitVideoSources()` in `videos.ts` derives the localized path from the Arabic one and returns `[localized, arabic]`. `VideoSlot` in `lesson.tsx` tries the first source and falls back on the video's `error` event. So a unit with no localized file plays Arabic with no broken player, and a localized file starts working the moment it is uploaded — nothing to register.

Batches: one file or one pair at a time is fine. A video push is only a file add plus commit.

## Changing the app (full rebuild)

Needed whenever anything under `app-src/src` changes (text, layout, behaviour). Sequence, in order:

1. Edit `/downloads/app-v2/src/...` (keep `app-src/src` in the repo in sync, and commit it with the change).
2. `tools file build --file-id file-01MACRETJDSMY629P3DYB58130 --operation-id "op-$(date +%s)" --path /downloads/app-v2 --json` → take `.previewUrl` (must be `SUCCEEDED`).
3. `tools cloud_browser_scheduler acquire --task-description "build" --url <previewUrl> --json` → `lease_id`, `tab_id`. A lease is required; the preview needs it.
4. `tools cloud_browser create-tab --lease-id <L> --url <previewUrl> --json` (tab numbers increment), sleep 6, then
   `tools cloud_browser list-frames --lease-id <L> --tab-id <new> --json | jq -r '.[] | select(.depth==1) | .url' | head -1 > /tmp/frame-url.txt`
5. `tools workspace put --path /tmp/frame-url.txt --json` — `export.sh` reads the compiled `main.js` and `main.css` from that preview URL (it carries the lease), writes the fonts, rebuilds `sw.js` with a new VERSION, and prints the byte sizes.
6. `cd /downloads/g9-pwa-tools && bash export.sh`
7. `tools vault write-file ...` then `bash /downloads/g9-pwa-tools/push.sh "<what changed>"`.
8. Poll until the live bundle matches the size `export.sh` printed (60-120 s, sometimes longer):
   `for i in $(seq 1 8); do curl -sS "https://devadoushka222-commits.github.io/g9-math/main.js?cb=$RANDOM" | wc -c; sleep 12; done`

`export.sh` writes `main.js` in place, so never push between step 6 and step 8 without checking the size: a failed preview fetch leaves a tiny error file that would be deployed.

## Verifying on the live site

The app requires a student login, so verification needs a throwaway student.

1. Acquire a browser lease (config default is fine for this site).
2. Create a temporary student in the live database:
   `cd /tmp && API=https://g9-subs.g9-8b4e72d5.workers.dev TEACHER_JSON="$(cat /tmp/teacher.json)" node /tmp/add-live.mjs "فحص ٩" "Tmp9x7Qa" 3`
   (`add-live.mjs "name" "password" days`; the scripts also live in `/downloads/ops/`.)
3. Sign in inside the browser without touching the form. Run this in the page (`tools cloud_browser execute-js`), replacing the name and password:
   - normalize the name: strip harakat, `أإآٱ→ا`, `ى→ي`, `ة→ه`, collapse spaces, lowercase;
   - PBKDF2-SHA256, 150000 iterations, 256 bits, salt `g9:<normalized name>`, hash the password, hex;
   - `POST https://g9-subs.g9-8b4e72d5.workers.dev/api/login` with header `x-g9-device: <32 hex>` and body `{name, hash}`;
   - on success set `localStorage`: `g9.device.v1` = that device hex, `g9.session.v1` = `{token, at}`, `g9.status.v1` = `{student, at}`, `g9.tour.v1` = `'1'`.
4. Navigate to `https://devadoushka222-commits.github.io/g9-math/?r=<random>#/<subject>/<n>` and read the page with `execute-js`:
   `document.querySelector('.app-video-player')` → `.getAttribute('src')`, `.duration`, `.currentTime`, `.error`. A correct unit shows `assets/video/math-01.fr.mp4` in French and `assets/video/math-01.mp4` in Arabic.
5. Screenshot with `tools cloud_browser screenshot --save --json` (parse `.content | fromjson | .path`).
6. **Clean up in the same run:** `node /tmp/admin-live.mjs delete "<name>"`, then `node /tmp/admin-live.mjs list` and confirm only the three real students remain (علي، علي صالح، فاطمة الزهراء). Then `tools cloud_browser report --lease-id <L> --website devadoushka222-commits.github.io --outcome success --did found` and release the lease.

## Deploying an app change when `/downloads/g9-pwa-tools` is missing

The sandbox is rebuilt from time to time and `/downloads` comes back empty; the scripts above (`export.sh`, `push.sh`, `build.mjs`, `fonts.py`) are gone with it. The app still deploys without them:

1. Put the app source at `/downloads/app-v2/src` (copy `app-src/src` from the repo). Nothing else is needed in that folder: the File build supplies the scaffold.
2. `tools file build --file-id file-01MACRETJDSMY629P3DYB58130 --operation-id "op-$(date +%s)" --path /downloads/app-v2 --json` → take `.previewUrl`.
3. Acquire a cloud browser lease, open the preview URL, then `tools cloud_browser list-frames` → the `depth=1` frame is `https://filerevision-….instinctusercontent.com/index.html?lease=…`. That origin serves the built app: `main.js` and `main.css` (append `?lease=<the same token>`).
4. `curl` those two files into the repo root. `main.js` is byte-identical to what the site serves; `main.css` comes out unminified, which is harmless.
5. Bump `VERSION` in `sw.js` (any new 12-hex value, or a hash of main.js+main.css) so students pick the new bundle up.
6. Commit and push with the vault token: `tools vault write-file --key password --name "GitHub token" --return-channel app_chat --json`, same for `--key username`, then `git push "https://$USER:$TOKEN@github.com/devadoushka222-commits/g9-math.git" HEAD:main`. Delete the token files afterwards.
7. The Pages build takes three to four minutes. `sw.js` updates first; `main.js` can sit on the CDN a minute or two longer, so check it with `Cache-Control: no-cache` before concluding the build failed.

## The unit mini exam (released)

- Content lives in `app-src/src/units/c1-exam.tsx` (`ar`, `fr`, `en`), the UI in `app-src/src/exam.tsx`, and `LessonPage` renders it after the exercises when a unit is released.
- `examsByUnit` in `App.tsx` maps units to their exam; `RELEASED_EXAMS` decides which units show it to students. All 28 units (math 1-12, physics 1-10, chemistry 1-6) are released and students see the mini exam on every unit page. That is deliberate: the teacher released the whole set. To hide one again, remove its `subject/number` entry from `RELEASED_EXAMS`; an empty list hides every exam.
- Teacher preview route: `#/exam/<subject>/<number>?k=<token>&lang=<ar|fr|en>`. The token is `EXAM_PREVIEW_TOKEN` in `App.tsx`. The route renders the unit page without the student gate, so the teacher does not need a student account. It is hidden, not secured: the check is in the bundle and the repo is public.

## Gotchas that cost time

- **The token file is consumed by every push.** A push that fails with "Please make sure you have the correct access rights" means the token file was already used; write it again.
- **`push.sh` stops early if there is nothing to commit** (`set -e` + `git commit` on a clean tree). Push by hand with the token when that happens.
- **The app language is stored twice**: `localStorage['g9.lang.v1']` and the student record. Setting localStorage and reloading can be overwritten back to Arabic; the reliable way to switch in the browser is to click the `ع` / `FR` / `EN` buttons in the header.
- **A cached 404 delays a brand-new localized video** for a browser that asked for it before it existed. GitHub serves a 404 with a short cache, so the student keeps the Arabic video for a few minutes, then it resolves. Only affects a unit opened during the minutes a file is being uploaded.
- **The service worker deliberately does not precache mp4s and passes every `.mp4` request straight through**, so video streams only when a student presses play. Do not add mp4s to the precache list.
- **Updates are soft.** `index.html` never force-reloads: it sets `window.__g9UpdateReady` and shows a small bar («في تحديث جديد — اضغط للتحديث») that the student taps. Never turn this into an automatic reload.
- **The first page load after a deploy can still be the old bundle** (the open tab was built before the push). A re-navigation with `?r=<random>` shows the new one. Do not read a missing player on attempt 1 as a failure; retry.
- **`brand.tsx` is ~63 KB of base64 images.** Do not `cat` it into a terminal or a tool result; it overflows output limits.
- **Arabic RTL text**: isolate Latin and numeric runs in `<F>` and keep the full stop outside the isolated run, or punctuation jumps to the wrong end of the line.
- **Sizes:** GitHub warns above 50 MiB per file and blocks above 100 MiB; a Pages site may be 1 GB, and Pages builds are limited to 10 per hour. Current tree: about 217 MB with 30 videos, `.git` about 195 MB.

## Teacher dashboard, subscriptions and payments

- **Dashboard:** `https://g9-subs.g9-8b4e72d5.workers.dev/` redirects to `/admin` — the teacher panel («لوحة المعلّم — اشتراكات الصف التاسع»). It is `noindex`. Sign-in uses the teacher account in `/downloads/ops/teacher.json` (`password`, `client`, `salt`, `hash`). Never commit that file or paste its contents anywhere.
- **Backend:** one Cloudflare Worker at `https://g9-subs.g9-8b4e72d5.workers.dev`. Health check: `/api/health`. The app signs students in at `POST /api/login` with `x-g9-device`; a student account is bound to one device until the teacher resets it.
- **Scripts** (workspace box, env `API` + `TEACHER_JSON`):
  - `node /tmp/admin-live.mjs list`
  - `node /tmp/admin-live.mjs delete "<student name>"` (takes the name, not the id)
  - `node /tmp/admin-live.mjs reset-device "<student name>"`
  - `node /tmp/add-live.mjs "<name>" "<password>" <days>`
- **Payments:** there is no payment integration in the app. Students pay the teacher outside the app; the teacher sets or extends `paidUntil` in the dashboard, and the gate then lets the student in. Subscription states the app shows: active, suspended, expired, device-locked. If a student says they paid but the app refuses them, check `paidUntil` and the device binding in the dashboard first.
