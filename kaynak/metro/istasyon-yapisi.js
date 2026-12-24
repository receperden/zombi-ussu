/* KONU: Metro istasyonunun duvarları, tabelaları, dükkânları */
/* istasyon bu genişlikte bölgelere ayrılıp çizilir; telefonda az ama büyük bölge daha hızlı */
const KAYB = phone ? 28: 14;
function metroModel() {
  /* ==== METRO İSTASYONU: eşya modelleri ==== */
  const ZYT = '#4d5138', PASL = '#6b4632', TAH = '#6e5134', TAH2 = '#8a6a45', DEMR = '#4a4f50', KOYU = '#232526';
  {
    const bat = ['#5f5a48', '#6d4a3e', '#46525c', '#5d6148'], rn0 = TOH(77);
    for (let v = 0; v < 3; v++) yap('ranza' + v, q => {
      const rn = TOH(v * 31 + 4);
      for (const a of[-.9, .9]) for (const b of[-.36, .36]) q.k(.05, 1.62, .05, a, .81, b, DEMR);
      for (const y of[.36, 1.12]) {
        for (const b of[-.36, .36]) q.k(1.8, .05, .05, 0, y, b, DEMR);
        q.k(1.76, .14, .7, 0, y + .09, 0, '#8f8872');
        const c = bat[(v + (y > 1 ? 1: 0)) % 4];
        q.k(1.2, .05, .74, .24, y + .18, 0, c, 0, 0, rn() * .03);
        q.k(.3, .05, .72, -.24, y + .2, 0, '#b9b09a', .06);
        q.k(.34, .1, .46, -.66, y + .2, 0, '#cfc7b2', .1);
        if (v == 1 && y < 1) q.k(.5, .12, .4, .5, y + .23, .05, c, .6)
      }
      for (const s of[-1, 1]) q.k(.04, .3, .76, s * .9, 1.46, 0, DEMR);
      for (let i = 0; i < 4; i++) q.k(.04, .03, .22, .9, .5 + i * .2, .3, DEMR);
      q.k(.4, .2, .3, .4, .1, .12, TAH2, .1);
      q.k(.26, .14, .24, -.3, .08, .16, '#59603c', -.2);
      if (v == 2) {q.k(.7, .5, .02, -.4, .86, .4, '#7a5a4a'); q.k(.5, .44, .02, .35, .9, .4, '#5a6660')}
    });
    yap('yerYatak0', q => {
      q.k(1.5, .09, .66, 0, .05, 0, '#857c66', .02);
      q.k(1, .05, .68, .2, .11, 0, '#5a5346', .05);
      q.k(.3, .1, .4, -.56, .13, 0, '#b7ad97', .1)
    });
    yap('yerYatak1', q => {
      q.k(1.5, .1, .66, 0, .05, 0, '#6e6a5a', -.02);
      q.k(.9, .07, .7, .24, .12, .02, '#6d4a3e', -.08);
      q.k(.3, .1, .4, -.54, .13, .02, '#a59a80', -.1);
      q.k(.3, .22, .24, -.95, .11, .1, '#59603c', .4)
    });
    /* kum torbası: 1 m'lik sıra */
    for (let v = 0; v < 2; v++) yap('kumT' + v, q => {
      const rn = TOH(v * 13 + 6), K = ['#8b7d5c', '#7d7052', '#978866'];
      for (let r = 0; r < 5; r++) for (let i = 0; i < (r % 2 ? 2: 3); i++) {
        const x = (r % 2 ? -.25: -.36) + i * (r % 2 ? .5: .36);
        q.k(r % 2 ? .5: .37, .17, .36 - r * .02, x, .085 + r * .155, (rn() - .5) * .03, K[rn() * 3 | 0],
          (rn() - .5) * .08, 0, (rn() - .5) * .05)
      }
    });
    yap('mg', q => {
      for (let i = 0; i < 3; i++) {
        const a = [.5, -.5, Math.PI][i];
        q.k(.035, .035, .62, Math.sin(a) * .24, .27, Math.cos(a) * .24, KOYU, a, .72)
      }
      q.s(.05, .06, .12, 0, .52, 0, DEMR, 10);
      q.k(.09, .12, .5, 0, .62, -.02, '#2c3031');
      q.s(.022, .022, .62, 0, .64, .5, KOYU, 8, 1.57);
      q.s(.036, .036, .34, 0, .64, .36, '#34393a', 10, 1.57);
      q.s(.03, .03, .05, 0, .64, .8, KOYU, 8, 1.57);
      q.k(.05, .05, .12, 0, .6, -.3, KOYU);
      q.k(.18, .16, .16, -.15, .56, .02, ZYT);
      for (let i = 0; i < 5; i++) q.k(.05, .02, .05, -.06 - i * .01, .7 - i * .012, .02, '#b08d3c');
      q.k(.5, .34, .03, 0, .66, .2, '#4b5244', 0, -.08)
    });
    yap('muhKutu', q => {
      q.k(.5, .24, .28, 0, .12, 0, ZYT);
      q.k(.52, .05, .3, 0, .26, 0, '#5a5f42');
      q.k(.12, .02, .04, 0, .3, 0, KOYU);
      q.k(.2, .07, .005, 0, .13, .143, '#c4b98f')
    });
    yap('muhYig', q => {
      for (const [x, y, z, r]of[[-.26, 0, 0, .05], [.27, 0, .02, -.06], [0, .29, .01, .1]]) {
        q.k(.5, .24, .28, x, y + .12, z, y ? '#5f5a40': ZYT, r);
        q.k(.52, .05, .3, x, y + .26, z, '#565b40', r);
        q.k(.2, .07, .005, x, y + .13, z + .143, '#c4b98f', r)
      }
    });
    yap('bombaS', q => {
      q.k(1.1, .3, .42, 0, .15, 0, '#5c6042');
      for (let i = 0; i < 5; i++) {
        q.s(.05, .05, .34, -.4 + i * .2, .36, 0, '#6d6a3a', 9, 1.57);
        q.s(.005, .05, .1, -.4 + i * .2, .36, .22, '#7a5a2a', 9, 1.57)
      }
    });
    yap('dedektor', q => {
      for (const s of[-1, 1]) {
        q.k(.12, 2.05, .5, s * .62, 1.02, 0, '#7d8382');
        q.k(.02, 1.6, .34, s * .55, 1, 0, '#4c5254')
      }
      q.k(1.36, .2, .5, 0, 2.12, 0, '#6b7170');
      q.k(.5, .12, .01, 0, 2.12, .255, '#1d2a22')
    });
    yap('bariyerK', q => {
      q.k(.24, .9, .24, 0, .45, 0, '#7a3a2c');
      q.k(.3, .2, .3, 0, .98, 0, DEMR);
      for (let i = 0; i < 8; i++) q.k(.3, .09, .05, .3 + i * .3, 1, .0, i % 2 ? '#d8d2c0': '#a8322c');
      q.k(.3, .24, .12, -.28, 1, 0, KOYU)
    });
    /* mutfak ve lokanta */
    yap('mMasa', q => {
      for (let i = 0; i < 4; i++) q.k(1.5, .045, .19, 0, .7, -.3 + i * .2, i % 2 ? TAH: TAH2, 0, 0, (i - 1.5) * .004);
      for (const a of[-.6, .6]) {
        q.k(.08, .68, .08, a, .34, -.27, TAH);
        q.k(.08, .68, .08, a, .34, .27, TAH);
        q.k(.06, .06, .6, a, .24, 0, TAH)
      }
      q.k(1.2, .05, .06, 0, .24, 0, TAH)
    });
    yap('mYuvarlak', q => {
      q.s(.5, .5, .05, 0, .7, 0, TAH2, 18);
      q.s(.505, .505, .02, 0, .67, 0, TAH, 18);
      q.s(.05, .07, .66, 0, .35, 0, '#3f2f20', 9);
      for (let i = 0; i < 3; i++)
        q.k(.07, .05, .36, Math.sin(i * 2.1) * .16, .04, Math.cos(i * 2.1) * .16, '#3f2f20', i * 2.1)
    });
    yap('tabure', q => {
      q.s(.17, .17, .045, 0, .42, 0, TAH2, 12);
      for (let i = 0; i < 4; i++) {
        const a = .78 + i * 1.571;
        q.k(.04, .42, .04, Math.sin(a) * .12, .21, Math.cos(a) * .12, TAH, a, -.12)
      }
    });
    yap('mSandalye', q => {
      q.k(.38, .04, .38, 0, .43, 0, TAH2);
      for (const a of[-.16,
        .16]) {q.k(.04, .43, .04, a, .215, .16, TAH); q.k(.04, .9, .04, a, .45, -.17, TAH, 0, -.05)}
      for (const y of[.62, .8]) q.k(.36, .08, .025, 0, y, -.185, TAH2, 0, -.05)
    });
    yap('mSira', q => {
      q.k(1.5, .05, .3, 0, .42, 0, TAH2);
      for (const a of[-.6, .6]) {q.k(.07, .42, .26, a, .21, 0, TAH)}
      q.k(1.2, .06, .04, 0, .2, 0, TAH)
    });
    yap('bankM', q => {
      for (let i = 0; i < 3; i++) q.k(1.7, .035, .12, 0, .43, -.12 + i * .135, '#7a5a38');
      for (let i = 0; i < 2; i++) q.k(1.7, .12, .03, 0, .62 + i * .16, -.24 - i * .02, '#7a5a38', 0, -.1);
      for (const a of[-.68, .68]) {q.k(.05, .43, .4, a, .21, 0, DEMR); q.k(.05, .5, .05, a, .64, -.23, DEMR, 0, -.1)}
    });
    for (let v = 0; v < 3; v++) yap('sofra' + v, q => {
      const rn = TOH(v * 7 + 9), M = (x, z) => {
        q.s(.04, .035, .1, x, .77, z, ['#9aa09c', '#b9a98a', '#7a4a3a'][rn() * 3 | 0], 9);
        q.s(.034, .034, .005, x, .818, z, '#5a3a1a', 9)
      }, Tb = (x, z) => {
        q.s(.12, .09, .025, x, .735, z, '#bdb6a2', 14);
        q.s(.085, .085, .012, x, .75, z, ['#8a4a24', '#7d6a34', '#9a7a44'][rn() * 3 | 0], 10)
      };
      if (v == 0) {
        Tb(-.22, .08);
        M(.05, .2);
        M(.24, -.12);
        Tb(.16, .1)
      } else if (v == 1) {
        Tb(-.2, -.1);
        Tb(.2, .12);
        M(-.02, .22);
        M(.03, -.24);
        q.s(.035, .04, .2, -.28, .82, .16, '#3f5a3a', 8);
        q.s(.014, .03, .07, -.28, .95, .16, '#3f5a3a', 7)
      } else {
        M(-.16, .14);
        M(.2, -.06);
        q.k(.26, .06, .12, .02, .75, -.18, '#a87a44', .3);
        for (let i = 0; i < 4; i++) q.k(.055, .004, .085, -.08 + i * .07, .726 + i * .001, .06, '#d9d3c0', i * .4)
      }
      q.s(.028, .032, .09, 0, .765, .01, '#ddd2ae', 8)
    });
    yap('dokme', q => {
      /* büyük döküm ocak */
      q.k(2.6, .82, .86, 0, .5, 0, '#2f3132');
      q.k(2.7, .07, .94, 0, .94, 0, '#3a3d3e');
      for (const a of[-1.2, 1.2]) for (const b of[-.34, .34]) q.s(.05, .07, .12, a, .06, b, '#26282a', 8);
      for (let i = 0; i < 3; i++) {
        const x = -.86 + i * .86;
        q.k(.66, .46, .04, x, .52, .44, '#3b3f40');
        q.k(.56, .06, .03, x, .78, .455, '#5a4a36');
        q.s(.02, .02, .44, x, .7, .5, '#8f7a4c', 7, 0, 1.57)
      }
      for (let i = 0; i < 3; i++) q.s(.24, .24, .02, -.8 + i * .8, .98, 0, '#26282a', 18);
      q.s(.26, .24, .34, -.8, 1.15, 0, '#6b706c', 18);
      q.s(.265, .265, .02, -.8, 1.33, 0, '#4c5150', 18);
      q.s(.23, .23, .01, -.8, 1.325, 0, '#8a5a2c', 18);
      q.s(.17, .19, .2, .02, 1.08, .02, '#7a4a30', 16);
      q.s(.16, .17, .03, .02, 1.19, .02, '#8f5a3a', 16);
      q.s(.2, .2, .05, .82, 1.0, 0, KOYU, 18);
      q.k(.24, .02, .04, 1.1, 1.02, .12, KOYU, -.5);
      q.s(.16, .18, 2.2, .95, 2.05, -.28, '#3a3634', 14);
      for (const y of[1.3, 2.0, 2.7]) q.s(.19, .19, .05, .95, y, -.28, '#5a4a3c', 14)
    });
    yap('tavaAski', q => {
      q.k(2.2, .04, .04, 0, 1.98, 0, DEMR);
      for (let i = 0; i < 7; i++) {
        const x = -.95 + i * .32;
        q.k(.012, .12, .012, x, 1.9, 0, '#8f9696');
        if (i % 3 == 0) {q.s(.13, .13, .03, x, 1.66, 0, KOYU, 14, 1.57); q.k(.03, .2, .015, x, 1.84, 0, KOYU)}
          else if (i % 3 == 1) {
          q.k(.02, .3, .012, x, 1.72, 0, '#8f9696');
          q.s(.05, .03, .04, x, 1.56, .02, '#8f9696', 9, 1.3)
        } else {q.s(.09, .08, .1, x, 1.74, 0, '#7a4a30', 12); q.k(.02, .06, .02, x, 1.83, 0, '#7a4a30')}
      }
    });
    yap('fici2', q => {
      q.s(.26, .26, .78, 0, .42, 0, '#6a4a2c', 16);
      q.s(.29, .29, .3, 0, .42, 0, '#745232', 16);
      for (const y of[.14, .32, .54, .72]) q.s(.293, .293, .03, 0, y, 0, DEMR, 16);
      q.s(.02, .02, .12, 0, .24, .32, '#a8843c', 7, 1.57);
      q.k(.02, .08, .02, 0, .29, .36, '#a8843c')
    });
    yap('raflik', q => {
      /* içki ve erzak rafı */
      for (const s of[-1, 1]) q.k(.05, 1.9, .34, s * .95, .95, 0, TAH);
      q.k(1.9, 1.9, .03, 0, .95, -.16, '#3f2f20');
      const rn = TOH(19);
      for (let i = 0; i < 5; i++) {
        const y = .12 + i * .42;
        q.k(1.9, .04, .34, 0, y, 0, TAH2);
        let x = -.86;
        while (x < .84) {
          const j = rn();
          if (j < .5) {
            const c = ['#3f5a3a', '#6a3a22', '#8a7a3a', '#4a5a5c', '#7a2a22'][rn() * 5 | 0];
            q.s(.042, .045, .17, x, y + .1, .02, c, 8);
            q.s(.014, .03, .08, x, y + .225, .02, c, 7);
            x += .11
          }
            else if (j < .75) {q.s(.06, .06, .13, x + .02, y + .085, .02, CNL[rn() * 10 | 0], 10); x += .15}
              else if (j < .9) {q.s(.085, .07, .15, x + .04, y + .095, .02, '#8a5a3a', 10); x += .2} else x += .14
        }
      }
    });
    yap('barTez', q => {
      q.k(1, .86, .5, 0, .43, 0, TAH);
      for (let i = 0; i < 4; i++) q.k(.23, .7, .03, -.375 + i * .25, .44, .255, i % 2 ? '#5f452b': '#6b4e31');
      q.k(1.004, .07, .66, 0, .9, .03, '#4a3220');
      q.k(1.004, .06, .05, 0, .2, .32, '#a8843c')
    });
    /* kasap */
    yap('etRay', q => {
      q.k(4.4, .05, .05, 0, 2.05, 0, DEMR);
      for (const a of[-2.1, 2.1]) q.k(.06, 2.05, .06, a, 1.02, 0, DEMR);
      const rn = TOH(5);
      const but = (x) => {
        q.k(.015, .16, .015, x, 1.96, 0, '#9aa0a0');
        q.s(.05, .13, .34, x, 1.72, 0, '#a4483a', 10, 0, .04);
        q.t(.14, x, 1.5, .01, '#97392e', 1.15);
        q.t(.1, x + .02, 1.36, .02, '#c9a894', .8);
        q.s(.022, .022, .16, x, 1.9, 0, '#d8cfba', 7)
      }, kab = x => {
        q.k(.015, .14, .015, x, 1.97, 0, '#9aa0a0');
        q.k(.26, .62, .1, x, 1.58, 0, '#8f3429', .2);
        for (let i = 0; i < 6; i++) q.k(.27, .022, .02, x, 1.36 + i * .085, .055, '#d9c4ae', .2);
        q.t(.09, x, 1.9, 0, '#a4483a')
      }, sos = x => {
        for (let j = 0; j < 3; j++) for (let i = 0; i < 5; i++) {
          const a = i / 4 * Math.PI;
          q.s(.028, .028, .15, x + j * .12 - .12 + Math.cos(a) * .05, 1.95 - Math.sin(a) * .2 - .03 * j, .02 * j,
            '#7a2f22', 7, 0, a * 1.2)
        }
      }, tav = x => {
        q.s(.012, .012, .1, x, 1.98, 0, '#8a6a45', 5);
        q.t(.09, x, 1.72, 0, '#cdb294', 1.5);
        q.s(.02, .028, .2, x, 1.9, 0, '#cdb294', 7);
        for (const s of[-1, 1]) q.s(.018, .014, .18, x + s * .05, 1.52, 0, '#c99a4a', 6)
      };
      but(-1.8);
      kab(-1.32);
      but(-.85);
      sos(-.3);
      tav(.12);
      tav(.34);
      kab(.85);
      but(1.3);
      sos(1.8)
    });
    yap('kutuk', q => {
      q.s(.36, .38, .62, 0, .31, 0, '#6b4d2f', 14);
      q.s(.355, .355, .02, 0, .625, 0, '#a8845a', 14);
      q.k(.3, .05, .2, -.05, .655, .05, '#a4483a', .4);
      q.k(.12, .04, .1, .16, .65, -.1, '#8f3429', -.3);
      q.k(.03, .14, .24, .12, .72, .12, '#a9b1b3', .6, .5);
      q.k(.035, .035, .16, .24, .83, .28, TAH, .6, .5)
    });
    yap('kasTez', q => {
      q.k(1, .82, .56, 0, .41, 0, '#8f8f86');
      for (let i = 0; i < 4; i++) q.k(.24, .7, .015, -.375 + i * .25, .42, .285, i % 2 ? '#a3a298': '#98978d');
      q.k(1.004, .05, .66, 0, .85, .02, '#b9b8ae')
    });
    for (let v = 0; v < 3; v++) yap('etTep' + v, q => {
      q.k(.62, .025, .4, 0, .89, 0, '#8f9696');
      const rn = TOH(v * 3 + 8);
      for (let i = 0; i < 7; i++) {
        const x = -.22 + (i % 4) * .15, z = i < 4 ? -.09: .09;
        v == 0 ? q.k(.13, .05, .14, x, .93, z, rn() < .5 ? '#a4483a': '#8f3429', rn()):
          v == 1 ? q.s(.03, .03, .17, x, .925, z, '#7a2f22', 7, 1.57, rn()):
            q.t(.07, x, .94, z, rn() < .5 ? '#cdb294': '#b9785a', .7)
      }
    });
    yap('terazi', q => {
      q.k(.24, .1, .24, 0, .93, 0, '#a8322c');
      q.k(.04, .22, .04, 0, 1.05, 0, DEMR);
      q.k(.44, .03, .03, 0, 1.16, 0, DEMR, 0, 0, .07);
      for (const s of[-1, 1]) {
        q.s(.1, .07, .03, s * .2, 1.02 + s * .02, 0, '#a8843c', 12);
        q.k(.008, .12, .008, s * .2, 1.09, 0, DEMR)
      }
    });
    /* tamirci, eskici, terzi */
    yap('motorT', q => {
      q.k(.9, .5, .5, 0, .5, 0, '#5b4a3a');
      q.k(1.1, .12, .6, 0, .14, 0, DEMR);
      q.s(.2, .2, .2, -.55, .5, 0, DEMR, 14, 0, 1.57);
      q.s(.07, .07, .24, -.6, .5, 0, '#8f9696', 10, 0, 1.57);
      for (let i = 0; i < 4; i++) {
        q.s(.07, .08, .16, -.27 + i * .18, .83, .05, '#6d6f6c', 10);
        q.k(.015, .12, .015, -.27 + i * .18, .96, .05, '#a8322c')
      }
      q.s(.05, .05, .7, .1, .7, -.28, PASL, 9, 0, 1.57);
      q.s(.13, .13, .3, .5, .62, .12, '#3c5a68', 12);
      q.k(.2, .14, .02, .2, .5, .26, '#c9b98a')
    });
    yap('jenBuyuk', q => {
      q.k(2.5, .2, 1.1, 0, .12, 0, DEMR);
      q.k(1.5, .9, .9, -.3, .68, 0, '#4c5a4a');
      q.k(1.52, .1, .92, -.3, 1.17, 0, '#3e4a3d');
      for (let i = 0; i < 7; i++) q.k(.05, .6, .02, -.9 + i * .2, .68, .46, '#374236');
      q.s(.36, .36, .5, .86, .62, 0, '#6b5a34', 18, 0, 1.57);
      q.s(.38, .38, .06, .62, .62, 0, DEMR, 18, 0, 1.57);
      q.k(.46, .5, .2, .95, 1.15, 0, '#8f8a78');
      for (const [x, c]of[[-.1, '#a8322c'], [0, '#c9a13a'], [.1, '#4d9471']])
        q.s(.025, .025, .02, .95 + x, 1.28, .105, c, 9, 1.57);
      q.s(.07, .07, .02, .86, 1.13, .105, '#d8d2c0', 12, 1.57);
      q.s(.07, .07, .02, 1.05, 1.13, .105, '#d8d2c0', 12, 1.57);
      q.s(.06, .06, 1.9, -.8, 2, -.2, PASL, 10);
      q.s(.09, .09, .3, -.8, 1.4, -.2, '#4a3a2e', 10);
      q.k(.5, .3, .36, -.3, 1.36, .1, '#7a3a2c')
    });
    yap('hurdaY', q => {
      const rn = TOH(23);
      for (let i = 0; i < 26; i++) {
        const a = rn() * 6.28, d = rn() * .55, h = (1 - d) * .6;
        q.k(.1 + rn() * .35, .04 + rn() * .09, .08 + rn() * .24, Math.sin(a) * d, rn() * h + .05, Math.cos(a) * d,
          [PASL, DEMR, '#7a5a3c', '#5d6462', '#4b3a2e'][rn() * 5 | 0], rn() * 3, rn() - .5, rn() - .5)
      }
      q.s(.2, .2, .07, .3, .28, .3, KOYU, 14, 1.2);
      q.s(.05, .05, .6, -.2, .5, .1, '#7d8382', 9, .8, .6)
    });
    yap('radyoM', q => {
      q.k(.62, .38, .3, 0, .19, 0, '#5a3a22');
      q.k(.34, .26, .02, -.1, .2, .155, '#b59a62');
      for (let i = 0; i < 5; i++) q.k(.32, .012, .01, -.1, .1 + i * .05, .168, '#4a3220');
      q.k(.16, .08, .01, .18, .28, .155, '#e8c46a');
      for (const x of[.13, .23]) q.s(.028, .028, .03, x, .13, .165, '#d8d2c0', 9, 1.57);
      q.k(.01, .5, .01, .25, .6, -.1, '#9aa0a0', 0, 0, -.25)
    });
    yap('telsizM', q => {
      q.k(1.5, .72, .62, 0, .36, 0, '#54574a');
      q.k(1.56, .05, .68, 0, .74, 0, '#3f4238');
      q.k(.6, .44, .36, -.36, .99, -.08, '#4b5244');
      q.k(.5, .36, .34, .28, .95, -.1, '#3e4540');
      for (let i = 0; i < 8; i++)
        q.s(.02, .02, .02, -.56 + i % 4 * .13, 1.08 - (i >> 2) * .12, .11, ['#d8d2c0', '#a8322c', '#c9a13a'][i % 3],
          8, 1.57);
      q.k(.2, .12, .01, -.3, .86, .105, '#d9a13c');
      q.s(.07, .07, .01, .2, 1.02, .075, '#d8d2c0', 12, 1.57);
      q.s(.07, .07, .01, .38, 1.02, .075, '#d8d2c0', 12, 1.57);
      q.k(.08, .05, .2, .58, .79, .14, KOYU, .4);
      q.k(.3, .01, .22, -.05, .77, .2, '#d9d3c0', .2);
      q.s(.005, .005, 1.3, -.6, 1.8, -.2, '#9aa0a0', 5)
    });
    yap('haritaM', q => {
      q.k(2.1, .07, 1.2, 0, .76, 0, TAH);
      for (const a of[-.9, .9]) for (const b of[-.48, .48]) q.k(.1, .74, .1, a, .37, b, TAH);
      q.k(1.7, .01, .95, -.05, .802, 0, '#cdbf95', .03);
      const L = '#7a5a3c';
      for (const [w, x, z, r]of[[1.5, 0, .1, .12], [1.2, -.1, -.2, -.2], [.8, .3, .2, 1.2], [.7, -.5, 0, 1.7]])
        q.k(w, .004, .02, x, .81, z, L, r);
      for (const [x, z, c]of[[-.5, .2, '#a8322c'], [.3, -.15, '#a8322c'], [.6, .25, '#3f6f8f'],
        [-.1, .05, '#c9a13a']]) {q.s(.02, .02, .09, x, .85, z, c, 7); q.t(.028, x, .91, z, c)}
      q.k(.2, .02, .3, .9, .81, .3, '#59603c', .3);
      q.s(.05, .04, .1, -.9, .85, .4, '#9aa09c', 9)
    });
    yap('dikisM', q => {
      q.k(1, .05, .56, 0, .72, 0, TAH2);
      for (const s of[-1, 1]) q.k(.05, .7, .4, s * .42, .36, 0, KOYU);
      q.k(.7, .03, .2, 0, .1, .05, KOYU);
      q.k(.42, .05, .18, 0, .77, 0, '#1d1e20');
      q.k(.09, .24, .1, .16, .9, 0, '#1d1e20');
      q.k(.36, .09, .09, 0, 1.0, 0, '#1d1e20');
      q.k(.08, .16, .08, -.16, .9, 0, '#1d1e20');
      q.s(.08, .08, .03, .22, .99, 0, '#a8843c', 12, 0, 1.57);
      q.k(.3, .02, .3, -.2, .77, .12, '#7a4a3a', .3)
    });
    for (let v = 0; v < 3; v++) yap('kumasT' + v, q => {
      const rn = TOH(v * 3 + 1);
      for (let j = 0; j < 3; j++)
        for (let i = 0; i < 4 - j; i++)
          q.s(.09, .09, .86, 0, .1 + j * .16, -.28 + i * .18 + j * .09, SLK[rn() * 8 | 0], 10, 0, 1.57)
    });
    yap('saatRaf', q => {
      q.k(1.8, 1.5, .05, 0, 1.25, 0, '#4a3626');
      const rn = TOH(41);
      for (let i = 0; i < 9; i++) {
        const x = -.7 + i % 3 * .68 + (rn() - .5) * .1, y = .75 + (i / 3 | 0) * .46, r = .1 + rn() * .08;
        if (rn() < .6) {
          q.s(r, r, .05, x, y, .05, ['#8a6a3a', '#6b4a2e', '#5a5e5c'][rn() * 3 | 0], 16, 1.57);
          q.s(r * .84, r * .84, .055, x, y, .052, '#e0d9c4', 16, 1.57);
          q.k(.012, r * .7, .01, x, y + r * .3, .085, KOYU, 0, 0, rn() * 3);
          q.k(.012, r * .5, .01, x + r * .2, y, .085, KOYU, 0, 0, 1.2)
        } else {
          q.k(.3, .24, .03, x, y, .04, '#a8843c');
          q.k(.24, .18, .032, x, y, .043, ['#5a6a5c', '#7a4a3a', '#4a5a6a'][rn() * 3 | 0])
        }
      }
    });
    for (let v = 0; v < 3; v++) yap('ivirZ' + v, q => {
      const rn = TOH(v * 11 + 3);
      for (let i = 0; i < 8; i++) {
        const x = -.42 + i % 4 * .27, z = i < 4 ? -.13: .13, j = rn();
        j < .25 ? (q.s(.05, .06, .14, x, .97, z, '#a8843c', 9), q.t(.035, x, 1.06, z, '#a8843c')):
          j < .45 ? q.k(.16, .12, .1, x, .96, z, CNL[rn() * 10 | 0], rn()):
            j < .6 ? q.s(.055, .035, .09, x, .945, z, '#c9c2b0', 10):
              j < .75 ?
                (q.k(.13, .02, .18, x, .91, z, KTP[rn() * 7 | 0], rn()),
                  q.k(.13, .02, .18, x, .935, z, KTP[rn() * 7 | 0], rn())):
                q.t(.055, x, .95, z, ['#7fa9b8', '#7a4a3a', '#6b706c'][rn() * 3 | 0])
      }
    });
    yap('gitarD', q => {
      q.s(.16, .16, .08, 0, .18, 0, '#8a5a2c', 14, 1.57);
      q.s(.125, .125, .08, 0, .38, 0, '#8a5a2c', 14, 1.57);
      q.k(.045, .5, .03, 0, .72, .01, '#3a2718');
      q.k(.07, .12, .03, 0, 1, .01, '#2c1d12')
    });
    /* sokak tezgâhı, sebze, su */
    for (let v = 0; v < 3; v++) yap('sebzeT' + v, q => {
      for (const a of[-.62, .62]) for (const b of[-.3, .3]) q.k(.06, .66, .06, a, .33, b, TAH);
      q.k(1.4, .06, .8, 0, .66, 0, TAH2);
      const C = [['#8a7a4a', '#a8432f', '#6d8a3f'], ['#b5652f', '#7a5a3a', '#c9b06a'],
        ['#d6cdb8', '#8f7a5c', '#7a3a5c']][v],
        rn = TOH(v + 2);
      for (let k = 0; k < 3; k++) {
        const x = -.45 + k * .45;
        q.k(.42, .14, .7, x, .76, 0, '#5a4128');
        for (let i = 0; i < 14; i++)
          q.t(.055 + rn() * .02, x - .13 + i % 3 * .13, .84 + rn() * .03, -.27 + (i / 3 | 0) * .135, C[k], .9)
      }
    });
    yap('suTank', q => {
      for (const a of[-.5, .5]) for (const b of[-.5, .5]) q.k(.1, .7, .1, a, .35, b, PASL);
      q.k(1.3, .08, 1.3, 0, .72, 0, PASL);
      q.s(.62, .62, 1.2, 0, 1.36, 0, '#4a6470', 22);
      for (const y of[.86, 1.36, 1.86]) q.s(.635, .635, .04, 0, y, 0, '#3a4c55', 22);
      q.s(.2, .62, .16, 0, 2.03, 0, '#40565f', 22);
      q.s(.03, .03, .3, 0, .86, .7, '#a8843c', 8, 1.57);
      q.k(.03, .12, .03, 0, .8, .84, '#a8843c');
      q.k(.12, .03, .03, 0, .96, .76, '#a8322c');
      q.s(.15, .12, .24, 0, .13, .85, '#7d8382', 14)
    });
    yap('kovaM', q => {
      q.s(.15, .11, .26, 0, .13, 0, '#7d8382', 14);
      q.s(.13, .13, .01, 0, .24, 0, '#35505c', 14)
    });
    yap('kitapR', q => {
      for (const s of[-1, 1]) q.k(.04, 1.5, .3, s * .6, .75, 0, TAH);
      const rn = TOH(61);
      for (let i = 0; i < 4; i++) {
        const y = .08 + i * .44;
        q.k(1.2, .04, .3, 0, y, 0, TAH2);
        let x = -.55;
        while (x < .5) {
          const w = .03 + rn() * .04, h = .2 + rn() * .12;
          if (rn() < .86) q.k(w, h, .2, x, y + .02 + h / 2, 0, KTP[rn() * 7 | 0], 0, 0, rn() < .1 ? .2: 0);
          x += w + .004
        }
      }
    });
    yap('tahtaK', q => {
      q.k(1.9, 1.1, .04, 0, 1.35, 0, TAH);
      q.k(1.78, .98, .05, 0, 1.35, .006, '#26382f');
      for (const [w, x, y]of[[.7, -.4, 1.65], [.5, .4, 1.62], [.9, -.3, 1.45], [.4, .5, 1.4], [.6, -.42, 1.22]])
        q.k(w, .02, .052, x, y, .007, '#c9cfc4');
      q.s(.12, .12, .053, .52, 1.14, .007, '#c9cfc4', 14, 1.57);
      q.s(.1, .1, .055, .52, 1.14, .007, '#26382f', 14, 1.57);
      q.k(1.7, .04, .08, 0, .82, .04, TAH2);
      for (const s of[-1, 1]) q.k(.05, 1.9, .05, s * .9, .95, -.03, TAH)
    });
    for (let v = 0; v < 2; v++) yap('mantarR' + v, q => {
      for (const a of[-.88, .88]) for (const b of[-.28, .28]) q.k(.05, 1.5, .05, a, .75, b, DEMR);
      const rn = TOH(v * 7 + 2);
      for (let j = 0; j < 3; j++) {
        const y = .24 + j * .48;
        q.k(1.76, .13, .58, 0, y, 0, '#4a3826');
        q.k(1.7, .03, .52, 0, y + .07, 0, '#2b2118');
        for (let i = 0; i < 16; i++) {
          const x = -.78 + rn() * 1.56, z = -.2 + rn() * .4, h = .05 + rn() * .08;
          q.s(.012, .016, h, x, y + .08 + h / 2, z, '#d9cfb8', 6);
          q.t(.028 + rn() * .025, x, y + .08 + h, z, v ? '#c9b48f': '#b98a5c', .6)
        }
      }
    });
    yap('fideR', q => {
      q.k(1.7, .08, .6, 0, .62, 0, DEMR);
      for (const a of[-.75, .75]) for (const b of[-.24, .24]) q.k(.05, .6, .05, a, .3, b, DEMR);
      const rn = TOH(8);
      for (let i = 0; i < 3; i++) q.s(.06, .06, 1.64, 0, .69, -.2 + i * .2, '#b9b8ae', 9, 0, 1.57);
      for (let i = 0; i < 27; i++) {
        const x = -.74 + (i % 9) * .185, z = -.2 + (i / 9 | 0) * .2;
        for (let k = 0; k < 4; k++)
          q.k(.05, .012, .14, x + Math.sin(k * 1.57 + i) * .05, .8 + rn() * .05, z + Math.cos(k * 1.57 + i) * .05,
            rn() < .5 ? '#4f7a36': '#6b9440', k * 1.57 + i, -.5)
      }
    });
    yap('dolapA', q => {
      for (let i = 0; i < 2; i++) {
        const x = -.24 + i * .48;
        q.k(.46, 1.75, .46, x, .9, 0, '#58604a');
        q.k(.4, 1.62, .02, x, .9, .235, '#626b52');
        for (let j = 0; j < 3; j++) q.k(.24, .015, .01, x, 1.5 + j * .06, .25, '#33382b');
        q.k(.03, .12, .03, x + .14, .95, .255, '#9aa0a0')
      }
      q.k(.5, .2, .4, -.1, 1.87, 0, ZYT, .1)
    });
    yap('kazan', q => {
      /* istasyonun kalbi: kömürlü kazan */
      q.s(1.05, 1.15, 1.9, 0, 1.05, 0, '#3a3735', 26);
      q.s(.7, 1.05, .36, 0, 2.18, 0, '#33302e', 26);
      for (const y of[.25, .8, 1.4, 1.95]) q.s(1.13 - y * .03, 1.15 - y * .03, .09, 0, y, 0, '#5a4636', 26);
      for (let i = 0; i < 22; i++) {
        const a = i / 22 * 6.283;
        for (const y of[.8, 1.4]) q.t(.035, Math.sin(a) * 1.12, y, Math.cos(a) * 1.12, '#6b5644')
      }
      q.k(.86, .7, .16, 0, .78, 1.08, '#26282a');
      q.k(1.02, .09, .2, 0, 1.18, 1.08, '#4a4038');
      q.k(1.02, .09, .2, 0, .4, 1.08, '#4a4038');
      q.k(.4, .62, .05, -.66, .78, 1.2, '#2f3132', -.9);
      q.s(.3, .3, 2.6, 0, 3.4, -.2, '#3a3634', 16);
      for (const y of[2.7, 3.5]) q.s(.33, .33, .07, 0, y, -.2, '#5a4636', 16);
      for (const [x, y]of[[.5, 1.66], [-.45, 1.66]]) {
        q.s(.11, .11, .05, x, y, .98, '#a8843c', 14, 1.57);
        q.s(.09, .09, .06, x, y, .985, '#e0d9c4', 14, 1.57);
        q.k(.012, .08, .01, x, y + .02, 1.02, '#a8322c', 0, 0, .6)
      }
      for (const s of[-1, 1]) {
        q.s(.09, .09, 2.2, s * 1.9, 1.7, -.5, PASL, 12, 0, 1.57);
        q.s(.12, .12, .12, s * 1.35, 1.7, -.5, DEMR, 12, 0, 1.57);
        q.s(.15, .15, .03, s * 1.5, 1.95, -.5, '#a8322c', 12)
      }
    });
    yap('komur', q => {
      const rn = TOH(33);
      for (let i = 0; i < 46; i++) {
        const a = rn() * 6.28, d = Math.sqrt(rn()) * .75, h = Math.max(0, .5 - d * .6);
        q.k(.13 + rn() * .12, .11 + rn() * .1, .13 + rn() * .1, Math.sin(a) * d, rn() * h + .05, Math.cos(a) * d,
          rn() < .5 ? '#17181a': '#212326', rn() * 3, rn(), rn())
      }
      q.k(.04, .04, 1, .7, .45, .2, TAH, .6, -.7);
      q.k(.24, .02, .3, .42, .13, -.12, '#6b706c', .6, .2)
    });
    yap('odunY', q => {
      const rn = TOH(12);
      for (let j = 0; j < 4; j++)
        for (let i = 0; i < 6 - j; i++)
          q.s(.08, .08, .7 + rn() * .1, 0, .09 + j * .14, -.42 + i * .165 + j * .082,
            rn() < .5 ? '#6b4d2f': '#5a4028', 8, 0, 1.57)
    });
    yap('dikenliT', q => {
      for (let i = 0; i < 14; i++) {
        const a = i * .9;
        q.s(.008, .008, .42, -.5 + i * .077, .2 + Math.sin(a) * .17, Math.cos(a) * .17, '#7a7f7e', 4, a, .7)
      }
    });
    yap('hedik', q => {q.k(1.5, .06, .4, 0, .03, 0, TAH)});
    yap('drezin', q => {
      /* zırhlı ray arabası */
      q.k(3.6, .16, 1.5, 0, .46, 0, DEMR);
      for (const x of[-1.2, 1.2]) for (const z of[-.62, .62]) q.s(.27, .27, .12, x, .27, z, KOYU, 18, 1.57);
      q.k(3.5, .62, .08, 0, .84, .74, '#4b5244', 0, -.12);
      q.k(3.5, .62, .08, 0, .84, -.74, '#4b5244', 0, .12);
      q.k(.08, .62, 1.46, 1.76, .84, 0, '#454b3e', 0, 0, .14);
      q.k(.08, .62, 1.46, -1.76, .84, 0, '#454b3e', 0, 0, -.14);
      for (let i = 0; i < 9; i++) q.t(.03, -1.5 + i * .375, 1.08, .76, '#6b7060');
      q.k(1, .9, 1.2, -.9, 1.2, 0, '#525943');
      q.k(1.06, .08, 1.3, -.9, 1.68, 0, '#454b3e');
      q.k(.04, .26, .8, -.38, 1.42, 0, '#1a2226');
      q.k(.6, .24, .02, -.9, 1.42, .612, '#1a2226');
      q.s(.06, .06, .5, -1.2, 1.9, .3, PASL, 9);
      q.s(.13, .13, .1, 1.84, 1, .45, '#d8d2c0', 14, 0, 1.57);
      q.s(.13, .13, .1, 1.84, 1, -.45, '#d8d2c0', 14, 0, 1.57);
      q.s(.3, .34, .1, .8, .62, 0, DEMR, 18);
      q.k(.09, .12, .6, .8, 1.24, 0, KOYU, 1.57);
      q.s(.022, .022, .7, 1.3, 1.26, 0, KOYU, 8, 0, 1.57);
      q.k(.06, .6, .06, .8, .9, 0, DEMR);
      q.k(.03, .4, .56, 1, 1.26, 0, '#4b5244');
      q.k(.4, .24, .28, .1, .68, .42, ZYT);
      q.k(.4, .24, .28, .1, .68, -.42, ZYT);
      q.k(.36, .08, .012, -.9, 1.1, .612, '#d8d2c0')
    });
    yap('hedefT', q => {
      q.k(.05, .5, .05, 0, .3, 0, DEMR);
      q.k(.3, .06, .16, 0, .08, 0, DEMR);
      q.k(.62, .95, .03, 0, .98, 0, '#c9b98a');
      q.s(.13, .13, .034, 0, 1.32, 0, '#2a2622', 18, 1.57);
      q.k(.46, .62, .034, 0, .88, 0, '#2a2622');
      for (const [r, c, z]of[[.2, '#d8d2c0', .02], [.145, '#a8322c', .022], [.09, '#d8d2c0', .024],
        [.045, '#a8322c', .026]])
        q.s(r, r, .004, 0, .95, z, c, 22, 1.57)
    });
    yap('bardak', q => {
      q.s(.042, .037, .1, 0, 0, 0, '#a9a48f', 10);
      q.s(.036, .036, .004, 0, .049, 0, '#4a2f18', 10);
      q.k(.012, .06, .03, .05, 0, 0, '#a9a48f')
    });
    yap('gitar', q => {
      q.s(.19, .19, .09, 0, 0, -.2, '#8a5a2c', 16);
      q.s(.15, .15, .09, 0, 0, .04, '#8a5a2c', 16);
      q.s(.05, .05, .092, 0, .001, -.04, '#1d140c', 12);
      q.k(.05, .03, .52, 0, .045, .34, '#3a2718');
      q.k(.08, .03, .14, 0, .04, .66, '#2c1d12');
      q.k(.1, .02, .03, 0, .055, -.24, '#2c1d12')
    });
    yap('gazete', q => {
      for (const s of[-1, 1]) q.k(.26, .005, .36, s * .125, .0, 0, '#cfc8b2', 0, 0, s * -.18);
      for (let i = 0; i < 5; i++)
        for (const s of[-1, 1]) q.k(.18, .006, .018, s * .13, .004, -.12 + i * .06, '#6b675c', 0, 0, s * -.18)
    });
    yap('kitapE', q => {
      for (const s of[-1, 1]) q.k(.13, .02, .2, s * .065, 0, 0, '#e0d9c4', 0, 0, s * -.2);
      q.k(.28, .012, .21, 0, -.014, 0, '#7a3a2c')
    })
  }
  for (let v = 1; v < 4; v++) yap('yorgan' + v % 3, q => {
    const c = ['#5b5548', '#6d4a3e', '#4a5560'][v % 3];
    q.k(.64, .12, 1.12, 0, .06, -.1, c);
    q.k(.5, .3, 1.08, 0, .15, -.1, c, 0, .02);
    q.k(.36, .38, .98, 0, .17, -.1, c, .03, .02)
  });
  yap('metroGir', q => {
    /* sokaktaki metro merdiveni */
    q.k(3.2, .02, 2.1, 0, .05, 0, '#0b0b0b');
    for (let i = 0; i < 6; i++)
      q.k(2.9, .05, .3, 0, .09 - i * .005, .85 - i * .3,
        ['#77736a', '#5f5c55', '#4a4843', '#35342f', '#24231f', '#151412'][i]);
    for (const s of[-1, 1]) {
      q.k(.22, .75, 2.3, s * 1.65, .37, 0, '#6f6b61');
      q.k(.26, .07, 2.4, s * 1.65, .78, 0, '#8a867a');
      for (let i = 0; i < 4; i++) q.k(.04, .4, .04, s * 1.65, 1, -.9 + i * .6, DEMR);
      q.k(.05, .05, 2, s * 1.65, 1.2, 0, DEMR)
    }
    q.k(3.5, .95, .22, 0, .47, -1.2, '#6f6b61');
    for (const s of[-1, 1]) q.k(.09, 2.5, .09, s * 1.5, 1.25, -1.2, DEMR);
    q.k(3.3, .55, .1, 0, 2.4, -1.2, '#7a1f1a');
    q.k(.5, .5, .13, -1.2, 2.4, -1.18, '#e6dcc2');
    for (const [x, r, h]of[[-1.34, 0, .36], [-1.06, 0, .36], [-1.25, .5, .24], [-1.15, -.5, .24]])
      q.k(.06, h, .15, x, h < .3 ? 2.45: 2.4, -1.17, '#7a1f1a', 0, 0, r);
    q.k(2.2, .05, .12, .3, 2.4, -1.18, '#e6dcc2')
  });
}
/* ==== METRO İSTASYONU: plan ve yapı ====
   z 0-4 üst kat (yalnız görünür), 5-9 kuzey dükkânları, 10-17 kuzey peronu, 18-23 ray çukuru ve vagonlar,
   24-32 güney peronu, 33-41 odalar, 42-45 ikinci hat. x batıdan (kapı) doğuya. */
PLACES.tren = {n: 'Tren', w: 34, h: 30, g: '#222', z: -99, met: 1, gizli: 1, mix: []};
PLACES.metro = {n: 'Metro: Son Durak', d: 'Güvenli bölge, savaş yok. Tüccarlar, lokanta ve atış poligonu burada.',
  w: 58, h: 42, g: '#3a3630', z: -99, met: 1, mix: []};
const VAG = [[7, 14, 'tren'], [24, 14, 'yatak'], [41, 14, 'mantar']],
  /* dükkânlar: x0, genişlik, zemin, duvar */
  DUK = {karargah: [4, 9], silah: [14, 8], poligon: [23, 15], lokanta: [39, 16]},
  SUT = [12, 20, 28, 36, 44, 52];
Object.assign(GOR,
  {mRevir: [['karo', '#a9aca2', '#6e736c'], ['siva', '#8f9a90'], ['fayans', '#c9cdc2'], '#5d7568'],
    mKogus: [['beton', '#6b665c'], ['tahta', '#7a5f42'], ['tahta', '#6b5036'], '#3a2a1c'],
    mHamam: [['karo', '#8d8f88', '#55584f'], ['siva', '#8a8f84'], ['fayans', '#9fb0ab'], '#5f6b66'],
    mAile: [['parke', '#6e5136'], ['tahta', '#8a6f50'], ['tahta', '#6f5439'], '#3a2a1c'],
    mAile2: [['parke', '#64492f'], ['siva', '#8d8468'], ['tahta', '#5f5c48'], '#3f3a2a'],
    mAile3: [['parke', '#715338'], ['siva', '#7d6a5a'], ['tahta', '#6b4a38'], '#3a2418'],
    mDepo: [['beton', '#5f5d55'], ['blok', '#6f6f64'], ['blok', '#585c4c'], '#a8892f']});
Object.assign(ESYA, {'ş': ['ranza', '', .14, 0, 1], 'ç': ['dolapA', '', .24]});
Object.assign(PLAN,
  {m1: {lt: 'eczane', oda: {1: 'mRevir'},
    p: [[1, 1,
      ['xxx.....ZZNP', '............', 'Uo.....ZZN..', '............', 'I......ZZN..', '..1.........',
        'TKKE...ZZN.w']]]},
    m2: {lt: 'crate', oda: {1: 'mKogus'},
      p: [[1, 1,
        ['şşşş.......şşşş', '................', 'N..............N', 'şşşş..MM...şşşşN', '................',
          'ç.....1........ç', 'şşşş.şş..şş.şşşş']]]},
    m3: {lt: 'crate', oda: {1: 'mHamam', 2: 'mHamam'},
      p: [[1, 1, ['dd....LL', '........', 'd.1.....', '###+####', 'WL#bb...', '..+.2...', 'WL#..T..']]]},
    m4: {lt: 'mutfak', oda: {1: 'mAile'}, p: [[1, 1, ['ZZ.N', '....', 'S...', 'S.m.', '....', '1..T', 'Tl.E']]]}});
const ODAM = [{id: 'm1', x: 5, y: 33, w: 14, h: 9, d: [['n', 5]], in: 'revir'},
  {id: 'm2', x: 21, y: 33, w: 18, h: 9, d: [['n', 7]], in: 'kogus'},
  {id: 'm3', x: 41, y: 33, w: 10, h: 9, d: [['n', 3]], in: 'hamam'},
  {id: 'm4', x: 51, y: 33, w: 6, h: 9, d: [['n', 3]], dw: 1, in: 'aile'}];

/* ---- kareler: nereye basılır, ışığı ne keser ---- */
let MKAT = null; /* ['x,z' -> 1 alçak, 2 duvar] hazırlanan eşyaların yeri */
function metroKare() {
  const w = G.w, h = G.h, R1 = (x, y, a, b, l) => {
    for (let i = x; i < x + a; i++) for (let j = y; j < y + b; j++) blk(i, j, l)
  };
  G.ic = {};
  G.dk = [];
  for (const b of ODAM) icKur(b);
  for (const e of G.cells) if (e) {
    e.mt = 1;
    if (e.im) e.n = 1
  }
  R1(0, 0, w, 5);
  R1(0, 0, 3, h);
  R1(56, 0, 2, 33, 1);
  R1(57, 33, 1, 9);
  for (const k in DUK) {
    const [x, g] = DUK[k];
    blk(x + g, 5, 1);
    blk(x + g, 6, 1);
    blk(x + g, 7, 1);
    blk(x + g, 8, 1)
  }
  blk(3, 5);
  R1(3, 5, 1, 5);
  /* ray çukuru: vagon içleri, kapı rampaları ve körükler açık */
  for (let x = 3; x < 56; x++) for (let y = 18; y < 24; y++) {
    const v = VAG.find(v => x >= v[0] && x < v[0] + v[1]), kp = v && [3, 4, 9, 10].includes(x - v[0]);
    if (v == VAG[0] && y == 20 && x > v[0] && x < v[0] + 3) {blk(x, y, 1); continue}
    if (kp || (y == 20 || y == 21) && x > VAG[0][0] && x < 54) continue;
    blk(x, y, v && (y == 19 || y == 22) ? 0: 1)
  }
  for (const x of SUT) blk(x, 17, 1), blk(x, 24, 1);
  for (const b of ODAM) if (b.id < 'm3') R1(b.x + b.w, 33, 2, 9, 0);
  R1(3, 33, 2, 9);
  for (const q of MKAT) blk(q[0], q[1], q[2] == 2 ? 0: 1)
}

/* ---- tabelalar tek resimde ---- */
const TBL = {n: 0, x: 0, y: 0, h: 0, q: null, L: []}, TW = 2048, TH = 2048;
function tabela(yz, w, h, o = {}) {
  const px = 104, W = Math.round(w * px), H = Math.round(h * px);
  if (TBL.x + W + 4 > TW) {
    TBL.x = 0;
    TBL.y += TBL.h + 4;
    TBL.h = 0
  }
  const r = [TBL.x, TBL.y, W, H];
  TBL.x += W + 4;
  TBL.h = Math.max(TBL.h, H);
  TBL.L.push([yz, r, o]);
  if (TBL.y + H > TH) throw Error('tabela sığmadı');
  return r
}
function tabCiz() {
  return cv2(TW, TH, g => {
    for (const [yz, [x, y, W, H], o]of TBL.L) {
      g.save();
      g.beginPath();
      g.rect(x, y, W, H);
      g.clip();
      g.translate(x, y);
      const t = o.t || 'metal',
        bg = o.b ||
          {metal: '#5b2a22', tahta: '#6a4c2e', emaye: '#7a1f1a', karton: '#a3865a', mavi: '#24404f',
            kagit: '#c9bfa2', ask: '#3f4632'}[t],
        ink = o.c ||
          {metal: '#e6dcc2', tahta: '#efe2c0', emaye: '#f2ead2', karton: '#2a1d12', mavi: '#dfe8e6',
            kagit: '#3a2a20', ask: '#d9d2b0'}[t];
      g.fillStyle = bg;
      g.fillRect(0, 0, W, H);
      if (t == 'tahta') {
        const n = Math.max(1, Math.round(H / 38));
        for (let i = 0; i < n; i++) {
          g.fillStyle = i % 2 ? '#0000002a': '#ffffff10';
          g.fillRect(0, i * H / n, W, H / n);
          g.fillStyle = '#1c100799';
          g.fillRect(0, i * H / n, W, 2);
          for (let k = 0; k <
            W / 26; k++) {g.fillStyle = '#20130818'; g.fillRect(R() * W, i * H / n + R() * H / n, 30 + R() * 60, 1.4)}
        }
      }
      if (t == 'emaye' || t == 'metal' || t == 'ask' || t == 'mavi') {
        g.strokeStyle = ink;
        g.globalAlpha = .75;
        g.lineWidth = Math.max(2, H * .03);
        g.strokeRect(H * .07, H * .07, W - H * .14, H - H * .14);
        g.globalAlpha = 1
      }
      if (o.f) o.f(g, W, H, ink);
      if (yz) {
        const S = yz.split('\n'), n = S.length, ox = o.ok ? H * .5: 0;
        let s = o.s ? o.s * H: H * .66 / n;
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.font = `700 ${s}px "Barlow Condensed",sans-serif`;
        const m = Math.max(...S.map(q => g.measureText(q).width));
        if (m > W * .88 - ox) s *= (W * .88 - ox) / m;
        g.font = `700 ${s}px "Barlow Condensed",sans-serif`;
        S.forEach((q, i) => {
          const X = W / 2 + ox * (o.ok > 0 ? -.8: .8), Y = (o.y ?? .5) * H + (i - (n - 1) / 2) * s * 1.02;
          if (t != 'kagit') {g.fillStyle = '#00000066'; g.fillText(q, X + 2, Y + 2)}
          g.fillStyle = ink;
          g.fillText(q, X, Y + s * .04)
        });
        if (o.ok) {
          const X = o.ok > 0 ? W - H * .55: H * .55, d = o.ok;
          g.fillStyle = ink;
          g.beginPath();
          g.moveTo(X + d * H * .3, H / 2);
          g.lineTo(X, H * .22);
          g.lineTo(X, H * .4);
          g.lineTo(X - d * H * .28, H * .4);
          g.lineTo(X - d * H * .28, H * .6);
          g.lineTo(X, H * .6);
          g.lineTo(X, H * .78);
          g.fill()
        }
      }
      /* pas, kir, silinme */
      for (let i = 0; i < W * H / 1500; i++) {
        const q = R() * W, r = R() * H, z = rnd(3, 16), k = g.createRadialGradient(q, r, 0, q, r, z);
        k.addColorStop(0, t == 'kagit' || t == 'karton' ? '#2a1a0c30': '#2a140a66');
        k.addColorStop(1, '#2a140a00');
        g.fillStyle = k;
        g.fillRect(q - z, r - z, z * 2, z * 2)
      }
      for (let i = 0; i < W / 16; i++) {
        g.fillStyle = '#1a0f0833';
        const q = R() * W;
        g.fillRect(q, R() * H * .5, 1.6, rnd(8, H * .6))
      }
      g.fillStyle = t == 'kagit' ? '#0000': '#0e080599';
      for (let i = 0; i <
        W / 30; i++) {const e = R() < .5; g.fillRect(R() * W, e ? 0: H - rnd(1, 6), rnd(6, 30), rnd(1, 6))}
      g.restore()
    }
  })
}
/* istasyon 7 kare daraltıldı: eski yerlerle yazılmış eşyayı yeni yerine kaydırır */
const KAY = {on: 0, k: 0},
  KES = (x, z) => z > 42.4 || x > (z >= 33 ? 57.2: z > 18 && z < 24 ? 62: 56.2),
  XK = (x, z) => x - ((z < 18 ? x >= 46: z < 24 ? x >= 72.5: z < 33 ? x >= 53: x >= 69) ? 7: 0), duz = f => {
  const a = KAY.on;
  KAY.on = 0;
  f();
  KAY.on = a
};

/* ---- yapı kurucu: parçalar malzemeye ve 14 metrelik dilime göre birleşir ---- */
let MTR = null;
const mAn = {gor: [], lamba: [], isik: [], ates: []};
function metroYap(bos) {
  const rn = TOH(4242), rr = (a, b) => a + (b - a) * rn(), gr = new THREE.Group(), KV = new Map(),
    I4 = new THREE.Matrix4(), eu2 = new THREE.Euler();
  const M4 = (x, y, z, ry = 0, rx = 0, rz = 0, sx = 1, sy = sx, sz = sx) =>
    new THREE.Matrix4().makeRotationFromEuler(eu2.set(rx, ry, rz, 'YXZ')).scale(new V3(sx, sy, sz)).setPosition(x,
      y, z);
  const kt = (m, g, mt, c, gn, cast = 1) => {
    if (KAY.k) {
      const x = mt.elements[12], z = mt.elements[14], X = KAY.on ? XK(x, z): x;
      if (KES(X, z)) return
    }
    if (KAY.on) mt.elements[12] = XK(mt.elements[12], mt.elements[14]);
    const X = mt.elements[12], k = m.uuid + (gn ? gn.i + '': Math.floor(X / KAYB)) + (cast ? 'c': '');
    let q = KV.get(k);
    q || KV.set(k, q = {m, gn, cast, L: []});
    q.L.push([g, mt, c || WHITE])
  };
  const bol = q => {
    let nv = 0, ni = 0;
    for (const [g]of q.L) {
      nv += g.attributes.position.count;
      ni += g.index ? g.index.count: g.attributes.position.count
    }
    const Q = new Float32Array(nv * 3), N = new Float32Array(nv * 3), U0 = new Float32Array(nv * 2),
      C = q.m.vertexColors ? new Float32Array(nv * 3): null,
      I = nv > 65535 ? new Uint32Array(ni): new Uint16Array(ni), n3 = new THREE.Matrix3(), v = new V3();
    let b = 0, o = 0;
    for (const [g, m, c]of q.L) {
      const p = g.attributes.position, n = g.attributes.normal, t = g.attributes.uv, cl = g.attributes.color,
        x = g.index;
      n3.getNormalMatrix(m);
      for (let i = 0; i < p.count; i++) {
        v.fromBufferAttribute(p, i).applyMatrix4(m).toArray(Q, (b + i) * 3);
        v.fromBufferAttribute(n, i).applyMatrix3(n3).normalize().toArray(N, (b + i) * 3);
        if (t) {U0[(b + i) * 2] = t.getX(i); U0[(b + i) * 2 + 1] = t.getY(i)}
        if (C) {
          C[(b + i) * 3] = cl ? cl.getX(i) * c.r: c.r;
          C[(b + i) * 3 + 1] = cl ? cl.getY(i) * c.g: c.g;
          C[(b + i) * 3 + 2] = cl ? cl.getZ(i) * c.b: c.b
        }
      }
      const e = x ? x.count: p.count;
      for (let i = 0; i < e; i++) I[o++] = b + (x ? x.getX(i): i);
      b += p.count
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(Q, 3));
    g.setAttribute('normal', new THREE.BufferAttribute(N, 3));
    g.setAttribute('uv', new THREE.BufferAttribute(U0, 2));
    if (C) g.setAttribute('color', new THREE.BufferAttribute(C, 3));
    g.setIndex(new THREE.BufferAttribute(I, 1));
    return g
  };
  /* malzemeler */
  const mk = (b, c, o) => {
    const m = cm(b, c, o);
    m.envMapIntensity = .05;
    MATS.add(m);
    return m
  },
    mt = {bt: mk(mConc, [.42, .4, .37]), btK: mk(mConc, [.24, .23, .22]), btY: mk(mConc, [.62, .58, .5]),
      siva: mk(mWall, [.5, .47, .42]), thA: mk(mPlank, [.72, .62, .5]), thK: mk(mPlank, [.42, .35, .28]),
      thS: mk(mPlank, [.95, .8, .6]), ol: mk(mCorr, [.62, .55, .48]), olY: mk(mCorr, [.42, .5, .44]),
      olK: mk(mCorr, [.6, .36, .28]), pas: mk(mRust, [.62, .52, .44]), dem: mk(mRust, [.34, .35, .35]),
      fay: mk(mTile, [.6, .58, .5]),
      bz: MS({map: clothT, vertexColors: true, roughness: 1, side: 2, color: new THREE.Color(.8, .78, .74)}),
      su: MS({color: hx('#1d2a28'), roughness: .06, metalness: .1}), boya: mBoya,
      isk: new THREE.MeshBasicMaterial({vertexColors: true, fog: false}), tab: MS({roughness: .62}),
      af: MS({map: AF, roughness: .8, color: new THREE.Color(.6, .57, .5)})};
  MATS.add(mt.bz);
  MATS.add(mt.su);
  MATS.add(mt.tab);
  MATS.add(mt.af);
  const sut = patch(mk(mConc, [.46, .43, .38]), {cut: .17}), sutF = patch(mk(mTile, [.52, .48, .4]), {cut: .17}),
    sutD = patch(mk(mRust, [.45, .42, .4]), {cut: .17});
  const k = (m, w, h, d, x, y, z, ry = 0, rx = 0, rz = 0, gn, cast = 1) => {const [g] = kb(w, h, d, 0, 0, 0); kt(m,
    g, M4(x, y, z, ry, rx, rz), null, gn, cast)},
    s = (m, a, b, h, x, y, z, n = 14, rx = 0, rz = 0, gn) =>
      kt(m, new THREE.CylinderGeometry(a, b, h, n), M4(x, y, z, 0, rx, rz), null, gn);
  const bk = (w, h, d, x, y, z, c, ry = 0, rx = 0, rz = 0, gn) =>
    kt(mt.boya, new THREE.BoxGeometry(w, h, d), M4(x, y, z, ry, rx, rz), hx(c), gn),
    bs = (a, b, h, x, y, z, c, n = 10, rx = 0, rz = 0) =>
      kt(mt.boya, new THREE.CylinderGeometry(a, b, h, n), M4(x, y, z, 0, rx, rz), hx(c));
  const koy = (ad, x, y, z, ry = 0, sc = 1, gn) => {
    const L = LIB[ad];
    if (!L) throw Error('metro modeli yok: ' + ad);
    for (const p of L) kt(p.m, p.g, M4(x, y, z, ry, 0, 0, sc), p.tint ? tints[rn() * 12 | 0]: WHITE, gn, p.cast !== 0)
  };
  const zm = (m, x, z, w, h, y = 0) => {
    const g = new THREE.PlaneGeometry(w, h).rotateX(-Math.PI / 2), u = g.attributes.uv, p = g.attributes.position;
    for (let i = 0; i < 4; i++) u.setXY(i, p.getX(i) + x + w / 2, p.getZ(i) + z + h / 2);
    for (let a = 0; a < w; a += 14);
    kt(m, g, M4(x + w / 2, y, z + h / 2), null, null, 0)
  }, zmB = (m, x, z, w, h, y) => {
    for (let a = x; a < x + w;) {
      const e = Math.min(x + w, (Math.floor(a / KAYB) + 1) * KAYB);
      zm(m, a, z, e - a, h, y);
      a = e
    }
  };
  const EM = (w, h, d, x, y, z, c, p = 1, ry = 0, rx = 0, gn) =>
    kt(mt.isk, new THREE.BoxGeometry(w, h, d), M4(x, y, z, ry, rx), hx(c).multiplyScalar(p), gn, 0),
    ET = (r, x, y, z, c, p = 1) =>
      kt(mt.isk, new THREE.SphereGeometry(r, 10, 8), M4(x, y, z), hx(c).multiplyScalar(p), null, 0);
  const tb = (yz, w, h, x, y, z, ry, o) => {
    const r = tabela(yz, w, h, o), g = new THREE.PlaneGeometry(w, h), u = g.attributes.uv, a = r[0] / TW,
      b = 1 - (r[1] + r[3]) / TH;
    for (let i = 0; i < 4; i++) u.setXY(i, a + u.getX(i) * r[2] / TW, b + u.getY(i) * r[3] / TH);
    const rx = (o && o.rx) || 0, rz = (o && o.rz) || 0;
    kt(mt.tab, g, M4(x + Math.sin(ry) * .031, y, z + Math.cos(ry) * .031, ry, rx, rz), null, null, 0);
    if (!o || o.t != 'kagit') bk(w + .05, h + .05, .05, x, y, z, '#2a2019', ry, rx, rz)
  }, afis = (i, w, h, x, y, z, ry, rz = 0) => {
    const g = new THREE.PlaneGeometry(w, h), u = g.attributes.uv;
    for (let j = 0; j < 4; j++) u.setXY(j, (i % 4 + u.getX(j)) / 4, 1 - ((i / 4 | 0) + 1 - u.getY(j)) / 4);
    kt(mt.af, g, M4(x + Math.sin(ry) * .02, y, z + Math.cos(ry) * .02, ry, 0, rz), null, null, 0)
  };
  const L = mAn.isik = [], LB = mAn.lamba = [], isik = (x, z, y, c, p, r, at, gr0) => {
    const q = hx(c);
    L.push(Object.assign([x, z, y, q.r * p, q.g * p, q.b * p, r, at ? 1: 0], {gr: gr0 || 0}))
  }, SAR = '#ffb665', BEY = '#dfe6d8';
  /* asma lamba: kablo, emaye şapka, ampul, altında ışık huzmesi */
  const lamba = (x, z, y = 2.75, o = {}) => {
    const c = o.c || SAR, yk = o.yk || 5.2;
    bk(.009, yk - y, .009, x, (yk + y) / 2 + .1, z, '#0d0c0b');
    bs(.06, .24, .14, x, y + .05, z, o.sp || '#3d4a40', 14);
    bs(.05, .06, .07, x, y + .15, z, '#1d1c1a', 10);
    if (o.gr) {LB.push({x, y: y - .04, z, c, gr: o.gr})} else ET(.065, x, y - .04, z, c, 5);
    LB.push({x, z, y, c, kn: 1, gr: o.gr, r: o.kr || 1});
    isik(x, z, y, c, o.p || 5.2, o.r || 7.5, 0, o.gr)
  }, cplak = (x, z, y, c = SAR, p = 3.4, r = 5.5, gr0) => {
    bk(.012, .4, .012, x, y + .25, z, '#0d0c0b');
    if (gr0) LB.push({x, y, z, c, gr: gr0}); else ET(.05, x, y, z, c, 5);
    isik(x, z, y, c, p, r, 0, gr0)
  }, flor = (x, z, y, c = BEY, p = 4, r = 6.5, ry = 0) => {
    bk(1.1, .06, .16, x, y + .06, z, '#5a5f5c', ry);
    EM(1, .035, .05, x, y, z, c, 3.2, ry);
    isik(x, z, y, c, p, r);
    LB.push({x, z, y, c, kn: .6, r: 1.1})
  }, ates = (x, z, y = .5, p = 5.5, r = 7.5) => {isik(x, z, y + .7, '#ff7426', p, r, 1); mAn.ates.push([x, z, y])};
  const ip = (x0, y0, z0, x1, y1, z1, sark = .2, n = 8, c = '#14110e', w = .009) => {
    let a = [x0, y0, z0];
    for (let i = 1; i <= n; i++) {
      const t = i / n, b = [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t - sark * 4 * t * (1 - t), z0 + (z1 - z0) * t],
        d = b.map((v, j) => v - a[j]), l = Math.hypot(...d);
      const m = new THREE.Matrix4().compose(new V3((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2),
        new THREE.Quaternion().setFromUnitVectors(AY, new V3(d[0] / l, d[1] / l, d[2] / l)), new V3(1, 1, 1));
      kt(mt.boya, new THREE.BoxGeometry(w, l, w), m, hx(c), null, 0);
      a = b
    }
  }, BEZ = ['#b9ad92', '#8f8a78', '#7a4a3e', '#566471', '#6e7355', '#a5987c', '#4a4a4c', '#8a6a50'],
    bez = (w, h, x, y, z, ry, c, kiv = .05) => {
    const g = new THREE.PlaneGeometry(w, h, 6, 3), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 9 + x * 3) * kiv * (.6 - p.getY(i) / h));
    g.computeVertexNormals();
    kt(mt.bz, g, M4(x, y - h / 2, z, ry), hx(c))
  }, camasir = (x0, z0, x1, z1, y, n) => {
    ip(x0, y, z0, x1, y, z1, .12);
    const ry = Math.atan2(-(z1 - z0), x1 - x0);
    for (let i = 0; i < n; i++) {
      const t = (i + .6 + rn() * .3) / (n + .4), yy = y - .12 * 4 * t * (1 - t), X = x0 + (x1 - x0) * t,
        Z = z0 + (z1 - z0) * t, c = BEZ[rn() * 8 | 0], q = rn();
      if (q < .4) {
        bez(.5, .5, X, yy, Z, ry, c);
        for (const s2 of[-1, 1])
          bez(.16, .34, X + Math.cos(ry) * s2 * .3, yy - .02, Z - Math.sin(ry) * s2 * .3, ry, c)
      } else if (q < .65) {
        bez(.4, .24, X, yy, Z, ry, c);
        for (const s2 of[-1, 1]) bez(.17, .6, X + Math.cos(ry) * s2 * .1, yy - .2, Z - Math.sin(ry) * s2 * .1, ry, c)
      } else bez(rr(.5, .8), rr(.6, .95), X, yy, Z, ry, c)
    }
  };
  const kat = MKAT = [], blkR2 = (x, z, w = 1, h = 1, t = 1) => {
    for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) kat.push([x + i, z + j, t])
  }, varil = (x, z) => {
    koy('barrel', x, 0, z, rn() * 6);
    ates(x, z, .72, 3.4, 7);
    blkR2(Math.floor(x), Math.floor(z))
  };
  const W = 58, PI = Math.PI;
  const Y0 = o =>
    ({gr, KV, kt, bol, k, s, bk, bs, koy, zm, zmB, EM, ET, tb, afis, lamba, cplak, flor, ates, isik, ip, bez,
      camasir, blkR2, varil, mt, sut, sutF, sutD, rn, rr, W, PI, BEZ, L, LB, mk, ...o});
  if (bos) return Y0();

  /* ---- zeminler ---- */
  const zK = zemin('karo', '#6f6a5e', '#3d392f'),
    zG = zemin('karo', '#655f55', '#38342b'), zB = zemin('beton', '#5d584f'), zP = zemin('parke', '#6b4c30'),
    zD = zemin('dama', '#8f8a78', '#3a3a36'), zT = zemin('beton', '#4c4a45');
  zmB(zK, 3, 10, 53, 7.5, 0);
  zmB(zG, 3, 24.5, 53, 8.5, 0);
  zmB(zB, 3, 17.5, 53, .5, .004);
  zmB(zB, 3, 24, 53, .5, .004);
  zmB(zT, 3, 33, 54, 9, -.002);
  for (const z of[17.42, 24.5])
    for (let x = 3; x < 56; x += 3) bk(2.96, .012, .2, x + 1.5, .004, z, rn() < .2 ? '#6b5a2a': '#a88a34');
  for (const n in DUK) {
    const [x, g] = DUK[n], m = {karargah: zB, silah: zP, poligon: zB, lokanta: zP}[n];
    zm(m, x, 5, g, 5, .006);
    bk(g, .03, .08, x + g / 2, .012, 10, '#2a2620')
  }

  /* ---- ray çukurları ---- */
  for (const [z0, z1]of[[18, 24]]) {
    const x9 = 56;
    zmB(mt.btK, -6, z0, x9 + 6, z1 - z0, -.72);
    for (const z of[z0, z1])
      if (z < 46) for (let x = -6; x < x9; x += 6) k(mt.bt, 6, .74, .12, x + 3, -.37, z + (z == z0 ? .06: -.06));
    const c = (z0 + z1) / 2;
    for (let x = -5; x < x9 - 1; x += .62) k(mt.thK, .2, .1, 2.5, x, -.66, c, rr(-.03, .03));
    for (const q of[-.72, .72]) {
      for (let x = -6; x <
        x9 - 6; x += 8) {bk(8, .1, .06, x + 4, -.55, c + q, '#6d6a64'); bk(8, .03, .14, x + 4, -.6, c + q, '#4a3f36')}
    }
    for (let i = 0; i < 30; i++) {
      const x = rr(0, x9 - 7), z = rr(z0 + .3, z1 - .3);
      const m = ['paper', 'can', 'bottle', 'rubble', 'trash'][rn() * 5 | 0], r = rn() * 6, b = rr(.7, 1);
      if (x > 8 || m != 'rubble' && m != 'trash') koy(m, x, -.7, z, r, b)
    }
  }

  /* ---- kuzey duvarı, üst kat ve tonoz ---- */
  for (let x = 0; x < W; x += 4) {
    k(mt.siva, 4, 2.5, .3, x + 2, 1.25, 4.86);
    k(mt.bt, 4, .24, 3.1, x + 2, 2.52, 3.5);
    k(mt.bt, 4, .3, .16, x + 2, 2.5, 5.02);
    k(mt.btK, 4, 5, .3, x + 2, 5, 1.95);
    for (const [y, z, r]of[[7.6, 2.1, .12], [8.7, 2.55, .6]]) k(mt.btK, 4, 1.3, .2, x + 2, y, z, 0, r)
  }
  for (let x = 2; x < W; x += 8) {
    for (let i = 0; i <
      9; i++) {const t = i / 8; k(mt.bt, .5, 1.0, .36, x, 2.7 + t * 6.2, 2.2 + t * t * 1.7, 0, t * .5)}
  }
  /* fayans kuşağı ve istasyon adı */
  for (let x = 3; x < 74; x += 6) {k(mt.fay, 6, .7, .05, x + 3, 4.95, 2.13)}
  const isim = {t: 'emaye'};
  for (const x of[19, 43]) tb('SON DURAK', 4.4, .78, x, 5, 2.2, 0, isim);
  /* üst kat barakaları */
  const PENC = [], bar = (x, w, h, m, o = {}) => {
    const y0 = 2.64, z = 2.9;
    k(m, w, h, .12, x + w / 2, y0 + h / 2, z);
    k(m, .12, h, .8, x + w, y0 + h / 2, 2.55);
    k(mt.ol, w + .3, .07, 1.25, x + w / 2, y0 + h + .05, 2.75, 0, .12);
    const kx = x + (o.kapi ?? .3);
    bk(.66, 1.5, .06, kx + .33, y0 + .75, z + .07, o.kc || '#4a3524');
    bk(.74, .06, .1, kx + .33, y0 + 1.54, z + .07, '#2a1d12');
    bs(.02, .02, .05, kx + .55, y0 + .74, z + .12, '#a8843c', 7, 1.57);
    for (const p of o.p || []) {
      const X = x + p;
      bk(.8, .66, .06, X, y0 + 1.02, z + .07, '#2f2217');
      const lit = rn() < .75;
      if (lit) {
        EM(.68, .54, .03, X, y0 + 1.02, z + .095, rn() < .5 ? '#ff9a42': '#ffb665', .85);
        isik(X, z + .9, 3.6, SAR, .9, 3.2)
      } else bk(.68, .54, .03, X, y0 + 1.02, z + .095, '#15191b');
      bk(.03, .54, .05, X, y0 + 1.02, z + .1, '#2f2217');
      bk(.68, .03, .05, X, y0 + 1.02, z + .1, '#2f2217');
      if (rn() < .6) for (const q of[-.3, .3]) bez(.22, .52, X + q, y0 + 1.28, z + .12, 0, BEZ[rn() * 8 | 0], .02)
    }
    for (let i = 0; i < w * 1.4; i++)
      if (rn() < .5)
        k([mt.thA, mt.thK, mt.ol][rn() * 3 | 0], rr(.3, .9), rr(.16, .5), .04, x + rr(.4, w - .4),
          y0 + rr(.2, h - .2), z + .07, 0, 0, rr(-.08, .08))
  };
  bar(4.5, 4.2, 2, mt.thK, {p: [2.4, 3.5], kapi: .5});
  bar(9.2, 3.4, 2.25, mt.olY, {p: [2.2], kapi: .6, kc: '#3d4a40'});
  bar(13.4, 4, 1.95, mt.thA, {p: [1.8, 3], kapi: .4});
  bar(22.5, 3.6, 2.1, mt.olK, {p: [2.4], kapi: .7});
  bar(26.6, 4.6, 2, mt.thK, {p: [1.9, 3.4], kapi: .5, kc: '#5a3a2a'});
  bar(31.8, 3.2, 2.2, mt.ol, {p: [2.1], kapi: .5});
  bar(35.4, 4, 1.9, mt.thA, {p: [1.9, 3.1], kapi: .4});
  bar(46.4, 4.4, 2.1, mt.thA, {p: [2, 3.4], kapi: .6, kc: '#6a2f22'});
  bar(51.4, 3.6, 1.95, mt.olY, {p: [2.3], kapi: .6});
  bar(55.6, 4.6, 2.15, mt.thK, {p: [1.9, 3.3], kapi: .5});
  bar(60.8, 2.8, 2, mt.olK, {p: [1.9], kapi: .4});
  bar(64.6, 4.2, 2, mt.thK, {p: [2.1, 3.4], kapi: .5});
  /* korkuluk, üst kat eşyası, çamaşır */
  for (let x = 4; x < 70.4; x += 1.6) {
    bk(.05, .8, .05, x, 3.04, 4.92, '#3a2c1e');
    if (x < 69.6) {
      k(mt.thK, 1.62, .07, .05, x + .8, 3.42, 4.92);
      k(mt.thK, 1.62, .05, .04, x + .8, 3.06, 4.92)
    }
  }
  for (const [a, b, n]of[[5, 9, 4], [14, 18, 4], [23, 27, 4], [32, 36, 3], [47, 51, 4], [56, 60, 4], [64, 68, 4]])
    camasir(a, 4.55, b, 4.5, 4.35, n);
  for (const [ad, x, r, c]of[['crateW', 12.7, .3], ['barrelB', 17.9, 0], ['bankM', 20.2, 0], ['fici2', 31.1, 0],
    ['tabure', 30.4, 1], ['crate', 39.8, .4], ['bitki', 40.9, 0], ['mSandalye', 48.9, .5], ['kovaM', 52.7, 0],
    ['bankM', 55.0, 0], ['jerry', 61.2, 1], ['yerYatak1', 64.8, 0], ['odunY', 66.6, 0], ['bin', 45.4, 0]])
    koy(ad, x, 2.64, 4.0, r);
  /* merdiven: peron -> üst kat */
  for (let i = 0; i < 9; i++) {k(mt.thA, 1.5, .07, .34, 72.2, .27 * (i + 1), 8.1 - i * .36); }
  for (const q of[-.76, .76]) {
    k(mt.thK, .07, .18, 4.2, 72.2 + q, 1.32, 6.62, 0, .646);
    k(mt.thK, .05, .05, 4.2, 72.2 + q, 2.12, 6.62, 0, .646);
    for (let i = 0; i < 4; i++) bk(.05, .84, .05, 72.2 + q, .75 + i * .6, 8 + -i * .8, '#3a2c1e')
  }
  return Y0({zP, zB})
}

/* ---- batı kapısı, sütunlar, dükkânlar ---- */
function metroDoldur(Y) {
  const {k, s, bk, bs, koy, EM, ET, tb, afis, lamba, cplak, flor, ates, isik, ip, bez, camasir, blkR2, varil, mt,
    sut, sutF, sutD, rn, rr, PI, BEZ, LB, zm, zmB} = Y,
    SAR = '#ffb665', KIR = '#ff4a2a', MOR = '#b06cff', YES = '#9fe08a';
  /* batı duvarı (doğuya bakar) ve tünel ağızları */
  const dz = (z0, z1, y0, y1, m) => k(m, .3, y1 - y0, z1 - z0, 2.85, (y0 + y1) / 2, (z0 + z1) / 2);
  dz(4.8, 10.6, 0, 6, mt.siva);
  dz(10.6, 16.9, 0, 6, mt.siva);
  dz(16.9, 18, 0, 6, mt.siva);
  dz(18, 24, 2.9, 6, mt.btK);
  dz(24, 42, 0, 5, mt.siva);
  for (const z of[17.7, 24.2, 41.8, 33, 10.4]) k(mt.bt, .5, 6, .5, 2.95, 3, z);
  for (const [z, w]of[[21, 6]]) {
    k(mt.btK, .1, 4, w, -2, 1, z);
    for (let i = 0; i <= 10; i++) {
      const a = i / 10 * PI, r = w / 2;
      k(mt.bt, .4, .5, .62 * w / 6 + .3, 3, Math.sin(a) * 2.6 * (w / 6) + .35, z + Math.cos(a) * r, 0, a - PI / 2)
    }
  }
  tb('SİLAHIN BELİNDE KALSIN\nBURADA KİMSE KİMSEYE ATEŞ ETMEZ', 2.7, .74, 3.0, 2.1, 8.5, PI / 2, {t: 'metal'});
  afis(11, .6, .6, 3.0, 1.3, 9.9, PI / 2);
  /* kontrol noktası */
  for (const [x, z]of[[13.6, 11], [13.6, 11.95],
    [13.6, 15.75]]) {koy('kumT' + (rn() * 2 | 0), x, 0, z, PI / 2); blkR2(13, Math.floor(z))}
  blkR2(13, 10, 1, 2);
  koy('mg', 12.85, 0, 11.5, PI / 2);
  blkR2(12, 11);
  koy('dedektor', 13.5, 0, 13.9, PI / 2);
  koy('muhYig', 12.4, 0, 12.6, .3);
  blkR2(12, 12);
  koy('dikenliT', 13.6, .75, 11.4, PI / 2);
  koy('dikenliT', 13.6, .75, 15.8, PI / 2);
  koy('bariyerK', 9.1, 0, 16.3, -PI / 2 - .02);
  blkR2(9, 16);
  k(mt.pas, .14, 3.4, .14, 13.6, 1.7, 10.35);
  bk(.42, .36, .5, 13.7, 3.45, 10.45, '#3a3f40', .6, .35);
  EM(.3, .24, .03, 13.85, 3.38, 10.71, BEYZ, 3.4, .6, .35);
  isik(14.6, 12.6, 3.2, BEYZ, 4.4, 7);
  LB.push({x: 14.4, z: 12.3, y: 3.2, c: BEYZ, kn: .9, r: 1.5});
  /* sütunlar */
  duz(() => {
    for (const z of[17.45, 24.55]) for (const x of SUT) {
      s(sutF, .42, .42, 1.5, x + .5, .75, z, 16);
      s(sut, .4, .4, 1.9, x + .5, 2.45, z, 16);
      s(sutD, .47, .47, .1, x + .5, 1.5, z, 16);
      s(sutD, .5, .5, .12, x + .5, .06, z, 16);
      s(sut, .62, .42, .4, x + .5, 3.5, z, 16);
      if (z < 20) k(sutD, .1, .1, 1.2, x + .5, 2.9, z - .6)
    }
    const TS = [['SU AZ\nPAYLAŞ', 0], ['KAYIP\nARANIYOR', 1], ['TÜNELE\nTEK GİRME', 0], ['NÖBET\nLİSTESİ', 1]];
    SUT.forEach((x, i) => {
      const [t, g] = TS[i % 4];
      tb(t, .52, .42, x + .5, 1.95, 17.45 + .41, 0, {t: g ? 'kagit': 'metal'});
      tb(TS[(i + 1) % 4][0], .52, .42, x + .5, 1.95, 24.55 + .41, 0, {t: g ? 'metal': 'kagit'})
    })
  });
  /* yön tabelaları */
  for (const [x, a, b]of[[21, 'LOKANTA', 'TREN · KARARGÂH'], [49, 'LOKANTA', 'SİLAHÇI · POLİGON']]) {
    for (const q of[-1.2, 1.2]) bk(.02, 1.7, .02, x + q, 4.2, 15.2, '#0d0c0b');
    tb(a, 2.9, .42, x, 3.32, 15.2, 0, {t: 'ask', ok: 1});
    tb(b, 2.9, .42, x, 2.86, 15.2, 0, {t: 'ask', ok: -1})
  }
  for (const [x, a, b]of[[31, 'REVİR', 'AİLELER · HAMAM']]) {
    for (const q of[-1, 1]) bk(.02, 1.9, .02, x + q, 4.2, 26.6, '#0d0c0b');
    tb(a, 2.5, .42, x, 3.32, 26.6, 0, {t: 'mavi', ok: -1});
    tb(b, 2.5, .42, x, 2.86, 26.6, 0, {t: 'mavi', ok: 1})
  }
  /* istasyon saati */
  bk(.03, 1.8, .03, 33.5, 4.3, 13.6, '#0d0c0b');
  bs(.46, .46, .16, 33.5, 3.1, 13.6, '#2a2620', 26, PI / 2);
  for (const q of[1, -1]) {
    Y.kt(mt.isk, new THREE.CylinderGeometry(.4, .4, .02, 26),
      new THREE.Matrix4().makeRotationX(PI / 2).setPosition(33.5, 3.1, 13.6 + q * .085),
      hx('#d9cfa8').multiplyScalar(.7), null, 0);
    bk(.03, .3, .01, 33.5, 3.22, 13.6 + q * .1, '#1d1a16', 0, 0, .2);
    bk(.03, .22, .01, 33.57, 3.08, 13.6 + q * .1, '#1d1a16', 0, 0, 2)
  }
  /* dükkân bölmeleri: alçak tahta, köşe direği */
  const bolme = (x, m) => {
    k(m, .1, 1.05, 4.6, x + .5, .52, 7.3);
    k(mt.thK, .16, .08, 4.7, x + .5, 1.08, 7.3);
    for (const z of[5.1, 9.5]) k(mt.thK, .16, 2.4, .16, x + .5, 1.2, z);
    for (let i = 0; i < 4; i++)
      if (rn() < .6)
        k(rn() < .5 ? mt.olK: mt.thS, .13, rr(.3, .7), rr(.5, 1), x + .5, rr(.35, .7), 5.7 + i, 0, rr(-.06, .06))
  };
  bolme(13, mt.olY);
  bolme(22, mt.thA);
  bolme(38, mt.thK);
  bolme(62, mt.thA);
  const tbD = (t, w, x, o, h = .52) => tb(t, w, h, x, 2.86, 5.1, 0, o);
  /* 1 karargâh */
  tbD('KARARGÂH', 2.6, 8.5, {t: 'ask'});
  k(mt.olY, 8.8, 2.1, .06, 8.5, 1.1, 5.05);
  koy('haritaM', 7.6, 0, 7.4, .02);
  blkR2(6, 7, 3, 1);
  koy('telsizM', 10.9, 0, 5.8, 0);
  blkR2(10, 5, 2, 1);
  koy('slh1', 4.6, .02, 5.45, 0);
  koy('slh1', 5.6, .02, 5.45, 0);
  blkR2(4, 5, 2, 1);
  koy('dolapA', 12.4, 0, 5.5, 0);
  blkR2(12, 5);
  koy('muhYig', 12.3, 0, 6.9, 1.5);
  blkR2(12, 6);
  koy('bombaS', 4.2, 0, 7.4, 1.5);
  blkR2(4, 7);
  koy('mSandalye', 10.6, 0, 6.7, PI);
  for (const [x, w]of[[7.1, .9], [9.2, .9]]) {
    bez(w, 1.5, x, 2.35, 5.14, 0, '#6e2320', .03);
    bs(.02, .02, w + .2, x, 2.35, 5.14, '#a8843c', 6, 0, PI / 2);
    tb('', .4, .4, x, 1.65, 5.18, 0, {t: 'ask', b: '#6e2320', f: (g, W, H) => {
      g.strokeStyle = g.fillStyle = '#d9b45a';
      g.lineWidth = 4;
      g.beginPath();
      g.arc(W / 2, H * .52, W * .36, 0, 7);
      g.stroke();
      g.beginPath();
      g.moveTo(W * .5, H * .24);
      g.lineTo(W * .66, H * .42);
      g.lineTo(W * .62, H * .72);
      g.lineTo(W * .38, H * .72);
      g.lineTo(W * .34, H * .42);
      g.fill()
    }})
  }
  tb('BÖLGE HARİTASI', 1.1, .7, 11, 1.75, 5.12, 0, {t: 'kagit', s: .13, y: .1, f: (g, W, H) => {
    g.strokeStyle = '#7a5a3c';
    g.lineWidth = 3;
    for (let i = 0; i < 6; i++) {
      g.beginPath();
      g.moveTo(R() * W, H * .2);
      g.lineTo(R() * W, H);
      g.moveTo(0, H * (.25 + R() * .7));
      g.lineTo(W, H * (.25 + R() * .7));
      g.stroke()
    }
    g.fillStyle = '#a8322c';
    for (let i = 0; i < 4; i++) {
      g.beginPath();
      g.arc(W * (.2 + R() * .6), H * (.3 + R() * .5), 6, 0, 7);
      g.fill()
    }
  }});
  for (const [x, r]of[[4.6, .05], [5.5, -.04], [11.6, .04],
    [12.5, 0]]) {koy('kumT' + (x * 2 | 0) % 2, x, 0, 9.6, r); blkR2(Math.floor(x), 9)}
  lamba(7.6, 7.5, 2.6, {p: 5.5});
  lamba(11.2, 7.2, 2.6, {p: 4});
  /* 2 silahçı: duvar dolusu silah */
  tbD('NALAN · SİLAH VE MERMİ', 4, 18, {t: 'metal'});
  k(mt.thK, 7.9, 2.2, .06, 18, 1.15, 5.05);
  for (let i = 0; i < 7; i++) {
    if (i == 3) continue;
    koy('slh' + (i % 3 == 2 ? 2: 1), 14.9 + i, .02, 5.42, 0)
  }
  for (let i = 0; i < 7; i++) koy('vitrinS' + (i == 3 ? 2: 1), 14.6 + i, 0, 8.35, 0);
  blkR2(14, 5, 8, 4);
  tb('VERESİYE YOK', .9, .36, 17.9, 1.75, 5.15, 0, {t: 'karton', rz: -.05});
  for (let i = 0; i < 3; i++) {
    const y = 1.05 + i * .3;
    for (let j = 0; j < 8; j++) bs(.018, .018, .08, 17.55 + j * .09, y, 5.2, '#b08d3c', 6);
    bk(.8, .05, .02, 17.87, y, 5.19, '#3a2c1e')
  }
  koy('muhYig', 21.3, 0, 6.6, 1.5);
  koy('muhKutu', 15.2, .98, 8.4, .2);
  koy('muhKutu', 14.6, 0, 6.7, 1.4);
  lamba(16.3, 7.6, 2.35, {p: 4.8});
  lamba(19.9, 7.6, 2.35, {p: 4.8});
  flor(18, 5.7, 2.42, BEYZ, 2.4, 4);
  /* 3 atış poligonu: doğudan batıya atılır, tahtalar rayda kayar */
  tbD('ATIŞ POLİGONU', 3, 30.5, {t: 'emaye'});
  k(mt.btK, 14.9, 2.1, .06, 30.5, 1.1, 5.05);
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 2; j++) koy('kumT' + (i + j) % 2, 23.35, j * .62, 5.6 + i * 1.02, PI / 2);
  for (const x of[24.6, 26.2,
    27.8]) {bk(.1, .08, 3.9, x, .05, 7.25, '#4a4f50'); bk(.03, .03, 3.9, x, .11, 7.25, '#8f9696')}
  k(mt.olY, 11, .85, .08, 28.7, .43, 9.75);
  for (let i = 0; i < 5; i++) bk(.08, 1.5, .08, 23.3 + i * 2.72, .75, 9.75, '#3a3f33');
  for (const y of[1.1, 1.4]) ip(23.3, y, 9.75, 34.2, y, 9.75, .03, 8, '#6d6a64', .018);
  for (let i = 0; i < 4; i++) koy('barTez', 34.45, 0, 5.55 + i, -PI / 2);
  koy('muhKutu', 34.45, .98, 5.5, .3);
  koy('muhKutu', 34.45, .98, 8.6, 1.4);
  koy('muhYig', 36.2, 0, 5.6, .1);
  koy('dolapA', 37.3, 0, 5.5, 0);
  blkR2(36, 5, 2, 1);
  blkR2(34, 5, 1, 5);
  blkR2(23, 9, 11, 1);
  for (const x of[25.4, 28.4, 31.4]) flor(x, 7.2, 2.4, BEYZ, 3.6, 5);
  lamba(36.4, 7.6, 2.5, {p: 4.6});
  /* 6 lokanta */
  tbD('SON VAGON LOKANTASI', 4.6, 54, {t: 'emaye'});
  tb('ÇORBA 25 ₺  ·  KIZARTMA 45 ₺  ·  ÇAY 10 ₺', 4, .36, 54, 2.36, 5.12, 0, {t: 'karton'});
  k(mt.thK, 15.9, 2.1, .06, 54, 1.1, 5.05);
  koy('dokme', 49, 0, 5.7, 0);
  isik(49, 6.8, .7, '#ff7426', 2.6, 4, 1);
  for (const x of[48.14, 49, 49.86]) EM(.4, .03, .02, x, .36, 6.17, '#ff6a1a', 2.4);
  koy('tavaAski', 49, .02, 5.3, 0);
  koy('raflik', 52, 0, 5.35, 0);
  koy('raflik', 54, 0, 5.35, 0);
  koy('fici2', 55.7, 0, 5.6, 0);
  koy('fici2', 56.4, 0, 5.65, .6);
  koy('fici2', 56, .8, 5.6, .2);
  koy('mTezgah', 46.7, 0, 5.6, 0);
  koy('mEvye', 47.4, 0, 5.6, 0);
  blkR2(46, 5, 12, 1);
  for (let i = 0; i < 9; i++) koy('barTez', 46.6 + i, 0, 7.4, 0);
  koy('barTez', 55.4, 0, 6.9, PI / 2);
  blkR2(46, 7, 9, 1);
  blkR2(55, 6, 1, 2);
  koy('patMis', 47.2, .93, 7.4, 0, .6);
  koy('sofra1', 50, .21, 7.4, 0);
  koy('sofra0', 53, .21, 7.4, 1);
  for (const x of[48, 49.2, 50.4, 51.6, 52.8]) koy('barS', x, 0, 8.45, 0);
  for (const [ad, x, z, m]of[['mYuvarlak', 58.4, 6.7, 0], ['mYuvarlak', 60.6, 8.4, 1], ['mYuvarlak', 57.8, 9.2, 2],
    ['mMasa', 50.6, 12.4, 1], ['mMasa', 55, 12.5, 2], ['mMasa', 59.6, 12.4, 0]]) {
    koy(ad, x, 0, z, ad == 'mMasa' ? 0: rn());
    koy('sofra' + m, x, 0, z, rn() * 2);
    if (ad == 'mMasa') {
      koy('mSira', x, 0, z - .62, 0);
      koy('mSira', x, 0, z + .62, 0);
      blkR2(Math.floor(x - .75), Math.floor(z - .7), 2, 2)
    } else blkR2(Math.floor(x), Math.floor(z));
    ET(.018, x, .83, z, '#ffcf7a', 6);
    isik(x, z, 1.2, '#ff9a42', 1.5, 3, 1)
  }
  for (const [x, z, r]of[[58.4, 7.5, PI], [59.2, 6.6, -PI / 2], [60.6, 7.6, 0], [61.4, 8.5, -PI / 2],
    [57, 9.3, PI / 2], [58, 10.1, PI]])
    koy('mSandalye', x, 0, z, r);
  afis(9, .6, .8, 47.2, 1.9, 5.12, 0);
  afis(2, .8, .6, 60.4, 1.6, 5.12, 0);
  afis(10, .6, .8, 59, 1.65, 5.12, 0, .03);
  afis(14, .7, .6, 57.9, 1.6, 5.12, 0);
  lamba(47.8, 8, 2.4, {p: 4.4});
  lamba(52, 8, 2.4, {p: 4.4});
  lamba(58.8, 7.8, 2.4, {p: 4});
  lamba(52.6, 12.4, 2.7, {p: 4.6});
  lamba(58, 12.6, 2.7, {p: 4.6});
  for (let i = 0; i < 13; i++) {
    const x = 46.4 + i * 1.25, y = 2.42 - (i % 2) * .1;
    ET(.032, x, y, 9.95, ['#ff9a2a', '#ff5a1a', '#ffb83a'][i % 3], 1.5)
  }
  ip(46, 2.6, 9.95, 62, 2.6, 9.95, .12, 12);
  for (const x of[46.05, 54, 62.4]) k(mt.thK, .14, 2.7, .14, x, 1.35, 9.95);
  isik(54, 10.4, 2.4, '#ff9a4a', 1.5, 6);
  /* borular ve kablolar */
  for (const [y, z, r, m]of[[3.7, 2.16, .09, mt.pas], [4.35, 2.12, .06, mt.dem]]) duz(() => {
    for (let x = 3; x < 74; x += 6) s(m, r, r, 6, x + 3, y + 1.55, z + .02, 9, 0, PI / 2)
  });
  for (let x = 4; x <
    80; x += 9.5) {ip(x, 3.6, 17.4, x + 9.5, 3.6, 17.4, .35, 8); ip(x + 2, 5.2, 10, x + 7, 3.7, 17.4, .3, 6)}
  /* peron ışıkları (kuzey) */
  for (const x of[11, 18.5, 26, 34]) lamba(x, 13.8, 2.9, {p: 5, yk: 6});
  for (const x of[66, 73]) lamba(x, 13.8, 2.9, {p: 5, yk: 6, gr: 'jen'});
  /* kuzey peronu hayatı */
  varil(31.6, 15.2);
  varil(70.5, 15.6);
  koy('bankM', 14.6, 0, 16.6, PI);
  blkR2(14, 16, 2, 1);
  koy('bankM', 23.5, 0, 16.6, PI);
  blkR2(23, 16, 2, 1);
  lamba(41, 13.8, 2.9, {p: 5, yk: 6});
  koy('suTank', 38.6, 0, 15.6, 0);
  blkR2(38, 15, 1, 2);
  tb('İÇME SUYU', 1, .32, 38.6, 1.5, 16.26, 0, {t: 'mavi'});
  koy('kovaM', 39.8, 0, 16.2);
  koy('kovaM', 37.6, 0, 16.4);
  for (const [a, x, z, r]of[['crateW', 9.6, 10.7, .3], ['mil', 28.4, 16.5, .1], ['crate', 29.3, 16.4, .5],
    ['barrelB', 20.7, 10.6, 0], ['barrelB', 21.4, 10.5, 1], ['crateP', 22.6, 10.6, .4], ['box', 30.4, 10.6, .2],
    ['box', 38.4, 10.5, 1], ['crate', 62.6, 10.6, .2], ['crateW', 63.4, 10.7, .9], ['bin', 62.3, 16.6, 0],
    ['tire', 74.6, 16.4, .3], ['crateW', 72.6, 16.5, .2], ['jerry', 28, 10.5, 1],
    ['bin', 26.2, 16.6, 0]]) {koy(a, x, 0, z, r); blkR2(Math.floor(x), Math.floor(z))}
  camasir(63.5, 16.4, 70.5, 16.4, 2.5, 7);
  for (const x of[63.5, 70.4]) bk(.07, 2.6, .07, x, 1.3, 16.4, '#3a2c1e');
  for (let i = 0; i < 90; i++)
    koy(['paper', 'paper', 'can', 'paper'][rn() * 4 | 0], rr(4, 80), .004, rn() < .5 ? rr(10.3, 17): rr(24.6, 32.6),
      rn() * 6, rr(.7, 1.1));
  return metroGuney(Y)
}
const BEYZ = '#dfe6d8';
