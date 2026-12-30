/* GEOMETRIJOS VARIKLIS. Kuria trikampius be jokios bibliotekos, todėl tas pats kodas veikia
   ir naršyklėje, ir šviesos skaičiavimo įrankyje (irankiai/). Koordinatės: X = x, Y = aukštis, Z = plano y. */
(function (g) {
  const B = (g.BUTAS = g.BUTAS || {});

  function Statyba() {
    this.grupes = new Map(); this.lapai = {}; this.vl = {}; this.judantys = []; this.sviesos = []; this.kontekstas = { k: 'koridorius', baldas: '', virs: false };
    this.sek = {}; /* lapai, viršūnės ir atsitiktiniai skaičiai skaičiuojami kiekvienam kambariui atskirai, todėl vieno kambario variantas nekeičia kito šviesos */
  }
  const S = Statyba.prototype;
  S.kb = function () { const k = this.kontekstas.k; return k === 'bendra' ? 'koridorius' : k; };
  S.ats = function () { const k = this.kb(); this.sek[k] = ((this.sek[k] || 7) * 16807) % 2147483647; return this.sek[k] / 2147483647; };
  S.kam = function (k, baldas, o) { this.kontekstas = Object.assign({ k, baldas: baldas || '', virs: false }, o || {}); return this; };
  S.grupe = function (mat, o) {
    const c = this.kontekstas, vid = !!(o.vidus), mov = o.mov || '', virs = !!(o.virs || c.virs);
    const key = [c.k, mat, mov, vid ? 1 : 0, virs ? 1 : 0, o.vl ? 1 : 0, c.baldas].join('|');
    let G = this.grupes.get(key);
    if (!G) this.grupes.set(key, (G = { key, k: c.k, mat, mov, vidus: vid, virs, vl: !!o.vl, baldas: c.baldas, pos: [], nor: [], uv: [], lap: [], st: [], idx: [], vlN: [] }));
    return G;
  };
  S.lapas = function (w, h, o) { const k = this.kb(), L = this.lapai[k] || (this.lapai[k] = []); L.push({ w: Math.max(w, 0.01), h: Math.max(h, 0.01), v: o && o.vidus ? 1 : 0, t: (o && o.tankis) || 1 }); return L.length - 1; };
  S.virs = function (G, p, n, uv, lap, s, t) {
    const i = G.pos.length / 3; G.pos.push(p[0], p[1], p[2]); G.nor.push(n[0], n[1], n[2]); G.uv.push(uv[0], uv[1]);
    if (G.vl) { const k = this.kb(); G.vlN.push((this.vl[k] = (this.vl[k] || 0) + 1) - 1); } else { G.lap.push(lap); G.st.push(s, t); } return i;
  };

  /* Vietinė sistema: l = [išilgai sienos, aukštis, nuo sienos] */
  function Remas(p, u, n) { this.p = p; this.u = u; this.n = n; }
  Remas.prototype.t = function (l) { return [this.p[0] + this.u[0] * l[0] + this.n[0] * l[2], l[1], this.p[1] + this.u[1] * l[0] + this.n[1] * l[2]]; };
  Remas.prototype.v = function (l) { return [this.u[0] * l[0] + this.n[0] * l[2], l[1], this.u[1] * l[0] + this.n[1] * l[2]]; };
  /* veidrodinė sistema: tas pats baldas, apverstas kairė–dešinė. z = 1 įprasta, -1 veidrodinė */
  Remas.prototype.z = function () { return this.u[0] * this.n[1] - this.u[1] * this.n[0] > 0 ? 1 : -1; };
  Remas.prototype.pastumtas = function (s) { return new Remas([this.p[0] + this.u[0] * s, this.p[1] + this.u[1] * s], this.u, this.n); };
  Remas.prototype.veidrodis = function (c) { return new Remas([this.p[0] + this.u[0] * c, this.p[1] + this.u[1] * c], this.u.map((x) => -x), this.n); };
  Remas.prototype.plan = function (s, d) { const q = this.t([s, 0, d]); return [q[0], q[2]]; };
  B.siena = (id) => { const r = B.sienosRemas(id); return new Remas(r.p, r.u, r.n); };
  /* Plano sistema: s = x, d = y (rankinumas išlaikomas: h aukštyn, d gilyn) */
  B.planas = () => new Remas([0, 0], [1, 0], [0, 1]);
  B.remas = (p, laipsniai) => { const a = (laipsniai * Math.PI) / 180, u = [Math.cos(a), Math.sin(a)]; return new Remas(p, u, [-u[1], u[0]]); };

  const VEIDAI = { /* ašis, ženklas, u ašis, v ašis */
    d: [2, 1, 0, 1], g: [2, -1, 0, 1], k: [0, -1, 2, 1], r: [0, 1, 2, 1], v: [1, 1, 0, 2], a: [1, -1, 0, 2]
  };
  /* Dėžė su švelniai užapvalintomis briaunomis. be: praleidžiami veidai: d priekis, g galas, k kairė, r dešinė, v viršus, a apačia */
  S.deze = function (fr, a, b, mat, o) {
    o = o || {}; const G = this.grupe(mat, o); const lo = a.map((x, i) => Math.min(x, b[i])), hi = a.map((x, i) => Math.max(x, b[i]));
    const sz = hi.map((x, i) => x - lo[i]); const r = Math.min(o.r === undefined ? 0.002 : o.r, Math.min(...sz) * 0.45); const be = o.be || '';
    const oo = o.uv0 || [this.ats() * 3, this.ats() * 3], gul = o.gr === 'h'; const kam = {};
    for (const f in VEIDAI) {
      const [ax, sg, ua, va] = VEIDAI[f]; const w = sz[ua], h = sz[va]; const praleisti = be.includes(f);
      const lap = G.vl || praleisti ? -1 : this.lapas(w, h, o); const n = [0, 0, 0]; n[ax] = sg; const N = fr.v(n); const id = [];
      for (const [cu, cv] of [[0, 0], [1, 0], [1, 1], [0, 1]]) {
        const l = [0, 0, 0]; l[ax] = sg > 0 ? hi[ax] : lo[ax]; l[ua] = cu ? hi[ua] - r : lo[ua] + r; l[va] = cv ? hi[va] - r : lo[va] + r;
        const U = [oo[0] + l[ua], oo[1] + l[va]]; const uv = gul !== (f === 'v' || f === 'a') && o.gr !== undefined ? [U[1], U[0]] : o.gr === undefined || f === 'v' || f === 'a' ? U : U;
        kam[f + cu + cv] = { l, uv, lap, s: cu, t: cv, N }; if (!praleisti) id.push(this.virs(G, fr.t(l), N, uv, lap, cu, cv));
      }
      if (!praleisti) { const ap = (sg > 0) === (f === 'd' || f === 'k' ? true : f === 'v' || f === 'r' ? false : true); this.quad(G, id, N); }
    }
    if (r > 0.0006 && !o.astri) this.briaunos(G, fr, kam, lo, hi, r, be);
  };
  /* apsisukimo tvarka parenkama pagal normalę */
  S.quad = function (G, id, N) {
    const P = (i) => [G.pos[i * 3], G.pos[i * 3 + 1], G.pos[i * 3 + 2]]; const a = P(id[0]), b = P(id[1]), c = P(id[2]);
    const e1 = b.map((x, i) => x - a[i]), e2 = c.map((x, i) => x - a[i]); const k = (e1[1] * e2[2] - e1[2] * e2[1]) * N[0] + (e1[2] * e2[0] - e1[0] * e2[2]) * N[1] + (e1[0] * e2[1] - e1[1] * e2[0]) * N[2];
    if (id.length === 3) { k > 0 ? G.idx.push(id[0], id[1], id[2]) : G.idx.push(id[0], id[2], id[1]); return; }
    k > 0 ? G.idx.push(id[0], id[1], id[2], id[0], id[2], id[3]) : G.idx.push(id[0], id[2], id[1], id[0], id[3], id[2]);
  };
  S.briaunos = function (G, fr, kam, lo, hi, r, be) {
    const F = Object.keys(VEIDAI);
    for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) {
      const A = VEIDAI[F[i]], C = VEIDAI[F[j]]; if (A[0] === C[0]) continue; if (be.includes(F[i]) || be.includes(F[j])) continue;
      const ax = 3 - A[0] - C[0]; const rasti = (f, V, o2, galas) => { /* kampas veide f prie krašto o2 ir galo */
        const cu = V[2] === ax ? galas : o2[1] > 0 ? 1 : 0, cv = V[3] === ax ? galas : o2[1] > 0 ? 1 : 0; return kam[f + cu + cv]; };
      const id = []; const N = [0, 1, 2].map((q) => 0); const v = [rasti(F[i], A, C, 0), rasti(F[i], A, C, 1), rasti(F[j], C, A, 1), rasti(F[j], C, A, 0)];
      const l0 = v[0]; for (let q = 0; q < 4; q++) { const z = v[q], sr = q < 2 ? v[q] : v[5 - q - 0 > 3 ? 0 : 3 - q]; const lp = q < 2 ? z : v[3 - q]; id.push(this.virs(G, fr.t(z.l), z.N, lp.uv, lp.lap, lp.s, lp.t)); }
      const M = v[0].N.map((x, q) => x + v[2].N[q]); this.quad(G, id, M);
    }
    for (const x of ['k', 'r']) for (const y of ['a', 'v']) for (const z of ['g', 'd']) {
      if (be.includes(x) || be.includes(y) || be.includes(z)) continue; const X = x === 'r' ? 1 : 0, Y = y === 'v' ? 1 : 0, Z = z === 'd' ? 1 : 0;
      const v = [kam[z + X + Y], kam[x + Z + Y], kam[y + X + Z]], b = v[0]; const id = v.map((q) => this.virs(G, fr.t(q.l), q.N, b.uv, b.lap, b.s, b.t));
      this.quad(G, id, v[0].N.map((q, i) => q + v[1].N[i] + v[2].N[i]));
    }
  };

  /* Stačiakampis su angomis viename šviesos lape. plokštuma: pt(u,v) -> pasaulio taškas */
  S.plokstuma = function (pt, N, w, h, skyles, mat, o) {
    o = o || {}; const G = this.grupe(mat, o), lap = this.lapas(w, h, o), us = [0, w], vs = [0, h]; for (const q of skyles || []) { us.push(q[0], q[2]); vs.push(q[1], q[3]); }
    const U = [...new Set(us.map((x) => +Math.min(w, Math.max(0, x)).toFixed(5)))].sort((a, b) => a - b), V = [...new Set(vs.map((x) => +Math.min(h, Math.max(0, x)).toFixed(5)))].sort((a, b) => a - b); const uv0 = o.uv0 || [0, 0];
    for (let i = 0; i < U.length - 1; i++) for (let j = 0; j < V.length - 1; j++) {
      const cu = (U[i] + U[i + 1]) / 2, cv = (V[j] + V[j + 1]) / 2; if ((skyles || []).some((q) => cu > q[0] && cu < q[2] && cv > q[1] && cv < q[3])) continue;
      const id = [[U[i], V[j]], [U[i + 1], V[j]], [U[i + 1], V[j + 1]], [U[i], V[j + 1]]].map(([u, v]) => this.virs(G, pt(u, v), N, [uv0[0] + u, uv0[1] + v], lap, u / w, v / h)); this.quad(G, id, N);
    }
  };
  /* Daugiakampio trianguliacija (ausų kirpimas) */
  function ausys(P) {
    const id = P.map((_, i) => i), out = []; let A = 0; P.forEach((p, i) => { const q = P[(i + 1) % P.length]; A += p[0] * q[1] - q[0] * p[1]; }); if (A < 0) id.reverse(); let sg = 0;
    const kr = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
    while (id.length > 3 && sg++ < 5000) { let rado = false; for (let i = 0; i < id.length; i++) { const a = id[(i + id.length - 1) % id.length], b = id[i], c = id[(i + 1) % id.length]; if (kr(P[a], P[b], P[c]) <= 1e-12) continue; if (id.some((k) => k !== a && k !== b && k !== c && kr(P[a], P[b], P[k]) >= -1e-12 && kr(P[b], P[c], P[k]) >= -1e-12 && kr(P[c], P[a], P[k]) >= -1e-12)) continue; out.push(a, b, c); id.splice(i, 1); rado = true; break; } if (!rado) { id.splice(0, 1); } }
    if (id.length === 3) out.push(...id); return out;
  }
  /* Išspaustas kontūras. P – kontūro taškai (a,b), asys: 'sh' (kontūras sienos plokštumoje, spaudžiama d) arba 'sd' (plane, spaudžiama h).
     glotnus: kampai, mažesni nei 40°, sulyginami. */
  S.isspaudimas = function (fr, P, asys, z0, z1, mat, o) {
    o = o || {}; const G = this.grupe(mat, o), L = asys === 'sh' ? (p, z) => [p[0], p[1], z] : (p, z) => [p[0], z, p[1]], ax = asys === 'sh' ? 2 : 1; const be = o.be || '';
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const p of P) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
    const T = ausys(P), of = o.uv0 || [this.ats() * 3, this.ats() * 3];
    for (const [z, sg, f] of [[z1, 1, 'd'], [z0, -1, 'g']]) {
      if (be.includes(f)) continue; const lap = G.vl ? -1 : this.lapas(x1 - x0, y1 - y0, o); const n = [0, 0, 0]; n[ax] = sg; const N = fr.v(n);
      const id = P.map((p) => this.virs(G, fr.t(L(p, z)), N, o.gr === 'h' ? [of[1] + p[1], of[0] + p[0]] : [of[0] + p[0], of[1] + p[1]], lap, (p[0] - x0) / (x1 - x0), (p[1] - y0) / (y1 - y0)));
      for (let i = 0; i < T.length; i += 3) this.quad(G, [id[T[i]], id[T[i + 1]], id[T[i + 2]]], N);
    }
    if (be.includes('s')) return;
    let A = 0; P.forEach((p, i) => { const q = P[(i + 1) % P.length]; A += p[0] * q[1] - q[0] * p[1]; }); const zn = A > 0 ? 1 : -1; const m = P.length; const en = [], el = []; let ilg = 0;
    for (let i = 0; i < m; i++) { const p = P[i], q = P[(i + 1) % m], dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy) || 1e-9; en.push([(dy / l) * zn, (-dx / l) * zn]); el.push(l); ilg += l; }
    const lap = G.vl ? -1 : this.lapas(ilg, Math.abs(z1 - z0), o); let k = 0;
    for (let i = 0; i < m; i++) {
      const p = P[i], q = P[(i + 1) % m]; const gl = (a, b) => (o.glotnus !== false && a[0] * b[0] + a[1] * b[1] > 0.7 ? [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2] : null);
      const n0 = gl(en[(i + m - 1) % m], en[i]) || en[i], n1 = gl(en[i], en[(i + 1) % m]) || en[i]; const id = []; const NN = (n) => { const l = Math.hypot(n[0], n[1]) || 1; return fr.v(asys === 'sh' ? [n[0] / l, n[1] / l, 0] : [n[0] / l, 0, n[1] / l]); };
      if (el[i] > 1e-6) { for (const [pt, z, n, s, t] of [[p, z0, n0, k, 0], [q, z0, n1, k + el[i], 0], [q, z1, n1, k + el[i], 1], [p, z1, n0, k, 1]]) id.push(this.virs(G, fr.t(L(pt, z)), NN(n), [of[0] + s, of[1] + z], lap, s / ilg, t)); this.quad(G, id, NN(en[i])); }
      k += el[i];
    }
  };
  /* Sukinys aplink vertikalią ašį. prof: [r,h] taškai iš apačios į viršų */
  S.sukinys = function (fr, c, prof, mat, o) {
    o = Object.assign({ vl: true }, o); const G = this.grupe(mat, o), m = o.n || 24, id = []; const ns = prof.map((p, i) => { const a = prof[Math.max(0, i - 1)], b = prof[Math.min(prof.length - 1, i + 1)]; const dr = b[0] - a[0], dh = b[1] - a[1], l = Math.hypot(dr, dh) || 1; return [dh / l, -dr / l]; });
    let il = 0; prof.forEach((p, i) => { if (i) il += Math.hypot(p[0] - prof[i - 1][0], p[1] - prof[i - 1][1]); const e = []; for (let j = 0; j <= m; j++) { const a = (j / m) * Math.PI * 2, x = Math.cos(a), z = Math.sin(a); e.push(this.virs(G, fr.t([c[0] + x * p[0], c[1] + p[1], c[2] + z * p[0]]), fr.v([x * ns[i][0], ns[i][1], z * ns[i][0]]), [(j / m) * 6.28 * Math.max(p[0], 0.05), il])); } id.push(e); });
    for (let i = 0; i < prof.length - 1; i++) for (let j = 0; j < m; j++) { const N = [0, 1, 2].map((q) => G.nor[id[i][j] * 3 + q] + G.nor[id[i + 1][j + 1] * 3 + q]); this.quad(G, [id[i][j], id[i][j + 1], id[i + 1][j + 1], id[i + 1][j]], N); }
  };
  /* Vamzdelis per taškus */
  S.vamzdis = function (fr, taskai, r, mat, o) {
    o = Object.assign({ vl: true }, o); /* ilgos atkarpos skaidomos, kad šviesa keistųsi palei vamzdį */ /* skaičius neturi priklausyti nuo lubų aukščio, kitaip nesutaptų iškepta šviesa */ const baz = (h) => (o.nuoLubu || h > B.LUBOS - 0.12 ? h + 2.5 - B.LUBOS : h); taskai = taskai.reduce((a, p, i) => { if (i) { const q = taskai[i - 1], l = Math.hypot(p[0] - q[0], baz(p[1]) - baz(q[1]), p[2] - q[2]), k = Math.min(16, Math.floor(l / 0.16)); for (let j = 1; j <= k; j++) a.push(q.map((x, z) => x + ((p[z] - x) * j) / (k + 1))); } a.push(p); return a; }, []); const G = this.grupe(mat, o), m = o.n || 8, Q = taskai.map((p) => fr.t(p)), id = []; const nr = (v) => { const l = Math.hypot(...v) || 1; return v.map((x) => x / l); }, kr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; let up = null, il = 0;
    Q.forEach((p, i) => { const t = nr(Q[Math.min(Q.length - 1, i + 1)].map((x, k) => x - Q[Math.max(0, i - 1)][k])); let a = up || (Math.abs(t[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0]); const b = nr(kr(t, a)); a = nr(kr(b, t)); up = a; if (i) il += Math.hypot(...p.map((x, k) => x - Q[i - 1][k])); const e = []; for (let j = 0; j <= m; j++) { const w = (j / m) * 6.28319, n = a.map((x, k) => x * Math.cos(w) + b[k] * Math.sin(w)); e.push(this.virs(G, p.map((x, k) => x + n[k] * r), n, [w * r, il])); } id.push(e); });
    for (let i = 0; i < id.length - 1; i++) for (let j = 0; j < m; j++) { const N = [0, 1, 2].map((q) => G.nor[id[i][j] * 3 + q]); this.quad(G, [id[i][j], id[i][j + 1], id[i + 1][j + 1], id[i + 1][j]], N); }
    for (const [e, z] of [[id[0], -1], [id[id.length - 1], 1]]) { const a = z < 0 ? Q[0] : Q[Q.length - 1], b = z < 0 ? Q[1] : Q[Q.length - 2]; const N = nr(a.map((x, k) => x - b[k])); const c = this.virs(G, a, N, [0, 0]); const kv = e.map((i) => this.virs(G, [0, 1, 2].map((q) => G.pos[i * 3 + q]), N, [0, 0])); for (let j = 0; j < m; j++) this.quad(G, [c, kv[j], kv[j + 1]], N); }
  };
  /* Minkšta forma: pagalvė, čiužinys, sėdynė. r – kampų spindulys, puta – išsipūtimas */
  S.minkstas = function (fr, a, b, mat, o) {
    o = Object.assign({ vl: true, r: 0.05, puta: 0.02, n: 8 }, o); const G = this.grupe(mat, o); const c = a.map((x, i) => (x + b[i]) / 2), hs = a.map((x, i) => Math.abs(b[i] - x) / 2), r = Math.min(o.r, Math.min(...hs) * 0.98), m = o.n; const nr = (v) => { const l = Math.hypot(...v) || 1; return v.map((x) => x / l); };
    for (const f in VEIDAI) {
      if ((o.be || '').includes(f)) continue; const [ax, sg, ua, va] = VEIDAI[f], id = [];
      const lin = (t, h) => { /* tankiau prie kraštų */ const k = Math.min(0.42, r / (h * 2)); return t < 0.25 ? (t / 0.25) * k : t > 0.75 ? 1 - ((1 - t) / 0.25) * k : k + ((t - 0.25) / 0.5) * (1 - 2 * k); };
      for (let j = 0; j <= m; j++) for (let i = 0; i <= m; i++) {
        const u = lin(i / m, hs[ua]) * 2 - 1, v = lin(j / m, hs[va]) * 2 - 1; const p = [0, 0, 0]; p[ax] = sg * hs[ax]; p[ua] = u * hs[ua]; p[va] = v * hs[va]; const q = p.map((x, k) => Math.max(-(hs[k] - r), Math.min(hs[k] - r, x))); let n = nr(p.map((x, k) => x - q[k])); if (!isFinite(n[0])) n = [0, 0, 0].map((_, k) => (k === ax ? sg : 0));
        const pu = o.puta * (1 - u * u) * (1 - v * v); const w = q.map((x, k) => x + n[k] * r); w[ax] += sg * pu; if (o.bang) w[ax] += sg * o.bang(p[ua], p[va], f); const nn = n.slice(); nn[ua] += (pu > 0 ? 2 * o.puta * u * (1 - v * v) : 0) / hs[ua]; nn[va] += (pu > 0 ? 2 * o.puta * v * (1 - u * u) : 0) / hs[va];
        id.push(this.virs(G, fr.t(w.map((x, k) => x + c[k])), fr.v(nr(nn)), [p[ua] + ax * 0.37, p[va]]));
      }
      const n = [0, 0, 0]; n[ax] = sg; const N = fr.v(n); for (let j = 0; j < m; j++) for (let i = 0; i < m; i++) { const k = j * (m + 1) + i; this.quad(G, [id[k], id[k + 1], id[k + m + 2], id[k + m + 1]], N); }
    }
  };
  /* Paruoštas modelis (CC0). pad – pasaulio padėtis [x,h,y], kampas laipsniais, mast */
  S.modelis = function (pav, pad, kampas, mast, matai, o) {
    const M = B.modeliai && B.modeliai[pav]; if (!M) return; const c = Math.cos((kampas * Math.PI) / 180), s = Math.sin((kampas * Math.PI) / 180), mm = Array.isArray(mast) ? mast : [mast, mast, mast];
    for (const pr of M) { const G = this.grupe((matai && matai[pr.mat]) || pr.mat, Object.assign({ vl: true }, o)); const b = G.pos.length / 3;
      for (let i = 0; i < pr.pos.length / 3; i++) { const x = pr.pos[i * 3] * mm[0], y = pr.pos[i * 3 + 1] * mm[1], z = pr.pos[i * 3 + 2] * mm[2], n = [pr.nor[i * 3], pr.nor[i * 3 + 1], pr.nor[i * 3 + 2]]; this.virs(G, [pad[0] + x * c + z * s, pad[1] + y, pad[2] - x * s + z * c], [n[0] * c + n[2] * s, n[1], -n[0] * s + n[2] * c], [pr.uv[i * 2], pr.uv[i * 2 + 1]]); }
      for (const i of pr.idx) G.idx.push(b + i); }
  };

  /* Judančios dalys */
  S.sukti = function (fr, id, o) { /* o: s,d – vyrio vieta; sk plotis; kryptis +1 (varčia tęsiasi s didėjimo kryptimi) arba -1; h0,h1 */
    const v = fr.plan(o.s, o.d), a0 = (Math.atan2(fr.u[1] * o.kryptis, fr.u[0] * o.kryptis) * 180) / Math.PI, k = o.kampas || 95; /* atsidaro link +n */
    const sg = (o.kryptis > 0 ? 1 : -1) * fr.z(); this.judantys.push({ id, baldas: this.kontekstas.baldas, k: this.kontekstas.k, tipas: 'varcia', vyris: v, sk: o.sk, nuo: a0, iki: a0 + sg * k, h0: o.h0, h1: o.h1, asis: 'y', pivot: [v[0], 0, v[1]], kampas: -sg * k, patikrai: o.patikrai !== false, pav: o.pav || 'Durelės' });
    return id;
  };
  S.stumti = function (fr, id, o) { const P = [fr.plan(o.s0, o.d), fr.plan(o.s1, o.d)]; this.judantys.push({ id, baldas: this.kontekstas.baldas, k: this.kontekstas.k, tipas: 'stalcius', poly: [P[0], P[1], P[1], P[0]], kryptis: o.kr || fr.n, eiga: o.eiga, h0: o.h0, h1: o.h1, patikrai: o.patikrai !== false, pav: o.pav || 'Stalčius' }); return id; };
  S.versti = function (fr, id, o) { /* horizontalus vyris: kampas laipsniais aplink u ašį */ const p = fr.t([o.s, o.h, o.d]); this.judantys.push({ id, baldas: this.kontekstas.baldas, k: this.kontekstas.k, tipas: 'versti', pivot: p, asisV: [fr.u[0] * fr.z(), 0, fr.u[1] * fr.z()], kampas: o.kampas, patikrai: false, pav: o.pav || 'Durelės' }); return id; };

  /* Šviesos šaltiniai skaičiavimui. gr: 0 diena, 1 lubos, 2 LED, 3 jauki */
  S.sviesa = function (o) { this.sviesos.push(Object.assign({ k: this.kontekstas.k }, o)); };

  B.Statyba = Statyba; B.Remas = Remas;
  /* Kontūrų pagalbininkai */
  B.apv = (x0, y0, x1, y1, r, n) => { const R = Array.isArray(r) ? r : [r, r, r, r], out = [], C = [[x0, y0, 180], [x1, y0, 270], [x1, y1, 0], [x0, y1, 90]]; n = n || 8; C.forEach(([x, y, a], i) => { const q = R[i]; if (q < 1e-4) { out.push([x, y]); return; } const cx = x + (x === x0 ? q : -q), cy = y + (y === y0 ? q : -q); for (let j = 0; j <= n; j++) { const w = ((a + (90 * j) / n) * Math.PI) / 180; out.push([cx + Math.cos(w) * q, cy + Math.sin(w) * q]); } }); return out; };
  B.arka = (x0, y0, x1, y1, n) => { const r = (x1 - x0) / 2, cx = (x0 + x1) / 2, cy = y1 - r, out = [[x0, y0], [x1, y0]]; n = n || 24; for (let j = 0; j <= n; j++) { const w = (Math.PI * j) / n; out.push([cx + Math.cos(w) * r, cy + Math.sin(w) * r]); } return out; };
})(typeof globalThis !== 'undefined' ? globalThis : window);
