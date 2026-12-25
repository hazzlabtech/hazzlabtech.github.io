/* @file: struktur-graph/adegan.js. Gambar yang hanya dipakai materi ini. */
"use strict";
const tampilBertahap = (w, aturan) => ({ tampil(k) { aturan.forEach(([c, n]) => { const e = w.querySelector(c); if (e) e.style.opacity = k >= n ? 1 : 0; }); } });
const muncul = 'style="opacity:0;transition:opacity .6s"';
const papan = (x, y, t, w = 260) => `<g transform="translate(${x} ${y})"><rect width="${w}" height="44" rx="10" fill="#fff" stroke="#2f7d6d" stroke-width="3"/><text x="${w / 2}" y="30" text-anchor="middle" font-size="22" font-weight="800" fill="#2f7d6d">${t}</text></g>`;
const tulisan = (x, y, t, w = '#2b2118', f = 24, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="${f}" font-weight="800" fill="${w}">${t}</text>`;
const kotakBobot = (x, y, t) => `<g><rect x="${x - 38}" y="${y - 17}" width="76" height="34" rx="9" fill="#fff" stroke="#c99a1a" stroke-width="3"/>${tulisan(x, y + 8, t, '#2b2118', 20)}</g>`;
const titikSimpul = (x, y) => `<circle cx="${x}" cy="${y}" r="16" fill="#c99a1a" stroke="#2b2118" stroke-width="3"/>`;

/* ---------- Jalan antarbangunan pondok: 0 peta, 1 simpul dan ruas, 2 bobot jarak ---------- */
function adeganPeta(w) {
  const B = { Asrama: [180, 190], Masjid: [480, 140], Dapur: [170, 460], Kelas: [730, 230], Koperasi: [520, 480] };
  const J = [['Asrama', 'Masjid', '120 m'], ['Asrama', 'Dapur', '80 m'], ['Masjid', 'Kelas', '90 m'], ['Dapur', 'Koperasi', '150 m'], ['Koperasi', 'Kelas', '70 m'], ['Masjid', 'Koperasi', '110 m']];
  const gedung = (n, [x, y]) => `<g><rect x="${x - 80}" y="${y - 50}" width="160" height="100" rx="8" fill="${n === 'Masjid' ? '#e8f1ee' : '#fbf4e4'}" stroke="#2b2118" stroke-width="3"/>${n === 'Masjid' ? `<path d="M${x - 30} ${y - 50}Q${x} ${y - 100} ${x + 30} ${y - 50}z" fill="#2f7d6d" stroke="#2b2118" stroke-width="3"/>` : `<path d="M${x - 88} ${y - 50}L${x} ${y - 84}L${x + 88} ${y - 50}z" fill="#c2410c" stroke="#2b2118" stroke-width="3"/>`}${tulisan(x, y + 10, n, '#2b2118', 22)}</g>`;
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Peta jalan setapak antarbangunan pondok yang diubah menjadi graph: bangunan menjadi simpul, jalan menjadi ruas, dan panjang jalan menjadi bobot.">
    <rect width="900" height="640" fill="#e6efdd"/>${papan(600, 22, 'Jalan di pondok', 270)}
    ${J.map(([a, b]) => `<path d="M${B[a][0]} ${B[a][1]}L${B[b][0]} ${B[b][1]}" stroke="#d9c79a" stroke-width="26" stroke-linecap="round"/>`).join('')}
    <g class="a1" ${muncul}>${J.map(([a, b]) => `<path d="M${B[a][0]} ${B[a][1]}L${B[b][0]} ${B[b][1]}" stroke="#2b2118" stroke-width="5" stroke-dasharray="14 8"/>`).join('')}</g>
    ${Object.entries(B).map(([n, p]) => gedung(n, p)).join('')}
    <g class="a1b" ${muncul}>${Object.values(B).map(([x, y]) => titikSimpul(x, y + 30)).join('')}${tulisan(450, 580, 'bangunan = simpul · jalan = ruas', '#2f7d6d', 26)}</g>
    <g class="a2" ${muncul}>${J.map(([a, b, t]) => kotakBobot((B[a][0] + B[b][0]) / 2, (B[a][1] + B[b][1]) / 2, t)).join('')}</g></svg>`;
  return tampilBertahap(w, [['.a1', 1], ['.a1b', 1], ['.a2', 2]]);
}
/* ---------- Truk sampah kecamatan: 0 peta, 1 jarak di setiap jalan, 2 batas bahan bakar ---------- */
function adeganTruk(w) {
  const T = { TPA: [450, 330], P: [250, 190], Q: [660, 180], R: [230, 470], S: [680, 480], U: [450, 90] };
  const J = [['TPA', 'P', 6], ['TPA', 'Q', 7], ['TPA', 'R', 5], ['TPA', 'S', 13], ['P', 'U', 8], ['Q', 'U', 7], ['R', 'S', 6]];
  const tong = (n, [x, y]) => n === 'TPA' ? `<g><rect x="${x - 70}" y="${y - 40}" width="140" height="80" rx="10" fill="#8d8478" stroke="#2b2118" stroke-width="3"/>${tulisan(x, y + 9, 'TPA', '#fff', 26)}</g>` : `<g><rect x="${x - 30}" y="${y - 36}" width="60" height="72" rx="8" fill="#4c9a2a" stroke="#2b2118" stroke-width="3"/><rect x="${x - 36}" y="${y - 44}" width="72" height="12" rx="4" fill="#2f7d6d" stroke="#2b2118" stroke-width="2"/>${tulisan(x, y + 10, n, '#fff', 26)}</g>`;
  const truk = (x, y) => `<g transform="translate(${x} ${y})"><rect x="0" y="0" width="90" height="46" rx="6" fill="#e07b39" stroke="#2b2118" stroke-width="3"/><rect x="90" y="14" width="36" height="32" rx="5" fill="#f5e7c3" stroke="#2b2118" stroke-width="3"/><circle cx="24" cy="50" r="11" fill="#2b2118"/><circle cx="104" cy="50" r="11" fill="#2b2118"/></g>`;
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Truk sampah berangkat dari TPA menuju tempat penampungan sampah. Setiap jalan punya jarak; truk hanya sanggup menempuh jarak tertentu.">
    <rect width="900" height="640" fill="#efe6d4"/>${papan(40, 22, 'Rute truk sampah', 270)}
    ${J.map(([a, b]) => `<path d="M${T[a][0]} ${T[a][1]}L${T[b][0]} ${T[b][1]}" stroke="#6b6359" stroke-width="18" stroke-linecap="round"/>`).join('')}
    ${Object.entries(T).map(([n, p]) => tong(n, p)).join('')}${truk(400, 395)}
    <g class="a1" ${muncul}>${J.map(([a, b, t]) => kotakBobot((T[a][0] + T[b][0]) / 2, (T[a][1] + T[b][1]) / 2, t + ' km')).join('')}</g>
    <g class="a2" ${muncul}><rect x="560" y="540" width="320" height="56" rx="12" fill="#fff" stroke="#c2410c" stroke-width="3"/>${tulisan(720, 577, 'Bensin cukup 12 km', '#c2410c', 26)}${tulisan(270, 580, 'Tong mana yang tak terjangkau?', '#2f7d6d', 26)}</g></svg>`;
  return tampilBertahap(w, [['.a1', 1], ['.a2', 2]]);
}
