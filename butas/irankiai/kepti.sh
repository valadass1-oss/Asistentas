#!/bin/sh
# Visa šviesos grandinė: ./kepti.sh <darbinis aplankas> <atlasas> <spinduliai> <atšokimai> <webp kokybė>
set -e; D=$(cd "$(dirname "$0")" && pwd); mkdir -p "$1"
g++ -O3 -march=native -ffast-math -fopenmp "$D/kepimas.cpp" -o "$1/kepimas"
node "$D/eksportas.js" "$1/scena.bin" "$2"; "$1/kepimas" "$1/scena.bin" "$1/sviesa.bin" "$3" "$4"; python3 "$D/sviesa.py" "$1/sviesa.bin" "$D/../js/sviesa.js" "$5"
