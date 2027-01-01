# Buto 3D maketas

Viso buto (salonas, virtuvė, koridorius, miegamasis 1, miegamasis 2, vonios kambarys) maketas su realiais matmenimis ir keliais kiekvieno kambario variantais. Atskiras puslapis, nesusijęs su šios saugyklos asistento programa.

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

Salonas turi septynis variantus (`A`–`G`), miegamasis 2 keturis (`A`–`D`), koridorius tris (`A`–`C`). Kelių variantų baldus galima žymėti kartu, pvz. `v: 'DE'`.

Kiekvieno kambario pasirinktas variantas saugomas atskirai: naršyklėje (`localStorage`, raktas `butas-variantai`) ir artefakto `db` saugykloje (`data/users/<id>/butas/variantai`), kad liktų ir kitame įrenginyje.

**Naujas kambarys.** Visi kambario duomenys viename faile, kaip `js/kambariai-salonas.js` (sienos, angos, baldai, elektra, takai, tekstai, žvilgsniai), baldai atskirame `js/baldai-*.js` faile, bendri baldai `js/baldai-bendri.js`. Įtrauk kambarį į `KAMB` sąrašus (`vaizdas.js`, `sasaja.js`) ir iškepk šviesą. Rakte `svetaine` yra salonas, `uosviene` yra miegamasis 1, `miegamasis` yra miegamasis 2.

## Šviesos kepimas

```sh
bash irankiai/kepti.sh /tmp/kep 2048 6 1 86 "A B C"    # juodraštis
bash irankiai/kepti.sh /tmp/kep 2048 48 3 90 "A B C"   # galutinė kokybė
bash irankiai/kepti.sh /tmp/kep 2048 48 3 90 "A B C" svetaine,miegamasis 72   # tik keli kambariai, 72 taškai metrui
```

Reikia Node, g++ su OpenMP ir Python su Pillow bei NumPy. Vienu metu leisk tik vieną kepimą.

## Testai

```sh
node --test tests/*.test.js
```

## Šaltiniai

Tekstūros ir modeliai pagal CC0: [Poly Haven](https://polyhaven.com) (James Ray Cock, Jenelle van Heerden, Rico Cilliers, colormass). Dalis paimta iš paketo `fitout-assets`. 3D variklis: [three.js](https://threejs.org), MIT.
