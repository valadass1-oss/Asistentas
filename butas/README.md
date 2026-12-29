# Buto 3D maketas

Keturių kambarių (virtuvė, koridorius, miegamasis 1, vonios kambarys) maketas su realiais matmenimis ir keliais kiekvieno kambario variantais. Atskiras puslapis, nesusijęs su šios saugyklos asistento programa.

## Peržiūra

Atidaryk aplanką per bet kokį vietinį serverį, pvz. `python3 -m http.server`, ir naršyklėje eik į `index.html`.

## Failai

| Failas | Kas jame |
| --- | --- |
| `js/duomenys.js` | Kambariai, sienos, angos, baldai, elektros taškai, lubų aukštis. Vienintelis matmenų šaltinis. |
| `js/tekstai.js` | Praėjimai, variantų paaiškinimai, rekomendacijos |
| `js/patikra.js` | Susidūrimų, durelių, praėjimų ir elektros patikra |
| `js/statyba.js`, `js/baldai*.js` | Geometrija |
| `js/medziagos.js`, `js/tekst.js`, `js/modeliai.js` | Medžiagos, tekstūros, minkšti baldai ir augalai |
| `js/sviesa/<kambarys>-<variantas>.js` | Iškepta šviesa, kraunama tik parinkus variantą |
| `js/vaizdas.js`, `js/sasaja.js` | 3D vaizdas ir sąsaja |
| `irankiai/` | Šviesos kepimas ir tekstūrų paruošimas |

## Dažniausi pakeitimai

**Lubų aukštis.** Slankiklis makete (Šviesa) arba `H` faile `duomenys.js`. Šviesos perkepti nereikia.

**Baldo matmuo ar vieta.** Pakeisk `duomenys.js`, paleisk testus ir perkepk šviesą. Be perkepimo šešėliai bus ne vietoje.

**Naujas variantas.** Įrašyk raidę į `B.variantai`, baldams, elektrai ir praėjimams nurodyk `v` (pvz. `'AC'`; be `v` galioja visiems), aprašyk `B.sprendimaiV` ir `B.zvilgsniaiV`, nupiešk geometriją ir iškepk.

**Naujas kambarys** (numatyti 3,08 × 5,62 ir 2,46 × 5,62 m). Pridėk kambarį, jo sienas ir angas `duomenys.js`, baldų funkciją atskirame `js/baldai-*.js` faile, įtrauk jį į `KAMB` sąrašus ir iškepk šviesą.

## Šviesos kepimas

```sh
bash irankiai/kepti.sh /tmp/kep 2048 6 1 86 "A B C"    # juodraštis
bash irankiai/kepti.sh /tmp/kep 2048 48 3 90 "A B C"   # galutinė kokybė
```

Reikia Node, g++ su OpenMP ir Python su Pillow bei NumPy. Vienu metu leisk tik vieną kepimą.

## Testai

```sh
node --test tests/*.test.js
```

## Šaltiniai

Tekstūros ir modeliai pagal CC0: [Poly Haven](https://polyhaven.com) (James Ray Cock, Jenelle van Heerden, Rico Cilliers, colormass). Dalis paimta iš paketo `fitout-assets`. 3D variklis: [three.js](https://threejs.org), MIT.
