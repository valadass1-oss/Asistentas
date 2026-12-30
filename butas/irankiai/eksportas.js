/* Paruošia sceną šviesos skaičiavimui: node eksportas.js <scena.bin> <atlaso dydis> <rinkinys A|B|C> [kambariai per kablelį]. Nurodyti kambariai skaičiuojami visu tankiu, kiti retai, tik kad jų šviesa atsispindėtų. Šalia įrašo <scena.bin>.json: kiekvieno kambario juostą atlase. */
const fs = require('fs'), path = require('path'), J = path.join(__dirname, '../js/');
for (const f of ['duomenys', 'tekstai', 'patikra', 'kambariai-salonas', 'kambariai-miegamasis2', 'statyba', 'medziagos', 'tekst', 'modeliai', 'baldai-koridorius', 'baldai-uosviene', 'baldai-bendri', 'baldai-salonas', 'baldai-miegamasis2', 'baldai']) require(J + f + '.js');
const B = globalThis.BUTAS, RK = process.argv[4] || 'A'; B.parinkti(B.rinkinys(RK)); const S = B.pastatyti(), A = +(process.argv[3] || 2048), KB = Object.keys(B.variantai), TIK = process.argv[5] ? process.argv[5].split(',') : KB, DAUG = +(process.argv[6] || 200);
/* lentyninis pakavimas; tankis parenkamas toks, kad viskas tilptų */
function juosta(lapai, tank, y0) {
  const R = lapai.map((l) => { const k = tank * l.t; let w = Math.max(2, Math.min(A - 4, Math.round(l.w * k))), h = Math.max(2, Math.min(A - 4, Math.round(l.h * k))); return { w, h, r: h > w }; });
  R.forEach((q) => { q.W = (q.r ? q.h : q.w) + 4; q.H = (q.r ? q.w : q.h) + 4; }); const O = R.slice().sort((a, b) => b.H - a.H || b.W - a.W); const lent = []; let y = 0;
  for (const q of O) { let L = lent.find((l) => l.x + q.W <= A && l.h >= q.H); if (!L) { L = { y, x: 0, h: q.H }; y += q.H; lent.push(L); if (y0 + y > A) return null; } q.x = L.x + 2; q.y = y0 + L.y + 2; L.x += q.W; }
  return { R, y0, h: y };
}
/* kiekvienas kambarys gauna savo juostą per visą atlaso plotį, tankis visiems vienodas */
function pakuoti(tank) { let y = 0; const J = {}; for (const k of KB) { const q = juosta(S.lapai[k], TIK.includes(k) ? tank : tank * 0.12, y); if (!q) return null; q.h = Math.ceil(q.h / 4) * 4; y += q.h; if (y > A) return null; J[k] = q; } return J; }
let lo = 10, hi = DAUG, R = null; for (let i = 0; i < 18; i++) { const m = (lo + hi) / 2, r = pakuoti(m); if (r) { lo = m; R = r; } else hi = m; }
console.log(RK, 'tankis', lo.toFixed(1), 'taškų/m;', KB.map((k) => k + ' ' + R[k].h).join(', '));
const VN = {}; let vlV = 0; for (const k of KB) { VN[k] = vlV; vlV += S.vl[k]; }
const AP = { rinkinys: RK, A, rasyti: TIK, kambariai: {} }; for (const k of KB) { const L = new Uint16Array(R[k].R.length * 5); R[k].R.forEach((q, i) => L.set([q.x, q.y - R[k].y0, q.w, q.h, q.r ? 1 : 0], i * 5)); AP.kambariai[k] = { v: B.var[k], y0: R[k].y0, h: R[k].h, vl0: VN[k], vl: S.vl[k], vietos: Buffer.from(L.buffer).toString('base64') }; }
fs.writeFileSync(process.argv[2] + '.json', JSON.stringify(AP));
const lin = (h) => [1, 3, 5].map((i) => { const c = parseInt(h.slice(i, i + 2), 16) / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; });
const mats = Object.keys(B.medziagos), alb = mats.map((m) => { const q = B.medziagos[m], c = q.c ? lin(q.c) : [1, 1, 1], t = q.t ? B.tekstVid[q.t] : [1, 1, 1]; if (q.veid) return [0.55, 0.53, 0.5]; if (q.me) return c.map((x) => x * 0.6); if (q.sv) return [0.7, 0.7, 0.7]; return c.map((x, i) => Math.min(0.88, x * t[i] * (q.sv2 || 1))); });
const jud = Object.fromEntries(S.judantys.map((j) => [j.id, j]));
const V = [], T = [], F = []; let nv = 0;
for (const G of S.grupes.values()) { const kb = G.k === 'bendra' ? 'koridorius' : G.k;
  const q = B.medziagos[G.mat], j = G.mov && jud[G.mov], sukt = j && j.pradinis ? (j.kampas * Math.PI) / 180 : 0, c = Math.cos(sukt), s = Math.sin(sukt), b = nv, n = G.pos.length / 3;
  for (let i = 0; i < n; i++) { let [x, y, z, a, e, f] = [G.pos[i * 3], G.pos[i * 3 + 1], G.pos[i * 3 + 2], G.nor[i * 3], G.nor[i * 3 + 1], G.nor[i * 3 + 2]]; if (sukt) { x -= j.pivot[0]; z -= j.pivot[2]; [x, z] = [x * c + z * s + j.pivot[0], -x * s + z * c + j.pivot[2]]; [a, f] = [a * c + f * s, -a * s + f * c]; }
    let u = -1, v = -1, k = -1; if (G.vl) k = VN[kb] + G.vlN[i]; else { const l = R[kb].R[G.lap[i]], S0 = G.st[i * 2], T0 = G.st[i * 2 + 1]; u = l.x + (l.r ? T0 * l.h : S0 * l.w); v = l.y + (l.r ? S0 * l.w : T0 * l.h); } V.push(x, y, z, a, e, f, u, v, k); nv++; }
  const bald = j && j.tipas !== 'durys', fl = (bald ? 1 : 0) | (q.perm || q.dangus ? 2 : 0) | (G.vidus ? 4 : 0) | (q.dvip ? 8 : 0) | (G.virs ? 16 : 0) | (!G.virs && !G.mov && ['siena', 'plyteles', 'plytelesM', 'molis'].includes(G.mat) ? 64 : 0); for (let i = 0; i < G.idx.length; i += 3) { T.push(b + G.idx[i], b + G.idx[i + 1], b + G.idx[i + 2], mats.indexOf(G.mat), fl); }
}
const Li = []; for (const l of S.sviesos) { const dis = l.tipas === 'spot'; let u = l.u || [0, 0, 0], v = l.v || [0, 0, 0]; if (dis) { u = [l.r, 0, 0]; v = [0, 0, l.r]; } Li.push(l.gr, dis ? 1 : 0, l.langas ? 1 : 0, ...l.p, ...u, ...v, ...l.n, l.galia, dis ? Math.cos((l.kampas * Math.PI) / 180) : 0); }
const buf = Buffer.concat([Buffer.from(new Int32Array([nv, T.length / 5, mats.length, Li.length / 17, A, vlV]).buffer), Buffer.from(new Float32Array(V).buffer), Buffer.from(new Int32Array(T).buffer), Buffer.from(new Float32Array(alb.flat()).buffer), Buffer.from(new Float32Array(Li).buffer)]);
fs.writeFileSync(process.argv[2], buf); console.log('viršūnių', nv, 'trikampių', T.length / 5, 'šviesų', Li.length / 17);
