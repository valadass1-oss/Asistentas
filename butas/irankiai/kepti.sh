#!/bin/sh
# Visa šviesos grandinė: ./kepti.sh <darbinis aplankas> <atlasas> <spinduliai> <atšokimai> <webp kokybė> [rinkiniai, pvz. "A B C"] [kambariai per kablelį]
set -e; D=$(cd "$(dirname "$0")" && pwd); mkdir -p "$1"
g++ -O3 -march=native -ffast-math -fopenmp "$D/kepimas.cpp" -o "$1/kepimas"
for R in ${6:-A B C}; do
  node "$D/eksportas.js" "$1/$R.bin" "$2" "$R" "$7" "${8:-200}"; "$1/kepimas" "$1/$R.bin" "$1/$R-sviesa.bin" "$3" "$4"; python3 "$D/sviesa.py" "$1/$R-sviesa.bin" "$1/$R.bin.json" "$D/../js/sviesa" "$5"; rm -f "$1/$R-sviesa.bin"
done
