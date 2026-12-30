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
    T('B', 's-suolas', 'Suolas prie lango', [P(5.28, 0.42, 5.76, 1.92, 0, 0.47), P(5.28, 0.42, 5.37, 1.92, 0.47, 0.95, { det: 1 })], 'Pagal matmenis: 150 × 48 cm, sėdynė 47 cm aukštyje', 'Trys vietos, po sėdynėmis apie 200 l dėžė.', { matmuo: '150 × 48 × 95 cm', zy: [5.5, 1.78] }),
    T('B', 's-stalas', 'Šeimos stalas', [P(5.7, 0.42, 6.5, 1.92, 0.71, 0.75), P(6.0, 0.72, 6.2, 1.62, 0, 0.71, { det: 1 })], '150 × 80 cm, geriausia ištraukiamas iki 200 cm', 'Šešios vietos dienos šviesoje. Ištrauktas ilgėja sofos link ir tinka aštuoniems.', {}),
    ...[0.44, 0.95, 1.46].map((y, i) => T('B', 's-kede' + (i + 1), 'Kėdė', [P(6.3, y, 6.78, y + 0.44, 0, 0.48), P(6.72, y, 6.78, y + 0.44, 0.48, 0.8, { det: 1 })], '44 × 48 cm, aukštis iki 82 cm', 'Užstumta neužima tako į balkoną.', { matmuo: '44 × 48 × 80 cm' })),
    T('B', 's-sofa', 'Tiesi sofa', [P(5.28, 2.16, 6.2, 4.26, 0, 0.45), P(5.28, 2.16, 5.54, 4.26, 0.45, 0.86, { det: 1 })], '210 × 92 cm, su miegojimo funkcija', 'Trims žmonėms. Išskleista tinka svečiams.', { matmuo: '210 × 92 × 86 cm' }),
    T('B', 's-staliukas', 'Apvalus staliukas', [P(6.5, 2.9, 7.06, 3.46, 0, 0.42)], 'Ø 56 cm, aukštis 42 cm', 'Lengvas, patraukiamas skleidžiant sofą.', { apvalus: 1 }),
    T('B', 's-sekcija', 'TV siena iki lubų', [W('S3', 0.86, 1.9, 0, 'H', 0.38), W('S3', 1.9, 3.22, 0.2, 0.62, 0.38), W('S3', 1.9, 3.22, 2.05, 'H', 0.38, 0, { virs: 1 })], 'Ilgis 236 cm, gylis 38 cm: vitrina 104 ir TV zona 132 cm', 'Vitrina prie stalo šventiniams indams, TV zona priešais sofą.', { matmuo: '236 × 38 × iki lubų' }),
    T('B', 's-tv', 'Televizorius 55″', [W('S3', 1.945, 3.175, 0.74, 1.45, 0.11, 0.05)], '123 × 71 cm, pasukamas laikiklis VESA 300', 'Pasisuka ir į sofą, ir į stalą.', { plokscias: 1 }),
    T('B', 's-biblioteka', 'Biblioteka su šuns namu', [W('S4', 0, 0.52, 0, 'H', 0.4), W('S4', 0.52, 1.52, 0.8, 'H', 0.4), W('S4', 1.52, 2.06, 0, 'H', 0.4)], 'Ilgis 206 cm, gylis 40 cm iki lubų, viduryje arka 88 × 74 cm', 'Dvi uždaros spintos (vienoje telpa sulankstyta džiovykla ir siurblys), viduryje knygos ir apšviesta arka šuniui.', { matmuo: '206 × 40 × iki lubų' }),
    T('B', 's-suo', 'Šuns guolis arkoje', [P(6.89, 5.02, 7.75, 5.6, 0, 0.16)], '86 × 58 cm, nuimamas užvalkalas', 'Savas kampas su naktine šviesa, ne ant tako.', { lengvas: 1 }),
    /* ——— 3: ilga sofa prie didelio stalo. C – kasdien (stalas 160), D – svečiams (tas pats stalas ištrauktas iki 240) ——— */
    T('CD', 's-sofa', 'Ilga valgomojo sofa', [P(5.28, 0.62, 6.1, 3.62, 0, 0.46), P(5.28, 0.62, 5.52, 3.62, 0.46, 0.84, { det: 1 })], '300 × 82 cm, sėdynė 46 cm aukštyje ir kieta, porankiai iki 10 cm', 'Kasdien poilsiui prieš televizorių, o prie ištraukto stalo ant jos sėdi keturi. Per minkšta ar žema sofa čia netiks: valgant būtų nepatogu.', { matmuo: '300 × 82 × 84 cm', zy: [5.72, 3.05] }),
    T('CD', 's-panele', 'Ąžuolo juostelių siena su lentynėle', [W('S1', 2.0, 5.0, 1.4, 1.42, 0.08)], 'Juostelės 300 × 140 cm, viršuje riešuto lentynėlė 8 cm', 'Saugo sieną už valgančiųjų nugarų, ant lentynėlės keičiami paveikslai.', { plokscias: 1, matmuo: '300 × 142 × 8 cm' }),
    T('C', 's-stalas', 'Ištraukiamas stalas', [P(6.0, 1.28, 6.9, 2.88, 0.71, 0.75), P(6.35, 1.6, 6.55, 2.56, 0, 0.71, { det: 1 })], '160 × 90 cm, ištraukiamas iki 240 cm, dvi vidurinės kojos', 'Kasdien šeši: trys ant sofos ir trys ant kėdžių. Dar du telpa galuose, stalo neištraukus.', { matmuo: '160 × 90 × 75 cm' }),
    T('D', 's-stalas', 'Ištrauktas stalas', [P(6.0, 0.88, 6.9, 3.28, 0.71, 0.75), P(6.35, 1.6, 6.55, 2.56, 0, 0.71, { det: 1 })], 'Tas pats stalas, ištrauktas iki 240 × 90 cm', 'Dešimt vietų: keturi ant sofos, keturi priešais, po vieną galuose. Kiekvienam lieka apie 60 cm stalo krašto.', { matmuo: '240 × 90 × 75 cm' }),
    ...[1.58, 2.08, 2.58].map((y, i) => T('C', 's-kede' + (i + 1), 'Kėdė', [P(6.7, y - 0.22, 7.18, y + 0.22, 0, 0.48), P(7.12, y - 0.22, 7.18, y + 0.22, 0.48, 0.8, { det: 1 })], '44 × 48 cm, aukštis iki 82 cm', 'Užstumta neužima tako į balkoną.', { matmuo: '44 × 48 × 80 cm' })),
    ...[1.21, 1.79, 2.37, 2.95].map((y, i) => T('D', 's-kede' + (i + 1), i < 3 ? 'Kėdė' : 'Sulankstoma kėdė', [P(6.86, y - 0.22, 7.34, y + 0.22, 0, 0.48), P(7.28, y - 0.22, 7.34, y + 0.22, 0.48, 0.8, { det: 1 })], '44 × 48 cm, aukštis iki 82 cm', i < 3 ? 'Parodyta atitraukta, kaip žmogui sėdint.' : 'Laikoma spintoje, ištraukiama svečiams.', { matmuo: '44 × 48 × 80 cm' })),
    T('D', 's-kede5', 'Sulankstoma kėdė', [P(6.23, 0.44, 6.67, 0.92, 0, 0.48), P(6.23, 0.44, 6.67, 0.5, 0.48, 0.8, { det: 1 })], '44 × 48 cm, sulankstyta apie 5 cm storio', 'Stalo gale prie lango. Laikoma spintoje.', { matmuo: '44 × 48 × 80 cm' }),
    T('D', 's-kede6', 'Sulankstoma kėdė', [P(6.23, 3.24, 6.67, 3.72, 0, 0.48), P(6.23, 3.66, 6.67, 3.72, 0.48, 0.8, { det: 1 })], '44 × 48 cm, sulankstyta apie 5 cm storio', 'Kitame stalo gale. Laikoma spintoje.', { matmuo: '44 × 48 × 80 cm' }),
    T('CD', 's-sekcija', 'Siaura TV siena iki lubų', [W('S3', 0.86, 1.38, 0, 'H', 0.3), W('S3', 1.38, 2.7, 0.2, 0.62, 0.3), W('S3', 1.38, 2.7, 2.05, 'H', 0.3, 0, { virs: 1 }), W('S3', 2.7, 3.22, 0, 'H', 0.3)], 'Ilgis 236 cm, gylis tik 30 cm: dvi vitrinos po 52 ir TV zona 132 cm', 'Seklesnė už įprastą, kad už sėdinčių svečių liktų takas. Vitrinose indai ir taurės, ranka pasiekiami nuo stalo.', { matmuo: '236 × 30 × iki lubų' }),
    T('CD', 's-tv', 'Televizorius 55″', [W('S3', 1.425, 2.655, 0.74, 1.45, 0.11, 0.05)], '123 × 71 cm, plonas laikiklis VESA 300', 'Tiesiai priešais sofą, apie 2,3 m. Ekranas aukščiau stalo, todėl stalas jo neužstoja.', { plokscias: 1 }),
    T('CD', 's-biblioteka', 'Biblioteka su spintomis', [W('S4', 0, 0.5, 0, 'H', 0.38), W('S4', 0.5, 1.56, 0, 'H', 0.38), W('S4', 1.56, 2.06, 0, 'H', 0.38)], 'Ilgis 206 cm, gylis 38 cm iki lubų: spintos po 50 cm, viduryje arka 106 cm', 'Kairėje spintoje džiovykla ir siurblys, dešinėje iki keturių sulankstomų kėdžių ir staltiesės. Viduryje knygos ir keturi stalčiai.', { matmuo: '206 × 38 × iki lubų' }),
    T('CD', 's-suo', 'Šuns guolis', [P(5.3, 3.72, 5.9, 4.42, 0, 0.17)], '70 × 60 cm, nuimamas užvalkalas', 'Už sofos, ne ant tako.', { lengvas: 1 }),
    /* ——— visuose ——— */
    { id: 's-palange', k, pav: 'Gėlių palangė', pirkti: 'Ąžuolas 163 × 24 cm su grotelėmis virš radiatoriaus', t: [W('S2', 0.33, 1.96, 0.81, 0.85, 0.24)], info: 'Platesnė palangė visiems dabartiniams augalams. Grotelės praleidžia šilumą nuo radiatoriaus.' },
    { id: 's-radiatorius', k, pav: 'Radiatorius (esamas)', esamas: 1, t: [W('S2', 0.55, 1.75, 0.13, 0.68, 0.12, 0.03)], info: 'Vieta tikėtina, nuotraukose uždengtas. Išmatuok prieš užsakant palangę.' }
  );

  B.grupes.A9 = 'Salono lizdai ir televizorius'; B.grupiuInfo.A9 = '3 × 2,5 mm² · 16 A';
  const E = (v, id, tipas, siena, s, h, gr, pav, o) => Object.assign({ id, k, tipas, siena, s, h, gr, pav }, v ? { v } : {}, o), Lu = (v, id, x, y, pav, o) => Object.assign({ id, k, tipas: 'sviestuvas', x, y, gr: 'A1', pav }, v ? { v } : {}, o);
  B.visi.elektra.push(
    E('', 'S-J1', 'jungiklis', 'S1', 1.13, 1.05, 'A1', 'Prie koridoriaus durų: lubos · LED ir jauki šviesa', { sk: 2 }), E('', 'S-J2', 'jungiklis', 'S3', 3.31, 1.05, 'A1', 'Prie miegamojo durų, perjungiklis su S-J1', { sk: 1 }),
    E('', 'S-R1', 'lizdas', 'S2', 2.91, 0.3, 'A9', 'Prie balkono durų: girlianda, siurblys', { sk: 2 }),
    /* 1 */
    E('A', 'S-R2', 'lizdas', 'S3', 2.05, 1.1, 'A9', 'Už televizoriaus', { sk: 3 }), E('A', 'S-N1', 'rysys', 'S3', 2.27, 1.1, 'A7', 'Internetas ir TV antena už televizoriaus', { sk: 2 }), E('A', 'S-R3', 'lizdas', 'S3', 1.7, 0.42, 'A9', 'Komodoje: priedėlis, garso sistema', { sk: 2 }),
    E('A', 'S-R4', 'lizdas', 'S1', 2.1, 0.3, 'A9', 'Prie sofos: telefonas (USB-C), toršeras', { sk: 2 }), E('A', 'S-R5', 'lizdas', 'S4', 1.62, 1.05, 'A9', 'Virš suolo: nešiojamas kompiuteris, šventinis stalas', { sk: 2 }), E('A', 'S-R6', 'lizdas', 'S1', 4.98, 0.3, 'A9', 'Lango kampe: augalų lempa, drėkintuvas', { sk: 2 }),
    /* 2 */
    E('B', 'S-R2', 'lizdas', 'S3', 2.47, 1.1, 'A9', 'Už televizoriaus', { sk: 3 }), E('B', 'S-N1', 'rysys', 'S3', 2.69, 1.1, 'A7', 'Internetas ir TV antena už televizoriaus', { sk: 2 }), E('B', 'S-R3', 'lizdas', 'S3', 2.15, 0.42, 'A9', 'Komodoje: priedėlis, garso sistema', { sk: 2 }),
    E('B', 'S-R4', 'lizdas', 'S1', 3.58, 0.3, 'A9', 'Tarp stalo ir sofos: telefonas (USB-C), toršeras', { sk: 2 }), E('B', 'S-R5', 'lizdas', 'S1', 5.32, 1.05, 'A9', 'Prie stalo: nešiojamas kompiuteris, augalų lempa', { sk: 2 }), E('B', 'S-R6', 'lizdas', 'S4', 1.9, 1.05, 'A9', 'Spintoje: belaidžio siurblio įkrovimas', { sk: 1 }),
    /* 3 */
    E('CD', 'S-R2', 'lizdas', 'S3', 1.95, 1.1, 'A9', 'Už televizoriaus', { sk: 3 }), E('CD', 'S-N1', 'rysys', 'S3', 2.17, 1.1, 'A7', 'Internetas ir TV antena už televizoriaus', { sk: 2 }), E('CD', 'S-R3', 'lizdas', 'S3', 1.6, 0.42, 'A9', 'Komodoje: priedėlis, garso sistema', { sk: 2 }),
    E('CD', 'S-R4', 'lizdas', 'S1', 1.88, 0.55, 'A9', 'Sofos gale: telefonas (USB-C), toršeras', { sk: 2 }), E('CD', 'S-R5', 'lizdas', 'S1', 3.54, 1.05, 'A9', 'Virš sofos atlošo prie stalo: nešiojamas kompiuteris, elektrinis padėklas', { sk: 3 }), E('CD', 'S-R6', 'lizdas', 'S4', 0.25, 1.05, 'A9', 'Spintoje: belaidžio siurblio įkrovimas', { sk: 1 }), E('CD', 'S-R9', 'lizdas', 'S1', 5.22, 0.3, 'A9', 'Lango kampe: augalų lempa, girlianda', { sk: 2 }),
    /* laisvi visuose variantuose */
    E('', 'S-R7', 'lizdas', 'S1', 1.16, 0.3, 'A9', 'Laisvas, prie koridoriaus durų', { sk: 2 }), E('', 'S-R8', 'lizdas', 'S3', 3.31, 0.3, 'A9', 'Laisvas, prie miegamojo durų', { sk: 1 }),
    Lu('A', 'S-L1', 6.95, 2.1, 'Penkių stiklo rutulių šviestuvas, 5 × 5 W, reguliuojamas, apačia 2,08 m'), Lu('B', 'S-L1', 6.95, 3.2, 'Penkių stiklo rutulių šviestuvas, 5 × 5 W, reguliuojamas, apačia 2,08 m'), Lu('CD', 'S-L1', 7.1, 4.0, 'Penkių stiklo rutulių šviestuvas, 5 × 5 W, reguliuojamas, apačia 2,08 m'),
    Lu('A', 'S-L2', 7.32, 4.86, 'Pakabinamas virš stalo, gaubto apačia 1,50 m'), Lu('B', 'S-L2', 6.1, 0.82, 'Pakabinamas virš stalo, gaubto apačia 1,50 m'), Lu('B', 'S-L3', 6.1, 1.52, 'Antras pakabinamas virš stalo, ta pati linija'), Lu('CD', 'S-L2', 6.45, 1.68, 'Pakabinamas virš stalo, gaubto apačia 1,50 m'), Lu('CD', 'S-L3', 6.45, 2.48, 'Antras pakabinamas virš stalo, ta pati linija'),
    E('A', 'S-L4', 'led', 'S3', 2.14, 2.03, 'A1', 'LED virš televizoriaus, 1,28 m', { il: 1.28 }), E('B', 'S-L4', 'led', 'S3', 2.56, 2.03, 'A1', 'LED virš televizoriaus, 1,28 m', { il: 1.28 }), E('CD', 'S-L4', 'led', 'S3', 2.04, 2.03, 'A1', 'LED virš televizoriaus, 1,28 m', { il: 1.28 }),
    E('A', 'S-L5', 'led', 'S3', 1.17, 2.46, 'A1', 'Vitrinos vidaus LED, išvadas viršuje', { il: 0.56 }), E('B', 'S-L5', 'led', 'S3', 1.38, 2.46, 'A1', 'Vitrinų vidaus LED, išvadas viršuje', { il: 0.98 }), E('CD', 'S-L5', 'led', 'S3', 1.12, 2.46, 'A1', 'Vitrinų vidaus LED, išvadas viršuje, antra vitrina jungiama ta pačia linija', { il: 0.46 }),
    E('A', 'S-L6', 'led', 'S4', 0.87, 2.03, 'A1', 'LED po spintelėmis virš suolo, 1,70 m', { il: 1.7 }), E('B', 'S-L6', 'led', 'S4', 1.02, 0.72, 'A1', 'Šuns arkos naktinė šviesa su judesio jutikliu', { il: 0.5 }), E('CD', 'S-L6', 'led', 'S4', 1.03, 2.03, 'A1', 'Bibliotekos nišos LED, išvadas viršuje', { il: 0.96 }),
    E('A', 'S-L7', 'sviestuvas', 'S1', 2.12, 1.55, 'A1', 'Skaitymo bra prie sofos'), E('B', 'S-L7', 'sviestuvas', 'S1', 3.58, 1.55, 'A1', 'Skaitymo bra prie sofos'), E('CD', 'S-L7', 'sviestuvas', 'S1', 2.24, 1.62, 'A1', 'Bra virš sofos, kairėje'), E('CD', 'S-L8', 'sviestuvas', 'S1', 4.76, 1.62, 'A1', 'Bra virš sofos, dešinėje'),
    { id: 'S-D1', k, tipas: 'jutiklis', x: 6.4, y: 4.2, gr: 'A6', pav: 'Dūmų detektorius' }
  );
  B.visi.takai.push(
    { id: 's1', k, pav: 'Koridorius → miegamasis 2', nuo: [4.9, 5.05], iki: [8.95, 3.8], min: 0.68, atidaryti: 'd-svetaine' },
    { id: 's2', k, pav: 'Koridorius → balkonas', nuo: [4.9, 5.05], iki: [7.65, 0.45], min: 0.62, atidaryti: 'd-svetaine' }
  );
  B.visi.praejimai.push(
    { k, v: 'A', pav: 'Sofa – TV siena', a: [6.23, 3.14], b: [7.96, 3.14], l: 0.5, min: 1.2 }, { k, v: 'A', pav: 'Šezlongas – TV siena', a: [6.86, 1.2], b: [7.96, 1.2], min: 0.9 }, { k, v: 'A', pav: 'Staliukas – taburetės', a: [7.0, 2.56], b: [7.0, 4.44], l: 0.62, min: 1.0 },
    { k, v: 'B', pav: 'Kėdės – TV siena', a: [6.78, 1.18], b: [7.96, 1.18], min: 0.9 }, { k, v: 'B', pav: 'Sofa – TV siena', a: [6.2, 2.55], b: [7.96, 2.55], min: 1.2 }, { k, v: 'B', pav: 'Staliukas – TV siena', a: [7.06, 3.18], b: [7.96, 3.18], min: 0.8 },
    { k, v: 'C', pav: 'Kėdės – TV siena', a: [7.18, 2.08], b: [8.04, 2.08], min: 0.8 }, { k, v: 'C', pav: 'Sofa – TV siena', a: [6.1, 3.05], b: [8.04, 3.05], l: 0.5, min: 1.2 }, { k, v: 'C', pav: 'Stalas – biblioteka', a: [6.62, 2.88], b: [6.62, 5.24], l: 0.62, min: 1.2 },
    { k, v: 'D', pav: 'Sėdinčių kėdės – TV siena', a: [7.34, 1.79], b: [8.04, 1.79], min: 0.65 }, { k, v: 'D', pav: 'Galinė kėdė – biblioteka', a: [6.45, 3.72], b: [6.45, 5.24], l: 0.62, min: 1.0 }
  );
  B.variantai[k] = { A: 'Kampinė sofa ir valgomojo kampas', B: 'Šeimos stalas prie lango', C: 'Didelis stalas prie sofos', D: 'Tas pats, stalas ištrauktas dešimčiai' }; B.var[k] = 'A';
  const eg = 'Dabartinė kampinė sofa, antra sofa, stalas ir dvi sekcijos kartu nebetelpa.', bal = 'Balkono durys atsidaro į kambarį. 70 cm priešais jas palikta tuščia.';
  B.sprendimaiV[k] = {
    A: { ideja: 'Trys aiškios vietos viename kambaryje: poilsis prie lango, valgomojo kampas gale, o tarp jų laisvas takas į miegamąjį ir balkoną.', p: [
      ['Kampinė sofa 260 × 158', 'Prie kairės sienos, šezlongas prie lango. Išsiskleidžia svečiams. Virš jos molio arka ir tavo paveikslai.'], ['TV siena 236 × 38', 'Apšviesta vitrina kolekcijai, 55″ televizorius ant ąžuolo juostelių, uždara spinta. Viskas iki lubų.'], ['Valgomojo kampas šešiems', 'Minkštas kampinis suolas, 120 × 72 cm stalas ir dvi taburetės, kurios palenda po stalu.'], ['Daug paslėptos vietos', 'Dėžės po suolu apie 300 l, sofos dėžė ir spintelės virš suolo.'], ['Žaliasis langas', 'Gili ąžuolo palangė visiems augalams, virš radiatoriaus grotelės.'], ['Vieta šuniui ir eglutei', 'Guolis už sofos. Gruodį toje pačioje vietoje telpa eglutė.']], ne: [
      eg, 'Kad kairė lango varčia atsidarytų iki galo, nuo palangės patrauk augalus.', bal] },
    B: { ideja: 'Stalas prie lango, tarp augalų ir dienos šviesos. Gale biblioteka per visą sieną su šuns namu arkoje.', p: [
      ['Stalas 150 × 80', 'Šešios vietos: suolas prie sienos ir trys kėdės. Ištraukiamas stalas tinka aštuoniems.'], ['Sofa 210 cm', 'Priešais televizorių, su miegojimo funkcija.'], ['Biblioteka 206 × 40', 'Knygos viduryje, šonuose dvi uždaros spintos. Vienoje telpa džiovykla ir siurblys.'], ['Šuns arka', 'Guolis bibliotekos apačioje su naktine šviesa.'], ['Vitrina prie stalo', '104 cm šventiniams indams ir kolekcijai.']], ne: [
      eg, 'Sofos centras 65 cm į šoną nuo televizoriaus, todėl laikiklis turi būti pasukamas.', 'Ištraukiant stalą iki 200 cm, sofą teks pastumti apie 35 cm durų link.', 'Šezlongas čia netelpa.', bal] },
    C: { ideja: 'Ilga sofa yra ir poilsio vieta, ir suolas prie stalo. Kasdien prie stalo telpa šeši, su galinėmis kėdėmis aštuoni, o ištraukus stalą dešimt.', p: [
      ['Sofa 300 cm vietoj kėdžių', 'Viena stalo pusė sėdi ant sofos, todėl toje pusėje nereikia nei kėdžių, nei tako už jų.'], ['Stalas 160 → 240 cm', 'Kasdien 160 × 90 cm. Svečiams ištraukiamas vietoje, baldų stumdyti nereikia. Paspausk 3+, kad pamatytum.'], ['Kėdės svečiams spintoje', 'Trys kėdės stovi visada, dar kelios sulankstomos laikomos spintoje šalia.'], ['Siaura TV siena', '30 cm gylio, su dviem vitrinomis indams ir 55″ televizoriumi priešais sofą.'], ['Biblioteka 206 × 38', 'Knygos arkoje, šonuose dvi uždaros spintos, keturi stalčiai.'], ['Ąžuolo siena už sofos', 'Lengvai valoma, ant lentynėlės telpa tavo paveikslai.']], ne: [
      'Sofa turi būti 46 cm aukščio ir kieta. Žemą, minkštą poilsio sofą prie stalo naudoti nepatogu.', 'Priešais sofą stovi valgomasis stalas, tad kojų ištiesti kaip ant šezlongo nepavyks. Atskiro kavos staliuko nėra.', 'Sofa neišsiskleidžia. Vienas svečias gali miegoti ant jos kaip yra.', eg, bal] },
    D: { ideja: 'Taip kambarys atrodo per šventes: stalas ištrauktas iki 240 cm, prie jo sėdi dešimt žmonių. Baldai tie patys kaip 3 variante.', p: [
      ['Keturi ant sofos', 'Po 60 cm kiekvienam.'], ['Keturi priešais', 'Už atitrauktų kėdžių iki TV sienos lieka 70 cm, žmogus praeina.'], ['Du galuose', 'Vienas prie lango, kitas kambario pusėje.'], ['Indai po ranka', 'Vitrinos stovi už kėdžių, papildomos kėdės spintoje.']], ne: [
      'Sėdintys sofos viduryje išeina tik kitiems pasislinkus.', 'Kol prie stalo sėdi dešimt, į balkoną praeiti galima, bet ankštoka.', 'Vienuoliktam vietos nelieka: stalas ilgesnis nei 240 cm užstotų langą ir taką.', bal] }
  };
  B.rekomenduoju[k] = ['C', 'kasdien prie stalo telpa šeši, o svečiams dešimt. Jei svarbiau patogiai ištiesti kojas, rinkis 1 variantą su šezlongu'];
  B.zvilgsniaiV = Object.assign(B.zvilgsniaiV || {}, { [k]: {
    A: [{ pav: 'Nuo durų', p: [6.0, 4.6], z: [7.0, 0.4, 1.0] }, { pav: 'Nuo lango', p: [7.45, 0.5], z: [6.75, 5.3, 0.95] }, { pav: 'Nuo sofos', p: [6.05, 3.15], h: 1.35, z: [8.2, 1.7, 1.15] }, { pav: 'Stalas', p: [6.3, 3.55], z: [7.55, 5.3, 0.95] }],
    B: [{ pav: 'Nuo durų', p: [6.0, 4.6], z: [7.0, 0.4, 1.0] }, { pav: 'Nuo lango', p: [7.35, 0.5], z: [6.7, 5.3, 0.95] }, { pav: 'Stalas', p: [7.4, 2.45], z: [5.7, 0.7, 0.95] }, { pav: 'Biblioteka', p: [6.75, 2.6], z: [7.3, 5.6, 1.05] }],
    C: [{ pav: 'Nuo durų', p: [6.35, 4.95], z: [6.75, 0.6, 0.95] }, { pav: 'Nuo lango', p: [7.5, 0.4], z: [6.55, 5.3, 1.0] }, { pav: 'Stalas', p: [7.72, 3.55], z: [5.75, 1.45, 0.9] }, { pav: 'Nuo sofos', p: [5.75, 3.2], h: 1.3, z: [8.2, 1.75, 1.05] }],
    D: [{ pav: 'Nuo durų', p: [6.35, 4.95], z: [6.75, 0.6, 0.95] }, { pav: 'Nuo lango', p: [7.5, 0.4], z: [6.55, 5.3, 1.0] }, { pav: 'Stalas', p: [7.72, 3.55], z: [5.75, 1.45, 0.9] }, { pav: 'Nuo sofos', p: [5.75, 3.2], h: 1.3, z: [8.2, 1.75, 1.05] }]
  } });
  B.parinkti({});
})(typeof globalThis !== 'undefined' ? globalThis : window);
