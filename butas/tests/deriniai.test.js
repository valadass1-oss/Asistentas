/* Kambarių variantus galima laisvai derinti tarpusavyje */
const test = require('node:test'), assert = require('node:assert'), path = require('path');
const { B, G, cm, plotas, RINK, visuose } = require('./bendra.js');

test('kiekvieno kambario visi deriniai telpa', () => { for (const a of ['A', 'B', 'C']) for (const b of ['A', 'B']) for (const c of ['A', 'B', 'C']) { B.parinkti({ virtuve: a, koridorius: b, uosviene: c, vonia: b }); const S = B.pastatyti(); assert.deepEqual(B.patikra(S.judantys).klaidos, [], a + b + c); } B.parinkti(B.rinkinys('A')); });

