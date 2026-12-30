/* SALONAS (raktas kode: svetaine). Visi šio kambario duomenys: sienos, angos, baldai, elektra, praėjimai, tekstai ir žiūrėjimo vietos. */
(function (g) {
  const B = (g.BUTAS = g.BUTAS || {}), k = 'svetaine';
  Object.assign(B.sienos, {
    S1: { k, pav: 'Sofos siena', p: [5.26, 5.62], q: [5.26, 0] }, S2: { k, pav: 'Lango ir balkono siena', p: [5.26, 0], q: [8.34, 0] },
    S3: { k, pav: 'Miegamojo durų siena', p: [8.34, 0], q: [8.34, 5.62] }, S4: { k, pav: 'Galinė siena', p: [8.34, 5.62], q: [5.26, 5.62] }
  });
  B.angos.push(
    { id: 's-langas', siena: 'S2', tipas: 'langas', s0: 0.37, s1: 1.92, h0: 0.85, h1: 2.15 },
    { id: 'd-balkonas', pav: 'Balkono durys', siena: 'S2', tipas: 'balkonas', s0: 2.02, s1: 2.75, h0: 0.06, h1: 2.15 }
  );
  /* rankena prie lango, vyriai dešinėje: matyti nuotraukoje */
  B.durys.push({ id: 'd-balkonas', vyris: [8.01, 0], sk: 0.71, nuo: 180, iki: 90, pradinis: 0, tikPatikrai: true, balkonas: 1 });
  B.inzinerija.push({ id: 's-stovas', k, pav: 'Radiatorius ir stovas po langu (tikėtina)', siena: 'S2', s: 0.2, h: 0.45, ico: 'Š', tikslu: false, t: 'Nuotraukose viską dengia augalai ir sofa. Patikrink prieš užsakant.' });

  const T = (v, id, pav, t, pirkti, info, o) => Object.assign({ id, v, k, pav, pirkti, t, info }, o), W = (siena, s0, s1, h0, h1, d1, d0, o) => Object.assign({ siena, s0, s1, h0, h1, d0: d0 || 0, d1 }, o), P = (x0, y0, x1, y1, h0, h1, o) => Object.assign({ plan: [x0, y0, x1, y1], h0, h1 }, o);
  B.visi.baldai.push(
    /* ——— 1: kampinė sofa, TV siena ir valgomojo kampas ——— */
    T('A', 's-sofa', 'Kampinė sofa', [P(5.28, 0.78, 6.23, 3.38, 0, 0.45), P(5.28, 0.78, 5.54, 3.38, 0.45, 0.86, { det: 1 }), P(6.23, 0.78, 6.86, 1.68, 0, 0.45)], '260 × 158 cm, gylis 95 cm, šezlongas sėdint kairėje, prie lango, su miegojimo funkcija ir dėže', 'Šezlongas prie lango, todėl per kambario vidurį lieka laisvas takas. Audinys tankus, tinkamas namams su šunimi.', { matmuo: '260 × 158 × 86 cm' }),
    T('A', 's-staliukas', 'Apvalus staliukas', [P(6.52, 2.0, 7.08, 2.56, 0, 0.42)], 'Ø 56 cm, aukštis 42 cm', 'Pasiekiamas ir nuo sofos, ir nuo šezlongo.', { apvalus: 1 }),
    T('A', 's-staliukas2', 'Mažas staliukas', [P(6.42, 2.64, 6.8, 3.02, 0, 0.5)], 'Ø 38 cm, aukštis 50 cm', 'Lengvai perstatomas prie sofos ar suolo.', { apvalus: 1 }),
    T('A', 's-sekcija', 'TV siena iki lubų', [W('S3', 0.86, 1.48, 0, 'H', 0.38), W('S3', 1.48, 2.8, 0.2, 0.62, 0.38), W('S3', 1.48, 2.8, 2.05, 'H', 0.38, 0, { virs: 1 }), W('S3', 2.8, 3.22, 0, 'H', 0.38)], 'Ilgis 236 cm, gylis 38 cm: vitrina 62, TV zona 132, spinta 42 cm', 'Apšviesta vitrina kolekcijai, komoda ir uždaros spintelės iki lubų vietoj dabartinės tamsios sekcijos.', { matmuo: '236 × 38 × iki lubų' }),
    T('A', 's-tv', 'Televizorius 55″', [W('S3', 1.525, 2.755, 0.74, 1.45, 0.11, 0.05)], '123 × 71 cm, plonas laikiklis VESA 300', 'Centras 1,10 m aukštyje, nuo sofos apie 2,2 m. Langas iš šono, ekrane nėra atspindžio.', { plokscias: 1 }),
    T('A', 's-suolas', 'Kampinis suolas su dėžėmis', [W('S4', 0, 1.74, 0, 0.47, 0.48), W('S3', 4.4, 5.14, 0, 0.47, 0.48), W('S4', 0, 1.74, 0.47, 0.95, 0.09, 0, { det: 1 }), W('S3', 4.4, 5.54, 0.47, 0.95, 0.09, 0, { det: 1 })], 'Pagal matmenis: 174 + 74 cm, gylis 48 cm, sėdynė 47 cm aukštyje', 'Keturios vietos ir apie 300 l dėžių po sėdynėmis žaidimams, pledams ir eglutės žaisliukams.', { matmuo: '174 × 122 × 95 cm' }),
    T('A', 's-stalas', 'Valgomasis stalas', [P(6.72, 4.5, 7.92, 5.22, 0.71, 0.75), P(7.22, 4.8, 7.42, 5.0, 0, 0.71, { det: 1 })], '120 × 72 cm, viena centrinė koja', 'Šešiems: keturi ant suolo, du ant taburečių. Centrinė koja netrukdo atsisėsti.', {}),
    T('A', 's-taburete1', 'Taburetė', [P(6.92, 4.44, 7.26, 4.78, 0, 0.46)], 'Ø 34 cm, aukštis 46 cm', 'Palenda po stalu.', { apvalus: 1 }),
    T('A', 's-taburete2', 'Taburetė', [P(7.4, 4.44, 7.74, 4.78, 0, 0.46)], 'Ø 34 cm, aukštis 46 cm', 'Palenda po stalu.', { apvalus: 1 }),
    T('A', 's-virs', 'Spintelės virš suolo', [W('S4', 0, 1.74, 2.05, 'H', 0.33)], '174 × 33 cm, 3 durelės iki lubų', 'Šventiniai indai ir retai naudojami daiktai. Apačioje šviesos linija.', { virs: true }),
    T('A', 's-suo', 'Šuns guolis', [P(5.3, 3.5, 5.9, 4.4, 0, 0.17)], '90 × 60 cm, nuimamas užvalkalas', 'Šalia sofos, nuošaliau nuo tako. Gruodį čia tinka eglutė, tada guolis laikinai keliasi prie balkono.', { lengvas: 1 }),
    /* ——— 2: didelis stalas prie lango, biblioteka gale ——— */
    T('B', 's-suolas', 'Suolas prie lango', [P(5.28, 0.42, 5.76, 1.92, 0, 0.47), P(5.28, 0.42, 5.37, 1.92, 0.47, 0.95, { det: 1 })], 'Pagal matmenis: 150 × 48 cm, sėdynė 47 cm aukštyje', 'Trys vietos, po sėdynėmis apie 200 l dėžė.', { matmuo: '150 × 48 × 95 cm' }),
    T('B', 's-stalas', 'Šeimos stalas', [P(5.7, 0.42, 6.5, 1.92, 0.71, 0.75), P(6.0, 0.72, 6.2, 1.62, 0, 0.71, { det: 1 })], '150 × 80 cm, geriausia ištraukiamas iki 200 cm', 'Šešios vietos dienos šviesoje. Ištrauktas ilgėja sofos link ir tinka aštuoniems.', {}),
    ...[0.44, 0.95, 1.46].map((y, i) => T('B', 's-kede' + (i + 1), 'Kėdė', [P(6.3, y, 6.78, y + 0.44, 0, 0.48), P(6.72, y, 6.78, y + 0.44, 0.48, 0.8, { det: 1 })], '44 × 48 cm, aukštis iki 82 cm', 'Užstumta neužima tako į balkoną.', { matmuo: '44 × 48 × 80 cm' })),
    T('B', 's-sofa', 'Tiesi sofa', [P(5.28, 2.16, 6.2, 4.26, 0, 0.45), P(5.28, 2.16, 5.54, 4.26, 0.45, 0.86, { det: 1 })], '210 × 92 cm, su miegojimo funkcija', 'Trims žmonėms. Išskleista tinka svečiams.', { matmuo: '210 × 92 × 86 cm' }),
    T('B', 's-staliukas', 'Apvalus staliukas', [P(6.5, 2.9, 7.06, 3.46, 0, 0.42)], 'Ø 56 cm, aukštis 42 cm', 'Lengvas, patraukiamas skleidžiant sofą.', { apvalus: 1 }),
    T('B', 's-sekcija', 'TV siena iki lubų', [W('S3', 0.86, 1.9, 0, 'H', 0.38), W('S3', 1.9, 3.22, 0.2, 0.62, 0.38), W('S3', 1.9, 3.22, 2.05, 'H', 0.38, 0, { virs: 1 })], 'Ilgis 236 cm, gylis 38 cm: vitrina 104 ir TV zona 132 cm', 'Vitrina prie stalo šventiniams indams, TV zona priešais sofą.', { matmuo: '236 × 38 × iki lubų' }),
    T('B', 's-tv', 'Televizorius 55″', [W('S3', 1.945, 3.175, 0.74, 1.45, 0.11, 0.05)], '123 × 71 cm, pasukamas laikiklis VESA 300', 'Pasisuka ir į sofą, ir į stalą.', { plokscias: 1 }),
    T('B', 's-biblioteka', 'Biblioteka su šuns namu', [W('S4', 0, 0.52, 0, 'H', 0.4), W('S4', 0.52, 1.52, 0.8, 'H', 0.4), W('S4', 1.52, 2.06, 0, 'H', 0.4)], 'Ilgis 206 cm, gylis 40 cm iki lubų, viduryje arka 88 × 74 cm', 'Dvi uždaros spintos (vienoje telpa sulankstyta džiovykla ir siurblys), viduryje knygos ir apšviesta arka šuniui.', { matmuo: '206 × 40 × iki lubų' }),
    T('B', 's-suo', 'Šuns guolis arkoje', [P(6.89, 5.02, 7.75, 5.6, 0, 0.16)], '86 × 58 cm, nuimamas užvalkalas', 'Savas kampas su naktine šviesa, ne ant tako.', { lengvas: 1 }),
    /* ——— 3: sofa prie lango, didžioji biblioteka ——— */
    T('C', 's-sofa', 'Sofa-lova prie lango', [P(5.3, 0.42, 7.1, 1.36, 0, 0.45), P(5.3, 0.42, 7.1, 0.68, 0.45, 0.84, { det: 1 })], '180 × 94 cm, išsiskleidžia į priekį iki 210 cm', 'Nuo jos matyti visas kambarys ir televizorius. Priešais lieka vieta išskleisti lovą, nieko nestumdant.', { matmuo: '180 × 94 × 84 cm' }),
    T('C', 's-biblioteka', 'Didžioji biblioteka', [W('S1', 1.27, 4.07, 0, 'H', 0.34)], 'Ilgis 280 cm, gylis 34 cm, 5 dalys po 56 cm iki lubų', 'Dvi vitrinos kolekcijai, apšviesta arkinė niša viduryje, stalčiai apačioje ir spintelės iki lubų. Pakeičia abi dabartines sekcijas.', {}),
    T('C', 's-sekcija', 'TV siena iki lubų', [W('S4', 0.5, 2.06, 0.2, 0.62, 0.38), W('S4', 0.5, 2.06, 2.05, 'H', 0.38, 0, { virs: 1 }), W('S4', 0, 0.5, 0, 'H', 0.38)], 'Ilgis 206 cm, gylis 38 cm: TV zona 156 ir spinta 50 cm', 'Komoda, viršutinės spintelės ir aukšta spinta džiovyklai bei siurbliui.', { matmuo: '206 × 38 × iki lubų' }),
    T('C', 's-tv', 'Televizorius 65″', [W('S4', 0.555, 2.005, 0.76, 1.59, 0.11, 0.05)], '145 × 83 cm, laikiklis VESA 400', 'Nuo sofos apie 4,5 m, todėl čia tinka didesnis ekranas.', { plokscias: 1 }),
    T('C', 's-stalas', 'Apvalus stalas', [P(7.42, 2.12, 8.32, 3.02, 0.71, 0.75), P(7.7, 2.4, 8.04, 2.74, 0, 0.71, { det: 1 })], 'Ø 90 cm, išskleidžiamas iki 130 cm', 'Kasdien trims. Svečiams atitraukiamas nuo sienos ir išskleidžiamas, tada telpa šeši.', { apvalus: 1, matmuo: 'Ø 90 × 75 cm' }),
    T('C', 's-kede1', 'Kėdė', [P(7.65, 1.74, 8.09, 2.22, 0, 0.48), P(7.65, 1.74, 8.09, 1.8, 0.48, 0.8, { det: 1 })], '44 × 48 cm, aukštis iki 82 cm', 'Užstumta po stalu.', { matmuo: '44 × 48 × 80 cm' }),
    T('C', 's-kede2', 'Kėdė', [P(7.02, 2.35, 7.5, 2.79, 0, 0.48), P(7.02, 2.35, 7.08, 2.79, 0.48, 0.8, { det: 1 })], '44 × 48 cm, aukštis iki 82 cm', 'Užstumta po stalu.', { matmuo: '44 × 48 × 80 cm' }),
    T('C', 's-kede3', 'Kėdė', [P(7.65, 2.92, 8.09, 3.4, 0, 0.48), P(7.65, 3.34, 8.09, 3.4, 0.48, 0.8, { det: 1 })], '44 × 48 cm, aukštis iki 82 cm', 'Užstumta po stalu.', { matmuo: '44 × 48 × 80 cm' }),
    T('C', 's-suo', 'Šuns guolis', [P(7.72, 4.36, 8.32, 5.2, 0, 0.17)], '84 × 60 cm, nuimamas užvalkalas', 'Kampe prie TV sienos, ne ant tako.', { lengvas: 1 }),
    /* ——— visuose ——— */
    { id: 's-palange', k, pav: 'Gėlių palangė', pirkti: 'Ąžuolas 163 × 24 cm su grotelėmis virš radiatoriaus', t: [W('S2', 0.33, 1.96, 0.81, 0.85, 0.24)], info: 'Platesnė palangė visiems dabartiniams augalams. Grotelės praleidžia šilumą nuo radiatoriaus.' },
    { id: 's-radiatorius', k, pav: 'Radiatorius (esamas)', esamas: 1, t: [W('S2', 0.55, 1.75, 0.13, 0.68, 0.12, 0.03)], info: 'Vieta tikėtina, nuotraukose uždengtas. Išmatuok prieš užsakant palangę.' }
  );

  B.grupes.A9 = 'Salono lizdai ir televizorius'; B.grupiuInfo.A9 = '3 × 2,5 mm² · 16 A';
  const E = (v, id, tipas, siena, s, h, gr, pav, o) => Object.assign({ id, k, tipas, siena, s, h, gr, pav }, v ? { v } : {}, o), Lu = (v, id, x, y, pav, o) => Object.assign({ id, k, tipas: 'sviestuvas', x, y, gr: 'A1', pav }, v ? { v } : {}, o);
  B.visi.elektra.push(
    E('', 'S-J1', 'jungiklis', 'S1', 1.13, 1.05, 'A1', 'Prie koridoriaus durų: lubos · LED ir jauki šviesa', { sk: 2 }), E('', 'S-J2', 'jungiklis', 'S3', 3.31, 1.05, 'A1', 'Prie miegamojo durų, perjungiklis su S-J1', { sk: 1 }),
    E('', 'S-R1', 'lizdas', 'S2', 2.91, 0.3, 'A9', 'Prie balkono durų: girlianda, siurblys', { sk: 1 }),
    /* 1 */
    E('A', 'S-R2', 'lizdas', 'S3', 2.05, 1.1, 'A9', 'Už televizoriaus', { sk: 3 }), E('A', 'S-N1', 'rysys', 'S3', 2.27, 1.1, 'A7', 'Internetas ir TV antena už televizoriaus', { sk: 2 }), E('A', 'S-R3', 'lizdas', 'S3', 1.7, 0.42, 'A9', 'Komodoje: priedėlis, garso sistema', { sk: 2 }),
    E('A', 'S-R4', 'lizdas', 'S1', 2.1, 0.3, 'A9', 'Prie sofos: telefonas (USB-C), toršeras', { sk: 2 }), E('A', 'S-R5', 'lizdas', 'S4', 1.62, 1.05, 'A9', 'Virš suolo: nešiojamas kompiuteris, šventinis stalas', { sk: 2 }), E('A', 'S-R6', 'lizdas', 'S1', 4.98, 0.3, 'A9', 'Lango kampe: augalų lempa, drėkintuvas', { sk: 2 }),
    /* 2 */
    E('B', 'S-R2', 'lizdas', 'S3', 2.47, 1.1, 'A9', 'Už televizoriaus', { sk: 3 }), E('B', 'S-N1', 'rysys', 'S3', 2.69, 1.1, 'A7', 'Internetas ir TV antena už televizoriaus', { sk: 2 }), E('B', 'S-R3', 'lizdas', 'S3', 2.15, 0.42, 'A9', 'Komodoje: priedėlis, garso sistema', { sk: 2 }),
    E('B', 'S-R4', 'lizdas', 'S1', 3.58, 0.3, 'A9', 'Tarp stalo ir sofos: telefonas (USB-C), toršeras', { sk: 2 }), E('B', 'S-R5', 'lizdas', 'S1', 5.32, 1.05, 'A9', 'Prie stalo: nešiojamas kompiuteris, augalų lempa', { sk: 2 }), E('B', 'S-R6', 'lizdas', 'S4', 1.9, 1.05, 'A9', 'Spintoje: belaidžio siurblio įkrovimas', { sk: 1 }),
    /* 3 */
    E('C', 'S-R2', 'lizdas', 'S4', 1.18, 1.17, 'A9', 'Už televizoriaus', { sk: 3 }), E('C', 'S-N1', 'rysys', 'S4', 1.4, 1.17, 'A7', 'Internetas ir TV antena už televizoriaus', { sk: 2 }), E('C', 'S-R3', 'lizdas', 'S4', 0.75, 0.42, 'A9', 'Komodoje: priedėlis, garso sistema', { sk: 2 }),
    E('C', 'S-R4', 'lizdas', 'S1', 4.17, 0.3, 'A9', 'Prie sofos: telefonas (USB-C), toršeras', { sk: 2 }), E('C', 'S-R5', 'lizdas', 'S1', 2.67, 0.86, 'A9', 'Bibliotekos nišoje: lempa, įkroviklis', { sk: 2 }), E('C', 'S-R6', 'lizdas', 'S3', 3.05, 0.3, 'A9', 'Prie stalo: nešiojamas kompiuteris', { sk: 2 }),
    Lu('A', 'S-L1', 6.95, 2.1, 'Penkių stiklo rutulių šviestuvas, 5 × 5 W, reguliuojamas, apačia 2,08 m'), Lu('B', 'S-L1', 6.95, 3.2, 'Penkių stiklo rutulių šviestuvas, 5 × 5 W, reguliuojamas, apačia 2,08 m'), Lu('C', 'S-L1', 6.5, 2.7, 'Penkių stiklo rutulių šviestuvas, 5 × 5 W, reguliuojamas, apačia 2,08 m'),
    Lu('A', 'S-L2', 7.32, 4.86, 'Pakabinamas virš stalo, gaubto apačia 1,50 m'), Lu('B', 'S-L2', 6.1, 0.82, 'Pakabinamas virš stalo, gaubto apačia 1,50 m'), Lu('B', 'S-L3', 6.1, 1.52, 'Antras pakabinamas virš stalo, ta pati linija'), Lu('C', 'S-L2', 7.87, 2.57, 'Pakabinamas virš stalo, gaubto apačia 1,50 m'),
    E('A', 'S-L4', 'led', 'S3', 2.14, 2.03, 'A1', 'LED virš televizoriaus, 1,28 m', { il: 1.28 }), E('B', 'S-L4', 'led', 'S3', 2.56, 2.03, 'A1', 'LED virš televizoriaus, 1,28 m', { il: 1.28 }), E('C', 'S-L4', 'led', 'S4', 1.28, 2.03, 'A1', 'LED virš televizoriaus, 1,52 m', { il: 1.52 }),
    E('A', 'S-L5', 'led', 'S3', 1.17, 2.46, 'A1', 'Vitrinos vidaus LED, išvadas viršuje', { il: 0.56 }), E('B', 'S-L5', 'led', 'S3', 1.38, 2.46, 'A1', 'Vitrinų vidaus LED, išvadas viršuje', { il: 0.98 }), E('C', 'S-L5', 'led', 'S1', 2.67, 2.03, 'A1', 'Vitrinų ir nišos LED, išvadas viršuje', { il: 1.62 }),
    E('A', 'S-L6', 'led', 'S4', 0.87, 2.03, 'A1', 'LED po spintelėmis virš suolo, 1,70 m', { il: 1.7 }), E('B', 'S-L6', 'led', 'S4', 1.02, 0.72, 'A1', 'Šuns arkos naktinė šviesa su judesio jutikliu', { il: 0.5 }),
    E('A', 'S-L7', 'sviestuvas', 'S1', 2.12, 1.55, 'A1', 'Skaitymo bra prie sofos'), E('B', 'S-L7', 'sviestuvas', 'S1', 3.58, 1.55, 'A1', 'Skaitymo bra prie sofos'), E('C', 'S-L7', 'sviestuvas', 'S1', 4.22, 1.55, 'A1', 'Skaitymo bra prie sofos'),
    { id: 'S-D1', k, tipas: 'jutiklis', x: 6.4, y: 4.2, gr: 'A6', pav: 'Dūmų detektorius' }
  );
  B.visi.takai.push(
    { id: 's1', k, pav: 'Koridorius → miegamasis 2', nuo: [4.9, 5.05], iki: [8.95, 3.8], min: 0.68, atidaryti: 'd-svetaine' },
    { id: 's2', k, pav: 'Koridorius → balkonas', nuo: [4.9, 5.05], iki: [7.65, 0.45], min: 0.62, atidaryti: 'd-svetaine' }
  );
  B.visi.praejimai.push(
    { k, v: 'A', pav: 'Sofa – TV siena', a: [6.23, 3.14], b: [7.96, 3.14], l: 0.5, min: 1.2 }, { k, v: 'A', pav: 'Šezlongas – TV siena', a: [6.86, 1.2], b: [7.96, 1.2], min: 0.9 }, { k, v: 'A', pav: 'Staliukas – taburetės', a: [7.0, 2.56], b: [7.0, 4.44], l: 0.62, min: 1.0 },
    { k, v: 'B', pav: 'Kėdės – TV siena', a: [6.78, 1.18], b: [7.96, 1.18], min: 0.9 }, { k, v: 'B', pav: 'Sofa – TV siena', a: [6.2, 2.55], b: [7.96, 2.55], min: 1.2 }, { k, v: 'B', pav: 'Staliukas – TV siena', a: [7.06, 3.18], b: [7.96, 3.18], min: 0.8 },
    { k, v: 'C', pav: 'Biblioteka – kėdė', a: [5.6, 2.57], b: [7.02, 2.57], min: 1.0 }, { k, v: 'C', pav: 'Sofa – dešinė siena', a: [7.1, 0.9], b: [8.34, 0.9], min: 0.9 }, { k, v: 'C', pav: 'Sofa – TV siena', a: [6.5, 1.36], b: [6.5, 5.24], l: 0.72, min: 2.4 }
  );
  B.variantai[k] = { A: 'Kampinė sofa ir valgomojo kampas', B: 'Šeimos stalas prie lango', C: 'Didžioji biblioteka' }; B.var[k] = 'A';
  const eg = 'Dabartinė kampinė sofa, antra sofa, stalas ir dvi sekcijos kartu nebetelpa.', bal = 'Balkono durys atsidaro į kambarį. 70 cm priešais jas palikta tuščia.';
  B.sprendimaiV[k] = {
    A: { ideja: 'Trys aiškios vietos viename kambaryje: poilsis prie lango, valgomojo kampas gale, o tarp jų laisvas takas į miegamąjį ir balkoną.', p: [
      ['Kampinė sofa 260 × 158', 'Prie kairės sienos, šezlongas prie lango. Išsiskleidžia svečiams. Virš jos molio arka ir tavo paveikslai.'], ['TV siena 236 × 38', 'Apšviesta vitrina kolekcijai, 55″ televizorius ant ąžuolo juostelių, uždara spinta. Viskas iki lubų.'], ['Valgomojo kampas šešiems', 'Minkštas kampinis suolas, 120 × 72 cm stalas ir dvi taburetės, kurios palenda po stalu.'], ['Daug paslėptos vietos', 'Dėžės po suolu apie 300 l, sofos dėžė ir spintelės virš suolo.'], ['Žaliasis langas', 'Gili ąžuolo palangė visiems augalams, virš radiatoriaus grotelės.'], ['Vieta šuniui ir eglutei', 'Guolis už sofos. Gruodį toje pačioje vietoje telpa eglutė.']], ne: [
      eg, 'Kad kairė lango varčia atsidarytų iki galo, nuo palangės patrauk augalus.', bal] },
    B: { ideja: 'Stalas prie lango, tarp augalų ir dienos šviesos. Gale biblioteka per visą sieną su šuns namu arkoje.', p: [
      ['Stalas 150 × 80', 'Šešios vietos: suolas prie sienos ir trys kėdės. Ištraukiamas stalas tinka aštuoniems.'], ['Sofa 210 cm', 'Priešais televizorių, su miegojimo funkcija.'], ['Biblioteka 206 × 40', 'Knygos viduryje, šonuose dvi uždaros spintos. Vienoje telpa džiovykla ir siurblys.'], ['Šuns arka', 'Guolis bibliotekos apačioje su naktine šviesa.'], ['Vitrina prie stalo', '104 cm šventiniams indams ir kolekcijai.']], ne: [
      eg, 'Sofos centras 65 cm į šoną nuo televizoriaus, todėl laikiklis turi būti pasukamas.', 'Ištraukiant stalą iki 200 cm, sofą teks pastumti apie 35 cm durų link.', 'Šezlongas čia netelpa.', bal] },
    C: { ideja: 'Sofa po langu žiūri į visą kambarį, o ilgoji siena tampa 280 cm biblioteka. Daugiausia vietos daiktams ir didžiausias laisvas plotas.', p: [
      ['Biblioteka 280 × 34', 'Dvi vitrinos, arkinė niša, šeši stalčiai ir spintelės iki lubų. Pakeičia abi dabartines sekcijas.'], ['Sofa-lova 180 cm', 'Išsiskleidžia į priekį, nieko nereikia stumdyti.'], ['Televizorius 65″', 'Ant galinės sienos, nuo sofos apie 4,5 m.'], ['Apvalus stalas Ø 90', 'Kasdien trims, išskleistas šešiems.'], ['Laisvas vidurys', 'Tarp bibliotekos ir stalo lieka 142 cm.']], ne: [
      eg, 'Sofa trumpesnė, patogiai sėdi trys. Kampinės čia pastatyti negalima, ji uždarytų balkoną.', 'Sofos nugara 42 cm nuo sienos, kad radiatorius šildytų ir pasiektum augalus.', bal] }
  };
  B.rekomenduoju[k] = ['A', 'telpa ir didelė sofa, ir stalas šešiems, o takas lieka laisvas'];
  B.zvilgsniaiV = Object.assign(B.zvilgsniaiV || {}, { [k]: {
    A: [{ pav: 'Nuo durų', p: [6.0, 4.6], z: [7.0, 0.4, 1.0] }, { pav: 'Nuo lango', p: [7.45, 0.5], z: [6.75, 5.3, 0.95] }, { pav: 'Nuo sofos', p: [6.05, 3.15], h: 1.35, z: [8.2, 1.7, 1.15] }, { pav: 'Stalas', p: [6.3, 3.55], z: [7.55, 5.3, 0.95] }],
    B: [{ pav: 'Nuo durų', p: [6.0, 4.6], z: [7.0, 0.4, 1.0] }, { pav: 'Nuo lango', p: [7.35, 0.5], z: [6.7, 5.3, 0.95] }, { pav: 'Stalas', p: [7.4, 2.45], z: [5.7, 0.7, 0.95] }, { pav: 'Biblioteka', p: [6.75, 2.6], z: [7.3, 5.6, 1.05] }],
    C: [{ pav: 'Nuo durų', p: [6.25, 4.75], z: [6.75, 0.4, 1.0] }, { pav: 'Nuo lango', p: [7.35, 0.5], z: [6.5, 5.3, 1.05] }, { pav: 'Biblioteka', p: [7.3, 3.65], z: [5.4, 2.6, 1.15] }, { pav: 'Stalas', p: [6.35, 3.6], z: [8.1, 2.3, 0.95] }]
  } });
  B.parinkti({});
})(typeof globalThis !== 'undefined' ? globalThis : window);
