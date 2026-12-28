/* @file: serangan-siber/adegan.js. Gambar yang hanya dipakai materi ini. */
"use strict";
const tampilBertahap = (w, aturan) => ({ tampil(k) { aturan.forEach(([c, n]) => { const e = w.querySelector(c); if (e) e.style.opacity = k >= n ? 1 : 0; }); } });
const muncul = 'style="opacity:0;transition:opacity .6s"';
const tulisan = (x, y, t, w = '#2b2118', f = 22, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="${f}" font-weight="800" fill="${w}">${t}</text>`;
/* Serangga kecil sebagai lambang malware. */
const kutu = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="16" ry="20" fill="#c2410c" stroke="#2b2118" stroke-width="3"/><circle cx="0" cy="-22" r="9" fill="#2b2118"/><path d="M-16 -6h-12M-16 6h-12M16 -6h12M16 6h12M-6 -30l-6-8M6 -30l6-8" stroke="#2b2118" stroke-width="3"/></g>`;
const monitor = (x, y, isi = '') => `<g><rect x="${x}" y="${y}" width="200" height="130" rx="10" fill="#1b2238" stroke="#2b2118" stroke-width="4"/><rect x="${x + 12}" y="${y + 12}" width="176" height="106" rx="4" fill="#e8f4fb"/>${isi}<rect x="${x + 85}" y="${y + 130}" width="30" height="24" fill="#94a3b8"/><rect x="${x + 55}" y="${y + 152}" width="90" height="10" rx="4" fill="#94a3b8"/></g>`;

/* ---------- Benteng data: 0 komputer dikepung malware; 1 firewall dan antivirus; 2 salinan cadangan ---------- */
function adeganBenteng(w) {
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Komputer berisi data dikepung malware. Firewall menjadi tembok dan gerbang, antivirus menjadi perisai, dan salinan cadangan disimpan di tempat lain.">
    <rect width="900" height="640" fill="#f4ecdc"/>
    ${monitor(350, 220, tulisan(450, 295, 'DATA', '#1f4e79', 34))}
    ${kutu(110, 150)}${kutu(140, 470, 1.1)}${kutu(780, 130, .9)}${kutu(830, 570, .9)}
    <g class="a1" ${muncul}><rect x="270" y="170" width="360" height="290" rx="20" fill="none" stroke="#7c4a2d" stroke-width="18" stroke-dasharray="40 10"/>${tulisan(450, 150, 'FIREWALL: penjaga gerbang', '#7c4a2d', 24)}
      <path d="M450 470l60 22v40c0 40-30 62-60 74-30-12-60-34-60-74v-40Z" fill="#2f7d6d" stroke="#2b2118" stroke-width="3"/>${tulisan(450, 548, 'ANTIVIRUS', '#fff', 16)}</g>
    <g class="a2" ${muncul}><rect x="680" y="250" width="170" height="120" rx="12" fill="#fff" stroke="#3c6fb4" stroke-width="4"/><path d="M712 280h106M712 305h106M712 330h70" stroke="#3c6fb4" stroke-width="6"/>${tulisan(765, 400, 'BACKUP', '#3c6fb4', 24)}${tulisan(765, 428, 'salinan di tempat lain', '#2b2118', 17)}</g></svg>`;
  return tampilBertahap(w, [['.a1', 1], ['.a2', 2]]);
}

/* ---------- Flashdisk di lab: 0 flashdisk dari luar dicolok; 1 file berlipat dan komputer lambat; 2 dipindai antivirus dan dipulihkan dari backup ---------- */
function adeganFlashdisk(w) {
  const ikon = (x, y, t) => `<g><rect x="${x}" y="${y}" width="34" height="40" rx="3" fill="#fff" stroke="#2b2118" stroke-width="2"/>${tulisan(x + 17, y + 54, t, '#2b2118', 11)}</g>`;
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Flashdisk dari luar dicolokkan ke komputer lab. File aneh berlipat ganda dan komputer melambat. Antivirus memindai dan mengkarantina file, lalu tugas dipulihkan dari cadangan.">
    <rect width="900" height="640" fill="#f4ecdc"/><rect x="0" y="420" width="900" height="220" fill="#d6c3a5"/>
    ${monitor(110, 150, ikon(140, 180, 'Tugas') + ikon(195, 180, 'Foto'))}
    <rect x="70" y="330" width="290" height="16" rx="4" fill="#94a3b8"/><rect x="40" y="346" width="350" height="74" rx="8" fill="#7c4a2d"/>
    <g><rect x="310" y="236" width="16" height="16" fill="#cbd5e1" stroke="#2b2118" stroke-width="2"/><rect x="326" y="230" width="66" height="28" rx="6" fill="#c2410c" stroke="#2b2118" stroke-width="3"/></g>
    ${tulisan(359, 218, 'dari luar', '#c2410c', 18)}
    <g class="a1" ${muncul}>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => ikon(470 + (i % 4) * 90, 140 + Math.floor(i / 4) * 90, 'copy' + (i + 1))).join('')}${kutu(830, 120, .8)}
      ${tulisan(640, 370, 'File berlipat, komputer lambat', '#c2410c', 24)}</g>
    <g class="a2" ${muncul}><rect x="460" y="420" width="400" height="180" rx="16" fill="#eef7ee" stroke="#2f7d6d" stroke-width="3"/>
      <path d="M520 450l40 15v28c0 28-20 44-40 52-20-8-40-24-40-52v-28Z" fill="#2f7d6d"/>
      ${tulisan(590, 470, '1. Pindai dan karantina', '#2b2118', 20, 'start')}${tulisan(590, 510, '2. Pulihkan dari backup', '#2b2118', 20, 'start')}${tulisan(590, 550, '3. Lapor ke petugas lab', '#2b2118', 20, 'start')}</g></svg>`;
  return tampilBertahap(w, [['.a1', 1], ['.a2', 2]]);
}
