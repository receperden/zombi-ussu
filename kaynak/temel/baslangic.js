/* KONU: Kısa yardımcılar (T=48 piksel bir kare, R rastgele, dist uzaklık), malzeme adları ve simgeleri */
if (!window.THREE) throw Error('3B motoru yüklenemedi');
const $ = i => document.getElementById(i), T = 48, R = Math.random, rnd = (a, b) => a + R() * (b - a),
  clamp = (v, a, b) => Math.max(a, Math.min(b, v)), dist = (a, b) => {
    const x = a.x - b.x, y = a.y - b.y;
    return Math.sqrt(x * x + y * y)
  };
const N = {wood: 'Odun', stone: 'Taş', metal: 'Metal', cloth: 'Kumaş', food: 'Yemek', yaprak: 'Yaprak'},
  KEY = 'zombi-ussu-1';
const IC = {yaprak: '<path fill="#5f9438" d="M15 2C7 1 1 5 3 13c8 2 13-3 12-11z"/><path fill="none" stroke="#c3d68a" stroke-width="1.2" d="M1.500 15.500L12 5"/>',
  wood: '<path fill="#b07a45" d="M2 9l9-6 5 3-9 6z"/><path fill="#7a4f2c" d="M2 9l5 3v4l-5-3z"/><path fill="#94643a" d="M7 12l9-6v4l-9 6z"/>',
  stone: '<path fill="#a5a1a6" d="M2 12l3-7 6-2 5 6-1 5H4z"/><path fill="#7c787e" d="M2 12l6-2 8 0-1 4H4z"/>',
  metal: '<path fill="#9fb6c2" d="M4 5h9l3 8H1z"/><path fill="#6d8794" d="M1 13h15l-1 2H2z"/>',
  cloth: '<path fill="#d86f5a" d="M3 4h11v10l-3-1-3 2-3-2-2 1z"/><path fill="#b04e3c" d="M3 7h11v2H3z"/>',
  food: '<path fill="#c9ced2" d="M4 4h9v11H4z"/><path fill="#cf4631" d="M4 7h9v5H4z"/>'};
