/* @file: lingkaran/adegan.js. Gambar yang hanya dipakai materi ini. */
"use strict";
const tampilBertahap = (w, aturan) => ({ tampil(k) { aturan.forEach(([c, n]) => { const e = w.querySelector(c); if (e) e.style.opacity = k >= n ? 1 : 0; }); } });
const muncul = 'style="opacity:0;transition:opacity .6s"';
const papan = (x, y, t, w = 170) => `<g transform="translate(${x} ${y})"><rect width="${w}" height="40" rx="8" fill="#fff" stroke="#2f7d6d" stroke-width="3"/><text x="${w / 2}" y="28" text-anchor="middle" font-size="21" font-weight="800" fill="#2f7d6d">${t}</text></g>`;

/* ---------- Gerobak sampah santri: 0 gerobak, 1 diameter roda, 2 jejak satu putaran ---------- */
function adeganGerobak(w) {
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Gerobak sampah santri dengan roda berdiameter 70 cm berjalan di halaman pondok.">
    <rect width="900" height="640" fill="#eaf3ef"/><rect y="470" width="900" height="170" fill="#d8c6a3"/>
    <g><path d="M200 300h300l-30 120H230z" fill="#2f7d6d"/><path d="M500 320l120 -70" stroke="#7a5530" stroke-width="12" stroke-linecap="round"/><path d="M240 330h220M250 370h200" stroke="#1f5a4e" stroke-width="4"/>
      <text x="350" y="290" text-anchor="middle" font-size="22" font-weight="800" fill="#2f7d6d">PIKET KEBERSIHAN</text></g>
    <g><circle cx="350" cy="430" r="40" fill="#555"/><circle cx="350" cy="430" r="28" fill="#ddd"/><circle cx="350" cy="430" r="6" fill="#333"/><circle cx="350" cy="470" r="7" fill="#c2410c"/></g>
    <g class="dm" ${muncul}><path d="M350 390v80" stroke="#c2410c" stroke-width="5"/><text x="420" y="520" font-size="26" font-weight="800" fill="#c2410c">d = 70 cm</text></g>
    <g class="jk" ${muncul}><path d="M350 480H570" stroke="#c2410c" stroke-width="6" stroke-dasharray="14 8"/><circle cx="570" cy="470" r="7" fill="#c2410c"/><text x="460" y="560" text-anchor="middle" font-size="26" font-weight="800" fill="#c2410c">satu putaran = … cm?</text></g>
    ${papan(650, 120, 'jarak ke TPS 110 m', 230)}</svg>`;
  return tampilBertahap(w, [['.dm', 1], ['.jk', 2]]);
}
/* ---------- Taman bundar di halaman masjid: 0 taman, 1 diameter, 2 rumput dan pagar ---------- */
function adeganTaman(w) {
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Taman berbentuk lingkaran berdiameter 14 meter di halaman masjid pondok.">
    <rect width="900" height="640" fill="#efe9dc"/><rect x="600" y="110" width="260" height="170" fill="#f7f3ea" stroke="#2f7d6d" stroke-width="4"/><path d="M600 110l130 -45 130 45" fill="#2f7d6d"/>
    <path d="M710 170a20 20 0 0 1 40 0v60h-40z" fill="#2f7d6d"/><text x="730" y="265" text-anchor="middle" font-size="22" font-weight="800" fill="#2f7d6d">MASJID</text>
    <ellipse cx="340" cy="370" rx="220" ry="135" fill="#cfe0b8" stroke="#7a5530" stroke-width="4"/>
    <g class="dm" ${muncul}><path d="M120 370H560" stroke="#c2410c" stroke-width="5"/><text x="340" y="355" text-anchor="middle" font-size="28" font-weight="800" fill="#c2410c">d = 14 m</text></g>
    <g class="rp" ${muncul}><ellipse cx="340" cy="370" rx="220" ry="135" fill="#5aa04a" fill-opacity=".55"/><ellipse cx="340" cy="370" rx="226" ry="141" fill="none" stroke="#e8a317" stroke-width="6" stroke-dasharray="4 10"/>
      ${papan(150, 530, 'rumput: … m²?')}${papan(360, 530, 'pagar: … m?')}</g></svg>`;
  return tampilBertahap(w, [['.dm', 1], ['.rp', 2]]);
}
/* ---------- Kue bolu maulid: 0 kue utuh, 1 dipotong 8, 2 satu potong diangkat ---------- */
function adeganKue(w) {
  const cx = 420, cy = 330, R = 190, juring = (a1, a2, dx = 0, dy = 0, warna = '#e0a458') => { const p = a => [cx + dx + R * Math.cos(a * Math.PI / 180), cy + dy - R * Math.sin(a * Math.PI / 180)], [x1, y1] = p(a1), [x2, y2] = p(a2); return `<path d="M${cx + dx} ${cy + dy}L${x1} ${y1}A${R} ${R} 0 0 0 ${x2} ${y2}Z" fill="${warna}" stroke="#7a4a1c" stroke-width="3"/>`; };
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Kue bolu bundar berjari-jari 14 cm untuk acara maulid, dipotong menjadi 8 juring sama besar.">
    <rect width="900" height="640" fill="#f6ecd9"/><ellipse cx="${cx}" cy="${cy + 20}" rx="${R + 50}" ry="${R + 40}" fill="#fff" stroke="#d9c7a6" stroke-width="4"/>
    <circle cx="${cx}" cy="${cy}" r="${R}" fill="#e0a458" stroke="#7a4a1c" stroke-width="4"/>
    <g class="pt" ${muncul}>${Array.from({ length: 4 }, (_, i) => { const a = i * 45 * Math.PI / 180; return `<path d="M${cx - R * Math.cos(a)} ${cy + R * Math.sin(a)}L${cx + R * Math.cos(a)} ${cy - R * Math.sin(a)}" stroke="#7a4a1c" stroke-width="4"/>`; }).join('')}
      <text x="${cx + R + 40}" y="${cy + 10}" font-size="26" font-weight="800" fill="#2f7d6d">8 potong</text></g>
    <g class="ag" ${muncul}><path d="M${cx} ${cy}L${cx + R} ${cy}A${R} ${R} 0 0 0 ${cx + R * Math.cos(Math.PI / 4)} ${cy - R * Math.sin(Math.PI / 4)}Z" fill="#fff" stroke="none"/>${juring(0, 45, 60, -40, '#f0b96e')}
      <path d="M${cx + 60 + 40} ${cy - 40}A40 40 0 0 0 ${cx + 60 + 40 * Math.cos(Math.PI / 4)} ${cy - 40 - 40 * Math.sin(Math.PI / 4)}" fill="none" stroke="#c2410c" stroke-width="4"/><text x="${cx + 160}" y="${cy - 60}" font-size="24" font-weight="800" fill="#c2410c">45°</text>
      <text x="${cx}" y="${cy + R + 80}" text-anchor="middle" font-size="26" font-weight="800" fill="#2f7d6d">r = 14 cm · luas permukaan atas satu potong?</text></g></svg>`;
  return tampilBertahap(w, [['.pt', 1], ['.ag', 2]]);
}
