var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(raw || cooked.slice()) }));

// src/pages.js
var _a;
var adminPage = String.raw(_a || (_a = __template([`<!doctype html>
<html lang="ar" dir="rtl">
    <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <title>\u0644\u0648\u062D\u0629 \u0627\u0644\u0645\u0639\u0644\u0651\u0645 \u2014 \u0627\u0634\u062A\u0631\u0627\u0643\u0627\u062A \u0627\u0644\u0635\u0641 \u0627\u0644\u062A\u0627\u0633\u0639</title>
        <meta name="robots" content="noindex" />
        <meta name="theme-color" content="#fbfafa" />
        <style>
            :root {
                --page: #fbfafa;
                --raised: #f6f2ef;
                --ink: #4d3533;
                --ink-2: rgba(77, 53, 51, 0.7);
                --ink-3: rgba(77, 53, 51, 0.5);
                --hairline: rgba(77, 53, 51, 0.1);
                --success: #73a89a;
                --success-wash: rgba(115, 168, 154, 0.12);
                --danger: #ed313e;
                --danger-wash: rgba(237, 49, 62, 0.09);
                --ochre-wash: rgba(216, 183, 106, 0.18);
                --teal: #14514e;
                --radius: 14px;
                --font: "Noto Sans Arabic", "Segoe UI", Tahoma, -apple-system, Arial, sans-serif;
            }
            * { box-sizing: border-box; }
            html, body { margin: 0; padding: 0; }
            body { background: var(--page); color: var(--ink); font-family: var(--font); font-size: 16px; line-height: 1.6; -webkit-text-size-adjust: 100%; min-height: 100vh; }
            main { max-width: 680px; margin: 0 auto; padding: 20px 16px 48px; display: flex; flex-direction: column; gap: 20px; }
            .hidden { display: none !important; }
            .topbar { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding-bottom: 10px; border-bottom: 1px solid var(--hairline); }
            .brand { display: flex; align-items: center; gap: 10px; min-width: 0; }
            .brand-mark { flex: none; width: 38px; height: 38px; border-radius: 11px; background: var(--teal); color: #fdfbf8; font-weight: 700; font-size: 18px; display: inline-flex; align-items: center; justify-content: center; padding-bottom: 2px; }
            .brand-text { display: flex; flex-direction: column; }
            .brand-name { font-weight: 700; font-size: 15px; line-height: 22px; }
            .brand-sub { font-size: 12px; line-height: 18px; color: var(--ink-2); }
            .card { border: 1px solid var(--hairline); border-radius: var(--radius); padding: 18px; background: #fff; display: flex; flex-direction: column; gap: 12px; }
            .card-title { margin: 0; font-size: 19px; line-height: 30px; font-weight: 700; }
            .card-note { margin: 0; font-size: 13px; line-height: 21px; color: var(--ink-2); }
            .field { display: flex; flex-direction: column; gap: 6px; }
            .field label { font-size: 13px; line-height: 20px; color: var(--ink-2); font-weight: 600; }
            .field input, .field select { font: inherit; color: var(--ink); background: #fff; border: 1px solid rgba(77, 53, 51, 0.18); border-radius: 10px; padding: 11px 12px; min-height: 44px; width: 100%; }
            .field input[type="password"], .field input.ltr { direction: ltr; text-align: left; }
            .field input:focus, .field select:focus { outline: 2px solid rgba(20, 81, 78, 0.35); outline-offset: 1px; }
            .actions { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
            .btn { appearance: none; font: inherit; font-weight: 600; font-size: 14px; line-height: 20px; padding: 10px 16px; min-height: 44px; border-radius: 10px; border: 1px solid var(--hairline); background: #fff; color: var(--ink); cursor: pointer; }
            .btn:hover { border-color: var(--ink-3); }
            .btn-primary { background: var(--ink); color: #fdfcfb; border-color: var(--ink); }
            .btn-quiet { border-color: transparent; color: var(--ink-2); padding-inline: 8px; }
            .btn-quiet:hover { color: var(--ink); text-decoration: underline; }
            .btn-warn { color: var(--danger); border-color: rgba(237, 49, 62, 0.3); background: #fff; }
            .btn-warn:hover { background: var(--danger-wash); }
            .btn-sm { min-height: 40px; padding: 8px 14px; font-size: 13px; }
            .msg { margin: 0; font-size: 14px; line-height: 22px; }
            .msg.is-error { color: var(--danger); font-weight: 600; }
            .msg.is-ok { color: #2f6b5f; font-weight: 600; }
            .tiles { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
            @media (min-width: 560px) { .tiles { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
            .tile { border: 1px solid var(--hairline); border-radius: 12px; background: var(--raised); padding: 10px 12px; display: flex; flex-direction: column; }
            .tile b { font-size: 20px; line-height: 28px; font-weight: 700; }
            .tile span { font-size: 12px; line-height: 18px; color: var(--ink-2); }
            .list { display: flex; flex-direction: column; }
            .student { display: flex; flex-direction: column; gap: 8px; padding: 14px 0; border-bottom: 1px solid var(--hairline); }
            .student:first-child { padding-top: 0; }
            .student:last-child { border-bottom: 0; padding-bottom: 0; }
            .student-top { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; }
            .student-name { font-weight: 700; font-size: 16px; line-height: 26px; }
            .student-meta { font-size: 13px; line-height: 20px; color: var(--ink-2); }
            .chip { flex: none; font-size: 12px; line-height: 18px; font-weight: 600; padding: 2px 10px; border-radius: 999px; border: 1px solid transparent; white-space: nowrap; }
            .chip.is-paid { color: #2f6b5f; background: var(--success-wash); border-color: rgba(115, 168, 154, 0.45); }
            .chip.is-unpaid { color: #7a5a1c; background: var(--ochre-wash); border-color: rgba(216, 183, 106, 0.55); }
            .chip.is-suspended { color: var(--danger); background: var(--danger-wash); border-color: rgba(237, 49, 62, 0.3); }
            .pw { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; direction: ltr; unicode-bidi: isolate; background: var(--raised); border-radius: 8px; padding: 2px 8px; font-size: 14px; }
            .panel { border: 1px dashed rgba(20, 81, 78, 0.4); background: rgba(20, 81, 78, 0.05); border-radius: 12px; padding: 12px; display: flex; flex-direction: column; gap: 6px; }
            .foot { margin: 0; font-size: 12px; line-height: 20px; color: var(--ink-3); }
            .hero { padding: 20px; border-radius: var(--radius); border: 1px solid var(--hairline); background: radial-gradient(120% 90% at 100% 0%, rgba(20, 81, 78, 0.1), transparent 60%), radial-gradient(120% 90% at 0% 100%, rgba(154, 74, 47, 0.09), transparent 60%), var(--raised); display: flex; flex-direction: column; gap: 6px; }
            .hero h1 { margin: 0; font-size: clamp(22px, 7vw, 28px); line-height: 1.32; font-weight: 700; }
            .hero p { margin: 0; font-size: 14px; line-height: 23px; color: var(--ink-2); }
        </style>
    </head>
    <body>
        <main>
            <div class="topbar">
                <div class="brand">
                    <span class="brand-mark" aria-hidden="true">\u062A</span>
                    <span class="brand-text">
                        <span class="brand-name">\u0627\u0644\u0635\u0641 \u0627\u0644\u062A\u0627\u0633\u0639 \u0627\u0644\u0623\u0633\u0627\u0633\u064A</span>
                        <span class="brand-sub">\u0644\u0648\u062D\u0629 \u0627\u0644\u0645\u0639\u0644\u0651\u0645 \xB7 \u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643\u0627\u062A</span>
                    </span>
                </div>
                <button class="btn btn-quiet hidden" id="logout" type="button">\u062E\u0631\u0648\u062C</button>
            </div>

            <section id="login-view" class="hidden">
                <div class="card">
                    <h1 class="card-title">\u062F\u062E\u0648\u0644 \u0627\u0644\u0645\u0639\u0644\u0651\u0645</h1>
                    <p class="card-note">\u0643\u0644\u0645\u0629 \u0633\u0631 \u0627\u0644\u0645\u0639\u0644\u0651\u0645 \u0641\u0642\u0637. \u0647\u0630\u0647 \u0627\u0644\u0644\u0648\u062D\u0629 \u0644\u0627 \u064A\u0641\u062A\u062D\u0647\u0627 \u0623\u062D\u062F \u063A\u064A\u0631\u0643.</p>
                    <div class="field">
                        <label for="teacher-pass">\u0643\u0644\u0645\u0629 \u0627\u0644\u0633\u0631</label>
                        <input id="teacher-pass" type="password" autocomplete="current-password" />
                    </div>
                    <p class="msg is-error hidden" id="login-msg"></p>
                    <div class="actions">
                        <button class="btn btn-primary" id="login-btn" type="button">\u062F\u062E\u0648\u0644</button>
                    </div>
                </div>
            </section>

            <section id="dash-view" class="hidden" style="display:flex;flex-direction:column;gap:20px;">
                <div class="hero">
                    <h1>\u0644\u0648\u062D\u0629 \u0627\u0644\u0645\u0639\u0644\u0651\u0645</h1>
                    <p>\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0637\u0644\u0627\u0628 \u0648\u062D\u0627\u0644\u0629 \u0643\u0644 \u0627\u0634\u062A\u0631\u0627\u0643. \u0627\u0644\u062A\u062C\u062F\u064A\u062F \u064A\u0641\u062A\u062D \u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u0644\u0644\u0637\u0627\u0644\u0628\u060C \u0648\u0627\u0644\u0625\u064A\u0642\u0627\u0641 \u064A\u0642\u0641\u0644\u0647.</p>
                </div>

                <div class="card">
                    <div class="tiles">
                        <div class="tile"><b id="c-total">0</b><span>\u0639\u062F\u062F \u0627\u0644\u0637\u0644\u0627\u0628</span></div>
                        <div class="tile"><b id="c-paid">0</b><span>\u0645\u062F\u0641\u0648\u0639\u0648\u0646</span></div>
                        <div class="tile"><b id="c-unpaid">0</b><span>\u063A\u064A\u0631 \u0645\u062F\u0641\u0648\u0639\u064A\u0646</span></div>
                        <div class="tile"><b id="c-suspended">0</b><span>\u0645\u0648\u0642\u0648\u0641\u0648\u0646</span></div>
                    </div>
                </div>

                <div class="card">
                    <h2 class="card-title">\u0627\u0644\u0637\u0644\u0627\u0628</h2>
                    <p class="msg is-ok hidden" id="list-msg"></p>
                    <div class="list" id="students"></div>
                    <p class="card-note" id="empty" style="display:none;">\u0645\u0627 \u0641\u064A \u0637\u0644\u0627\u0628 \u0628\u0639\u062F. \u0623\u0636\u0641 \u0623\u0648\u0644 \u0637\u0627\u0644\u0628 \u0645\u0646 \u0627\u0644\u0623\u0633\u0641\u0644.</p>
                </div>

                <div class="card">
                    <h2 class="card-title">\u0623\u0636\u0641 \u0637\u0627\u0644\u0628\u0627\u064B</h2>
                    <p class="card-note">\u0627\u0643\u062A\u0628 \u0627\u0644\u0627\u0633\u0645\u060C \u0648\u062E\u064F\u062F \u0643\u0644\u0645\u0629 \u0627\u0644\u0633\u0631 \u0627\u0644\u062C\u0627\u0647\u0632\u0629 \u0648\u0633\u0644\u0651\u0645\u0647\u0627 \u0644\u0644\u0637\u0627\u0644\u0628. \u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643 \u064A\u0628\u062F\u0623 \u0641\u0639\u0651\u0627\u0644\u0627\u064B \u0645\u0646 \u0627\u0644\u064A\u0648\u0645.</p>
                    <div class="field">
                        <label for="add-name">\u0627\u0633\u0645 \u0627\u0644\u0637\u0627\u0644\u0628</label>
                        <input id="add-name" type="text" autocomplete="off" placeholder="\u0645\u062B\u0627\u0644: \u0633\u0627\u0631\u0629 \u062E\u0644\u064A\u0644" />
                    </div>
                    <div class="field">
                        <label for="add-pass">\u0643\u0644\u0645\u0629 \u0627\u0644\u0633\u0631</label>
                        <input id="add-pass" type="text" class="ltr" autocomplete="off" />
                    </div>
                    <div class="field">
                        <label for="add-days">\u0627\u0644\u0645\u062F\u0629</label>
                        <select id="add-days">
                            <option value="7">\u062A\u062C\u0631\u0628\u0629 \u0645\u062C\u0627\u0646\u064A\u0629 \u2014 7 \u0623\u064A\u0627\u0645</option>
                            <option value="30">\u0634\u0647\u0631\u064A \u2014 30 \u064A\u0648\u0645\u0627\u064B</option>
                            <option value="90">\u0641\u0635\u0644\u064A \u2014 90 \u064A\u0648\u0645\u0627\u064B</option>
                            <option value="365">\u0633\u0646\u0648\u064A \u2014 365 \u064A\u0648\u0645\u0627\u064B</option>
                        </select>
                    </div>
                    <p class="msg is-error hidden" id="add-msg"></p>
                    <div class="panel hidden" id="new-panel">
                        <span class="card-note">\u0633\u0644\u0651\u0645 \u0647\u0630\u0647 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0644\u0644\u0637\u0627\u0644\u0628 \u0627\u0644\u0622\u0646\u060C \u0644\u0646 \u062A\u0638\u0647\u0631 \u0645\u0631\u0629 \u0623\u062E\u0631\u0649:</span>
                        <span id="new-line"></span>
                    </div>
                    <div class="actions">
                        <button class="btn btn-primary" id="add-btn" type="button">\u0623\u0636\u0641 \u0627\u0644\u0637\u0627\u0644\u0628</button>
                        <button class="btn" id="new-pass" type="button">\u0643\u0644\u0645\u0629 \u0633\u0631 \u0623\u062E\u0631\u0649</button>
                    </div>
                </div>

                <p class="foot">\u0647\u0630\u0647 \u0627\u0644\u0644\u0648\u062D\u0629 \u0639\u0644\u0649 Cloudflare: \u0642\u0627\u0639\u062F\u0629 \u0628\u064A\u0627\u0646\u0627\u062A D1 \u0648\u0639\u0627\u0645\u0644 Worker. \u0644\u0627 \u062A\u064F\u062E\u0632\u064E\u0651\u0646 \u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0633\u0631 \u0646\u0635\u0627\u064B\u060C \u0628\u0644 \u0628\u0635\u0645\u0629 \u0645\u0645\u0644\u0651\u062D\u0629. \u0648\u0627\u0644\u0637\u0644\u0627\u0628 \u0644\u0627 \u064A\u0635\u0644\u0648\u0646 \u0625\u0644\u0649 \u0647\u0630\u0647 \u0627\u0644\u0635\u0641\u062D\u0629.</p>
            </section>
        </main>

        <script>
            var API = '';
            var addPassword = '';
            var addOpen = false;

            function el(id) { return document.getElementById(id); }
            function show(node) { node.classList.remove('hidden'); }
            function hide(node) { node.classList.add('hidden'); }

            function hex(buffer) {
                return Array.prototype.map.call(new Uint8Array(buffer), function (b) { return b.toString(16).padStart(2, '0'); }).join('');
            }

            function normName(value) {
                return String(value || '')
                    .replace(/[\u064B-\u0652\u0640]/g, '')
                    .replace(/[\u0623\u0625\u0622\u0671]/g, '\u0627')
                    .replace(/\u0649/g, '\u064A')
                    .replace(/\u0629/g, '\u0647')
                    .replace(/s+/g, ' ')
                    .trim()
                    .toLowerCase();
            }

            function clientHash(password, nameKey) {
                var enc = new TextEncoder();
                var salt = enc.encode('g9:' + nameKey);
                return crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']).then(function (key) {
                    return crypto.subtle.deriveBits({ name: 'PBKDF2', salt: salt, iterations: 150000, hash: 'SHA-256' }, key, 256);
                }).then(hex);
            }

            function makePassword() {
                var alphabet = 'abcdefghjkmnpqrstuvwxyz23456789';
                var bytes = crypto.getRandomValues(new Uint8Array(10));
                var out = '';
                for (var i = 0; i < 10; i++) out += alphabet[bytes[i] % alphabet.length];
                return out;
            }

            function api(path, options) {
                return fetch(API + path, Object.assign({ credentials: 'same-origin', headers: { 'content-type': 'application/json' } }, options || {}));
            }

            function statusChip(student) {
                var span = document.createElement('span');
                if (student.status === 'active') { span.className = 'chip is-paid'; span.textContent = '\u0645\u062F\u0641\u0648\u0639'; }
                else if (student.status === 'suspended') { span.className = 'chip is-suspended'; span.textContent = '\u0645\u0648\u0642\u0648\u0641'; }
                else { span.className = 'chip is-unpaid'; span.textContent = '\u063A\u064A\u0631 \u0645\u062F\u0641\u0648\u0639'; }
                return span;
            }

            var MONTHS = ['\u0643\u0627\u0646\u0648\u0646 \u0627\u0644\u062B\u0627\u0646\u064A', '\u0634\u0628\u0627\u0637', '\u0622\u0630\u0627\u0631', '\u0646\u064A\u0633\u0627\u0646', '\u0623\u064A\u0627\u0631', '\u062D\u0632\u064A\u0631\u0627\u0646', '\u062A\u0645\u0648\u0632', '\u0622\u0628', '\u0623\u064A\u0644\u0648\u0644', '\u062A\u0634\u0631\u064A\u0646 \u0627\u0644\u0623\u0648\u0644', '\u062A\u0634\u0631\u064A\u0646 \u0627\u0644\u062B\u0627\u0646\u064A', '\u0643\u0627\u0646\u0648\u0646 \u0627\u0644\u0623\u0648\u0644'];

            function fmtDate(iso) {
                var parts = String(iso || '').split('-');
                if (parts.length !== 3) return iso || '';
                var month = MONTHS[Number(parts[1]) - 1];
                if (!month) return iso;
                return Number(parts[2]) + ' ' + month + ' ' + parts[0];
            }

            function metaLine(student) {
                var days = student.daysLeft;
                var text;
                if (student.status === 'suspended') text = '\u064A\u0646\u062A\u0647\u064A \u0641\u064A ' + fmtDate(student.paidUntil);
                else if (days >= 0) text = '\u0628\u0627\u0642\u064D ' + days + ' \u064A\u0648\u0645\u0627\u064B \xB7 \u064A\u0646\u062A\u0647\u064A \u0641\u064A ' + fmtDate(student.paidUntil);
                else text = '\u0627\u0646\u062A\u0647\u0649 \u0641\u064A ' + fmtDate(student.paidUntil);
                var span = document.createElement('span');
                span.className = 'student-meta';
                span.textContent = text + (student.deviceBound ? ' \xB7 \u062C\u0647\u0627\u0632 \u0645\u0631\u0628\u0648\u0637' : ' \xB7 \u0628\u0644\u0627 \u062C\u0647\u0627\u0632');
                return span;
            }

            function actionButton(label, tone, handler) {
                var button = document.createElement('button');
                button.type = 'button';
                button.className = 'btn btn-sm ' + (tone || '');
                button.textContent = label;
                button.addEventListener('click', handler);
                return button;
            }

            function renderStudents(data) {
                el('c-total').textContent = data.counts.total;
                el('c-paid').textContent = data.counts.paid;
                el('c-unpaid').textContent = data.counts.unpaid;
                el('c-suspended').textContent = data.counts.suspended;

                var list = el('students');
                list.replaceChildren();
                el('empty').style.display = data.students.length ? 'none' : 'block';

                data.students.forEach(function (student) {
                    var row = document.createElement('div');
                    row.className = 'student';

                    var top = document.createElement('div');
                    top.className = 'student-top';
                    var name = document.createElement('span');
                    name.className = 'student-name';
                    name.textContent = student.name;
                    top.append(name, statusChip(student));

                    var actions = document.createElement('div');
                    actions.className = 'actions';

                    if (student.status === 'suspended') {
                        actions.append(actionButton('\u0623\u0639\u062F \u0627\u0644\u062A\u0641\u0639\u064A\u0644', '', function () { act({ action: 'reactivate', id: student.id }, '\u0623\u064F\u0639\u064A\u062F \u062A\u0641\u0639\u064A\u0644 ' + student.name); }));
                    } else {
                        actions.append(actionButton('\u062C\u062F\u0651\u062F 30 \u064A\u0648\u0645\u0627\u064B', '', function () { act({ action: 'renew', id: student.id, days: 30 }, '\u062C\u064F\u062F\u0651\u062F ' + student.name + ' 30 \u064A\u0648\u0645\u0627\u064B'); }));
                        actions.append(actionButton('\u0623\u0648\u0642\u0641', 'btn-warn', function () { act({ action: 'suspend', id: student.id }, '\u0623\u064F\u0648\u0642\u0641 ' + student.name); }));
                    }
                    actions.append(actionButton('\u0643\u0644\u0645\u0629 \u0633\u0631 \u062C\u062F\u064A\u062F\u0629', 'btn-quiet', function () { resetPassword(student); }));
                    actions.append(actionButton('\u062A\u062D\u0631\u064A\u0631 \u0627\u0644\u062C\u0647\u0627\u0632', 'btn-quiet', function () {
                        if (student.deviceBound && !confirm('\u062A\u062D\u0631\u064A\u0631 \u062C\u0647\u0627\u0632 ' + student.name + '\u061F \u0633\u064A\u062E\u0631\u062C \u0645\u0646 \u0643\u0644 \u0623\u062C\u0647\u0632\u062A\u0647 \u0648\u064A\u0639\u0648\u062F \u0639\u0646\u062F \u0623\u0648\u0644 \u062A\u0633\u062C\u064A\u0644 \u062F\u062E\u0648\u0644.')) return;
                        act({ action: 'reset-device', id: student.id }, '\u062D\u064F\u0631\u0651\u0631 \u062C\u0647\u0627\u0632 ' + student.name);
                    }));
                    actions.append(actionButton('\u062D\u0630\u0641', 'btn-quiet', function () {
                        if (!confirm('\u062D\u0630\u0641 ' + student.name + ' \u0646\u0647\u0627\u0626\u064A\u0627\u064B\u061F')) return;
                        act({ action: 'delete', id: student.id }, '\u062D\u064F\u0630\u0641 ' + student.name);
                    }));

                    row.append(top, metaLine(student), actions);
                    list.append(row);
                });
            }

            function flash(message) {
                var node = el('list-msg');
                node.textContent = message;
                show(node);
                setTimeout(function () { hide(node); }, 4000);
            }

            function loadStudents() {
                return api('/api/admin/students').then(function (res) {
                    if (res.status === 401) { showLogin(); return null; }
                    return res.json().then(function (data) { renderStudents(data); return data; });
                });
            }

            function act(body, message) {
                return api('/api/admin/action', { method: 'POST', body: JSON.stringify(body) }).then(function (res) {
                    if (res.status === 401) { showLogin(); return; }
                    return res.json().then(function (data) {
                        if (data && data.error) { flash('\u0644\u0645 \u064A\u062A\u0645: ' + data.error); return; }
                        flash(message);
                        return loadStudents();
                    });
                });
            }

            function resetPassword(student) {
                var password = makePassword();
                clientHash(password, normName(student.name)).then(function (hash) {
                    return api('/api/admin/action', { method: 'POST', body: JSON.stringify({ action: 'reset-password', id: student.id, hash: hash }) }).then(function (res) {
                        if (res.status === 401) { showLogin(); return; }
                        el('new-line').replaceChildren();
                        var text = document.createElement('span');
                        text.className = 'card-note';
                        text.textContent = '\u0643\u0644\u0645\u0629 \u0627\u0644\u0633\u0631 \u0627\u0644\u062C\u062F\u064A\u062F\u0629 \u0644\u0640 ' + student.name + ': ';
                        var pw = document.createElement('span');
                        pw.className = 'pw';
                        pw.textContent = password;
                        el('new-line').append(text, pw);
                        show(el('new-panel'));
                    });
                });
            }

            function showLogin() {
                hide(el('dash-view'));
                hide(el('logout'));
                show(el('login-view'));
                el('teacher-pass').value = '';
            }

            function showDash() {
                hide(el('login-view'));
                show(el('dash-view'));
                show(el('logout'));
                return loadStudents();
            }

            el('login-btn').addEventListener('click', function () {
                var password = el('teacher-pass').value;
                var msg = el('login-msg');
                if (!password) { msg.textContent = '\u0627\u0643\u062A\u0628 \u0643\u0644\u0645\u0629 \u0627\u0644\u0633\u0631.'; show(msg); return; }
                msg.textContent = '\u062C\u0627\u0631\u064D \u0627\u0644\u062A\u062D\u0642\u0642\u2026';
                show(msg);
                clientHash(password, 'teacher').then(function (hash) {
                    return api('/api/admin/login', { method: 'POST', body: JSON.stringify({ hash: hash }) });
                }).then(function (res) {
                    return res.json().then(function (data) {
                        if (res.ok) { hide(msg); showDash(); }
                        else if (res.status === 429) { msg.textContent = '\u0645\u062D\u0627\u0648\u0644\u0627\u062A \u0643\u062B\u064A\u0631\u0629. \u062C\u0631\u0628 \u0628\u0639\u062F \u0631\u0628\u0639 \u0633\u0627\u0639\u0629.'; }
                        else { msg.textContent = '\u0643\u0644\u0645\u0629 \u0627\u0644\u0633\u0631 \u063A\u064A\u0631 \u0635\u062D\u064A\u062D\u0629.'; }
                    });
                }).catch(function () {
                    msg.textContent = '\u062A\u0639\u0630\u0651\u0631 \u0627\u0644\u0648\u0635\u0648\u0644 \u0625\u0644\u0649 \u0627\u0644\u062E\u0627\u062F\u0645. \u062A\u062D\u0642\u0642 \u0645\u0646 \u0627\u0644\u0627\u062A\u0635\u0627\u0644.';
                });
            });

            el('teacher-pass').addEventListener('keydown', function (event) {
                if (event.key === 'Enter') { event.preventDefault(); el('login-btn').click(); }
            });

            el('logout').addEventListener('click', function () {
                api('/api/admin/logout', { method: 'POST' }).then(showLogin);
            });

            el('add-pass').value = makePassword();

            el('new-pass').addEventListener('click', function () {
                el('add-pass').value = makePassword();
            });

            el('add-btn').addEventListener('click', function () {
                var name = el('add-name').value.trim();
                var password = el('add-pass').value.trim();
                var days = Number(el('add-days').value);
                var msg = el('add-msg');
                if (!name) { msg.textContent = '\u0627\u0643\u062A\u0628 \u0627\u0633\u0645 \u0627\u0644\u0637\u0627\u0644\u0628.'; show(msg); return; }
                if (password.length < 6) { msg.textContent = '\u0643\u0644\u0645\u0629 \u0627\u0644\u0633\u0631 \u0642\u0635\u064A\u0631\u0629. \u062E\u064F\u062F \u0643\u0644\u0645\u0629 \u0645\u0646 \u0627\u0644\u0632\u0631.'; show(msg); return; }
                hide(msg);
                clientHash(password, normName(name)).then(function (hash) {
                    return api('/api/admin/action', { method: 'POST', body: JSON.stringify({ action: 'add', name: name, hash: hash, days: days }) }).then(function (res) {
                        return res.json().then(function (data) {
                            if (res.ok) {
                                el('add-name').value = '';
                                el('add-pass').value = makePassword();
                                el('new-line').replaceChildren();
                                var text = document.createElement('span');
                                text.className = 'card-note';
                                text.textContent = '\u0623\u064F\u0636\u064A\u0641 ' + name + '. \u0633\u0644\u0651\u0645\u0647: \u0627\u0644\u0627\u0633\u0645 \u0648\u0643\u0644\u0645\u0629 \u0627\u0644\u0633\u0631 ';
                                var pw = document.createElement('span');
                                pw.className = 'pw';
                                pw.textContent = password;
                                el('new-line').append(text, pw);
                                show(el('new-panel'));
                                loadStudents();
                            } else if (data.error === 'name_taken') {
                                msg.textContent = '\u0641\u064A \u0637\u0627\u0644\u0628 \u0628\u0647\u0630\u0627 \u0627\u0644\u0627\u0633\u0645.';
                                show(msg);
                            } else {
                                msg.textContent = '\u0644\u0645 \u064A\u062A\u0645 \u0627\u0644\u0625\u0636\u0627\u0641\u0629.';
                                show(msg);
                            }
                        });
                    });
                });
            });

            api('/api/admin/students').then(function (res) {
                if (res.status === 200) showDash();
                else showLogin();
            }).catch(showLogin);
        <\/script>
    </body>
</html>`], [`<!doctype html>
<html lang="ar" dir="rtl">
    <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <title>\u0644\u0648\u062D\u0629 \u0627\u0644\u0645\u0639\u0644\u0651\u0645 \u2014 \u0627\u0634\u062A\u0631\u0627\u0643\u0627\u062A \u0627\u0644\u0635\u0641 \u0627\u0644\u062A\u0627\u0633\u0639</title>
        <meta name="robots" content="noindex" />
        <meta name="theme-color" content="#fbfafa" />
        <style>
            :root {
                --page: #fbfafa;
                --raised: #f6f2ef;
                --ink: #4d3533;
                --ink-2: rgba(77, 53, 51, 0.7);
                --ink-3: rgba(77, 53, 51, 0.5);
                --hairline: rgba(77, 53, 51, 0.1);
                --success: #73a89a;
                --success-wash: rgba(115, 168, 154, 0.12);
                --danger: #ed313e;
                --danger-wash: rgba(237, 49, 62, 0.09);
                --ochre-wash: rgba(216, 183, 106, 0.18);
                --teal: #14514e;
                --radius: 14px;
                --font: "Noto Sans Arabic", "Segoe UI", Tahoma, -apple-system, Arial, sans-serif;
            }
            * { box-sizing: border-box; }
            html, body { margin: 0; padding: 0; }
            body { background: var(--page); color: var(--ink); font-family: var(--font); font-size: 16px; line-height: 1.6; -webkit-text-size-adjust: 100%; min-height: 100vh; }
            main { max-width: 680px; margin: 0 auto; padding: 20px 16px 48px; display: flex; flex-direction: column; gap: 20px; }
            .hidden { display: none !important; }
            .topbar { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding-bottom: 10px; border-bottom: 1px solid var(--hairline); }
            .brand { display: flex; align-items: center; gap: 10px; min-width: 0; }
            .brand-mark { flex: none; width: 38px; height: 38px; border-radius: 11px; background: var(--teal); color: #fdfbf8; font-weight: 700; font-size: 18px; display: inline-flex; align-items: center; justify-content: center; padding-bottom: 2px; }
            .brand-text { display: flex; flex-direction: column; }
            .brand-name { font-weight: 700; font-size: 15px; line-height: 22px; }
            .brand-sub { font-size: 12px; line-height: 18px; color: var(--ink-2); }
            .card { border: 1px solid var(--hairline); border-radius: var(--radius); padding: 18px; background: #fff; display: flex; flex-direction: column; gap: 12px; }
            .card-title { margin: 0; font-size: 19px; line-height: 30px; font-weight: 700; }
            .card-note { margin: 0; font-size: 13px; line-height: 21px; color: var(--ink-2); }
            .field { display: flex; flex-direction: column; gap: 6px; }
            .field label { font-size: 13px; line-height: 20px; color: var(--ink-2); font-weight: 600; }
            .field input, .field select { font: inherit; color: var(--ink); background: #fff; border: 1px solid rgba(77, 53, 51, 0.18); border-radius: 10px; padding: 11px 12px; min-height: 44px; width: 100%; }
            .field input[type="password"], .field input.ltr { direction: ltr; text-align: left; }
            .field input:focus, .field select:focus { outline: 2px solid rgba(20, 81, 78, 0.35); outline-offset: 1px; }
            .actions { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
            .btn { appearance: none; font: inherit; font-weight: 600; font-size: 14px; line-height: 20px; padding: 10px 16px; min-height: 44px; border-radius: 10px; border: 1px solid var(--hairline); background: #fff; color: var(--ink); cursor: pointer; }
            .btn:hover { border-color: var(--ink-3); }
            .btn-primary { background: var(--ink); color: #fdfcfb; border-color: var(--ink); }
            .btn-quiet { border-color: transparent; color: var(--ink-2); padding-inline: 8px; }
            .btn-quiet:hover { color: var(--ink); text-decoration: underline; }
            .btn-warn { color: var(--danger); border-color: rgba(237, 49, 62, 0.3); background: #fff; }
            .btn-warn:hover { background: var(--danger-wash); }
            .btn-sm { min-height: 40px; padding: 8px 14px; font-size: 13px; }
            .msg { margin: 0; font-size: 14px; line-height: 22px; }
            .msg.is-error { color: var(--danger); font-weight: 600; }
            .msg.is-ok { color: #2f6b5f; font-weight: 600; }
            .tiles { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
            @media (min-width: 560px) { .tiles { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
            .tile { border: 1px solid var(--hairline); border-radius: 12px; background: var(--raised); padding: 10px 12px; display: flex; flex-direction: column; }
            .tile b { font-size: 20px; line-height: 28px; font-weight: 700; }
            .tile span { font-size: 12px; line-height: 18px; color: var(--ink-2); }
            .list { display: flex; flex-direction: column; }
            .student { display: flex; flex-direction: column; gap: 8px; padding: 14px 0; border-bottom: 1px solid var(--hairline); }
            .student:first-child { padding-top: 0; }
            .student:last-child { border-bottom: 0; padding-bottom: 0; }
            .student-top { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; }
            .student-name { font-weight: 700; font-size: 16px; line-height: 26px; }
            .student-meta { font-size: 13px; line-height: 20px; color: var(--ink-2); }
            .chip { flex: none; font-size: 12px; line-height: 18px; font-weight: 600; padding: 2px 10px; border-radius: 999px; border: 1px solid transparent; white-space: nowrap; }
            .chip.is-paid { color: #2f6b5f; background: var(--success-wash); border-color: rgba(115, 168, 154, 0.45); }
            .chip.is-unpaid { color: #7a5a1c; background: var(--ochre-wash); border-color: rgba(216, 183, 106, 0.55); }
            .chip.is-suspended { color: var(--danger); background: var(--danger-wash); border-color: rgba(237, 49, 62, 0.3); }
            .pw { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; direction: ltr; unicode-bidi: isolate; background: var(--raised); border-radius: 8px; padding: 2px 8px; font-size: 14px; }
            .panel { border: 1px dashed rgba(20, 81, 78, 0.4); background: rgba(20, 81, 78, 0.05); border-radius: 12px; padding: 12px; display: flex; flex-direction: column; gap: 6px; }
            .foot { margin: 0; font-size: 12px; line-height: 20px; color: var(--ink-3); }
            .hero { padding: 20px; border-radius: var(--radius); border: 1px solid var(--hairline); background: radial-gradient(120% 90% at 100% 0%, rgba(20, 81, 78, 0.1), transparent 60%), radial-gradient(120% 90% at 0% 100%, rgba(154, 74, 47, 0.09), transparent 60%), var(--raised); display: flex; flex-direction: column; gap: 6px; }
            .hero h1 { margin: 0; font-size: clamp(22px, 7vw, 28px); line-height: 1.32; font-weight: 700; }
            .hero p { margin: 0; font-size: 14px; line-height: 23px; color: var(--ink-2); }
        </style>
    </head>
    <body>
        <main>
            <div class="topbar">
                <div class="brand">
                    <span class="brand-mark" aria-hidden="true">\u062A</span>
                    <span class="brand-text">
                        <span class="brand-name">\u0627\u0644\u0635\u0641 \u0627\u0644\u062A\u0627\u0633\u0639 \u0627\u0644\u0623\u0633\u0627\u0633\u064A</span>
                        <span class="brand-sub">\u0644\u0648\u062D\u0629 \u0627\u0644\u0645\u0639\u0644\u0651\u0645 \xB7 \u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643\u0627\u062A</span>
                    </span>
                </div>
                <button class="btn btn-quiet hidden" id="logout" type="button">\u062E\u0631\u0648\u062C</button>
            </div>

            <section id="login-view" class="hidden">
                <div class="card">
                    <h1 class="card-title">\u062F\u062E\u0648\u0644 \u0627\u0644\u0645\u0639\u0644\u0651\u0645</h1>
                    <p class="card-note">\u0643\u0644\u0645\u0629 \u0633\u0631 \u0627\u0644\u0645\u0639\u0644\u0651\u0645 \u0641\u0642\u0637. \u0647\u0630\u0647 \u0627\u0644\u0644\u0648\u062D\u0629 \u0644\u0627 \u064A\u0641\u062A\u062D\u0647\u0627 \u0623\u062D\u062F \u063A\u064A\u0631\u0643.</p>
                    <div class="field">
                        <label for="teacher-pass">\u0643\u0644\u0645\u0629 \u0627\u0644\u0633\u0631</label>
                        <input id="teacher-pass" type="password" autocomplete="current-password" />
                    </div>
                    <p class="msg is-error hidden" id="login-msg"></p>
                    <div class="actions">
                        <button class="btn btn-primary" id="login-btn" type="button">\u062F\u062E\u0648\u0644</button>
                    </div>
                </div>
            </section>

            <section id="dash-view" class="hidden" style="display:flex;flex-direction:column;gap:20px;">
                <div class="hero">
                    <h1>\u0644\u0648\u062D\u0629 \u0627\u0644\u0645\u0639\u0644\u0651\u0645</h1>
                    <p>\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0637\u0644\u0627\u0628 \u0648\u062D\u0627\u0644\u0629 \u0643\u0644 \u0627\u0634\u062A\u0631\u0627\u0643. \u0627\u0644\u062A\u062C\u062F\u064A\u062F \u064A\u0641\u062A\u062D \u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u0644\u0644\u0637\u0627\u0644\u0628\u060C \u0648\u0627\u0644\u0625\u064A\u0642\u0627\u0641 \u064A\u0642\u0641\u0644\u0647.</p>
                </div>

                <div class="card">
                    <div class="tiles">
                        <div class="tile"><b id="c-total">0</b><span>\u0639\u062F\u062F \u0627\u0644\u0637\u0644\u0627\u0628</span></div>
                        <div class="tile"><b id="c-paid">0</b><span>\u0645\u062F\u0641\u0648\u0639\u0648\u0646</span></div>
                        <div class="tile"><b id="c-unpaid">0</b><span>\u063A\u064A\u0631 \u0645\u062F\u0641\u0648\u0639\u064A\u0646</span></div>
                        <div class="tile"><b id="c-suspended">0</b><span>\u0645\u0648\u0642\u0648\u0641\u0648\u0646</span></div>
                    </div>
                </div>

                <div class="card">
                    <h2 class="card-title">\u0627\u0644\u0637\u0644\u0627\u0628</h2>
                    <p class="msg is-ok hidden" id="list-msg"></p>
                    <div class="list" id="students"></div>
                    <p class="card-note" id="empty" style="display:none;">\u0645\u0627 \u0641\u064A \u0637\u0644\u0627\u0628 \u0628\u0639\u062F. \u0623\u0636\u0641 \u0623\u0648\u0644 \u0637\u0627\u0644\u0628 \u0645\u0646 \u0627\u0644\u0623\u0633\u0641\u0644.</p>
                </div>

                <div class="card">
                    <h2 class="card-title">\u0623\u0636\u0641 \u0637\u0627\u0644\u0628\u0627\u064B</h2>
                    <p class="card-note">\u0627\u0643\u062A\u0628 \u0627\u0644\u0627\u0633\u0645\u060C \u0648\u062E\u064F\u062F \u0643\u0644\u0645\u0629 \u0627\u0644\u0633\u0631 \u0627\u0644\u062C\u0627\u0647\u0632\u0629 \u0648\u0633\u0644\u0651\u0645\u0647\u0627 \u0644\u0644\u0637\u0627\u0644\u0628. \u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643 \u064A\u0628\u062F\u0623 \u0641\u0639\u0651\u0627\u0644\u0627\u064B \u0645\u0646 \u0627\u0644\u064A\u0648\u0645.</p>
                    <div class="field">
                        <label for="add-name">\u0627\u0633\u0645 \u0627\u0644\u0637\u0627\u0644\u0628</label>
                        <input id="add-name" type="text" autocomplete="off" placeholder="\u0645\u062B\u0627\u0644: \u0633\u0627\u0631\u0629 \u062E\u0644\u064A\u0644" />
                    </div>
                    <div class="field">
                        <label for="add-pass">\u0643\u0644\u0645\u0629 \u0627\u0644\u0633\u0631</label>
                        <input id="add-pass" type="text" class="ltr" autocomplete="off" />
                    </div>
                    <div class="field">
                        <label for="add-days">\u0627\u0644\u0645\u062F\u0629</label>
                        <select id="add-days">
                            <option value="7">\u062A\u062C\u0631\u0628\u0629 \u0645\u062C\u0627\u0646\u064A\u0629 \u2014 7 \u0623\u064A\u0627\u0645</option>
                            <option value="30">\u0634\u0647\u0631\u064A \u2014 30 \u064A\u0648\u0645\u0627\u064B</option>
                            <option value="90">\u0641\u0635\u0644\u064A \u2014 90 \u064A\u0648\u0645\u0627\u064B</option>
                            <option value="365">\u0633\u0646\u0648\u064A \u2014 365 \u064A\u0648\u0645\u0627\u064B</option>
                        </select>
                    </div>
                    <p class="msg is-error hidden" id="add-msg"></p>
                    <div class="panel hidden" id="new-panel">
                        <span class="card-note">\u0633\u0644\u0651\u0645 \u0647\u0630\u0647 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0644\u0644\u0637\u0627\u0644\u0628 \u0627\u0644\u0622\u0646\u060C \u0644\u0646 \u062A\u0638\u0647\u0631 \u0645\u0631\u0629 \u0623\u062E\u0631\u0649:</span>
                        <span id="new-line"></span>
                    </div>
                    <div class="actions">
                        <button class="btn btn-primary" id="add-btn" type="button">\u0623\u0636\u0641 \u0627\u0644\u0637\u0627\u0644\u0628</button>
                        <button class="btn" id="new-pass" type="button">\u0643\u0644\u0645\u0629 \u0633\u0631 \u0623\u062E\u0631\u0649</button>
                    </div>
                </div>

                <p class="foot">\u0647\u0630\u0647 \u0627\u0644\u0644\u0648\u062D\u0629 \u0639\u0644\u0649 Cloudflare: \u0642\u0627\u0639\u062F\u0629 \u0628\u064A\u0627\u0646\u0627\u062A D1 \u0648\u0639\u0627\u0645\u0644 Worker. \u0644\u0627 \u062A\u064F\u062E\u0632\u064E\u0651\u0646 \u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0633\u0631 \u0646\u0635\u0627\u064B\u060C \u0628\u0644 \u0628\u0635\u0645\u0629 \u0645\u0645\u0644\u0651\u062D\u0629. \u0648\u0627\u0644\u0637\u0644\u0627\u0628 \u0644\u0627 \u064A\u0635\u0644\u0648\u0646 \u0625\u0644\u0649 \u0647\u0630\u0647 \u0627\u0644\u0635\u0641\u062D\u0629.</p>
            </section>
        </main>

        <script>
            var API = '';
            var addPassword = '';
            var addOpen = false;

            function el(id) { return document.getElementById(id); }
            function show(node) { node.classList.remove('hidden'); }
            function hide(node) { node.classList.add('hidden'); }

            function hex(buffer) {
                return Array.prototype.map.call(new Uint8Array(buffer), function (b) { return b.toString(16).padStart(2, '0'); }).join('');
            }

            function normName(value) {
                return String(value || '')
                    .replace(/[\\u064B-\\u0652\\u0640]/g, '')
                    .replace(/[\u0623\u0625\u0622\u0671]/g, '\u0627')
                    .replace(/\u0649/g, '\u064A')
                    .replace(/\u0629/g, '\u0647')
                    .replace(/\\s+/g, ' ')
                    .trim()
                    .toLowerCase();
            }

            function clientHash(password, nameKey) {
                var enc = new TextEncoder();
                var salt = enc.encode('g9:' + nameKey);
                return crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']).then(function (key) {
                    return crypto.subtle.deriveBits({ name: 'PBKDF2', salt: salt, iterations: 150000, hash: 'SHA-256' }, key, 256);
                }).then(hex);
            }

            function makePassword() {
                var alphabet = 'abcdefghjkmnpqrstuvwxyz23456789';
                var bytes = crypto.getRandomValues(new Uint8Array(10));
                var out = '';
                for (var i = 0; i < 10; i++) out += alphabet[bytes[i] % alphabet.length];
                return out;
            }

            function api(path, options) {
                return fetch(API + path, Object.assign({ credentials: 'same-origin', headers: { 'content-type': 'application/json' } }, options || {}));
            }

            function statusChip(student) {
                var span = document.createElement('span');
                if (student.status === 'active') { span.className = 'chip is-paid'; span.textContent = '\u0645\u062F\u0641\u0648\u0639'; }
                else if (student.status === 'suspended') { span.className = 'chip is-suspended'; span.textContent = '\u0645\u0648\u0642\u0648\u0641'; }
                else { span.className = 'chip is-unpaid'; span.textContent = '\u063A\u064A\u0631 \u0645\u062F\u0641\u0648\u0639'; }
                return span;
            }

            var MONTHS = ['\u0643\u0627\u0646\u0648\u0646 \u0627\u0644\u062B\u0627\u0646\u064A', '\u0634\u0628\u0627\u0637', '\u0622\u0630\u0627\u0631', '\u0646\u064A\u0633\u0627\u0646', '\u0623\u064A\u0627\u0631', '\u062D\u0632\u064A\u0631\u0627\u0646', '\u062A\u0645\u0648\u0632', '\u0622\u0628', '\u0623\u064A\u0644\u0648\u0644', '\u062A\u0634\u0631\u064A\u0646 \u0627\u0644\u0623\u0648\u0644', '\u062A\u0634\u0631\u064A\u0646 \u0627\u0644\u062B\u0627\u0646\u064A', '\u0643\u0627\u0646\u0648\u0646 \u0627\u0644\u0623\u0648\u0644'];

            function fmtDate(iso) {
                var parts = String(iso || '').split('-');
                if (parts.length !== 3) return iso || '';
                var month = MONTHS[Number(parts[1]) - 1];
                if (!month) return iso;
                return Number(parts[2]) + ' ' + month + ' ' + parts[0];
            }

            function metaLine(student) {
                var days = student.daysLeft;
                var text;
                if (student.status === 'suspended') text = '\u064A\u0646\u062A\u0647\u064A \u0641\u064A ' + fmtDate(student.paidUntil);
                else if (days >= 0) text = '\u0628\u0627\u0642\u064D ' + days + ' \u064A\u0648\u0645\u0627\u064B \xB7 \u064A\u0646\u062A\u0647\u064A \u0641\u064A ' + fmtDate(student.paidUntil);
                else text = '\u0627\u0646\u062A\u0647\u0649 \u0641\u064A ' + fmtDate(student.paidUntil);
                var span = document.createElement('span');
                span.className = 'student-meta';
                span.textContent = text + (student.deviceBound ? ' \xB7 \u062C\u0647\u0627\u0632 \u0645\u0631\u0628\u0648\u0637' : ' \xB7 \u0628\u0644\u0627 \u062C\u0647\u0627\u0632');
                return span;
            }

            function actionButton(label, tone, handler) {
                var button = document.createElement('button');
                button.type = 'button';
                button.className = 'btn btn-sm ' + (tone || '');
                button.textContent = label;
                button.addEventListener('click', handler);
                return button;
            }

            function renderStudents(data) {
                el('c-total').textContent = data.counts.total;
                el('c-paid').textContent = data.counts.paid;
                el('c-unpaid').textContent = data.counts.unpaid;
                el('c-suspended').textContent = data.counts.suspended;

                var list = el('students');
                list.replaceChildren();
                el('empty').style.display = data.students.length ? 'none' : 'block';

                data.students.forEach(function (student) {
                    var row = document.createElement('div');
                    row.className = 'student';

                    var top = document.createElement('div');
                    top.className = 'student-top';
                    var name = document.createElement('span');
                    name.className = 'student-name';
                    name.textContent = student.name;
                    top.append(name, statusChip(student));

                    var actions = document.createElement('div');
                    actions.className = 'actions';

                    if (student.status === 'suspended') {
                        actions.append(actionButton('\u0623\u0639\u062F \u0627\u0644\u062A\u0641\u0639\u064A\u0644', '', function () { act({ action: 'reactivate', id: student.id }, '\u0623\u064F\u0639\u064A\u062F \u062A\u0641\u0639\u064A\u0644 ' + student.name); }));
                    } else {
                        actions.append(actionButton('\u062C\u062F\u0651\u062F 30 \u064A\u0648\u0645\u0627\u064B', '', function () { act({ action: 'renew', id: student.id, days: 30 }, '\u062C\u064F\u062F\u0651\u062F ' + student.name + ' 30 \u064A\u0648\u0645\u0627\u064B'); }));
                        actions.append(actionButton('\u0623\u0648\u0642\u0641', 'btn-warn', function () { act({ action: 'suspend', id: student.id }, '\u0623\u064F\u0648\u0642\u0641 ' + student.name); }));
                    }
                    actions.append(actionButton('\u0643\u0644\u0645\u0629 \u0633\u0631 \u062C\u062F\u064A\u062F\u0629', 'btn-quiet', function () { resetPassword(student); }));
                    actions.append(actionButton('\u062A\u062D\u0631\u064A\u0631 \u0627\u0644\u062C\u0647\u0627\u0632', 'btn-quiet', function () {
                        if (student.deviceBound && !confirm('\u062A\u062D\u0631\u064A\u0631 \u062C\u0647\u0627\u0632 ' + student.name + '\u061F \u0633\u064A\u062E\u0631\u062C \u0645\u0646 \u0643\u0644 \u0623\u062C\u0647\u0632\u062A\u0647 \u0648\u064A\u0639\u0648\u062F \u0639\u0646\u062F \u0623\u0648\u0644 \u062A\u0633\u062C\u064A\u0644 \u062F\u062E\u0648\u0644.')) return;
                        act({ action: 'reset-device', id: student.id }, '\u062D\u064F\u0631\u0651\u0631 \u062C\u0647\u0627\u0632 ' + student.name);
                    }));
                    actions.append(actionButton('\u062D\u0630\u0641', 'btn-quiet', function () {
                        if (!confirm('\u062D\u0630\u0641 ' + student.name + ' \u0646\u0647\u0627\u0626\u064A\u0627\u064B\u061F')) return;
                        act({ action: 'delete', id: student.id }, '\u062D\u064F\u0630\u0641 ' + student.name);
                    }));

                    row.append(top, metaLine(student), actions);
                    list.append(row);
                });
            }

            function flash(message) {
                var node = el('list-msg');
                node.textContent = message;
                show(node);
                setTimeout(function () { hide(node); }, 4000);
            }

            function loadStudents() {
                return api('/api/admin/students').then(function (res) {
                    if (res.status === 401) { showLogin(); return null; }
                    return res.json().then(function (data) { renderStudents(data); return data; });
                });
            }

            function act(body, message) {
                return api('/api/admin/action', { method: 'POST', body: JSON.stringify(body) }).then(function (res) {
                    if (res.status === 401) { showLogin(); return; }
                    return res.json().then(function (data) {
                        if (data && data.error) { flash('\u0644\u0645 \u064A\u062A\u0645: ' + data.error); return; }
                        flash(message);
                        return loadStudents();
                    });
                });
            }

            function resetPassword(student) {
                var password = makePassword();
                clientHash(password, normName(student.name)).then(function (hash) {
                    return api('/api/admin/action', { method: 'POST', body: JSON.stringify({ action: 'reset-password', id: student.id, hash: hash }) }).then(function (res) {
                        if (res.status === 401) { showLogin(); return; }
                        el('new-line').replaceChildren();
                        var text = document.createElement('span');
                        text.className = 'card-note';
                        text.textContent = '\u0643\u0644\u0645\u0629 \u0627\u0644\u0633\u0631 \u0627\u0644\u062C\u062F\u064A\u062F\u0629 \u0644\u0640 ' + student.name + ': ';
                        var pw = document.createElement('span');
                        pw.className = 'pw';
                        pw.textContent = password;
                        el('new-line').append(text, pw);
                        show(el('new-panel'));
                    });
                });
            }

            function showLogin() {
                hide(el('dash-view'));
                hide(el('logout'));
                show(el('login-view'));
                el('teacher-pass').value = '';
            }

            function showDash() {
                hide(el('login-view'));
                show(el('dash-view'));
                show(el('logout'));
                return loadStudents();
            }

            el('login-btn').addEventListener('click', function () {
                var password = el('teacher-pass').value;
                var msg = el('login-msg');
                if (!password) { msg.textContent = '\u0627\u0643\u062A\u0628 \u0643\u0644\u0645\u0629 \u0627\u0644\u0633\u0631.'; show(msg); return; }
                msg.textContent = '\u062C\u0627\u0631\u064D \u0627\u0644\u062A\u062D\u0642\u0642\u2026';
                show(msg);
                clientHash(password, 'teacher').then(function (hash) {
                    return api('/api/admin/login', { method: 'POST', body: JSON.stringify({ hash: hash }) });
                }).then(function (res) {
                    return res.json().then(function (data) {
                        if (res.ok) { hide(msg); showDash(); }
                        else if (res.status === 429) { msg.textContent = '\u0645\u062D\u0627\u0648\u0644\u0627\u062A \u0643\u062B\u064A\u0631\u0629. \u062C\u0631\u0628 \u0628\u0639\u062F \u0631\u0628\u0639 \u0633\u0627\u0639\u0629.'; }
                        else { msg.textContent = '\u0643\u0644\u0645\u0629 \u0627\u0644\u0633\u0631 \u063A\u064A\u0631 \u0635\u062D\u064A\u062D\u0629.'; }
                    });
                }).catch(function () {
                    msg.textContent = '\u062A\u0639\u0630\u0651\u0631 \u0627\u0644\u0648\u0635\u0648\u0644 \u0625\u0644\u0649 \u0627\u0644\u062E\u0627\u062F\u0645. \u062A\u062D\u0642\u0642 \u0645\u0646 \u0627\u0644\u0627\u062A\u0635\u0627\u0644.';
                });
            });

            el('teacher-pass').addEventListener('keydown', function (event) {
                if (event.key === 'Enter') { event.preventDefault(); el('login-btn').click(); }
            });

            el('logout').addEventListener('click', function () {
                api('/api/admin/logout', { method: 'POST' }).then(showLogin);
            });

            el('add-pass').value = makePassword();

            el('new-pass').addEventListener('click', function () {
                el('add-pass').value = makePassword();
            });

            el('add-btn').addEventListener('click', function () {
                var name = el('add-name').value.trim();
                var password = el('add-pass').value.trim();
                var days = Number(el('add-days').value);
                var msg = el('add-msg');
                if (!name) { msg.textContent = '\u0627\u0643\u062A\u0628 \u0627\u0633\u0645 \u0627\u0644\u0637\u0627\u0644\u0628.'; show(msg); return; }
                if (password.length < 6) { msg.textContent = '\u0643\u0644\u0645\u0629 \u0627\u0644\u0633\u0631 \u0642\u0635\u064A\u0631\u0629. \u062E\u064F\u062F \u0643\u0644\u0645\u0629 \u0645\u0646 \u0627\u0644\u0632\u0631.'; show(msg); return; }
                hide(msg);
                clientHash(password, normName(name)).then(function (hash) {
                    return api('/api/admin/action', { method: 'POST', body: JSON.stringify({ action: 'add', name: name, hash: hash, days: days }) }).then(function (res) {
                        return res.json().then(function (data) {
                            if (res.ok) {
                                el('add-name').value = '';
                                el('add-pass').value = makePassword();
                                el('new-line').replaceChildren();
                                var text = document.createElement('span');
                                text.className = 'card-note';
                                text.textContent = '\u0623\u064F\u0636\u064A\u0641 ' + name + '. \u0633\u0644\u0651\u0645\u0647: \u0627\u0644\u0627\u0633\u0645 \u0648\u0643\u0644\u0645\u0629 \u0627\u0644\u0633\u0631 ';
                                var pw = document.createElement('span');
                                pw.className = 'pw';
                                pw.textContent = password;
                                el('new-line').append(text, pw);
                                show(el('new-panel'));
                                loadStudents();
                            } else if (data.error === 'name_taken') {
                                msg.textContent = '\u0641\u064A \u0637\u0627\u0644\u0628 \u0628\u0647\u0630\u0627 \u0627\u0644\u0627\u0633\u0645.';
                                show(msg);
                            } else {
                                msg.textContent = '\u0644\u0645 \u064A\u062A\u0645 \u0627\u0644\u0625\u0636\u0627\u0641\u0629.';
                                show(msg);
                            }
                        });
                    });
                });
            });

            api('/api/admin/students').then(function (res) {
                if (res.status === 200) showDash();
                else showLogin();
            }).catch(showLogin);
        <\/script>
    </body>
</html>`])));

// src/worker.js
var SESSION_DAYS_STUDENT = 30;
var SESSION_DAYS_TEACHER = 7;
var SERVER_ROUNDS = 120;
var WINDOW_MINUTES = 15;
function json(body, status = 200, headers = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers }
  });
}
__name(json, "json");
function hex(buffer) {
  return [...new Uint8Array(buffer)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
__name(hex, "hex");
function randomHex(bytes = 32) {
  return hex(crypto.getRandomValues(new Uint8Array(bytes)));
}
__name(randomHex, "randomHex");
async function sha256(value) {
  return hex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value)));
}
__name(sha256, "sha256");
async function serverHash(clientHash, salt) {
  let data = new TextEncoder().encode(`${salt}:${clientHash}`);
  for (let i = 0; i < SERVER_ROUNDS; i++) {
    data = new Uint8Array(await crypto.subtle.digest("SHA-256", data));
  }
  return hex(data);
}
__name(serverHash, "serverHash");
function same(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length)
    return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++)
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
__name(same, "same");
function normalizeName(value) {
  return String(value || "").replace(/[\u064B-\u0652\u0640]/g, "").replace(/[أإآٱ]/g, "\u0627").replace(/ى/g, "\u064A").replace(/ة/g, "\u0647").replace(/\s+/g, " ").trim().toLowerCase();
}
__name(normalizeName, "normalizeName");
function todayISO() {
  return (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
}
__name(todayISO, "todayISO");
function addDays(iso, days) {
  const date = /* @__PURE__ */ new Date(`${iso}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}
__name(addDays, "addDays");
function daysLeft(iso) {
  return Math.round((Date.parse(`${iso}T00:00:00Z`) - Date.parse(`${todayISO()}T00:00:00Z`)) / 864e5);
}
__name(daysLeft, "daysLeft");
function statusOf(row) {
  if (row.status === "suspended")
    return "suspended";
  return row.paid_until < todayISO() ? "expired" : "active";
}
__name(statusOf, "statusOf");
function corsHeaders(request, env) {
  const origin = request.headers.get("origin") || "";
  const allowed = String(env.ALLOWED_ORIGINS || "").split(",").map((entry) => entry.trim()).filter(Boolean);
  const ok = allowed.includes(origin);
  return {
    "access-control-allow-origin": ok ? origin : allowed[0] || "null",
    "access-control-allow-methods": "GET, POST, OPTIONS",
    "access-control-allow-headers": "authorization, content-type, x-g9-device",
    "access-control-max-age": "86400",
    vary: "origin"
  };
}
__name(corsHeaders, "corsHeaders");
function clientIp(request) {
  return request.headers.get("cf-connecting-ip") || "unknown";
}
__name(clientIp, "clientIp");
var DEVICE_RE = /^[a-f0-9]{32}$/;
function deviceFrom(request) {
  const value = String(request.headers.get("x-g9-device") || "").trim().toLowerCase();
  return DEVICE_RE.test(value) ? value : "";
}
__name(deviceFrom, "deviceFrom");
async function createSession(env, kind, studentId, days) {
  const token = randomHex(32);
  const tokenHash = await sha256(token);
  const now = /* @__PURE__ */ new Date();
  const expires = new Date(now.getTime() + days * 864e5);
  await env.DB.prepare("INSERT INTO sessions (token_hash, kind, student_id, expires_at, created_at) VALUES (?, ?, ?, ?, ?)").bind(tokenHash, kind, studentId, expires.toISOString(), now.toISOString()).run();
  return { token, expiresAt: expires.toISOString() };
}
__name(createSession, "createSession");
async function readSession(env, request, kind) {
  const header = request.headers.get("authorization") || "";
  const bearer = header.startsWith("Bearer ") ? header.slice(7).trim() : "";
  const cookie = request.headers.get("cookie") || "";
  const fromCookie = (cookie.match(/(?:^|;\s*)g9t=([^;]+)/) || [])[1] || "";
  const token = kind === "teacher" ? fromCookie : bearer;
  if (!token)
    return null;
  const tokenHash = await sha256(token);
  const row = await env.DB.prepare("SELECT * FROM sessions WHERE token_hash = ? AND kind = ?").bind(tokenHash, kind).first();
  if (!row)
    return null;
  if (row.expires_at < (/* @__PURE__ */ new Date()).toISOString()) {
    await env.DB.prepare("DELETE FROM sessions WHERE token_hash = ?").bind(tokenHash).run();
    return null;
  }
  return { ...row, token };
}
__name(readSession, "readSession");
async function dropSession(env, request, kind) {
  const header = request.headers.get("authorization") || "";
  const bearer = header.startsWith("Bearer ") ? header.slice(7).trim() : "";
  const cookie = request.headers.get("cookie") || "";
  const fromCookie = (cookie.match(/(?:^|;\s*)g9t=([^;]+)/) || [])[1] || "";
  const token = kind === "teacher" ? fromCookie : bearer;
  if (!token)
    return;
  await env.DB.prepare("DELETE FROM sessions WHERE token_hash = ?").bind(await sha256(token)).run();
}
__name(dropSession, "dropSession");
function cookieHeader(token, maxAgeSeconds) {
  return `g9t=${token}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${maxAgeSeconds}`;
}
__name(cookieHeader, "cookieHeader");
async function checkRate(env, keys) {
  const now = Date.now();
  for (const entry of keys) {
    const row = await env.DB.prepare("SELECT * FROM attempts WHERE key = ?").bind(entry.key).first();
    if (row && row.blocked_until && Date.parse(row.blocked_until) > now) {
      return { blocked: true, until: row.blocked_until };
    }
  }
  return { blocked: false };
}
__name(checkRate, "checkRate");
async function noteFailure(env, keys) {
  const now = Date.now();
  for (const entry of keys) {
    const key = entry.key;
    const limit = entry.limit;
    const row = await env.DB.prepare("SELECT * FROM attempts WHERE key = ?").bind(key).first();
    if (!row || now - Date.parse(row.window_start) > WINDOW_MINUTES * 6e4) {
      await env.DB.prepare("INSERT INTO attempts (key, count, window_start, blocked_until) VALUES (?, 1, ?, NULL) ON CONFLICT(key) DO UPDATE SET count = 1, window_start = excluded.window_start, blocked_until = NULL").bind(key, new Date(now).toISOString()).run();
      continue;
    }
    const count = row.count + 1;
    const blockedUntil = count >= limit ? new Date(now + WINDOW_MINUTES * 6e4).toISOString() : null;
    await env.DB.prepare("UPDATE attempts SET count = ?, blocked_until = ? WHERE key = ?").bind(count, blockedUntil, key).run();
  }
}
__name(noteFailure, "noteFailure");
async function clearFailures(env, keys) {
  for (const entry of keys) {
    await env.DB.prepare("DELETE FROM attempts WHERE key = ?").bind(entry.key).run();
  }
}
__name(clearFailures, "clearFailures");
async function audit(env, actor, action, detail) {
  await env.DB.prepare("INSERT INTO audit (id, ts, actor, action, detail) VALUES (?, ?, ?, ?, ?)").bind(randomHex(8), (/* @__PURE__ */ new Date()).toISOString(), actor, action, detail || "").run();
}
__name(audit, "audit");
function publicStudent(row) {
  const status = statusOf(row);
  return {
    id: row.id,
    name: row.name,
    status,
    paidUntil: row.paid_until,
    daysLeft: daysLeft(row.paid_until),
    deviceBound: !!row.device_id
  };
}
__name(publicStudent, "publicStudent");
async function requireStudent(env, request) {
  const session = await readSession(env, request, "student");
  if (!session || !session.student_id)
    return null;
  const row = await env.DB.prepare("SELECT * FROM students WHERE id = ?").bind(session.student_id).first();
  if (!row)
    return null;
  return row;
}
__name(requireStudent, "requireStudent");
async function requireTeacher(env, request) {
  const session = await readSession(env, request, "teacher");
  return session || null;
}
__name(requireTeacher, "requireTeacher");
async function handleLogin(request, env) {
  const body = await request.json().catch(() => ({}));
  const name = String(body.name || "").trim().slice(0, 60);
  const hash = String(body.hash || "").toLowerCase();
  if (!name || !/^[a-f0-9]{64}$/.test(hash))
    return json({ error: "bad_request" }, 400);
  const device = deviceFrom(request);
  if (!device)
    return json({ error: "device_required" }, 400);
  const nameNorm = normalizeName(name);
  const ip = clientIp(request);
  const keys = [{ key: `pair:${ip}:${nameNorm}`, limit: 8 }, { key: `ip:${ip}`, limit: 60 }];
  const rate = await checkRate(env, keys);
  if (rate.blocked)
    return json({ error: "rate_limited", until: rate.until }, 429);
  const row = await env.DB.prepare("SELECT * FROM students WHERE name_norm = ?").bind(nameNorm).first();
  const expected = row ? await serverHash(hash, row.salt) : null;
  if (!row || !same(expected, row.hash)) {
    await noteFailure(env, keys);
    return json({ error: "invalid_login" }, 401);
  }
  if (row.device_id && row.device_id !== device) {
    await audit(env, "student", "device-blocked", row.name);
    return json({ error: "device_locked" }, 403);
  }
  await clearFailures(env, [{ key: keys[0].key }]);
  if (!row.device_id) {
    await env.DB.prepare("UPDATE students SET device_id = ? WHERE id = ? AND device_id IS NULL").bind(device, row.id).run();
    row.device_id = device;
    await audit(env, "student", "device-bind", row.name);
  }
  const session = await createSession(env, "student", row.id, SESSION_DAYS_STUDENT);
  return json({ token: session.token, expiresAt: session.expiresAt, student: publicStudent(row) });
}
__name(handleLogin, "handleLogin");
async function handleStatus(request, env) {
  const device = deviceFrom(request);
  if (!device)
    return json({ error: "device_required" }, 400);
  const row = await requireStudent(env, request);
  if (!row)
    return json({ error: "unauthorized" }, 401);
  if (!row.device_id) {
    await env.DB.prepare("UPDATE students SET device_id = ? WHERE id = ? AND device_id IS NULL").bind(device, row.id).run();
    row.device_id = device;
    await audit(env, "student", "device-bind", row.name);
  } else if (row.device_id !== device) {
    return json({ error: "device_locked" }, 403);
  }
  return json({ student: publicStudent(row), serverTime: (/* @__PURE__ */ new Date()).toISOString() });
}
__name(handleStatus, "handleStatus");
async function handleAdminLogin(request, env) {
  const body = await request.json().catch(() => ({}));
  const hash = String(body.hash || "").toLowerCase();
  if (!/^[a-f0-9]{64}$/.test(hash))
    return json({ error: "bad_request" }, 400);
  const ip = clientIp(request);
  const keys = [{ key: `ip:${ip}:admin`, limit: 10 }];
  const rate = await checkRate(env, keys);
  if (rate.blocked)
    return json({ error: "rate_limited", until: rate.until }, 429);
  let cred = null;
  try {
    cred = JSON.parse(env.TEACHER_CRED || "null");
  } catch (error) {
    cred = null;
  }
  if (!cred || !cred.salt || !cred.hash)
    return json({ error: "not_configured" }, 500);
  const expected = await serverHash(hash, cred.salt);
  if (!same(expected, cred.hash)) {
    await noteFailure(env, keys);
    return json({ error: "invalid_login" }, 401);
  }
  await clearFailures(env, keys);
  const session = await createSession(env, "teacher", null, SESSION_DAYS_TEACHER);
  await audit(env, "teacher", "login", ip);
  return json(
    { ok: true, expiresAt: session.expiresAt },
    200,
    { "set-cookie": cookieHeader(session.token, SESSION_DAYS_TEACHER * 86400) }
  );
}
__name(handleAdminLogin, "handleAdminLogin");
async function handleAdminStudents(request, env) {
  const teacher = await requireTeacher(env, request);
  if (!teacher)
    return json({ error: "unauthorized" }, 401);
  const { results } = await env.DB.prepare("SELECT * FROM students ORDER BY created_at ASC").all();
  const students = (results || []).map(publicStudent);
  const counts = {
    total: students.length,
    paid: students.filter((s) => s.status === "active").length,
    unpaid: students.filter((s) => s.status === "expired").length,
    suspended: students.filter((s) => s.status === "suspended").length
  };
  return json({ students, counts, serverTime: (/* @__PURE__ */ new Date()).toISOString() });
}
__name(handleAdminStudents, "handleAdminStudents");
async function handleAdminAction(request, env) {
  const teacher = await requireTeacher(env, request);
  if (!teacher)
    return json({ error: "unauthorized" }, 401);
  const body = await request.json().catch(() => ({}));
  const action = String(body.action || "");
  if (action === "add") {
    const name = String(body.name || "").trim().slice(0, 60);
    const hash = String(body.hash || "").toLowerCase();
    const days = Math.max(1, Math.min(730, Number(body.days) || 30));
    if (!name || !/^[a-f0-9]{64}$/.test(hash))
      return json({ error: "bad_request" }, 400);
    const nameNorm = normalizeName(name);
    const exists = await env.DB.prepare("SELECT id FROM students WHERE name_norm = ?").bind(nameNorm).first();
    if (exists)
      return json({ error: "name_taken" }, 409);
    const id2 = `st_${randomHex(8)}`;
    const salt = randomHex(16);
    const server = await serverHash(hash, salt);
    const paidUntil = addDays(todayISO(), days);
    await env.DB.prepare(
      "INSERT INTO students (id, name, name_norm, salt, hash, paid_until, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
    ).bind(id2, name, nameNorm, salt, server, paidUntil, "active", (/* @__PURE__ */ new Date()).toISOString()).run();
    await audit(env, "teacher", "add", `${name} \xB7 ${days}d`);
    return json({ ok: true, student: publicStudent({ id: id2, name, paid_until: paidUntil, status: "active" }) });
  }
  const id = String(body.id || "");
  if (!id)
    return json({ error: "bad_request" }, 400);
  const row = await env.DB.prepare("SELECT * FROM students WHERE id = ?").bind(id).first();
  if (!row)
    return json({ error: "not_found" }, 404);
  if (action === "renew") {
    const days = Math.max(1, Math.min(730, Number(body.days) || 30));
    const base = row.paid_until > todayISO() ? row.paid_until : todayISO();
    const paidUntil = addDays(base, days);
    await env.DB.prepare("UPDATE students SET paid_until = ?, status = ? WHERE id = ?").bind(paidUntil, "active", id).run();
    await audit(env, "teacher", "renew", `${row.name} \xB7 +${days}d`);
    return json({ ok: true, student: publicStudent({ ...row, paid_until: paidUntil, status: "active" }) });
  }
  if (action === "suspend") {
    await env.DB.prepare("UPDATE students SET status = ? WHERE id = ?").bind("suspended", id).run();
    await env.DB.prepare("DELETE FROM sessions WHERE student_id = ?").bind(id).run();
    await audit(env, "teacher", "suspend", row.name);
    return json({ ok: true, student: publicStudent({ ...row, status: "suspended" }) });
  }
  if (action === "reactivate") {
    await env.DB.prepare("UPDATE students SET status = ? WHERE id = ?").bind("active", id).run();
    await audit(env, "teacher", "reactivate", row.name);
    return json({ ok: true, student: publicStudent({ ...row, status: "active" }) });
  }
  if (action === "reset-password") {
    const hash = String(body.hash || "").toLowerCase();
    if (!/^[a-f0-9]{64}$/.test(hash))
      return json({ error: "bad_request" }, 400);
    const salt = randomHex(16);
    const server = await serverHash(hash, salt);
    await env.DB.prepare("UPDATE students SET salt = ?, hash = ? WHERE id = ?").bind(salt, server, id).run();
    await env.DB.prepare("DELETE FROM sessions WHERE student_id = ?").bind(id).run();
    await audit(env, "teacher", "reset-password", row.name);
    return json({ ok: true });
  }
  if (action === "reset-device") {
    await env.DB.prepare("UPDATE students SET device_id = NULL WHERE id = ?").bind(id).run();
    await env.DB.prepare("DELETE FROM sessions WHERE student_id = ?").bind(id).run();
    await audit(env, "teacher", "reset-device", row.name);
    return json({ ok: true, student: publicStudent({ ...row, device_id: null }) });
  }
  if (action === "delete") {
    await env.DB.prepare("DELETE FROM sessions WHERE student_id = ?").bind(id).run();
    await env.DB.prepare("DELETE FROM students WHERE id = ?").bind(id).run();
    await audit(env, "teacher", "delete", row.name);
    return json({ ok: true });
  }
  return json({ error: "unknown_action" }, 400);
}
__name(handleAdminAction, "handleAdminAction");
var worker_default = {
  async fetch(request, env) {
    const url = new URL(request.url);
    const cors = corsHeaders(request, env);
    if (request.method === "OPTIONS")
      return new Response(null, { status: 204, headers: cors });
    try {
      if (url.pathname === "/")
        return Response.redirect(`${url.origin}/admin`, 302);
      if (url.pathname === "/admin" || url.pathname === "/admin/") {
        return new Response(adminPage, {
          headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-frame-options": "DENY", "x-content-type-options": "nosniff" }
        });
      }
      if (url.pathname === "/api/health")
        return json({ ok: true, time: (/* @__PURE__ */ new Date()).toISOString() }, 200, cors);
      if (url.pathname === "/api/login" && request.method === "POST") {
        const res = await handleLogin(request, env);
        for (const [k, v] of Object.entries(cors))
          res.headers.set(k, v);
        return res;
      }
      if (url.pathname === "/api/status" && request.method === "GET") {
        const res = await handleStatus(request, env);
        for (const [k, v] of Object.entries(cors))
          res.headers.set(k, v);
        return res;
      }
      if (url.pathname === "/api/logout" && request.method === "POST") {
        await dropSession(env, request, "student");
        return json({ ok: true }, 200, cors);
      }
      if (url.pathname === "/api/admin/login" && request.method === "POST")
        return handleAdminLogin(request, env);
      if (url.pathname === "/api/admin/logout" && request.method === "POST") {
        await dropSession(env, request, "teacher");
        return json({ ok: true }, 200, { "set-cookie": cookieHeader("", 0) });
      }
      if (url.pathname === "/api/admin/students" && request.method === "GET")
        return handleAdminStudents(request, env);
      if (url.pathname === "/api/admin/action" && request.method === "POST")
        return handleAdminAction(request, env);
      return json({ error: "not_found" }, 404, cors);
    } catch (error) {
      return json({ error: "server_error", detail: String(error && error.message ? error.message : error).slice(0, 200) }, 500, cors);
    }
  }
};
export {
  worker_default as default
};
//# sourceMappingURL=worker.js.map