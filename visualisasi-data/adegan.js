/* @file: visualisasi-data/adegan.js. Gambar yang hanya dipakai materi ini. */
"use strict";
const tampilBertahap = (w, aturan) => ({ tampil(k) { aturan.forEach(([c, n]) => { const e = w.querySelector(c); if (e) e.style.opacity = k >= n ? 1 : 0; }); } });
const muncul = 'style="opacity:0;transition:opacity .6s"';
const papan = (x, y, t, w = 260) => `<g transform="translate(${x} ${y})"><rect width="${w}" height="44" rx="10" fill="#fff" stroke="#2f7d6d" stroke-width="3"/><text x="${w / 2}" y="30" text-anchor="middle" font-size="22" font-weight="800" fill="#2f7d6d">${t}</text></g>`;
const tulisan = (x, y, t, w = '#2b2118', f = 24, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="${f}" font-weight="800" fill="${w}">${t}</text>`;

/* ---------- Buku catatan bank sampah: 0 tabel, 1 diagram batang, 2 pertanyaan ---------- */
function adeganBank(w) {
  const D = [['Abu Bakar', 12], ['Umar', 8], ['Usman', 15], ['Ali', 6], ['Hamzah', 10]];
  const tabel = D.map(([n, v], i) => `${tulisan(110, 230 + i * 50, n, '#2b2118', 22, 'start')}${tulisan(330, 230 + i * 50, v + ' kg', '#2b2118', 22, 'end')}<path d="M100 ${242 + i * 50}H340" stroke="#c9bfa8" stroke-width="2"/>`).join('');
  const batang = D.map(([n, v], i) => `<rect x="${470 + i * 76}" y="${500 - v * 22}" width="54" height="${v * 22}" rx="4" fill="#3c8dbc"/>${tulisan(497 + i * 76, 490 - v * 22, v, '#2b2118', 20)}${tulisan(497 + i * 76, 530, n.split(' ')[0], '#2b2118', 17)}`).join('');
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Buku catatan bank sampah pondok berisi setoran sampah lima kamar, lalu diubah menjadi diagram batang.">
    <rect width="900" height="640" fill="#efe6d4"/>${papan(590, 22, 'Bank sampah pondok', 290)}
    <g><rect x="70" y="120" width="300" height="440" rx="10" fill="#fffdf6" stroke="#2b2118" stroke-width="4"/>${tulisan(220, 170, 'Setoran pekan ini', '#2f7d6d', 24)}${tabel}</g>
    <g class="a1" ${muncul}><path d="M450 120V500H880" fill="none" stroke="#2b2118" stroke-width="3"/>${batang}</g>
    <g class="a2" ${muncul}>${tulisan(660, 600, 'Kamar mana paling rajin?', '#2f7d6d', 26)}</g></svg>`;
  return tampilBertahap(w, [['.a1', 1], ['.a2', 2]]);
}
/* ---------- Mading pondok: 0 tabel botol per bulan, 1 diagram garis, 2 program mulai April ---------- */
function adeganMading(w) {
  const B = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun'], V = [120, 125, 118, 80, 60, 55], px = i => 360 + i * 92, py = v => 520 - v * 2.6;
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Mading pondok berisi jumlah botol plastik bekas tiap bulan, diubah menjadi diagram garis yang turun sesudah April.">
    <rect width="900" height="640" fill="#e8efe9"/><rect x="30" y="80" width="840" height="510" rx="14" fill="#c99a6b" stroke="#2b2118" stroke-width="4"/><rect x="50" y="100" width="800" height="470" rx="8" fill="#fffdf6"/>${papan(560, 22, 'Mading pondok', 260)}
    <g>${tulisan(180, 150, 'Botol plastik bekas', '#2f7d6d', 22)}${B.map((b, i) => `${tulisan(110, 200 + i * 52, b, '#2b2118', 22, 'start')}${tulisan(270, 200 + i * 52, V[i], '#2b2118', 22, 'end')}`).join('')}</g>
    <g class="a1" ${muncul}><path d="M330 150V520H860" fill="none" stroke="#2b2118" stroke-width="3"/><path d="M${V.map((v, i) => px(i) + ' ' + py(v)).join('L')}" fill="none" stroke="#e07b39" stroke-width="5"/>${V.map((v, i) => `<circle cx="${px(i)}" cy="${py(v)}" r="8" fill="#e07b39"/>${tulisan(px(i), 550, B[i], '#2b2118', 18)}`).join('')}</g>
    <g class="a2" ${muncul}><path d="M${px(3) - 46} 150V520" stroke="#4c9a2a" stroke-width="3" stroke-dasharray="10 7"/>${tulisan(px(3) + 110, 200, 'Mulai bawa botol', '#4c9a2a', 20)}${tulisan(px(3) + 110, 226, 'minum sendiri', '#4c9a2a', 20)}</g></svg>`;
  return tampilBertahap(w, [['.a1', 1], ['.a2', 2]]);
}
