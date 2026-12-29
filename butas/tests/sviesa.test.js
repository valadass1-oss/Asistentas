/* Iškepta šviesa turi atitikti geometriją */
const test = require('node:test'), assert = require('node:assert'), path = require('path');
const { B, G, cm, plotas, RINK, visuose } = require('./bendra.js');

const raktai = (k) => { const S = B.pastatyti(); return JSON.stringify([S.vl[k], S.lapai[k].length, [...S.grupes.values()].filter((x) => x.k === k).map((x) => [x.mat, x.baldas, x.vlN.length, x.lap.length, x.vl ? 0 : x.lap[0]])]); };
test('iškepta šviesa tinka bet kokiam lubų aukščiui', () => visuose((r) => { const n = (H) => { const b = B.LUBOS; B.LUBOS = H; const o = Object.keys(B.variantai).map(raktai); B.LUBOS = b; return o; }; const p = n(2.5); for (const H of [2.4, 2.63, 2.75]) assert.deepEqual(n(H), p); }));

test('kambario variantas nekeičia kitų kambarių šviesos: variantus galima laisvai derinti', () => { B.parinkti(B.rinkinys('A')); const p = Object.fromEntries(Object.keys(B.variantai).map((k) => [k, raktai(k)])); for (const k in B.variantai) for (const v in B.variantai[k]) { B.parinkti(Object.assign(B.rinkinys('A'), { [k]: v })); for (const q in p) if (q !== k) assert.equal(raktai(q), p[q], `${k} ${v} keičia ${q}`); } B.parinkti(B.rinkinys('A')); });

test('šviesos failai atitinka geometriją', () => { const fs = require('fs'); for (const k in B.variantai) for (const v in B.variantai[k]) { require(path.join(__dirname, '../js/sviesa', `${k}-${v}.js`)); const d = B.sviesa[k][v]; B.parinkti(Object.assign(B.rinkinys('A'), { [k]: v })); const S = B.pastatyti(); assert.equal(Buffer.from(d.virs, 'base64').length, S.vl[k] * 12, `${k} ${v}: perkepk šviesą (irankiai/kepti.sh)`); assert.equal(Buffer.from(d.vietos, 'base64').length, S.lapai[k].length * 10, `${k} ${v}: perkepk šviesą`); } B.parinkti(B.rinkinys('A')); });

