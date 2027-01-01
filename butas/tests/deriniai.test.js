/* Kambarių variantus galima laisvai derinti tarpusavyje */
const test = require('node:test'), assert = require('node:assert'), path = require('path');
const { B, G, cm, plotas, RINK, visuose } = require('./bendra.js');

test('salono, miegamojo 2 ir koridoriaus visi deriniai telpa', () => { for (const a of ['A', 'B', 'C', 'D', 'E', 'F', 'G']) for (const b of ['A', 'B', 'C', 'D']) for (const c of ['A', 'B', 'C']) { B.parinkti(Object.assign(B.rinkinys('A'), { svetaine: a, miegamasis: b, koridorius: c })); const S = B.pastatyti(); assert.deepEqual(B.patikra(S.judantys).klaidos, [], a + b + c); } B.parinkti(B.rinkinys('A')); });

test('kiekvieno kambario visi deriniai telpa', () => { for (const a of ['A', 'B', 'C']) for (const b of ['A', 'B', 'C']) for (const c of ['A', 'B', 'C']) { B.parinkti({ virtuve: a, koridorius: b, uosviene: c, vonia: b === 'C' ? 'B' : b }); const S = B.pastatyti(); assert.deepEqual(B.patikra(S.judantys).klaidos, [], a + b + c); } B.parinkti(B.rinkinys('A')); });

