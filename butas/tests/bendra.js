/* Bendra testų dalis. Paleidimas: node --test tests/*.test.js – skaičiais tikrina, ar baldai telpa, nesusiduria ir ar lieka praėjimai. */
const path = require('path');
for (const f of ['duomenys', 'tekstai', 'patikra', 'kambariai-salonas', 'kambariai-miegamasis2', 'statyba', 'medziagos', 'modeliai', 'baldai-koridorius', 'baldai-uosviene', 'baldai-bendri', 'baldai-salonas', 'baldai-miegamasis2', 'baldai']) require(path.join(__dirname, '../js', f + '.js'));
const B = globalThis.BUTAS, G = B._geo, cm = (v) => Math.round(v * 100);
const plotas = (P) => Math.abs(P.reduce((s, p, i) => { const q = P[(i + 1) % P.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;

const RINK = ['A', 'B', 'C', 'D', 'E', 'F', 'G'], visuose = (f) => { for (const r of RINK) { B.parinkti(B.rinkinys(r)); f(r); } B.parinkti(B.rinkinys('A')); };
module.exports = { B, G, cm, plotas, RINK, visuose };
