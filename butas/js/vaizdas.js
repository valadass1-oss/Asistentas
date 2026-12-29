/* 3D VAIZDAS. BUTAS.vaizdas(THREE, drobė) – sukuria sceną iš duomenų ir grąžina valdiklį sąsajai. */
(function (g) {
  const B = (g.BUTAS = g.BUTAS || {});
  const KAMB = ['virtuve', 'koridorius', 'uosviene', 'vonia'];

  /* Stovėjimo vietos: p – kur stovi, z – į ką žiūri [x, y, aukštis] */
  B.zvilgsniai = {
    virtuve: [{ pav: 'Nuo durų', p: [1.98, 1.95], z: [0.95, 0.1, 1.1] }, { pav: 'Nuo lango', p: [1.12, 0.3], z: [1.25, 2.3, 1.18] }, { pav: 'Stalas', p: [0.86, 1.32], z: [2.3, 0.45, 0.85] }, { pav: 'Darbo zona', p: [1.3, 1.2], z: [0.05, 1.45, 1.15] }],
    koridorius: [{ pav: 'Nuo lauko durų', p: [1.95, 5.2], z: [5.0, 4.95, 1.25] }, { pav: 'Nuo svetainės', p: [4.92, 5.18], z: [1.6, 4.9, 1.2] }, { pav: 'Vartai', p: [2.35, 5.4], z: [1.98, 2.7, 1.3] }, { pav: 'Raktų niša', p: [3.25, 5.4], z: [3.95, 4.42, 1.15] }],
    uosviene: [{ pav: 'Nuo durų', p: [3.12, 4.16], z: [4.1, 0.6, 0.95] }, { pav: 'Nuo lango', p: [4.42, 0.42], z: [3.55, 4.0, 1.0] }, { pav: 'Iš lovos', p: [3.3, 2.5], h: 1.0, z: [4.75, 1.3, 1.1] }, { pav: 'Skaitymo kampas', p: [4.3, 2.55], z: [3.05, 0.35, 0.8] }],
    vonia: [{ pav: 'Nuo durų', p: [1.42, 4.02], z: [0.55, 2.9, 1.0] }, { pav: 'Praustuvas', p: [1.12, 3.95], z: [1.24, 2.5, 1.2] }, { pav: 'Unitazas ir spinta', p: [1.36, 3.05], z: [0.1, 4.0, 1.0] }, { pav: 'Dušas', p: [1.3, 3.75], z: [0.3, 2.75, 1.15] }]
  };
  /* Šviesos scenos: [diena, lubos, LED, jauki] */
  B.scenos = { diena: { pav: 'Diena', v: [1, 0.4, 0.4, 0.3] }, vakaras: { pav: 'Vakaras', v: [0.015, 0.4, 0.9, 1] }, naktis: { pav: 'Naktis', v: [0.01, 0, 0.16, 0] }, darbas: { pav: 'Visos', v: [0.015, 1, 1, 1] } };

  B.vaizdas = async function (THREE, drobe, eiga) {
    const V3 = THREE.Vector3, A = B.lapuAtlasas, W = {}, api = { rezimas: 'viduje', kambarys: 'virtuve', scena: 'diena' };
    const rend = new THREE.WebGLRenderer({ canvas: drobe, antialias: true, powerPreference: 'high-performance' });
    rend.toneMapping = THREE.ACESFilmicToneMapping; rend.setClearColor('#20261E');
    const sc = new THREE.Scene(), kam = new THREE.PerspectiveCamera(70, 1, 0.03, 60); kam.rotation.order = 'YXZ';

    /* ——— tekstūros ——— */
    const krauti = (n, spalva, o) => new Promise((ok, no) => { const im = new Image(); im.onload = () => { const t = new THREE.Texture(im); t.colorSpace = spalva ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = Math.min(8, rend.capabilities.getMaxAnisotropy()); Object.assign(t, o); t.needsUpdate = true; ok(t); }; im.onerror = () => no(new Error('Nepavyko tekstūra')); im.src = 'data:image/webp;base64,' + n; });
    const tk = {}; await Promise.all(Object.keys(B.tekst).map(async (n) => { tk[n] = await krauti(B.tekst[n], !n.endsWith('_n')); })); if (eiga) eiga(0.5);
    const lapai = await Promise.all(B.sviesosLapai.map((s) => krauti(s, false, { wrapS: THREE.ClampToEdgeWrapping, wrapT: THREE.ClampToEdgeWrapping, generateMipmaps: false, minFilter: THREE.LinearFilter, anisotropy: 1 }))); if (eiga) eiga(0.75);
    const baitai = (s) => { const b = atob(s), a = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a; };
    const vieta = new Uint16Array(baitai(B.lapuVietos).buffer), vsv = baitai(B.sviesosVirsunes);
    /* rifliuoto stiklo reljefas */
    const rif = (() => { const n = 32, d = new Uint8Array(n * 4); for (let i = 0; i < n; i++) { const a = Math.cos((i / n) * Math.PI) * 0.75; d.set([(-a * 0.5 + 0.5) * 255, 128, 220, 255], i * 4); } const t = new THREE.DataTexture(d, n, 1); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t; })();

    /* ——— kambarių šviesos būsena ——— */
    const visi = KAMB.concat('bendra'); for (const k of visi) W[k] = { sv: { value: new THREE.Vector4() }, vid: { value: 1 }, dim: { value: 1 }, lo: { value: new V3() }, hi: { value: new V3() }, c: { value: new V3() }, env: null, rt: null, mats: [], vidG: [0, 0, 0, 0] };
    for (const k of KAMB) { const P = B.kambariai[k].grindys, x = P.map((p) => p[0]), y = P.map((p) => p[1]); W[k].lo.value.set(Math.min(...x), 0, Math.min(...y)); W[k].hi.value.set(Math.max(...x), B.LUBOS, Math.max(...y)); }
    W.koridorius.c.value.set(2.9, 1.35, 5.05); W.virtuve.c.value.set(1.2, 1.3, 1.15); W.uosviene.c.value.set(4.3, 1.3, 1.9); W.vonia.c.value.set(1.1, 1.35, 3.4);
    const laikas = { value: 0 };
    const irengti = (m, k, vl) => {
      const w = W[k]; m.customProgramCacheKey = () => (vl ? 'vl' : 'lap'); m.onBeforeCompile = (s) => {
        Object.assign(s.uniforms, { uSv: w.sv, uVid: w.vid, uDim: w.dim, uLo: w.lo, uHi: w.hi, uC: w.c, uL0: { value: lapai[0] }, uL1: { value: lapai[1] }, uL2: { value: lapai[2] }, uL3: { value: lapai[3] } });
        s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nvarying vec3 vPas;\n${vl ? 'attribute vec3 aL0;attribute vec3 aL1;attribute vec3 aL2;attribute vec3 aL3;uniform vec4 uSv;varying vec3 vE;' : 'attribute vec2 lapUv;varying vec2 vLap;'}`)
          .replace('#include <project_vertex>', `#include <project_vertex>\nvPas=(modelMatrix*vec4(transformed,1.)).xyz;${vl ? 'vE=aL0*aL0*uSv.x+aL1*aL1*uSv.y+aL2*aL2*uSv.z+aL3*aL3*uSv.w;' : 'vLap=lapUv;'}`);
        s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vPas;uniform vec4 uSv;uniform float uVid,uDim;uniform vec3 uLo,uHi,uC;${vl ? 'varying vec3 vE;' : 'varying vec2 vLap;uniform sampler2D uL0,uL1,uL2,uL3;'}`)
          .replace('#include <lights_fragment_maps>', `
            ${vl ? 'vec3 E=max(vE,0.);' : 'vec3 a0=texture2D(uL0,vLap).rgb,a1=texture2D(uL1,vLap).rgb,a2=texture2D(uL2,vLap).rgb,a3=texture2D(uL3,vLap).rgb;vec3 E=a0*a0*uSv.x+a1*a1*uSv.y+a2*a2*uSv.z+a3*a3*uSv.w;'}
            E*=vec3(.955,1.,1.075); irradiance+=E*PI;
            #if defined(USE_ENVMAP) && defined(ENVMAP_TYPE_CUBE_UV)
              vec3 rv=reflect(-geometryViewDir,geometryNormal); rv=normalize(mix(rv,geometryNormal,pow4(material.roughness))); rv=transformDirectionByInverseViewMatrix(rv,viewMatrix);
              vec3 kr1=(uHi-vPas)/rv,kr2=(uLo-vPas)/rv,kr=max(kr1,kr2);float tt=min(min(kr.x,kr.y),kr.z);vec3 rb=mix(rv,normalize(vPas+rv*max(tt,0.)-uC),step(0.,tt)*.85);
              float oc=clamp(dot(E,vec3(.3,.6,.1))/max(uVid*.7,1e-4),0.04,1.25);
              radiance+=textureCubeUV(envMap,envMapRotation*rb,material.roughness).rgb*envMapIntensity*mix(oc,1.,metalness*.55);
            #endif`).replace('#include <opaque_fragment>', '#include <opaque_fragment>\ngl_FragColor.rgb*=uDim;');
      }; w.mats.push(m); return m;
    };
    const kesas = new Map(), svyti = [], dangs = [];
    const medz = (n, k, vl) => { const key = n + k + vl; if (kesas.has(key)) return kesas.get(key); const q = B.medziagos[n]; let m;
      if (q.sv) { m = new THREE.MeshBasicMaterial({ color: q.c }); m.userData = { gr: q.sv, k, c: new THREE.Color(q.c) }; svyti.push(m); }
      else if (q.plika) m = new THREE.MeshBasicMaterial({ color: q.c, toneMapped: false });
      else if (q.dangus) { m = new THREE.MeshBasicMaterial({ map: tk[q.t], side: THREE.DoubleSide }); dangs.push(m); }
      else { m = new THREE.MeshStandardMaterial({ color: q.c || '#ffffff', roughness: q.r, metalness: q.me || 0, map: q.t ? tk[q.t] : null, side: q.dvip ? THREE.DoubleSide : THREE.FrontSide });
        if (q.sv2) m.color.multiplyScalar(q.sv2); if (q.n) { m.normalMap = tk[q.n]; m.normalScale.set(q.ns, q.ns); } if (q.skaidru) { m.transparent = true; m.opacity = q.skaidru; m.depthWrite = false; } if (q.rif) { m.normalMap = rif; } if (q.svyti) { m.emissive.set('#fff'); m.emissiveMap = tk[q.t]; m.emissiveIntensity = q.svyti; } irengti(m, k, vl); }
      m.name = n; kesas.set(key, m); return m; };

    /* ——— geometrija ——— */
    let S, saknis, mazgai = {}, tinklai = [], veidr = [];
    const statyti = () => {
      if (saknis) { sc.remove(saknis); saknis.traverse((o) => o.geometry && o.geometry.dispose()); }
      S = B.pastatyti(); saknis = new THREE.Group(); sc.add(saknis); mazgai = {}; tinklai = []; veidr = []; const sul = new Map();
      for (const k of KAMB) W[k].hi.value.y = B.LUBOS;
      for (const j of S.judantys) { const n = new THREE.Group(), p = j.pivot || [0, 0, 0]; n.position.set(...p); n.userData = { j, t: j.pradinis || 0, tikslas: j.pradinis || 0 }; saknis.add(n); mazgai[j.id] = n; }
      for (const G of S.grupes.values()) { const key = [G.k, G.mat, G.mov, G.virs ? 1 : 0, G.vl ? 1 : 0].join('|'); let L = sul.get(key); if (!L) sul.set(key, (L = [])); L.push(G); }
      const sumV = { }; for (const L of sul.values()) { const G0 = L[0], q = B.medziagos[G0.mat], m = q.m || [1, 1]; let n = 0, ni = 0; for (const G of L) { n += G.pos.length / 3; ni += G.idx.length; }
        const pos = new Float32Array(n * 3), nor = new Int8Array(n * 4), uv = new Float32Array(n * 2), idx = n > 65535 ? new Uint32Array(ni) : new Uint16Array(ni), lu = G0.vl ? null : new Uint16Array(n * 2), al = G0.vl ? [0, 1, 2, 3].map(() => new Uint8Array(n * 4)) : null, sr = []; let b = 0, bi = 0; const mz = mazgai[G0.mov], pv = mz ? mz.position : { x: 0, y: 0, z: 0 };
        for (const G of L) { const c = G.pos.length / 3; for (let i = 0; i < c; i++) { const o = b + i; pos[o * 3] = G.pos[i * 3] - pv.x; pos[o * 3 + 1] = G.pos[i * 3 + 1] - pv.y; pos[o * 3 + 2] = G.pos[i * 3 + 2] - pv.z; for (let z = 0; z < 3; z++) nor[o * 4 + z] = Math.round(G.nor[i * 3 + z] * 127); uv[o * 2] = G.uv[i * 2] / (q.rif ? 0.018 : m[0]); uv[o * 2 + 1] = G.uv[i * 2 + 1] / m[1];
            if (G.vl) { const v = G.vlN[i] * 12; for (let z = 0; z < 4; z++) for (let y = 0; y < 3; y++) al[z][o * 4 + y] = vsv[v + z * 3 + y]; } else { const l = G.lap[i] * 5, s = G.st[i * 2], t = G.st[i * 2 + 1], r = vieta[l + 4]; lu[o * 2] = ((vieta[l] + (r ? t * vieta[l + 3] : s * vieta[l + 2])) / A) * 65535; lu[o * 2 + 1] = ((vieta[l + 1] + (r ? s * vieta[l + 2] : t * vieta[l + 3])) / A) * 65535; } }
          for (let i = 0; i < G.idx.length; i++) idx[bi + i] = b + G.idx[i]; sr.push([bi / 3, (bi + G.idx.length) / 3, G.baldas]); b += c; bi += G.idx.length; }
        const ge = new THREE.BufferGeometry(); ge.setAttribute('position', new THREE.BufferAttribute(pos, 3)); ge.setAttribute('normal', new THREE.BufferAttribute(nor, 4, true)); ge.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); if (lu) ge.setAttribute('lapUv', new THREE.BufferAttribute(lu, 2, true)); else al.forEach((a, z) => ge.setAttribute('aL' + z, new THREE.BufferAttribute(a, 4, true))); ge.setIndex(new THREE.BufferAttribute(idx, 1)); ge.computeBoundingSphere();
        const me = new THREE.Mesh(ge, medz(G0.mat, W[G0.k] ? G0.k : 'bendra', G0.vl ? 1 : 0)); me.userData = { k: G0.k, virs: G0.virs, mov: G0.mov, mat: G0.mat, sr }; (mz || saknis).add(me); tinklai.push(me); if (q.skaidru) me.renderOrder = 2; if (q.veid) veidr.push(me);
        if (G0.vl && W[G0.k] && G0.k !== 'bendra') { const s = (sumV[G0.k] = sumV[G0.k] || [0, 0, 0, 0, 0]); for (let i = 0; i < n; i += 3) { for (let z = 0; z < 4; z++) s[z] += (al[z][i * 4 + 1] / 255) ** 2; s[4]++; } } }
      for (const k in sumV) W[k].vidG = [0, 1, 2, 3].map((z) => (sumV[k][z] / sumV[k][4]) * B.sviesosRibos[z]);
      for (const id in mazgai) padetis(mazgai[id]); matomumas(); paruostiVeidrodzius(); if (api.scenosVertes) sviesa(api.scenosVertes); nesvaru();
    };
    const asis = new V3(); const padetis = (n) => { const j = n.userData.j, t = n.userData.t, r = Math.PI / 180, p = j.pivot || [0, 0, 0]; if (j.tipas === 'stalcius') n.position.set(j.kryptis[0] * j.eiga * t, 0, j.kryptis[1] * j.eiga * t); else if (j.tipas === 'versti') { asis.set(...j.asisV); n.quaternion.setFromAxisAngle(asis, j.kampas * t * r); } else n.rotation.y = j.kampas * t * r; };

    /* ——— veidrodžiai: tikras atspindys kambaryje, kuriame stovi ——— */
    const vrt = new THREE.WebGLRenderTarget(512, 512, { type: THREE.HalfFloatType, samples: 4 }), vkam = new THREE.PerspectiveCamera(), vmat = new THREE.Matrix4();
    const vsh = new THREE.ShaderMaterial({ uniforms: { t: { value: vrt.texture }, m: { value: vmat }, c: { value: new THREE.Color() } }, vertexShader: 'uniform mat4 m;varying vec4 q;void main(){vec4 w=modelMatrix*vec4(position,1.);q=m*w;gl_Position=projectionMatrix*viewMatrix*w;}', fragmentShader: 'uniform sampler2D t;uniform vec3 c;varying vec4 q;void main(){gl_FragColor=vec4(texture2DProj(t,q).rgb*c,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' });
    const VEID = []; const paruostiVeidrodzius = () => { VEID.length = 0; const im = (k, mat, id, d, spalva) => { const r = B.siena(id), p = r.t([0, 0, d]), n = r.v([0, 0, 1]), ms = veidr.filter((m) => m.userData.k === k && m.userData.mat === mat); ms.forEach((m) => (m.userData.std = m.material)); if (ms.length) VEID.push({ k, p: new V3(...p), n: new V3(...n), ms, spalva: new THREE.Color(spalva) }); }; im('koridorius', 'veidrodis', 'K1', 0.027, '#EFEDE8'); im('vonia', 'veidrodis', 'N2', 0.147, '#EFEDE8'); im('uosviene', 'bronza', 'U4', 0.604, '#B49470'); };
    const atspindys = () => { for (const v of VEID) { let aktyvus = api.rezimas === 'viduje' && kurYra(kam.position.x, kam.position.z) === v.k && v.ms.every((m) => !m.userData.mov || Math.abs(mazgai[m.userData.mov].userData.t) < 0.01); const d = kam.position.clone().sub(v.p).dot(v.n); if (d < 0.02) aktyvus = false; if (aktyvus) { kam.updateMatrixWorld(); const fr = new THREE.Frustum().setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(kam.projectionMatrix, kam.matrixWorldInverse)); if (!v.ms.some((m) => fr.intersectsObject(m))) aktyvus = false; }
        for (const m of v.ms) m.material = aktyvus ? vsh : m.userData.std; if (!aktyvus) continue;
        const ref = (p) => p.clone().addScaledVector(v.n, -2 * p.clone().sub(v.p).dot(v.n)); const f = new V3(0, 0, -1).applyQuaternion(kam.quaternion).add(kam.position); vkam.position.copy(ref(kam.position)); vkam.up.copy(new V3(0, 1, 0).applyQuaternion(kam.quaternion)).reflect(v.n); vkam.lookAt(ref(f)); vkam.near = kam.near; vkam.far = kam.far; vkam.updateMatrixWorld(); vkam.projectionMatrix.copy(kam.projectionMatrix);
        vmat.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(vkam.projectionMatrix).multiply(vkam.matrixWorldInverse); vsh.uniforms.c.value.copy(v.spalva);
        const pl = new THREE.Plane().setFromNormalAndCoplanarPoint(v.n, v.p).applyMatrix4(vkam.matrixWorldInverse), cp = new THREE.Vector4(pl.normal.x, pl.normal.y, pl.normal.z, pl.constant), P = vkam.projectionMatrix, q = new THREE.Vector4((Math.sign(cp.x) + P.elements[8]) / P.elements[0], (Math.sign(cp.y) + P.elements[9]) / P.elements[5], -1, (1 + P.elements[10]) / P.elements[14]); cp.multiplyScalar(2 / cp.dot(q)); P.elements[2] = cp.x; P.elements[6] = cp.y; P.elements[10] = cp.z + 1 - 0.0005; P.elements[14] = cp.w; vkam.projectionMatrixInverse.copy(P).invert();
        const w = Math.min(1024, Math.round(drobe.width * 0.6)), h = Math.min(1536, Math.round(drobe.height * 0.6)); if (vrt.width !== w || vrt.height !== h) vrt.setSize(w, h); v.ms.forEach((m) => (m.visible = false)); const tm = rend.toneMapping; rend.toneMapping = THREE.NoToneMapping; rend.setRenderTarget(vrt); rend.clear(); rend.render(sc, vkam); rend.setRenderTarget(null); rend.toneMapping = tm; v.ms.forEach((m) => (m.visible = true)); } };

    /* ——— atspindžių aplinka kiekvienam kambariui ——— */
    const pm = new THREE.PMREMGenerator(rend), kub = new THREE.WebGLCubeRenderTarget(128, { type: THREE.HalfFloatType, generateMipmaps: false }), kubK = new THREE.CubeCamera(0.05, 30, kub);
    const aplinka = (k) => { const w = W[k], tm = rend.toneMapping, d = w.dim.value, sl = matomumasLaikinas(); w.dim.value = 1; rend.toneMapping = THREE.NoToneMapping; kubK.position.copy(w.c.value); kubK.update(rend, sc); rend.toneMapping = tm; w.dim.value = d; sl(); const r = pm.fromCubemap(kub.texture); if (w.rt) w.rt.dispose(); w.rt = r; for (const m of w.mats) { if (!m.envMap) m.needsUpdate = true; m.envMap = r.texture; } w.svarus = true; };
    const matomumasLaikinas = () => { const s = tinklai.map((m) => m.visible); tinklai.forEach((m) => (m.visible = true)); return () => tinklai.forEach((m, i) => (m.visible = s[i])); };

    /* ——— šviesa ir ryškumas ——— */
    let eksp = 1, ekspT = 1;
    const sviesa = (v) => { api.scenosVertes = v; const R = B.sviesosRibos; for (const k of visi) { const w = W[k], u = v.slice(); if ((k === 'koridorius' || k === 'vonia') && v[0] > 0.5) { u[1] = Math.max(u[1], 0.75); } w.verte = u; w.sv.value.set(u[0] * R[0], u[1] * R[1], u[2] * R[2], u[3] * R[3]); w.vid.value = Math.max(0.004, w.vidG[0] * u[0] + w.vidG[1] * u[1] + w.vidG[2] * u[2] + w.vidG[3] * u[3]); w.svarus = false; }
      for (const m of svyti) { const u = (W[m.userData.k] || W.bendra).verte[m.userData.gr]; m.color.copy(m.userData.c).multiplyScalar(0.25 + 5.5 * u); } for (const m of dangs) { const d = v[0]; m.color.setRGB(0.012 + 3.1 * d, 0.018 + 3.1 * d, 0.04 + 3.1 * d); } ekspozicija(); nesvaru(); };
    const ekspozicija = () => { const kk = api.rezimas === 'viduje' ? [kurYra(kam.position.x, kam.position.z) || api.kambarys] : api.kambarys === 'butas' ? KAMB : [api.kambarys]; let a = 0; for (const k of kk) a += Math.log((W[k] || W.virtuve).vid.value); a = Math.exp(a / kk.length); const tams = Math.max(0, 1 - (api.scenosVertes || [1, 1, 1, 1]).reduce((x, y) => x + y, 0) * 2.2); ekspT = ((kk.length === 1 && kk[0] === 'uosviene' ? 0.6 : 0.47) / Math.pow(Math.max(a, 0.02), 0.8)) * (1 - 0.55 * tams); };

    /* ——— matomumas ——— */
    api.rodytiVirsutines = false; const zonos = () => { for (const k of KAMB) W[k].dim.value = api.rezimas === 'virsus' && api.kambarys !== 'butas' && api.kambarys !== k ? 0.22 : 1; };
    const matomumas = () => { const v = api.rezimas === 'virsus', vienas = v && api.kambarys !== 'butas' && !api.plokscias; for (const m of tinklai) { const u = m.userData; m.visible = !(v && ((u.virs && !api.rodytiVirsutines) || u.mat === 'lubos' || u.mat === 'dangus')) && !(!v && u.mat === 'virsus') && !(vienas && u.k !== api.kambarys); } zonos(); };

    /* ——— kur galima stovėti ——— */
    const G = B._geo; let kl, sn; const kliutys = () => { kl = G.turiai().filter((t) => t.h0 < 1.2 && t.h1 > 0.12 && !t.b.plokscias).map((t) => t.poly); sn = G.sienuAtkarpos(); for (const d of B.durys) if (!d.pradinis) { const n = mazgai[d.id]; if (n && n.userData.tikslas < 0.5) kl.push(G.varcia(d.vyris, d.sk, d.nuo, 0.02)); } };
    const laisva = (x, y) => { if (!kurYra(x, y, 0.2)) return false; const p = [x, y]; for (const s of sn) if (G.ikiAtkarpos(p, s[0], s[1]) < 0.17) return false; for (const k of kl) if (G.ikiPoly(p, k) < 0.13) return false; return true; };
    const kurYra = (x, y, t) => { for (const k of KAMB) if (G.taskasViduj([x, y], B.kambariai[k].grindys)) return k; if (t) for (const a of B.angos) if (a.tipas === 'durys' && a.pora) { const p = B.planTaskas(a.siena, (a.s0 + a.s1) / 2, -a.storis / 2); if (Math.hypot(p[0] - x, p[1] - y) < 0.4) return B.sienos[a.siena].k; } return null; };

    /* ——— kamera ——— */
    const viduje = { x: 2, y: 2, h: 1.55, yaw: 0, pit: 0, fov: 0 }, virsus = { x: 2.5, y: 2.8, r: 9, az: 0, po: 0.5 }; let anim = null, klav = {}, lazda = [0, 0];
    api.viduje = viduje; api.virsus = virsus;
    const kampai = (p, h, z) => { const dx = z[0] - p[0], dz = z[1] - p[1], dh = z[2] - h; return [Math.atan2(-dx, -dz), Math.atan2(dh, Math.hypot(dx, dz))]; };
    const taikyti = () => { const as = drobe.clientWidth / Math.max(1, drobe.clientHeight); kam.aspect = as; if (api.rezimas === 'viduje') { const hf = as < 1 ? 58 : 78; let vf = (2 * Math.atan(Math.tan((hf * Math.PI) / 360) / as) * 180) / Math.PI; vf = Math.min(as < 1 ? 84 : 66, Math.max(50, vf)) - viduje.fov; kam.fov = vf; kam.near = 0.03; kam.position.set(viduje.x, viduje.h, viduje.y); kam.rotation.set(viduje.pit, viduje.yaw, 0); }
      else { kam.fov = 26; kam.near = 0.5; const v = virsus, s = Math.sin(v.po), c = Math.cos(v.po); kam.position.set(v.x + v.r * s * Math.sin(v.az), v.r * c, v.y + v.r * s * Math.cos(v.az)); kam.rotation.set(-(Math.PI / 2 - v.po), v.az, 0); } kam.updateProjectionMatrix(); kam.updateMatrixWorld(); };
    const eiti = (i, tikslas, ms) => { const pr = Object.assign({}, i); if ('yaw' in tikslas) { let d = tikslas.yaw - pr.yaw; tikslas.yaw = pr.yaw + Math.atan2(Math.sin(d), Math.cos(d)); } if ('az' in tikslas) { let d = tikslas.az - pr.az; tikslas.az = pr.az + Math.atan2(Math.sin(d), Math.cos(d)); } anim = { i, pr, tikslas, t0: performance.now(), ms: matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : ms || 700 }; nesvaru(); };
    api.zvilgsnis = (k, n, staiga) => { const q = B.zvilgsniai[k][n || 0], h = q.h || 1.55, a = kampai(q.p, h, q.z), t = { x: q.p[0], y: q.p[1], h, yaw: a[0], pit: a[1], fov: 0 }; api.kambarys = k; if (staiga) { Object.assign(viduje, t); anim = null; } else eiti(viduje, t, 900); zonos(); ekspozicija(); nesvaru(); };
    api.rezimasI = (r, k) => { if (k) api.kambarys = k; if (r === 'viduje' && api.kambarys === 'butas') api.kambarys = 'koridorius'; const buvo = api.rezimas; api.rezimas = r; matomumas(); if (r === 'viduje') api.zvilgsnis(api.kambarys, 0, buvo !== r); else { const t = kadras(api.kambarys, api.plokscias); if (buvo !== r) Object.assign(virsus, t); else eiti(virsus, t, 700); } ekspozicija(); eksp = buvo !== r ? ekspT : eksp; nesvaru(); };
    const kadras = (k, plok) => { let lo, hi; if (k === 'butas') { lo = [-0.25, -0.3]; hi = [5.3, 5.8]; } else { const P = B.kambariai[k].grindys, x = P.map((p) => p[0]), y = P.map((p) => p[1]); lo = [Math.min(...x) - 0.18, Math.min(...y) - 0.18]; hi = [Math.max(...x) + 0.18, Math.max(...y) + 0.18]; if (k === 'koridorius') lo[0] = 1.0; }
      const as = drobe.clientWidth / Math.max(1, drobe.clientHeight), vis = api.laisvasAukstis || 0.8, tv = Math.tan((13 * Math.PI) / 180), w = hi[0] - lo[0], d = hi[1] - lo[1]; const po = plok ? 0.001 : k === 'butas' ? 0.33 : 0.52, r = Math.max(w / 2 / (tv * as), (d * Math.cos(po) / 2 + B.LUBOS * Math.sin(po) / 2) / (tv * vis)) * 1.06 + B.LUBOS; return { x: (lo[0] + hi[0]) / 2, y: (lo[1] + hi[1]) / 2 + (plok ? 0 : -B.LUBOS * 0.5 * Math.tan(po)) + (innerWidth < 900 ? 0.004 * r : 0), r, az: 0, po }; };
    api.kadras = () => { matomumas(); eiti(virsus, kadras(api.kambarys, api.plokscias), 600); };

    /* ——— judančios dalys ——— */
    api.perjungti = (ids, bus) => { for (const id of ids) { const n = mazgai[id]; if (n) n.userData.tikslas = bus; } kliutys(); nesvaru(); };
    api.dalys = (baldas) => S.judantys.filter((j) => j.baldas === baldas && !(baldas !== 'u-spinta' ? false : j.grupe === 2)).map((j) => j.id);
    api.atviras = (baldas) => api.dalys(baldas).some((id) => mazgai[id].userData.tikslas > 0.5);
    api.visos = (bus) => { api.perjungti(S.judantys.filter((j) => j.tipas !== 'durys' && j.grupe !== 2).map((j) => j.id), bus ? 1 : 0); };
    api.lubos = (h) => { B.LUBOS = h; const bus = {}; for (const id in mazgai) bus[id] = mazgai[id].userData.t; statyti(); for (const id in mazgai) if (bus[id] !== undefined) { mazgai[id].userData.t = mazgai[id].userData.tikslas = Math.round(bus[id]); padetis(mazgai[id]); } kliutys(); };

    /* ——— paspaudimas ——— */
    const sp = new THREE.Raycaster(); api.paspausta = (x, y) => { sp.setFromCamera(new THREE.Vector2((x / drobe.clientWidth) * 2 - 1, -(y / drobe.clientHeight) * 2 + 1), kam); const h = sp.intersectObjects(tinklai.filter((m) => m.visible && !['uzuolaida', 'dangus', 'virsus'].includes(m.userData.mat)), false)[0]; if (!h) return null; const r = h.object.userData.sr.find((s) => h.faceIndex >= s[0] && h.faceIndex < s[1]); return { baldas: r && r[2], k: h.object.userData.k, mov: h.object.userData.mov, taskas: [h.point.x, h.point.z, h.point.y], grindys: h.point.y < 0.05 && h.face.normal.y > 0.5 }; };
    api.eitiI = (x, y) => { kliutys(); let t = [x, y]; if (!laisva(x, y)) { let ge = null, gd = 0.55; for (let a = -0.5; a <= 0.5; a += 0.05) for (let b = -0.5; b <= 0.5; b += 0.05) { const d = Math.hypot(a, b); if (d < gd && laisva(x + a, y + b)) { gd = d; ge = [x + a, y + b]; } } if (!ge) return false; t = ge; } eiti(viduje, { x: t[0], y: t[1], h: 1.55 }, 350 + 350 * Math.hypot(t[0] - viduje.x, t[1] - viduje.y)); const k = kurYra(t[0], t[1], 1); if (k && k !== api.kambarys) { api.kambarys = k; if (api.naujasKambarys) api.naujasKambarys(k); } return true; };

    /* ——— projekcija žymoms ——— */
    const pv = new V3(); api.projekcija = (x, y, h) => { pv.set(x, h, y).applyMatrix4(kam.matrixWorldInverse); if (pv.z > -0.08) return null; pv.applyMatrix4(kam.projectionMatrix); if (Math.abs(pv.x) > 1.02 || Math.abs(pv.y) > 1.02) return null; return [(pv.x * 0.5 + 0.5) * drobe.clientWidth, (-pv.y * 0.5 + 0.5) * drobe.clientHeight]; };
    api.matoma = (x, y, h) => { const o = kam.position, d = new V3(x, h, y).sub(o), l = d.length(); sp.set(o, d.normalize()); sp.far = l - 0.06; const r = sp.intersectObjects(tinklai.filter((m) => m.visible && !['uzuolaida', 'stiklas', 'rifliuotas'].includes(m.userData.mat)), false).length === 0; sp.far = Infinity; return r; };
    /* pasukti kamerą į tašką taip, kad jis liktų virš kortelės */
    const matomaNuo = (o, p) => { const d = new V3(p[0], p[2], p[1]).sub(o), l = d.length(); sp.set(o, d.normalize()); sp.far = l - 0.08; const r = sp.intersectObjects(tinklai.filter((m) => m.visible && !['uzuolaida', 'stiklas', 'rifliuotas'].includes(m.userData.mat)), false).length === 0; sp.far = Infinity; return r; };
    api.ziureti = (p, k) => { const kelti = innerWidth < 900 ? 0.24 : 0; if (api.rezimas === 'virsus') { eiti(virsus, { x: p[0], y: p[1] + kelti * 2 * virsus.r * Math.tan((13 * Math.PI) / 180) }, 600); return; }
      let v = [viduje.x, viduje.y, viduje.h], ge = null; const kand = [{ p: [viduje.x, viduje.y], h: viduje.h }].concat(B.zvilgsniai[k]); kand.forEach((z, i) => { if (i === 0 && kurYra(viduje.x, viduje.y) !== k) return; const h = z.h || 1.55, d = Math.hypot(z.p[0] - p[0], z.p[1] - p[1]), m = matomaNuo(new V3(z.p[0], h, z.p[1]), p); const s = (m ? 0 : 5) + Math.abs(d - 1.5) + (d < 0.6 ? 2 : 0) - (i === 0 ? 0.3 : 0); if (!ge || s < ge.s) ge = { s, z, h, i }; }); v = [ge.z.p[0], ge.z.p[1], ge.h]; const a = kampai(v, v[2], p); eiti(viduje, { x: v[0], y: v[1], h: v[2], yaw: a[0], pit: Math.max(-1.3, a[1] - (kelti * kam.fov * Math.PI) / 180), fov: 0 }, 800); return ge.i - 1; };
    /* linijos: [[x,y,h],[x,y,h]] poromis */
    const linG = {}; api.linijos = (sluoksnis, poros, spalva) => { const s = linG[sluoksnis]; if (s) { sc.remove(s); s.geometry.dispose(); s.material.dispose(); delete linG[sluoksnis]; } if (poros && poros.length) { const P = []; const st = 0.007; for (const [a, b, pl] of poros) { const p = new V3(a[0], a[2], a[1]), q = new V3(b[0], b[2], b[1]), d = q.clone().sub(p).normalize(), n = Math.abs(d.y) > 0.9 ? new V3(1, 0, 0) : new V3(-d.z, 0, d.x), up = new V3().crossVectors(d, n), w = pl || st; for (const v of [n, up]) { const o = v.clone().multiplyScalar(w), t = [p.clone().add(o), p.clone().sub(o), q.clone().sub(o), q.clone().add(o)]; for (const i of [0, 1, 2, 0, 2, 3]) P.push(t[i].x, t[i].y, t[i].z); } } const ge = new THREE.BufferGeometry(); ge.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); const m = new THREE.Mesh(ge, new THREE.MeshBasicMaterial({ color: spalva, side: THREE.DoubleSide, depthTest: false, transparent: true, opacity: 0.92, toneMapped: false })); m.renderOrder = 9; m.frustumCulled = false; sc.add(m); linG[sluoksnis] = m; } nesvaru(); };

    /* ——— valdymas ——— */
    const zm = new Map(); let judeta = 0, gr = null, inerc = [0, 0];
    drobe.addEventListener('pointerdown', (e) => { drobe.setPointerCapture(e.pointerId); zm.set(e.pointerId, [e.clientX, e.clientY]); if (zm.size === 1) judeta = 0; anim = anim && api.rezimas === 'virsus' ? null : anim; inerc = [0, 0]; gr = null; });
    drobe.addEventListener('pointermove', (e) => { const p = zm.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; judeta += Math.abs(dx) + Math.abs(dy); zm.set(e.pointerId, [e.clientX, e.clientY]);
      const T = [...zm.values()]; if (T.length === 2) { const d = Math.hypot(T[0][0] - T[1][0], T[0][1] - T[1][1]), c = [(T[0][0] + T[1][0]) / 2, (T[0][1] + T[1][1]) / 2]; if (gr) { if (api.rezimas === 'viduje') viduje.fov = Math.max(-6, Math.min(42, viduje.fov + (d - gr.d) * 0.12)); else { virsus.r = Math.max(3, Math.min(26, (virsus.r * gr.d) / d)); slinkti(c[0] - gr.c[0], c[1] - gr.c[1]); const kp = Math.atan2(T[0][1] - T[1][1], T[0][0] - T[1][0]); if (gr.kp !== undefined) { let dk = kp - gr.kp; dk = Math.atan2(Math.sin(dk), Math.cos(dk)); virsus.az += dk; } gr.kp = kp; } } gr = { d, c, kp: gr && gr.kp }; }
      else if (api.rezimas === 'viduje') { const k = (kam.fov * Math.PI) / 180 / drobe.clientHeight; viduje.yaw += dx * k * 1.15; viduje.pit = Math.max(-1.3, Math.min(1.3, viduje.pit + dy * k * 1.15)); inerc = [dx * k, dy * k]; if (anim) { delete anim.tikslas.yaw; delete anim.tikslas.pit; } }
      else if (e.buttons === 2 || e.shiftKey || api.plokscias) slinkti(dx, dy); else { virsus.az -= dx * 0.006; virsus.po = Math.max(0.001, Math.min(1.25, virsus.po - dy * 0.005)); } nesvaru(); });
    const slinkti = (dx, dy) => { const m = (2 * virsus.r * Math.tan((13 * Math.PI) / 180)) / drobe.clientHeight, c = Math.cos(virsus.az), s = Math.sin(virsus.az); const a = -dx * m, b = -dy * m; virsus.x = Math.max(-1, Math.min(6.5, virsus.x + a * c + b * s)); virsus.y = Math.max(-1, Math.min(6.8, virsus.y - a * s + b * c)); };
    const pabaiga = (e) => { if (!zm.delete(e.pointerId)) return; gr = null; if (e.type === 'pointerup' && zm.size === 0 && judeta < 9 && api.bakst) { const r = drobe.getBoundingClientRect(); api.bakst(e.clientX - r.left, e.clientY - r.top); } nesvaru(); }; drobe.addEventListener('pointerup', pabaiga); drobe.addEventListener('pointercancel', pabaiga);
    drobe.addEventListener('wheel', (e) => { e.preventDefault(); if (api.rezimas === 'viduje') viduje.fov = Math.max(-6, Math.min(42, viduje.fov - e.deltaY * 0.03)); else virsus.r = Math.max(3, Math.min(26, virsus.r * Math.exp(e.deltaY * 0.0012))); nesvaru(); }, { passive: false }); drobe.addEventListener('contextmenu', (e) => e.preventDefault());
    addEventListener('keydown', (e) => { if (/INPUT|TEXTAREA|SELECT/.test((e.target && e.target.tagName) || '')) return; const k = e.key.toLowerCase(); if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k) && document.activeElement === drobe) { klav[k] = 1; e.preventDefault(); nesvaru(); } }); addEventListener('keyup', (e) => { delete klav[e.key.toLowerCase()]; }); addEventListener('blur', () => (klav = {}));
    api.lazda = (x, y) => { lazda = [x, y]; if (x || y) { kliutys(); nesvaru(); } };

    /* ——— piešimo ciklas: tik kai kas nors keičiasi ——— */
    let svarus = false, pask = 0, W0 = 0, H0 = 0, dpr = Math.min(g.devicePixelRatio || 1, 2), leti = 0; const nesvaru = () => { svarus = false; }; api.nesvaru = nesvaru; api.dydis = () => { W0 = 0; nesvaru(); };
    const ciklas = (t) => { requestAnimationFrame(ciklas); const dt = Math.min(0.05, (t - pask) / 1000 || 0.016); pask = t; if (document.hidden) return;
      const cw = drobe.clientWidth, ch = drobe.clientHeight; if (cw !== W0 || ch !== H0) { W0 = cw; H0 = ch; rend.setPixelRatio(dpr); rend.setSize(cw, ch, false); svarus = false; }
      let juda = false;
      if (anim) { const k = Math.min(1, (performance.now() - anim.t0) / anim.ms), e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; for (const n in anim.tikslas) anim.i[n] = anim.pr[n] + (anim.tikslas[n] - anim.pr[n]) * e; juda = true; if (k >= 1) { anim = null; if (api.sustojo) api.sustojo(); } }
      for (const id in mazgai) { const u = mazgai[id].userData; if (u.t !== u.tikslas) { const d = Math.sign(u.tikslas - u.t) * dt * 1.7; u.t = Math.abs(u.tikslas - u.t) <= Math.abs(d) ? u.tikslas : u.t + d; const s = u.t, e = s * s * (3 - 2 * s), tt = u.t; u.t = e; padetis(mazgai[id]); u.t = tt; juda = true; } }
      if (api.rezimas === 'viduje') { const f = (klav.w || klav.arrowup ? 1 : 0) - (klav.s || klav.arrowdown ? 1 : 0) - lazda[1], s = (klav.d ? 1 : 0) - (klav.a ? 1 : 0) + lazda[0], r = (klav.arrowleft ? 1 : 0) - (klav.arrowright ? 1 : 0); if (r) { viduje.yaw += r * dt * 1.6; juda = true; } if (f || s) { if (anim) anim = null; const v = 1.25 * dt, c = Math.cos(viduje.yaw), q = Math.sin(viduje.yaw), dx = (-q * f + c * s) * v, dy = (-c * f - q * s) * v; if (laisva(viduje.x + dx, viduje.y)) viduje.x += dx; if (laisva(viduje.x, viduje.y + dy)) viduje.y += dy; viduje.h += (1.55 - viduje.h) * Math.min(1, dt * 5); juda = true; const k = kurYra(viduje.x, viduje.y, 1); if (k && k !== api.kambarys) { api.kambarys = k; ekspozicija(); if (api.naujasKambarys) api.naujasKambarys(k); } }
        if (!zm.size && (Math.abs(inerc[0]) > 1e-4 || Math.abs(inerc[1]) > 1e-4)) { viduje.yaw += inerc[0]; viduje.pit = Math.max(-1.3, Math.min(1.3, viduje.pit + inerc[1])); inerc = inerc.map((x) => x * 0.9); juda = true; } }
      if (juda) ekspozicija(); if (Math.abs(eksp - ekspT) > 0.002 * ekspT) { eksp += (ekspT - eksp) * Math.min(1, dt * 5); juda = true; }
      const kr = kurYra(kam.position.x, kam.position.z); const rk = api.rezimas === 'viduje' ? [kr || api.kambarys] : KAMB; if (!juda) for (const k of rk.concat(KAMB)) if (W[k] && !W[k].svarus) { aplinka(k); svarus = false; break; }
      if (juda || !svarus) { svarus = true; taikyti(); rend.toneMappingExposure = eksp; atspindys(); rend.render(sc, kam); if (api.pokadro) api.pokadro(); api.kadrai = (api.kadrai || 0) + 1;
        if (juda && dt > 0.045) { if (++leti > 40 && dpr > 1) { dpr = Math.max(1, dpr - 0.35); leti = 0; W0 = 0; } } else leti = Math.max(0, leti - 1); } };
    /* pradžia */
    statyti(); kliutys(); sviesa(B.scenos.diena.v.slice()); taikyti(); for (const k of KAMB) aplinka(k); for (const k of KAMB) aplinka(k); ekspozicija(); eksp = ekspT; if (eiga) eiga(1);
    drobe.addEventListener('webglcontextlost', (e) => { e.preventDefault(); if (api.praradome) api.praradome(); });
    Object.assign(api, { sviesa, matomumas: () => { matomumas(); nesvaru(); }, kurYra, rend, info: () => ({ kvietimai: rend.info.render.calls, trikampiai: rend.info.render.triangles }), S: () => S, tonas: (n) => { rend.toneMapping = n; for (const m of kesas.values()) m.needsUpdate = true; nesvaru(); }, pasiruose: () => KAMB.every((k) => W[k].svarus) && svarus && !anim });
    requestAnimationFrame(ciklas); return api;
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);
