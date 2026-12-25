/* KONU: Mineraller: bronz, demir, altın; hangi haritada kaç tane çıktığı */
/* ad: düğmede yazan, renk: kıvılcım, son: kaya bitince çıkan. az: her vuruşta taş verir, mineral yalnız sonunda çıkar */
const MINR = {bronz: {ad: 'Bronzu kır', renk: '#d98a4a', son: 2}, demir: {ad: 'Demiri kır', renk: '#c9d0d6', son: 2},
  altin: {ad: 'Altını kır', renk: '#ffd45a', son: 2, az: 1}};
/* haritadaki sıradan kayalardan bu kadarı mineralli olur. Şimdilik boş: mineraller yalnız Eşya sergisinde.
   Haritaya koymak için ör. city: {demir: 5, bronz: 4, altin: 1} */
const MINS = {};
function madenKur(kind) {
  const L = G.cells.filter(e => e && e.nat && e.t == 'rock' && !e.of);
  for (const k in MINS[kind]) for (let i = 0; i < MINS[kind][k] && L.length; i++) {
    const e = L.splice(R() * L.length | 0, 1)[0];
    e.t = 'ore';
    e.mn = k
  }
}
