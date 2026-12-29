/* The coach: a jointed figure drawn in SVG. A pose is a hip position, a torso angle and where hands and feet go.
   Two bone maths keeps arm and leg lengths true, and moving between poses blends the joints. */
(() => {
const T = 42, NECK = 17, ARM = 21, LEG = 33, RAD = Math.PI / 180;
const ik = (r, t, l, b) => {
  if (t.length > 3) return [[t[0], t[1]], [t[2], t[3]]];
  let dx = t[0] - r[0], dy = t[1] - r[1], d = Math.hypot(dx, dy) || 1;
  const m = Math.min(d, l * 2 - .2), ux = dx / d, uy = dy / d, h = Math.sqrt(Math.max(0, l * l - m * m / 4)), s = t[2] ?? b;
  return [[r[0] + ux * m / 2 - uy * h * s, r[1] + uy * m / 2 + ux * h * s], [r[0] + ux * m, r[1] + uy * m]];
};
const pt = (p, a, l) => [p[0] + Math.cos(a * RAD) * l, p[1] + Math.sin(a * RAD) * l];
/* solve a pose into a flat list of numbers so two poses can be blended */
const solve = p => {
  const sw = p.sw || 0, hw = p.hw || 0, hip = p.hip, sh = pt(hip, p.t, T), head = pt(sh, p.hd ?? p.t, NECK);
  const n = [Math.cos((p.t - 90) * RAD), Math.sin((p.t - 90) * RAD)], c = p.c || 0;
  const mid = [(hip[0] + sh[0]) / 2 + n[0] * c, (hip[1] + sh[1]) / 2 + n[1] * c];
  const px = -Math.sin(p.t * RAD), py = Math.cos(p.t * RAD);
  const sL = [sh[0] - px * sw, sh[1] - py * sw], sR = [sh[0] + px * sw, sh[1] + py * sw];
  const hL = [hip[0] - hw, hip[1]], hR = [hip[0] + hw, hip[1]];
  const aL = ik(sL, p.aL, ARM, 1), aR = ik(sR, p.aR, ARM, 1), lL = ik(hL, p.lL, LEG, -1), lR = ik(hR, p.lR, LEG, -1);
  const f = p.f || [0, 0], tL = pt(lL[1], f[0], 9), tR = pt(lR[1], f[1], 9);
  return [hip, mid, sh, head, sL, ...aL, sR, ...aR, hL, ...lL, tL, hR, ...lR, tR, [sw, p.wall ? 1 : 0], [p.top ? 1 : 0, p.hw ? 1 : 0]].flat();
};
const mirror = v => v.map((n, i) => i < v.length - 4 && i % 2 === 0 ? 240 - n : n);
/* figures off the screen rest, and nothing is redrawn unless it moved */
const eye = 'IntersectionObserver' in window ? new IntersectionObserver(l => l.forEach(e => e.target.fig && (e.target.fig.vis = e.isIntersecting))) : null;
const put = (n, k, v) => { const c = n.c_ ||= {}; if (c[k] !== v) { c[k] = v; n.setAttribute(k, v) } };
const NS = "http://www.w3.org/2000/svg";
let uid = 0;
class Figure {
  constructor(el, pose, o = {}) {
    this.el = el; this.o = o; this.flip = false; this.id = ++uid;
    const s = this.svg = document.createElementNS(NS, "svg");
    s.setAttribute("viewBox", "0 0 240 176"); s.setAttribute("class", "fig"); s.setAttribute("aria-hidden", "true");
    s.innerHTML = `<rect class="mtop" x="72" y="10" width="96" height="162" rx="8"/><path class="wall" d="M156 8V164"/><rect class="mat" x="22" y="159" width="196" height="7" rx="3.5"/>
      <path class="leg far" data-k="lL"/><path class="foot far" data-k="fL"/><path class="arm far" data-k="aL"/>
      <path class="neck" data-k="nk"/><path class="hips" data-k="hp"/><path class="torso" data-k="to"/>
      <path class="leg" data-k="lR"/><path class="foot" data-k="fR"/>
      <g data-k="hd"><circle class="bun" r="5.2"/><circle class="hair" r="11.4"/><circle class="face" r="9.4"/></g>
      <path class="arm" data-k="aR"/>`;
    this.pr = document.createElementNS(NS, "g"); this.pr.setAttribute("class", "prop"); s.insertBefore(this.pr, s.querySelector(".mat").nextSibling); this.wt = document.createElementNS(NS, "g"); this.wt.setAttribute("class", "wt"); s.append(this.wt);
    this.k = {}; s.querySelectorAll("[data-k]").forEach(n => this.k[n.dataset.k] = n);
    this.mt = s.querySelector(".mtop"); this.wl = s.querySelector(".wall"); this.mat = s.querySelector(".mat");
    el.replaceChildren(s); s.fig = this; this.vis = true; eye?.observe(s); this.cur = solve(pose); this.draw(this.cur);
  }
  draw(v) {
    const p = i => v[i * 2].toFixed(1) + " " + v[i * 2 + 1].toFixed(1), k = this.k, L = (...a) => "M" + a.map(p).join("L");
    const front = v[v.length - 1], sw = v[v.length - 4], top = v[v.length - 2], wall = v[v.length - 3];
    put(k.to, "d", `M${p(0)}Q${(2 * v[2] - (v[0] + v[4]) / 2).toFixed(1)} ${(2 * v[3] - (v[1] + v[5]) / 2).toFixed(1)} ${p(2)}`);
    const sk = 19 + Math.min(12, sw) * .72; if (sk !== this.sk) k.to.style.strokeWidth = this.sk = sk; put(k.nk, "d", L(2, 3));
    put(k.aL, "d", L(4, 5, 6)); put(k.aR, "d", L(7, 8, 9));
    put(k.hp, "d", L(10, 14)); put(k.lL, "d", L(10, 11, 12)); put(k.fL, "d", L(12, 13));
    put(k.lR, "d", L(14, 15, 16)); put(k.fR, "d", L(16, 17));
    const a = Math.atan2(v[7] - v[5], v[6] - v[4]) / RAD + 90;
    put(k.hd, "transform", `translate(${p(3)}) rotate(${a.toFixed(1)})`);
    const [b, h, f] = k.hd.children, sd = this.mir ? -1 : 1, off = (1 - front) * sd;
    put(b, "cx", (-9 * off).toFixed(1)); put(b, "cy", (-7 - 5 * front).toFixed(1));
    put(f, "cx", (2.6 * off).toFixed(1)); put(f, "cy", (2.2).toFixed(1));
    for (const [n, o] of [[this.mt, top], [this.mat, 1 - top], [this.wl, wall]]) if (n.o_ !== o) n.style.opacity = n.o_ = o;
    put(this.wl, "transform", this.mir ? "translate(240 0) scale(-1 1)" : "");
  }
  /* weights follow the hands: p plates seen from the side, f a full bar from the front, d dumbbells. Fixed things such as a bench come as SVG */
  gear(kind, fixed) { this.kind = kind; this.pr.innerHTML = fixed || ""; this.wt.innerHTML = kind === "p1" ? '<circle class="pl sm" r="9"/><circle class="hb" r="2.5"/>' : kind === "p" ? '<circle class="pl" r="17"/><circle class="hb" r="4"/>' : kind === "f" ? '<path class="br" d="M-62 0H62"/><path class="pt" d="M-56 -17V17M56 -17V17"/><path class="ps" d="M-64 -11V11M64 -11V11"/>' : kind === "d" ? '<path class="db" d="M-7 0H7"/><path class="dp" d="M-8 -5V5M8 -5V5"/><g><path class="db" d="M-7 0H7"/><path class="dp" d="M-8 -5V5M8 -5V5"/></g>' : ""; this.load() }
  load() { if (!this.kind) return; const v = this.cur, l = [v[12], v[13]], r = [v[18], v[19]], w = this.wt; if (this.kind === "d") { w.setAttribute("transform", `translate(${l[0].toFixed(1)} ${l[1].toFixed(1)})`); w.lastChild.setAttribute("transform", `translate(${(r[0] - l[0]).toFixed(1)} ${(r[1] - l[1]).toFixed(1)})`) } else if (this.kind === "p1") w.setAttribute("transform", `translate(${r[0].toFixed(1)} ${r[1].toFixed(1)})`); else w.setAttribute("transform", `translate(${((l[0] + r[0]) / 2).toFixed(1)} ${((l[1] + r[1]) / 2).toFixed(1)})`) }
  /* repeat an exercise: frames are [pose, how long to get there, how long to stay] */
  play(ex, still) { clearTimeout(this.tm); this.gear(ex.gear, ex.fixed); const f = ex.frames; this.cur = solve(f[still ? f.length > 1 ? ex.thumb ?? 1 : 0 : 0][0]); this.draw(this.cur); this.load(); if (still || f.length < 2 || matchMedia("(prefers-reduced-motion:reduce)").matches) return this;
    let i = 0; const next = () => { if (!this.svg.isConnected) return; i = (i + 1) % f.length; const [p, ms, hold = 120] = f[i]; if (!this.off && this.vis && !document.hidden) this.to(p, ms); this.tm = setTimeout(next, ms + hold) }; this.tm = setTimeout(next, f[0][2] ?? 250); return this }
  stop() { clearTimeout(this.tm); cancelAnimationFrame(this.raf) }
  to(pose, ms = 1100, flip = false) {
    cancelAnimationFrame(this.raf); this.mir = flip;
    const a = this.cur.slice(), b = flip ? mirror(solve(pose)) : solve(pose);
    if (!ms || matchMedia("(prefers-reduced-motion:reduce)").matches) { this.cur = b; this.draw(b); this.load(); return }
    let q0 = 0; const t0 = performance.now(), go = t => {
      if (!this.svg.isConnected) return; if (this.lite && q0 && t - q0 < 30) { this.raf = requestAnimationFrame(go); return } q0 = t;
      const q = Math.min(1, (t - t0) / ms), e = (1 - Math.cos(Math.PI * q)) / 2;
      this.cur = a.map((n, i) => n + (b[i] - n) * e); this.draw(this.cur); this.load();
      if (q < 1) this.raf = requestAnimationFrame(go) };
    this.raf = requestAnimationFrame(go);
  }
}
window.Figure = Figure;
})();
