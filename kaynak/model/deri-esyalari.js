/* KONU: Ham deri, tabaklama tezgâhı, deri çanta modelleri ve deri kıyafetlerin kumaşı */
{
  const PI = Math.PI, post = (r, c, dx = 0, dy = 0) => {
    /* gerilmiş post: gövde, dört bacak, boyun */
    const Q = [[0, .47], [.09, .45], [.13, .36], [.3, .43], [.37, .33], [.27, .22], [.24, .02], [.28, -.17], [.38, -.3], [.3, -.41],
      [.14, -.33], [.05, -.38], [0, -.47]], s = new THREE.Shape(), L = [...Q, ...Q.slice(1, -1).reverse().map(([x, y]) => [-x * .97, y + .012])];
    L.forEach(([x, y], i) => i ? s.lineTo(x * r, y * r): s.moveTo(x * r, y * r));
    const g = new THREE.ShapeGeometry(s).translate(dx, dy, 0);
    return geoM(g, MS({map: clothT, color: hx(c), roughness: .85, side: 2}), {...PROTO})
  }, ip = q => {
    for (const x of[-.3, 0, .3]) for (const s of[-1, 1]) q.k(.012, x ? .16: .13, .012, x * 1.06, .68 + s * (x ? .5: .53), -.1, '#c9b78e', 0, 0, x * s * -.5);
    for (const y of[-.02, .12]) for (const s of[-1, 1]) q.k(.17, .012, .012, s * .35, .68 + y, -.1, '#c9b78e')
  };
  yap('tabak', q => {
    for (const s of[-1, 1]) {
      q.s(.03, .038, 1.34, s * .43, .67, -.1, '#6a4c2f', 7);
      q.k(.07, .06, .46, s * .43, .03, -.06, '#5a4028');
      q.k(.05, .05, .46, s * .43, .24, -.03, '#5a4028', 0, .9)
    }
    for (const y of[.1, 1.26]) q.s(.026, .026, .98, 0, y, -.1, '#775637', 7, 0, PI / 2);
    q.s(.17, .145, .22, .2, .11, .2, '#5f4227', 12);
    for (const y of[.05, .17]) q.s(.172, .168, .022, .2, y, .2, '#3a3c3b', 12);
    q.s(.15, .15, .012, .2, .216, .2, '#26180d', 12);
    q.k(.34, .035, .035, .22, .25, .2, '#8a6a44', .5, 0, .12);
    for (let i = 0; i < 3; i++) q.k(.2, .03, .09, -.2 + i * .02, .02 + i * .03, .2 - i * .015, ['#4b3621', '#5c4329', '#432f1c'][i], .2 - i * .3)
  });
  for (const [k, c] of[['tabakH0', '#ecc8ae'], ['tabakH1', '#a5642f']]) {
    yap(k, ip);
    LIB[k].push(post(1.02, c, 0, .68));
    LIB[k][LIB[k].length - 1].g.translate(0, 0, -.1)
  }
  /* ham deri: kürklü yüzü altta, çiğ yüzü üstte */
  LIB.i_hderi = [post(1, '#3d2b1d'), post(.86, '#a9806a', 0, 0)];
  LIB.i_hderi[1].g.translate(0, 0, .02);
  for (const p of LIB.i_hderi) p.g.rotateZ(.35).rotateX(-1.1);
  /* deri çanta: sırt -z yönünde, ölçüsü bpack ile aynı */
  const canta = q => {
    q.k(.36, .42, .15, 0, .05, -.1, '#6b4426');
    q.k(.33, .45, .13, 0, .05, -.1, '#6b4426');
    q.k(.38, .2, .175, 0, .2, -.105, '#54331b');
    q.k(.36, .05, .16, 0, .31, -.1, '#5d3a20');
    q.k(.26, .16, .07, 0, -.07, -.2, '#5d3a20');
    q.k(.27, .06, .078, 0, .01, -.2, '#4a2c17');
    for (const s of[-1, 1]) {
      q.k(.035, .3, .012, s * .1, .14, -.199, '#3a2312');
      q.k(.05, .035, .016, s * .1, .05, -.203, '#b9954a');
      q.k(.06, .2, .11, s * .2, -.05, -.1, '#5d3a20');
      q.k(.064, .03, .114, s * .2, .055, -.1, '#3a2312')
    }
    q.s(.06, .06, .4, 0, .37, -.1, '#7d6a48', 10, 0, PI / 2);
    for (const s of[-1, 1]) q.s(.064, .064, .025, s * .11, .37, -.1, '#3a2312', 10, 0, PI / 2)
  };
  yap('packd', canta);
  yap('i_packd', canta);
  for (const p of LIB.i_packd) p.g.rotateY(PI);
  /* kurşun geçirmez zırh: koyu lacivert ön panel, omuz askıları, mavi şerit */
  yap('kzirh', q => {
    q.k(.44, .4, .1, 0, .26, 0, '#26323f');
    q.k(.34, .14, .09, 0, .52, 0, '#26323f');
    for (const s of[-1, 1]) {
      q.k(.1, .2, .05, s * .13, .66, -.01, '#1b242e', 0, -.25);
      q.k(.07, .26, .12, s * .235, .22, 0, '#1b242e');
      q.k(.17, .13, .05, s * .1, .13, .065, '#33424f')
    }
    q.k(.36, .16, .03, 0, .34, .055, '#3d4f5f');
    for (const y of[.29, .34, .39]) q.k(.36, .012, .012, 0, y, .072, '#1b242e');
    q.k(.445, .045, .108, 0, .455, 0, '#3f8fd8')
  });
  LIB.i_kzirh = LIB.kzirh;
  /* sergi ayakları */
  yap('dAski', q => {
    q.s(.2, .24, .05, 0, .025, 0, '#4a3524', 14);
    q.s(.02, .02, 1.5, 0, .78, 0, '#5a4028', 7);
    q.s(.017, .017, .36, 0, 1.44, 0, '#5a4028', 7, 0, PI / 2)
  });
  yap('dKutu', q => {
    q.k(.62, .5, .46, 0, .25, 0, '#5f4830');
    for (const y of[.06, .44]) q.k(.65, .07, .49, 0, y, 0, '#74583a')
  })
}
/* giysi kabuğunun boyası: x -.27…+.27, y alttan üste; boyanmayan yer kesilir */
const deriKap = (y0, y1, f) => () => cv2(256, 256, g => {
  const X = x => (x + .27) / .54 * 256, Y = y => 256 - (y - y0) / (y1 - y0) * 256;
  f((x0, a, x1, b, c) => {g.fillStyle = c; g.fillRect(X(x0), Y(b), X(x1) - X(x0), Y(a) - Y(b))});
  speck(g, 256, 256, 1800)
});
const ceketT = deriKap(.86, 1.6, b => {
  b(-.27, .905, .27, 1.6, '#4a2e1a');
  b(-.27, .905, .27, .945, '#33200f');
  b(-.13, 1.49, .13, 1.6, '#33200f');
  for (const s of[-1, 1]) {
    b(s * .085 - .003, .945, s * .085 + .003, 1.49, '#35210f');
    b(s * .135 - .04, 1.03, s * .135 + .04, 1.042, '#241509');
    b(s * .13 - .035, 1.27, s * .13 + .035, 1.345, '#402713');
    b(s * .13 - .035, 1.325, s * .13 + .035, 1.345, '#2e1b0c');
    b(s * .13 - .005, 1.318, s * .13 + .005, 1.332, '#b9954a');
    b(s * .045 - .03, 1.41, s * .045 + .03, 1.5, '#3d2512')
  }
  b(-.27, 1.385, .27, 1.392, '#35210f');
  b(-.012, .905, .012, 1.5, '#291808');
  b(-.004, .905, .004, 1.5, '#a89a78')
}), deldivenT = deriKap(.92, 1.07, b => {
  b(-.27, .92, .27, 1.07, '#3c2514');
  b(-.27, 1.035, .27, 1.045, '#33200f')
}), cizmeT = deriKap(0, .5, b => {
  b(-.27, 0, .27, .345, '#38230f');
  b(-.27, 0, .27, .032, '#17130f');
  b(-.27, .3, .27, .345, '#38210f');
  b(-.27, .095, .27, .102, '#33200f');
  for (const s of[-1, 1]) for (let y = .12; y < .29; y += .032) b(s * .115 - .03, y, s * .115 + .03, y + .009, '#c2ae84')
});
/* çanta resmi, çalışma masası ve sergi için giyilmemiş hâlleri */
function deriModel() {
  if (LIB.ceket) return;
  for (const k of['ceket', 'deldiven', 'cizme']) {
    const h = giyModel(k), p = h.g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const s = Math.sign(p.getX(i));
      if (k == 'ceket') p.setZ(i, p.getZ(i) * .6);
      if (k == 'deldiven') {p.setX(i, p.getX(i) - s * .52); p.setY(i, p.getY(i) - .925)}
      if (k == 'cizme') p.setX(i, p.getX(i) - s * .03)
    }
    LIB[k] = LIB['i_' + k] = [{...h, ...PROTO}]
  }
}
