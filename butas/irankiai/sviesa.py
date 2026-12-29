"""Apskaičiuotą šviesą paverčia į js/sviesa.js: python3 sviesa.py <isvestis.bin> <js/sviesa.js> [kokybė]"""
import sys, io, base64, json, numpy as np
from PIL import Image
a = np.fromfile(sys.argv[1], dtype='<f4'); A, nv = np.frombuffer(a[:2].tobytes(), '<i4'); q = int(sys.argv[3]) if len(sys.argv) > 3 else 84
L = a[2:2+A*A*12].reshape(A, A, 4, 3); V = a[2+A*A*12:].reshape(nv, 4, 3); R = []; J = []; vb = np.zeros((nv, 4, 3), np.uint8)
for g in range(4):
    x = L[:, :, g]; m = x.max(2); r = float(np.percentile(m[m > 0], 99.7)); r = min(r, 14.0); R.append(round(r, 4))
    e = (np.sqrt(np.clip(x/r, 0, 1))*255+.5).astype(np.uint8); b = io.BytesIO(); Image.fromarray(e[::-1]).save(b, 'webp', quality=q, method=6); J.append(base64.b64encode(b.getvalue()).decode())
    vb[:, g] = (np.sqrt(np.clip(V[:, g]/r, 0, 1))*255+.5).astype(np.uint8); print('grupė', g, 'riba', round(r, 3), 'vid', x[m > 0].mean(0).round(3), 'KB', len(J[-1])//1024)
with open(sys.argv[2], 'w') as o:
    o.write('/* Iš anksto apskaičiuota šviesa: 4 grupės (diena, lubos, LED, jauki). Sugeneruota: irankiai/kepimas.cpp ir irankiai/sviesa.py */\n(function(g){const B=g.BUTAS=g.BUTAS||{};B.sviesosRibos='+json.dumps(R)+';B.sviesosLapai=['+',\n'.join('"'+j+'"' for j in J)+'];B.sviesosVirsunes="'+base64.b64encode(vb.tobytes()).decode()+'";})(typeof globalThis!=="undefined"?globalThis:window);\n')
