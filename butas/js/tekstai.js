/* TEKSTAI IR PRAĖJIMAI pagal variantus. */
(function (g) {
  const B = (g.BUTAS = g.BUTAS || {});
  /* Praėjimai: a ir b – plano taškai ties kliūtimis; atstumas skaičiuojamas iš jų ir tikrinamas teste. min – mažiausias priimtinas */
  B.visi.praejimai = [
    { k: 'virtuve', v: 'A', pav: 'Palangės stalviršis – šaldytuvas', a: [1.34, 0.5], b: [1.34, 1.65], min: 0.9 }, { k: 'virtuve', v: 'A', pav: 'Viryklė – dešinė siena', a: [0.6, 0.78], b: [2.47, 0.78], l: 0.62, min: 0.9 },
    { k: 'virtuve', v: 'B', pav: 'Stalviršis – stalas', a: [0.6, 0.86], b: [1.42, 0.86], min: 0.8 }, { k: 'virtuve', v: 'B', pav: 'Stalas – šaldytuvas', a: [1.46, 0.92], b: [1.46, 1.65], min: 0.7 },
    { k: 'virtuve', v: 'C', pav: 'Taburetės – šaldytuvas', a: [1.15, 0.6], b: [1.15, 1.65], min: 0.9 }, { k: 'virtuve', v: 'C', pav: 'Viryklė – baras', a: [0.6, 1.06], b: [2.07, 1.06], l: 0.76, min: 0.9 },
    { k: 'virtuve', pav: 'Šuns baras – šaldytuvas', a: [2.22, 1.6], b: [1.5, 1.65], min: 0.7 }, { k: 'virtuve', pav: 'Virtuvės durų anga', a: [2.42, 2.505], b: [1.68, 2.505] },
    { k: 'koridorius', v: 'A', pav: 'Prie siauros spintos', a: [4.05, 4.82], b: [4.05, 5.62], min: 0.8 }, { k: 'koridorius', v: 'B', pav: 'Prie žemos batų spintos', a: [3.6, 4.62], b: [3.6, 5.62], min: 0.9 }, { k: 'koridorius', pav: 'Prie batų spintos', a: [4.72, 4.62], b: [4.72, 5.62], min: 0.9 }, { k: 'koridorius', pav: 'Prie lauko durų', a: [2.58, 4.42], b: [2.58, 5.62] }, { k: 'koridorius', pav: 'Po antresole', a: [1.59, 3.5], b: [2.47, 3.5] },
    { k: 'uosviene', v: 'A', pav: 'Spinta – lova', a: [3.26, 2.9], b: [4.15, 2.9], min: 0.8 }, { k: 'uosviene', v: 'A', pav: 'TV siena – fotelis', a: [3.02, 0.8], b: [4.28, 0.8], min: 0.8 },
    { k: 'uosviene', v: 'B', pav: 'TV siena – lova', a: [3.02, 1.6], b: [4.15, 1.6], min: 0.8 }, { k: 'uosviene', v: 'B', pav: 'Komoda – spinta', a: [4.8, 3.06], b: [4.8, 3.71], min: 0.6 },
    { k: 'uosviene', v: 'C', pav: 'Lova – TV siena', a: [3.63, 1.7], b: [4.74, 1.7], min: 0.8 }, { k: 'uosviene', v: 'C', pav: 'Lova – spinta', a: [3.6, 3.01], b: [3.6, 3.71], min: 0.7 }, { k: 'uosviene', pav: 'Miegamojo durų anga', a: [2.69, 4.375], b: [3.51, 4.375] },
    { k: 'vonia', pav: 'Unitazas – durys', a: [0.68, 3.87], b: [1.52, 3.87], min: 0.7 }, { k: 'vonia', v: 'A', pav: 'Priešais praustuvą', a: [0.95, 3.0], b: [0.95, 4.28], min: 0.7 }, { k: 'vonia', v: 'B', pav: 'Unitazas – praustuvas', a: [0.68, 3.7], b: [1.24, 3.66], min: 0.55 }, { k: 'vonia', v: 'B', pav: 'Priešais vonią', a: [0.9, 3.2], b: [0.9, 4.28], l: 0.86, min: 0.7 }
  ];
  const V = {
    kriaukle: ['Kampinė kriauklė', 'Dabar tarp kriauklės ir šaldytuvo lieka apie 40 cm. Įstrižas 42 cm frontas atsuktas į laisvą plotą, vanduo lieka tame pačiame kampe.'],
    dujos: ['Dujos nejuda', 'Viryklė pasislenka apie 10 cm lango link lanksčios žarnos ribose. Vamzdis ir čiaupas lieka atviri ir pasiekiami.'],
    vent: ['Ventiliacija atvira', 'Virš įmontuoto šaldytuvo plyšinis ąžuolo frontas. Anga už jo neuždengta.'],
    suo: ['Šuns baras', 'Du dubenys 30 cm aukštyje, teraco arka plaunama šluoste, apačioje pašaro stalčius, vakare švyti naktinė šviesa.'],
    sald: 'Šaldytuvas turi būti įmontuojamas, 54 cm pločio. Dabartinis laisvai stovintis į koloną netilps.', gret: 'Tarp kriauklės ir viryklės lieka 23 cm. Pjaustymui skirtas stalviršis prie lango.',
    pal: 'Palangės aukštis spėjamas, 90 cm. Jei bus kitoks, stalviršis pakils arba nusileis. Išmatuok nuo švarių grindų ir palik bent 3 cm iki varčios.', rad: 'Virš radiatoriaus būtinos grotelės ir tarpas už stalviršio, kitaip langas rasos.'
  };
  B.sprendimaiV = {
    virtuve: {
      A: { ideja: 'Vienas stalviršis nuo viryklės per visą palangę iki dešinės sienos. Darbo vietos dvigubai daugiau, atsiranda indaplovė, o vidurys lieka tuščias.', p: [
        ['Stalviršis su palange', '187 × 50 cm plokštė pereina į lango nišą. Dieną čia pusryčiai dviem prie lango, vakare antras darbo paviršius.'], ['Indaplovė 45 cm', 'Telpa vietoj senų stalčių, nes trys platūs stalčiai persikelia į palangės galą.'], V.kriaukle, V.dujos, V.vent, V.suo], ne: [
        'Valgo du, trečiam vietos nėra. Jei kasdien valgote trise, rinkis 2 arba 3 variantą.', 'Taburetės aukštos, 65 cm. Vyresniam žmogui patogesnis žemas suolas iš 2 varianto.', 'Kol indaplovė atidaryta, kairę taburetę reikia patraukti.', V.pal, V.rad, V.sald] },
      B: { ideja: 'Tikras stalas su minkštu suolu. Patogiausia sėdėti vyresniam žmogui, telpa trys.', p: [
        ['Vieta valgyti', 'Suolas 102 cm su dėže, stalas 80 × 60 cm ir taburetė, kuri palenda po stalu. Sėdynė įprasto 46 cm aukščio.'], ['Trys platūs stalčiai', 'Stovi prie lango, po pagrindiniu darbo paviršiumi.'], V.kriaukle, V.dujos, V.vent, V.suo], ne: [
        'Indaplovė netelpa neprarandant stalčių. Lizdas jai paliktas, jei persigalvosi.', 'Darbo paviršius tik 70 cm.', V.sald, V.gret] },
      C: { ideja: 'Palangės stalviršis pasuka už kampo palei dešinę sieną. Trys vietos valgyti ir tuščias vidurys.', p: [
        ['Baras kampu', '187 × 45 cm palei langą ir 67 × 40 cm palei sieną. Sėdintys mato vienas kitą ir kiemą.'], ['Stalčiai lieka', 'Trys platūs stalčiai kairėje, po darbo paviršiumi.'], V.kriaukle, V.dujos, V.vent, V.suo], ne: [
        'Kad visiškai ištrauktum stalčius, artimiausią taburetę reikia patraukti.', 'Taburetės aukštos, 65 cm, vyresniam žmogui mažiau patogu.', 'Indaplovė netelpa neprarandant stalčių.', V.pal, V.rad, V.sald] } },
    koridorius: {
      A: { ideja: 'Siauresnės spintos iki lubų ir viena šviesos linija: talpos daugiau, o praėjimas 80 cm.', p: [
        ['Esama niša', 'Naujos ąžuolo juostelių durys iki lubų. Du skersiniai paltams, batai apačioje, lagaminai viršuje.'], ['Spinta 40 cm', 'Su apšviesta raktų niša ir lizdu telefonui, viduje vieta siurbliui ir lyginimo lentai.'], ['Batų spinta 20 cm', 'Keturi atlenkiami skyriai, apie 12 porų. Suapvalintas galas prie salono durų.'], ['Ąžuolo vartai', 'Antresolė lieka savo vietoje, bet tampa portalu su šviesos linija. Durelės iš abiejų pusių, kaip dabar.'], ['Arkinis veidrodis', '70 × 190 cm su šviesos kontūru, padvigubina siaurą erdvę.'], ['Įėjimas', 'Teraco grindys prie durų, atlenkiama sėdynė, kabliukai striukei ir pavadėliui.']], ne: [
        'Tarp atidarytų virtuvės durų ir sienos lieka 70 cm, nes durų anga tik 74 cm. Baldų ten nėra.', 'Pakabos nišoje telpa iki 42 cm: niša tik 50 cm gylio.'] },
      B: { ideja: 'Vietoj gilios spintos žema batų spinta ir ąžuolo juostelių siena. Visas koridorius 100 cm pločio.', p: [
        ['Takas 100 cm', 'Dviem prasilenkti ar pernešti baldą lengviau, koridorius atrodo šviesesnis.'], ['Batų spinta 102 × 20', 'Keturi atlenkiami skyriai, ant viršaus raktai, telefonas ir lizdas. Kartu su aukšta spinta apie 26 poros.'], ['Kabliukai svečiams', 'Keturi žalvario kabliukai ant ąžuolo juostelių, virš jų spintelės kepurėms ir šviesos linija.'], ['Esama niša ir vartai', 'Niša paltams ir antresolė lieka kaip 1 variante.'], ['Arkinis veidrodis', '70 × 190 cm su šviesos kontūru.']], ne: [
        'Siurbliui ir lyginimo lentai vietos koridoriuje nelieka, jie keltųsi į nišą.', 'Talpos mažiau maždaug trečdaliu metro spintos iki lubų.'] } },
    uosviene: {
      A: { ideja: 'Lova pasitraukia į ramų kampą toliau nuo lango, o prie lango atsiranda mažas svetainės kampas.', p: [
        ['Viengulė 90 × 200', 'Kampe prie durų sienos, su pakeliama dėže. Žema ąžuolo pertvarėlė atskiria miegą nuo svetainės.'], ['Naktinis staliukas', 'Prie pat pagalvės. Jungiklis ir lizdas pasiekiami gulint.'], ['Spinta už durų', '154 cm slankiojanti spinta. Įėjus matai langą, ne spintą.'], ['TV siena 180 cm', 'Komoda, viršutinės spintelės ir knygų lentynos. Ekranas ant laikiklio pasisuka ir į fotelį, ir į lovą.'], ['Fotelis ir staliukas', 'Priešais televizorių, langas iš šono, todėl ekrane nėra atspindžio.'], ['Saugu naktį', 'Šviesa po lova įsijungia nuo judesio, takas iki durų laisvas.']], ne: [
        'Nuo pagalvės iki televizoriaus apie 3,6 m. Jei žiūrės daugiausia gulėdama, geriau 2 arba 3 variantas.', 'Fotelis iki 64 × 78 cm. Didesnis su kojų pakoja netelpa.'] },
      B: { ideja: 'Lova palei dešinę sieną. Dieną ji virsta sofa priešais televizorių, takas per kambarį 113 cm.', p: [
        ['Viengulė kaip sofa', 'Pagalvės prie sienos, televizorius tiesiai priešais, apie 1,9 m.'], ['Naktinė komoda', '50 × 40 cm su trimis stalčiais prie galvūgalio.'], ['Spinta 154 cm', 'Slankiojanti, dešinėje nuo durų. Viena varčia bronzinio veidrodžio.'], ['TV siena 206 cm', 'Spinta patalynei, pakabinama komoda ir spintelės iki lubų.'], ['Skaitymo fotelis', 'Prie lango su Ø 42 cm staliuku.']], ne: [
        'Lovos kojūgalis 20 cm nuo radiatoriaus, prie lango bus šilčiau ir šviesiau rytais.', 'Tarp komodos ir spintos 65 cm.', 'Atvirų knygų lentynų nelieka.'] },
      C: { ideja: 'Artimiausia dabartinei tvarkai: lova prie kairės sienos, visa dešinė siena skirta daiktams. Daugiausia talpos.', p: [
        ['Viengulė 90 × 200', 'Galvūgalis atsuktas į langą ir televizorių, prie sienos lentynėlė akiniams.'], ['TV siena 256 cm', 'Vos 38 cm gylio: lentynos, komoda, 43″ televizorius ir spinta patalynei.'], ['Spinta 154 cm', 'Slankiojančios durys nereikalauja vietos.'], ['Skaitymo kampas', 'Fotelis ir staliukas dienos šviesoje.']], ne: [
        'Lova matoma iškart įėjus.', 'Fotelis iki 64 × 78 cm. Didesnis netelpa.'] } },
    vonia: {
      A: { ideja: 'Vietoj vonios dušas be aukšto slenksčio. Atsiranda praustuvas, kurio dabar nėra, o skalbyklė lieka.', p: [
        ['Dušas 88 × 90', 'Įstrižas įėjimas, atlenkiama sėdynė ir turėklas, rankinis dušas šuniui. Maišytuvas prie tos pačios sienos.'], ['Praustuvas virš skalbyklės', 'Plokščias 62 × 50 cm praustuvas ir siaura skalbyklė po juo.'], ['Stovai pasiekiami', 'Vamzdžiai ir skaitikliai kampe už durelių per visą aukštį.'], ['Talpa iki lubų', 'Rankšluosčių spinta virš unitazo, veidrodinė spintelė ir dar viena virš jos.'], ['Molio plytelės', 'Tik dušo kampe. Kitur grietinėlės spalvos glazūra iki 1,20 m.']], ne: [
        'Praustuvo kraštas bus 94 cm aukštyje, aukščiau įprastų 85–88 cm. Pasimatuok prieš perkant.', 'Durys lieka 64 cm, su vežimėliu neįvažiuosi.'] },
      B: { ideja: 'Vonia 150 × 70 lieka savo vietoje, prie jos stiklo sienelė ir mažas praustuvas.', p: [
        ['Vonia su stiklu', 'Galima ir gulėti, ir praustis po dušu. Maišytuvas ir sifonas toje pačioje vietoje.'], ['Mažas praustuvas', '45 × 28 cm su veidrodine spintele, prie durų sienos.'], ['Stovai pasiekiami', 'Vamzdžiai ir skaitikliai už durelių per visą aukštį.'], ['Talpa iki lubų', 'Rankšluosčių spinta virš unitazo.']], ne: [
        'Skalbyklei vonioje vietos nelieka. Ji tilptų virtuvėje 1 variante vietoj indaplovės.', 'Reikia perlipti 58 cm bortą, vyresniam žmogui tai rizika.', 'Priešais vonią ir praustuvą lieka tik 56 × 49 cm grindų.'] } }
  };
  B.sprendimai = (k) => B.sprendimaiV[k][B.var[k]];
  /* Kurį rinktis ir kodėl */
  B.rekomenduoju = { virtuve: ['A', 'daugiausia darbo vietos ir indaplovė'], koridorius: ['A', 'telpa siurblys ir paltai, o 80 cm tako pakanka'], uosviene: ['A', 'miegas atskirtas nuo televizoriaus ir fotelio'], vonia: ['A', 'saugiau vyresniam žmogui ir lieka skalbyklė'] };
  /* Ką būtina išmatuoti ar suderinti prieš perkant */
  B.priesPerkant = ['Langų, radiatorių, dujų vamzdžio, ventiliacijos ir stovų vietos nustatytos iš plano ir nuotraukų. Paklaida ±5 cm ar daugiau, todėl prieš užsakant baldus išmatuok vietoje.', 'Lauko durų atsidarymo kryptis spėjama. Lauko durims skaičiavau blogesnį atvejį: į vidų.', 'Orkaitė elektrinė, todėl turi atskirą liniją A11. Jos galią patikrink gamintojo lape: virš 3,5 kW reikės storesnio kabelio. Kartu su indaplove, virduliu ir skalbykle gali susidaryti 9–10 kW, tad pasitikrink buto leistiną galią elektros sutartyje.', 'Viryklės perjungimą atlieka tik dujų specialistas. Lizdai nuo dujų vamzdžio atitraukti bent 50 cm, bet galiojantį reikalavimą turi patvirtinti elektrikas.', 'Gartraukis neturi užimti natūralios ventiliacijos kanalo be leidimo. Saugus variantas: recirkuliacija su anglies filtru, anga lieka laisva.', 'Elektros taškai skiriasi pagal variantą. Pirma pasirink variantus, tik tada duok lentelę elektrikui.', 'Skydelio, grupių ir kabelių sprendimus tvirtina atestuotas elektrikas. Čia nurodytos taškų vietos, ne projektas.'];
  B.parinkti({});
})(typeof globalThis !== 'undefined' ? globalThis : window);
