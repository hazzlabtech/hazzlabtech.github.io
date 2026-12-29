/* @file: mindfulness-digital/adegan.js. Gambar yang hanya dipakai materi ini. */
"use strict";
const tampilBertahap = (w, aturan) => ({ tampil(k) { aturan.forEach(([c, n]) => { const e = w.querySelector(c); if (e) e.style.opacity = k >= n ? 1 : 0; }); } });
const muncul = 'style="opacity:0;transition:opacity .6s"';
const tulisan = (x, y, t, w = '#2b2118', f = 22, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="${f}" font-weight="800" fill="${w}">${t}</text>`;
const awan = (x, y, wl, h, warna, isi) => `<rect x="${x}" y="${y}" width="${wl}" height="${h}" rx="18" fill="#fff" stroke="${warna}" stroke-width="3"/>${isi}`;

/* ---------- Komentar di video hafalan: 0 komentar baik dan satu hinaan; 1 kesal terbawa ke kelas; 2 berhenti sejenak, tidak membalas ---------- */
function adeganKomentar(w) {
  const kom = (y, n, t, warna) => `<rect x="56" y="${y}" width="248" height="54" rx="8" fill="#f4f7fb" stroke="${warna}" stroke-width="2"/>${tulisan(68, y + 22, n, warna, 14, 'start')}${tulisan(68, y + 43, t, '#2b2118', 14, 'start')}`;
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Video setoran hafalan di HP mendapat komentar baik dan satu komentar menghina. Santri itu kesal sampai terbawa ke kelas. Lalu ia berhenti sejenak, menarik napas, tidak membalas, dan bercerita kepada ustadz.">
    <rect width="900" height="640" fill="#f4ecdc"/>
    <rect x="40" y="40" width="280" height="560" rx="30" fill="#1b2238" stroke="#2b2118" stroke-width="4"/><rect x="52" y="74" width="256" height="496" rx="8" fill="#fff"/>
    <rect x="52" y="74" width="256" height="150" fill="#2f7d6d"/>${tulisan(180, 140, '▶ Setoran hafalan', '#fff', 20)}${tulisan(180, 172, 'juz 30', '#fff', 18)}
    ${kom(240, 'akun_aisyah', 'MasyaAllah, lancar sekali!', '#2f7d6d')}${kom(304, 'rafi.07', 'Semangat terus, kawan.', '#2f7d6d')}${kom(368, 'anonim_123', 'Suaramu jelek, berhenti saja.', '#c2410c')}${kom(432, 'ustadzah.nur', 'Barakallah, tajwidnya rapi.', '#2f7d6d')}
    <circle cx="640" cy="330" r="50" fill="#7c5c3b"/><rect x="580" y="384" width="120" height="150" rx="30" fill="#2f7d6d"/>
    <g class="a1" ${muncul}>${awan(470, 90, 340, 120, '#c2410c', tulisan(640, 135, 'Kesal... terus kepikiran.', '#c2410c', 21) + tulisan(640, 172, 'Mau balas komentar itu!', '#2b2118', 19))}</g>
    <g class="a2" ${muncul}><rect x="440" y="560" width="420" height="64" rx="14" fill="#e7f5ec" stroke="#2f7d6d" stroke-width="3"/>${tulisan(650, 590, 'Berhenti sejenak, tarik napas,', '#2f7d6d', 19)}${tulisan(650, 614, 'tidak membalas, cerita ke ustadz', '#2f7d6d', 19)}</g></svg>`;
  return tampilBertahap(w, [['.a1', 1], ['.a2', 2]]);
}

/* ---------- Profil rekaan: 0 profil biasa; 1 bio membuka data pribadi; 2 unggahan berlokasi dan permintaan teman mencurigakan ---------- */
function adeganProfil(w) {
  const tanda = (x, y, wl) => `<rect x="${x}" y="${y}" width="${wl}" height="30" rx="6" fill="none" stroke="#c2410c" stroke-width="4"/>`;
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Profil media sosial rekaan bernama nadia.ceria. Bionya memuat nama sekolah dan kelas, alamat rumah, dan nomor HP. Unggahan terbarunya menandai lokasi bandara dan menulis rumah kosong seminggu. Ada permintaan pertemanan dari akun tanpa foto.">
    <rect width="900" height="640" fill="#f4ecdc"/>
    <rect x="40" y="40" width="500" height="560" rx="20" fill="#fff" stroke="#2b2118" stroke-width="4"/>
    <circle cx="120" cy="120" r="50" fill="#b7791f"/>${tulisan(190, 110, 'nadia.ceria', '#2b2118', 26, 'start')}${tulisan(190, 140, 'profil rekaan', '#64748b', 16, 'start')}
    ${tulisan(70, 210, 'Kelas 9A MTs Harapan Jaya', '#2b2118', 19, 'start')}${tulisan(70, 245, 'Rumah: Jl. Melati No. 7', '#2b2118', 19, 'start')}${tulisan(70, 280, 'WA 0812-xxxx-xxxx', '#2b2118', 19, 'start')}${tulisan(70, 315, 'Suka membaca dan menggambar', '#2b2118', 19, 'start')}
    <rect x="70" y="350" width="440" height="220" rx="12" fill="#e8f4fb"/>${tulisan(290, 410, 'foto keluarga di bandara', '#1f4e79', 20)}
    <g class="a1" ${muncul}>${tanda(62, 188, 300)}${tanda(62, 223, 270)}${tanda(62, 258, 230)}${tulisan(400, 250, '← data pribadi', '#c2410c', 20, 'start')}</g>
    <g class="a2" ${muncul}><rect x="90" y="440" width="400" height="110" rx="10" fill="#fff4ec" stroke="#c2410c" stroke-width="3"/>${tulisan(290, 478, '📍 Bandara, pukul 08.10', '#c2410c', 19)}${tulisan(290, 512, '"Liburan seminggu,', '#2b2118', 18)}${tulisan(290, 536, 'rumah kosong!"', '#2b2118', 18)}
      <rect x="580" y="150" width="290" height="190" rx="16" fill="#fff" stroke="#2b2118" stroke-width="3"/>${tulisan(725, 190, 'Permintaan teman', '#2b2118', 20)}<circle cx="630" cy="250" r="34" fill="#cbd5e1"/>${tulisan(680, 244, 'akun_baru99', '#2b2118', 17, 'start')}${tulisan(680, 270, 'tanpa foto,', '#64748b', 15, 'start')}${tulisan(680, 292, '0 teman bersama', '#64748b', 15, 'start')}
      <rect x="580" y="380" width="290" height="120" rx="16" fill="#fff4ec" stroke="#c2410c" stroke-width="3"/>${tulisan(725, 425, 'Berbahaya: orang lain', '#c2410c', 18)}${tulisan(725, 452, 'tahu rumahnya kosong', '#c2410c', 18)}${tulisan(725, 479, 'dan alamatnya', '#c2410c', 18)}</g></svg>`;
  return tampilBertahap(w, [['.a1', 1], ['.a2', 2]]);
}
