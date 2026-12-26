/* @file: pemrosesan-data/adegan.js. Gambar yang hanya dipakai materi ini. */
"use strict";
const tampilBertahap = (w, aturan) => ({ tampil(k) { aturan.forEach(([c, n]) => { const e = w.querySelector(c); if (e) e.style.opacity = k >= n ? 1 : 0; }); } });
const muncul = 'style="opacity:0;transition:opacity .6s"';
const tulisan = (x, y, t, w = '#2b2118', f = 22, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="${f}" font-weight="800" fill="${w}">${t}</text>`;
const panahT = (x1, y, x2, id) => `<path d="M${x1} ${y}H${x2}" stroke="#2b2118" stroke-width="5" marker-end="url(#${id})"/>`;

/* ---------- Jus buah dan komputer: 0 buah, blender, gelas; 1 label input-proses-output; 2 pasangan di komputer ---------- */
function adeganJus(w) {
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Membuat jus: buah sebagai input, blender sebagai proses, jus sebagai output. Di komputer: keyboard, CPU, dan monitor.">
    <defs><marker id="pj" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#2b2118"/></marker></defs>
    <rect width="900" height="640" fill="#f4ecdc"/><rect x="0" y="250" width="900" height="16" fill="#c9a77c"/>
    <rect x="60" y="200" width="200" height="50" rx="8" fill="#d9b88a" stroke="#2b2118" stroke-width="3"/>
    <circle cx="110" cy="185" r="26" fill="#f28c28" stroke="#2b2118" stroke-width="3"/><circle cx="165" cy="180" r="24" fill="#e84a4a" stroke="#2b2118" stroke-width="3"/><path d="M200 200c0-30 40-40 45-10 5 25-45 30-45 10Z" fill="#f6d743" stroke="#2b2118" stroke-width="3"/>
    <path d="M385 90h110l-14 150h-82Z" fill="#dbeef6" stroke="#2b2118" stroke-width="4"/><path d="M395 170h90l-8 70h-74Z" fill="#f7a35c" opacity=".8"/><rect x="380" y="240" width="120" height="14" rx="4" fill="#555" stroke="#2b2118" stroke-width="3"/>
    <path d="M660 150h80l-8 100h-64Z" fill="#fff" stroke="#2b2118" stroke-width="4"/><path d="M664 175h72l-6 75h-60Z" fill="#f7a35c"/>
    ${panahT(280, 200, 365, 'pj')}${panahT(520, 200, 640, 'pj')}
    <g class="a1" ${muncul}>${tulisan(160, 310, 'INPUT', '#3c8dbc', 28)}${tulisan(440, 310, 'PROSES', '#c2410c', 28)}${tulisan(700, 310, 'OUTPUT', '#2f7d6d', 28)}${tulisan(160, 345, 'buah', '#2b2118', 20)}${tulisan(440, 345, 'dihancurkan blender', '#2b2118', 20)}${tulisan(700, 345, 'jus', '#2b2118', 20)}</g>
    <g class="a2" ${muncul}><rect x="40" y="390" width="820" height="200" rx="18" fill="#fff" stroke="#2f7d6d" stroke-width="3"/>
      <rect x="85" y="470" width="150" height="50" rx="8" fill="#e9e4da" stroke="#2b2118" stroke-width="3"/>${[0, 1, 2, 3, 4].map(i => `<rect x="${95 + i * 27}" y="480" width="20" height="12" rx="2" fill="#bbb"/>`).join('')}
      <rect x="375" y="440" width="130" height="110" rx="10" fill="#4a5a68" stroke="#2b2118" stroke-width="3"/>${tulisan(440, 503, 'CPU', '#fff', 28)}
      <rect x="630" y="440" width="150" height="95" rx="8" fill="#2b3a46" stroke="#2b2118" stroke-width="3"/>${tulisan(705, 500, '5 + 3 = 8', '#9be59b', 22)}
      ${panahT(250, 495, 360, 'pj')}${panahT(520, 495, 615, 'pj')}${tulisan(160, 570, 'keyboard', '#2b2118', 20)}${tulisan(440, 575, 'otak komputer', '#2b2118', 20)}${tulisan(705, 570, 'monitor', '#2b2118', 20)}${tulisan(450, 425, 'Komputer bekerja dengan urutan yang sama', '#2f7d6d', 22)}</g></svg>`;
  return tampilBertahap(w, [['.a1', 1], ['.a2', 2]]);
}

/* ---------- Liburan di rumah: 0 kamar malam hari, gawai penuh notifikasi; 1 jam dan tugas belum selesai; 2 pertanyaan ---------- */
function adeganLibur(w) {
  const notif = (x, y, t) => `<g><rect x="${x}" y="${y}" width="210" height="40" rx="12" fill="#fff" stroke="#2b2118" stroke-width="2.5"/><circle cx="${x + 20}" cy="${y + 20}" r="9" fill="#e84a4a"/>${tulisan(x + 36, y + 27, t, '#2b2118', 16, 'start')}</g>`;
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Malam hari saat libur: gawai terus berbunyi notifikasi, jam menunjukkan pukul 23.00, dan tugas liburan belum dikerjakan.">
    <rect width="900" height="640" fill="#2d3550"/><rect x="0" y="470" width="900" height="170" fill="#5a4a3d"/>
    <rect x="620" y="70" width="190" height="150" rx="10" fill="#1b2238" stroke="#c9b98f" stroke-width="6"/><circle cx="680" cy="120" r="22" fill="#f3e9b4"/>
    <rect x="120" y="390" width="330" height="90" rx="8" fill="#8a6a4b" stroke="#2b2118" stroke-width="3"/>
    <rect x="240" y="250" width="110" height="190" rx="18" fill="#222" stroke="#2b2118" stroke-width="4"/><rect x="252" y="270" width="86" height="150" rx="6" fill="#7fc8f8"/>
    ${notif(390, 230, 'Pesan baru (12)')}${notif(410, 285, 'Video untukmu')}${notif(390, 340, 'Diskon 50%!')}
    <g class="a1" ${muncul}><circle cx="170" cy="150" r="70" fill="#fff" stroke="#2b2118" stroke-width="5"/><path d="M170 150V92M170 150L150 116" stroke="#2b2118" stroke-width="6" stroke-linecap="round"/>${tulisan(170, 250, '23.00', '#f3e9b4', 30)}
      <rect x="560" y="400" width="200" height="60" rx="6" fill="#f4ecdc" stroke="#2b2118" stroke-width="3"/>${tulisan(660, 437, 'Tugas libur', '#2b2118', 20)}${tulisan(660, 495, 'belum dikerjakan', '#f3e9b4', 22)}</g>
    <g class="a2" ${muncul}>${tulisan(450, 580, 'Teknologinya membantu, atau malah mengendalikan kita?', '#f3e9b4', 26)}</g></svg>`;
  return tampilBertahap(w, [['.a1', 1], ['.a2', 2]]);
}
