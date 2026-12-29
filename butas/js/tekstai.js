/* TEKSTAI IR PRAĖJIMAI. */
(function (g) {
  const B = (g.BUTAS = g.BUTAS || {});
  /* Praėjimai: a ir b – plano taškai ties kliūtimis; atstumas skaičiuojamas iš jų ir tikrinamas teste */
  B.praejimai = [
    { k: 'virtuve', pav: 'Stalviršis – stalas', a: [0.6, 0.86], b: [1.42, 0.86] }, { k: 'virtuve', pav: 'Stalas – šaldytuvas', a: [1.46, 0.92], b: [1.46, 1.65] }, { k: 'virtuve', pav: 'Šuns baras – šaldytuvas', a: [2.22, 1.6], b: [1.5, 1.65] }, { k: 'virtuve', pav: 'Virtuvės durų anga', a: [2.42, 2.505], b: [1.68, 2.505] },
    { k: 'koridorius', pav: 'Prie siauros spintos', a: [4.05, 4.82], b: [4.05, 5.62] }, { k: 'koridorius', pav: 'Prie batų spintos', a: [4.72, 4.62], b: [4.72, 5.62] }, { k: 'koridorius', pav: 'Prie lauko durų', a: [2.75, 4.42], b: [2.75, 5.62] }, { k: 'koridorius', pav: 'Po antresole', a: [1.59, 3.5], b: [2.47, 3.5] },
    { k: 'uosviene', pav: 'Lova – TV sekcija', a: [3.92, 1.7], b: [4.74, 1.7] }, { k: 'uosviene', pav: 'Lova – spinta', a: [3.86, 3.01], b: [3.86, 3.71] }, { k: 'uosviene', pav: 'Kambario durų anga', a: [2.69, 4.375], b: [3.51, 4.375] },
    { k: 'vonia', pav: 'Unitazas – siena', a: [0.68, 3.87], b: [1.52, 3.87] }, { k: 'vonia', pav: 'Priešais praustuvą', a: [1.22, 3.0], b: [1.22, 4.28] }
  ];
  B.sprendimai = {
    virtuve: { ideja: 'Šaldytuvas nebestovi priešais kriauklę: ji pasukta įstrižai, o kambario vidurys lieka laisvas.', p: [
      ['Kampinė kriauklė', 'Dabar tarp kriauklės ir šaldytuvo lieka apie 40 cm. Įstrižas 42 cm frontas atsuktas į laisvą plotą, vanduo lieka tame pačiame kampe.'],
      ['Dujos nejuda', 'Viryklė pasislenka apie 10 cm lango link lanksčios žarnos ribose. Vamzdis ir čiaupas lieka atviri ir pasiekiami.'],
      ['Ventiliacija atvira', 'Virš įmontuoto šaldytuvo plyšinis ąžuolo frontas. Anga už jo neuždengta.'],
      ['Vieta valgyti', 'Suolas 102 cm su dėže, stalas 80 × 60 cm ir taburetė, kuri palenda po stalu. Kasdien telpa trys.'],
      ['Šuns baras', 'Du dubenys 30 cm aukštyje, teraco arka plaunama šluoste, apačioje pašaro stalčius, vakare švyti naktinė šviesa.'],
      ['Magnetukai', 'Nuo šaldytuvo persikelia į apšviestą plieninį paveikslą virš suolo.']], ne: [
      'Indaplovė netelpa neprarandant stalčių. Palikau lizdą 45 cm modeliui stalčių vietoje, jei persigalvosi.', 'Šaldytuvas turi būti įmontuojamas, 54 cm pločio. Dabartinis laisvai stovintis į koloną netilps.', 'Tarp kriauklės ir viryklės lieka 23 cm. Pjaustymui skirtas stalviršis prie lango, 70 cm.'] },
    koridorius: { ideja: 'Siauresnės spintos iki lubų ir viena šviesos linija: talpos daugiau, o praėjimas 80 cm.', p: [
      ['Esama niša', 'Naujos ąžuolo juostelių durys iki lubų. Du skersiniai paltams, batai apačioje, lagaminai viršuje.'],
      ['Spinta 40 cm', 'Su apšviesta raktų niša ir lizdu telefonui, viduje vieta siurbliui ir lyginimo lentai.'],
      ['Batų spinta 20 cm', 'Keturi atlenkiami skyriai, apie 12 porų. Suapvalintas galas prie svetainės durų.'],
      ['Ąžuolo vartai', 'Antresolė lieka savo vietoje, bet tampa portalu su šviesos linija. Durelės iš abiejų pusių, kaip dabar.'],
      ['Arkinis veidrodis', '70 × 190 cm su šviesos kontūru, padvigubina siaurą erdvę.'],
      ['Įėjimas', 'Teraco grindys prie durų, atlenkiama sėdynė, kabliukai striukei ir pavadėliui.']], ne: [
      'Tarp atidarytų virtuvės durų ir sienos lieka 70 cm, nes durų anga tik 74 cm. Baldų ten nėra.', 'Pakabos nišoje telpa iki 42 cm: niša tik 50 cm gylio.'] },
    uosviene: { ideja: 'Penki atskiri baldai virsta dviem: slankiojančia spinta ir TV siena iki lubų. Lieka vietos fotelio kampui prie lango.', p: [
      ['Lova 120 × 200', 'Su pakeliama dėže patalynei. Galvūgalis atsuktas į langą ir televizorių, prie sienos lentynėlė akiniams.'],
      ['Spinta 154 cm', 'Slankiojančios durys nereikalauja vietos. Viena varčia bronzinio veidrodžio, kad kambarys atrodytų platesnis.'],
      ['TV siena 256 cm', 'Vos 38 cm gylio: lentynos, komoda, 43″ televizorius ir spinta patalynei iki lubų.'],
      ['Skaitymo kampas', 'Kompaktiškas fotelis ir Ø 42 cm staliukas dienos šviesoje.'],
      ['Saugu naktį', 'Šviesa po lova įsijungia nuo judesio, jungiklis pasiekiamas nuo pagalvės, kilimas plokščias.']], ne: [
      'Fotelis gali būti iki 64 × 78 cm. Didesnis su kojų pakoja netelpa.', 'Dvigulė 140 cm lova sumažintų taką iki 62 cm, todėl palikau 120 cm.'] },
    vonia: { ideja: 'Vietoj vonios dušas be aukšto slenksčio. Atsiranda praustuvas, kurio dabar nėra, o skalbyklė lieka.', p: [
      ['Dušas 88 × 90', 'Įstrižas įėjimas, atlenkiama sėdynė ir turėklas uošvienei, rankinis dušas šuniui. Maišytuvas prie tos pačios sienos.'],
      ['Praustuvas virš skalbyklės', 'Plokščias 62 × 50 cm praustuvas ir siaura skalbyklė po juo.'],
      ['Stovai pasiekiami', 'Vamzdžiai ir skaitikliai kampe už durelių per visą aukštį.'],
      ['Talpa iki lubų', 'Rankšluosčių spinta virš unitazo, veidrodinė spintelė ir dar viena virš jos.'],
      ['Molio plytelės', 'Tik dušo kampe. Kitur grietinėlės spalvos glazūra iki 1,20 m.']], ne: [
      '150 × 70 cm vonia kartu su praustuvu ir laisvu taku netelpa. Jei vonia būtina, teks atsisakyti praustuvo.', 'Praustuvo kraštas bus 94 cm aukštyje, aukščiau įprastų 85–88 cm. Pasimatuok prieš pirkdamas.', 'Durys lieka 64 cm, su vežimėliu neįvažiuosi.'] }
  };
  /* Ką būtina išmatuoti ar suderinti prieš perkant */
  B.priesPerkant = ['Langų, radiatorių, dujų vamzdžio, ventiliacijos ir stovų vietos nustatytos iš plano ir nuotraukų. Paklaida ±5 cm ar daugiau, todėl prieš užsakydamas baldus išmatuok vietoje.', 'Lauko ir svetainės durų atsidarymo kryptis spėjama. Lauko durims skaičiavau blogesnį atvejį: į vidų.', 'Viryklės perjungimą atlieka tik dujų specialistas. Lizdai nuo dujų vamzdžio atitraukti bent 50 cm, bet galiojantį reikalavimą turi patvirtinti elektrikas.', 'Gartraukis neturi užimti natūralios ventiliacijos kanalo be leidimo. Saugus variantas: recirkuliacija su anglies filtru, anga lieka laisva.', 'Skydelio, grupių ir kabelių sprendimus tvirtina atestuotas elektrikas. Čia nurodytos taškų vietos, ne projektas.'];
})(typeof globalThis !== 'undefined' ? globalThis : window);
