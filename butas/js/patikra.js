/* SKAITINĖ PATIKRA. Naudojama ir makete („Patikra“), ir testuose: node butas/tests/patikra.test.js */
(function (g) {
  const B = (g.BUTAS = g.BUTAS || {});
  const EPS = 0.004;

  /* Dviejų iškilų daugiakampių persidengimo gylis (0, jei nesiliečia) */
  function persidengimas(P, Q) {
    let min = Infinity;
    for (const poly of [P, Q]) for (let i = 0; i < poly.length; i++) {
      const a = poly[i], b = poly[(i + 1) % poly.length];
      let nx = b[1] - a[1], ny = a[0] - b[0]; const l = Math.hypot(nx, ny); if (l < 1e-9) continue; nx /= l; ny /= l;
      let p0 = 1e9, p1 = -1e9, q0 = 1e9, q1 = -1e9;
      for (const v of P) { const k = v[0] * nx + v[1] * ny; p0 = Math.min(p0, k); p1 = Math.max(p1, k); }
      for (const v of Q) { const k = v[0] * nx + v[1] * ny; q0 = Math.min(q0, k); q1 = Math.max(q1, k); }
      const o = Math.min(p1, q1) - Math.max(p0, q0); if (o <= 0) return 0; min = Math.min(min, o);
    }
    return min;
  }
  const taskasViduj = (p, poly) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const a = poly[i], b = poly[j]; if (a[1] > p[1] !== b[1] > p[1] && p[0] < ((b[0] - a[0]) * (p[1] - a[1])) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
  const ikiAtkarpos = (p, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = dx * dx + dy * dy; const t = l ? Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / l)) : 0; return Math.hypot(p[0] - a[0] - dx * t, p[1] - a[1] - dy * t); };
  const ikiPoly = (p, poly) => { if (taskasViduj(p, poly)) return 0; let m = 1e9; for (let i = 0; i < poly.length; i++) m = Math.min(m, ikiAtkarpos(p, poly[i], poly[(i + 1) % poly.length])); return m; };
  const varcia = (v, sk, kampas, st) => { const a = (kampas * Math.PI) / 180, ux = Math.cos(a), uy = Math.sin(a), n = st || 0.02; return [[v[0], v[1]], [v[0] + ux * sk, v[1] + uy * sk], [v[0] + ux * sk - uy * n, v[1] + uy * sk + ux * n], [v[0] - uy * n, v[1] + ux * n]]; };

  function turiai() {
    const out = [];
    for (const b of B.baldai) for (const t of b.t) out.push(Object.assign(B.turis(t), { b, t }));
    return out;
  }
  /* Sienų atkarpos be angų */
  function sienuAtkarpos() {
    const out = [];
    for (const id in B.sienos) {
      const L = B.sienosRemas(id).L; let nuo = 0;
      const an = B.angos.filter((a) => a.h0 === 0 && (a.siena === id)).map((a) => [a.s0, a.s1])
        .concat(B.angos.filter((a) => a.pora === id).map((a) => { const p = B.planTaskas(a.siena, a.s0, 0), q = B.planTaskas(a.siena, a.s1, 0), r = B.sienosRemas(id); const f = (z) => (z[0] - r.p[0]) * r.u[0] + (z[1] - r.p[1]) * r.u[1]; return [Math.min(f(p), f(q)), Math.max(f(p), f(q))]; })).sort((a, b) => a[0] - b[0]);
      for (const [a, b] of an) { if (a > nuo) out.push([B.planTaskas(id, nuo, 0), B.planTaskas(id, a, 0)]); nuo = b; }
      if (nuo < L) out.push([B.planTaskas(id, nuo, 0), B.planTaskas(id, L, 0)]);
    }
    /* angokraščiai tarp kambarių */
    for (const a of B.angos.filter((x) => x.tipas === 'durys')) for (const s of [a.s0, a.s1]) { const st = a.storis || 0.14; out.push([B.planTaskas(a.siena, s, 0), B.planTaskas(a.siena, s, -st)]); }
    return out;
  }

  /* Plačiausias takas tarp dviejų taškų: didžiausias įmanomas siauriausios vietos plotis. Atstumų laukas d bendras visiems takams su tomis pačiomis durimis. */
  function takuLaukas(kliutys, sienos) {
    const z = 0.01, X0 = -0.1, Y0 = -0.1, W = Math.ceil(11.2 / z), H = Math.ceil(5.9 / z), d = new Float32Array(W * H).fill(-1);
    const K = kliutys.map((k) => { const x = k.map((p) => p[0]), y = k.map((p) => p[1]); return [Math.min(...x), Math.min(...y), Math.max(...x), Math.max(...y), k]; }).concat(sienos.map((s) => [Math.min(s[0][0], s[1][0]), Math.min(s[0][1], s[1][1]), Math.max(s[0][0], s[1][0]), Math.max(s[0][1], s[1][1]), s, 1]));
    const atst = (i) => { if (d[i] >= 0) return d[i]; const p = [X0 + (i % W) * z, Y0 + ((i / W) | 0) * z]; let m = 9; for (const q of K) { const dx = Math.max(q[0] - p[0], p[0] - q[2], 0), dy = Math.max(q[1] - p[1], p[1] - q[3], 0); if (dx * dx + dy * dy >= m * m) continue; m = Math.min(m, q[5] ? ikiAtkarpos(p, q[4][0], q[4][1]) : ikiPoly(p, q[4])); if (m < 0.02) break; } return (d[i] = m); };
    return { z, X0, Y0, W, H, atst };
  }
  function takas(nuo, iki, L) {
    const { z, X0, Y0, W, H, atst } = L, idx = (p) => Math.round((p[0] - X0) / z) + W * Math.round((p[1] - Y0) / z), S = idx(nuo), T = idx(iki), K = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
    /* 1. plačiausias kelias: visada tęsiama nuo laisviausio pasiekto langelio */
    const kr = (i) => Math.min(1600, Math.floor(atst(i) * 2000)), kib = Array.from({ length: 1601 }, () => []), buvo = new Uint8Array(W * H); let g = kr(S), r = -1; kib[g].push(S); buvo[S] = 1;
    for (; g > 80 && r < 0; g--) while (kib[g].length) { const c = kib[g].pop(); if (c === T) { r = g / 2000; break; } const x = c % W, y = (c / W) | 0; for (const [dx, dy] of K) { const n = (y + dy) * W + x + dx; if (x + dx < 0 || x + dx >= W || n < 0 || n >= W * H || buvo[n]) continue; buvo[n] = 1; kib[Math.min(g, kr(n))].push(n); } }
    if (r < 0) return { plotis: 0, vieta: nuo };
    /* 2. trumpiausias kelias tokio pločio */
    const prev = new Int32Array(W * H).fill(-1); prev[S] = S; let eil = [S], siaur = T;
    paieska: while (eil.length) { const nx = []; for (const c of eil) { if (c === T) { for (let q = T; q !== S; q = prev[q]) if (atst(q) < atst(siaur)) siaur = q; if (atst(S) < atst(siaur)) siaur = S; break paieska; } const x = c % W, y = (c / W) | 0; for (const [dx, dy] of K) { const n = (y + dy) * W + x + dx; if (n >= 0 && n < W * H && prev[n] < 0 && atst(n) >= r) { prev[n] = c; nx.push(n); } } } eil = nx; }
    return { plotis: 2 * r, vieta: [X0 + (siaur % W) * z, Y0 + ((siaur / W) | 0) * z] };
  }

  B.visi.takai = [
    { id: 't1', pav: 'Lauko durys → salonas', nuo: [2.05, 5.05], iki: [4.7, 5.2], min: 0.75 },
    { id: 't2', pav: 'Lauko durys → virtuvė', nuo: [2.05, 5.05], iki: [2.0, 2.2], min: 0.68 },
    { id: 't3', pav: 'Lauko durys → miegamasis 1', nuo: [2.05, 5.05], iki: [3.2, 3.9], min: 0.7 },
    { id: 't4', pav: 'Virtuvės durys → darbo zona', nuo: [2.0, 2.2], iki: [1.0, 1.05], min: 0.7, k: 'virtuve' },
    { id: 't5', k: 'uosviene', v: 'BC', pav: 'Miegamojo durys → spinta', nuo: [3.2, 3.9], iki: [4.0, 3.36], min: 0.65 }, { id: 't5', k: 'uosviene', v: 'A', pav: 'Miegamojo durys → spinta', nuo: [3.2, 3.9], iki: [3.7, 2.8], min: 0.74 },
    { id: 't7', k: 'vonia', v: 'A', pav: 'Koridorius → unitazas ir praustuvas', nuo: [2.0, 4.0], iki: [1.15, 3.45], min: 0.6, atidaryti: 'd-vonia' }, { id: 't7', k: 'vonia', v: 'B', pav: 'Koridorius → unitazas', nuo: [2.0, 4.0], iki: [1.05, 4.0], min: 0.6, atidaryti: 'd-vonia' },
    { id: 't6', k: 'uosviene', v: 'C', pav: 'Palei lovą iki lango', nuo: [4.2, 3.25], iki: [4.2, 1.2], min: 0.8 }, { id: 't6', k: 'uosviene', v: 'A', pav: 'Palei lovą iki lango', nuo: [3.7, 3.3], iki: [3.7, 0.7], min: 0.8 }, { id: 't6', k: 'uosviene', v: 'B', pav: 'Palei lovą iki lango', nuo: [3.6, 3.3], iki: [3.6, 1.3], min: 0.8 }
  ];
  B.parinkti({});

  B.patikra = function (judantys) {
    const R = { klaidos: [], pastabos: [], takai: [], poros: 0, varciu: 0, taskai: 0 };
    const T = turiai();
    /* 1. Baldai telpa į kambarį */
    for (const v of T) {
      if (v.b.id === 'k-nisa' || v.b.nisoje || v.b.id === 'k-antresole') continue;
      const gr = B.kambariai[v.b.k].grindys;
      for (const p of v.poly) if (!taskasViduj(p, gr) && ikiPoly(p, gr) > EPS) R.klaidos.push(`${v.b.pav}: išlenda už kambario ribų (${p.map((n) => n.toFixed(2))})`);
      if (v.h1 > B.LUBOS + EPS) R.klaidos.push(`${v.b.pav}: aukščiau lubų`);
    }
    /* 2. Baldai nesikerta */
    for (let i = 0; i < T.length; i++) for (let j = i + 1; j < T.length; j++) {
      const a = T[i], b = T[j]; if (a.b === b.b) continue; R.poros++;
      if (Math.min(a.h1, b.h1) - Math.max(a.h0, b.h0) <= EPS) continue;
      const o = persidengimas(a.poly, b.poly); if (o > EPS) R.klaidos.push(`Kertasi: ${a.b.pav} ir ${b.b.pav} (${(o * 100).toFixed(1)} cm)`);
    }
    /* 3. Baldai neuždengia langų ir durų angų */
    for (const a of B.angos.filter((x) => x.tipas !== 'nisa')) for (const id of [a.siena, a.pora]) {
      if (!id) continue; let p = B.planTaskas(a.siena, a.s0, 0), q = B.planTaskas(a.siena, a.s1, 0);
      if (id === a.pora) { const st = a.storis; p = B.planTaskas(a.siena, a.s0, -st); q = B.planTaskas(a.siena, a.s1, -st); }
      const n = B.sienosRemas(id).n, gylis = a.tipas === 'durys' || a.tipas === 'balkonas' ? 0.5 : 0.1, P = [p, q, [q[0] + n[0] * gylis, q[1] + n[1] * gylis], [p[0] + n[0] * gylis, p[1] + n[1] * gylis]];
      for (const v of T) { if (Math.min(v.h1, a.h1) - Math.max(v.h0, a.h0) <= EPS) continue; const o = persidengimas(P, v.poly); if (o > EPS) R.klaidos.push(`${v.b.pav} užstoja angą ${a.id} (${(o * 100).toFixed(1)} cm)`); }
    }
    /* 4. Kambarių durys atsidaro iki galo ir neatsitrenkia į baldus */
    for (const d of B.durys) {
      R.varciu++;
      for (let i = 0; i <= 18; i++) { const k = d.nuo + ((d.iki - d.nuo) * i) / 18, P = varcia(d.vyris, d.sk, k, 0.001);
        for (const v of T) { if (v.h0 > 2.03) continue; const o = persidengimas(P, v.poly); if (o > 0.0009 && (v.b.id !== 'k-antresole')) { R.klaidos.push(`${B.angos.find((a) => a.id === d.id).pav} kliudo: ${v.b.pav} (${Math.round(k)}°)`); break; } } }
    }
    /* 4b. Langų varčios atsidaro į vidų 90° ir nekliudo nei baldų, nei pakabinamų šviestuvų */
    for (const a of B.angos.filter((x) => x.tipas === 'langas')) for (const q of [0, 1]) { R.varciu++; const v = B.planTaskas(a.siena, q ? a.s1 - 0.06 : a.s0 + 0.06, -0.18), sk = (a.s1 - a.s0) / 2 - 0.06, kr = Math.atan2(B.sienosRemas(a.siena).u[1], B.sienosRemas(a.siena).u[0]) * 180 / Math.PI;
      for (let i = 0; i <= 15; i++) { const P = varcia(v, sk, kr + (q ? 180 - i * 6 : i * 6), 0.001); for (const t of T) if (t.b.k === B.sienos[a.siena].k && t.h1 > a.h0 + 0.05 && t.h0 < a.h1 && persidengimas(P, t.poly) > 0.0009) R.klaidos.push(`Langas kliudo: ${t.b.pav}`); for (const e of B.elektra) if (e.id === 'V-L4' && e.k === B.sienos[a.siena].k && ikiPoly([e.x, e.y], P) < 0.17) R.klaidos.push(`Langas kliudo šviestuvą ${e.id}`); } }
    /* 5. Baldų durelės ir stalčiai */
    for (const m of judantys || []) {
      if (!m.patikrai) continue; R.varciu++;
      const nariai = []; const n = m.tipas === 'stalcius' ? 1 : 12;
      for (let i = 1; i <= n; i++) {
        if (m.tipas === 'stalcius') { const [a, b, c, d] = m.poly, k = m.eiga, u = m.kryptis; nariai.push([[a[0] + u[0] * 0.004, a[1] + u[1] * 0.004], [b[0] + u[0] * 0.004, b[1] + u[1] * 0.004], [b[0] + u[0] * k, b[1] + u[1] * k], [a[0] + u[0] * k, a[1] + u[1] * k]]); }
        else nariai.push(varcia(m.vyris, m.sk - 0.004, m.nuo + ((m.iki - m.nuo) * i) / n, 0.001));
      }
      let bl = null;
      for (const P of nariai) for (const v of T) { if (v.b.id === m.baldas || v.b.lengvas || v.b.plokscias && v.t.d1 <= 0.03) continue; if (Math.min(v.h1, m.h1) - Math.max(v.h0, m.h0) <= EPS) continue; const o = persidengimas(P, v.poly); if (o > 0.006 && !bl) bl = v.b.pav; }
      const sienos = sienuAtkarpos(); for (const P of nariai) for (const c of [P[1], P[2]]) { for (const s of sienos) if (!bl && ikiAtkarpos(c, s[0], s[1]) < 0.003) bl = 'siena'; }
      if (bl) R.klaidos.push(`${m.pav || m.id} (${(B.baldai.find((b) => b.id === m.baldas) || {}).pav}) atsitrenkia: ${bl}`);
    }
    /* 6. Praėjimai */
    const S = sienuAtkarpos(), kl = T.filter((v) => v.h0 < 1.9 && v.h1 > 0.05 && !(v.b.plokscias && v.h0 > 0.8)).map((v) => v.poly);
    const varcios = (atv) => B.durys.map((d) => varcia(d.vyris, d.sk, d.pradinis || d.id === atv ? d.iki : d.nuo, d.id === 'd-svetaine' || d.id === 'd-miegamasis' ? -0.04 : 0.04));
    const laukai = {}; for (const t of B.takai) { const rk = t.atidaryti || '-', r = takas(t.nuo, t.iki, laukai[rk] || (laukai[rk] = takuLaukas(kl.concat(varcios(t.atidaryti)), S))); r.id = t.id; r.pav = t.pav; r.min = t.min; R.takai.push(r); if (r.plotis < t.min) R.klaidos.push(`Per siaura: ${t.pav} – ${(r.plotis * 100).toFixed(0)} cm`); }
    /* 7. Elektra */
    const duj = B.inzinerija.find((x) => x.id === 'dujos'), dp = B.planTaskas(duj.siena, duj.s, 0), pl = [0.45, 1.8, 0.22];
    for (const e of B.elektra) {
      R.taskai++; const v = B.elVieta(e);
      if (e.siena && (e.s < 0.04 || e.s > B.sienosRemas(e.siena).L - 0.04)) R.klaidos.push(`${e.id}: per arti sienos kampo`);
      if (e.siena) for (const a of B.angos) if (a.siena === e.siena && a.tipas !== 'nisa' && e.s > a.s0 - 0.04 && e.s < a.s1 + 0.04 && e.h > a.h0 && e.h < a.h1) R.klaidos.push(`${e.id}: patenka į angą ${a.id}`);
      if ((e.tipas === 'lizdas' || e.tipas === 'jungiklis') && e.k === 'virtuve') {
        const pus = ((e.sk || 1) * 0.071) / 2, L = Math.hypot(v.x - dp[0], v.y - dp[1]), vert = Math.max(0, duj.h0 - v.h, v.h - duj.h), at = Math.hypot(Math.max(0, L - pus), vert);
        e.ikiDuju = at; if (at < 0.5) R.klaidos.push(`${e.id}: iki dujų vamzdžio tik ${(at * 100).toFixed(0)} cm`);
        const kr = Math.hypot(v.x - pl[0], v.y - pl[1]) - pl[2] - pus; if (v.h > 0.85 && v.h < 1.6 && kr < 0.5) R.klaidos.push(`${e.id}: iki kriauklės tik ${(kr * 100).toFixed(0)} cm`);
      }
    }
    /* Vonios zonos: 230 V lizdai bent 0,6 m nuo dušo krašto */
    const dus = B.turis(B.baldai.find((b) => b.id === 'n-dusas' || b.id === 'n-vonia').t[0]).poly;
    for (const e of B.elektra) if (e.k === 'vonia' && e.tipas === 'lizdas') { const v = B.elVieta(e), at = ikiPoly([v.x, v.y], dus); e.ikiDuso = at; if (at < 0.6) R.klaidos.push(`${e.id}: iki dušo ar vonios tik ${(at * 100).toFixed(0)} cm`); }
    const el = B.elektra.filter((e) => e.siena && (e.tipas === 'lizdas' || e.tipas === 'jungiklis' || e.tipas === 'rysys'));
    for (let i = 0; i < el.length; i++) for (let j = i + 1; j < el.length; j++) { const a = el[i], b = el[j]; if (a.siena === b.siena && Math.abs(a.h - b.h) < 0.08 && Math.abs(a.s - b.s) < (((a.sk || 1) + (b.sk || 1)) * 0.071) / 2) R.klaidos.push(`${a.id} ir ${b.id} persidengia`); }
    /* Darbo atstumai */
    R.atstumai = B.praejimai.filter((p) => p.min).map((p) => [`${B.kambariai[p.k].pav}: ${/^TV/.test(p.pav) ? p.pav : p.pav[0].toLowerCase() + p.pav.slice(1)}`, Math.hypot(p.a[0] - p.b[0], p.a[1] - p.b[1]), p.min]).concat([['Degikliai – gartraukis (aukštis)', 1.62 - 0.9, 0.65], ['Kriauklės kraštas – viryklė', 1.8 - 0.22 - 1.35, 0.2]]).map(([pav, v, min]) => ({ pav, v, min, ok: v >= min - 1e-6 }));
    for (const a of R.atstumai) if (!a.ok) R.klaidos.push(`${a.pav}: ${(a.v * 100).toFixed(0)} cm < ${(a.min * 100).toFixed(0)} cm`);
    return R;
  };
  B._geo = { persidengimas, ikiPoly, ikiAtkarpos, taskasViduj, varcia, turiai, sienuAtkarpos };
})(typeof globalThis !== 'undefined' ? globalThis : window);
