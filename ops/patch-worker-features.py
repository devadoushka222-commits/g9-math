#!/usr/bin/env python3
"""Add self sign-up, trials, Whish payment claims and admin notifications to the
built g9-subs Worker bundle. usage: patch-worker-features.py <worker.js> <out.js>

Every anchor must appear exactly once; the script refuses otherwise.
"""
import pathlib
import sys

here = pathlib.Path(__file__).resolve().parent
functions = (here / 'features.js').read_text(encoding='utf-8')
routes = (here / 'features-routes.js').read_text(encoding='utf-8')

src = open(sys.argv[1], encoding='utf-8').read()


def once(needle, replacement, label):
    global src
    if src.count(needle) != 1:
        sys.exit(f'refusing ({label}): anchor appears {src.count(needle)} times')
    src = src.replace(needle, replacement, 1)


once('var worker_default = {', functions + 'var worker_default = {', 'functions')
once('      if (url.pathname === "/api/admin/login" && request.method === "POST")',
     routes + '      if (url.pathname === "/api/admin/login" && request.method === "POST")', 'routes')
once('''    deviceBound: !!row.device_id
  };''', '''    deviceBound: !!row.device_id,
    createdAt: row.created_at || null,
    isTrial: !!row.is_trial,
    pendingPayment: false
  };''', 'publicStudent')
once('''    await env.DB.prepare("UPDATE students SET paid_until = ?, status = ? WHERE id = ?").bind(paidUntil, "active", id).run();''',
     '''    await env.DB.prepare("UPDATE students SET paid_until = ?, status = ? WHERE id = ?").bind(paidUntil, "active", id).run();
    await env.DB.prepare("UPDATE events SET resolved_at = ? WHERE student_id = ? AND type = 'payment_claim' AND resolved_at IS NULL").bind((/* @__PURE__ */ new Date()).toISOString(), id).run();''',
     'renew-resolve')
once('  const students = (results || []).map(publicStudent);',
     '''  const pendingRows = await env.DB.prepare("SELECT DISTINCT student_id FROM events WHERE type = 'payment_claim' AND resolved_at IS NULL").all();
  const pendingSet = new Set(((pendingRows && pendingRows.results) || []).map((entry) => entry.student_id));
  const students = (results || []).map((row) => Object.assign(publicStudent(row), { pendingPayment: pendingSet.has(row.id) }));''',
     'students-pending')

print(f'ok: {len(src)} bytes')

# teacher credential may live in D1 (settings) once the dashboard changes it
once('''  let cred = null;
  try {
    cred = JSON.parse(env.TEACHER_CRED || "null");
  } catch (error) {
    cred = null;
  }''', '''  let cred = null;
  try {
    const credRow = await env.DB.prepare("SELECT value FROM settings WHERE key = 'teacher_cred'").first();
    if (credRow && credRow.value)
      cred = JSON.parse(credRow.value);
  } catch (error) {
    cred = null;
  }
  if (!cred) {
    try {
      cred = JSON.parse(env.TEACHER_CRED || "null");
    } catch (error) {
      cred = null;
    }
  }''', 'teacher cred from settings')


once("""  await clearFailures(env, [{ key: keys[0].key }]);
  if (!row.device_id) {""", """  await clearFailures(env, [{ key: keys[0].key }]);
  const deviceNew = !row.device_id;
  if (!row.device_id) {""", 'login device flag')

once("""  const session = await createSession(env, "student", row.id, SESSION_DAYS_STUDENT);""",
     """  try {
    await noteLogin(env, row, deviceNew);
  } catch (error) {
  }
  const session = await createSession(env, "student", row.id, SESSION_DAYS_STUDENT);""", 'login event')

open(sys.argv[2], 'w', encoding='utf-8').write(src)
print('written:', len(src), 'bytes')
