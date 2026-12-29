/* Kiekvienas variantų rinkinys prie skirtingo lubų aukščio */
const test = require('node:test'), assert = require('node:assert'), path = require('path');
const { B, G, cm, plotas, RINK, visuose } = require('./bendra.js');

for (const r of RINK) for (const H of [2.4, 2.5, 2.75]) test(`rinkinys ${r}, lubos ${H} m: nėra susidūrimų, viskas telpa ir atsidaro`, () => { B.parinkti(B.rinkinys(r)); const buvo = B.LUBOS; B.LUBOS = H; try { const st = B.pastatyti(), p = B.patikra(st.judantys); assert.deepEqual(p.klaidos, []); assert.ok(p.poros > 800 && p.varciu > 40 && p.taskai > 50); for (const t of p.takai) assert.ok(t.plotis >= t.min - 0.004, `${t.pav}: ${cm(t.plotis)} cm`); for (const t of G.turiai()) assert.ok(t.h1 <= H + 1e-6 && t.h1 > t.h0, `${t.b.id}: ${t.h0}–${t.h1}`); } finally { B.LUBOS = buvo; } });

