/* @file: ptlsv/adegan.js. Gambar yang hanya dipakai materi ini. */
"use strict";
const tampilBertahap = (w, aturan) => ({ tampil(k) { aturan.forEach(([c, n]) => { const e = w.querySelector(c); if (e) e.style.opacity = k >= n ? 1 : 0; }); } });
const muncul = 'style="opacity:0;transition:opacity .6s"';
const papan = (x, y, t, w = 260) => `<g transform="translate(${x} ${y})"><rect width="${w}" height="44" rx="10" fill="#fff" stroke="#2f7d6d" stroke-width="3"/><text x="${w / 2}" y="30" text-anchor="middle" font-size="22" font-weight="800" fill="#2f7d6d">${t}</text></g>`;
const orang = (x, y, s = 1, warna = '#2f7d6d') => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-34" r="11" fill="#f1c9a5"/><path d="M-11 -42a11 7 0 0 1 22 0z" fill="#fff"/><path d="M-14 -22h28l4 38h-36z" fill="${warna}"/></g>`;
const tulisan = (x, y, t, w = '#2b2118', f = 24, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="${f}" font-weight="800" fill="${w}">${t}</text>`;

/* ---------- Bus rombongan ziarah di jalan tol: 0 bus, 1 rambu, 2 pertanyaan ---------- */
function adeganRambu(w) {
  const rambu = (x, t, warna, bawah) => `<g transform="translate(${x} 120)"><rect x="-6" y="70" width="12" height="230" fill="#777"/><circle cx="0" cy="0" r="70" fill="#fff" stroke="${warna}" stroke-width="14"/>${tulisan(0, 18, t, '#2b2118', 54)}<rect x="-80" y="86" width="160" height="34" rx="8" fill="#fff" stroke="#2b2118" stroke-width="2"/>${tulisan(0, 111, bawah, '#2b2118', 20)}</g>`;
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Bus rombongan ziarah di jalan tol dengan rambu kecepatan paling tinggi 100 km/jam dan paling rendah 60 km/jam.">
    <rect width="900" height="640" fill="#dfeaf1"/><rect y="440" width="900" height="200" fill="#5b5f66"/><path d="M0 540H900" stroke="#fff" stroke-width="6" stroke-dasharray="40 30"/>
    <g transform="translate(90 400)"><rect width="330" height="120" rx="18" fill="#2f7d6d"/>${[0, 1, 2, 3, 4].map(i => `<rect x="${20 + i * 60}" y="18" width="46" height="40" rx="6" fill="#cfe6f2"/>`).join('')}<circle cx="70" cy="125" r="24" fill="#222"/><circle cx="260" cy="125" r="24" fill="#222"/>${tulisan(165, 95, 'Rombongan ziarah', '#fff', 22)}</g>
    <g class="r1" ${muncul}>${rambu(560, '100', '#c2410c', 'paling tinggi')}${rambu(760, '60', '#2f7d6d', 'paling rendah')}</g>
    <g class="r2" ${muncul}>${papan(80, 60, 'Kecepatan bus v boleh berapa?', 380)}</g></svg>`;
  return tampilBertahap(w, [['.r1', 1], ['.r2', 2]]);
}
/* ---------- Papan tulis: 0 2 < 5, 1 ditambah 3, 2 dikali −1 ---------- */
function adeganPapan(w) {
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Ustaz menulis 2 kurang dari 5 di papan, lalu kedua ruas ditambah 3 dan dikali negatif satu.">
    <rect width="900" height="640" fill="#efe6d4"/><rect x="150" y="60" width="600" height="400" rx="12" fill="#2f4f45" stroke="#7a5530" stroke-width="16"/>${orang(820, 560, 1.8, '#7a4a1c')}
    ${tulisan(450, 160, '2 &lt; 5', '#fff', 64)}
    <g class="b1" ${muncul}>${tulisan(450, 260, '2 + 3 &lt; 5 + 3  →  5 &lt; 8', '#f5d24a', 40)}</g>
    <g class="b2" ${muncul}>${tulisan(450, 350, '2 × (−1)  ?  5 × (−1)', '#f5a35a', 40)}${tulisan(450, 420, '−2  ?  −5', '#f5a35a', 40)}${tulisan(450, 560, 'Tandanya tetap atau berbalik?', '#2f7d6d', 30)}</g></svg>`;
  return tampilBertahap(w, [['.b1', 1], ['.b2', 2]]);
}
/* ---------- Koperasi pondok: 0 uang saku, 1 kitab, 2 buku tulis ---------- */
function adeganKoperasi(w) {
  const barang = (x, y, warna, t, h) => `<g transform="translate(${x} ${y})"><rect width="110" height="${h}" rx="8" fill="${warna}" stroke="#2b2118" stroke-width="3"/>${tulisan(55, h + 34, t, '#2b2118', 22)}</g>`;
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Di koperasi pondok, santri punya uang Rp50.000, membeli kitab Rp18.000 dan beberapa buku tulis Rp4.000.">
    <rect width="900" height="640" fill="#f2ead9"/>${papan(560, 40, 'Koperasi pondok', 280)}${orang(150, 520, 2, '#2f7d6d')}
    <g transform="translate(80 150)"><rect width="190" height="90" rx="10" fill="#9cc58a" stroke="#2b2118" stroke-width="3"/>${tulisan(95, 58, 'Rp50.000', '#2b2118', 30)}</g>
    <g class="k1" ${muncul}>${barang(380, 260, '#c2410c', 'Kitab Rp18.000', 150)}</g>
    <g class="k2" ${muncul}>${[0, 1, 2, 3].map(i => barang(530 + i * 30, 300 - i * 6, '#3c8dbc', i === 3 ? 'Buku Rp4.000' : '', 110)).join('')}${tulisan(560, 560, 'Paling banyak berapa buku tulis?', '#2f7d6d', 30)}</g></svg>`;
  return tampilBertahap(w, [['.k1', 1], ['.k2', 2]]);
}
