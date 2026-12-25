/* KONU: Kağıt presi modeli: gövde (pres), inip kalkan tabla (presT), basılmış kağıtlar (presK) */
{
  const PI = Math.PI, ah = '#6d4c2f', ko = '#543a24', de = '#3b3e40', ac = '#6a6f72';
  yap('pres', q => {
    /* ayaklar ve masa */
    for (const s of[-1, 1]) {
      q.k(.1, .08, .6, s * .37, .04, 0, ko);
      q.k(.09, .62, .1, s * .37, .37, -.14, ah);
      q.k(.09, .62, .1, s * .37, .37, .18, ah)
    }
    q.k(.88, .08, .6, 0, .7, .01, ah);
    q.k(.7, .05, .06, 0, .2, .18, ko);
    /* alt demir tabla, yanda mürekkep tablası */
    q.k(.5, .05, .4, 0, .765, .01, de);
    q.k(.44, .006, .34, 0, .793, .01, '#e6ddc4');
    /* dikmeler, üst kiriş, vida, çevirme kolu */
    for (const s of[-1, 1]) {
      q.k(.09, .82, .11, s * .34, 1.13, -.02, ah);
      q.k(.11, .05, .13, s * .34, .77, -.02, de)
    }
    q.k(.84, .13, .15, 0, 1.5, -.02, ko);
    for (const s of[-1, 1]) q.k(.03, .15, .17, s * .34, 1.5, -.02, de);
    q.s(.035, .035, .42, 0, 1.4, -.02, ac, 10);
    q.s(.07, .07, .05, 0, 1.6, -.02, de, 12);
    q.k(.62, .03, .035, 0, 1.63, -.02, ac, .5);
    for (const s of[-1, 1]) q.s(.03, .03, .08, s * .29 * Math.cos(.5), 1.66, -.02 - s * .29 * Math.sin(.5), '#7a2f22', 10);
    /* altta kağıt yığını */
    for (let i = 0; i < 4; i++) q.k(.32, .035, .24, .02 * (i % 2), .1 + i * .036, 0, i % 2 ? '#cfc3a2': '#bdb08d', i * .13)
  });
  yap('presT', q => {
    q.k(.5, .06, .38, 0, .99, .01, de);
    q.k(.3, .05, .2, 0, 1.04, .0, ac);
    q.s(.03, .03, .32, 0, 1.18, -.02, ac, 10)
  });
  yap('presK', q => {
    for (let i = 0; i < 3; i++) q.k(.27, .012, .2, .01 * i, .802 + i * .013, .1, i % 2 ? '#3f86c6': '#4a97dd', i * .09)
  })
}
