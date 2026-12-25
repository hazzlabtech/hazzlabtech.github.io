/* @file: modul-library/adegan.js. Gambar yang hanya dipakai materi ini. */
"use strict";
const tampilBertahap = (w, aturan) => ({ tampil(k) { aturan.forEach(([c, n]) => { const e = w.querySelector(c); if (e) e.style.opacity = k >= n ? 1 : 0; }); } });
const muncul = 'style="opacity:0;transition:opacity .6s"';
const papan = (x, y, t, w = 260) => `<g transform="translate(${x} ${y})"><rect width="${w}" height="44" rx="10" fill="#fff" stroke="#2f7d6d" stroke-width="3"/><text x="${w / 2}" y="30" text-anchor="middle" font-size="22" font-weight="800" fill="#2f7d6d">${t}</text></g>`;
const tulisan = (x, y, t, w = '#2b2118', f = 24, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="${f}" font-weight="800" fill="${w}">${t}</text>`;

/* ---------- Robot blok kayu: 0 robot, 1 bagian yang sama ditandai, 2 istilah modul ---------- */
function adeganRobot(w) {
  const kayu = (x, y, wd, h, c = '#d9a066') => `<rect x="${x}" y="${y}" width="${wd}" height="${h}" rx="8" fill="${c}" stroke="#2b2118" stroke-width="4"/>`;
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Robot-robotan dari blok kayu. Tangan kanan dan kiri memakai blok yang sama, begitu juga kaki kanan dan kiri.">
    <rect width="900" height="640" fill="#efe6d4"/>${papan(600, 22, 'Robot blok kayu', 270)}
    ${kayu(360, 90, 140, 110, '#e6b47a')}<circle cx="400" cy="140" r="12" fill="#2b2118"/><circle cx="460" cy="140" r="12" fill="#2b2118"/>
    ${kayu(330, 210, 200, 170, '#c98f55')}
    <g class="tg">${kayu(250, 220, 70, 150)}${kayu(540, 220, 70, 150)}</g>
    <g class="kk">${kayu(350, 390, 70, 170)}${kayu(440, 390, 70, 170)}</g>
    <g class="a1" ${muncul}><rect x="240" y="210" width="90" height="170" rx="10" fill="none" stroke="#3c8dbc" stroke-width="5" stroke-dasharray="12 8"/><rect x="530" y="210" width="90" height="170" rx="10" fill="none" stroke="#3c8dbc" stroke-width="5" stroke-dasharray="12 8"/>
      <rect x="340" y="380" width="180" height="190" rx="10" fill="none" stroke="#e07b39" stroke-width="5" stroke-dasharray="12 8"/>${tulisan(140, 300, 'tangan:', '#3c8dbc', 24)}${tulisan(140, 330, 'blok sama', '#3c8dbc', 24)}${tulisan(680, 480, 'kaki: blok sama', '#e07b39', 24)}</g>
    <g class="a2" ${muncul}>${tulisan(450, 610, 'Satu cetakan dipakai berkali-kali = modul', '#2f7d6d', 28)}</g></svg>`;
  return tampilBertahap(w, [['.a1', 1], ['.a2', 2]]);
}
/* ---------- Ibu dan Anto: 0 dua percakapan, 1 percakapan bertanya-menjawab ditandai, 2 perintah-dikerjakan ditandai ---------- */
function adeganPercakapan(w) {
  const gelembung = (x, y, t, kanan, c = '#fff') => { const wd = t.length * 12.5 + 40; return `<g><rect x="${kanan ? x - wd : x}" y="${y}" width="${wd}" height="56" rx="18" fill="${c}" stroke="#2b2118" stroke-width="3"/>${tulisan(kanan ? x - wd / 2 : x + wd / 2, y + 36, t, '#2b2118', 21)}</g>`; };
  const orang = (x, y, n, c) => `<g><circle cx="${x}" cy="${y}" r="34" fill="${c}" stroke="#2b2118" stroke-width="3"/>${tulisan(x, y + 70, n, '#2b2118', 22)}</g>`;
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Dua percakapan Ibu dan Anto: Ibu bertanya lalu Anto menjawab, dan Ibu memberi perintah lalu Anto mengerjakan.">
    <rect width="900" height="640" fill="#e8efe9"/>${papan(600, 22, 'Ibu dan Anto', 260)}
    ${tulisan(60, 110, 'Percakapan 1', '#6b6359', 22, 'start')}${orang(90, 190, 'Ibu', '#f5c6a5')}${orang(810, 190, 'Anto', '#c8a27a')}
    ${gelembung(140, 140, 'Berapa uang kembaliannya, Anto?', false)}${gelembung(760, 210, 'Dua ribu, Bu.', true, '#fbe3c8')}
    ${tulisan(60, 360, 'Percakapan 2', '#6b6359', 22, 'start')}${orang(90, 440, 'Ibu', '#f5c6a5')}${orang(810, 440, 'Anto', '#c8a27a')}
    ${gelembung(140, 390, 'Tolong sapu halaman, Anto.', false)}${tulisan(640, 480, '(Anto menyapu)', '#6b6359', 21)}
    <g class="a1" ${muncul}><rect x="40" y="90" width="820" height="210" rx="16" fill="none" stroke="#3c8dbc" stroke-width="5" stroke-dasharray="12 8"/>${tulisan(450, 296, 'ada jawaban yang dikembalikan', '#3c8dbc', 22).replace('<text ', '<text stroke="#e8efe9" stroke-width="10" paint-order="stroke" ')}</g>
    <g class="a2" ${muncul}><rect x="40" y="340" width="820" height="210" rx="16" fill="none" stroke="#e07b39" stroke-width="5" stroke-dasharray="12 8"/>${tulisan(450, 546, 'perintah dikerjakan, tanpa jawaban', '#e07b39', 22).replace('<text ', '<text stroke="#e8efe9" stroke-width="10" paint-order="stroke" ')}${tulisan(450, 610, 'Mana yang mirip function? Mana yang mirip procedure?', '#2f7d6d', 24)}</g></svg>`;
  return tampilBertahap(w, [['.a1', 1], ['.a2', 2]]);
}
