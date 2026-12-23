
/* ---- self sign-up, trials, Whish payment claims, notifications ---- */
var TRIAL_DAYS = 7;
var PLANS = { monthly: { usd: 20, days: 30 }, term: { usd: 50, days: 90 }, yearly: { usd: 120, days: 365 } };
var WHISH_FALLBACK = "+961 00 000 000";
function whishNumber(env) {
  return String((env && env.WHISH_NUMBER) || WHISH_FALLBACK).trim();
}
function whishLocal(env) {
  return whishNumber(env).replace(/^\+961\s*/, "");
}
function planOf(value) {
  var key = String(value || "");
  return Object.prototype.hasOwnProperty.call(PLANS, key) ? key : "monthly";
}
async function addEvent(env, type, studentId, name, meta) {
  await env.DB.prepare("INSERT INTO events (id, type, student_id, name, meta, created_at) VALUES (?, ?, ?, ?, ?, ?)").bind(randomHex(8), type, studentId || null, name || "", meta ? JSON.stringify(meta) : null, (/* @__PURE__ */ new Date()).toISOString()).run();
}
__name(addEvent, "addEvent");
async function handleConfig(request, env) {
  return json({
    whish: whishNumber(env),
    whishLocal: whishLocal(env),
    currency: "USD",
    trialDays: TRIAL_DAYS,
    prices: { monthly: PLANS.monthly.usd, term: PLANS.term.usd, yearly: PLANS.yearly.usd }
  }, 200, corsHeaders(request, env));
}
__name(handleConfig, "handleConfig");
async function handleRegister(request, env) {
  const cors = corsHeaders(request, env);
  const body = await request.json().catch(() => ({}));
  const name = String(body.name || "").trim().slice(0, 60);
  const hash = String(body.hash || "").toLowerCase();
  const device = deviceFrom(request);
  if (!name || !/^[a-f0-9]{64}$/.test(hash))
    return json({ error: "bad_request" }, 400, cors);
  if (!device)
    return json({ error: "device_required" }, 400, cors);
  const keys = [{ key: `ip:${clientIp(request)}:register`, limit: 10 }];
  const rate = await checkRate(env, keys);
  if (rate.blocked)
    return json({ error: "rate_limited", until: rate.until }, 429, cors);
  const used = await env.DB.prepare("SELECT device_id, trial_student_id FROM devices WHERE device_id = ?").bind(device).first();
  if (used && used.trial_student_id) {
    await noteFailure(env, keys);
    return json({ error: "trial_used" }, 409, cors);
  }
  const nameNorm = normalizeName(name);
  const exists = await env.DB.prepare("SELECT id FROM students WHERE name_norm = ?").bind(nameNorm).first();
  if (exists) {
    await noteFailure(env, keys);
    return json({ error: "name_taken" }, 409, cors);
  }
  const id = `st_${randomHex(8)}`;
  const salt = randomHex(16);
  const server = await serverHash(hash, salt);
  const paidUntil = addDays(todayISO(), TRIAL_DAYS);
  const createdAt = (/* @__PURE__ */ new Date()).toISOString();
  await env.DB.prepare("INSERT INTO students (id, name, name_norm, salt, hash, paid_until, status, device_id, created_at, is_trial) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)").bind(id, name, nameNorm, salt, server, paidUntil, "active", device, createdAt, 1).run();
  await env.DB.prepare("INSERT INTO devices (device_id, first_seen, trial_student_id) VALUES (?, ?, ?) ON CONFLICT(device_id) DO UPDATE SET trial_student_id = excluded.trial_student_id").bind(device, createdAt, id).run();
  await addEvent(env, "signup", id, name, { trialDays: TRIAL_DAYS, paidUntil });
  await audit(env, "student", "signup", `${name} trial ${TRIAL_DAYS}d`);
  const session = await createSession(env, "student", id, SESSION_DAYS_STUDENT);
  const row = { id, name, paid_until: paidUntil, status: "active", device_id: device, created_at: createdAt, is_trial: 1 };
  return json({ token: session.token, expiresAt: session.expiresAt, student: publicStudent(row) }, 200, cors);
}
__name(handleRegister, "handleRegister");
async function handlePaymentClaim(request, env) {
  const cors = corsHeaders(request, env);
  const row = await requireStudent(env, request);
  if (!row)
    return json({ error: "unauthorized" }, 401, cors);
  const body = await request.json().catch(() => ({}));
  const plan = planOf(body.plan);
  const pending = await env.DB.prepare("SELECT id FROM events WHERE type = 'payment_claim' AND student_id = ? AND resolved_at IS NULL").bind(row.id).first();
  if (pending)
    return json({ error: "pending", plan }, 409, cors);
  await addEvent(env, "payment_claim", row.id, row.name, { plan, usd: PLANS[plan].usd, days: PLANS[plan].days });
  await audit(env, "student", "payment-claim", `${row.name} ${plan}`);
  return json({ ok: true, plan, usd: PLANS[plan].usd, days: PLANS[plan].days }, 200, cors);
}
__name(handlePaymentClaim, "handlePaymentClaim");
async function handleAdminNotifications(request, env) {
  const teacher = await requireTeacher(env, request);
  if (!teacher)
    return json({ error: "unauthorized" }, 401);
  const { results } = await env.DB.prepare("SELECT id, type, student_id, name, meta, created_at, seen_at, resolved_at FROM events ORDER BY created_at DESC LIMIT 100").all();
  const events = results || [];
  return json({ events, unseen: events.filter((entry) => !entry.seen_at).length });
}
__name(handleAdminNotifications, "handleAdminNotifications");
async function handleAdminSeen(request, env) {
  const teacher = await requireTeacher(env, request);
  if (!teacher)
    return json({ error: "unauthorized" }, 401);
  await env.DB.prepare("UPDATE events SET seen_at = ? WHERE seen_at IS NULL").bind((/* @__PURE__ */ new Date()).toISOString()).run();
  return json({ ok: true });
}
__name(handleAdminSeen, "handleAdminSeen");

async function handleAdminPassword(request, env) {
  const cors = corsHeaders(request, env);
  const teacher = await requireTeacher(env, request);
  if (!teacher)
    return json({ error: "unauthorized" }, 401);
  const body = await request.json().catch(() => ({}));
  const hash = String(body.hash || "").toLowerCase();
  if (!/^[a-f0-9]{64}$/.test(hash))
    return json({ error: "bad_request" }, 400);
  const salt = randomHex(16);
  const server = await serverHash(hash, salt);
  const now = (/* @__PURE__ */ new Date()).toISOString();
  const value = JSON.stringify({ salt, hash: server, updatedAt: now });
  await env.DB.prepare(
    "INSERT INTO settings (key, value, updated_at) VALUES ('teacher_cred', ?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at"
  ).bind(value, now).run();
  await audit(env, "teacher", "password-change", clientIp(request));
  return json({ ok: true, updatedAt: now }, 200, cors);
}
__name(handleAdminPassword, "handleAdminPassword");
async function handleScheduled(event, env) {
  if (!env.BACKUPS)
    return;
  const students = (await env.DB.prepare("SELECT * FROM students").all()).results || [];
  const devices = (await env.DB.prepare("SELECT * FROM devices").all()).results || [];
  const events = (await env.DB.prepare("SELECT * FROM events").all()).results || [];
  const now = /* @__PURE__ */ new Date();
  const stamp = now.toISOString().replace(/[:.]/g, "-").slice(0, 19);
  const payload = JSON.stringify({ exportedAt: now.toISOString(), students, devices, events });
  await env.BACKUPS.put(`backups/g9-${stamp}.json`, payload, {
    httpMetadata: { contentType: "application/json" }
  });
  const listed = await env.BACKUPS.list({ prefix: "backups/" });
  const keepMs = 60 * 864e5;
  for (const obj of listed.objects || []) {
    const when = obj.uploaded ? new Date(obj.uploaded).getTime() : now.getTime();
    if (now.getTime() - when > keepMs)
      await env.BACKUPS.delete(obj.key);
  }
}
__name(handleScheduled, "handleScheduled");

async function runBackup(env) {
  const students = (await env.DB.prepare("SELECT * FROM students").all()).results || [];
  const devices = (await env.DB.prepare("SELECT * FROM devices").all()).results || [];
  const events = (await env.DB.prepare("SELECT * FROM events").all()).results || [];
  const now = /* @__PURE__ */ new Date();
  const stamp = now.toISOString().replace(/[:.]/g, "-").slice(0, 19);
  const payload = JSON.stringify({ exportedAt: now.toISOString(), students, devices, events });
  const key = `backups/g9-${stamp}.json`;
  await env.BACKUPS.put(key, payload, { httpMetadata: { contentType: "application/json" } });
  return { key, bytes: payload.length, students: students.length };
}
__name(runBackup, "runBackup");
async function handleAdminBackup(request, env) {
  const cors = corsHeaders(request, env);
  const teacher = await requireTeacher(env, request);
  if (!teacher)
    return json({ error: "unauthorized" }, 401);
  if (!env.BACKUPS)
    return json({ error: "no_bucket" }, 503, cors);
  const result = await runBackup(env);
  await audit(env, "teacher", "backup", result.key);
  return json({ ok: true, key: result.key, bytes: result.bytes, students: result.students }, 200, cors);
}
__name(handleAdminBackup, "handleAdminBackup");
