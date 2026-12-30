/* MEDŽIAGOS. c – atspalvis, t – tekstūra, m – kiek metrų užima viena tekstūros plytelė [plotis, aukštis],
   n – reljefas, ns – jo stiprumas, r – šiurkštumas, me – metališkumas, sv – šviesos grandinė (švyti pats),
   perm – ar praleidžia šviesą skaičiavime, dvip – matoma iš abiejų pusių. Pakeitus čia, keičiasi visas butas. */
(function (g) {
  const B = (g.BUTAS = g.BUTAS || {});
  B.medziagos = {
    siena: { t: 'siena', m: [2.4, 2.4], n: 'tinkas_n', ns: 0.35, r: 0.94, pav: 'Kalkiniai dažai, šilta smėlio' },
    molis: { t: 'molis', m: [1.8, 1.8], n: 'tinkas_n', ns: 0.45, r: 0.92, pav: 'Kalkiniai dažai, degtas molis' },
    lubos: { c: '#F1E9DC', r: 0.96 }, angokrastis: { c: '#EFE6D8', r: 0.9 }, virsus: { c: '#4B5344', r: 1, plika: 1 }, virsusA: { c: '#CDBFA6', r: 1, plika: 1 }, virsusO: { c: '#B08A5E', r: 1, plika: 1 }, pagrindas: { c: '#191C16', r: 1, plika: 1 },
    grindys: { t: 'grindys', m: [1.92, 1.92], n: 'grindys_n', ns: 0.5, r: 0.42, pav: 'Ąžuolo eglutė 12 × 48 cm' },
    teracas: { t: 'teracas', m: [0.9, 0.9], r: 0.28, pav: 'Teracas, kreminis su molio trupiniais' },
    azuolas: { t: 'azuolas', c: '#F6F0E8', m: [0.85, 0.95], n: 'azuolas_n', ns: 0.35, r: 0.55, pav: 'Medaus ąžuolas' },
    riesutas: { t: 'riesutas', m: [1.3, 1.3], n: 'azuolas_n', ns: 0.3, r: 0.45, pav: 'Riešutas' },
    juosteles: { t: 'juosteles', m: [0.12, 0.9], n: 'juosteles_n', ns: 1, r: 0.55, pav: 'Ąžuolo juostelės' },
    zalia: { c: '#4E5A45', r: 0.62, pav: 'Alyvų žalia, matinė' }, aviza: { c: '#D8CAB3', r: 0.66, pav: 'Avižų, matinė' },
    durys: { c: '#E4D9C6', r: 0.6 }, korpusas: { c: '#DCCFBA', r: 0.75 }, balta: { c: '#F2EEE6', r: 0.32 }, baltaM: { c: '#EFE9DE', r: 0.6 },
    keramika: { c: '#F7F4EE', r: 0.1 }, juoda: { c: '#262522', r: 0.42 }, juodasStiklas: { c: '#151615', r: 0.06 },
    plienas: { c: '#C9C7C1', r: 0.3, me: 1 }, misinga: { c: '#C9AE80', r: 0.3, me: 1, pav: 'Šlifuotas žalvaris' },
    plyteles: { t: 'plyteles', m: [0.72, 1.08], n: 'plyteles_n', ns: 0.8, r: 0.16, pav: 'Rankų darbo glazūra 6 × 18 cm, grietinėlės' },
    plytelesM: { t: 'plyteles', c: '#C48A70', m: [0.72, 1.08], n: 'plyteles_n', ns: 0.8, r: 0.16, pav: 'Rankų darbo glazūra 6 × 18 cm, molio' },
    stiklas: { c: '#DDE8E2', r: 0.02, skaidru: 0.14, perm: 1, dvip: 1 }, rifliuotas: { c: '#E9EEE6', r: 0.25, skaidru: 0.5, perm: 1, dvip: 1, rif: 1 },
    veidrodis: { c: '#EDEBE6', r: 0.02, me: 1, veid: 1 }, veidrodis2: { c: '#EDEBE6', r: 0.02, me: 1, veid: 1 }, bronza: { c: '#B99B7C', r: 0.03, me: 1, veid: 1 },
    linas: { t: 'linas', c: '#F1E8DA', m: [0.5, 0.5], n: 'linas_n', ns: 0.8, r: 0.95, sv2: 1.02 }, linasZ: { t: 'linas', c: '#6E7C5F', m: [0.5, 0.5], n: 'linas_n', ns: 0.8, r: 0.95 },
    linasM: { t: 'linas', c: '#B97F64', m: [0.5, 0.5], n: 'linas_n', ns: 0.8, r: 0.95 }, uzuolaida: { t: 'linas', c: '#FBF4E8', m: [0.4, 0.4], r: 1, skaidru: 0.72, perm: 1, dvip: 1, sv2: 1.35 },
    aksomasM: { t: 'vilna', c: '#B57557', m: [0.7, 0.7], n: 'vilna_n', ns: 0.35, r: 0.86 }, aksomasZ: { t: 'vilna', c: '#7F8E6B', m: [0.7, 0.7], n: 'vilna_n', ns: 0.35, r: 0.86 },
    bukle: { t: 'bukle', c: '#FBF1E2', m: [0.34, 0.34], n: 'bukle_n', ns: 1, r: 1, sv2: 1.1 }, kilimas: { t: 'vilna', c: '#DCC7A6', m: [0.6, 0.6], n: 'vilna_n', ns: 1, r: 1 },
    kilimasM: { t: 'vilna', c: '#A9684A', m: [0.6, 0.6], n: 'vilna_n', ns: 1, r: 1 },
    paveikslai: { t: 'paveikslai', m: [1, 1], r: 0.7 }, tv: { t: 'tv', m: [1, 1], r: 0.12, svyti: 0.55 }, dangus: { t: 'dangus', m: [1, 1], r: 1, dangus: 1, perm: 1 },
    'plant-table': { t: 'plant-table', m: [1, 1], r: 0.7, dvip: 1 }, 'decor-vase-ceramic': { t: 'decor-vase-ceramic', m: [1, 1], r: 0.35 }, 'decor-vase-tall': { t: 'decor-vase-tall', m: [1, 1], r: 0.4 },
    popierius: { c: '#F4EDDF', r: 0.9 }, sviesa1: { c: '#FFF1DA', sv: 1 }, sviesa2: { c: '#FFE2B4', sv: 2 }, sviesa3: { c: '#FFDDA8', sv: 3 },
    d1: { c: '#A9634B', r: 0.8 }, d2: { c: '#C9A25E', r: 0.8 }, d3: { c: '#6F7F6A', r: 0.8 }, d4: { c: '#E6D8BF', r: 0.8 }, d5: { c: '#3F4A52', r: 0.8 }, d6: { c: '#8A5A44', r: 0.8 }, lapas: { c: '#5E7A48', r: 0.7, dvip: 1 }
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);
