/* @file: penyajian-data/adegan.js. Gambar yang hanya dipakai materi ini. */
"use strict";
const tampilBertahap = (w, aturan) => ({ tampil(k) { aturan.forEach(([c, n]) => { const e = w.querySelector(c); if (e) e.style.opacity = k >= n ? 1 : 0; }); } });
const muncul = 'style="opacity:0;transition:opacity .6s"';
const tulisan = (x, y, t, w = '#2b2118', f = 22, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="${f}" font-weight="800" fill="${w}">${t}</text>`;
const panahT = (x1, y, x2, id) => `<path d="M${x1} ${y}H${x2}" stroke="#2b2118" stroke-width="5" marker-end="url(#${id})"/>`;
const panahB = (x, y1, y2, id) => `<path d="M${x} ${y1}V${y2}" stroke="#2b2118" stroke-width="5" marker-end="url(#${id})"/>`;
const ujung = id => `<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#2b2118"/></marker>`;
/* Ikon berkas: lembar dengan sudut terlipat dan label ekstensi. */
const berkas = (x, y, eks, warna) => `<g><path d="M${x} ${y}h44l16 16v60h-60Z" fill="#fff" stroke="#2b2118" stroke-width="3"/><path d="M${x + 44} ${y}v16h16" fill="none" stroke="#2b2118" stroke-width="3"/><rect x="${x - 6}" y="${y + 42}" width="72" height="26" rx="5" fill="${warna}"/>${tulisan(x + 30, y + 61, eks, '#fff', 17)}</g>`;

/* ---------- Folder panitia Gelar Karya: 0 berkas bercampur; 1 dikelompokkan per jenis data; 2 aplikasi pengolahnya ---------- */
function adeganBerkas(w) {
  const kel = [['TEKS', '#3c6fb4', ['.docx', '.xlsx', '.pdf'], 'Word, Excel'], ['GAMBAR', '#c2410c', ['.jpg', '.png', '.svg'], 'Penampil gambar'], ['AUDIO', '#7c3aed', ['.mp3', '.wav'], 'Pemutar musik'], ['VIDEO', '#2f7d6d', ['.mp4', '.mkv'], 'Pengedit video']];
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Folder panitia Gelar Karya berisi berkas teks, gambar, audio, dan video. Berkas dikelompokkan menurut jenisnya, lalu setiap jenis diolah dengan aplikasi yang sesuai.">
    <defs>${ujung('pb')}</defs>
    <rect width="900" height="640" fill="#f4ecdc"/>
    <path d="M250 40h150l24 26h226v150H250Z" fill="#f2c14e" stroke="#2b2118" stroke-width="4"/>${tulisan(450, 150, 'Gelar Karya', '#2b2118', 34)}
    <g class="a0">${berkas(70, 70, '.docx', '#3c6fb4')}${berkas(150, 130, '.jpg', '#c2410c')}${berkas(700, 60, '.mp3', '#7c3aed')}${berkas(780, 130, '.mp4', '#2f7d6d')}</g>
    <g class="a1" ${muncul}>${kel.map(([n, c, e], i) => { const x = 30 + i * 215; return `<rect x="${x}" y="245" width="200" height="220" rx="16" fill="#fff" stroke="${c}" stroke-width="4"/>${tulisan(x + 100, 282, n, c, 26)}${e.map((t, j) => berkas(x + [24, 116, 70][j], [298, 298, 380][j], t, c)).join('')}`; }).join('')}</g>
    <g class="a2" ${muncul}>${kel.map(([n, c, e, a], i) => { const x = 30 + i * 215; return `${panahB(x + 100, 470, 512, 'pb')}<rect x="${x}" y="520" width="200" height="70" rx="14" fill="${c}"/>${tulisan(x + 100, 563, a, '#fff', 20)}`; }).join('')}</g></svg>`;
  return tampilBertahap(w, [['.a1', 1], ['.a2', 2]]);
}

/* ---------- Gunting dan pisau: 0 bungkus keripik, gunting, pisau; 1 gunting lebih pas; 2 data dan aplikasinya ---------- */
function adeganGunting(w) {
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Bungkus keripik lebih mudah dibuka dengan gunting daripada pisau. Begitu pula data: tabel hitungan dengan lembar kerja, surat dengan pengolah kata, tampil di depan kelas dengan presentasi.">
    <defs>${ujung('pg')}</defs>
    <rect width="900" height="640" fill="#f4ecdc"/><rect x="0" y="300" width="900" height="14" fill="#c9a77c"/>
    <path d="M90 90h170l-10 210H100Z" fill="#e8b23a" stroke="#2b2118" stroke-width="4"/><path d="M90 90l12-14 14 14 14-14 14 14 14-14 14 14 14-14 14 14 14-14 14 14 14-14 14 14" fill="none" stroke="#2b2118" stroke-width="3"/>${tulisan(175, 200, 'KERIPIK', '#2b2118', 26)}
    <g transform="translate(370 85)"><circle cx="30" cy="140" r="26" fill="none" stroke="#c2410c" stroke-width="9"/><circle cx="90" cy="140" r="26" fill="none" stroke="#c2410c" stroke-width="9"/><path d="M45 118L110 10M75 118L10 10" stroke="#6b7280" stroke-width="10" stroke-linecap="round"/></g>
    ${tulisan(430, 294, 'gunting', '#2b2118', 22)}
    <g transform="translate(610 130)"><rect x="0" y="100" width="70" height="26" rx="8" fill="#7c4a2d" stroke="#2b2118" stroke-width="3"/><path d="M70 100h150l-30 26H70Z" fill="#cbd5e1" stroke="#2b2118" stroke-width="3"/></g>
    ${tulisan(720, 290, 'pisau', '#2b2118', 22)}
    <g class="a1" ${muncul}><circle cx="430" cy="160" r="104" fill="none" stroke="#2f7d6d" stroke-width="6"/>${tulisan(430, 44, 'Lebih pas dan aman', '#2f7d6d', 24)}</g>
    <g class="a2" ${muncul}><rect x="40" y="340" width="820" height="260" rx="18" fill="#fff" stroke="#2f7d6d" stroke-width="3"/>${tulisan(450, 380, 'Pilih aplikasi sesuai jenis data dan tujuannya', '#2f7d6d', 24)}
      ${[['Tabel hitungan', 'Lembar kerja', 0], ['Surat undangan', 'Pengolah kata', 1], ['Tampil di depan', 'Presentasi', 2]].map(([a, b, i]) => { const y = 420 + i * 58; return `<rect x="90" y="${y}" width="270" height="44" rx="10" fill="#f4ecdc" stroke="#2b2118" stroke-width="2.5"/>${tulisan(225, y + 30, a, '#2b2118', 21)}${panahT(380, y + 22, 500, 'pg')}<rect x="520" y="${y}" width="270" height="44" rx="10" fill="#2f7d6d"/>${tulisan(655, y + 30, b, '#fff', 21)}`; }).join('')}</g></svg>`;
  return tampilBertahap(w, [['.a1', 1], ['.a2', 2]]);
}

/* ---------- Bank sampah asrama: 0 timbangan, koran, botol, harga; 1 catatan menjadi tabel lembar kerja; 2 grafik di slide presentasi ---------- */
function adeganSampah(w) {
  const sel = (x, y, t, l = 110, h = 34, f = '#fff', c = '#2b2118') => `<rect x="${x}" y="${y}" width="${l}" height="${h}" fill="${f}" stroke="#94a3b8" stroke-width="1.5"/>${tulisan(x + l / 2, y + 24, t, c, 17)}`;
  const baris = [['Anto', 'Koran', '5', '15.000'], ['Budi', 'Botol', '3', '6.000'], ['Cintia', 'Koran', '4', '12.000']];
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Bank sampah asrama: koran dan botol bekas ditimbang, dicatat dalam tabel lembar kerja, lalu saldo setiap murid disajikan sebagai grafik di slide presentasi.">
    <defs>${ujung('ps')}</defs>
    <rect width="900" height="640" fill="#f4ecdc"/><rect x="0" y="250" width="900" height="14" fill="#c9a77c"/>
    <rect x="80" y="200" width="160" height="50" rx="8" fill="#94a3b8" stroke="#2b2118" stroke-width="3"/><rect x="95" y="170" width="130" height="30" rx="6" fill="#cbd5e1" stroke="#2b2118" stroke-width="3"/>
    <rect x="105" y="120" width="110" height="50" fill="#f8fafc" stroke="#2b2118" stroke-width="3"/><path d="M112 135h96M112 148h96M112 160h70" stroke="#64748b" stroke-width="3"/>
    <rect x="200" y="215" width="20" height="20" rx="4" fill="#1b2238"/>${tulisan(160, 290, 'koran 5 kg', '#2b2118', 20)}
    <g transform="translate(300 120)"><path d="M20 0h20v18l12 16v96H8V34l12-16Z" fill="#7fc8f8" stroke="#2b2118" stroke-width="3"/><path d="M70 10h20v18l12 16v86H58V44l12-16Z" fill="#9be5c7" stroke="#2b2118" stroke-width="3"/></g>
    ${tulisan(355, 290, 'botol', '#2b2118', 20)}
    <rect x="520" y="70" width="320" height="120" rx="14" fill="#fff" stroke="#2b2118" stroke-width="3"/>${tulisan(680, 112, 'Koran bekas Rp3.000/kg', '#2b2118', 22)}${tulisan(680, 154, 'Botol plastik Rp2.000/kg', '#2b2118', 22)}
    <g class="a1" ${muncul}><rect x="40" y="318" width="470" height="192" rx="12" fill="#eef7ee" stroke="#1d6f42" stroke-width="3"/>
      ${['Nama', 'Jenis', 'Berat', 'Saldo'].map((t, i) => sel(55 + i * 110, 330, t, 110, 34, '#1d6f42', '#fff')).join('')}
      ${baris.map((r, j) => r.map((t, i) => sel(55 + i * 110, 364 + j * 34, t)).join('')).join('')}
      ${tulisan(275, 494, 'Saldo = berat × harga', '#1d6f42', 20)}</g>
    <g class="a2" ${muncul}>${panahT(520, 410, 580, 'ps')}<rect x="590" y="320" width="270" height="180" rx="12" fill="#fff4ec" stroke="#c2410c" stroke-width="3"/>
      <path d="M620 470H840M620 470V350" stroke="#2b2118" stroke-width="3"/>${[25, 15, 21, 50, 25].map((v, i) => `<rect x="${635 + i * 40}" y="${470 - v * 2.2}" width="26" height="${v * 2.2}" fill="#c2410c"/>`).join('')}
      ${tulisan(725, 342, 'Saldo tiap santri', '#c2410c', 18)}${tulisan(450, 560, 'Tabel di lembar kerja, grafik di slide presentasi', '#2b2118', 24)}</g></svg>`;
  return tampilBertahap(w, [['.a1', 1], ['.a2', 2]]);
}
