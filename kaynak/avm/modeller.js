/* KONU: Yürüyen merdiven, bariyer, asansör, bowling modelleri */
/* ---- AVM modelleri ---- */
Object.assign(ESYA,
  {'Ş': ['spr', 'spor', .3], 'İ': ['tak', 'insaat', .3], '€': ['avPano', 'elk', .3], '¥': ['avKazan', '', 0]});
Object.assign(GOR,
  {avKor: [['karo', '#b9b2a0', '#7f7a6d'], [S0, '#cfc8b4'], [S0, '#a39c88'], '#8a5a2c'],
    avOto: [['beton', '#6f6c66'], ['blok', '#8d8a82'], ['blok', '#7b776e'], '#c79a2e'],
    avTek: [['beton', '#7a766c'], ['blok', '#9a968c'], ['blok', '#66706e'], '#b5652f'],
    avLobi: [['karo', '#8f979a', '#5c6366'], [S0, '#a9b4b8'], [S0, '#6a7a80'], '#c9a13a'],
    avYemek: [['dama', '#cfc6ae', '#8a4a38'], [S0, '#d8c49a'], ['fayans', '#d9d2bd'], '#a8432f']});
RAF.spr = {};
RAF.tak = {};
for (const al of['', 'a']) for (const v of RAFV) {
  const H = al ? 1.02: 1.66, n = al ? 2: 4;
  yap('spr' + al + v, q => {
    const rn = TOH(v * 41 + (al ? 5: 1));
    q.k(1, H, .04, 0, H / 2, -.2, '#3d4a52');
    for (const s of[-1, 1]) q.k(.03, H, .44, s * .485, H / 2, 0, '#59666e');
    for (let i = 0; i < n; i++) {
      const y = .1 + i * (H - .12) / n;
      q.k(.95, .025, .42, 0, y, 0, '#7d8a90');
      let x = -.4;
      while (x < .42) {
        if (rn() < [0, .97, .97, 0, 0][v]) {
          const r = rn();
          if (r < .35) q.t(.1, x, y + .12, .02, ['#c7702a', '#e6e2d6', '#5d8748', '#b0332a'][rn() * 4 | 0]);
            else if (r < .55) {
            q.s(.03, .03, .3, x, y + .09, .05, '#c9a13a', 7, 0, 1.57);
            q.s(.07, .07, .07, x - .12, y + .09, .05, '#26282a', 9, 0, 1.57);
            q.s(.07, .07, .07, x + .12, y + .09, .05, '#26282a', 9, 0, 1.57)
          } else {
            q.k(.2, .12, .3, x, y + .08, .02, ['#a8432f', '#2f5f9a', '#d8d2c0', '#26282a'][rn() * 4 | 0]);
            q.k(.21, .03, .31, x, y + .15, .02, '#e6e0d0')
          }
        }
        x += .24
      }
    }
    if (azV(v)) azKutu(q, Array.from({length: n}, (_, i) => [.113 + i * (H - .12) / n, .04]), v * 43 + (al ? 5: 1))
  });
  yap('tak' + al + v, q => {
    const rn = TOH(v * 59 + (al ? 7: 2));
    q.k(1, H, .04, 0, H / 2, -.2, '#8a6a3a');
    for (let i = 0; i < 6; i++) q.k(1, .006, .01, 0, H * (i + .5) / 6, -.175, '#5a4322');
    for (const s of[-1, 1]) q.k(.04, H, .4, s * .48, H / 2, 0, '#c7702a');
    q.k(.95, .03, .4, 0, .1, 0, '#c7702a');
    q.k(.95, .03, .4, 0, .48, 0, '#c7702a');
    for (let i = 0; i < 4; i++)
      if (rn() < [0, .98, .98, 0, 0][v])
        q.k(.2, .24, .3, -.36 + i * .24, .24, 0, ['#b0332a', '#3f6f8f', '#c9a13a', '#59603c'][rn() * 4 | 0]);
    for (let i = 0; i < 3; i++)
      if (rn() < [0, .98, .98, 0, 0][v])
        q.s(.09, .09, .2, -.3 + i * .3, .6, 0, ['#d8d2c0', '#5d8748', '#b5652f'][rn() * 3 | 0], 10);
    if (!al) for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) if (rn() < [0, .97, .97, 0, 0][v]) {
      const x = -.36 + i * .24, y = .95 + r * .4;
      q.k(.03, .24, .03, x, y, -.15, '#7a4a2a');
      q.k(.13, .05, .05, x, y + .13, -.14, rn() < .5 ? '#8f9696': '#b0332a')
    }
    if (azV(v)) azKutu(q, [[.115, .03], [.495, .03]], v * 61 + (al ? 7: 2))
  })
}
yap('avPano', q => {
  q.k(.92, 1.7, .4, 0, .85, -.03, '#7b8584');
  for (const s of[-.23, .23]) {
    q.k(.43, 1.6, .02, s, .86, .18, '#8f9998');
    q.k(.03, .18, .03, s + .14, .9, .2, '#26282a')
  }
  q.k(.2, .2, .012, -.23, 1.3, .195, '#d8b23a');
  q.k(.03, .12, .014, -.23, 1.31, .2, '#17181a');
  for (let i = 0; i < 4; i++)
    q.k(.05, .05, .02, .1 + i * .08, 1.35, .195, ['#4a9a5a', '#b0332a', '#c9a13a', '#2a2b2a'][i]);
  q.s(.04, .04, .5, -.2, 1.9, -.1, '#4a4d4e', 7);
  q.s(.04, .04, .5, .2, 1.9, -.1, '#4a4d4e', 7)
});
for (let v = 0; v < 3; v++) yap('avKazan' + v, q => {
  if (v == 0) {
    q.s(.44, .44, 1.3, 0, .8, 0, '#5f6d68', 16);
    q.s(.46, .46, .08, 0, .35, 0, '#8a6a3a', 16);
    q.s(.46, .46, .08, 0, 1.2, 0, '#8a6a3a', 16);
    q.t(.43, 0, 1.44, 0, '#5f6d68', .45);
    q.s(.09, .09, .9, .2, 1.8, .1, '#4a4d4e', 9);
    q.s(.07, .07, .03, 0, .9, .45, '#e6e2d6', 12, 1.57)
  } else if (v == 1) {
    q.k(.96, .9, .9, 0, .52, 0, '#a8832f');
    q.k(.98, .1, .92, 0, .06, 0, '#26282a');
    for (let i = 0; i < 5; i++) q.k(.7, .04, .02, 0, .35 + i * .11, .46, '#3a3020');
    q.k(.3, .2, .3, .2, 1.06, 0, '#4a4d4e');
    q.s(.06, .06, .5, -.25, 1.2, -.2, '#33363a', 8)
  } else {
    q.k(.9, .12, .9, 0, .06, 0, '#4a4d4e');
    q.s(.3, .3, .8, 0, .5, 0, '#3f6f7a', 14, 1.57);
    q.s(.32, .32, .07, 0, .5, .3, '#8f9696', 14, 1.57);
    q.s(.08, .08, 1.2, .3, .7, -.25, '#a8432f', 9);
    q.s(.13, .13, .04, .3, 1.1, -.12, '#c9a13a', 12, 1.57)
  }
});
/* merdiven kuyusu: güneyden girilir, kuzeye iner */
const avIn = (ad, w, d, rng) => yap(ad, q => {
  const n = Math.round(d / .3), h = 2.6 / n;
  for (let i = 0; i < n; i++) {
    const z = d / 2 - .15 - i * d / n;
    q.k(w - .06, .14, d / n + .02, 0, -h * (i + .5) - .02, z, rng[i % 2]);
    q.k(w - .06, .02, .05, 0, -h * (i + .5) + .055, z + d / n / 2 - .03, '#c79a2e')
  }
  for (const s of[-1, 1]) q.k(.08, 2.9, d, s * (w / 2), -1.42, 0, '#5c5951');
  q.k(w, 2.9, .08, 0, -1.42, -d / 2, '#3a3832');
  for (const s of[-1, 1]) {
    q.k(.05, .05, Math.hypot(d, 2.6), s * (w / 2 - .1), -.45, 0, '#8a5a2c', 0, Math.atan2(2.6, d) * -1)
  }
});
avIn('avIn2', 2, 3, ['#8b877c', '#817d72']);
avIn('avIn3', 3, 5, ['#8b877c', '#7d796e']);
yap('avCik3', q => {
  const n = 14;
  for (let i = 0; i < n; i++) {
    const z = 2.5 - (i + .5) * 5 / n, y = (i + 1) * 2.3 / n;
    q.k(2.86, y, 5 / n, 0, y / 2, z, '#7c786e');
    q.k(2.9, .03, 5 / n + .03, 0, y, z + .01, '#a5a093');
    q.k(2.9, .032, .05, 0, y + .002, z + 5 / n / 2, '#c79a2e')
  }
  for (const s of[-1, 1]) {
    for (let i = 0; i < n; i += 3)
      q.k(.04, .85, .04, s * 1.4, (i + 1) * 2.3 / n + .42, 2.5 - (i + .5) * 5 / n, '#2c2e30');
    q.k(.06, .06, 5.4, s * 1.4, 2.05, 0, '#6a4a30', 0, .431)
  }
});
/* yürüyen merdiven: 2 × 12 kare, 3 metre çıkar, kuzeye tırmanır. 0 hasarlı ama geçilir, 1 çökmüş */
for (const v of[0, 1]) yap('avYur' + v, q => {
  const n = 30, rn = TOH(v * 7 + 3), e = 3 / 9, a = Math.atan2(3, 9),
    yz = z => z > 4.5 ? 0: z < -4.5 ? 3: (4.5 - z) * e;
  for (let i = 0; i < n; i++) {
    const z = 5.8 - i * .4, y = yz(z);
    if (v && i > 11 && i < 17) continue;
    if (!v && (i == 9 || i == 20)) continue;
    const k = rn() < .18 ? .09 * rn(): 0;
    q.k(1.36, .2, .39, 0, y + .06 - k, z, '#4a4f52', 0, k);
    q.k(1.3, .02, .36, 0, y + .17 - k, z, i % 2 ? '#8b9294': '#7b8385', 0, k);
    q.k(1.36, .022, .035, 0, y + .172 - k, z + .19, '#c79a2e', 0, k)
  }
  for (const s of[-1, 1]) {
    for (const [z0, z1, y]of[[6, 4.5, 0], [-4.5, -6, 3]])
      q.k(.26, .62, Math.abs(z0 - z1), s * .84, y + .2, (z0 + z1) / 2, '#6b7274');
    q.k(.26, .62, 9.6, s * .84, 1.7, 0, '#6b7274', 0, a);
    q.k(.27, .05, 9.6, s * .84, 2.03, 0, '#a9b0b2', 0, a);
    if (!(v && s > 0)) {
      q.k(.1, .09, 9.6, s * .84, 2.62, 0, '#17181a', 0, a);
      q.cam(.03, .55, 9.3, s * .84, 2.3, 0, a)
    } else q.k(.1, .09, 4.2, s * .84, 1.55, 2.9, '#17181a', 0, a + .12);
    for (const [z, y]of[[5.4, .66], [-5.4, 3.66]]) q.k(.1, .09, 1.4, s * .84, y + .24, z, '#17181a')
  }
  if (v) {
    for (let i = 0; i < 9; i++)
      q.k(.3 + rn() * .4, .12 + rn() * .16, .3 + rn() * .4, (rn() - .5) * 1.1, .35 + rn() * .5, 2.4 + rn() * 1.6,
        rn() < .5 ? '#8b877c': '#4a4f52', rn() * 3, rn() * .5);
    q.k(1.5, .06, .2, 0, 1.2, 1.2, '#7a5636', .5, .4)
  } else {
    q.k(.4, .1, .3, .3, .75, 2.6, '#8b877c', .6);
    q.k(.3, .08, .3, -.3, 2.1, -1.6, '#8b877c', 1)
  }
});
yap('avBariyer', q => {
  for (const s of[-.8, .8]) {q.k(.06, 1, .06, s, .5, 0, '#c7702a'); q.k(.1, .05, .5, s, .03, 0, '#4a4d4e')}
  for (const y of[.42, .82]) {
    q.k(1.8, .18, .05, 0, y, 0, '#d8d2c0');
    for (let i = 0; i < 4; i++) q.k(.2, .182, .054, -.66 + i * .44, y, 0, '#a8322c')
  }
});
yap('avAsn', q => {
  q.k(3.4, .1, 1.5, 0, .05, 0, '#4a4f52');
  for (const x of[-1.65, 0, 1.65]) for (const z of[-.7, .7]) q.k(.09, 2.2, .09, x, 1.1, z, '#8f9696');
  q.k(3.4, .14, 1.5, 0, 2.25, 0, '#5b6264');
  for (const z of[-.72, .72]) for (const x of[-.83, .83]) q.cam(1.56, 2, .02, x, 1.15, z);
  for (const x of[-1.65, 1.65]) q.cam(.02, 2, 1.4, x, 1.15, 0);
  q.k(1.4, .05, 1.2, -.83, .42, 0, '#6a4a30', 0, .12, .06);
  q.k(1.2, .3, .04, .83, 1.35, .76, '#a8322c');
  q.k(1, .05, .05, .83, 1.35, .785, '#f3eddc');
  for (const s of[-.4, .4]) q.k(.03, 2, .03, -.83 + s, 1.2, 0, '#26282a')
});
yap('avYuk', q => {
  q.k(3.8, .05, 3, 0, .03, 0, '#4f5658');
  for (let i = 0; i < 9; i++) q.k(.34, .012, .16, -1.6 + i * .4, .06, 1.3, i % 2 ? '#17181a': '#c79a2e');
  for (let i = 0; i < 7; i++) q.k(3.6, .01, .03, 0, .058, -1.2 + i * .36, '#6b7274');
  q.k(.24, .36, .06, 1.75, 1, 1.2, '#26282a');
  for (let i = 0; i < 3; i++) q.k(.07, .07, .02, 1.75, .9 + i * .1, 1.24, i == 2 ? '#4a9a5a': '#c9a13a')
});
yap('avKork', q => {
  q.k(1, .12, .16, 0, .06, 0, '#6b675d');
  for (const s of[-.48, .48]) q.k(.05, 1, .05, s, .5, 0, '#8f9696');
  q.k(1.02, .06, .08, 0, 1.02, 0, '#6a4a30');
  q.cam(.92, .78, .015, 0, .55, 0)
});
/* bowling modelleri */
const mParlak = MS({vertexColors: true, roughness: .24, color: new THREE.Color(.74, .73, .71)});
bakM(mParlak);
MATS.add(mParlak);
{
  const B = [[0, .034], [.03, .036], [.075, .052], [.13, .073], [.19, .081], [.25, .074], [.31, .054], [.36, .037],
    [.395, .034], [.43, .04], [.465, .043], [.495, .036], [.515, .02], [.52, 0]],
    at0 = h => {
    for (let i = 1; i < B.length; i++)
      if (h <= B[i][0]) {const [a, b] = [B[i - 1], B[i]]; return b[1] + (a[1] - b[1]) * (b[0] - h) / (b[0] - a[0])}
    return 0
  }, dil = (h0, h1, c) => {
    const p = [new THREE.Vector2(at0(h0), h0),
      ...B.filter(q => q[0] > h0 && q[0] < h1).map(q => new THREE.Vector2(q[1], q[0])),
      new THREE.Vector2(at0(h1), h1)];
    return [new THREE.LatheGeometry(p, 12), new THREE.Matrix4(), hx(c)]
  };
  LIB.bwLobut = [geoM(birles([dil(0, .335, '#e9e4d6'), dil(.335, .36, '#b3231d'), dil(.36, .378, '#e9e4d6'),
    dil(.378, .402, '#b3231d'), dil(.402, .52, '#e9e4d6')]),
    mParlak)]
}
const BWR = ['#1f3f8f', '#a3221f', '#1d6b3c', '#5a2476', '#c06a16', '#17181c'], bwTop = (L, x, y, z, r, c, a = 0) => {
  L.push([new THREE.SphereGeometry(r, 16, 11), new THREE.Matrix4().makeTranslation(x, y, z), hx(c)]);
  for (const [u, v]of[[0, .24], [.17, .05], [-.13, .03]]) {
    const d = new V3(Math.sin(u + a) * .55, 1, v + Math.cos(a) * .3).normalize();
    L.push([new THREE.CylinderGeometry(r * .13, r * .13, r * .04, 7),
      new THREE.Matrix4().makeRotationFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new V3(0, 1, 0),
        d)).setPosition(x +
        d.x * r,
        y + d.y * r, z + d.z * r),
      hx('#050506')])
  }
};
BWR.forEach((c, i) => {
  const L = [];
  bwTop(L, 0, .145, 0, .145, c, i);
  LIB['bwTop' + i] = [geoM(birles(L), mParlak)]
});
/* top dönüşü: uzun gövde, batı ucunda kaput, üstünde sıralı toplar */
yap('bwDonus', q => {
  q.k(1.9, .1, .6, 0, .05, 0, '#1a1b1e');
  q.k(1.8, .4, .7, 0, .29, 0, '#34383f');
  q.k(1.84, .05, .045, 0, .36, .36, '#b3231d');
  q.k(1.84, .05, .045, 0, .36, -.36, '#b3231d');
  q.k(1.84, .06, .8, 0, .51, 0, '#8b9095');
  q.k(1.66, .04, .6, .02, .53, 0, '#17181b');
  for (const z of[-.38, .38]) q.k(1.84, .09, .05, 0, .57, z, '#aeb3b6');
  q.k(.05, .09, .8, .91, .57, 0, '#aeb3b6');
  q.k(.5, .34, .74, -.68, .7, 0, '#b3231d');
  q.k(.44, .1, .66, -.7, .91, 0, '#8f1b17');
  q.k(.02, .22, .44, -.42, .66, 0, '#0b0b0c');
  q.k(.3, .02, .2, -.7, .968, 0, '#e6dfcc')
});
{
  const L = [];
  [[-.22, -.16, 1], [-.2, .17, 0], [.12, -.17, 4], [.14, .16, 3], [.46, -.14, 2], [.48, .18, 5],
    [.76, .02, 0]].forEach(([x, z, c], i) =>
    bwTop(L, x, .68, z, .145, BWR[c], i * 1.7));
  LIB.bwDonus.push(geoM(birles(L), mParlak))
}
/* top rafı: üç eğik kat */
yap('bwRaf', q => {
  for (const x of[-.97, .97]) {q.k(.06, 1.22, .46, x, .61, 0, '#2a2d33')}
  q.k(1.94, .08, .44, 0, .05, 0, '#2a2d33');
  for (let i = 0; i < 3; i++) {
    q.k(1.9, .035, .4, 0, .24 + i * .38, 0, '#777d83', 0, .2);
    q.k(1.9, .06, .03, 0, .23 + i * .38, .2, '#b3231d')
  }
  q.k(1.94, .04, .05, 0, 1.21, -.18, '#aeb3b6')
});
{
  const L = [];
  let n = 3;
  for (let i = 0; i < 3; i++) for (let j = 0; j < 6; j++) {
    if ((i * 5 + j * 3) % 7 == 0) continue;
    bwTop(L, -.78 + j * .312, .4 + i * .38, .01, .14, BWR[(n = n * 5 + i + j + 1) % 6], j + i)
  }
  LIB.bwRaf.push(geoM(birles(L), mParlak))
}
/* kiralık ayakkabı dolabı */
for (let v = 0; v < 2; v++) yap('bwAyak' + v, q => {
  q.k(1, 1.75, .05, 0, .875, -.2, '#4a3423');
  for (const x of[-.485, .485]) q.k(.035, 1.75, .42, x, .875, 0, '#7a5636');
  for (let i = 0; i < 6; i++) q.k(1, .035, .42, 0, .05 + i * .335, 0, '#7a5636');
  for (const x of[-.17, .17]) q.k(.02, 1.68, .38, x, .87, -.01, '#6a4a2e');
  const C = ['#b3231d', '#e6dfcc', '#1f3f8f', '#2b2b2e'];
  for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) {
    if ((i * 4 + j * 3 + v * 2) % 5 == 0) continue;
    const a = C[(i + j + v) % 4], b = C[(i + j + v + 1) % 4];
    for (const s of[-.06, .06]) {
      const x = -.33 + j * .33 + s, y = .07 + i * .335;
      q.k(.092, .03, .29, x, y + .015, .03, '#d9d2bf');
      q.k(.086, .075, .14, x, y + .065, -.035, a);
      q.k(.084, .05, .13, x, y + .052, .1, b)
    }
  }
});
/* loca: şeritlere açık U biçimli döşemeli oturma, ortada masa */
yap('bwLoca', q => {
  const D = '#8e2420', A = '#a8302a', K = '#dcd2b8', S = '#1c1d20', cz = (w, d, x, z) => q.k(w, .12, d, x, .06, z, S);
  cz(.6, 2.86, .62, 0);
  cz(1.2, .56, -.26, 1.15);
  cz(1.2, .56, -.26, -1.15);
  q.k(.62, .2, 2.9, .64, .22, 0, K);
  for (const z of[-1.15, 1.15]) q.k(1.24, .2, .6, -.28, .22, z, K);
  for (let i = 0; i < 4; i++) q.k(.54, .15, .68, .58, .39, -1.05 + i * .7, A);
  for (const z of[-1.12, 1.12]) for (let i = 0; i < 2; i++) q.k(.54, .15, .52, -.58 + i * .56, .39, z, A);
  q.k(.1, .86, 2.94, .95, .53, 0, K);
  for (let i = 0; i < 4; i++) q.k(.13, .46, .68, .85, .7, -1.05 + i * .7, D);
  q.k(.16, .05, 2.96, .93, .98, 0, '#aeb3b6');
  q.k(.012, .2, 2.94, 1.005, .62, 0, D);
  q.k(.012, .05, 2.94, 1.005, .44, 0, '#c79a2e');
  for (const s of[-1, 1]) {
    q.k(1.84, .86, .1, .04, .53, s * 1.43, K);
    for (let i = 0; i < 2; i++) q.k(.54, .46, .12, -.58 + i * .56, .7, s * 1.34, D);
    q.k(1.86, .05, .15, .04, .98, s * 1.42, '#aeb3b6');
    q.k(1.84, .2, .012, .04, .62, s * 1.485, D);
    q.k(1.84, .05, .012, .04, .44, s * 1.485, '#c79a2e')
  }
  q.s(.2, .24, .04, -.2, .03, 0, '#777d83', 14);
  q.s(.04, .04, .7, -.2, .38, 0, '#aeb3b6', 8);
  q.k(.72, .045, .98, -.2, .74, 0, '#e2d9c2');
  q.k(.75, .028, 1.01, -.2, .735, 0, '#aeb3b6');
  q.s(.04, .032, .11, -.34, .82, .24, '#b3231d', 9);
  q.s(.04, .032, .11, -.05, .82, -.3, '#e6dfcc', 9);
  q.k(.2, .008, .28, -.22, .767, -.05, '#f3eddc', .4)
});
let bwDk = null; /* şerit cilası, yaklaşma parkesi, makine önü resmi */
const bwDoku = () => {
  if (bwDk) return bwDk;
  const tah = (g, w, h, n, a, b) => {
    for (let i = 0; i < n; i++) {
      let x = -R() * w * .3;
      while (x < w) {
        const l = w * rnd(.22, .5), q = hx(a).lerp(hx(b), R());
        g.fillStyle = '#' + q.clone().convertLinearToSRGB().getHexString();
        g.fillRect(x, i * h / n, l, h / n + 1);
        g.fillStyle = '#3a240f55';
        g.fillRect(x, i * h / n, 2, h / n);
        x += l
      }
      g.fillStyle = '#3a240f3c';
      g.fillRect(0, i * h / n, w, 1.2)
    }
    for (let i = 0; i < w * .9; i++) {
      g.fillStyle = R() < .5 ? '#5a371a12': '#fff2d012';
      g.fillRect(R() * w, R() * h, rnd(20, 110), 1)
    }
  };
  const ser = cv2(2048, 220, (g, w, h) => {
    tah(g, w, h, 13, '#d9ab6a', '#c18f4e');
    g.fillStyle = '#3b2412';
    for (let i = -3; i < 4; i++) {
      const x = w * (.63 + Math.abs(i) * .022), y = h / 2 + i * h * .125;
      g.beginPath();
      g.moveTo(x - 34, y);
      g.lineTo(x + 10, y - 8);
      g.lineTo(x + 10, y + 8);
      g.fill()
    }
    for (const i of[-4, -3, -2, 2, 3, 4]) {
      g.beginPath();
      g.arc(w * .83, h / 2 + i * h * .1, 5, 0, 7);
      g.fill()
    }
    g.fillStyle = '#17120c';
    g.fillRect(w - 16, 0, 16, h);
    kir(g, w, 16, .1)
  }), yak = cv2(512, 1024, (g, w, h) => {
    g.save();
    tah(g, w, h, 46, '#a8713a', '#8d5a2c');
    g.restore();
    kir(g, 1024, 20, .12)
  }), on = cv2(4096, 200, (g, w, h) => {
    const a = g.createLinearGradient(0, 0, 0, h);
    a.addColorStop(0, '#131a3a');
    a.addColorStop(.62, '#4a2350');
    a.addColorStop(1, '#a23b2c');
    g.fillStyle = a;
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 240; i++) {
      g.fillStyle = `rgba(255,240,205,${rnd(.2,.8)})`;
      const r = rnd(1, 2.6);
      g.fillRect(R() * w, R() * h * .6, r, r)
    }
    g.fillStyle = '#d9a441';
    g.fillRect(0, h - 13, w, 5);
    g.fillRect(0, 7, w, 4);
    const lob = (x, y, s, r) => {
      g.save();
      g.translate(x, y);
      g.rotate(r);
      g.scale(s, s);
      g.fillStyle = '#f1ead8';
      g.beginPath();
      g.moveTo(-9, 40);
      g.bezierCurveTo(-26, 8, -20, -8, -8, -26);
      g.bezierCurveTo(-4, -36, -12, -44, -9, -52);
      g.bezierCurveTo(-5, -62, 5, -62, 9, -52);
      g.bezierCurveTo(12, -44, 4, -36, 8, -26);
      g.bezierCurveTo(20, -8, 26, 8, 9, 40);
      g.fill();
      g.fillStyle = '#b3231d';
      g.fillRect(-7.5, -35, 15, 5);
      g.fillRect(-9, -26, 18, 5);
      g.restore()
    }, top = (x, y, r, c) => {
      const q = g.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r);
      q.addColorStop(0, '#fff');
      q.addColorStop(.16, c);
      q.addColorStop(1, '#0a0a12');
      g.fillStyle = q;
      g.beginPath();
      g.arc(x, y, r, 0, 7);
      g.fill();
      g.fillStyle = '#08080c';
      for (const [a, b]of[[-8, -12], [8, -14], [2, 3]]) {
        g.beginPath();
        g.arc(x + a, y + b, 4.6, 0, 7);
        g.fill()
      }
    };
    for (let i = 0; i < 4; i++) {
      const x = i * w / 4;
      for (const [a, b, c]of[[150, 1.15, -.5], [205, 1.3, .05], [262, 1.15, .55]]) lob(x + a, 112, b, c);
      top(x + 92, 128, 42, ['#2a55b8', '#c22d28', '#24864a', '#7a34a0'][i]);
      g.fillStyle = '#f3e6c4';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '700 96px "Barlow Condensed",sans-serif';
      g.fillText('LOBUT', x + 500, 98);
      g.fillStyle = '#e0a43c';
      g.fillText('BOWLING', x + 782, 98);
      for (const [k, u]of[[1, 345], [2, 990]]) {
        g.fillStyle = '#0d1020';
        g.beginPath();
        g.arc(x + u, 100, 40, 0, 7);
        g.fill();
        g.strokeStyle = '#d9a441';
        g.lineWidth = 5;
        g.stroke();
        g.fillStyle = '#f3e6c4';
        g.font = '700 58px "Barlow Condensed",sans-serif';
        g.fillText(i * 2 + k, x + u, 104)
      }
    }
    kir(g, 4096, 40, .16)
  });
  const m = (c, o) => {
    const t = ctex(c);
    t.anisotropy = 8;
    const q = MS({map: t, ...o});
    MATS.add(q);
    return q
  };
  return bwDk = {ser: m(ser, {roughness: .46, color: new THREE.Color(.72, .66, .58)}),
    yak: m(yak, {roughness: .55, color: new THREE.Color(.72, .68, .62)}),
    on: m(on, {roughness: .6, color: new THREE.Color(.85, .85, .85)})}
};
/* dört çift şerit; ortaları (kat 2, yerel y) */
let bwCl = null;
const mCelBw = () => bwCl || (bwCl = flat3('#565b62', {metalness: .35, roughness: .45}), MATS.add(bwCl), bwCl);
const BWC = [43.5, 48.5, 53.5, 58.5];
yap('avHavuz', q => {
  q.s(3.7, 3.8, .46, 0, .23, 0, '#a59f90', 32);
  q.s(3.86, 3.86, .08, 0, .48, 0, '#c4bdab', 32);
  q.s(3.3, 3.3, .02, 0, .53, 0, '#34423f', 32);
  q.s(2.1, 2.2, .75, 0, .55, 0, '#b0a996', 28);
  q.s(1.9, 1.9, .02, 0, .935, 0, '#3c4c48', 28);
  q.s(.5, .75, 1.2, 0, 1.3, 0, '#a59f90', 16);
  q.s(1.15, .5, .24, 0, 1.95, 0, '#c4bdab', 22);
  q.s(1, 1, .02, 0, 2.075, 0, '#3c4c48', 22);
  const rn = TOH(77);
  for (let i = 0; i < 22; i++) {
    const a = rn() * 6.28, d = 2.4 + rn() * .8;
    q.k(.16 + rn() * .3, .05 + rn() * .1, .14 + rn() * .2, Math.sin(a) * d, .56, Math.cos(a) * d,
      ['#6a5a40', '#8b877c', '#55624a', '#7a2f25'][rn() * 4 | 0], rn() * 3)
  }
});
/* yeni ganimet: dükkânın işine göre */
{
  const e = (k, n, kg, s, v, d) => IT[k] = {n, w: 1, h: 1, s, kg, v, d: d + ' Değeri ' + v + ' ₺'};
  e('ekart', 'Ekran kartı', .8, 1, 1200, 'Değerli bilgisayar parçası.');
  e('islemci', 'İşlemci', .05, 3, 800, 'Değerli bilgisayar parçası.');
  e('dizustu', 'Dizüstü bilgisayar', 1.4, 1, 950, 'Değerli.');
  e('pil', 'Pil', .05, 10, 40, 'Elektronik eşyada kullanılır.');
  const sv = (k, b) => {
    IKO.k[k] = [0, 0, 104, 104];
    AVIK[k] = 'data:image/svg+xml;utf8,' +
      encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="104" height="104" viewBox="0 0 40 40">${b}</svg>`)
  }, I = 'stroke="#14110c" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"';
  sv('ekart',
    `<g ${I}><path d="M4 12h32v16H4z" fill="#2f3438"/><path d="M4 10v22" stroke-width="3" stroke="#9aa3a6"/><path d="M9 28h16v4H9z" fill="#c9a13a"/><circle cx="14" cy="20" r="6" fill="#4a5156"/><circle cx="28" cy="20" r="6" fill="#4a5156"/></g><path d="M14 15v10M9 20h10M28 15v10M23 20h10" stroke="#9aa3a6" stroke-width="1.6"/><path d="M6 14h28" stroke="#b0332a" stroke-width="1.6"/>`);
  sv('islemci',
    `<g ${I}><path d="M8 8h24v24H8z" fill="#3f6f4a"/><path d="M12 12h16v16H12z" fill="#b9c0c2"/></g><path d="M12 5v3M18 5v3M24 5v3M30 5v3M12 32v3M18 32v3M24 32v3M30 32v3M5 12h3M5 18h3M5 24h3M32 12h3M32 18h3M32 24h3" stroke="#c9a13a" stroke-width="2"/><path d="M15 17h10M15 21h7" stroke="#6b7274" stroke-width="1.6"/>`);
  sv('dizustu',
    `<g ${I}><path d="M8 7h24v18H8z" fill="#33383b"/><path d="M10.500 9.500h19v13h-19z" fill="#4f7f96"/><path d="M4 27h32l-3 6H7z" fill="#9aa3a6"/></g><path d="M9 29h22M16 31.500h8" stroke="#4a5156" stroke-width="1.4"/><path d="M13 19l6-7" stroke="#bfe0f0" stroke-width="1.6"/>`);
  sv('pil',
    `<g ${I}><path d="M8 10h10v23H8z" fill="#c7702a"/><path d="M8 10h10v8H8z" fill="#26282a"/><path d="M11 7h4v3h-4z" fill="#b9c0c2"/><path d="M22 10h10v23H22z" fill="#c7702a"/><path d="M22 10h10v8H22z" fill="#26282a"/><path d="M25 7h4v3h-4z" fill="#b9c0c2"/></g><path d="M13 22v5M10.500 24.500h5M27 22v5M24.500 24.500h5" stroke="#f3eddc" stroke-width="1.6"/>`)
}
for (const [t, ...l]of [['elk', ['elek', 1, 2, .2], ['pil', 1, 3, .25], ['telefon', 1, 1, .08],
  ['dizustu', 1, 1, .03], ['tel', 1, 2, .16], ['ekart', 1, 1, .01], ['lazer', 1, 1, .015]],
  ['pc', ['elek', 1, 2, .22], ['ekart', 1, 1, .03], ['islemci', 1, 1, .05], ['dizustu', 1, 1, .04],
    ['pil', 1, 2, .15], ['vida', 4, 8, .15]],
  ['telefon', ['telefon', 1, 1, .16], ['pil', 1, 2, .25], ['elek', 1, 1, .12], ['para', 1, 6, .1]],
  ['kuyum', ['yuzuk', 1, 1, .09], ['kolye', 1, 1, .055], ['saat', 1, 1, .07], ['kulce', 1, 1, .006],
    ['para', 2, 10, .12]],
  ['saat', ['saat', 1, 1, .15], ['yuzuk', 1, 1, .03], ['pil', 1, 2, .2], ['para', 2, 8, .1]],
  ['spor', ['bbat', 1, 1, .07], ['enerji', 1, 1, .12], ['deri', 1, 2, .16], ['ip', 1, 2, .15], ['iplik', 3, 6, .12],
    ['bant', 1, 1, .14]],
  ['kamp', ['halat', 1, 1, .16], ['ip', 1, 2, .2], ['knife', 1, 1, .07], ['machete', 1, 1, .03],
    ['fasulye', 1, 1, .16], ['carsaf', 1, 1, .12], ['bant', 1, 1, .14], ['axe', 1, 1, .03]],
  ['lokanta', ['fasulye', 1, 1, .16], ['makarna', 1, 1, .16], ['ekmek', 1, 1, .14], ['gazoz', 1, 1, .16],
    ['pan', 1, 1, .06], ['knife', 1, 1, .06], ['para', 2, 8, .07]],
  ['oyuncak', ['pil', 1, 3, .3], ['iplik', 2, 4, .14], ['tutkal', 1, 1, .08], ['para', 1, 6, .08],
    ['cikolata', 1, 1, .08], ['elek', 1, 1, .08]],
  ['kozmetik', ['band', 1, 1, .12], ['yapis', 1, 1, .1], ['vitamin', 1, 1, .06], ['para', 2, 8, .08],
    ['yuzuk', 1, 1, .02]],
  ['canta', ['deri', 1, 3, .4], ['iplik', 4, 8, .25], ['para', 1, 6, .08]],
  ['pet', ['ip', 1, 1, .16], ['ton', 1, 2, .2], ['deri', 1, 1, .12]],
  ['guv', ['barut', 1, 3, .2], ['tufek', 6, 12, .14], ['elek', 1, 2, .2], ['para', 2, 8, .12],
    ['susturucu', 1, 1, .02], ['nokta', 1, 1, .03], ['agri', 1, 1, .12]]])
  EKL[t] = l;
