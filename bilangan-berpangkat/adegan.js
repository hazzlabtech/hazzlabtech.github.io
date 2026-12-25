/* @file: bilangan-berpangkat/adegan.js. Gambar yang hanya dipakai materi ini. */
"use strict";
const tampilBertahap = (w, aturan) => ({ tampil(k) { aturan.forEach(([c, n]) => { const e = w.querySelector(c); if (e) e.style.opacity = k >= n ? 1 : 0; }); } });
const muncul = 'style="opacity:0;transition:opacity .6s"';
const papan = (x, y, t, w = 260) => `<g transform="translate(${x} ${y})"><rect width="${w}" height="44" rx="10" fill="#fff" stroke="#2f7d6d" stroke-width="3"/><text x="${w / 2}" y="30" text-anchor="middle" font-size="22" font-weight="800" fill="#2f7d6d">${t}</text></g>`;
const orang = (x, y, s = 1, warna = '#2f7d6d') => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-34" r="11" fill="#f1c9a5"/><path d="M-11 -42a11 7 0 0 1 22 0z" fill="#fff"/><path d="M-14 -22h28l4 38h-36z" fill="${warna}"/></g>`;

/* ---------- Kabar berantai: 0 ustaz, 1 dua ketua kamar, 2 empat lalu delapan santri ---------- */
function adeganBerantai(w) {
  const lv = [[450], [300, 600], [225, 375, 525, 675], [190, 260, 340, 410, 490, 560, 640, 710]], y = [150, 290, 420, 540];
  const garis = (a, b) => lv[b].map((x, i) => `<path d="M${lv[a][Math.floor(i / 2)]} ${y[a] + 20}L${x} ${y[b] - 50}" stroke="#c99a1a" stroke-width="3"/>`).join('');
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Kabar libur disampaikan berantai: ustaz memberi tahu 2 santri, masing-masing memberi tahu 2 santri lagi.">
    <rect width="900" height="640" fill="#eef4f1"/>${orang(450, y[0], 1.6, '#7a4a1c')}${papan(560, 80, 'Kabar: libur maulid', 280)}
    <g class="l1" ${muncul}>${garis(0, 1)}${lv[1].map(x => orang(x, y[1], 1.3)).join('')}</g>
    <g class="l2" ${muncul}>${garis(1, 2)}${lv[2].map(x => orang(x, y[2], 1.1)).join('')}${garis(2, 3)}${lv[3].map(x => orang(x, y[3], .95, '#b4400c')).join('')}<text x="40" y="96" font-size="26" font-weight="800" fill="#b4400c">putaran 3: 8 santri</text></g></svg>`;
  return tampilBertahap(w, [['.l1', 1], ['.l2', 2]]);
}
/* ---------- Tali dipotong setengah berulang: 0 tali 1 m, 1 dua potong, 2 terus mengecil ---------- */
function adeganTali(w) {
  const tali = (x, y, p, warna, t) => `<path d="M${x} ${y}h${p}" stroke="${warna}" stroke-width="14" stroke-linecap="round"/><text x="${x + p + 24}" y="${y + 8}" font-size="24" font-weight="800" fill="#2b2118">${t}</text>`;
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Tali sepanjang 1 meter dipotong menjadi setengahnya berulang kali.">
    <rect width="900" height="640" fill="#f4eee2"/>${tali(80, 140, 560, '#7a5530', '1 m')}
    <g class="p1" ${muncul}>${tali(80, 250, 280, '#c99a1a', '1/2 m = 2⁻¹ m')}</g>
    <g class="p2" ${muncul}>${tali(80, 350, 140, '#e07b39', '1/4 m = 2⁻² m')}${tali(80, 440, 70, '#c2410c', '1/8 m = 2⁻³ m')}<text x="80" y="560" font-size="26" font-weight="800" fill="#2f7d6d">Bagaimana menulisnya sebagai pangkat dari 2?</text></g></svg>`;
  return tampilBertahap(w, [['.p1', 1], ['.p2', 2]]);
}
/* ---------- Sajadah persegi: 0 sajadah, 1 luas 2 m², 2 sisi = ? ---------- */
function adeganSajadah(w) {
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Sajadah besar berbentuk persegi dengan luas 2 meter persegi.">
    <rect width="900" height="640" fill="#efe9dc"/><rect x="230" y="120" width="380" height="380" fill="#2f7d6d" stroke="#e8a317" stroke-width="10"/><rect x="270" y="160" width="300" height="300" fill="none" stroke="#e8a317" stroke-width="4" stroke-dasharray="10 8"/>
    <path d="M420 200l40 60h-80z" fill="#e8a317"/><rect x="380" y="260" width="80" height="120" fill="#e8a317" fill-opacity=".6"/>
    <g class="ls" ${muncul}>${papan(640, 220, 'luas = 2 m²', 220)}</g>
    <g class="sd" ${muncul}><path d="M230 535h380" stroke="#c2410c" stroke-width="5"/><text x="420" y="580" text-anchor="middle" font-size="28" font-weight="800" fill="#c2410c">sisi = ? m</text></g></svg>`;
  return tampilBertahap(w, [['.ls', 1], ['.sd', 2]]);
}
/* ---------- Langit malam: 0 Bumi dan Matahari, 1 jarak, 2 bentuk baku ---------- */
function adeganLangit(w) {
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Matahari dan Bumi dengan jarak sekitar 150.000.000 kilometer.">
    <rect width="900" height="640" fill="#14213d"/>${Array.from({ length: 40 }, (_, i) => `<circle cx="${(i * 197) % 900}" cy="${(i * 113) % 640}" r="${1 + i % 3}" fill="#fff" fill-opacity=".7"/>`).join('')}
    <circle cx="150" cy="320" r="110" fill="#f4b41a"/><circle cx="760" cy="320" r="26" fill="#3c8dbc"/><path d="M745 310q15-10 25 5" stroke="#4c9a2a" stroke-width="8" fill="none"/>
    <g class="jr" ${muncul}><path d="M270 420H735" stroke="#fff" stroke-width="3" stroke-dasharray="10 8"/><text x="500" y="465" text-anchor="middle" font-size="28" font-weight="800" fill="#fff">sekitar 150.000.000 km</text></g>
    <g class="bk" ${muncul}><rect x="300" y="500" width="400" height="60" rx="12" fill="#fffdf6"/><text x="500" y="540" text-anchor="middle" font-size="28" font-weight="800" fill="#7a4a1c">= 1,5 × 10⁸ km</text></g></svg>`;
  return tampilBertahap(w, [['.jr', 1], ['.bk', 2]]);
}
