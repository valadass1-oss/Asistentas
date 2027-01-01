/* BUTO DUOMENYS. Vienintelė vieta, kur keičiami matmenys, baldai ir elektros taškai.
   Matai metrais. Plano ašys: x – į dešinę, y – nuo langų gilyn į butą, h – aukštis nuo grindų.
   Vieta ant sienos: s – atstumas nuo KAIRIOJO sienos kampo (žiūrint į sieną iš kambario),
   d – atstumas nuo sienos į kambarį. Tas pats įrašas valdo 3D vaizdą, išklotines ir patikrą. */
(function (g) {
  const B = (g.BUTAS = g.BUTAS || {});

  /* Lubų aukštis: pakeisk šį skaičių arba stumk šliaužiklį makete. Baldai iki lubų prisitaiko patys. */
  B.LUBOS = 2.5;

  /* KAMBARIAI. Salono ir miegamojo 2 sienos, baldai ir elektra surašyti kambariai-salonas.js ir kambariai-miegamasis2.js. */
  B.kambariai = {
    koridorius: { pav: 'Koridorius', nr: '59-1', plotas: 6.36, paruosta: true,
      grindys: [[1.59, 2.58], [2.47, 2.58], [2.47, 4.42], [5.12, 4.42], [5.12, 5.62], [1.59, 5.62]],
      centras: [3.3, 4.7], matai: '3,53 × 1,20 ir 0,88 × 1,84' },
    virtuve: { pav: 'Virtuvė', nr: '59-3', plotas: 5.72, paruosta: true,
      grindys: [[0, 0], [2.47, 0], [2.47, 2.43], [1.59, 2.43], [1.59, 2.25], [0, 2.25]],
      centras: [1.24, 1.2], matai: '2,47 × 2,25' },
    uosviene: { pav: 'Miegamasis 1', nr: '59-4', plotas: 10.74, paruosta: true,
      grindys: [[2.64, 0], [5.12, 0], [5.12, 4.33], [2.64, 4.33]],
      centras: [3.88, 2.16], matai: '2,48 × 4,33' },
    vonia: { pav: 'Vonios kambarys', nr: '59-2', plotas: 2.86, paruosta: true,
      grindys: [[0, 2.5], [1.52, 2.5], [1.52, 4.38], [0, 4.38]], centras: [0.95, 3.5], matai: '1,52 × 1,88' },
    svetaine: { pav: 'Salonas', nr: '59-5', plotas: 17.31, paruosta: true,
      grindys: [[5.26, 0], [8.34, 0], [8.34, 5.62], [5.26, 5.62]], centras: [6.8, 2.81], matai: '3,08 × 5,62' },
    miegamasis: { pav: 'Miegamasis 2', nr: '59-6', plotas: 13.83, paruosta: true,
      grindys: [[8.49, 0], [10.95, 0], [10.95, 5.62], [8.49, 5.62]], centras: [9.72, 2.81], matai: '2,46 × 5,62' }
  };

  /* SIENOS: p – kairys kampas, q – dešinys kampas (žiūrint iš kambario). */
  B.sienos = {
    V1: { k: 'virtuve', pav: 'Viryklės siena', p: [0, 2.25], q: [0, 0] },
    V2: { k: 'virtuve', pav: 'Lango siena', p: [0, 0], q: [2.47, 0] },
    V3: { k: 'virtuve', pav: 'Dešinė siena', p: [2.47, 0], q: [2.47, 2.43] },
    V4: { k: 'virtuve', pav: 'Durų siena', p: [2.47, 2.43], q: [1.59, 2.43] },
    V6: { k: 'virtuve', pav: 'Sienos briauna', p: [1.59, 2.43], q: [1.59, 2.25], slepti: true },
    V5: { k: 'virtuve', pav: 'Šaldytuvo siena', p: [1.59, 2.25], q: [0, 2.25] },
    U1: { k: 'uosviene', pav: 'Kairė siena', p: [2.64, 4.33], q: [2.64, 0] },
    U2: { k: 'uosviene', pav: 'Lango siena', p: [2.64, 0], q: [5.12, 0] },
    U3: { k: 'uosviene', pav: 'Dešinė siena', p: [5.12, 0], q: [5.12, 4.33] },
    U4: { k: 'uosviene', pav: 'Spintos ir durų siena', p: [5.12, 4.33], q: [2.64, 4.33] },
    N1: { k: 'vonia', pav: 'Unitazo siena', p: [0, 4.38], q: [0, 2.5] },
    N2: { k: 'vonia', pav: 'Vonios galo siena', p: [0, 2.5], q: [1.52, 2.5] },
    N3: { k: 'vonia', pav: 'Durų siena', p: [1.52, 2.5], q: [1.52, 4.38] },
    N4: { k: 'vonia', pav: 'Gyvatuko siena', p: [1.52, 4.38], q: [0, 4.38] },
    K1: { k: 'koridorius', pav: 'Veidrodžio ir lauko durų siena', p: [5.12, 5.62], q: [1.59, 5.62] },
    K2: { k: 'koridorius', pav: 'Nišos ir vonios durų siena', p: [1.59, 5.62], q: [1.59, 2.58] },
    K3: { k: 'koridorius', pav: 'Virtuvės durų siena', p: [1.59, 2.58], q: [2.47, 2.58] },
    K4: { k: 'koridorius', pav: 'Nuotraukų siena', p: [2.47, 2.58], q: [2.47, 4.42] },
    K5: { k: 'koridorius', pav: 'Spintų siena', p: [2.47, 4.42], q: [5.12, 4.42] },
    K6: { k: 'koridorius', pav: 'Salono durų siena', p: [5.12, 4.42], q: [5.12, 5.62] }
  };

  /* ANGOS. s0–s1 išilgai sienos, h0–h1 aukštis. Išmatuota iš plano ir nuotraukų, ±5 cm. */
  B.angos = [
    { id: 'v-langas', siena: 'V2', tipas: 'langas', s0: 0.5, s1: 2.0, h0: 0.9, h1: 2.15 },
    { id: 'u-langas', siena: 'U2', tipas: 'langas', s0: 0.53, s1: 2.03, h0: 0.9, h1: 2.15 },
    { id: 'd-virtuve', pav: 'Virtuvės durys', siena: 'V4', pora: 'K3', storis: 0.15, tipas: 'durys', s0: 0.05, s1: 0.79, h0: 0, h1: 2.05 },
    { id: 'd-uosviene', pav: 'Kambario durys', siena: 'U4', pora: 'K5', storis: 0.09, tipas: 'durys', s0: 1.61, s1: 2.43, h0: 0, h1: 2.05 },
    { id: 'd-vonia', pav: 'Vonios durys', siena: 'K2', pora: 'N3', storis: 0.07, tipas: 'durys', s0: 1.29, s1: 1.93, h0: 0, h1: 2.05 },
    { id: 'd-lauko', pav: 'Lauko durys', siena: 'K1', storis: 0.2, tipas: 'durys', s0: 2.66, s1: 3.48, h0: 0, h1: 2.05 },
    { id: 'd-svetaine', pav: 'Salono durys', siena: 'K6', pora: 'S1', storis: 0.14, tipas: 'durys', s0: 0.21, s1: 1.08, h0: 0, h1: 2.05 },
    { id: 'nisa', siena: 'K2', tipas: 'nisa', s0: 0.14, s1: 1.15, h0: 0, h1: 'H' }
  ];

  /* DURŲ VARSTYMAS (kaip dabar bute). vyris – taškas plane, sk – varčios plotis,
     nuo/iki – kampas laipsniais plane (0 = į dešinę, 90 = gilyn į butą). */
  B.durys = [
    { id: 'd-virtuve', vyris: [2.42, 2.58], sk: 0.72, nuo: 180, iki: 90, pradinis: 1 },
    { id: 'd-uosviene', vyris: [2.69, 4.33], sk: 0.8, nuo: 0, iki: -90, pradinis: 1 },
    { id: 'd-vonia', vyris: [1.59, 3.69], sk: 0.62, nuo: 90, iki: -88, pradinis: 0 },
    { id: 'd-svetaine', vyris: [5.26, 5.5], sk: 0.85, nuo: -90, iki: 0, pradinis: 0 },
    { id: 'd-lauko', vyris: [1.64, 5.62], sk: 0.82, nuo: 0, iki: -90, pradinis: 0, tikPatikrai: true }
  ];

  /* ESAMI INŽINERINIAI TAŠKAI – nekilnojami. tikslu:false = padėtis iš nuotraukų, būtina išmatuoti. */
  B.inzinerija = [
    { id: 'dujos', k: 'virtuve', pav: 'Dujų vamzdis ir čiaupas', siena: 'V1', s: 1.22, h: 1.4, h0: 0.3, ico: 'D', tikslu: false, t: 'Vamzdis nekilnojamas. Čiaupas lieka atviras tarp stalviršio ir gartraukio, pasiekiamas ranka.' },
    { id: 'vent', k: 'virtuve', pav: 'Ventiliacijos anga', siena: 'V5', s: 0.24, h: 2.2, ico: 'V', tikslu: false, t: 'Balta grotelė virš šaldytuvo nuotraukose. Palikta atvira už spintelės su plyšine ąžuolo apdaila.' },
    { id: 'vanduo', k: 'virtuve', pav: 'Vanduo ir nuotekos', siena: 'V5', s: 1.45, h: 0.45, ico: 'W', tikslu: false, t: 'Esamas kampas. Nauja kriauklė lieka tame pačiame kampe.' },
    { id: 'v-stovas', k: 'virtuve', pav: 'Šildymo stovas', siena: 'V1', s: 2.21, h: 1.2, ico: 'Š', tikslu: false, t: 'Paliktas 5 cm tarpas su nuimama apdaila.' },
    { id: 'u-stovas', k: 'uosviene', pav: 'Šildymo stovas (tikėtinas)', siena: 'U1', s: 4.28, h: 1.2, ico: 'Š', tikslu: false, t: 'Nuotraukoje dalį kampo dengia užuolaida. Kampas paliktas laisvas.' }
  ];

  B.inzinerija.push(
    { id: 'n-stovai', k: 'vonia', pav: 'Vandens ir nuotekų stovai, skaitikliai', siena: 'N1', s: 0.13, h: 1.3, ico: 'W', tikslu: false, t: 'Lieka savo kampe už durelių per visą aukštį, skaitikliai pasiekiami.' },
    { id: 'n-skalbykle', v: 'B', k: 'vonia', pav: 'Skylė į koridoriaus spintą: skalbyklės vanduo ir nuotekos', siena: 'N4', s: 0.34, h: 0.08, ico: 'W', tikslu: false, t: 'Nauja skylė šoninėje nišos sienelėje. Prieš gręžiant patikrink, ar sienelėje nėra laidų ir vamzdžių.' },
    { id: 'n-vent', k: 'vonia', pav: 'Ventiliacijos anga', siena: 'N2', s: 0.75, h: 2.2, ico: 'V', tikslu: false, t: 'Esamo ventiliatoriaus vieta. Naujas tylus ventiliatorius su drėgmės jutikliu toje pačioje angoje.' },
    { id: 'n-gyvatukas', k: 'vonia', pav: 'Gyvatuko pajungimas', siena: 'N4', s: 0.75, h: 1.2, ico: 'G', tikslu: false, t: 'Esama šildymo vieta. Atstumą tarp išvadų išmatuok prieš perkant.' },
    { id: 'n-vanduo', k: 'vonia', pav: 'Dušo maišytuvas ir nuotekos', siena: 'N1', s: 1.42, h: 1.1, ico: 'W', tikslu: false, t: 'Ta pati siena, kur dabar vonios maišytuvas ir sifonas.' }
  );

  /* BALDAI. t – tūriai, pagal kuriuos skaičiuojama patikra ir matmenys:
     {siena,s0,s1,h0,h1,d0,d1} arba {plan:[x0,y0,x1,y1],h0,h1} arba {poly:[[x,y]..],h0,h1}. h1:'H' = iki lubų. */
  B.baldai = [
    /* ——— VIRTUVĖ ——— */
    { id: 'v-stalciai', v: 'BC', k: 'virtuve', pav: 'Stalčių blokas su stalviršiu', pirkti: 'Korpusas 60 × 56 × 76 cm, 3 pilno ištraukimo stalčiai, šalia 10 cm niša skardoms', matmuo: '70 × 60 × 90 cm (60 stalčiai + 10 niša)',
      t: [{ siena: 'V1', s0: 1.5, s1: 2.2, h0: 0, h1: 0.9, d0: 0, d1: 0.6 }],
      info: 'Pagrindinis darbo paviršius prie lango. Trys gilūs stalčiai: įrankiai, puodai, sandėliukas. Stalčiai baigiasi 15 cm iki lango sienos, kad išsitrauktų pro radiatorių. Ten lieka atvira niša skardoms ir šildymo stovas.' },
    { id: 'v-virykle', k: 'virtuve', pav: 'Viryklė: dujinis viršus, elektrinė orkaitė', pirkti: 'Laisvai pastatoma 60 × 60 × 85–90 cm, dujinė kaitlentė su liepsnos apsauga, elektrinė orkaitė',
      t: [{ siena: 'V1', s0: 0.9, s1: 1.5, h0: 0, h1: 0.9, d0: 0, d1: 0.6 }],
      info: 'Lieka savo vietoje prie to paties dujų čiaupo. Į langą pasislenka apie 10 cm lanksčios žarnos ribose, kad šalia tilptų patogi kampinė kriauklė. Orkaitė jungiama į atskirą liniją A11, lizdas už gretimos spintelės cokolio.' },
    { id: 'v-kampas', k: 'virtuve', pav: 'Kampinė kriauklė', pirkti: 'Kampinė spintelė 90 × 90 cm, apvali plautuvė Ø 44 cm, maišytuvas su ištraukiama galva',
      t: [{ poly: [[0, 1.35], [0.6, 1.35], [0.9, 1.65], [0.9, 2.25], [0, 2.25]], h0: 0, h1: 0.9 }], matmuo: '90 × 90 × 90 cm, frontas 42 cm įstrižai',
      info: 'Dabar priešais kriauklę stovi šaldytuvas ir lieka tik apie 40 cm. Įstrižas frontas leidžia stovėti laisvame kambario viduryje, o vanduo lieka tame pačiame kampe. Po kriaukle šiukšliadėžė ir filtras.' },
    { id: 'v-saldytuvas', k: 'virtuve', pav: 'Įmontuojamo šaldytuvo kolona', pirkti: 'Kolona 60 × 58 cm, šaldytuvas 54 × 55 × 177 cm',
      t: [{ siena: 'V5', s0: 0.09, s1: 0.69, h0: 0, h1: 'H', d0: 0, d1: 0.6 }],
      info: 'Lieka prie tos pačios sienos, tik 9 cm toliau nuo įėjimo. Viršuje spintelė su plyšiniu ąžuolo frontu: už jo atvira ventiliacijos anga ir vieta gartraukio ortakiui.' },
    { id: 'v-virs1', k: 'virtuve', pav: 'Viršutinė spintelė su mikrobangų niša', pirkti: 'Korpusas 70 × 35 cm, mikrobangų krosnelė iki 46 × 36 × 27 cm', virs: true,
      t: [{ siena: 'V1', s0: 1.5, s1: 2.2, h0: 1.45, h1: 'H', d0: 0, d1: 0.37 }],
      info: 'Atvira ąžuolo niša mikrobangų krosnelei akių lygyje, virš jos dvi eilės spintelių iki lubų.' },
    { id: 'v-gartraukis', k: 'virtuve', pav: 'Įmontuotas gartraukis ir spintelė', pirkti: 'Ištraukiamas gartraukis 60 cm', virs: true,
      t: [{ siena: 'V1', s0: 0.9, s1: 1.5, h0: 1.62, h1: 'H', d0: 0, d1: 0.37 }],
      info: 'Apačia 72 cm virš degiklių. Ortakis 220 × 55 mm eina spintelių viršumi iki šaldytuvo kolonos (apie 2,3 m).' },
    { id: 'v-virs2', k: 'virtuve', pav: 'Kampinės viršutinės spintelės', pirkti: 'L formos 90 × 90 cm, gylis 37 cm, indų džiovykla', virs: true,
      t: [{ siena: 'V1', s0: 0, s1: 0.9, h0: 1.45, h1: 'H', d0: 0, d1: 0.37 }, { siena: 'V5', s0: 0.69, s1: 1.22, h0: 1.45, h1: 'H', d0: 0, d1: 0.37 }],
      info: 'Indų džiovykla tiesiai virš kriauklės, viršuje retai naudojami daiktai.' },
    { id: 'v-suolas', v: 'B', k: 'virtuve', pav: 'Minkštas suolas su dėže', pirkti: 'Pagal matmenis: 102 × 50 cm, sėdynė 46 cm aukštyje',
      t: [{ siena: 'V3', s0: 0.1, s1: 1.12, h0: 0, h1: 0.46, d0: 0, d1: 0.5 }, { siena: 'V3', s0: 0.1, s1: 1.12, h0: 0.46, h1: 0.96, d0: 0, d1: 0.09 }],
      info: 'Dvi pilnos sėdimos vietos. Sėdynės pakeliamos, po jomis apie 130 l dėžė. Atlošas iš vertikalių minkštų juostų, valomas gobelenas.' },
    { id: 'v-stalas', v: 'B', k: 'virtuve', pav: 'Valgomasis stalas', pirkti: 'Stalviršis 80 × 60 cm užapvalintais kampais, viena koja',
      t: [{ plan: [1.42, 0.12, 2.02, 0.92], h0: 0.71, h1: 0.75 }, { plan: [1.76, 0.4, 1.88, 0.64], h0: 0, h1: 0.71, det: 1 }],
      info: 'Trys žmonės kasdien: du ant suolo, vienas ant taburetės. Viena centrinė koja netrukdo kojoms.' },
    { id: 'v-kede', v: 'B', k: 'virtuve', pav: 'Taburetė', pirkti: 'Ø 34 cm, aukštis 46 cm', apvalus: 1,
      t: [{ plan: [1.39, 0.35, 1.73, 0.69], h0: 0, h1: 0.46 }], info: 'Kai nenaudojama, palenda po stalu.' },
    { id: 'v-suns', k: 'virtuve', pav: 'Šuns baras', pirkti: 'Stovas 45 × 25 × 30 cm, 2 plieniniai dubenys Ø 19 cm',
      t: [{ siena: 'V3', s0: 1.14, s1: 1.59, h0: 0, h1: 0.3, d0: 0, d1: 0.25 }],
      info: 'Paaukštinti dubenys suolo gale, plautoma teraco nugarėlė ir arka su naktine šviesa. Po dubenimis stalčius pašarui.' },
    { id: 'v-magnetai', k: 'virtuve', pav: 'Magnetukų kolekcijos paveikslas', pirkti: 'Dažyto plieno lakštas 95 × 65 cm, žalvario rėmas',
      t: [{ siena: 'V3', s0: 0.15, s1: 1.1, h0: 1.1, h1: 1.75, d0: 0, d1: 0.02 }], plokscias: 1,
      info: 'Kelionių magnetukai nuo šaldytuvo persikelia į apšviestą paveikslą virš suolo.' },
    { id: 'v-radiatorius', k: 'virtuve', pav: 'Radiatorius (esamas)', esamas: 1,
      t: [{ siena: 'V2', s0: 0.75, s1: 1.85, h0: 0.15, h1: 0.7, d0: 0.03, d1: 0.12 }], info: 'Vieta tikėtina, nuotraukose jį dengia užuolaida ir stalas. Išmatuok prieš užsakant suolą.' },

    /* ——— KORIDORIUS ——— */
    { id: 'k-nisa', v: 'AB', k: 'koridorius', pav: 'Įmontuota paltų spinta', pirkti: 'Esama niša 101 × 50 cm: naujos durys, 2 lygiai iki lubų',
      t: [{ plan: [1.07, 4.47, 1.59, 5.48], h0: 0, h1: 'H' }],
      info: 'Esama niša lieka, bet durys kyla iki lubų. Striukės ant dviejų ištraukiamų skersinių, apačioje batai, viršuje lagaminai. Pakabos iki 42 cm.' },
    /* 3 variantas: skalbyklė nišoje prie vonios sienos. Gyliai: 5 cm žarnoms + 42 cm skalbyklė + 3 cm iki durų */
    { id: 'k-nisa', v: 'C', k: 'koridorius', pav: 'Paltų spinta su vieta skalbyklei', pirkti: 'Esama niša 101 × 50 cm: pertvara, lentyna virš skalbyklės, durys su vėdinimo tarpais', matmuo: '101 × 50 × iki lubų', zy: [1.33, 5.36],
      t: [{ plan: [1.07, 5.1, 1.59, 5.48], h0: 0, h1: 'H' }, { plan: [1.07, 4.47, 1.59, 5.1], h0: 0.89, h1: 'H' }],
      info: 'Kairėje 36 cm pločio skyrius ilgiems paltams ir batams. Virš skalbyklės lentyna priemonėms ir skersinis striukėms, pačiame viršuje dėžės. Durys su tarpais apačioje ir viršuje, kad drėgmė išeitų.' },
    { id: 'k-skalbykle', v: 'C', k: 'koridorius', nisoje: 1, pav: 'Siaura skalbyklė', pirkti: '60 × 40–42 × 85 cm, su apsauga nuo užliejimo; padėklas ir guminės kojelės', matmuo: '60 × 42 × 85 cm', zy: [1.33, 4.7],
      t: [{ plan: [1.135, 4.48, 1.555, 5.08], h0: 0, h1: 0.87 }],
      info: 'Stovi prie vonios sienos, už jos 5 cm žarnoms. Vandens čiaupas šoninėje sienelėje 100 cm aukštyje, kad būtų pasiekiamas neatitraukus skalbyklės. Nuotekos pro tą pačią sienelę, skylės centras 8 cm nuo grindų. Gylį išmatuok vietoje: jei niša tik 45 cm, tiks iki 37 cm gylio modelis.' },
    { id: 'k-spinta', v: 'AC', k: 'koridorius', pav: 'Siaura spinta su raktų niša', pirkti: 'Korpusas 102 × 40 cm, dvi eilės iki lubų',
      t: [{ siena: 'K5', s0: 1.11, s1: 2.13, h0: 0, h1: 'H', d0: 0, d1: 0.4 }],
      info: 'Dabartinė spinta gilesnė ir žemesnė. Ši tik 40 cm gylio, todėl lieka 80 cm praėjimas. Ąžuolo niša raktams ir telefonui, viduje lizdas siurbliui.' },
    { id: 'k-batai', k: 'koridorius', pav: 'Batų spinta iki lubų', pirkti: 'Korpusas 48 × 20 cm, 4 atlenkiami skyriai, apie 12 porų',
      t: [{ siena: 'K5', s0: 2.13, s1: 2.61, h0: 0, h1: 'H', d0: 0, d1: 0.2 }],
      info: 'Tik 20 cm gylio, todėl salono durų anga lieka visa laisva. Suapvalintas perėjimas veda ranką į kambarį.' },
    { id: 'k-antresole', k: 'koridorius', pav: 'Antresolė ir ąžuolo vartai', pirkti: 'Dėžė 184 × 88 × 40 cm, dvipusės durelės', virs: true,
      t: [{ plan: [1.59, 2.58, 2.47, 4.42], h0: 2.1, h1: 'H' }],
      info: 'Esamos antresolės vietoje. Pasiekiama iš koridoriaus ir iš virtuvės. Apačia aptaisyta ąžuolu su šviesos linija. Talpa apie 0,6 m³.' },
    { id: 'k-sedyne', k: 'koridorius', pav: 'Atlenkiama sėdynė', pirkti: 'Tvirtinama prie sienos 40 × 36 cm, suskleista 6 cm',
      t: [{ siena: 'K1', s0: 1.97, s1: 2.37, h0: 0.44, h1: 0.82, d0: 0, d1: 0.06 }],
      info: 'Patogu apsiauti batus. Suskleista neužima praėjimo.' },
    { id: 'k-kabliukai', k: 'koridorius', pav: 'Žalvario kabliukai', pirkti: 'Juosta 55 cm, 5 kabliukai', plokscias: 1,
      t: [{ siena: 'K1', s0: 1.67, s1: 2.17, h0: 1.68, h1: 1.76, d0: 0, d1: 0.07 }], info: 'Kasdienei striukei ir šuns pavadėliui.' },
    { id: 'k-veidrodis', k: 'koridorius', pav: 'Arkinis veidrodis', pirkti: '70 × 190 cm su šviesos kontūru', plokscias: 1,
      t: [{ siena: 'K1', s0: 0.75, s1: 1.45, h0: 0.15, h1: 2.05, d0: 0, d1: 0.03 }], info: 'Visu ūgiu, priešais spintą. Dvigubina siauro koridoriaus šviesą.' },
    { id: 'k-galerija', k: 'koridorius', pav: 'Nuotraukų galerija', pirkti: '6 rėmeliai ąžuolo juostoje', plokscias: 1,
      t: [{ siena: 'K4', s0: 0.92, s1: 1.72, h0: 0.95, h1: 1.95, d0: 0, d1: 0.02 }], info: 'Šeimos nuotraukos iš kambario sienos gauna savo vietą. 2 cm storio, todėl siauras praėjimas nesumažėja.' },

    /* ——— VONIA ——— */
    { id: 'n-dusas', v: 'A', k: 'vonia', pav: 'Penkiakampis dušas', pirkti: 'Kabina arba stiklai 88 × 90 cm įstrižu įėjimu, 8 mm stiklas, žemas slenkstis', matmuo: '88 × 90 cm, įėjimas 59 cm įstrižai',
      t: [{ poly: [[0, 2.5], [0.88, 2.5], [0.88, 2.98], [0.46, 3.4], [0, 3.4]], h0: 0, h1: 2.05 }],
      info: 'Pakeičia vonią: saugu vyresniam žmogui, patogu nuplauti šunį. Atlenkiama sėdynė, turėklas, rankinis dušas prie dabartinio vandens išvado.' },
    { id: 'n-praustuvas', v: 'A', k: 'vonia', pav: 'Praustuvas virš skalbyklės', pirkti: 'Plokščias praustuvas 60–62 × 50 cm su sifonu gale, skalbyklė 60 × 40–45 × 85 cm',
      t: [{ siena: 'N2', s0: 0.9, s1: 1.52, h0: 0, h1: 0.94, d0: 0, d1: 0.5 }],
      info: 'Dabar praustuvo nėra. Skalbyklė slepiasi po plokščiu praustuvu, todėl priešais lieka laisvas takas. Praustuvo kraštas 94 cm aukštyje, tai apie 6–9 cm aukščiau įprasto.' },
    { id: 'n-spintele', v: 'A', k: 'vonia', pav: 'Veidrodinė spintelė iki lubų', pirkti: 'Veidrodinė dalis 62 × 80 × 15 cm, viršuje spintelė 62 × 30 cm', virs: true,
      t: [{ siena: 'N2', s0: 0.9, s1: 1.52, h0: 1.2, h1: 2.0, d0: 0, d1: 0.15 }, { siena: 'N2', s0: 0.9, s1: 1.52, h0: 2.0, h1: 'H', d0: 0, d1: 0.3 }],
      info: 'Kosmetika už veidrodžio, viršuje skalbimo priemonės.' },
    { id: 'n-unitazas', k: 'vonia', pav: 'Pakabinamas unitazas', pirkti: 'Rėmas 50 × 112 cm, unitazas 36 × 50 cm', matmuo: '36 × 50 cm, rėmas 18 cm gylio',
      t: [{ siena: 'N1', s0: 0.33, s1: 0.69, h0: 0, h1: 0.42, d0: 0.18, d1: 0.68 }],
      info: 'Lieka prie to paties stovo. Po juo laisvos grindys, lengva plauti.' },
    { id: 'n-rezginys', k: 'vonia', pav: 'Rėmo sienelė ir spinta iki lubų', pirkti: '96 × 18 cm iki 115 cm aukščio, virš jos spinta 25 cm gylio', matmuo: '96 × 18–25 × iki lubų',
      t: [{ siena: 'N1', s0: 0, s1: 0.96, h0: 0, h1: 1.15, d0: 0, d1: 0.18 }, { siena: 'N1', s0: 0, s1: 0.26, h0: 1.15, h1: 'H', d0: 0, d1: 0.25 }, { siena: 'N1', s0: 0.26, s1: 0.96, h0: 1.5, h1: 'H', d0: 0, d1: 0.25 }],
      info: 'Rankšluosčiai, tualetinis popierius ir valikliai už uždarų durelių. Kampe siauros durelės per visą aukštį prie stovų ir skaitiklių.' },
    { id: 'n-gyvatukas-b', k: 'vonia', pav: 'Rankšluosčių džiovintuvas', pirkti: '50 × 100 cm, pagal esamus išvadus', plokscias: 1,
      t: [{ siena: 'N4', s0: 0.55, s1: 1.05, h0: 0.95, h1: 1.95, d0: 0.02, d1: 0.1 }], info: 'Ant tos pačios sienos kaip dabartinis gyvatukas.' },

    /* ——— MIEGAMASIS 1 (raktas kode: uosviene) ——— */
    { id: 'u-lova', v: 'C', k: 'uosviene', pav: 'Lova su pakeliama dėže', pirkti: 'Čiužinys 90 × 200 cm, rėmas 95 × 219 cm su galvūgaliu',
      matmuo: '219 × 95 × 52 cm', t: [{ plan: [2.68, 0.82, 3.63, 3.01], h0: 0, h1: 0.52 }, { plan: [2.68, 2.86, 3.63, 3.01], h0: 0.52, h1: 1.05, det: 1 }],
      info: 'Viengulė su pakeliamu čiužiniu. Gulint matyti langas ir televizorius. Po čiužiniu apie 0,35 m³ patalynei.' },
    { id: 'u-spinta', v: 'BC', k: 'uosviene', pav: 'Slankiojanti drabužių spinta', pirkti: '154 × 62 cm iki lubų, 2 varčios, viena bronzinio veidrodžio',
      t: [{ siena: 'U4', s0: 0, s1: 1.54, h0: 0, h1: 'H', d0: 0, d1: 0.62 }],
      info: 'Slankiojančios durys nereikalauja vietos priešais. Skersinis paltams, skersinis palaidinėms, lentynos ir antresolė iki lubų.' },
    { id: 'u-sekcija', v: 'C', k: 'uosviene', pav: 'Televizoriaus sekcija iki lubų', pirkti: 'Ilgis 256 cm, gylis 38 cm: lentynos 50, TV zona 130, spinta 76 cm',
      t: [{ siena: 'U3', s0: 2.25, s1: 3.01, h0: 0, h1: 'H', d0: 0, d1: 0.38 }, { siena: 'U3', s0: 0.95, s1: 2.25, h0: 0.2, h1: 0.62, d0: 0, d1: 0.38 },
        { siena: 'U3', s0: 0.95, s1: 2.25, h0: 2.05, h1: 'H', d0: 0, d1: 0.38, virs: 1 }, { siena: 'U3', s0: 0.45, s1: 0.95, h0: 0, h1: 'H', d0: 0, d1: 0.38 }], matmuo: '256 × 38 × iki lubų',
      info: 'Vienas baldas vietoj penkių: knygų lentynos, pakabinama komoda, spinta patalynei ir viršutinės spintelės. Ąžuolo juostelių nugarėlė slepia laidus.' },
    { id: 'u-tv', v: 'C', k: 'uosviene', pav: 'Televizorius 43″', pirkti: '96 × 56 cm, pasukamas laikiklis VESA 200', plokscias: 1,
      t: [{ siena: 'U3', s0: 1.12, s1: 2.08, h0: 0.88, h1: 1.44, d0: 0.05, d1: 0.11 }],
      info: 'Centras 1,16 m aukštyje. Laikiklis pasukamas ir į pagalvę (apie 2,1 m), ir į fotelį (apie 2,3 m).' },
    { id: 'u-fotelis', v: 'BC', k: 'uosviene', pav: 'Fotelis prie lango', pirkti: 'Kompaktiškas, iki 64 × 78 × 76 cm',
      t: [{ plan: [2.72, 0.14, 3.5, 0.78], h0: 0, h1: 0.76 }],
      info: 'Skaitymo kampas dienos šviesoje. Matmuo pagal parduodamą modelį (IKEA EKENÄSET 64 × 78 × 76 cm). Didesnis fotelis netilps.' },
    { id: 'u-stalelis', v: 'BC', k: 'uosviene', pav: 'Arbatos staliukas', pirkti: 'Ø 42 cm, aukštis 55 cm', apvalus: 1,
      t: [{ plan: [3.56, 0.2, 3.98, 0.62], h0: 0, h1: 0.55 }], info: 'Pasiekiamas iš fotelio. Lengvai perstatomas prie lovos.' },
    { id: 'u-lentyna', v: 'C', k: 'uosviene', pav: 'Lentynėlė palei lovą', pirkti: 'Ąžuolas 190 × 12 cm', plokscias: 1,
      t: [{ siena: 'U1', s0: 1.52, s1: 3.42, h0: 1.02, h1: 1.05, d0: 0, d1: 0.12 }], info: 'Naktinio staliuko vietoje: knyga, stiklinė, nuotraukos.' },
    { id: 'u-radiatorius', k: 'uosviene', pav: 'Radiatorius (esamas)', esamas: 1,
      t: [{ siena: 'U2', s0: 0.66, s1: 1.86, h0: 0.15, h1: 0.7, d0: 0.03, d1: 0.12 }], info: 'Vieta tikėtina, nuotraukoje uždengtas. Išmatuok prieš užsakant.' }
  ];

  /* Papildomi variantų baldai (v – kuriuose variantuose naudojami) */
  const lovos = (v, y, info) => ({ id: 'u-lova', v, k: 'uosviene', pav: 'Viengulė lova su pakeliama dėže', pirkti: 'Čiužinys 90 × 200 cm, rėmas 95 × 219 cm su galvūgaliu', matmuo: '219 × 95 × 52 cm', t: [{ plan: [4.15, y, 5.1, y + 2.19], h0: 0, h1: 0.52 }, { plan: [4.15, y + 2.04, 5.1, y + 2.19], h0: 0.52, h1: 1.05, det: 1 }], info });
  B.baldai.push(
    { id: 'v-indaplove', v: 'A', k: 'virtuve', pav: 'Indaplovė 45 cm ir butelių stalčius', pirkti: 'Įmontuojama indaplovė 45 cm, ištraukiama 15 cm spintelė, šalia 10 cm niša skardoms', matmuo: '70 × 60 × 90 cm (45 + 15 + 10)', t: [{ siena: 'V1', s0: 1.5, s1: 2.2, h0: 0, h1: 0.9, d0: 0, d1: 0.6 }], info: 'Indaplovė telpa, nes stalčiai persikelia prie lango. Žarnos eina už viryklės iki kriauklės kampo, apie 1,5 m. Atidarius durelės siekia 1,3 m nuo sienos, tad artimesnę taburetę reikia patraukti.' },
    { id: 'v-palange', v: 'A', k: 'virtuve', pav: 'Stalviršis, einantis per visą palangę', pirkti: 'Teraco arba kvarco plokštė 187 × 50 cm, 4 cm storio, su grotelėmis virš radiatoriaus', matmuo: '187 × 50 × 90 cm', t: [{ plan: [0.6, 0, 2.47, 0.5], h0: 0.86, h1: 0.9 }], info: 'Viena ištisinė plokštė nuo viryklės iki dešinės sienos, palangė tampa jos dalimi. Prie lango dvi vietos pusryčiams, vakare tai antras darbo paviršius. Pro groteles šiluma kyla prie stiklo.' },
    { id: 'v-stalciai2', v: 'A', k: 'virtuve', pav: 'Stalčiai palangės gale', pirkti: 'Korpusas 52 × 46 cm, 3 stalčiai', t: [{ siena: 'V2', s0: 1.95, s1: 2.47, h0: 0, h1: 0.86, d0: 0, d1: 0.48 }], info: 'Įrankiai, indai ir puodai. Kartu laiko stalviršio galą.' },
    { id: 'v-kedes', v: 'A', lengvas: 1, k: 'virtuve', pav: 'Dvi pusbario taburetės', pirkti: 'Sėdynė 65 cm aukštyje, Ø 34 cm, su kojų atrama', matmuo: 'Ø 34 × 65 cm, 2 vnt.', t: [{ plan: [0.9, 0.3, 1.24, 0.64], h0: 0, h1: 0.65 }, { plan: [1.44, 0.3, 1.78, 0.64], h0: 0, h1: 0.65 }], info: 'Palenda po stalviršiu. 90 cm stalviršiui reikia būtent 63–66 cm sėdynės.' },
    { id: 'v-baras', v: 'C', k: 'virtuve', pav: 'Palangės stalviršis su kampu trims', pirkti: 'Teraco arba kvarco plokštė 187 × 45 cm ir kampas 67 × 40 cm', matmuo: '187 × 45 ir 67 × 40 × 90 cm', t: [{ plan: [0.6, 0, 2.47, 0.45], h0: 0.86, h1: 0.9 }, { plan: [2.07, 0.45, 2.47, 1.12], h0: 0.86, h1: 0.9 }, { plan: [2.07, 1.09, 2.47, 1.12], h0: 0, h1: 0.86, det: 1 }], info: 'Ištisinė plokštė pereina palangę ir pasuka palei dešinę sieną. Trys vietos, matyti ir langas, ir vienas kitas.' },
    { id: 'v-kedes', v: 'C', lengvas: 1, k: 'virtuve', pav: 'Trys pusbario taburetės', pirkti: 'Sėdynė 65 cm aukštyje, Ø 34 cm, su kojų atrama', matmuo: 'Ø 34 × 65 cm, 3 vnt.', t: [{ plan: [0.86, 0.26, 1.2, 0.6], h0: 0, h1: 0.65 }, { plan: [1.4, 0.26, 1.74, 0.6], h0: 0, h1: 0.65 }, { plan: [1.9, 0.66, 2.24, 1.0], h0: 0, h1: 0.65 }], info: 'Palenda po stalviršiu, todėl vidurys lieka laisvas.' },
    { id: 'k-batai2', v: 'B', k: 'koridorius', pav: 'Žema batų spinta su lentyna raktams', pirkti: 'Korpusas 102 × 20 × 105 cm, 4 atlenkiami skyriai, apie 14 porų', t: [{ siena: 'K5', s0: 1.11, s1: 2.13, h0: 0, h1: 1.05, d0: 0, d1: 0.2 }], info: 'Ąžuolo viršus raktams ir telefonui. Tik 20 cm gylio, todėl takas čia 100 cm.' },
    { id: 'k-virsut', v: 'B', k: 'koridorius', pav: 'Viršutinės spintelės ir juostelių siena', pirkti: 'Spintelės 102 × 20 cm iki lubų, ąžuolo juostelių plokštė su 4 kabliukais', virs: true, t: [{ siena: 'K5', s0: 1.11, s1: 2.13, h0: 2.05, h1: 'H', d0: 0, d1: 0.2 }], info: 'Kepurės ir šalikai viršuje, po jomis šviesos linija ir kabliukai svečių striukėms.' },
    { id: 'n-vonia', v: 'B', k: 'vonia', pav: 'Vonia 150 × 70 su stiklu', pirkti: 'Vonia 150 × 70 cm, sienelė 80 × 140 cm', matmuo: '150 × 70 × 58 cm', t: [{ plan: [0, 2.5, 1.52, 3.2], h0: 0, h1: 0.58 }], info: 'Lieka dabartinėje vietoje, prie to paties maišytuvo ir sifono. Stiklo sienelė leidžia praustis po dušu.' },
    { id: 'n-prausiklis', v: 'B', k: 'vonia', pav: 'Mažas praustuvas', pirkti: 'Pakabinamas 45 × 28 cm', t: [{ siena: 'N3', s0: 0.72, s1: 1.17, h0: 0.72, h1: 0.86, d0: 0, d1: 0.28 }], info: 'Rankoms ir dantims. Atsiranda vietoj skalbyklės.' },
    { id: 'n-vamzdziai', v: 'B', k: 'vonia', pav: 'Vamzdžių dėžutė po gyvatuku', pirkti: '106 × 5 × 14 cm, nuimamas dangtelis plytelių spalvos', plokscias: 1, t: [{ siena: 'N4', s0: 0.28, s1: 1.34, h0: 0, h1: 0.14, d0: 0, d1: 0.05 }], info: 'Skalbyklės, stovinčios koridoriaus spintoje, vanduo ir nuotekos iki stovų, apie 1,1 m. Telpa 40 mm nuotekų vamzdis ir virš jo vandens vamzdelis, storiau nedaryk, nes susiaurės įėjimas. Nuotekoms reikia apie 3 cm nuolydžio vienam metrui. Jei skalbyklės koridoriuje nebus, dėžutė nereikalinga.' },
    { id: 'n-spintele2', v: 'B', k: 'vonia', pav: 'Veidrodinė spintelė', pirkti: '45 × 80 × 13 cm', virs: true, t: [{ siena: 'N3', s0: 0.72, s1: 1.17, h0: 1.2, h1: 2.0, d0: 0, d1: 0.13 }], info: 'Kosmetika ir vaistai už veidrodžio.' },
    lovos('A', 2.12, 'Lova nebestovi kambario viduryje: ji kampe prie spintos sienos, toliau nuo lango ir radiatoriaus. Gulint matyti langas ir televizorius. Po čiužiniu apie 0,35 m³ patalynei.'),
    lovos('B', 0.32, 'Lova stovi palei dešinę sieną. Dieną su pagalvėmis prie sienos ji tampa sofa priešais televizorių. Galvūgalis toliau nuo lango.'),
    { id: 'u-pertvara', v: 'A', k: 'uosviene', pav: 'Ąžuolo juostelių pertvarėlė', pirkti: '95 × 4 cm, aukštis 125 cm', t: [{ plan: [4.15, 2.06, 5.1, 2.1], h0: 0, h1: 1.25 }], info: 'Atskiria miegojimo kampą nuo svetainės dalies, bet praleidžia šviesą.' },
    { id: 'u-spinta', v: 'A', k: 'uosviene', pav: 'Slankiojanti drabužių spinta', pirkti: '154 × 62 cm iki lubų, 2 varčios, viena bronzinio veidrodžio', t: [{ siena: 'U1', s0: 0.87, s1: 2.41, h0: 0, h1: 'H', d0: 0, d1: 0.62 }], info: 'Stovi už atidarytų durų, tad įėjus jos beveik nesimato. Slankiojančios durys, skersiniai, lentynos ir antresolė iki lubų.' },
    { id: 'u-sekcija', v: 'A', k: 'uosviene', pav: 'Televizoriaus siena su lentynomis', pirkti: 'Ilgis 180 cm, gylis 38 cm: TV zona 130, lentynos 50 cm', matmuo: '180 × 38 cm, iki lubų', t: [{ siena: 'U1', s0: 2.91, s1: 4.21, h0: 0.2, h1: 0.62, d0: 0, d1: 0.38 }, { siena: 'U1', s0: 2.91, s1: 4.21, h0: 2.05, h1: 'H', d0: 0, d1: 0.38, virs: 1 }, { siena: 'U1', s0: 2.41, s1: 2.91, h0: 0, h1: 'H', d0: 0, d1: 0.38 }], info: 'Pakabinama komoda, spintelės iki lubų ir knygų lentynos. Lentynos stovi tarp spintos ir televizoriaus, kad spinta neužstotų ekrano gulinčiam.' },
    { id: 'u-tv', v: 'A', k: 'uosviene', pav: 'Televizorius 43″', pirkti: '96 × 56 cm, pasukamas laikiklis VESA 200', plokscias: 1, t: [{ siena: 'U1', s0: 3.08, s1: 4.04, h0: 0.88, h1: 1.44, d0: 0.05, d1: 0.11 }], info: 'Priešais fotelį, apie 1,9 m. Pasukamas laikiklis nukreipia ekraną į lovą, nuo pagalvės apie 3,6 m.' },
    { id: 'u-fotelis', v: 'A', k: 'uosviene', pav: 'Fotelis prie lango', pirkti: 'Iki 64 × 78 × 76 cm', t: [{ plan: [4.28, 0.46, 5.06, 1.1], h0: 0, h1: 0.76 }], info: 'Svetainės dalis: fotelis žiūri į televizorių, langas iš šono, tad ekrane nėra atspindžio.' },
    { id: 'u-stalelis', v: 'A', k: 'uosviene', pav: 'Arbatos staliukas', pirkti: 'Ø 42 cm, aukštis 55 cm', apvalus: 1, t: [{ plan: [4.56, 1.24, 4.98, 1.66], h0: 0, h1: 0.55 }], info: 'Pasiekiamas iš fotelio.' },
    { id: 'u-naktinis', v: 'A', k: 'uosviene', pav: 'Naktinis staliukas', pirkti: '30 × 32 × 50 cm, 2 stalčiai', t: [{ plan: [3.8, 4.0, 4.1, 4.32], h0: 0, h1: 0.5 }], info: 'Prie pagalvės, pasiekiamas gulint.' },
    { id: 'u-lentyna', v: 'A', k: 'uosviene', pav: 'Lentynėlė palei lovą', pirkti: 'Ąžuolas 190 × 12 cm', plokscias: 1, t: [{ siena: 'U3', s0: 2.21, s1: 4.11, h0: 1.02, h1: 1.05, d0: 0, d1: 0.12 }], info: 'Knyga, stiklinė, nuotraukos.' },
    { id: 'u-virs', v: 'A', k: 'uosviene', pav: 'Spintelės virš galvūgalio', pirkti: '95 × 30 cm, nuo 2,05 m iki lubų', virs: true, t: [{ siena: 'U4', s0: 0.02, s1: 0.97, h0: 2.05, h1: 'H', d0: 0, d1: 0.3 }], info: 'Sezoninė patalynė ir lagaminas.' },
    { id: 'u-sekcija', v: 'B', k: 'uosviene', pav: 'Televizoriaus siena su spinta patalynei', pirkti: 'Ilgis 206 cm, gylis 38 cm: spinta 76, TV zona 130 cm', matmuo: '206 × 38 cm, iki lubų', t: [{ siena: 'U1', s0: 1.32, s1: 2.08, h0: 0, h1: 'H', d0: 0, d1: 0.38 }, { siena: 'U1', s0: 2.08, s1: 3.38, h0: 0.2, h1: 0.62, d0: 0, d1: 0.38 }, { siena: 'U1', s0: 2.08, s1: 3.38, h0: 2.05, h1: 'H', d0: 0, d1: 0.38, virs: 1 }], info: 'Spinta patalynei, pakabinama komoda ir viršutinės spintelės. Ąžuolo juostelės slepia laidus.' },
    { id: 'u-tv', v: 'B', k: 'uosviene', pav: 'Televizorius 43″', pirkti: '96 × 56 cm, pasukamas laikiklis VESA 200', plokscias: 1, t: [{ siena: 'U1', s0: 2.25, s1: 3.21, h0: 0.88, h1: 1.44, d0: 0.05, d1: 0.11 }], info: 'Tiesiai priešais lovą, apie 1,9 m sėdint ant jos kaip ant sofos.' },
    { id: 'u-komoda', v: 'B', k: 'uosviene', pav: 'Naktinė komoda', pirkti: '50 × 40 × 63 cm, 3 stalčiai', t: [{ siena: 'U3', s0: 2.56, s1: 3.06, h0: 0, h1: 0.63, d0: 0, d1: 0.4 }], info: 'Prie pat galvūgalio: vaistai, akiniai, vanduo. Iki spintos lieka 65 cm.' },
    { id: 'u-lentyna', v: 'B', k: 'uosviene', pav: 'Lentynėlė palei lovą', pirkti: 'Ąžuolas 190 × 12 cm', plokscias: 1, t: [{ siena: 'U3', s0: 0.41, s1: 2.31, h0: 1.02, h1: 1.05, d0: 0, d1: 0.12 }], info: 'Naktinio staliuko vietoje: knyga, stiklinė, nuotraukos.' }
  );

  /* ELEKTRA. h – prietaiso CENTRO aukštis nuo švarių grindų. s – atstumas nuo kairiojo sienos kampo.
     Lubų taškai nurodomi plane {x,y}. sk – modulių skaičius rėmelyje. gr – automato grupė. */
  B.grupes = {
    A1: 'Apšvietimas', A2: 'Virtuvės stalviršio lizdai', A3: 'Šaldytuvas', A4: 'Gartraukis ir mikrobangų krosnelė',
    A5: 'Indaplovė arba rezervas jai', A6: 'Koridoriaus ir kambario lizdai', A7: 'Silpnos srovės', A8: 'Vonia', A11: 'Elektrinė orkaitė (atskira linija)', A12: 'Skalbyklė koridoriaus spintoje (atskira linija)'
  };
  B.grupiuInfo = { A1: '3 × 1,5 mm² · 10 A', A2: '3 × 2,5 mm² · 16 A', A3: '3 × 2,5 mm² · 16 A', A4: '3 × 2,5 mm² · 16 A', A5: '3 × 2,5 mm² · 16 A', A6: '3 × 2,5 mm² · 16 A', A8: '3 × 2,5 mm² · 16 A, 30 mA', A7: 'Cat 6, telefonspynės ir signaliniai laidai', A11: '3 × 2,5 mm² · 16 A, orkaitei iki 3,5 kW', A12: '3 × 2,5 mm² · 16 A, 30 mA' };
  B.elektra = [
    /* Virtuvė */
    { id: 'V-R1', k: 'virtuve', tipas: 'lizdas', siena: 'V1', s: 1.95, h: 1.12, sk: 4, gr: 'A2', pav: 'Virdulys, kavos aparatas, kombainas ir vienas laisvas' },
    { id: 'V-R2', k: 'virtuve', tipas: 'lizdas', siena: 'V3', s: 0.3, h: 1.0, sk: 3, gr: 'A2', pav: 'Stalo lizdas: skrudintuvas, telefonas (USB-C) ir vienas laisvas' },
    { id: 'V-R3', k: 'virtuve', tipas: 'lizdas', siena: 'V5', s: 0.56, h: 2.1, sk: 1, gr: 'A3', pav: 'Šaldytuvas (lizdas spintelėje virš jo)' },
    { id: 'V-R4', k: 'virtuve', tipas: 'lizdas', siena: 'V1', s: 1.74, h: 2.2, sk: 1, gr: 'A4', pav: 'Gartraukis (viršutinėje spintelėje)' },
    { id: 'V-R5', k: 'virtuve', tipas: 'lizdas', siena: 'V1', s: 2.1, h: 1.64, sk: 1, gr: 'A4', pav: 'Mikrobangų krosnelė (nišoje)' },
    { id: 'V-R6', k: 'virtuve', tipas: 'lizdas', siena: 'V1', s: 1.78, h: 0.12, sk: 1, gr: 'A11', pav: 'Elektrinė orkaitė ir kaitlentės uždegimas (už cokolio)' },
    { id: 'V-R7', v: 'BC', k: 'virtuve', tipas: 'lizdas', siena: 'V1', s: 1.95, h: 0.12, sk: 1, gr: 'A5', pav: 'Rezervas 45 cm indaplovei (už cokolio)' },
    { id: 'V-R8', k: 'virtuve', tipas: 'lizdas', siena: 'V3', s: 2.1, h: 0.3, sk: 2, gr: 'A2', pav: 'Laisvas, prie durų' },
    { id: 'V-J1', k: 'virtuve', tipas: 'jungiklis', siena: 'V3', s: 2.25, h: 1.05, sk: 3, gr: 'A1', pav: 'Lubos · stalviršis · stalas ir naktinė' },
    { id: 'V-L1', k: 'virtuve', tipas: 'sviestuvas', x: 1.0, y: 0.45, gr: 'A1', pav: 'Lubų taškas virš darbo zonos, 7 W, 2700 K' },
    { id: 'V-L2', k: 'virtuve', tipas: 'sviestuvas', x: 1.0, y: 1.2, gr: 'A1', pav: 'Lubų taškas virš tako, 7 W, 2700 K' },
    { id: 'V-L3', k: 'virtuve', tipas: 'sviestuvas', x: 2.03, y: 1.95, gr: 'A1', pav: 'Lubų taškas prie durų, 7 W, 2700 K' },
    { id: 'V-L4', v: 'B', k: 'virtuve', tipas: 'sviestuvas', x: 1.64, y: 0.64, gr: 'A1', pav: 'Pakabinamas virš stalo, gaubto apačia 1,50 m' },
    { id: 'V-L5', k: 'virtuve', tipas: 'led', siena: 'V1', s: 1.85, h: 1.44, il: 0.68, gr: 'A1', pav: 'LED po spintele, 0,68 m, CRI 95' },
    { id: 'V-L6', k: 'virtuve', tipas: 'led', siena: 'V1', s: 0.46, h: 1.44, il: 0.8, gr: 'A1', pav: 'LED virš kriauklės, 0,80 m, CRI 95' },
    { id: 'V-L7', k: 'virtuve', tipas: 'led', siena: 'V3', s: 0.62, h: 1.78, il: 0.95, gr: 'A1', pav: 'LED virš magnetukų paveikslo' },
    { id: 'V-L8', k: 'virtuve', tipas: 'led', siena: 'V3', s: 1.365, h: 0.84, il: 0.3, gr: 'A1', pav: 'Šuns baro arka, naktinė šviesa' },
    { id: 'V-D1', k: 'virtuve', tipas: 'jutiklis', siena: 'V3', s: 1.45, h: 2.35, gr: 'A6', pav: 'Gamtinių dujų signalizatorius, iki 30 cm nuo lubų' },
    /* Koridorius */
    { id: 'K-S1', k: 'koridorius', tipas: 'skydelis', siena: 'K1', s: 2.36, h: 2.05, gr: 'A6', pav: 'Skydelis 24 modulių ir srovės nuotėkio relės' },
    { id: 'K-T1', k: 'koridorius', tipas: 'rysys', siena: 'K1', s: 2.5, h: 1.45, gr: 'A7', pav: 'Telefonspynė' },
    { id: 'K-J1', k: 'koridorius', tipas: 'jungiklis', siena: 'K1', s: 2.5, h: 1.05, sk: 2, gr: 'A1', pav: 'Prie lauko durų: šviesos linija · niša ir veidrodis' },
    { id: 'K-J2', k: 'koridorius', tipas: 'jungiklis', siena: 'K1', s: 0.2, h: 1.05, sk: 2, gr: 'A1', pav: 'Prie salono durų, perjungiklis su K-J1' },
    { id: 'K-J3', k: 'koridorius', tipas: 'jungiklis', siena: 'K4', s: 0.82, h: 1.05, sk: 1, gr: 'A1', pav: 'Prie virtuvės durų, kryžminis su K-J1 ir K-J2' },
    { id: 'K-J4', k: 'koridorius', tipas: 'jungiklis', siena: 'K2', s: 1.22, h: 1.05, sk: 1, gr: 'A1', pav: 'Vonia: dvigubas klavišas, lubos · veidrodis (ventiliatorių valdo drėgmė)' },
    { id: 'K-R1', k: 'koridorius', tipas: 'lizdas', siena: 'K1', s: 1.6, h: 0.3, sk: 2, gr: 'A6', pav: 'Siurblys ir vienas laisvas' },
    { id: 'K-R4', k: 'koridorius', tipas: 'lizdas', siena: 'K4', s: 0.9, h: 0.3, sk: 2, gr: 'A6', pav: 'Laisvas, prie virtuvės: siurblys robotas, girlianda' },
    { id: 'K-R2', v: 'AC', k: 'koridorius', tipas: 'lizdas', siena: 'K5', s: 1.35, h: 1.12, sk: 2, gr: 'A6', pav: 'Raktų niša: telefonas (USB-C), belaidis siurblys' },
    { id: 'K-R3', k: 'koridorius', tipas: 'lizdas', x: 1.33, y: 5.48, h: 2.25, siena0: 'nišoje, šoninė sienelė', sk: 2, gr: 'A6', pav: 'Maršrutizatorius nišos viršuje' },
    { id: 'K-N1', k: 'koridorius', tipas: 'rysys', x: 1.45, y: 5.48, h: 2.25, siena0: 'nišoje, šoninė sienelė', sk: 1, gr: 'A7', pav: 'Interneto įvadas (optika ir 4 × LAN)' },
    { id: 'K-R5', v: 'C', k: 'koridorius', tipas: 'lizdas', x: 1.09, y: 4.95, h: 1.2, siena0: 'nišoje, galinė sienelė virš skalbyklės, 48 cm nuo vonios sienos', sk: 1, gr: 'A12', pav: 'Skalbyklė, atskira linija ir 30 mA relė' },
    { id: 'K-D3', v: 'C', k: 'koridorius', tipas: 'jutiklis', x: 1.5, y: 4.52, h: 0.02, siena0: 'nišoje, skalbyklės padėkle', gr: 'A7', pav: 'Vandens nuotėkio jutiklis po skalbykle' },
    { id: 'K-L1', k: 'koridorius', tipas: 'sviestuvas', x: 3.5, y: 5.02, il: 3.0, gr: 'A1', pav: 'Šviesos linija lubose, 3,0 m, 2700 K' },
    { id: 'K-L2', k: 'koridorius', tipas: 'sviestuvas', x: 2.03, y: 3.5, h: 2.1, il: 1.6, gyl: 1, gr: 'A1', pav: 'Ąžuolo vartų linija, 1,6 m' },
    { id: 'K-L3', k: 'koridorius', tipas: 'led', siena: 'K1', s: 1.1, h: 1.7, il: 0.7, gr: 'A1', pav: 'Veidrodžio kontūras, išvadas už veidrodžio' },
    { id: 'K-L4', v: 'AC', k: 'koridorius', tipas: 'led', siena: 'K5', s: 1.37, h: 1.4, il: 0.46, gr: 'A1', pav: 'Raktų nišos LED' },
    { id: 'K-L5', k: 'koridorius', tipas: 'led', siena: 'K5', s: 1.62, h: 0.07, il: 1.0, gr: 'A1', pav: 'Cokolio naktinė šviesa su judesio jutikliu' },
    { id: 'K-D1', k: 'koridorius', tipas: 'jutiklis', x: 2.05, y: 5.02, gr: 'A6', pav: 'Judesio jutiklis lubose' },
    { id: 'K-D2', k: 'koridorius', tipas: 'jutiklis', x: 3.05, y: 4.66, gr: 'A6', pav: 'Dūmų detektorius' },
    /* Vonia: visi taškai už 0,6 m nuo dušo krašto arba saugios įtampos */
    { id: 'N-R1', v: 'A', k: 'vonia', tipas: 'lizdas', siena: 'N3', s: 0.6, h: 0.45, sk: 1, gr: 'A8', pav: 'Skalbyklė, IP44, atskira 30 mA relė' },
    { id: 'N-R2', v: 'A', k: 'vonia', tipas: 'lizdas', siena: 'N3', s: 0.72, h: 1.2, sk: 2, gr: 'A8', pav: 'Plaukų džiovintuvas ir vienas laisvas, IP44' },
    { id: 'N-R3', k: 'vonia', tipas: 'isvadas', siena: 'N4', s: 0.45, h: 0.95, gr: 'A8', pav: 'Rezervinis išvadas gyvatuko tenui vasarai' },
    { id: 'N-L1', k: 'vonia', tipas: 'sviestuvas', x: 1.2, y: 3.75, gr: 'A1', pav: 'Lubų taškas, 7 W, 3000 K, IP44' },
    { id: 'N-L2', v: 'A', k: 'vonia', tipas: 'sviestuvas', x: 0.44, y: 2.95, gr: 'A1', pav: 'Lubų taškas virš dušo, IP65, 12 V' },
    { id: 'N-L3', v: 'A', k: 'vonia', tipas: 'led', siena: 'N2', s: 1.21, h: 1.18, il: 0.6, gr: 'A1', pav: 'LED po veidrodžiu, 12 V, IP44' },
    { id: 'N-L4', k: 'vonia', tipas: 'led', siena: 'N1', s: 0.61, h: 1.47, il: 0.68, gr: 'A1', pav: 'LED nišoje virš unitazo, 12 V' },
    { id: 'N-V1', k: 'vonia', tipas: 'isvadas', siena: 'N2', s: 0.75, h: 2.2, gr: 'A8', pav: 'Ventiliatorius 12 V su drėgmės jutikliu (dušo zona)' },
    { id: 'N-D1', v: 'A', k: 'vonia', tipas: 'jutiklis', siena: 'N2', s: 1.46, h: 0.05, gr: 'A7', pav: 'Vandens nuotėkio jutiklis po skalbykle' },
    /* Miegamasis 1 */
    { id: 'U-J1', v: 'BC', k: 'uosviene', tipas: 'jungiklis', siena: 'U1', s: 0.92, h: 1.05, sk: 2, gr: 'A1', pav: 'Prie durų: lubos · sekcijos LED' },
    { id: 'U-J2', v: 'C', k: 'uosviene', tipas: 'jungiklis', siena: 'U1', s: 1.62, h: 0.82, sk: 1, gr: 'A1', pav: 'Prie pagalvės, perjungiklis su U-J1' },
    { id: 'U-R6', k: 'uosviene', tipas: 'lizdas', siena: 'U2', s: 2.25, h: 0.3, sk: 2, gr: 'A6', pav: 'Laisvas, lango kampe: drėkintuvas, šildytuvas' },
    { id: 'U-R1', v: 'C', k: 'uosviene', tipas: 'lizdas', siena: 'U1', s: 1.8, h: 0.82, sk: 2, gr: 'A6', pav: 'Prie pagalvės: telefonas (USB-C), šildoma antklodė' },
    { id: 'U-R2', v: 'C', k: 'uosviene', tipas: 'lizdas', siena: 'U1', s: 3.72, h: 0.3, sk: 2, gr: 'A6', pav: 'Už fotelio: toršeras, įkroviklis' },
    { id: 'U-R3', v: 'C', k: 'uosviene', tipas: 'lizdas', siena: 'U3', s: 1.6, h: 1.16, sk: 3, gr: 'A6', pav: 'Už televizoriaus' },
    { id: 'U-N1', v: 'C', k: 'uosviene', tipas: 'rysys', siena: 'U3', s: 1.82, h: 1.16, sk: 2, gr: 'A7', pav: 'Internetas ir TV antena už televizoriaus' },
    { id: 'U-R4', v: 'C', k: 'uosviene', tipas: 'lizdas', siena: 'U3', s: 1.2, h: 0.42, sk: 2, gr: 'A6', pav: 'Komodoje: priedėlis, lempa' },
    { id: 'U-R5', v: 'C', k: 'uosviene', tipas: 'lizdas', siena: 'U3', s: 3.36, h: 0.3, sk: 2, gr: 'A6', pav: 'Siurblys ir vienas laisvas' },
    { id: 'U-L1', k: 'uosviene', tipas: 'sviestuvas', x: 3.9, y: 1.95, gr: 'A1', pav: 'Lubų šviestuvas Ø 50 cm, 24 W, reguliuojamas' },
    { id: 'U-L2', v: 'C', k: 'uosviene', tipas: 'led', siena: 'U3', s: 1.6, h: 2.03, il: 1.26, gr: 'A1', pav: 'LED virš televizoriaus, 1,26 m' },
    { id: 'U-L3', v: 'C', k: 'uosviene', tipas: 'sviestuvas', siena: 'U1', s: 1.75, h: 1.42, gr: 'A1', pav: 'Skaitymo bra prie galvūgalio' },
    { id: 'U-L4', v: 'BC', k: 'uosviene', tipas: 'led', siena: 'U4', s: 0.77, h: 2.38, il: 1.4, gr: 'A1', pav: 'Spintos vidaus LED, išvadas viršuje' },
    { id: 'U-L5', v: 'C', k: 'uosviene', tipas: 'led', x: 3.61, y: 1.9, h: 0.1, il: 1.8, gyl: 1, gr: 'A1', pav: 'Naktinė šviesa po lova su judesio jutikliu' },
    { id: 'U-D1', k: 'uosviene', tipas: 'jutiklis', x: 3.05, y: 3.6, gr: 'A6', pav: 'Dūmų detektorius' }
  ];

  const lempa = (v, x, y, pav) => ({ id: 'V-L4', v, k: 'virtuve', tipas: 'sviestuvas', x, y, gr: 'A1', pav });
  const E = (v, k, id, tipas, siena, s, h, gr, pav, o) => Object.assign({ id, v, k, tipas, siena, s, h, gr, pav }, o);
  B.elektra.push(lempa('A', 1.25, 0.42, 'Pakabinamas virš palangės stalviršio, gaubto apačia 1,50 m'), lempa('C', 1.25, 0.42, 'Pakabinamas virš baro, gaubto apačia 1,50 m'),
    E('A', 'virtuve', 'V-R7', 'lizdas', 'V1', 1.95, 0.12, 'A5', 'Indaplovė (už cokolio)', { sk: 1 }),
    E('B', 'koridorius', 'K-R2', 'lizdas', 'K5', 1.35, 1.16, 'A6', 'Virš batų spintos: telefonas (USB-C), belaidis siurblys', { sk: 2 }), E('B', 'koridorius', 'K-L4', 'led', 'K5', 1.62, 2.04, 'A1', 'LED po viršutinėmis spintelėmis', { il: 0.96 }),
    E('B', 'vonia', 'N-R2', 'lizdas', 'N4', 0.32, 1.32, 'A8', 'Plaukų džiovintuvas ir vienas laisvas, IP44, toliau nei 0,6 m nuo vonios', { sk: 2 }), { id: 'N-L2', v: 'B', k: 'vonia', tipas: 'sviestuvas', x: 0.6, y: 2.85, gr: 'A1', pav: 'Lubų taškas virš vonios, IP65, 12 V' }, E('B', 'vonia', 'N-L3', 'led', 'N3', 0.945, 1.18, 'A1', 'LED po veidrodžiu, 12 V, IP44', { il: 0.4 }),
    /* Miegamasis 1, 1 variantas */
    E('A', 'uosviene', 'U-J1', 'jungiklis', 'U4', 1.5, 1.05, 'A1', 'Prie durų rankenos: lubos · sekcijos LED', { sk: 2 }), E('A', 'uosviene', 'U-J2', 'jungiklis', 'U3', 4.08, 0.82, 'A1', 'Prie pagalvės, perjungiklis su U-J1', { sk: 1 }), E('A', 'uosviene', 'U-R1', 'lizdas', 'U3', 3.9, 0.82, 'A6', 'Prie pagalvės: telefonas (USB-C), šildoma antklodė', { sk: 2 }), E('A', 'uosviene', 'U-L3', 'sviestuvas', 'U3', 3.88, 1.42, 'A1', 'Skaitymo bra prie galvūgalio'),
    E('A', 'uosviene', 'U-R2', 'lizdas', 'U3', 1.45, 0.3, 'A6', 'Prie fotelio: toršeras, įkroviklis', { sk: 2 }), E('A', 'uosviene', 'U-R3', 'lizdas', 'U1', 3.56, 1.16, 'A6', 'Už televizoriaus', { sk: 3 }), E('A', 'uosviene', 'U-N1', 'rysys', 'U1', 3.78, 1.16, 'A7', 'Internetas ir TV antena už televizoriaus', { sk: 2 }), E('A', 'uosviene', 'U-R4', 'lizdas', 'U1', 3.16, 0.42, 'A6', 'Komodoje: priedėlis, lempa', { sk: 2 }), E('A', 'uosviene', 'U-R5', 'lizdas', 'U4', 1.2, 0.3, 'A6', 'Už naktinio staliuko: lempa, siurblys', { sk: 2 }),
    E('A', 'uosviene', 'U-L2', 'led', 'U1', 3.56, 2.03, 'A1', 'LED virš televizoriaus, 1,26 m', { il: 1.26 }), E('A', 'uosviene', 'U-L4', 'led', 'U1', 1.64, 2.38, 'A1', 'Spintos vidaus LED, išvadas viršuje', { il: 1.4 }), { id: 'U-L5', v: 'A', k: 'uosviene', tipas: 'led', x: 4.17, y: 3.2, h: 0.1, il: 1.8, gyl: 1, gr: 'A1', pav: 'Naktinė šviesa po lova su judesio jutikliu' },
    /* Miegamasis 1, 2 variantas */
    E('B', 'uosviene', 'U-J2', 'jungiklis', 'U3', 2.28, 0.82, 'A1', 'Prie pagalvės, perjungiklis su U-J1', { sk: 1 }), E('B', 'uosviene', 'U-R1', 'lizdas', 'U3', 2.1, 0.82, 'A6', 'Prie pagalvės: telefonas (USB-C), šildoma antklodė', { sk: 2 }), E('B', 'uosviene', 'U-L3', 'sviestuvas', 'U3', 2.08, 1.42, 'A1', 'Skaitymo bra prie galvūgalio'), E('B', 'uosviene', 'U-R2', 'lizdas', 'U1', 3.72, 0.3, 'A6', 'Už fotelio: toršeras, įkroviklis', { sk: 2 }),
    E('B', 'uosviene', 'U-R3', 'lizdas', 'U1', 2.73, 1.16, 'A6', 'Už televizoriaus', { sk: 3 }), E('B', 'uosviene', 'U-N1', 'rysys', 'U1', 2.95, 1.16, 'A7', 'Internetas ir TV antena už televizoriaus', { sk: 2 }), E('B', 'uosviene', 'U-R4', 'lizdas', 'U1', 2.32, 0.42, 'A6', 'Komodoje: priedėlis, lempa', { sk: 2 }), E('B', 'uosviene', 'U-R5', 'lizdas', 'U3', 2.95, 0.95, 'A6', 'Virš komodos: plaukų džiovintuvas, siurblys', { sk: 2 }),
    E('B', 'uosviene', 'U-L2', 'led', 'U1', 2.73, 2.03, 'A1', 'LED virš televizoriaus, 1,26 m', { il: 1.26 }), { id: 'U-L5', v: 'B', k: 'uosviene', tipas: 'led', x: 4.17, y: 1.4, h: 0.1, il: 1.8, gyl: 1, gr: 'A1', pav: 'Naktinė šviesa po lova su judesio jutikliu' });
  { const eil = B.elektra.map((e) => e.id).filter((x, i, a) => a.indexOf(x) === i); B.elektra.sort((a, b) => eil.indexOf(a.id) - eil.indexOf(b.id)); }

  /* ——— VARIANTAI. Kiekvienas kambarys renkasi savo raidę; įrašai be „v“ tinka visiems variantams ——— */
  B.variantai = {
    virtuve: { A: 'Stalviršis per visą palangę', B: 'Stalas su minkštu suolu', C: 'Palangės baras trims' },
    koridorius: { A: 'Daugiau spintų', B: 'Platesnis takas', C: 'Skalbyklė sieninėje spintoje' },
    uosviene: { A: 'Miegojimo kampas ir svetainė', B: 'Lova kaip sofa', C: 'Lova prie kairės sienos' },
    vonia: { A: 'Dušas ir skalbyklė', B: 'Lieka vonia' }
  };
  B.var = { virtuve: 'A', koridorius: 'A', uosviene: 'A', vonia: 'A' };
  B.visi = { baldai: B.baldai, elektra: B.elektra, inzinerija: B.inzinerija };
  B.tinka = (x) => !x.v || x.v.includes(B.var[x.k]);
  B.parinkti = (o) => { Object.assign(B.var, o); for (const n in B.visi) B[n] = B.visi[n].filter(B.tinka); if (B.zvilgsniaiV) { B.zvilgsniai = {}; for (const k in B.zvilgsniaiV) B.zvilgsniai[k] = B.zvilgsniaiV[k][B.var[k]] || B.zvilgsniaiV[k].A; } };
  /* rinkinys: visi kambariai su ta pačia raide (jei jos nėra, A). Pagal rinkinius kepama šviesa. */
  B.rinkinys = (r) => { const o = {}; for (const k in B.variantai) o[k] = B.variantai[k][r] ? r : 'A'; return o; };
  B.parinkti({});

  /* ——— Pagalbinės geometrijos funkcijos ——— */
  B.sienosRemas = function (id) {
    const w = B.sienos[id], dx = w.q[0] - w.p[0], dy = w.q[1] - w.p[1], L = Math.hypot(dx, dy);
    return { p: w.p, u: [dx / L, dy / L], n: [-dy / L, dx / L], L };
  };
  B.planTaskas = function (id, s, d) {
    const r = B.sienosRemas(id);
    return [r.p[0] + r.u[0] * s + r.n[0] * d, r.p[1] + r.u[1] * s + r.n[1] * d];
  };
  B.auk = (h) => (h === 'H' ? B.LUBOS : h);
  /* Tūris -> plano daugiakampis ir aukščiai */
  B.turis = function (t) {
    const h0 = B.auk(t.h0), h1 = B.auk(t.h1);
    if (t.poly) return { poly: t.poly, h0, h1 };
    if (t.plan) { const [a, b, c, d] = t.plan; return { poly: [[a, b], [c, b], [c, d], [a, d]], h0, h1 }; }
    return { poly: [B.planTaskas(t.siena, t.s0, t.d0), B.planTaskas(t.siena, t.s1, t.d0), B.planTaskas(t.siena, t.s1, t.d1), B.planTaskas(t.siena, t.s0, t.d1)], h0, h1 };
  };
  B.elVieta = function (e) {
    if (e.siena) { const p = B.planTaskas(e.siena, e.s, 0.012); return { x: p[0], y: p[1], h: e.h }; }
    return { x: e.x, y: e.y, h: e.h === undefined ? B.LUBOS - 0.02 : e.h };
  };
  if (typeof module !== 'undefined') module.exports = B;
})(typeof globalThis !== 'undefined' ? globalThis : window);
