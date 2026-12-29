"""Supakuoja tekstūras ir modelius į js failus (base64), kad makete nereikėtų jokių papildomų užklausų.
python3 pakuoti.py tekst <aplankas su webp> <js išvestis> | modeliai <mdl aplankas> <js išvestis>"""
import sys, json, base64, io, struct, os, numpy as np
from PIL import Image
b64 = lambda b: base64.b64encode(b).decode()
if sys.argv[1] == 'tekst':
    src, out = sys.argv[2:4]; T, V = {}, {}
    for f in sorted(os.listdir(src)):
        n = f[:-5]; raw = open(f'{src}/{f}', 'rb').read(); T[n] = b64(raw)
        if not n.endswith('_n'):
            a = np.asarray(Image.open(io.BytesIO(raw)).convert('RGB')).astype(np.float64)/255; l = np.where(a <= .04045, a/12.92, ((a+.055)/1.055)**2.4); V[n] = [round(float(x), 4) for x in l.mean((0, 1))]
    with open(out, 'w') as o:
        o.write('/* Tekstūros (webp, base64). Sugeneruota: irankiai/teksturos.py ir irankiai/pakuoti.py */\n(function(g){const B=g.BUTAS=g.BUTAS||{};B.tekstVid=Object.assign(B.tekstVid||{},'+json.dumps(V)+');B.tekst=Object.assign(B.tekst||{},{\n')
        o.write(',\n'.join(f'"{k}":"{v}"' for k, v in T.items())); o.write('\n});})(typeof globalThis!=="undefined"?globalThis:window);\n')
else:
    src, out = sys.argv[2:4]; R = {}
    for n, sz in (('plant.table', 512), ('decor.vase-ceramic', 256), ('decor.vase-tall', 256)):
        d = json.load(open(f'{src}/{n}.json')); pr = []
        for p in d['prims']:
            P = np.array(p['pos']).reshape(-1, 3); lo, hi = P.min(0), P.max(0); q = np.round((P-lo)/np.maximum(hi-lo, 1e-9)*65535).astype('<u2'); N = np.round(np.array(p['nor'])*127).astype('i1'); U = np.array(p['uv']).reshape(-1, 2).copy(); U[:, 1] = 1-U[:, 1]; U = np.round(np.clip(U, 0, 1)*65535).astype('<u2')
            pr.append(dict(lo=lo.round(5).tolist(), hi=hi.round(5).tolist(), pos=b64(q.tobytes()), nor=b64(N.tobytes()), uv=b64(U.tobytes()), idx=b64(np.array(p['idx']).astype('<u2').tobytes())))
        im = Image.open(f'{src}/{n}.0.c.webp').convert('RGB').resize((sz, sz), Image.LANCZOS); bf = io.BytesIO(); im.save(bf, 'webp', quality=80)
        a = np.asarray(im).astype(float)/255; R[n] = dict(prims=pr, t=b64(bf.getvalue()), vid=[round(float(x), 4) for x in (a**2.2).mean((0, 1))])
    with open(out, 'w') as o:
        o.write('/* Dekoro modeliai (CC0, Poly Haven: James Ray Cock). Kvantuota geometrija, base64 */\n(function(g){const B=g.BUTAS=g.BUTAS||{};const M='+json.dumps(R)+''';
const by=(s)=>{const b=typeof atob==="function"?atob(s):Buffer.from(s,"base64").toString("binary"),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return a.buffer;};
B.modeliai={};B.tekst=B.tekst||{};B.tekstVid=B.tekstVid||{};for(const n in M){const m=n.replace(".","-");B.tekst[m]=M[n].t;B.tekstVid[m]=M[n].vid;B.modeliai[n]=M[n].prims.map((p)=>{const q=new Uint16Array(by(p.pos)),N=new Int8Array(by(p.nor)),U=new Uint16Array(by(p.uv));return{mat:m,pos:Array.from(q,(v,i)=>p.lo[i%3]+(v/65535)*(p.hi[i%3]-p.lo[i%3])),nor:Array.from(N,(v)=>v/127),uv:Array.from(U,(v)=>v/65535),idx:Array.from(new Uint16Array(by(p.idx)))};});}
})(typeof globalThis!=="undefined"?globalThis:window);
''')
