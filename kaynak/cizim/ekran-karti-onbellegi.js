/* KONU: Ekran kartına aynı bilgiyi yeniden göndermez (telefonda çizim hazırlığını hafifletir) */
/* three r128, toplu çizilen her modelde bütün veri adreslerini her karede yeniden bağlar (AVM'de karede ~1450 çağrı).
   Burada son bağlanan hatırlanır, aynısı istenirse ekran kartına gidilmez. Görüntüyü değiştirmez. */
{
  const x = gl.getContext();
  if (x.bindVertexArray && !/[?&]onbelleksiz/.test(location.search)) {
    const AB = x.ARRAY_BUFFER, on = {}, say = n => on[n] = x[n].bind(x), V = new WeakMap(),
      yeni = () => ({b: new Array(16).fill(null), s: new Int32Array(80)});
    let bos = yeni(), v = bos, ist = null, ger = null, uI = x.TEXTURE0, uG = x.TEXTURE0;
    for (const n of['bindBuffer', 'bufferData', 'bufferSubData', 'deleteBuffer', 'bindVertexArray',
      'vertexAttribPointer', 'vertexAttribIPointer', 'activeTexture'])
      say(n);
    /* bağlama isteği bekletilir, gerçekten gerekince yapılır */
    const bagla = () => {if (ger !== ist) {on.bindBuffer(AB, ist); ger = ist}};
    x.bindBuffer = (t, b) => {if (t === AB) ist = b; else on.bindBuffer(t, b)};
    x.bufferData = function(t) {if (t === AB) bagla(); return on.bufferData.apply(null, arguments)};
    x.bufferSubData = function(t) {if (t === AB) bagla(); return on.bufferSubData.apply(null, arguments)};
    x.deleteBuffer = b => {
      if (ist === b) ist = null;
      if (ger === b) ger = null;
      for (let i = 0; i < 16; i++) if (v.b[i] === b) v.b[i] = null;
      on.deleteBuffer(b)
    };
    x.bindVertexArray = a => {
      if (a) {v = V.get(a); if (!v) V.set(a, v = yeni())} else v = bos;
      on.bindVertexArray(a)
    };
    x.vertexAttribPointer = (i, n, t, r, st, of) => {
      const s = v.s, k = i * 5, q = r ? 1: 0;
      if (ist && v.b[i] === ist && s[k] === n && s[k + 1] === t && s[k + 2] === q && s[k + 3] === st && s[k + 4] === of)
        return;
      bagla();
      on.vertexAttribPointer(i, n, t, r, st, of);
      v.b[i] = ist;
      s[k] = n;
      s[k + 1] = t;
      s[k + 2] = q;
      s[k + 3] = st;
      s[k + 4] = of
    };
    x.vertexAttribIPointer = (i, ...a) => {bagla(); v.b[i] = null; on.vertexAttribIPointer(i, ...a)};
    /* doku yuvası da yalnız dokuya dokunulurken seçilir */
    const yuva = () => {if (uG !== uI) {on.activeTexture(uI); uG = uI}};
    x.activeTexture = u => {uI = u};
    for (const n in x)
      if (typeof x[n] == 'function' && /^(bindTexture|tex(Image|SubImage|Storage|Param)|compressedTex|copyTex|generateMipmap|getTexParameter)/.test(n)) {
        const f = x[n];
        x[n] = function() {yuva(); return f.apply(x, arguments)}
      }
    gl.domElement.addEventListener('webglcontextlost', () => {
      bos = v = yeni();
      ist = ger = null;
      uI = uG = x.TEXTURE0
    })
  }
}
/* toplu çizim verisi son gönderilenle aynıysa yeniden gönderilmez */
function veriGonder(a, n) {
  const L = n * a.itemSize, A = a.array;
  let s = a.son;
  if (!s || s.length != A.length) {s = a.son = new Float32Array(A.length); a.sonL = -1}
  let i = 0;
  if (L <= a.sonL) while (i < L && s[i] === A[i]) i++;
  if (i === L && L <= a.sonL) return;
  s.set(L == A.length ? A: A.subarray(0, L));
  a.sonL = L;
  a.updateRange.count = L;
  a.needsUpdate = true
}
/* yeri değişmeyen nesnenin yeri her karede yeniden hesaplanmaz */
{
  const O = THREE.Object3D.prototype, f = O.updateMatrix;
  O.updateMatrix = function() {
    const p = this.position, q = this.quaternion, k = this.scale;
    let c = this._yer;
    if (!c) c = this._yer = {p: null, a: new Float64Array(10).fill(NaN)};
    const a = c.a;
    if (c.p === this.parent && a[0] === p.x && a[1] === p.y && a[2] === p.z && a[3] === q._x && a[4] === q._y &&
      a[5] === q._z && a[6] === q._w && a[7] === k.x && a[8] === k.y && a[9] === k.z)
      return;
    c.p = this.parent;
    a[0] = p.x;
    a[1] = p.y;
    a[2] = p.z;
    a[3] = q._x;
    a[4] = q._y;
    a[5] = q._z;
    a[6] = q._w;
    a[7] = k.x;
    a[8] = k.y;
    a[9] = k.z;
    f.call(this)
  }
}
