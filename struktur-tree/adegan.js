/* @file: struktur-tree/adegan.js. Gambar yang hanya dipakai materi ini. */
"use strict";
const tampilBertahap = (w, aturan) => ({ tampil(k) { aturan.forEach(([c, n]) => { const e = w.querySelector(c); if (e) e.style.opacity = k >= n ? 1 : 0; }); } });
const muncul = 'style="opacity:0;transition:opacity .6s"';
const papan = (x, y, t, w = 260) => `<g transform="translate(${x} ${y})"><rect width="${w}" height="44" rx="10" fill="#fff" stroke="#2f7d6d" stroke-width="3"/><text x="${w / 2}" y="30" text-anchor="middle" font-size="22" font-weight="800" fill="#2f7d6d">${t}</text></g>`;
const tulisan = (x, y, t, w = '#2b2118', f = 24, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="${f}" font-weight="800" fill="${w}">${t}</text>`;
const label = (x, y, t, w = 150, isi = '#fff') => `<g><rect x="${x - w / 2}" y="${y - 22}" width="${w}" height="44" rx="10" fill="${isi}" stroke="#2b2118" stroke-width="3"/>${tulisan(x, y + 8, t, '#2b2118', 20)}</g>`;
const garisA = (x1, y1, x2, y2) => `<path d="M${x1} ${y1 + 22}L${x2} ${y2 - 22}" stroke="#2b2118" stroke-width="3"/>`;

/* ---------- Rak kitab perpustakaan: 0 rak berantakan, 1 dikelompokkan, 2 bagan pohon ---------- */
function adeganRak(w) {
  const buku = (x, y, warna, h = 90) => `<rect x="${x}" y="${y - h}" width="26" height="${h}" rx="3" fill="${warna}" stroke="#2b2118" stroke-width="2"/>`;
  const warna = ['#c2410c', '#2f7d6d', '#3c8dbc', '#c99a1a', '#7a4a1c', '#e07b39', '#4c9a2a', '#5b5f99'];
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Rak kitab perpustakaan pondok yang disusun menjadi bagan bertingkat seperti pohon terbalik.">
    <rect width="900" height="640" fill="#efe6d4"/>${papan(560, 30, 'Perpustakaan pondok', 300)}
    <g><rect x="40" y="110" width="330" height="440" fill="#a77b4f" stroke="#2b2118" stroke-width="4"/>${[0, 1, 2, 3].map(r => `<rect x="52" y="${130 + r * 105}" width="306" height="92" fill="#6b4a2b"/>${Array.from({ length: 10 }, (_, i) => buku(60 + i * 29, 218 + r * 105, warna[(i * 3 + r * 5) % 8], 70 + ((i + r) % 3) * 8)).join('')}`).join('')}</g>
    <g class="a1" ${muncul}>${label(630, 140, 'Perpustakaan', 180, '#f5e7c3')}${garisA(630, 140, 520, 260)}${garisA(630, 140, 760, 260)}${label(520, 260, 'Kitab')}${label(760, 260, 'Buku umum')}</g>
    <g class="a2" ${muncul}>${garisA(520, 260, 430, 380)}${garisA(520, 260, 540, 380)}${garisA(520, 260, 650, 380)}${label(430, 380, 'Fikih', 100)}${label(540, 380, 'Hadis', 100)}${label(650, 380, 'Nahwu', 100)}
      ${garisA(430, 380, 470, 500)}${label(470, 500, 'Safinah', 120)}${tulisan(620, 600, 'Bagaimana mencari kitab Safinah?', '#2f7d6d', 26)}</g></svg>`;
  return tampilBertahap(w, [['.a1', 1], ['.a2', 2]]);
}
/* ---------- Air mengisi petak sawah pondok: 0 sumber, 1 jam pertama, 2 jam kedua ---------- */
function adeganSawah(w) {
  const petak = (x, y, isi) => `<rect x="${x}" y="${y}" width="120" height="120" rx="8" fill="${isi}" stroke="#2b2118" stroke-width="3"/>`;
  const tanah = '#d9c79a', air = '#3c8dbc', batu = '#8d8478', p = [[150, 120], [290, 120], [430, 120], [570, 120], [150, 260], [290, 260], [430, 260], [570, 260], [150, 400], [290, 400], [430, 400], [570, 400]];
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Petak sawah pondok diairi dari satu sumber; air mengisi petak tetangga satu per satu setiap jam.">
    <rect width="900" height="640" fill="#e6efdd"/>${papan(560, 30, 'Sawah pondok', 260)}
    ${p.map(([x, y], i) => petak(x, y, i === 5 ? '#1d5f8a' : i === 3 || i === 8 ? batu : tanah)).join('')}${tulisan(350, 330, 'sumber', '#fff', 20)}${tulisan(630, 190, 'batu', '#fff', 20)}${tulisan(210, 470, 'batu', '#fff', 20)}
    <g class="j1" ${muncul}>${[1, 4, 6, 9].map(i => petak(p[i][0], p[i][1], air)).join('')}${tulisan(780, 300, 'jam 1', '#3c8dbc', 28)}</g>
    <g class="j2" ${muncul}>${[0, 2, 7, 10].map(i => petak(p[i][0], p[i][1], '#6fb0dc')).join('')}${tulisan(780, 350, 'jam 2', '#6fb0dc', 28)}${tulisan(450, 600, 'Kapan semua petak terisi?', '#2f7d6d', 28)}</g></svg>`;
  return tampilBertahap(w, [['.j1', 1], ['.j2', 2]]);
}
