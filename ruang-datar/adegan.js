/* @file: ruang-datar/adegan.js. Gambar yang hanya dipakai materi ini. */
"use strict";
const tampilBertahap = (w, aturan) => ({ tampil(k) { aturan.forEach(([c, n]) => { const e = w.querySelector(c); if (e) e.style.opacity = k >= n ? 1 : 0; }); } });
const muncul = 'style="opacity:0;transition:opacity .6s"';
const kotakTanya = (x, w, teks) => `<g class="q" ${muncul}><rect x="${x}" y="560" width="${w}" height="62" rx="12" fill="#fffdf6" stroke="#e8a317" stroke-width="3"/><text x="${x + w / 2}" y="600" text-anchor="middle" font-size="24" font-weight="800" fill="#b4400c">${teks}</text></g>`;
const kotak3d = (x, y, w, h, d, warna, gelap) => `<g><path d="M${x} ${y}h${w}v${h}h-${w}z" fill="${warna}"/><path d="M${x} ${y}l${d} -${d * .6}h${w}l-${d} ${d * .6}z" fill="${warna}" opacity=".75"/><path d="M${x + w} ${y}l${d} -${d * .6}v${h}l-${d} ${d * .6}z" fill="${gelap}"/></g>`;
const papan = (x, y, t, w = 150) => `<g transform="translate(${x} ${y})"><rect width="${w}" height="36" rx="8" fill="#fff" stroke="#2f7d6d" stroke-width="3"/><text x="${w / 2}" y="25" text-anchor="middle" font-size="19" font-weight="800" fill="#2f7d6d">${t}</text></g>`;

/* ---------- Kemasan di koperasi: 0 rak, 1 nama bangun, 2 kardus dibuka, 3 pertanyaan ---------- */
function adeganKemasan(w) {
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Rak koperasi berisi kemasan berbentuk balok, kubus, prisma segitiga, dan limas.">
    <rect width="900" height="640" fill="#f3ead8"/><rect x="60" y="300" width="780" height="22" fill="#a77b4f"/><rect x="60" y="322" width="780" height="10" fill="#7a5530"/>
    ${kotak3d(100, 150, 120, 150, 40, '#e07b39', '#b85c22')}<text x="160" y="235" text-anchor="middle" font-size="18" font-weight="800" fill="#fff">SABUN</text>
    ${kotak3d(290, 210, 90, 90, 36, '#3c8dbc', '#2a6a8f')}<circle cx="320" cy="240" r="8" fill="#fff"/><circle cx="350" cy="270" r="8" fill="#fff"/>
    <g><path d="M450 300L530 180L610 300Z" fill="#c0392b"/><path d="M530 180L580 150L660 270L610 300Z" fill="#922b21"/></g><text x="530" y="275" text-anchor="middle" font-size="16" font-weight="800" fill="#fff">COKELAT</text>
    <g><path d="M690 300L760 170L800 300Z" fill="#d4ac0d"/><path d="M760 170L800 300L830 285Z" fill="#a98a0b"/></g>
    <g class="nm" ${muncul}>${papan(85, 340, 'balok')}${papan(260, 340, 'kubus', 130)}${papan(455, 340, 'prisma segitiga', 190)}${papan(690, 340, 'limas', 130)}</g>
    <g class="kd" ${muncul}><g transform="translate(250 400)" stroke="#7a5530" stroke-width="3" fill="#e9c79a"><rect x="60" y="0" width="80" height="40"/><rect x="0" y="40" width="60" height="80"/><rect x="60" y="40" width="80" height="80"/><rect x="140" y="40" width="60" height="80"/><rect x="200" y="40" width="80" height="80"/><rect x="60" y="120" width="80" height="40"/></g><text x="580" y="490" font-size="22" font-weight="800" fill="#5c3b00">kardus dibuka →</text><text x="580" y="520" font-size="22" font-weight="800" fill="#5c3b00">jaring-jaring</text></g>
    ${kotakTanya(150, 600, 'Bangun ruang apa saja ini? Apa bedanya?')}</svg>`;
  return tampilBertahap(w, [['.nm', 1], ['.kd', 2], ['.q', 3]]);
}
/* ---------- Kotak amal masjid disampul: 0 kotak, 1 ukuran, 2 kertas sampul, 3 pertanyaan ---------- */
function adeganKotakAmal(w) {
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Kotak amal masjid berbentuk balok yang akan disampul kertas.">
    <rect width="900" height="640" fill="#e8f1ec"/><rect y="470" width="900" height="170" fill="#cfe0d4"/>
    ${kotak3d(300, 200, 240, 270, 90, '#2f7d6d', '#1f5a4e')}<rect x="370" y="225" width="100" height="14" rx="4" fill="#123"/>
    <text x="420" y="330" text-anchor="middle" font-size="30" font-weight="800" fill="#fff">KOTAK</text><text x="420" y="370" text-anchor="middle" font-size="30" font-weight="800" fill="#fff">AMAL</text>
    <g class="uk" ${muncul}><path d="M300 500H540M300 490v20M540 490v20" stroke="#b4400c" stroke-width="4"/><text x="420" y="532" text-anchor="middle" font-size="24" font-weight="800" fill="#b4400c">30 cm</text>
      <path d="M570 470V200" stroke="#b4400c" stroke-width="4"/><text x="660" y="345" font-size="24" font-weight="800" fill="#b4400c">40 cm</text><text x="600" y="160" font-size="24" font-weight="800" fill="#b4400c">20 cm</text></g>
    <g class="kt" ${muncul}><rect x="40" y="120" width="190" height="260" fill="#f7e3a1" stroke="#c99a1a" stroke-width="3"/><path d="M40 160h190M40 200h190M40 240h190M40 280h190M40 320h190" stroke="#e8c867" stroke-width="2"/><text x="135" y="410" text-anchor="middle" font-size="22" font-weight="800" fill="#5c3b00">kertas sampul</text></g>
    ${kotakTanya(150, 600, 'Berapa cm² kertas untuk menutup semua sisinya?')}</svg>`;
  return tampilBertahap(w, [['.uk', 1], ['.kt', 2], ['.q', 3]]);
}
/* ---------- Kolam ikan pondok: 0 kolam, 1 ukuran, 2 air, 3 pertanyaan ---------- */
function adeganKolam(w) {
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Kolam ikan pondok berbentuk balok.">
    <rect width="900" height="640" fill="#dff0e0"/><rect y="200" width="900" height="440" fill="#b9d99b"/>
    <path d="M180 260L320 180H760L620 260Z" fill="#8e8e8e"/><path d="M180 260H620V470H180Z" fill="#a9a9a9"/><path d="M620 260L760 180V390L620 470Z" fill="#7d7d7d"/>
    <path d="M200 272L330 198H745L615 272Z" fill="#5c5c5c"/>
    <g class="ai" ${muncul}><path d="M200 300L330 226H745L615 300Z" fill="#4aa3d8" opacity=".85"/><ellipse cx="420" cy="262" rx="26" ry="9" fill="#e67e22"/><ellipse cx="560" cy="240" rx="22" ry="8" fill="#f39c12"/></g>
    <g class="uk" ${muncul}><path d="M180 500H620" stroke="#b4400c" stroke-width="4"/><text x="400" y="535" text-anchor="middle" font-size="24" font-weight="800" fill="#b4400c">3 m</text>
      <path d="M640 470L780 390" stroke="#b4400c" stroke-width="4"/><text x="740" y="460" font-size="24" font-weight="800" fill="#b4400c">2 m</text>
      <path d="M150 260V470" stroke="#b4400c" stroke-width="4"/><text x="140" y="370" text-anchor="end" font-size="24" font-weight="800" fill="#b4400c">1 m</text></g>
    ${kotakTanya(150, 600, 'Berapa liter air untuk mengisi kolam sampai penuh?')}</svg>`;
  return tampilBertahap(w, [['.uk', 1], ['.ai', 2], ['.q', 3]]);
}
/* ---------- Dua kotak kurma: 0 kotak, 1 ukuran sama, 2 harga, 3 pertanyaan ---------- */
function adeganKurma(w) {
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Kotak kurma berbentuk balok dan berbentuk limas dengan alas dan tinggi sama.">
    <rect width="900" height="640" fill="#f6eedf"/><rect y="440" width="900" height="200" fill="#e2cfa9"/>
    ${kotak3d(150, 220, 200, 220, 70, '#8e5a2b', '#6b4220')}<text x="250" y="340" text-anchor="middle" font-size="24" font-weight="800" fill="#fff">KURMA</text>
    <g><path d="M520 440H720L780 400L650 220Z" fill="#c08a4d"/><path d="M520 440L650 220L720 440Z" fill="#a8743a"/><path d="M720 440L650 220L780 400Z" fill="#8b5e2c"/></g><text x="630" y="400" text-anchor="middle" font-size="20" font-weight="800" fill="#fff">KURMA</text>
    <g class="uk" ${muncul}><text x="450" y="150" text-anchor="middle" font-size="24" font-weight="800" fill="#2f7d6d">alas sama, tinggi sama</text><path d="M120 220V440M490 220V440" stroke="#2f7d6d" stroke-width="3" stroke-dasharray="8 6"/></g>
    <g class="hg" ${muncul}><rect x="160" y="470" width="180" height="44" rx="10" fill="#fff" stroke="#b4400c" stroke-width="3"/><text x="250" y="500" text-anchor="middle" font-size="22" font-weight="800" fill="#b4400c">Rp90.000</text>
      <rect x="560" y="470" width="180" height="44" rx="10" fill="#fff" stroke="#b4400c" stroke-width="3"/><text x="650" y="500" text-anchor="middle" font-size="22" font-weight="800" fill="#b4400c">Rp45.000</text></g>
    ${kotakTanya(110, 680, 'Kotak limas separuh harga. Apakah isinya juga separuh?')}</svg>`;
  return tampilBertahap(w, [['.uk', 1], ['.hg', 2], ['.q', 3]]);
}
