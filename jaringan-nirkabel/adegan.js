/* @file: jaringan-nirkabel/adegan.js. Gambar yang hanya dipakai materi ini. */
"use strict";
const tampilBertahap = (w, aturan) => ({ tampil(k) { aturan.forEach(([c, n]) => { const e = w.querySelector(c); if (e) e.style.opacity = k >= n ? 1 : 0; }); } });
const muncul = 'style="opacity:0;transition:opacity .6s"';
const tulisan = (x, y, t, w = '#2b2118', f = 22, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="${f}" font-weight="800" fill="${w}">${t}</text>`;
/* Lambang sinyal Wi-Fi: tiga busur dan satu titik. */
const sinyal = (x, y, warna = '#2f7d6d', s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${warna}" stroke-width="7" stroke-linecap="round"><path d="M-42 -14a60 60 0 0 1 84 0"/><path d="M-28 0a40 40 0 0 1 56 0"/><path d="M-14 14a20 20 0 0 1 28 0"/><circle cx="0" cy="28" r="5" fill="${warna}" stroke="none"/></g>`;
const ponsel = (x, y, isi = '') => `<g><rect x="${x}" y="${y}" width="130" height="230" rx="20" fill="#1b2238" stroke="#2b2118" stroke-width="4"/><rect x="${x + 10}" y="${y + 24}" width="110" height="180" rx="6" fill="#fff"/>${isi}</g>`;

/* ---------- Dua Wi-Fi di ruang tunggu: 0 daftar jaringan di ponsel; 1 router asli milik terminal; 2 Wi-Fi palsu milik penyadap ---------- */
function adeganDuaWifi(w) {
  const baris = (y, n, k, warna) => `<rect x="62" y="${y}" width="196" height="54" rx="8" fill="#f4f7fb" stroke="${warna}" stroke-width="3"/>${tulisan(76, y + 24, n, '#2b2118', 15, 'start')}${tulisan(76, y + 44, k, warna, 13, 'start')}`;
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Ponsel di ruang tunggu menampilkan dua jaringan Wi-Fi dengan nama mirip. Satu milik terminal dan memakai kata sandi dari petugas. Satu lagi Wi-Fi palsu tanpa kata sandi yang dipasang penyadap di laptopnya.">
    <rect width="900" height="640" fill="#f4ecdc"/><rect x="0" y="470" width="900" height="170" fill="#d6c3a5"/>
    <rect x="40" y="60" width="240" height="380" rx="28" fill="#1b2238" stroke="#2b2118" stroke-width="4"/><rect x="52" y="92" width="216" height="318" rx="8" fill="#fff"/>
    ${tulisan(160, 126, 'Pilih Wi-Fi', '#1f4e79', 22)}
    ${baris(150, 'Terminal_Resmi', 'berkunci', '#2f7d6d')}${baris(220, 'Terminal_Gratis', 'terbuka, tanpa sandi', '#c2410c')}${baris(290, 'Warung_Bu_Siti', 'berkunci', '#64748b')}
    <g class="a1" ${muncul}><rect x="380" y="120" width="140" height="60" rx="10" fill="#2f7d6d" stroke="#2b2118" stroke-width="3"/>${sinyal(450, 90, '#2f7d6d', .9)}
      ${tulisan(450, 157, 'router', '#fff', 20)}${tulisan(450, 214, 'milik terminal', '#2f7d6d', 20)}<rect x="350" y="232" width="200" height="34" rx="8" fill="#eef7ee"/>${tulisan(450, 256, 'tanya sandi ke petugas', '#2b2118', 16)}</g>
    <g class="a2" ${muncul}><rect x="640" y="330" width="190" height="120" rx="10" fill="#1b2238" stroke="#2b2118" stroke-width="4"/><rect x="652" y="342" width="166" height="86" rx="4" fill="#3b0d0d"/>${tulisan(735, 392, 'Terminal_Gratis', '#fca5a5', 17)}
      <rect x="620" y="450" width="230" height="16" rx="4" fill="#94a3b8"/>${sinyal(735, 290, '#c2410c', .9)}
      <rect x="600" y="466" width="270" height="18" rx="4" fill="#7c4a2d"/><rect x="620" y="484" width="14" height="120" fill="#7c4a2d"/><rect x="836" y="484" width="14" height="120" fill="#7c4a2d"/>${tulisan(735, 214, 'Wi-Fi palsu', '#c2410c', 26)}${tulisan(735, 244, 'nama mirip, dipasang penyadap', '#2b2118', 17)}</g></svg>`;
  return tampilBertahap(w, [['.a1', 1], ['.a2', 2]]);
}

/* ---------- Data yang disadap: 0 ponsel mengirim nama pengguna dan kata sandi; 1 data lewat laptop penyadap; 2 akun dibobol, pesan menipu ke teman ---------- */
function adeganSadap(w) {
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Ponsel mengirim nama pengguna dan kata sandi lewat Wi-Fi gratis. Data itu melewati laptop penyadap sebelum sampai ke internet. Penyadap lalu masuk ke akun dan mengirim pesan meminta pulsa kepada teman-teman korban.">
    <rect width="900" height="640" fill="#f4ecdc"/>
    ${ponsel(40, 150, tulisan(105, 230, 'Masuk akun', '#1f4e79', 16) + '<rect x="62" y="248" width="86" height="26" rx="4" fill="#e8f4fb" stroke="#1f4e79"/><rect x="62" y="284" width="86" height="26" rx="4" fill="#e8f4fb" stroke="#1f4e79"/>' + tulisan(105, 266, 'nama', '#1f4e79', 13) + tulisan(105, 302, '••••••', '#1f4e79', 14))}
    <rect x="720" y="220" width="140" height="100" rx="50" fill="#e8f4fb" stroke="#3c6fb4" stroke-width="4"/>${tulisan(790, 278, 'internet', '#1f4e79', 22)}
    <path d="M185 265H700" stroke="#2b2118" stroke-width="4" stroke-dasharray="14 10"/>${tulisan(440, 240, 'nama pengguna + kata sandi', '#2b2118', 20)}
    <g class="a1" ${muncul}><rect x="370" y="300" width="150" height="96" rx="10" fill="#1b2238" stroke="#2b2118" stroke-width="4"/><rect x="380" y="310" width="130" height="66" rx="4" fill="#3b0d0d"/>${tulisan(445, 350, 'tercatat!', '#fca5a5', 18)}
      <rect x="350" y="396" width="190" height="14" rx="4" fill="#94a3b8"/><path d="M445 270v28" stroke="#c2410c" stroke-width="5"/>${tulisan(445, 440, 'penyadap di tengah jalan', '#c2410c', 20)}</g>
    <g class="a2" ${muncul}><rect x="600" y="400" width="270" height="190" rx="16" fill="#fff4ec" stroke="#c2410c" stroke-width="3"/>${tulisan(735, 440, 'Akun dibobol', '#c2410c', 24)}
      <rect x="620" y="460" width="230" height="50" rx="10" fill="#fff" stroke="#2b2118" stroke-width="2"/>${tulisan(735, 491, '"Kirimi aku pulsa dulu ya"', '#2b2118', 15)}${tulisan(735, 545, 'dikirim ke semua teman', '#2b2118', 17)}${tulisan(735, 572, 'atas nama korban', '#2b2118', 17)}</g></svg>`;
  return tampilBertahap(w, [['.a1', 1], ['.a2', 2]]);
}
