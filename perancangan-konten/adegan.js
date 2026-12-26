/* @file: perancangan-konten/adegan.js. Gambar yang hanya dipakai materi ini. */
"use strict";
const tampilBertahap = (w, aturan) => ({ tampil(k) { aturan.forEach(([c, n]) => { const e = w.querySelector(c); if (e) e.style.opacity = k >= n ? 1 : 0; }); } });
const muncul = 'style="opacity:0;transition:opacity .6s"';
const tulisan = (x, y, t, w = '#2b2118', f = 22, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="${f}" font-weight="800" fill="${w}">${t}</text>`;
/* Santri sederhana: kepala berpeci, badan. arah: 1 menghadap kanan, -1 menghadap kiri (tidak menoleh ke mading). */
const santri = (x, y, baju) => `<g><circle cx="${x}" cy="${y}" r="20" fill="#e8c39e" stroke="#2b2118" stroke-width="3"/><rect x="${x - 18}" y="${y - 26}" width="36" height="12" rx="3" fill="#2b2118"/><rect x="${x - 24}" y="${y + 22}" width="48" height="70" rx="12" fill="${baju}" stroke="#2b2118" stroke-width="3"/><rect x="${x - 20}" y="${y + 92}" width="16" height="44" fill="#4a5a68"/><rect x="${x + 4}" y="${y + 92}" width="16" height="44" fill="#4a5a68"/></g>`;

/* ---------- Mading pondok: 0 poster penuh tulisan tidak dibaca; 1 poster baru yang jelas di dekat tempat wudhu; 2 kunci rancangannya ---------- */
function adeganMading(w) {
  const garis = Array.from({ length: 11 }, (_, i) => `<path d="M95 ${178 + i * 16}h${i % 3 === 2 ? 120 : 170}" stroke="#94a3b8" stroke-width="5"/>`).join('');
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Poster pertama penuh tulisan kecil dan dilewati santri. Poster kedua berjudul besar Hemat Air Wudhu, ditempel di dekat keran, dan dibaca santri. Kuncinya: tujuan jelas, audiens tepat, pesan singkat, tempat pas.">
    <rect width="900" height="640" fill="#f4ecdc"/><rect x="0" y="470" width="900" height="170" fill="#d6c3a5"/>
    <rect x="50" y="90" width="330" height="320" rx="10" fill="#9a6b45" stroke="#2b2118" stroke-width="4"/>
    <rect x="80" y="120" width="210" height="260" fill="#fff" stroke="#2b2118" stroke-width="3"/>${tulisan(185, 155, 'PERHATIAN!!!', '#c2410c', 20)}${garis}
    ${santri(310, 400, '#3c6fb4')}${santri(410, 395, '#2f7d6d')}
    <g class="a1" ${muncul}>
      <rect x="560" y="150" width="70" height="40" rx="8" fill="#94a3b8" stroke="#2b2118" stroke-width="3"/><path d="M630 170h40v30" fill="none" stroke="#2b2118" stroke-width="8"/><path d="M670 212c-6 10-6 18 0 18s6-8 0-18Z" fill="#3c8dbc"/>
      <rect x="500" y="230" width="340" height="230" rx="8" fill="#e8f4fb" stroke="#2b2118" stroke-width="4"/>
      <path d="M670 262c-26 40-34 58-34 72a34 34 0 0 0 68 0c0-14-8-32-34-72Z" fill="#3c8dbc" stroke="#2b2118" stroke-width="3"/>
      ${tulisan(670, 410, 'HEMAT AIR WUDHU', '#1f4e79', 28)}${tulisan(670, 442, 'Tutup keran saat tidak dipakai', '#2b2118', 18)}
      ${santri(560, 500, '#c2410c')}</g>
    <g class="a2" ${muncul}><rect x="40" y="16" width="820" height="56" rx="14" fill="#2f7d6d"/>${tulisan(450, 53, 'Tujuan jelas · audiens tepat · pesan singkat · tempat pas', '#fff', 24)}</g></svg>`;
  return tampilBertahap(w, [['.a1', 1], ['.a2', 2]]);
}
