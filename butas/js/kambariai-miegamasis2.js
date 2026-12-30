/* MIEGAMASIS 2 (raktas kode: miegamasis). Visi šio kambario duomenys. Televizoriaus čia nėra. */
(function (g) {
  const B = (g.BUTAS = g.BUTAS || {}), k = 'miegamasis';
  Object.assign(B.sienos, {
    M1: { k, pav: 'Durų siena', p: [8.49, 5.62], q: [8.49, 0] }, M2: { k, pav: 'Lango siena', p: [8.49, 0], q: [10.95, 0] },
    M3: { k, pav: 'Dešinė siena', p: [10.95, 0], q: [10.95, 5.62] }, M4: { k, pav: 'Spintos siena', p: [10.95, 5.62], q: [8.49, 5.62] }
  });
  B.angos.push(
    { id: 'm-langas', siena: 'M2', tipas: 'langas', s0: 0.46, s1: 2.0, h0: 0.9, h1: 2.15 },
    { id: 'd-miegamasis', pav: 'Miegamojo 2 durys', siena: 'M1', pora: 'S3', storis: 0.15, tipas: 'durys', s0: 1.39, s1: 2.18, h0: 0, h1: 2.05 }
  );
  /* atsidaro į miegamąjį, vyriai spintos pusėje: matyti nuotraukoje */
  B.durys.push({ id: 'd-miegamasis', vyris: [8.49, 4.23], sk: 0.77, nuo: -90, iki: 82, pradinis: 1 });

  const T = (v, id, pav, t, pirkti, info, o) => Object.assign({ id, k, pav, pirkti, t, info }, v ? { v } : {}, o), W = (siena, s0, s1, h0, h1, d1, d0, o) => Object.assign({ siena, s0, s1, h0, h1, d0: d0 || 0, d1 }, o), P = (x0, y0, x1, y1, h0, h1, o) => Object.assign({ plan: [x0, y0, x1, y1], h0, h1 }, o);
  B.visi.baldai.push(
    T('', 'm-spinta', 'Spinta per visą sieną', [W('M4', 0, 2.46, 0, 'H', 0.6)], '246 × 60 cm iki lubų, 3 slankiojančios varčios po 82 cm', 'Dabartinės medinės spintos vietoje, apie 3,6 m³. Slankiojančios durys nesikerta su kambario durimis. Dvi drabužių sekcijos, lentynos ir antresolė lagaminams.'),
    /* ——— 1: vienas kampinis stalas darbui ir grožiui ——— */
    T('A', 'm-lova', 'Dvigulė lova su dėže', [P(9.32, 1.4, 10.95, 3.5, 0, 0.52), P(9.32, 3.37, 10.95, 3.5, 0.52, 1.05, { det: 1 })], 'Čiužinys 160 × 200 cm, rėmas 163 × 210 cm su galvūgaliu', 'Gulint matyti langas. Čiužinys pakeliamas, po juo apie 0,7 m³ vietos.', { matmuo: '210 × 163 × 52 cm' }),
    T('A', 'm-stalas', 'Kampinis darbo ir grožio stalas', [P(8.49, 0, 10.95, 0.6, 0.72, 0.75), P(10.53, 0.6, 10.95, 1.32, 0.6, 0.75), P(8.49, 0.12, 8.91, 0.56, 0, 0.72), P(10.53, 1.3, 10.95, 1.32, 0, 0.6, { det: 1 })], 'Stalviršis 246 × 60 cm ir 72 × 42 cm atšaka, 3 + 2 stalčiai', 'Prie lango vieta kompiuteriui, už posūkio veidrodis ir kosmetikos stalčiai. Ta pati kėdė tinka abiem.', { matmuo: '246 × 60 ir 72 × 42 × 75 cm' }),
    T('A', 'm-veidrodis', 'Grožio veidrodis su šviesa', [W('M3', 0.68, 1.24, 0.92, 1.72, 0.03)], '56 × 80 cm, šviesos kontūras, CRI 95', 'Dienos šviesa krinta iš šono, vakare veidą apšviečia kontūras iš visų pusių.', { plokscias: 1 }),
    T('A', 'm-kede', 'Pasukama kėdė', [P(9.58, 0.68, 10.08, 1.18, 0, 0.8)], '50 × 50 cm, sėdynė 46 cm', 'Pasisuka ir į kompiuterį, ir į veidrodį.', {}),
    T('A', 'm-lentynos', 'Lentynos prie stalo', [W('M1', 4.45, 5.5, 1.4, 1.43, 0.2), W('M1', 4.45, 5.5, 1.75, 1.78, 0.2)], '105 × 20 cm, 2 vnt.', 'Knygoms, dokumentams ir nuotraukoms. Virš galvos aukščio neužkliūva, takas po jomis laisvas.', { plokscias: 1, matmuo: '105 × 20 cm, 2 vnt.' }),
    T('A', 'm-komoda', 'Aukšta komoda', [W('M3', 3.56, 4.44, 0, 1.12, 0.45)], '88 × 45 × 112 cm, 5 stalčiai', 'Skalbiniams ir patalynei. Iki spintos lieka 58 cm, todėl prieinamos visos varčios.'),
    /* ——— 2: lova prie lango, grožio kampas prie durų ——— */
    T('B', 'm-lova', 'Dvigulė lova su dėže', [P(9.32, 0.3, 10.95, 2.4, 0, 0.52), P(9.32, 2.27, 10.95, 2.4, 0.52, 1.05, { det: 1 })], 'Čiužinys 160 × 200 cm, rėmas 163 × 210 cm su galvūgaliu', 'Prie pat lango, kojomis į jį. Kambario vidurys lieka tuščias.', { matmuo: '210 × 163 × 52 cm' }),
    T('B', 'm-tualetinis', 'Tualetinis stalas', [W('M3', 2.46, 3.46, 0.58, 0.76, 0.45), W('M3', 2.46, 2.48, 0, 0.58, 0.42, 0, { det: 1 }), W('M3', 3.44, 3.46, 0, 0.58, 0.42, 0, { det: 1 })], '100 × 45 × 76 cm, 2 stalčiai', 'Už galvūgalio, atskirai nuo miego vietos. Stalčiuose skyreliai kosmetikai ir papuošalams.', { matmuo: '100 × 45 × 76 cm' }),
    T('B', 'm-veidrodis', 'Grožio veidrodis su šviesa', [W('M3', 2.66, 3.26, 0.92, 1.72, 0.03)], '60 × 80 cm, šviesos kontūras, CRI 95', 'Šviesa iš visų pusių, be šešėlių ant veido.', { plokscias: 1 }),
    T('B', 'm-kede', 'Minkšta taburetė', [P(10.2, 2.77, 10.58, 3.15, 0, 0.46)], 'Ø 38 cm, aukštis 46 cm', 'Palenda po stalu.', { apvalus: 1 }),
    T('B', 'm-veidrodis2', 'Viso ūgio veidrodis', [W('M3', 3.62, 4.42, 0.08, 2.1, 0.03)], '80 × 202 cm, arkinis, su šviesos kontūru', 'Tiesiai priešais duris: gali atsitraukti per 2,4 m ir matyti save visą. Atspindi ir saloną.', { plokscias: 1 }),
    T('B', 'm-kabliukai', 'Kabliukai rytojaus drabužiams', [W('M1', 2.4, 2.95, 1.66, 1.74, 0.07)], 'Juosta 55 cm, 4 kabliukai', 'Vietoj kėdės su drabužiais.', { plokscias: 1 }),
    /* ——— 3: lova viduryje, viskas simetriška ——— */
    T('CD', 'm-lova', 'Dvigulė lova viduryje', [P(8.99, 0.16, 10.45, 2.26, 0, 0.52), P(8.99, 0.16, 10.45, 0.29, 0.52, 0.9, { det: 1 })], 'Čiužinys 140 × 200 cm, rėmas 146 × 210 cm su galvūgaliu', 'Prieinama iš abiejų pusių. Platesnė nei 140 cm paliktų per siaurus takus.', { matmuo: '210 × 146 × 52 cm' }),
    T('CD', 'm-naktinis1', 'Pakabinama naktinė lentyna', [P(8.53, 0.03, 8.93, 0.33, 0.44, 0.58)], '40 × 30 × 14 cm su stalčiumi', 'Kabo ant sienos, grindys po ja laisvos.', { matmuo: '40 × 30 × 14 cm' }), T('CD', 'm-naktinis2', 'Pakabinama naktinė lentyna', [P(10.51, 0.03, 10.91, 0.33, 0.44, 0.58)], '40 × 30 × 14 cm su stalčiumi', 'Kabo ant sienos, grindys po ja laisvos.', { matmuo: '40 × 30 × 14 cm' }),
    T('C', 'm-tualetinis', 'Grožio niša su spinta', [W('M3', 2.8, 3.82, 0.58, 0.76, 0.42), W('M3', 3.82, 4.42, 0, 'H', 0.42), W('M3', 2.8, 2.82, 0, 0.58, 0.42, 0, { det: 1 }), W('M3', 2.8, 3.82, 2.05, 'H', 0.42, 0, { virs: 1 })], 'Ilgis 162 cm, gylis 42 cm: stalas 102 ir spinta 60 cm iki lubų', 'Stalas, veidrodis, uždara spinta ir spintelės iki lubų viename balde.', { matmuo: '162 × 42 × iki lubų' }),
    T('C', 'm-veidrodis', 'Grožio veidrodis su šviesa', [W('M3', 3.01, 3.61, 0.92, 1.72, 0.03)], '60 × 80 cm, šviesos kontūras, CRI 95', 'Priešais viso ūgio veidrodį, todėl matai ir šukuoseną iš nugaros.', { plokscias: 1 }),
    T('C', 'm-kede', 'Minkšta taburetė', [P(10.24, 3.12, 10.62, 3.5, 0, 0.46)], 'Ø 38 cm, aukštis 46 cm', 'Palenda po stalu.', { apvalus: 1 }),
    T('CD', 'm-veidrodis2', 'Viso ūgio veidrodis', [W('M1', 2.42, 3.17, 0.08, 2.1, 0.03)], '75 × 202 cm, arkinis, su šviesos kontūru', 'Tarp lovos ir durų. Priešais 2 m laisvos vietos atsitraukti.', { plokscias: 1 }),
    /* ——— 4: lova ir spinta kaip 3, vietoj nišos ilgas darbo ir grožio stalas ——— */
    T('D', 'm-stalas', 'Ilgas darbo ir grožio stalas', [W('M3', 2.8, 4.42, 0.72, 0.75, 0.55), W('M3', 4.0, 4.42, 0, 0.72, 0.52), W('M3', 3.36, 4.0, 0.6, 0.72, 0.5), W('M3', 2.8, 2.82, 0, 0.72, 0.5, 0, { det: 1 })], '162 × 55 cm, 4 stalčiai: trys spintelėje po stalu ir vienas platus kosmetikai', 'Kairėje, arčiau lango, vieta kompiuteriui, dešinėje veidrodis ir kosmetika. Dienos šviesa krinta iš kairės, todėl rašant ranka nemeta šešėlio.', { matmuo: '162 × 55 × 75 cm', zy: [10.55, 3.75] }),
    T('D', 'm-virs', 'Spintelės virš stalo', [W('M3', 2.8, 4.42, 2.05, 'H', 0.35, 0, { virs: 1 })], '162 × 35 cm, 4 durelės iki lubų', 'Dokumentams, rankinėms ir retai naudojamiems daiktams. Apačioje šviesos linija visam stalui.', { virs: true, matmuo: '162 × 35 × iki lubų' }),
    T('D', 'm-lentyna', 'Lentyna virš kompiuterio', [W('M3', 2.84, 3.32, 1.45, 1.475, 0.2)], '48 × 20 cm', 'Kelioms knygoms ir augalui.', { plokscias: 1, matmuo: '48 × 20 cm' }),
    T('D', 'm-veidrodis', 'Grožio veidrodis su šviesa', [W('M3', 3.42, 3.98, 0.92, 1.72, 0.03)], '56 × 80 cm, šviesos kontūras, CRI 95', 'Šalia kompiuterio, todėl užtenka vienos kėdės. Priešais jį viso ūgio veidrodis, matai ir šukuoseną iš nugaros.', { plokscias: 1 }),
    T('D', 'm-kede', 'Pasukama kėdė', [P(9.86, 2.83, 10.36, 3.33, 0, 0.8)], '50 × 50 cm, sėdynė 46 cm', 'Pasisuka ir į kompiuterį, ir į veidrodį.', {}),
    { id: 'm-radiatorius', k, pav: 'Radiatorius (esamas)', esamas: 1, t: [W('M2', 0.62, 1.82, 0.13, 0.68, 0.12, 0.03)], info: 'Vieta tikėtina, nuotraukose jį dengia lova. Išmatuok prieš užsakant.' }
  );

  B.grupes.A10 = 'Miegamojo 2 lizdai'; B.grupiuInfo.A10 = '3 × 2,5 mm² · 16 A';
  const E = (v, id, tipas, siena, s, h, gr, pav, o) => Object.assign({ id, k, tipas, siena, s, h, gr, pav }, v ? { v } : {}, o);
  B.visi.elektra.push(
    E('', 'M-J1', 'jungiklis', 'M1', 2.28, 1.05, 'A1', 'Prie durų: lubos · veidrodžiai', { sk: 1 }),
    /* 1 */
    E('', 'M-R5', 'lizdas', 'M1', 1.0, 0.3, 'A10', 'Laisvas, prie durų ir spintos: lygintuvas, siurblys', { sk: 2 }),
    E('A', 'M-J2', 'jungiklis', 'M3', 2.94, 0.78, 'A1', 'Prie pagalvės, perjungiklis su M-J1', { sk: 1 }), E('A', 'M-R1', 'lizdas', 'M2', 0.22, 0.95, 'A10', 'Virš stalo: kompiuteris, monitorius, telefonas (USB-C)', { sk: 3 }), E('A', 'M-N1', 'rysys', 'M2', 0.22, 1.05, 'A7', 'Internetas darbo vietai', { sk: 1 }),
    E('A', 'M-R2', 'lizdas', 'M3', 1.36, 0.95, 'A10', 'Prie veidrodžio: plaukų džiovintuvas, žnyplės', { sk: 2 }), E('A', 'M-R3', 'lizdas', 'M3', 3.12, 0.78, 'A10', 'Prie pagalvės: telefonas (USB-C)', { sk: 2 }), E('A', 'M-R4', 'lizdas', 'M1', 2.4, 0.3, 'A10', 'Kitai lovos pusei ir siurbliui', { sk: 2 }),
    E('A', 'M-L2', 'led', 'M3', 0.96, 1.74, 'A1', 'Grožio veidrodžio kontūras, 4000 K', { il: 0.56 }), E('A', 'M-L3', 'sviestuvas', 'M3', 3.03, 1.4, 'A1', 'Skaitymo bra prie galvūgalio'), E('A', 'M-L5', 'led', 'M2', 0.62, 0.7, 'A1', 'LED po stalviršiu, naktinė šviesa', { il: 0.9 }),
    /* 2 */
    E('B', 'M-J2', 'jungiklis', 'M3', 1.84, 0.78, 'A1', 'Prie pagalvės, perjungiklis su M-J1', { sk: 1 }), E('B', 'M-R3', 'lizdas', 'M3', 2.02, 0.78, 'A10', 'Prie pagalvės: telefonas (USB-C)', { sk: 2 }), E('B', 'M-R2', 'lizdas', 'M3', 3.4, 0.95, 'A10', 'Prie veidrodžio: plaukų džiovintuvas, žnyplės', { sk: 2 }), E('B', 'M-R4', 'lizdas', 'M1', 3.2, 0.3, 'A10', 'Kitai lovos pusei: telefonas, siurblys', { sk: 2 }),
    E('B', 'M-L2', 'led', 'M3', 2.96, 1.74, 'A1', 'Grožio veidrodžio kontūras, 4000 K', { il: 0.6 }), E('B', 'M-L3', 'sviestuvas', 'M3', 1.93, 1.4, 'A1', 'Skaitymo bra prie galvūgalio'), E('B', 'M-L6', 'led', 'M3', 4.02, 2.0, 'A1', 'Viso ūgio veidrodžio kontūras, išvadas už veidrodžio', { il: 0.7 }),
    /* 3 */
    E('CD', 'M-J2', 'jungiklis', 'M2', 0.38, 0.74, 'A1', 'Prie pagalvės kairėje, perjungiklis su M-J1', { sk: 1 }), E('CD', 'M-J3', 'jungiklis', 'M2', 2.08, 0.74, 'A1', 'Prie pagalvės dešinėje', { sk: 1 }), E('CD', 'M-R1', 'lizdas', 'M2', 0.2, 0.74, 'A10', 'Kairė pusė: telefonas (USB-C)', { sk: 2 }), E('CD', 'M-R3', 'lizdas', 'M2', 2.26, 0.74, 'A10', 'Dešinė pusė: telefonas (USB-C)', { sk: 2 }),
    E('C', 'M-R2', 'lizdas', 'M3', 3.7, 0.95, 'A10', 'Prie veidrodžio: plaukų džiovintuvas, žnyplės', { sk: 2 }), E('CD', 'M-R4', 'lizdas', 'M1', 3.4, 0.3, 'A10', 'Siurblys ir vienas laisvas', { sk: 2 }),
    E('C', 'M-L2', 'led', 'M3', 3.31, 1.74, 'A1', 'Grožio veidrodžio kontūras, 4000 K', { il: 0.6 }), E('CD', 'M-L3', 'sviestuvas', 'M2', 0.23, 1.4, 'A1', 'Bra kairėje lovos pusėje'), E('CD', 'M-L4', 'sviestuvas', 'M2', 2.23, 1.4, 'A1', 'Bra dešinėje lovos pusėje'), E('CD', 'M-L6', 'led', 'M1', 2.795, 2.0, 'A1', 'Viso ūgio veidrodžio kontūras, išvadas už veidrodžio', { il: 0.65 }),
    /* 4 */
    E('D', 'M-R6', 'lizdas', 'M3', 2.94, 0.95, 'A10', 'Virš stalo: kompiuteris, monitorius, telefonas (USB-C)', { sk: 3 }), E('D', 'M-N1', 'rysys', 'M3', 2.94, 1.05, 'A7', 'Internetas darbo vietai', { sk: 1 }), E('D', 'M-R2', 'lizdas', 'M3', 4.14, 0.95, 'A10', 'Prie veidrodžio: plaukų džiovintuvas, žnyplės', { sk: 2 }),
    E('D', 'M-L2', 'led', 'M3', 3.7, 1.74, 'A1', 'Grožio veidrodžio kontūras, 4000 K', { il: 0.56 }), E('D', 'M-L5', 'led', 'M3', 3.61, 2.03, 'A1', 'LED po spintelėmis virš stalo, 1,56 m', { il: 1.56 }),
    { id: 'M-L1', k, tipas: 'sviestuvas', x: 9.72, y: 3.0, gr: 'A1', pav: 'Lubų šviestuvas Ø 50 cm, 24 W, reguliuojamas' },
    E('', 'M-L7', 'led', 'M4', 1.23, 2.38, 'A1', 'Spintos vidaus LED, išvadas viršuje', { il: 2.3 }),
    { id: 'M-D1', k, tipas: 'jutiklis', x: 9.2, y: 4.55, gr: 'A6', pav: 'Dūmų detektorius' }
  );
  B.visi.takai.push(
    { id: 'm1', k, v: 'A', pav: 'Miegamojo 2 durys → darbo stalas', nuo: [8.95, 3.75], iki: [8.93, 1.0], min: 0.78 }, { id: 'm1', k, v: 'B', pav: 'Miegamojo 2 durys → langas', nuo: [8.95, 3.75], iki: [8.9, 0.6], min: 0.78 },
    { id: 'm1', k, v: 'CD', pav: 'Miegamojo 2 durys → kairė lovos pusė', nuo: [8.95, 3.75], iki: [8.74, 0.66], min: 0.48 }, { id: 'm3', k, v: 'CD', pav: 'Miegamojo 2 durys → dešinė lovos pusė', nuo: [8.95, 3.75], iki: [10.7, 0.66], min: 0.46 },
    { id: 'm2', k, pav: 'Miegamojo 2 durys → spinta', nuo: [8.95, 3.75], iki: [9.9, 4.66], min: 0.65 }
  );
  B.visi.praejimai.push(
    { k, v: 'A', pav: 'Siena – lova', a: [8.49, 2.4], b: [9.32, 2.4], min: 0.8 }, { k, v: 'A', pav: 'Stalas – lova', a: [9.45, 0.6], b: [9.45, 1.4], min: 0.75 }, { k, v: 'A', pav: 'Lova – spinta', a: [9.6, 3.5], b: [9.6, 5.02], min: 1.2 },
    { k, v: 'B', pav: 'Siena – lova', a: [8.49, 1.3], b: [9.32, 1.3], min: 0.8 }, { k, v: 'B', pav: 'Siena – taburetė', a: [8.49, 2.96], b: [10.2, 2.96], min: 1.2 }, { k, v: 'B', pav: 'Lova – spinta', a: [9.6, 2.4], b: [9.6, 5.02], min: 1.6 },
    { k, v: 'CD', pav: 'Kairė lovos pusė', a: [8.49, 1.3], b: [8.99, 1.3], min: 0.48 }, { k, v: 'CD', pav: 'Dešinė lovos pusė', a: [10.45, 1.3], b: [10.95, 1.3], min: 0.48 }, { k, v: 'CD', pav: 'Lova – spinta', a: [9.6, 2.26], b: [9.6, 5.02], min: 1.6 }, { k, v: 'C', pav: 'Veidrodis – taburetė', a: [8.49, 3.15], b: [10.24, 3.15], l: 0.62, min: 1.2 },
    { k, v: 'D', pav: 'Siena – kėdė', a: [8.49, 3.26], b: [9.86, 3.26], l: 0.55, min: 1.2 }, { k, v: 'D', pav: 'Lova – stalas', a: [10.42, 2.26], b: [10.42, 2.8], min: 0.5 }
  );
  B.variantai[k] = { A: 'Darbo ir grožio stalas prie lango', B: 'Grožio kampas ir didelis veidrodis', C: 'Lova viduryje', D: 'Lova viduryje ir darbo stalas' }; B.var[k] = 'A';
  const sp = ['Spinta 246 × 60', 'Per visą galinę sieną iki lubų, dabartinės spintos vietoje. Durys slankioja, todėl nesikerta su kambario durimis.'], rad = 'Radiatorius lieka savo vietoje. Prieš užsakant išmatuok jo plotį ir gylį.', tv = 'Televizoriaus nėra, kaip prašei. Laidų jam taip pat neplanuoju.';
  B.sprendimaiV[k] = {
    A: { ideja: 'Viskas, ko prašei, viename variante: darbo stalas prie lango, už jo posūkio veidrodis su kosmetikos stalčiais, o ant spintos viso ūgio veidrodis.', p: [
      ['Darbo stalas 246 × 60', 'Per visą langą. Kairėje stalčiai, viduryje kompiuteris, lizdai ir internetas virš stalviršio.'], ['Grožio vieta 72 × 42', 'Už posūkio dešinėje: apšviestas 56 × 80 cm veidrodis ir du kosmetikos stalčiai. Dienos šviesa iš šono. Ta pati pasukama kėdė.'], ['Viso ūgio veidrodis', 'Vidurinė spintos varčia, 80 × 235 cm. Atsitraukti gali apie 1,5 m.'], ['Lova 160 × 200', 'Su pakeliama dėže, galvūgalis atskiria miego vietą nuo durų.'], sp, ['Aukšta komoda', '88 × 45 cm, penki stalčiai.']], ne: [
      'Lova prie sienos, todėl vienam teks lipti per kitą.', 'Už kėdės iki lovos lieka 80 cm: dirbti patogu, bet praeiti už sėdinčio ankšta.', 'Stalas dengia radiatorių, todėl stalviršyje būtinos grotelės per visą radiatoriaus ilgį.', rad, tv] },
    B: { ideja: 'Lova prie lango, o visas plotas prie durų skirtas ruoštis: tualetinis stalas ir didelis arkinis veidrodis greta.', p: [
      ['Tualetinis stalas 100 × 45', 'Apšviestas 60 × 80 cm veidrodis, du stalčiai su skyreliais, minkšta taburetė palenda po stalu.'], ['Viso ūgio veidrodis 80 × 202', 'Tiesiai priešais duris. Atsitrauksi per 2,4 m, o kambarys atrodys dvigubai platesnis.'], ['Lova 160 × 200', 'Su pakeliama dėže, kojomis į langą.'], sp, ['Tuščias vidurys', 'Nuo lovos iki spintos 262 cm laisvų grindų.']], ne: [
      'Darbo stalui vietos nelieka.', 'Komoda netelpa, skalbiniai keliasi į spintą ir lovos dėžę.', 'Lova prie sienos, todėl vienam teks lipti per kitą.', rad, tv] },
    C: { ideja: 'Kaip viešbutyje: lova viduryje po langu, prieinama iš abiejų pusių, abipus lempos ir lentynėlės.', p: [
      ['Lova 140 × 200', 'Abu išlipa savo pusėje, niekas nelipa per kitą.'], ['Grožio niša', '102 cm stalas su apšviestu veidrodžiu, virš jo spintelės, šalia 60 cm spinta iki lubų.'], ['Viso ūgio veidrodis 75 × 202', 'Priešais grožio nišą. Du veidrodžiai vienas prieš kitą, todėl matai ir nugarą.'], sp, ['Molio rėmas', 'Nudažytas aplink langą, todėl lova tampa kambario centru.']], ne: [
      'Takai iš abiejų lovos pusių tik po 50 cm. 160 cm lova čia per plati.', 'Galvūgalis prie radiatoriaus: žiemą bus šilta prie galvos, o dalį šilumos sulaikys lova.', 'Darbo stalui vietos nelieka.', rad, tv] },
    D: { ideja: 'Lova ir spinta lieka kaip 3 variante, o vietoj grožio nišos stovi ilgas stalas, prie kurio telpa ir darbas, ir makiažas.', p: [
      ['Lova 140 × 200', 'Ta pati vieta po langu, prieinama iš abiejų pusių.'], sp, ['Stalas 162 × 55', 'Kompiuteris kairėje, arčiau lango, veidrodis dešinėje. Viena pasukama kėdė abiem vietoms.'], ['Keturi stalčiai', 'Trys spintelėje po stalu, vienas platus kosmetikai prie veidrodžio.'], ['Spintelės virš stalo', '162 cm ilgio iki lubų, apačioje šviesa visam stalui.'], ['Viso ūgio veidrodis 75 × 202', 'Kitoje pusėje prie durų. Matai save visą, o prie stalo ir nugarą.']], ne: [
      'Aukštos 60 cm spintos, kuri buvo prie grožio nišos 3 variante, čia nelieka.', 'Takai iš abiejų lovos pusių po 50 cm, kaip ir 3 variante.', 'Dirbant ir dažantis vienu metu vietos dviem neužteks: kėdė viena.', 'Galvūgalis prie radiatoriaus: žiemą bus šilta prie galvos, o dalį šilumos sulaikys lova.', rad, tv] }
  };
  B.rekomenduoju[k] = ['D', 'telpa darbo stalas, grožio vieta ir abu veidrodžiai, o prie lovos prieinama iš abiejų pusių. Jei svarbesnė platesnė 160 cm lova, rinkis 1 variantą'];
  B.priesPerkant.push('Miegamojo 2 galinė medinė spinta plane nepažymėta, todėl skaičiuoju, kad ją galima išardyti. Prieš užsakant patikrink, ar už jos nėra vamzdžių ar laidų.', 'Salono radiatoriaus vieta ir gylis nuotraukose nematomi. Nuo jų priklauso palangės plotis.');
  B.zvilgsniaiV = Object.assign(B.zvilgsniaiV || {}, { [k]: {
    A: [{ pav: 'Nuo durų', p: [8.95, 3.7], z: [10.0, 0.3, 0.9] }, { pav: 'Stalas', p: [8.86, 1.12], z: [10.6, 0.5, 0.95] }, { pav: 'Nuo lango', p: [8.9, 0.85], z: [9.95, 5.2, 0.95] }, { pav: 'Veidrodis', p: [9.65, 3.72], z: [9.72, 5.02, 1.2] }],
    B: [{ pav: 'Nuo durų', p: [8.95, 3.9], z: [10.3, 0.4, 0.9] }, { pav: 'Grožio kampas', p: [8.85, 2.75], z: [10.95, 3.55, 1.1] }, { pav: 'Nuo lango', p: [8.9, 0.6], z: [9.95, 5.2, 0.95] }, { pav: 'Veidrodis', p: [8.95, 4.1], z: [10.95, 4.0, 1.15] }],
    C: [{ pav: 'Nuo durų', p: [9.2, 4.3], z: [9.85, 0.2, 1.0] }, { pav: 'Grožio niša', p: [8.95, 2.75], z: [10.95, 3.5, 1.1] }, { pav: 'Nuo lango', p: [8.78, 0.6], z: [10.05, 5.2, 0.95] }, { pav: 'Veidrodis', p: [10.0, 3.9], z: [8.49, 2.75, 1.15] }],
    D: [{ pav: 'Nuo durų', p: [9.2, 4.3], z: [9.85, 0.2, 1.0] }, { pav: 'Stalas', p: [8.95, 2.7], z: [10.95, 3.62, 1.05] }, { pav: 'Nuo lango', p: [8.78, 0.6], z: [10.05, 5.2, 0.95] }, { pav: 'Veidrodis', p: [10.0, 4.1], z: [8.49, 2.75, 1.15] }]
  } });
  B.parinkti({});
})(typeof globalThis !== 'undefined' ? globalThis : window);
