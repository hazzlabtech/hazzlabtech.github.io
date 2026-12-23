/* @file: spldv/adegan.js. Gambar yang hanya dipakai materi ini. */
"use strict";
const tampilBertahap = (w, aturan) => ({ tampil(k) { aturan.forEach(([c, n]) => { const e = w.querySelector(c); if (e) e.style.opacity = k >= n ? 1 : 0; }); } });
const muncul = 'style="opacity:0;transition:opacity .6s"';
const kotakTanya = (x, w, teks) => `<g class="q" ${muncul}><rect x="${x}" y="560" width="${w}" height="62" rx="12" fill="#fffdf6" stroke="#e8a317" stroke-width="3"/><text x="${x + w / 2}" y="600" text-anchor="middle" font-size="24" font-weight="800" fill="#b4400c">${teks}</text></g>`;
const buku = (x, y) => `<g transform="translate(${x} ${y})"><rect width="56" height="74" rx="4" fill="#2f7d6d"/><rect x="6" y="8" width="44" height="14" rx="2" fill="#fff" opacity=".85"/><path d="M8 0V74" stroke="#1d5247" stroke-width="4"/></g>`;
const pulpen = (x, y) => `<g transform="translate(${x} ${y}) rotate(-20)"><rect width="12" height="80" rx="5" fill="#1f4e8c"/><path d="M0 80L6 96L12 80Z" fill="#333"/><rect x="2" y="-6" width="8" height="12" rx="3" fill="#c0392b"/></g>`;
const label = (x, y, t) => `<g transform="translate(${x} ${y})"><rect width="130" height="44" rx="8" fill="#fff8d9" stroke="#c99a1a" stroke-width="3"/><text x="65" y="30" text-anchor="middle" font-size="22" font-weight="800" fill="#5c3b00">${t}</text></g>`;

/* ---------- Koperasi pondok: 0 rak, 1 harga, 2 uang Rp12.000, 3 pertanyaan ---------- */
function adeganKoperasi(w) {
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Rak koperasi pondok berisi buku tulis dan pulpen, dan uang dua belas ribu rupiah.">
    <rect width="900" height="640" fill="#f3ead8"/><rect x="80" y="70" width="740" height="330" rx="10" fill="#c9a979"/><rect x="100" y="90" width="700" height="140" fill="#e9d8b5"/><rect x="100" y="245" width="700" height="140" fill="#e9d8b5"/>
    <text x="450" y="55" text-anchor="middle" font-size="28" font-weight="800" fill="#5c3b00">Koperasi Santri</text>
    ${[130, 200, 270, 340].map(x => buku(x, 140)).join('')}${[520, 560, 600, 640, 680, 720].map(x => pulpen(x, 290)).join('')}
    <g class="hg" ${muncul}>${label(170, 240, 'Rp3.000')}${label(560, 395, 'Rp2.000')}</g>
    <g class="ua" ${muncul}><rect x="300" y="440" width="300" height="100" rx="10" fill="#8fbf7f" stroke="#4d7a40" stroke-width="4"/><circle cx="450" cy="490" r="30" fill="#b9dca9"/><text x="450" y="500" text-anchor="middle" font-size="30" font-weight="800" fill="#24451c">Rp12.000</text></g>
    ${kotakTanya(110, 680, 'Beli berapa buku dan pulpen agar uangnya pas habis?')}</svg>`;
  return tampilBertahap(w, [['.hg', 1], ['.ua', 2], ['.q', 3]]);
}
/* ---------- Dua nota tanpa label harga: 0 rak kosong label, 1 nota Ali, 2 nota Budi, 3 pertanyaan ---------- */
function adeganNota(w) {
  const nota = (x, nama, b, p, t) => `<g transform="translate(${x} 120)"><rect width="300" height="380" rx="8" fill="#fff" stroke="#bbb" stroke-width="3"/><text x="150" y="50" text-anchor="middle" font-size="26" font-weight="800" fill="#333">Nota ${nama}</text><path d="M30 70H270" stroke="#ccc" stroke-width="3" stroke-dasharray="8 6"/>
    ${Array.from({ length: b }, (_, i) => buku(30 + i * 66, 95)).join('')}<text x="270" y="140" text-anchor="end" font-size="26" font-weight="800" fill="#2f7d6d">${b} buku</text>
    ${Array.from({ length: p }, (_, i) => pulpen(40 + i * 40, 205)).join('')}<text x="270" y="255" text-anchor="end" font-size="26" font-weight="800" fill="#1f4e8c">${p} pulpen</text>
    <path d="M30 315H270" stroke="#333" stroke-width="3"/><text x="150" y="355" text-anchor="middle" font-size="32" font-weight="800" fill="#b4400c">${t}</text></g>`;
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Nota Ali: satu buku dan satu pulpen lima ribu rupiah. Nota Budi: dua buku dan satu pulpen delapan ribu rupiah.">
    <rect width="900" height="640" fill="#efe6d2"/><text x="450" y="70" text-anchor="middle" font-size="28" font-weight="800" fill="#5c3b00">Label harga di koperasi hilang</text>
    <g class="n1" ${muncul}>${nota(110, 'Ali', 1, 1, 'Rp5.000')}</g><g class="n2" ${muncul}>${nota(490, 'Budi', 2, 1, 'Rp8.000')}</g>
    ${kotakTanya(150, 600, 'Berapa harga satu buku dan satu pulpen?')}</svg>`;
  return tampilBertahap(w, [['.n1', 1], ['.n2', 2], ['.q', 3]]);
}
/* ---------- Kandang ternak pondok: 0 kandang, 1 kepala, 2 kaki, 3 pertanyaan ---------- */
function adeganKandang(w) {
  const ayam = (x, y) => `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="0" rx="26" ry="20" fill="#f4f1e8" stroke="#8a7f6a" stroke-width="2"/><circle cx="22" cy="-18" r="11" fill="#f4f1e8" stroke="#8a7f6a" stroke-width="2"/><path d="M20 -30l4-8 4 8z" fill="#c0392b"/><path d="M32 -18l9 3-9 3z" fill="#e8a317"/><path d="M-6 18v16M6 18v16" stroke="#e8a317" stroke-width="3"/></g>`;
  const kambing = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-40" y="-22" width="80" height="44" rx="20" fill="#d9c7a7" stroke="#7a6545" stroke-width="2"/><ellipse cx="46" cy="-28" rx="16" ry="12" fill="#d9c7a7" stroke="#7a6545" stroke-width="2"/><path d="M40 -40l-6-12M50 -40l6-12" stroke="#7a6545" stroke-width="3"/><path d="M-28 22v24M-12 22v24M12 22v24M28 22v24" stroke="#7a6545" stroke-width="4"/></g>`;
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Kandang ternak pondok berisi ayam dan kambing.">
    <rect width="900" height="640" fill="#d9ecd0"/><rect y="420" width="900" height="220" fill="#b7cf8f"/><path d="M60 420V170L450 90L840 170V420" fill="#e2c595" stroke="#7a5230" stroke-width="5"/>
    ${[110, 210, 310, 410, 510, 610, 710, 790].map(x => `<path d="M${x} 300V430" stroke="#7a5230" stroke-width="8"/>`).join('')}<path d="M80 330H820M80 390H820" stroke="#7a5230" stroke-width="8"/>
    ${ayam(170, 470) + ayam(260, 490) + ayam(350, 465) + kambing(520, 470) + kambing(700, 480)}
    <g class="kp" ${muncul}><rect x="250" y="180" width="400" height="56" rx="10" fill="#fff" stroke="#2f7d6d" stroke-width="3"/><text x="450" y="217" text-anchor="middle" font-size="28" font-weight="800" fill="#2f7d6d">20 kepala</text></g>
    <g class="kk" ${muncul}><rect x="250" y="246" width="400" height="56" rx="10" fill="#fff" stroke="#b4400c" stroke-width="3"/><text x="450" y="283" text-anchor="middle" font-size="28" font-weight="800" fill="#b4400c">56 kaki</text></g>
    ${kotakTanya(150, 600, 'Berapa ekor ayam dan berapa ekor kambing?')}</svg>`;
  return tampilBertahap(w, [['.kp', 1], ['.kk', 2], ['.q', 3]]);
}
