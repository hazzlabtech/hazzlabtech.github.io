/* @file: persamaan-garis/adegan.js. Gambar yang hanya dipakai materi ini. */
"use strict";
/* ---------- Buku tabungan koperasi pondok: 0 buku terbuka, 1 baris atas sobek, minggu ke-3 terbaca, 2 pertanyaan saldo awal ---------- */
function adeganTabungan(w) {
  const baris = [['0', '?', 'sobek'], ['1', '?', 'sobek'], ['2', '?', 'sobek'], ['3', 'Rp80.000', ''], ['4', 'Rp90.000', ''], ['5', 'Rp100.000', '']];
  w.innerHTML = `<svg viewBox="0 0 900 520" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Buku tabungan koperasi pondok yang sebagian sobek."><rect width="900" height="520" fill="#efe4cf"/><rect y="420" width="900" height="100" fill="#b98d5e"/>
    <rect x="150" y="40" width="600" height="420" rx="14" fill="#fffdf6" stroke="#5c3a17" stroke-width="5"/><path d="M450 40V460" stroke="#d8c8a8" stroke-width="3"/>
    <text x="300" y="92" text-anchor="middle" font-size="26" font-weight="800" fill="#1d6b54">TABUNGAN SANTRI</text><text x="300" y="124" text-anchor="middle" font-size="19" fill="#5c3a17">Koperasi Pondok · Ahmad</text>
    <text x="490" y="92" font-size="20" font-weight="800" fill="#5c3a17">Minggu</text><text x="610" y="92" font-size="20" font-weight="800" fill="#5c3a17">Saldo</text>
    ${baris.map(([m, v], i) => `<g class="b${i}"><text x="525" y="${140 + i * 50}" text-anchor="middle" font-size="24" fill="#2b3a46">${m}</text><text x="610" y="${140 + i * 50}" font-size="24" font-weight="700" fill="#2b3a46">${v}</text><path d="M470 ${152 + i * 50}H730" stroke="#e3d7bd" stroke-width="2"/></g>`).join('')}
    <g class="s" style="opacity:0;transition:opacity .6s"><path d="M455 100L740 100L740 252L700 240L660 262L620 238L580 258L540 236L500 256L455 240Z" fill="#efe4cf" stroke="#a88f63" stroke-width="3"/><rect x="462" y="262" width="276" height="44" rx="8" fill="none" stroke="#b4400c" stroke-width="4"/></g>
    <text x="300" y="220" text-anchor="middle" font-size="22" fill="#2b3a46">Setoran tetap</text><text x="300" y="262" text-anchor="middle" font-size="34" font-weight="800" fill="#1d6b54">Rp10.000</text><text x="300" y="296" text-anchor="middle" font-size="22" fill="#2b3a46">setiap minggu</text>
    <g class="t" style="opacity:0;transition:opacity .6s"><text x="300" y="380" text-anchor="middle" font-size="24" font-weight="800" fill="#b4400c">Saldo minggu ke-0?</text><text x="595" y="168" font-size="70" font-weight="800" fill="#b4400c">?</text></g></svg>`;
  const q = c => w.querySelector('.' + c);
  return { tampil(k) { q('s').style.opacity = k >= 1 ? 1 : 0; q('t').style.opacity = k >= 2 ? 1 : 0; } };
}
