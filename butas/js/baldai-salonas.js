/* SALONAS (raktas kode: svetaine). Vietos sutampa su kambariai-salonas.js. */
(function (g) {
  const B = (g.BUTAS = g.BUTAS || {}), T = 0.018;
  B._salonas = function (R) {
    const { st, H, W, PL, D, ID, apd, korpusas, frontas, stalcius, knygos, indas, puodelis, krepsys, sakeles, uzuolaida, led, radiatorius, dangtis, M } = R, { S1, S2, S3, S4 } = W, k = 'svetaine', v = B.var.svetaine, yra = (id) => B.baldai.some((b) => b.id === id), pl = (id) => B.baldai.find((b) => b.id === id).t[0].plan, el = (id) => B.elektra.find((e) => e.id === id);
    const arka = (fr, a, b, h1, mat) => st.isspaudimas(fr, B.arka(a, 0.07, b, h1, 48), 'sh', 0, 0.003, mat || 'molis', { be: 'g', uv0: [0, 0] });
    const spinteles = (S, a, b, d, n, z) => { const w = (b - a) / n; dangtis(S, a, b, 0, d); korpusas(S, a, b, 2.05, H - 0.002, 0, d - 0.019, []); apd(S, a, b, 2.048, 2.05, 0, d, 'azuolas', 'a', { gr: 'h' }); for (let i = 0; i < n; i++) frontas(S, i % 2 ? 'r' : 'k', a + i * w, a + (i + 1) * w, 2.05, H - 0.004, d - 0.019, z, { rank: 'z', ril: 0.05, pav: 'Spintelės durelės' }); };

    /* knygų lentynos virš apšviestos arkos šuniui, S sienoje nuo a iki b */
    const suoArka = (S, a, b, d) => { dangtis(S, a, b, 0, d);
        const P = [[a, 0], [a + 0.06, 0]], r = 0.44, c = (a + b) / 2; for (let i = 0; i <= 22; i++) { const w = Math.PI * (1 - i / 22); P.push([c + Math.cos(w) * r, 0.3 + Math.sin(w) * r]); } P.push([b - 0.06, 0], [b, 0], [b, 0.8], [a, 0.8]); st.isspaudimas(S, P, 'sh', d - 0.03, d, 'azuolas', { gr: 'h' }); apd(S, a, b, 0, 0.8, 0, 0.012, 'molis', 'd'); apd(S, a, a + 0.012, 0, 0.8, 0, d - 0.03, 'azuolas', 'r'); apd(S, b - 0.012, b, 0, 0.8, 0, d - 0.03, 'azuolas', 'k'); D(S, [a, 0.775, 0], [b, 0.802, d], 'azuolas', { be: 'gkr', gr: 'h' }); led(S, [c - 0.25, 0.762, 0.2], [c + 0.25, 0.77, 0.212], 2, [0, -1, 0], 1.6);
        M.lentynos(S, a, b, 0.8, 2.05, d - 0.03, [0.803, 1.16, 1.46, 1.76]); korpusas(S, a, b, 2.05, H - 0.002, 0, d - 0.019, []); apd(S, a, b, 2.048, 2.05, 0, d, 'azuolas', 'a', { gr: 'h' }); for (const [t, x0, x1] of [['k', a, c], ['r', c, b]]) frontas(S, t, x0, x1, 2.05, H - 0.004, d - 0.019, 'zalia', { rank: 'z', ril: 0.05, pav: 'Antresolės durelės' }); };
    /* keturi stalčiai, virš jų knygų lentynos ir antresolė */
    const knygynas = (S, e, f, d) => { const c = (e + f) / 2, dd = d - 0.019; dangtis(S, e, f, 0, d); apd(S, e, f, 0, 0.08, 0, dd - 0.04, 'juoda', 'd'); korpusas(S, e, f, 0.08, 0.62, 0, dd - 0.02, []); for (let i = 0; i < 2; i++) for (const [a, b] of [[e, c], [c, f]]) stalcius(S, a, b, 0.08 + i * 0.27, 0.35 + i * 0.27, dd, dd - 0.05, 'zalia', { pav: 'Stalčius', ril: 0.09 }); D(S, [e, 0.62, 0], [f, 0.645, d], 'riesutas', { be: 'gkr', gr: 'h' }); M.lentynos(S, e, f, 0.645, 2.05, d - 0.01, [0.648, 1.0, 1.33, 1.66]); korpusas(S, e, f, 2.05, H - 0.002, 0, dd, []); for (const [t, a, b] of [['k', e, c], ['r', c, f]]) frontas(S, t, a, b, 2.05, H - 0.004, dd, 'zalia', { rank: 'z', ril: 0.05, pav: 'Antresolės durelės' }); apd(S, f - 0.002, f, 0, H, 0, d, 'zalia', 'r'); };
    /* kampinė sofa: kampas prie S1, y0 – nugara, y1 – ilgosios dalies galas, x1 – trumposios galas; r1 – ilgosios porankis */
    const kampine = (y0, y1, x1, r1, mat, sed = 2 /* sėdynės ilgojoje dalyje be kampo */) => { const G = 0.95, L = y1 - y0, F = new B.Remas([5.28, y1], [0, -1], [1, 0]), E = new B.Remas([5.28 + G, y0], [1, 0], [0, 1]), w = x1 - 5.28 - G, v0 = (L - G - r1) / sed; M.sofa(F, L, G, mat, { n: sed + 1, h: 0.82, r1, r2: 0, ribos: [...Array.from({ length: sed + 1 }, (_, i) => r1 + i * v0), L] }); M.sofa(E, w, G, mat, { n: 1, h: 0.82, r1: 0, r2: 0.14, nug: -G, ribos: [0, w - 0.14] });
      /* kampo atlošas iš antros pusės */ st.minkstas(E, [-G + 0.27, 0.41, 0.05], [-0.003, 0.82, 0.27], mat, { r: 0.085, puta: 0.03, n: 12 }); return [F, E]; };

    const ilgaSofa = () => { const [F, E] = kampine(0.3, 3.9, 7.2, 0.14, 'aksomasZ', 4); M.pagalve(F, 0.4, 0.45, 0.36, 0.46, 0.4, 0.15, 'linasM', -0.3, { suk: 0.12 }); M.pagalve(F, 2.02, 0.45, 0.36, 0.46, 0.4, 0.15, 'linasM', -0.3, { suk: 0.1 }); M.pagalve(F, 2.4, 0.45, 0.42, 0.4, 0.34, 0.14, 'linasZ', -0.42, { suk: -0.12 }); M.pagalve(F, 3.16, 0.45, 0.42, 0.44, 0.36, 0.15, 'linas', -0.35, { suk: -0.5 }); M.pagalve(E, 0.56, 0.45, 0.37, 0.44, 0.34, 0.14, 'linasM', -0.3, { suk: -0.12 }); };

    /* ——— langas, palangė, augalai, užuolaidos ——— */
    st.kam(k, 's-radiatorius'); radiatorius(S2, 0.55, 1.75, 0.13, 0.68);
    st.kam(k, 's-palange'); D(S2, [0.33, 0.812, 0.0], [1.96, 0.8505, 0.24], 'azuolas', { r: 0.004, gr: 'h', be: 'g' }); for (let i = 0; i < 24; i++) D(S2, [0.56 + i * 0.05, 0.85, 0.07], [0.585 + i * 0.05, 0.8515, 0.13], 'juoda', { vl: true, astri: 1, be: 'gkra' }); for (const s of [0.42, 1.87]) D(S2, [s - 0.012, 0.66, 0.0], [s + 0.012, 0.812, 0.18], 'misinga', { vl: true, r: 0.002 }); M.palangesAugalai(S2, 0.4, 1.92, 0.851, 0.17, 7);
    st.kam(k, 'uzuolaidos'); M.uzuolSine(S2, 0.03, 3.05); uzuolaida(S2, 0.34, 1.98, 0.87, H - 0.02, 0.052, 'uzuolaida', 0.12, 0.012); uzuolaida(S2, 0.05, 0.34, 0.03, H - 0.02, 0.07, 'linasM', 0.085, 0.024); uzuolaida(S2, 2.79, 3.03, 0.03, H - 0.02, 0.07, 'linasM', 0.085, 0.024);
    st.kam(k, 'S-L1', { virs: true }); { const e = el('S-L1'); M.rutuliai(e.x, e.y); }
    st.kam(k, 's-suo'); { const p = pl('s-suo'); M.guolis(...p, 'linasZ'); }

    if (v === 'A') {
      st.kam(k, 'arka'); arka(S1, 2.42, 4.66, 2.28); arka(S4, 0.12, 1.62, 2.0);
      st.kam(k, 'kilimas'); M.kilimas(5.95, 0.92, 7.72, 3.24);
      st.kam(k, 's-sofa'); { const F = new B.Remas([5.28, 3.38], [0, -1], [1, 0]); M.sofa(F, 2.6, 0.95, 'aksomasZ', { n: 3, sez: [0.9, 1.58] }); M.pagalve(F, 0.42, 0.45, 0.36, 0.46, 0.44, 0.15, 'linasM', -0.3, { suk: 0.12 }); M.pagalve(F, 0.78, 0.45, 0.42, 0.42, 0.38, 0.14, 'linas', -0.42, { suk: -0.15 }); M.pagalve(F, 2.3, 0.45, 0.36, 0.48, 0.45, 0.15, 'linas', -0.3, { suk: -0.1 }); M.pagalve(F, 1.98, 0.45, 0.43, 0.4, 0.34, 0.14, 'linasM', -0.45, { suk: 0.1 }); st.minkstas(F, [1.72, 0.3, 1.12], [2.61, 0.474, 1.44], 'linas', { r: 0.02, puta: 0.004, n: 14, be: 'a' }); }
      st.kam(k, 'paveikslai'); M.paveikslas(S1, 2.86, 1.22, 3.28, 1.82, 2); M.paveikslas(S1, 3.36, 1.22, 3.78, 1.82, 0, 'misinga'); M.paveikslas(S1, 3.86, 1.22, 4.28, 1.82, 1);
      st.kam(k, 'S-L7'); M.bra(S1, 2.12, 1.55);
      st.kam(k, 's-staliukas'); { const p = pl('s-staliukas'), x = (p[0] + p[2]) / 2, y = (p[1] + p[3]) / 2; M.staliukas(x, y, 0.28, 0.42, 'riesutas'); D(PL, [x - 0.14, 0.42, y - 0.02], [x + 0.08, 0.446, y + 0.14], 'd3', { vl: true, r: 0.003 }); D(PL, [x - 0.12, 0.446, y], [x + 0.07, 0.466, y + 0.13], 'd1', { vl: true, r: 0.003 }); indas(PL, x + 0.1, 0.42, y - 0.12, 0.05, 0.14, 'keramika'); sakeles(PL, x + 0.1, 0.54, y - 0.12, 4, 0.22, 'd2'); }
      st.kam(k, 's-staliukas2'); { const p = pl('s-staliukas2'), x = (p[0] + p[2]) / 2, y = (p[1] + p[3]) / 2; M.staliukas(x, y, 0.19, 0.5, 'd1'); puodelis(PL, x, 0.5, y, 'keramika'); }
      st.kam(k, 's-sekcija'); M.vitrina(S3, 0.86, 1.48, 0.38, { soniniai: 'kr' }); M.tvZona(S3, 1.48, 2.8, { d: 0.38 }); M.spinta(S3, 2.8, 3.22, 0.38, { n: 1, vyr: 'r', soniniai: 'kr' }); st.modelis('decor.vase-tall', S3.t([2.68, 0.622, 0.2]), 0, 0.55); D(S3, [1.6, 0.622, 0.1], [2.3, 0.68, 0.18], 'juoda', { vl: true, r: 0.012 });
      st.kam(k, 's-tv'); M.tv(S3, 2.14, 1.095, 1.23, 0.71);
      /* valgomojo kampas */
      st.kam(k, 's-suolas'); M.suolas(S4, 0, 1.74, 0.48, 'aksomasM', { sed: 2 }); { M.suolas(S3, 4.4, 5.14, 0.48, 'aksomasM', { sed: 1 }); for (let i = 0; i < 3; i++) st.minkstas(S3, [5.141 + i * 0.133, 0.48, 0.0], [5.273 + i * 0.133, 0.95, 0.08], 'aksomasM', { r: 0.037, puta: 0.012, n: 6, be: 'g' }); M.pagalve(S4, 0.4, 0.468, 0.2, 0.42, 0.38, 0.13, 'linas', -0.28, { suk: 0.1 }); M.pagalve(S4, 1.45, 0.468, 0.2, 0.42, 0.38, 0.13, 'linasZ', -0.28, { suk: -0.1 }); }
      st.kam(k, 's-stalas'); { const p = pl('s-stalas'), x = 7.32, y = 4.86; st.isspaudimas(PL, B.apv(p[0], p[1], p[2], p[3], 0.16, 12), 'sd', 0.722, 0.75, 'riesutas', { gr: 'h' }); st.isspaudimas(PL, B.apv(p[0] + 0.014, p[1] + 0.014, p[2] - 0.014, p[3] - 0.014, 0.146, 12), 'sd', 0.712, 0.722, 'misinga', { be: 'd' }); st.sukinys(PL, [x, 0, y + 0.04], [[0, 0], [0.2, 0], [0.2, 0.01], [0.09, 0.03], [0.055, 0.12], [0.05, 0.45], [0.08, 0.66], [0.17, 0.712]], 'juoda', { n: 34 }); indas(PL, x + 0.02, 0.75, y - 0.02, 0.075, 0.17, 'd3'); sakeles(PL, x + 0.02, 0.9, y - 0.02, 6, 0.24, 'lapas'); st.sukinys(PL, [x - 0.36, 0.75, y + 0.05], [[0, 0], [0.05, 0], [0.12, 0.045], [0.125, 0.05], [0.05, 0.012], [0, 0.01]], 'keramika', { n: 30 }); for (const [a, b] of [[-0.39, 0.03], [-0.33, 0.07], [-0.36, 0.0]]) st.sukinys(PL, [x + a, 0.765, y + b], [[0, 0], [0.025, 0.006], [0.036, 0.034], [0.024, 0.06], [0, 0.058]], 'd1', { n: 14 }); }
      for (const id of ['s-taburete1', 's-taburete2']) { const p = pl(id); st.kam(k, id); M.taburete((p[0] + p[2]) / 2, (p[1] + p[3]) / 2, 'aksomasZ'); }
      st.kam(k, 's-virs', { virs: true }); spinteles(S4, 0, 1.74, 0.33, 3, 'aviza'); apd(S4, 1.738, 1.74, 2.05, H, 0, 0.33, 'aviza', 'r'); led(S4, [0.03, 2.038, 0.05], [1.71, 2.0475, 0.065], 2, [0, -1, 0], 8);
      st.kam(k, 'paveikslai2'); M.paveikslas(S4, 0.34, 1.16, 0.68, 1.64, 5, 'misinga'); M.paveikslas(S4, 0.76, 1.16, 1.1, 1.64, 7);
      /* sieninis laikrodis */ st.kam(k, 'laikrodis'); { const c = 4.9, h = 1.62; st.vamzdis(S3, [[c, h, 0], [c, h, 0.035]], 0.155, 'riesutas', { n: 40 }); st.vamzdis(S3, [[c, h, 0.035], [c, h, 0.037]], 0.138, 'balta', { n: 40 }); for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6, q = (r) => [c + Math.sin(a) * r, h + Math.cos(a) * r, 0.0385]; st.vamzdis(S3, [q(0.112), q(0.128)], i % 3 ? 0.0015 : 0.003, 'juoda', { n: 5 }); } for (const [a, l, r] of [[5.3, 0.07, 0.004], [1.05, 0.105, 0.0028]]) st.vamzdis(S3, [[c, h, 0.041], [c + Math.sin(a) * l, h + Math.cos(a) * l, 0.041]], r, 'juoda', { n: 6 }); st.vamzdis(S3, [[c, h, 0.037], [c, h, 0.044]], 0.008, 'misinga', { n: 12 }); }
      st.kam(k, 'S-L2', { virs: true }); M.pakabinamas(7.32, 4.86, 1.5, 'd1');
      st.kam(k, 'palme'); M.palme(S1, 5.22, 0.26, 1.75, 'd3');
    }
    if (v === 'B') {
      st.kam(k, 'arka'); arka(S1, 1.4, 3.42, 2.24);
      st.kam(k, 'kilimas'); M.kilimas(6.0, 2.24, 7.72, 4.18);
      st.kam(k, 's-suolas'); { const F = new B.Remas([5.28, 1.92], [0, -1], [1, 0]); M.suolas(F, 0, 1.5, 0.48, 'aksomasM', { sed: 2 }); M.pagalve(F, 0.3, 0.468, 0.2, 0.42, 0.38, 0.13, 'linas', -0.28, { suk: 0.1 }); }
      st.kam(k, 's-stalas'); { const p = pl('s-stalas'); st.isspaudimas(PL, B.apv(p[0], p[1], p[2], p[3], 0.16, 12), 'sd', 0.722, 0.75, 'riesutas'); st.isspaudimas(PL, B.apv(p[0] + 0.014, p[1] + 0.014, p[2] - 0.014, p[3] - 0.014, 0.146, 12), 'sd', 0.712, 0.722, 'misinga', { be: 'd' }); for (const y of [0.82, 1.52]) st.isspaudimas(PL, B.apv(6.0, y - 0.09, 6.2, y + 0.09, 0.088, 8), 'sd', 0, 0.712, 'riesutas', { be: 'dg', gr: 'v' }); D(PL, [6.075, 0.16, 0.86], [6.125, 0.21, 1.48], 'riesutas', { r: 0.003 }); indas(PL, 6.1, 0.75, 1.17, 0.08, 0.19, 'd3'); sakeles(PL, 6.1, 0.92, 1.17, 7, 0.26, 'lapas'); for (const [x, y] of [[5.9, 0.72], [5.9, 1.62], [6.32, 0.7], [6.32, 1.64]]) { st.sukinys(PL, [x, 0.75, y], [[0, 0], [0.07, 0], [0.12, 0.014], [0.12, 0.017], [0.07, 0.006], [0, 0.005]], 'keramika', { n: 26 }); } puodelis(PL, 5.92, 0.75, 1.02, 'd1'); }
      for (const i of [1, 2, 3]) { const p = pl('s-kede' + i); st.kam(k, 's-kede' + i); M.kede(6.54, (p[1] + p[3]) / 2, 90, 'linasZ'); }
      st.kam(k, 's-sofa'); { const F = new B.Remas([5.28, 4.26], [0, -1], [1, 0]); M.sofa(F, 2.1, 0.92, 'aksomasZ', { n: 3, r1: 0.14, r2: 0.14 }); M.pagalve(F, 0.36, 0.45, 0.35, 0.46, 0.44, 0.15, 'linasM', -0.3, { suk: 0.12 }); M.pagalve(F, 1.76, 0.45, 0.35, 0.46, 0.44, 0.15, 'linas', -0.3, { suk: -0.12 }); M.pagalve(F, 1.46, 0.45, 0.42, 0.4, 0.34, 0.13, 'linasM', -0.45, { suk: 0.1 }); }
      st.kam(k, 'paveikslai'); M.paveikslas(S1, 1.78, 1.2, 2.2, 1.8, 2); M.paveikslas(S1, 2.27, 1.2, 2.69, 1.8, 0, 'misinga'); M.paveikslas(S1, 2.76, 1.2, 3.12, 1.72, 1);
      st.kam(k, 'S-L7'); M.bra(S1, 3.58, 1.55);
      st.kam(k, 's-staliukas'); { const p = pl('s-staliukas'), x = (p[0] + p[2]) / 2, y = (p[1] + p[3]) / 2; M.staliukas(x, y, 0.28, 0.42, 'riesutas'); D(PL, [x - 0.14, 0.42, y - 0.02], [x + 0.08, 0.446, y + 0.14], 'd3', { vl: true, r: 0.003 }); puodelis(PL, x + 0.1, 0.42, y - 0.12, 'd1'); }
      st.kam(k, 's-sekcija'); M.vitrina(S3, 0.86, 1.38, 0.38, { soniniai: 'k', n: 1, vyr: 'k' }); M.vitrina(S3, 1.38, 1.9, 0.38, { soniniai: 'r', n: 1, vyr: 'r' }); M.tvZona(S3, 1.9, 3.22, { d: 0.38, rr: 1 }); st.modelis('decor.vase-tall', S3.t([3.1, 0.622, 0.2]), 0, 0.55); D(S3, [2.2, 0.622, 0.1], [2.9, 0.68, 0.18], 'juoda', { vl: true, r: 0.012 });
      st.kam(k, 's-tv'); M.tv(S3, 2.56, 1.095, 1.23, 0.71);
      /* biblioteka su šuns arka */
      st.kam(k, 's-biblioteka'); { const d = 0.4, a = 0.52, b = 1.52; M.spinta(S4, 0, a, d, { n: 1, vyr: 'k', f: 'zalia', stalciai: 0, soniniai: '' }); M.spinta(S4, b, 2.06, d, { n: 1, vyr: 'r', f: 'zalia', stalciai: 0, vid: 'ukis', soniniai: 'r' }); 
        suoArka(S4, a, b, d); }
      st.kam(k, 'S-L2', { virs: true }); M.pakabinamas(6.1, 0.82, 1.5, 'd1'); st.kam(k, 'S-L3', { virs: true }); M.pakabinamas(6.1, 1.52, 1.5, 'd1');
    }
    if (v === 'C') {
      st.kam(k, 'arka'); arka(S1, 1.36, 2.62, 2.2);
      st.kam(k, 'kilimas'); M.kilimas(5.95, 0.95, 7.62, 2.72);
      st.kam(k, 's-sofa'); { const [F, E] = kampine(0.3, 2.6, 7.2, 0.14, 'aksomasZ'); M.pagalve(F, 0.4, 0.45, 0.36, 0.46, 0.4, 0.15, 'linasM', -0.3, { suk: 0.12 }); M.pagalve(F, 1.86, 0.45, 0.42, 0.44, 0.36, 0.15, 'linas', -0.35, { suk: -0.5 }); M.pagalve(E, 0.56, 0.45, 0.37, 0.44, 0.34, 0.14, 'linasM', -0.3, { suk: -0.12 }); }
      st.kam(k, 's-staliukas'); { const x = 6.72, y = 1.85; M.staliukas(x, y, 0.3, 0.42, 'riesutas'); D(PL, [x - 0.16, 0.42, y - 0.02], [x + 0.06, 0.446, y + 0.14], 'd3', { vl: true, r: 0.003 }); indas(PL, x + 0.1, 0.42, y - 0.12, 0.05, 0.14, 'keramika'); sakeles(PL, x + 0.1, 0.54, y - 0.12, 4, 0.22, 'd2'); }
      st.kam(k, 's-stalas'); { const p = pl('s-stalas'); st.isspaudimas(PL, B.apv(p[0], p[1], p[2], p[3], 0.12, 12), 'sd', 0.722, 0.75, 'riesutas'); st.isspaudimas(PL, B.apv(p[0] + 0.014, p[1] + 0.014, p[2] - 0.014, p[3] - 0.014, 0.106, 12), 'sd', 0.712, 0.722, 'misinga', { be: 'd' }); for (const y of [3.45, 3.85]) st.isspaudimas(PL, B.apv(5.58, y - 0.09, 5.78, y + 0.09, 0.088, 8), 'sd', 0, 0.712, 'riesutas', { be: 'dg', gr: 'v' }); D(PL, [5.655, 0.16, 3.49], [5.705, 0.21, 3.81], 'riesutas', { r: 0.003 }); indas(PL, 5.6, 0.75, 3.68, 0.075, 0.17, 'd3'); sakeles(PL, 5.6, 0.9, 3.68, 6, 0.22, 'lapas'); st.sukinys(PL, [5.84, 0.75, 3.4], [[0, 0], [0.07, 0], [0.12, 0.014], [0.12, 0.017], [0.07, 0.006], [0, 0.005]], 'keramika', { n: 26 }); puodelis(PL, 5.85, 0.75, 3.95, 'd1'); }
      for (const [i, kampas] of [[1, 0], [2, 90], [3, 90], [4, 180]]) { const p = pl('s-kede' + i); st.kam(k, 's-kede' + i); M.kede((p[0] + p[2]) / 2, (p[1] + p[3]) / 2, kampas, 'linasZ'); }
      st.kam(k, 'paveikslai'); M.paveikslas(S1, 1.56, 1.26, 1.92, 1.78, 2); M.paveikslas(S1, 2.02, 1.26, 2.38, 1.78, 0, 'misinga');
      st.kam(k, 'S-L7'); M.bra(S1, 3.3, 1.55);
      st.kam(k, 's-sekcija'); M.tvZona(S4, 0, 2.06, { d: 0.38, n: 3, rr: 1 }); D(S4, [0.63, 0.622, 0.13], [1.43, 0.68, 0.21], 'juoda', { vl: true, r: 0.012 }); st.modelis('decor.vase-tall', S4.t([1.96, 0.622, 0.2]), 0, 0.55);
      st.kam(k, 's-tv'); M.tv(S4, 1.03, 1.205, 1.67, 0.95);
      st.kam(k, 's-biblioteka'); M.vitrina(S3, 0.86, 1.56, 0.38, { soniniai: 'k' }); suoArka(S3, 1.56, 2.56, 0.38); M.spinta(S3, 2.56, 3.22, 0.38, { f: 'zalia', n: 2, stalciai: 0, vid: 'ukis', soniniai: 'r' });
      st.kam(k, 'S-L2', { virs: true }); M.pakabinamas(5.68, 3.65, 1.5, 'd1');
    }
    if (v === 'D') {
      st.kam(k, 'arka'); arka(S1, 1.4, 3.42, 2.24);
      st.kam(k, 'kilimas'); M.kilimas(5.95, 2.86, 7.5, 4.72);
      st.kam(k, 's-suolas'); { const F = new B.Remas([5.28, 1.7], [0, -1], [1, 0]); M.suolas(F, 0, 1.4, 0.48, 'aksomasM', { sed: 2 }); M.pagalve(F, 1.2, 0.468, 0.2, 0.42, 0.38, 0.13, 'linas', -0.28, { suk: -0.1 }); }
      st.kam(k, 's-stalas'); { const p = pl('s-stalas'); st.isspaudimas(PL, B.apv(p[0], p[1], p[2], p[3], 0.16, 12), 'sd', 0.722, 0.75, 'riesutas'); st.isspaudimas(PL, B.apv(p[0] + 0.014, p[1] + 0.014, p[2] - 0.014, p[3] - 0.014, 0.146, 12), 'sd', 0.712, 0.722, 'misinga', { be: 'd' }); for (const y of [0.64, 1.36]) st.isspaudimas(PL, B.apv(6.0, y - 0.09, 6.2, y + 0.09, 0.088, 8), 'sd', 0, 0.712, 'riesutas', { be: 'dg', gr: 'v' }); D(PL, [6.075, 0.16, 0.68], [6.125, 0.21, 1.32], 'riesutas', { r: 0.003 }); indas(PL, 6.1, 0.75, 1.02, 0.08, 0.19, 'd3'); sakeles(PL, 6.1, 0.92, 1.02, 7, 0.26, 'lapas'); for (const [x, y] of [[5.9, 0.58], [5.9, 1.42], [6.32, 0.56], [6.32, 1.44]]) st.sukinys(PL, [x, 0.75, y], [[0, 0], [0.07, 0], [0.12, 0.014], [0.12, 0.017], [0.07, 0.006], [0, 0.005]], 'keramika', { n: 26 }); }
      for (const i of [1, 2, 3]) { const p = pl('s-kede' + i); st.kam(k, 's-kede' + i); M.kede(6.54, (p[1] + p[3]) / 2, 90, 'linasZ'); }
      st.kam(k, 's-sofa'); { const [F, E] = kampine(2.15, 4.25, 7.1, 0, 'aksomasZ'); M.pagalve(F, 0.3, 0.45, 0.36, 0.46, 0.42, 0.15, 'linasM', -0.3, { suk: 0.12 }); M.pagalve(F, 1.68, 0.45, 0.42, 0.44, 0.38, 0.15, 'linas', -0.35, { suk: -0.5 }); M.pagalve(E, 0.47, 0.45, 0.37, 0.44, 0.4, 0.14, 'linasM', -0.3, { suk: -0.12 }); st.minkstas(F, [0.16, 0.3, 0.5], [0.52, 0.472, 0.96], 'linas', { r: 0.02, puta: 0.004, n: 14, be: 'a' }); }
      st.kam(k, 'paveikslai'); M.paveikslas(S1, 1.78, 1.2, 2.2, 1.8, 2); M.paveikslas(S1, 2.27, 1.2, 2.69, 1.8, 0, 'misinga'); M.paveikslas(S1, 2.76, 1.2, 3.12, 1.72, 1);
      st.kam(k, 'S-L7'); M.bra(S1, 3.58, 1.55);
      st.kam(k, 's-staliukas'); { const x = 6.75, y = 3.75; M.staliukas(x, y, 0.28, 0.42, 'riesutas'); D(PL, [x - 0.14, 0.42, y - 0.02], [x + 0.08, 0.446, y + 0.14], 'd3', { vl: true, r: 0.003 }); puodelis(PL, x + 0.1, 0.42, y - 0.12, 'd1'); }
      st.kam(k, 's-sekcija'); M.spinta(S4, 0, 0.5, 0.38, { n: 1, vyr: 'k', stalciai: 0, vid: 'ukis', soniniai: 'r' }); M.tvZona(S4, 0.5, 2.06, { d: 0.38, rr: 1 }); D(S4, [0.93, 0.622, 0.13], [1.63, 0.68, 0.21], 'juoda', { vl: true, r: 0.012 });
      st.kam(k, 's-tv'); M.tv(S4, 1.28, 1.175, 1.45, 0.83);
      st.kam(k, 's-biblioteka'); M.vitrina(S3, 0.86, 1.5, 0.3, { soniniai: 'k' }); knygynas(S3, 1.5, 2.5, 0.3);
      st.kam(k, 'S-L2', { virs: true }); M.pakabinamas(6.1, 0.65, 1.5, 'd1'); st.kam(k, 'S-L3', { virs: true }); M.pakabinamas(6.1, 1.35, 1.5, 'd1');
    }
    if (v === 'E') {
      st.kam(k, 'arka'); arka(S1, 1.4, 3.9, 2.28);
      st.kam(k, 'kilimas'); M.kilimas(5.95, 2.3, 7.6, 4.6);
      st.kam(k, 's-suolas'); M.suolas(new B.Remas([5.28, 1.2], [0, -1], [1, 0]), 0, 0.9, 0.48, 'aksomasM', { sed: 1 });
      st.kam(k, 's-stalas'); { const p = pl('s-stalas'), x = 6.05, y = 0.75; st.isspaudimas(PL, B.apv(p[0], p[1], p[2], p[3], 0.16, 12), 'sd', 0.722, 0.75, 'riesutas'); st.isspaudimas(PL, B.apv(p[0] + 0.014, p[1] + 0.014, p[2] - 0.014, p[3] - 0.014, 0.146, 12), 'sd', 0.712, 0.722, 'misinga', { be: 'd' }); st.sukinys(PL, [x, 0, y], [[0, 0], [0.2, 0], [0.2, 0.01], [0.09, 0.03], [0.055, 0.12], [0.05, 0.45], [0.08, 0.66], [0.17, 0.712]], 'juoda', { n: 34 }); indas(PL, 5.98, 0.75, 0.94, 0.07, 0.16, 'd3'); sakeles(PL, 5.98, 0.89, 0.94, 6, 0.22, 'lapas'); st.sukinys(PL, [6.2, 0.75, 0.56], [[0, 0], [0.07, 0], [0.12, 0.014], [0.12, 0.017], [0.07, 0.006], [0, 0.005]], 'keramika', { n: 26 }); puodelis(PL, 5.9, 0.75, 0.56, 'd1'); }
      for (const i of [1, 2]) { const p = pl('s-kede' + i); st.kam(k, 's-kede' + i); M.kede(6.44, (p[1] + p[3]) / 2, 90, 'linasZ'); }
      st.kam(k, 's-sofa'); { const [F, E] = kampine(1.6, 4.3, 7.2, 0, 'aksomasZ'); M.pagalve(F, 0.32, 0.45, 0.36, 0.46, 0.42, 0.15, 'linasM', -0.3, { suk: 0.12 }); M.pagalve(F, 0.72, 0.45, 0.42, 0.4, 0.34, 0.14, 'linas', -0.42, { suk: -0.12 }); M.pagalve(F, 2.28, 0.45, 0.42, 0.44, 0.38, 0.15, 'linas', -0.35, { suk: -0.5 }); M.pagalve(E, 0.56, 0.45, 0.37, 0.44, 0.4, 0.14, 'linasM', -0.3, { suk: -0.12 }); st.minkstas(F, [1.0, 0.3, 0.5], [1.4, 0.472, 0.96], 'linas', { r: 0.02, puta: 0.004, n: 14, be: 'a' }); }
      st.kam(k, 'paveikslai'); M.paveikslas(S1, 1.94, 1.2, 2.36, 1.8, 2); M.paveikslas(S1, 2.44, 1.2, 2.86, 1.8, 0, 'misinga'); M.paveikslas(S1, 2.94, 1.2, 3.36, 1.8, 1);
      st.kam(k, 'S-L7'); M.bra(S1, 4.22, 1.55);
      st.kam(k, 's-staliukas'); { const x = 6.8, y = 3.6; M.staliukas(x, y, 0.3, 0.42, 'riesutas'); D(PL, [x - 0.16, 0.42, y - 0.02], [x + 0.06, 0.446, y + 0.14], 'd3', { vl: true, r: 0.003 }); indas(PL, x + 0.1, 0.42, y - 0.12, 0.05, 0.14, 'keramika'); sakeles(PL, x + 0.1, 0.54, y - 0.12, 4, 0.22, 'd2'); }
      st.kam(k, 's-sekcija'); M.spinta(S4, 0, 0.5, 0.38, { n: 1, vyr: 'k', stalciai: 0, vid: 'ukis', soniniai: 'r' }); M.tvZona(S4, 0.5, 2.06, { d: 0.38, rr: 1 }); D(S4, [0.93, 0.622, 0.13], [1.63, 0.68, 0.21], 'juoda', { vl: true, r: 0.012 });
      st.kam(k, 's-tv'); M.tv(S4, 1.28, 1.175, 1.45, 0.83);
      st.kam(k, 's-biblioteka'); M.vitrina(S3, 0.86, 1.5, 0.3, { soniniai: 'k' }); knygynas(S3, 1.5, 2.5, 0.3);
      st.kam(k, 'S-L2', { virs: true }); M.pakabinamas(6.05, 0.75, 1.5, 'd1');
    }
    if (v === 'F') {
      st.kam(k, 'arka'); arka(S1, 1.74, 4.2, 2.26);
      st.kam(k, 'kilimas'); M.kilimas(5.95, 0.95, 7.62, 4.0);
      st.kam(k, 's-sofa'); ilgaSofa();
      st.kam(k, 's-staliukas'); { const x = 6.72, y = 1.85; M.staliukas(x, y, 0.3, 0.42, 'riesutas'); D(PL, [x - 0.16, 0.42, y - 0.02], [x + 0.06, 0.446, y + 0.14], 'd3', { vl: true, r: 0.003 }); indas(PL, x + 0.1, 0.42, y - 0.12, 0.05, 0.14, 'keramika'); sakeles(PL, x + 0.1, 0.54, y - 0.12, 4, 0.22, 'd2'); }
      st.kam(k, 's-stalas'); { const p = pl('s-stalas'), x = 6.5, y = 3.25; st.isspaudimas(PL, B.apv(p[0], p[1], p[2], p[3], 0.14, 12), 'sd', 0.722, 0.75, 'riesutas'); st.isspaudimas(PL, B.apv(p[0] + 0.014, p[1] + 0.014, p[2] - 0.014, p[3] - 0.014, 0.126, 12), 'sd', 0.712, 0.722, 'misinga', { be: 'd' }); st.sukinys(PL, [x, 0, y], [[0, 0], [0.2, 0], [0.2, 0.01], [0.09, 0.03], [0.055, 0.12], [0.05, 0.45], [0.08, 0.66], [0.17, 0.712]], 'juoda', { n: 34 }); indas(PL, 6.46, 0.75, 3.28, 0.075, 0.17, 'd3'); sakeles(PL, 6.46, 0.9, 3.28, 6, 0.22, 'lapas'); for (const [a, b] of [[6.31, 3.0], [6.64, 3.5]]) st.sukinys(PL, [a, 0.75, b], [[0, 0], [0.07, 0], [0.12, 0.014], [0.12, 0.017], [0.07, 0.006], [0, 0.005]], 'keramika', { n: 26 }); puodelis(PL, 6.3, 0.75, 3.52, 'd1'); }
      for (const i of [1, 2]) { const p = pl('s-kede' + i); st.kam(k, 's-kede' + i); M.kede(6.86, (p[1] + p[3]) / 2, 90, 'linasZ'); }
      st.kam(k, 'paveikslai'); M.paveikslas(S1, 2.16, 1.24, 2.58, 1.84, 2); M.paveikslas(S1, 2.68, 1.24, 3.1, 1.84, 0, 'misinga'); M.paveikslas(S1, 3.2, 1.24, 3.62, 1.84, 1);
      st.kam(k, 'S-L7'); M.bra(S1, 3.95, 1.55);
      st.kam(k, 's-sekcija'); M.tvZona(S4, 0, 2.06, { d: 0.38, n: 3, rr: 1 }); D(S4, [0.63, 0.622, 0.13], [1.43, 0.68, 0.21], 'juoda', { vl: true, r: 0.012 }); st.modelis('decor.vase-tall', S4.t([1.96, 0.622, 0.2]), 0, 0.55);
      st.kam(k, 's-tv'); M.tv(S4, 1.03, 1.205, 1.67, 0.95);
      st.kam(k, 's-biblioteka'); M.vitrina(S3, 0.86, 1.56, 0.38, { soniniai: 'k' }); suoArka(S3, 1.56, 2.56, 0.38); M.spinta(S3, 2.56, 3.22, 0.38, { f: 'zalia', n: 2, stalciai: 0, vid: 'ukis', soniniai: 'r' });
      st.kam(k, 'S-L2', { virs: true }); M.pakabinamas(6.48, 3.25, 1.5, 'd1');
    }
    if (v === 'G') {
      st.kam(k, 'arka'); arka(S1, 1.74, 4.2, 2.26);
      st.kam(k, 'kilimas'); M.kilimas(5.95, 1.0, 7.62, 3.95);
      st.kam(k, 's-sofa'); ilgaSofa();
      st.kam(k, 's-stalas'); { const p = pl('s-stalas'), x = 6.52; st.isspaudimas(PL, B.apv(p[0], p[1], p[2], p[3], 0.16, 12), 'sd', 0.722, 0.75, 'riesutas'); st.isspaudimas(PL, B.apv(p[0] + 0.014, p[1] + 0.014, p[2] - 0.014, p[3] - 0.014, 0.146, 12), 'sd', 0.712, 0.722, 'misinga', { be: 'd' }); for (const y of [2.15, 3.05]) st.isspaudimas(PL, B.apv(x - 0.1, y - 0.09, x + 0.1, y + 0.09, 0.088, 8), 'sd', 0, 0.712, 'riesutas', { be: 'dg', gr: 'v' }); D(PL, [x - 0.025, 0.16, 2.19], [x + 0.025, 0.21, 3.01], 'riesutas', { r: 0.003 }); indas(PL, x, 0.75, 2.62, 0.075, 0.17, 'd3'); sakeles(PL, x, 0.9, 2.62, 6, 0.2, 'lapas'); for (const [a, b] of [[6.33, 2.08], [6.33, 3.12], [6.72, 2.08], [6.72, 3.12]]) st.sukinys(PL, [a, 0.75, b], [[0, 0], [0.07, 0], [0.12, 0.014], [0.12, 0.017], [0.07, 0.006], [0, 0.005]], 'keramika', { n: 26 }); puodelis(PL, 6.32, 0.75, 2.4, 'd1'); }
      for (const i of [1, 2, 3]) { const p = pl('s-kede' + i); st.kam(k, 's-kede' + i); M.kede(6.96, (p[1] + p[3]) / 2, 90, 'linasZ'); }
      st.kam(k, 'paveikslai'); M.paveikslas(S1, 2.16, 1.24, 2.58, 1.84, 2); M.paveikslas(S1, 2.68, 1.24, 3.1, 1.84, 0, 'misinga'); M.paveikslas(S1, 3.2, 1.24, 3.62, 1.84, 1);
      st.kam(k, 'S-L7'); M.bra(S1, 3.95, 1.55);
      st.kam(k, 's-sekcija'); M.tvZona(S3, 0.86, 3.22, { d: 0.36, n: 4, kr: 1, rr: 1 }); D(S3, [1.64, 0.622, 0.13], [2.44, 0.68, 0.21], 'juoda', { vl: true, r: 0.012 }); st.modelis('decor.vase-tall', S3.t([3.08, 0.622, 0.2]), 0, 0.55); indas(S3, 1.0, 0.622, 0.2, 0.06, 0.15, 'd1');
      st.kam(k, 's-tv'); M.tv(S3, 2.04, 1.175, 1.45, 0.83);
      /* kampinė spinta: vitrina prie durų, gilus kampas pasiekiamas pro S4 dureles, toliau knygos ir šuns arka */
      st.kam(k, 's-biblioteka'); { const d = 0.38, g = d - 0.019, a = 5.24 /* S4 dalies priekis */; M.vitrina(S3, 4.34, a - 0.05, d, { soniniai: 'k' }); apd(S3, a - 0.05, a, 0.08, H, g, d, 'aviza', 'd'); apd(S3, a - 0.05, a, 0, 0.08, 0, g - 0.04, 'juoda', 'd'); dangtis(S3, a - 0.05, a, 0, d);
        M.spinta(S4, 0.43, 1.06, d, { f: 'zalia', n: 2, stalciai: 0, vid: 'ukis', soniniai: '', kampas: 0 }); apd(S4, d, 0.43, 0.08, H, g, d, 'zalia', 'd');
        suoArka(S4, 1.06, 2.06, d); apd(S4, 2.058, 2.06, 0, H, 0, d, 'zalia', 'r'); }
      st.kam(k, 'S-L2', { virs: true }); M.pakabinamas(6.52, 2.15, 1.6, 'd1'); st.kam(k, 'S-L3', { virs: true }); M.pakabinamas(6.52, 3.05, 1.6, 'd1');
    }
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);
