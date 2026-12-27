/* @file: jenis-informasi/adegan.js. Gambar yang hanya dipakai materi ini. */
"use strict";
const tampilBertahap = (w, aturan) => ({ tampil(k) { aturan.forEach(([c, n]) => { const e = w.querySelector(c); if (e) e.style.opacity = k >= n ? 1 : 0; }); } });
const muncul = 'style="opacity:0;transition:opacity .6s"';
const tulisan = (x, y, t, w = '#2b2118', f = 22, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="${f}" font-weight="800" fill="${w}">${t}</text>`;
const ujung = id => `<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#2b2118"/></marker>`;

/* ---------- Dua amplop: 0 amplop publik terbuka; 1 amplop privat tersegel dan bergembok; 2 keterangan ---------- */
function adeganAmplop(w) {
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Amplop publik terbuka berisi jadwal pengajian dan alamat madrasah, boleh dibaca siapa saja. Amplop privat tersegel dan bergembok berisi alamat rumah, tanggal lahir, dan kata sandi, hanya untuk pemilik dan orang yang diizinkan.">
    <rect width="900" height="640" fill="#f4ecdc"/>
    <g><rect x="70" y="250" width="330" height="220" rx="10" fill="#fff" stroke="#2b2118" stroke-width="4"/><path d="M70 250l165-130 165 130" fill="#fdf6e3" stroke="#2b2118" stroke-width="4"/>
      <rect x="110" y="150" width="250" height="200" rx="6" fill="#e8f4fb" stroke="#2b2118" stroke-width="3"/>${tulisan(235, 195, 'Jadwal pengajian', '#1f4e79', 22)}${tulisan(235, 230, 'Alamat madrasah', '#1f4e79', 22)}${tulisan(235, 265, 'Prestasi lomba', '#1f4e79', 22)}
      ${tulisan(235, 520, 'PUBLIK', '#2f7d6d', 34)}${tulisan(235, 556, 'boleh dibaca siapa saja', '#2b2118', 20)}</g>
    <g class="a1" ${muncul}><rect x="500" y="250" width="330" height="220" rx="10" fill="#fff" stroke="#2b2118" stroke-width="4"/><path d="M500 250l165 120 165-120" fill="none" stroke="#2b2118" stroke-width="4"/>
      <circle cx="665" cy="370" r="34" fill="#c2410c" stroke="#2b2118" stroke-width="3"/><rect x="645" y="352" width="40" height="34" rx="6" fill="#f2c14e" stroke="#2b2118" stroke-width="3"/><path d="M652 352v-12a13 13 0 0 1 26 0v12" fill="none" stroke="#2b2118" stroke-width="5"/>
      ${tulisan(665, 520, 'PRIVAT', '#c2410c', 34)}${tulisan(665, 556, 'hanya pemilik dan yang diizinkan', '#2b2118', 20)}</g>
    <g class="a2" ${muncul}><rect x="500" y="110" width="330" height="110" rx="12" fill="#fff4ec" stroke="#c2410c" stroke-width="3"/>${tulisan(665, 150, 'Alamat rumah', '#c2410c', 22)}${tulisan(665, 180, 'Tanggal lahir', '#c2410c', 22)}${tulisan(665, 210, 'Kata sandi', '#c2410c', 22)}</g></svg>`;
  return tampilBertahap(w, [['.a1', 1], ['.a2', 2]]);
}

/* ---------- Kartu santri: 0 kartu berisi data; 1 foto kartu diunggah ke status; 2 penipu menelepon wali ---------- */
function adeganKartu(w) {
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Kartu santri memuat nama lengkap, tanggal lahir, dan alamat. Fotonya diunggah ke status dan dilihat banyak orang. Lalu orang asing menelepon wali santri, mengaku pihak pondok, dan meminta transfer uang.">
    <defs>${ujung('pk')}</defs>
    <rect width="900" height="640" fill="#f4ecdc"/>
    <g><rect x="40" y="90" width="330" height="210" rx="16" fill="#e8f4fb" stroke="#2b2118" stroke-width="4"/><rect x="40" y="90" width="330" height="46" rx="16" fill="#2f7d6d"/>${tulisan(205, 122, 'KARTU SANTRI', '#fff', 22)}
      <rect x="62" y="156" width="80" height="100" rx="8" fill="#cbd5e1" stroke="#2b2118" stroke-width="2"/><circle cx="102" cy="190" r="18" fill="#e8c39e"/><rect x="80" y="214" width="44" height="32" rx="10" fill="#3c6fb4"/>
      ${tulisan(158, 178, 'Nama: Fulan bin …', '#2b2118', 17, 'start')}${tulisan(158, 210, 'Lahir: 12-03-2012', '#c2410c', 17, 'start')}${tulisan(158, 242, 'Alamat: Jl. …', '#c2410c', 17, 'start')}${tulisan(158, 274, 'Kamar: 7', '#2b2118', 17, 'start')}</g>
    <g class="a1" ${muncul}><path d="M380 195H470" stroke="#2b2118" stroke-width="5" marker-end="url(#pk)"/>
      <rect x="490" y="60" width="180" height="320" rx="24" fill="#1b2238" stroke="#2b2118" stroke-width="4"/><rect x="505" y="90" width="150" height="250" rx="8" fill="#fff"/>
      <rect x="515" y="110" width="130" height="84" rx="6" fill="#e8f4fb" stroke="#2f7d6d" stroke-width="2"/>${tulisan(580, 158, 'kartu', '#2f7d6d', 18)}
      ${tulisan(580, 222, 'Selamat, Dik!', '#2b2118', 16)}${tulisan(580, 262, '👁 312 orang', '#c2410c', 18)}
      ${[0, 1, 2].map(i => `<circle cx="${730 + i * 50}" cy="${120 + i * 40}" r="20" fill="#cbd5e1" stroke="#2b2118" stroke-width="2"/>`).join('')}</g>
    <g class="a2" ${muncul}><rect x="40" y="410" width="820" height="190" rx="18" fill="#fff4ec" stroke="#c2410c" stroke-width="3"/>
      <path d="M90 470c0-20 16-30 30-30l14 30-16 12c6 14 18 26 32 32l12-16 30 14c0 14-10 30-30 30-40 0-72-32-72-72Z" fill="#c2410c"/>
      ${tulisan(240, 470, '"Ini dari pondok. Anak Bapak sakit,', '#2b2118', 22, 'start')}${tulisan(240, 504, 'segera transfer biaya berobat."', '#2b2118', 22, 'start')}
      ${tulisan(240, 560, 'Data di foto dipakai untuk meyakinkan wali.', '#c2410c', 20, 'start')}</g></svg>`;
  return tampilBertahap(w, [['.a1', 1], ['.a2', 2]]);
}
