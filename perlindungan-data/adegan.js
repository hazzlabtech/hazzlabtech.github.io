/* @file: perlindungan-data/adegan.js. Gambar yang hanya dipakai materi ini. */
"use strict";
const tampilBertahap = (w, aturan) => ({ tampil(k) { aturan.forEach(([c, n]) => { const e = w.querySelector(c); if (e) e.style.opacity = k >= n ? 1 : 0; }); } });
const muncul = 'style="opacity:0;transition:opacity .6s"';
const tulisan = (x, y, t, w = '#2b2118', f = 22, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="${f}" font-weight="800" fill="${w}">${t}</text>`;
/* Gembok kecil: badan, lengkung, dan lubang kunci. buka = lengkung terangkat. */
const gembok = (x, y, warna, buka = false) => `<g transform="translate(${x} ${y})"><path d="M-16 0v-14a16 16 0 0 1 32 0${buka ? 'v-10' : 'v14'}" fill="none" stroke="${warna}" stroke-width="7" transform="${buka ? 'translate(0 -10)' : ''}"/><rect x="-24" y="0" width="48" height="38" rx="7" fill="${warna}"/><circle cx="0" cy="16" r="5" fill="#fff"/><rect x="-2" y="18" width="4" height="10" fill="#fff"/></g>`;
const pintu = (x, warna, judul) => `<rect x="${x}" y="150" width="210" height="330" rx="14" fill="#fff" stroke="#2b2118" stroke-width="4"/><rect x="${x}" y="150" width="210" height="56" rx="14" fill="${warna}"/>${tulisan(x + 105, 188, judul, '#fff', 24)}`;

/* ---------- Dua akun, dua lapis: 0 penyerang menebak kata sandi; 1 akun media sosial (satu lapis) terbuka; 2 email (dua lapis) tetap terkunci ---------- */
function adeganLapis(w) {
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Penyerang menebak kata sandi 17082008 dari tanggal lahir di profil. Akun media sosial yang hanya memakai kata sandi berhasil dibobol. Akun email yang memakai autentikasi dua faktor tetap terkunci karena kode OTP dikirim ke HP pemilik.">
    <rect width="900" height="640" fill="#f4ecdc"/><rect x="0" y="500" width="900" height="140" fill="#d6c3a5"/>
    <g><circle cx="110" cy="330" r="44" fill="#475569"/><rect x="58" y="378" width="104" height="120" rx="26" fill="#475569"/>
      <rect x="20" y="170" width="190" height="80" rx="12" fill="#fff4ec" stroke="#c2410c" stroke-width="3"/>${tulisan(115, 202, 'tebakan sandi:', '#c2410c', 17)}${tulisan(115, 234, '17082008', '#2b2118', 24)}
      ${tulisan(115, 540, 'penyerang', '#2b2118', 20)}${tulisan(115, 566, '(lihat tanggal lahir', '#2b2118', 16)}${tulisan(115, 588, 'di profil)', '#2b2118', 16)}</g>
    ${pintu(300, '#64748b', 'Media sosial')}${pintu(620, '#1f4e79', 'Email')}
    <g>${gembok(405, 290, '#64748b')}${tulisan(405, 360, 'kata sandi', '#2b2118', 18)}</g>
    <g>${gembok(725, 250, '#1f4e79')}${tulisan(725, 318, 'kata sandi', '#2b2118', 18)}${gembok(725, 360, '#2f7d6d')}${tulisan(725, 428, 'kode OTP', '#2b2118', 18)}${tulisan(725, 452, 'di HP pemilik', '#2b2118', 16)}</g>
    <g class="a1" ${muncul}><rect x="310" y="380" width="190" height="80" rx="10" fill="#fde2e2" stroke="#c2410c" stroke-width="3"/>${tulisan(405, 414, 'DIBOBOL', '#c2410c', 26)}${tulisan(405, 444, 'satu lapis saja', '#2b2118', 16)}</g>
    <g class="a2" ${muncul}><rect x="620" y="490" width="210" height="80" rx="10" fill="#e7f5ec" stroke="#2f7d6d" stroke-width="3"/>${tulisan(725, 524, 'TETAP AMAN', '#2f7d6d', 24)}${tulisan(725, 554, 'tanpa kode OTP', '#2b2118', 17)}</g></svg>`;
  return tampilBertahap(w, [['.a1', 1], ['.a2', 2]]);
}

/* ---------- Pesan Agus ke Dewi: 0 plaintext dienkripsi; 1 ciphertext lewat internet, penyadap bingung; 2 Dewi mendekripsi dengan kunci yang sama ---------- */
function adeganKirim(w) {
  const kotak = (x, y, wl, t, warna, f = 20) => `<rect x="${x}" y="${y}" width="${wl}" height="58" rx="10" fill="#fff" stroke="${warna}" stroke-width="3"/>${tulisan(x + wl / 2, y + 37, t, warna, f)}`;
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Agus menulis rapat jam tujuh, lalu mengenkripsinya dengan geser maju 3 menjadi udsdw mdp wxmxk. Penyadap di internet hanya melihat tulisan acak. Dewi mendekripsinya dengan geser mundur 3 sehingga pesan terbaca lagi.">
    <rect width="900" height="640" fill="#f4ecdc"/>
    ${tulisan(120, 60, 'Agus', '#1f4e79', 28)}${kotak(20, 80, 200, 'rapat jam tujuh', '#1f4e79', 19)}${tulisan(120, 170, 'plaintext', '#2b2118', 17)}
    <path d="M120 186v54" stroke="#2b2118" stroke-width="4"/>${gembok(120, 262, '#1f4e79')}${tulisan(120, 330, 'enkripsi: maju 3', '#1f4e79', 18)}
    <g class="a1" ${muncul}>${kotak(300, 230, 300, 'udsdw mdp wxmxk', '#c2410c', 22)}${tulisan(450, 318, 'ciphertext lewat internet', '#2b2118', 17)}
      <path d="M190 260H296M604 260H700" stroke="#2b2118" stroke-width="4" stroke-dasharray="12 8"/>
      <circle cx="450" cy="420" r="34" fill="#475569"/><rect x="408" y="452" width="84" height="80" rx="22" fill="#475569"/>
      <rect x="190" y="390" width="200" height="66" rx="12" fill="#fff4ec" stroke="#c2410c" stroke-width="2"/>${tulisan(290, 420, 'penyadap:', '#c2410c', 16)}${tulisan(290, 444, '"apa artinya ini?"', '#2b2118', 16)}</g>
    <g class="a2" ${muncul}>${tulisan(780, 60, 'Dewi', '#2f7d6d', 28)}${gembok(780, 262, '#2f7d6d', true)}${tulisan(780, 170, 'dekripsi: mundur 3', '#2f7d6d', 18)}
      <path d="M780 304v54" stroke="#2b2118" stroke-width="4"/>${kotak(680, 370, 200, 'rapat jam tujuh', '#2f7d6d', 19)}${tulisan(780, 456, 'terbaca lagi', '#2b2118', 17)}</g></svg>`;
  return tampilBertahap(w, [['.a1', 1], ['.a2', 2]]);
}
