/* @file: blok-tekstual/adegan.js. Gambar yang hanya dipakai materi ini. */
"use strict";
const tampilBertahap = (w, aturan) => ({ tampil(k) { aturan.forEach(([c, n]) => { const e = w.querySelector(c); if (e) e.style.opacity = k >= n ? 1 : 0; }); } });
const muncul = 'style="opacity:0;transition:opacity .6s"';
const tulisan = (x, y, t, w = '#2b2118', f = 22, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="${f}" font-weight="800" fill="${w}">${t}</text>`;

/* ---------- Dua resep wedang jahe: 0 kartu bergambar dan resep tertulis, 1 garis pasangan langkah, 2 kesimpulan ---------- */
function adeganResep(w) {
  const kartu = (x, y, n, ikon) => `<g transform="translate(${x} ${y})"><rect width="150" height="120" rx="14" fill="#fff" stroke="#2b2118" stroke-width="3"/><circle cx="22" cy="22" r="15" fill="#2f7d6d"/><text x="22" y="29" text-anchor="middle" font-size="18" font-weight="800" fill="#fff">${n}</text>${ikon}</g>`;
  const gelas = '<path d="M55 30h50l-7 70H62Z" fill="#cfe8f3" stroke="#2b2118" stroke-width="3"/><path d="M58 55h44" stroke="#3c8dbc" stroke-width="3"/><path d="M68 48c-6-10 6-14 0-24M88 48c-6-10 6-14 0-24" stroke="#999" stroke-width="2.5" fill="none"/>';
  const jahe = '<path d="M45 75c-10-20 15-35 30-25 5-15 30-15 32 2 18 0 20 25 2 30-10 12-40 12-50 0-10 2-16-2-14-7Z" fill="#e2b76a" stroke="#2b2118" stroke-width="3"/>';
  const gula = '<rect x="50" y="45" width="60" height="45" rx="6" fill="#8a5a2b" stroke="#2b2118" stroke-width="3"/><path d="M60 58h40M60 72h40" stroke="#5e3c1b" stroke-width="3"/>';
  const saring = '<path d="M45 45h70l-22 30v25h-26V75Z" fill="#f1e0c4" stroke="#2b2118" stroke-width="3"/><path d="M60 102h40" stroke="#2b2118" stroke-width="3"/>';
  const baris = ['1. Rebus 2 gelas air.', '2. Masukkan jahe memar.', '3. Tambahkan gula aren.', '4. Saring, sajikan hangat.'];
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Resep wedang jahe ditulis dua cara: empat kartu bergambar dan empat langkah tertulis.">
    <rect width="900" height="640" fill="#f2ead9"/>
    ${tulisan(190, 60, 'Kartu bergambar', '#6b6359', 24)}${tulisan(650, 60, 'Resep tertulis', '#6b6359', 24)}
    ${kartu(30, 90, 1, gelas)}${kartu(200, 90, 2, jahe)}${kartu(30, 240, 3, gula)}${kartu(200, 240, 4, saring)}
    <rect x="440" y="90" width="420" height="270" rx="14" fill="#fff" stroke="#2b2118" stroke-width="3"/>
    ${baris.map((t, i) => tulisan(462, 140 + i * 60, t, '#2b2118', 21, 'start')).join('')}
    <g class="a1" ${muncul}><rect x="192" y="82" width="166" height="136" rx="16" fill="none" stroke="#3c8dbc" stroke-width="5" stroke-dasharray="12 8"/><rect x="450" y="166" width="400" height="46" rx="10" fill="none" stroke="#3c8dbc" stroke-width="5" stroke-dasharray="12 8"/>${tulisan(650, 395, 'kartu 2 = langkah 2', '#3c8dbc', 22)}</g>
    <g class="a2" ${muncul}>${tulisan(450, 450, 'Langkahnya sama, cara menulisnya berbeda.', '#2f7d6d', 28)}${tulisan(450, 500, 'Blok seperti kartu bergambar; kode tekstual seperti resep tertulis.', '#2b2118', 22)}</g></svg>`;
  return tampilBertahap(w, [['.a1', 1], ['.a2', 2]]);
}
