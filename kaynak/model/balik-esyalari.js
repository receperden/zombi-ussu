/* KONU: Olta, balık, şamandıra ve gölet modelleri */
const GOLR = [3.1, 2.1], BLY = .16; /* göletin suyunun yarıçapı ve yüksekliği */
{
  const PI = Math.PI, balik = (q, x = 0, y = 0, z = 0) => {
    /* gövde +z yönünde uzanır */
    q.s(.062, .022, .26, x, y, z - .1, '#7c99a3', 9, PI / 2);
    q.s(.052, .062, .1, x, y, z + .08, '#86a4ae', 9, PI / 2);
    q.s(.018, .052, .09, x, y, z + .175, '#6b858f', 9, PI / 2);
    q.s(.05, .02, .24, x, y - .018, z - .07, '#d9dccf', 9, PI / 2);
    q.k(.014, .15, .09, x, y, z - .25, '#5a727c');
    q.k(.012, .06, .13, x, y + .075, z + .01, '#5a727c');
    for (const s of[-1, 1]) q.k(.012, .02, .02, x + s * .036, y + .018, z + .165, '#15191b')
  };
  yap('balikE', q => balik(q));
  yap('i_balik', q => {
    /* çanta resminde yandan görünsün */
    q.s(.17, .05, .5, -.2, .3, 0, '#7c99a3', 12, 0, -PI / 2);
    q.s(.14, .17, .22, .16, .3, 0, '#86a4ae', 12, 0, -PI / 2);
    q.s(.05, .14, .18, .36, .3, 0, '#6b858f', 12, 0, -PI / 2);
    q.s(.13, .04, .46, -.16, .255, .03, '#d9dccf', 12, 0, -PI / 2);
    q.k(.07, .16, .03, -.47, .38, 0, '#5a727c', 0, 0, .6);
    q.k(.07, .16, .03, -.47, .22, 0, '#5a727c', 0, 0, -.6);
    q.k(.24, .1, .03, 0, .45, 0, '#5a727c', 0, 0, -.12);
    q.t(.022, .33, .33, .1, '#15191b')
  });
  yap('i_pbalik', q => {
    /* tabakta kızarmış balık, yanında dilim */
    q.s(.62, .42, .07, 0, .035, 0, '#d8d3c4', 22);
    q.s(.5, .5, .02, 0, .075, 0, '#c3bdab', 22);
    q.s(.13, .035, .44, -.16, .17, .04, '#8a4f22', 10, 0, -PI / 2);
    q.s(.12, .13, .2, .16, .17, .04, '#a3622c', 10, 0, -PI / 2);
    q.s(.045, .12, .15, .335, .17, .04, '#74401b', 10, 0, -PI / 2);
    for (const s of[-1, 1]) q.k(.17, .05, .05, -.44, .17 + s * .045, .04, '#6b3a18', 0, 0, -s * .7);
    for (const x of[-.12, .02, .16]) q.k(.025, .03, .2, x, .285 - Math.abs(x - .06) * .16, .04, '#4a2611', .35);
    q.s(.09, .09, .03, .2, .1, .3, '#e2c23c', 12);
    q.s(.07, .07, .034, .2, .101, .3, '#f0dd7a', 12)
  });
  yap('olta', q => {
    q.s(.017, .02, .34, 0, 0, -.02, '#3a2a1e', 7, PI / 2);
    q.s(.01, .016, .75, 0, 0, .52, '#8a6438', 6, PI / 2);
    q.s(.004, .01, .84, 0, 0, 1.3, '#a77c46', 5, PI / 2);
    q.s(.04, .04, .045, 0, -.05, .17, '#4b5054', 10, 0, PI / 2);
    q.k(.05, .012, .012, .045, -.05, .17, '#c9c6ba');
    for (const z of[.5, .95, 1.4, 1.7]) q.k(.007, .024, .012, 0, -.014, z, '#c9c6ba')
  });
  yap('i_olta', q => {
    q.s(.05, .06, .5, -.42, .22, 0, '#3a2a1e', 8, 0, -.8);
    q.s(.018, .045, 1.15, .16, .8, 0, '#a77c46', 7, 0, -.8);
    q.s(.13, .13, .12, -.2, .28, .06, '#4b5054', 12, PI / 2);
    q.k(.012, .7, .012, .57, .85, 0, '#e2dfd2');
    q.t(.08, .57, .47, 0, '#c8392b')
  });
  yap('samandira', q => {
    q.t(.05, 0, .02, 0, '#d23a2a', 1, 8, 6);
    q.s(.036, .02, .05, 0, -.03, 0, '#ece8da', 8);
    q.s(.006, .006, .08, 0, .09, 0, '#ece8da', 5)
  });
  yap('oltaIp', q => q.k(.007, .007, 1, 0, 0, 0, '#e9e6da'), {cast: 0});
  LIB.dalga = [geoM(new THREE.RingGeometry(.47, .5, 26).rotateX(-PI / 2),
    MS({color: hx('#7fa3a8'), transparent: true, opacity: .3, depthWrite: false, roughness: 1}), {cast: 0, ro: 3})];
  /* gölet: çamur kenar, taşlar, sazlar; su ayrı örgü */
  yap('golet', q => {
    const rn = TOH(4242), [A, B] = GOLR;
    for (let i = 0; i < 40; i++) {
      const a = i / 40 * 2 * PI, s = .3 + rn() * .22;
      q.t(s, Math.cos(a) * (A + .12 + rn() * .2), .02, Math.sin(a) * (B + .12 + rn() * .2),
        ['#5f5c55', '#6d6a61', '#524f48', '#656056'][rn() * 4 | 0], .55 + rn() * .3, 6, 4)
    }
    for (let k = 0; k < 4; k++) {
      const a = [.5, 2.5, 3.7, 5.6][k];
      for (let i = 0; i < 7; i++) {
        const x = Math.cos(a) * (A - .35) + (rn() - .5) * .6, z = Math.sin(a) * (B - .3) + (rn() - .5) * .5,
          h = .6 + rn() * .5, r = (rn() - .5) * .25;
        q.k(.022, h, .012, x, .1 + h / 2, z, ['#5d7a35', '#6f8a3e', '#4d6a2d'][i % 3], rn() * 3, r, r);
        if (i % 3 == 0) q.s(.026, .026, .14, x, .16 + h, z, '#5b3d26', 6)
      }
    }
    for (let i = 0; i < 6; i++)
      q.s(.16, .16, .012, (rn() - .5) * 3.6, BLY + .012, (rn() - .5) * 2, '#22401c', 9)
  });
  {
    const g = new THREE.CircleGeometry(1, 36).rotateX(-PI / 2).scale(GOLR[0] + .1, 1, GOLR[1] + .1).translate(0, BLY, 0);
    LIB.golet.push(geoM(g, MS({color: hx('#12292b'), roughness: .16, metalness: .1, envMapIntensity: .8}), {cast: 0}))
  }
}
