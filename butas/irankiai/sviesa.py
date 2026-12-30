"""Apskaičiuotą šviesą supjausto pagal kambarius: python3 sviesa.py <isvestis.bin> <scena.bin.json> <js/sviesa aplankas> [kokybė] [visi|tik nauji]"""
import sys, io, os, base64, json, numpy as np
from PIL import Image
a = np.fromfile(sys.argv[1], dtype='<f4'); A, nv = np.frombuffer(a[:2].tobytes(), '<i4'); M = json.load(open(sys.argv[2])); K = sys.argv[3]; q = int(sys.argv[4]) if len(sys.argv) > 4 else 84
L = a[2:2+A*A*12].reshape(A, A, 4, 3); V = a[2+A*A*12:].reshape(nv, 4, 3); os.makedirs(K, exist_ok=True); viso = 0
for k, m in M['kambariai'].items():
    if m['v'] != M['rinkinys'] or k not in M['rasyti']: continue  # šio kambario varianto rinkinyje nėra, jis jau iškeptas su A
    R = []; J = []; vb = np.zeros((m['vl'], 4, 3), np.uint8); S = L[m['y0']:m['y0']+m['h']]; VK = V[m['vl0']:m['vl0']+m['vl']]
    for g in range(4):
        x = S[:, :, g]; t = x.max(2); r = float(np.percentile(t[t > 0], 99.7)) if (t > 0).any() else 1.0; r = max(1e-4, min(r, 14.0)); R.append(round(r, 5))
        e = (np.sqrt(np.clip(x/r, 0, 1))*255+.5).astype(np.uint8); b = io.BytesIO(); Image.fromarray(e[::-1]).save(b, 'webp', quality=q, method=6); J.append(base64.b64encode(b.getvalue()).decode())
        vb[:, g] = (np.sqrt(np.clip(VK[:, g]/r, 0, 1))*255+.5).astype(np.uint8)
    d = dict(W=int(A), H=m['h'], ribos=R, vietos=m['vietos'], virs=base64.b64encode(vb.tobytes()).decode(), lapai=J); f = f"{K}/{k}-{m['v']}.js"
    open(f, 'w').write('/* Iš anksto apskaičiuota šviesa: diena, lubos, LED, jauki. Sugeneruota: irankiai/kepti.sh */\n(function(g){const B=g.BUTAS=g.BUTAS||{},S=B.sviesa=B.sviesa||{};(S.'+k+'=S.'+k+'||{}).'+m['v']+'='+json.dumps(d, separators=(',', ':'))+';})(typeof globalThis!=="undefined"?globalThis:window);\n')
    viso += os.path.getsize(f); print(f, os.path.getsize(f)//1024, 'KB', R)
print('iš viso', viso//1024, 'KB')
