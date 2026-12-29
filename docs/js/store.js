/* Saved workouts, weights and settings. Nothing leaves this device. */
(() => {
const KEY = "workout-daily-v1", obj = x => x && typeof x === "object" && !Array.isArray(x) ? x : {}, num = (n, m = 1e5) => Number.isFinite(+n) ? Math.min(m, Math.max(0, +n)) : 0, str = (s, n = 40) => String(s ?? "").slice(0, n);
const lifts = l => (Array.isArray(l) ? l : []).slice(0, 25).map(obj).filter(e => MOVES[e.m]).map(e => ({ m: e.m, s: (Array.isArray(e.s) ? e.s : []).slice(0, 12).map(x => [num(x?.[0], 2000), Math.round(num(x?.[1], 200)), x?.[2] ? 1 : 0]) }));
const clean = x => { x = obj(x); const s = obj(x.set), log = (Array.isArray(x.log) ? x.log : []).map(obj).filter(e => /^\d{4}-\d\d-\d\d$/.test(e.d) && CATS[e.k]).slice(-1500).map(e => ({ t: num(e.t, 9e15), d: e.d, k: e.k, n: str(e.n), w: str(e.w, 20), min: Math.round(num(e.min, 600)), ...(e.v ? { v: str(e.v, 30) } : {}), ...(e.k === "lift" ? { x: lifts(e.x), p: str(e.p, 12) } : {}) }));
  const chal = {}, tests = {}; for (const c of CHAL) { const q = obj(obj(x.chal)[c.id]); if (q.b) chal[c.id] = { i: Math.min(c.days, Math.round(num(q.i))), b: Math.max(1, num(q.b, 999)), d: str(q.d, 10) } } for (const t of TESTS) { const l = (Array.isArray(obj(x.tests)[t.id]) ? x.tests[t.id] : []).filter(r => Array.isArray(r) && /^\d{4}-\d\d-\d\d$/.test(r[0]) && r[1] > 0).slice(-60).map(r => [r[0], num(r[1], 36000)]); if (l.length) tests[t.id] = l }
  return { chal, tests, run: SPORTS.includes(obj(x.run).k) && num(x.run.t, 9e15) ? { k: x.run.k, t: num(x.run.t, 9e15) } : null, log, hi: x.hi === true, draft: x.draft && obj(x.draft).x ? { n: str(x.draft.n), p: str(x.draft.p, 12), t: num(x.draft.t, 9e15), x: (Array.isArray(x.draft.x) ? x.draft.x : []).filter(e => MOVES[obj(e).m]).map((e, i) => ({ ...lifts([e])[0], r: [num(e.r?.[0], 99), num(e.r?.[1], 99)] })) } : null,
    mine: (Array.isArray(x.mine) ? x.mine : []).slice(0, 30).map(obj).map(m => ({ id: str(m.id, 14), n: str(m.n, 30), r: Math.max(1, Math.round(num(m.r, 8))), m: (Array.isArray(m.m) ? m.m : []).filter(i => MOVES[i]).slice(0, 20) })).filter(m => m.id && m.m.length),
    set: { focus: FOCUS[s.focus] ? s.focus : "mix", goal: [2, 3, 4, 5, 6].includes(s.goal) ? s.goal : 3, level: LEVELS[s.level] ? s.level : "mid", unit: s.unit === "kg" ? "kg" : "lb", voice: s.voice !== false, sound: s.sound !== false, warm: s.warm !== false, rest: [60, 90, 120, 180].includes(s.rest) ? s.rest : 90, plan: PLANS.some(p => p.id === s.plan) ? s.plan : "base", remind: s.remind === true, at: /^([01]\d|2[0-3]):[0-5]\d$/.test(s.at) ? s.at : "16:00", days: /^[01]{7}$/.test(s.days) ? s.days : "0101010" } } };
const pad = n => String(n).padStart(2, "0"), key = d => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
const S = window.Store = { D: clean(null), clean, key,
  load() { try { this.D = clean(JSON.parse(localStorage.getItem(KEY) || "null")) } catch (e) {} }, save() { try { localStorage.setItem(KEY, JSON.stringify(this.D)) } catch (e) {} },
  today: () => key(new Date()), date: k => new Date(k + "T12:00:00"),
  add(e) { this.D.log.push({ t: Date.now(), d: this.today(), ...e }); this.save() },
  on(d) { return this.D.log.filter(e => e.d === d) },
  /* weeks start on Sunday */
  week(n = 0) { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - d.getDay() - 7 * n); return [...Array(7)].map((_, i) => { const x = new Date(d); x.setDate(x.getDate() + i); return key(x) }) },
  inWeek(n = 0) { const w = this.week(n); return this.D.log.filter(e => e.d >= w[0] && e.d <= w[6]) },
  days(n = 0) { return new Set(this.inWeek(n).map(e => e.d)).size },
  weeks() { let i = this.days(0) >= this.D.set.goal ? 0 : 1, n = 0; while (this.days(i) >= this.D.set.goal) { n++; i++ } return n },
  sum() { return this.D.log.reduce((a, e) => a + e.min, 0) },
  /* the last time a lift was done, and the best set ever */
  last(m) { for (let i = this.D.log.length - 1; i >= 0; i--) { const x = this.D.log[i].x?.find(x => x.m === m && x.s.some(s => s[2])); if (x) return { d: this.D.log[i].d, s: x.s.filter(s => s[2]) } } return null },
  best(m) { let b = null; for (const e of this.D.log) for (const x of e.x || []) if (x.m === m) for (const s of x.s) if (s[2] && (!b || s[0] > b[0] || (s[0] === b[0] && s[1] > b[1]))) b = [s[0], s[1], e.d]; return b },
  hist(m) { return this.D.log.filter(e => e.x).map(e => { const x = e.x.find(x => x.m === m); const s = x?.s.filter(s => s[2]); return s?.length ? { d: e.d, w: Math.max(...s.map(s => s[0])), r: Math.max(...s.map(s => s[1])) } : null }).filter(Boolean) } };
S.load();
})();
