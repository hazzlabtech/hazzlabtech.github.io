/* @file: nilai-fungsi/adegan.js. Gambar yang hanya dipakai materi ini. */
"use strict";
/* ---------- Tandon air asrama: 0 pompa mulai (5 liter), 1 dua menit (11 liter), 2 sepuluh menit (?) ---------- */
function adeganTandon(w) {
  w.innerHTML = `<svg viewBox="0 0 900 520" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Tandon air asrama yang diisi pompa."><rect width="900" height="520" fill="#dcebf2"/><rect y="430" width="900" height="90" fill="#b9a27c"/>
    <rect x="120" y="250" width="200" height="180" fill="#e9ddc6" stroke="#5c3a17" stroke-width="4"/><path d="M100 255L220 175L340 255z" fill="#a4552b" stroke="#5c3a17" stroke-width="4"/><rect x="190" y="340" width="60" height="90" fill="#7a5230"/><text x="220" y="300" text-anchor="middle" font-size="24" font-weight="800" fill="#5c3a17">Asrama</text>
    <path d="M330 400H420V330" fill="none" stroke="#5c6b78" stroke-width="12"/><rect x="395" y="380" width="70" height="46" rx="8" fill="#5c6b78"/><text x="430" y="410" text-anchor="middle" font-size="18" font-weight="800" fill="#fff">pompa</text>
    <path d="M430 380V150H520" fill="none" stroke="#5c6b78" stroke-width="12"/>
    <rect x="520" y="110" width="220" height="310" rx="18" fill="#f4f7f9" stroke="#2b3a46" stroke-width="5"/><clipPath id="tdn"><rect x="523" y="113" width="214" height="304" rx="16"/></clipPath>
    <rect class="air" x="520" y="420" width="220" height="310" fill="#5aa9d6" clip-path="url(#tdn)" style="transition:transform 1.2s"/>${[1, 2, 3, 4, 5].map(i => `<path d="M720 ${420 - i * 56}h20" stroke="#2b3a46" stroke-width="3"/>`).join('')}
    <g transform="translate(790 120)"><circle r="58" fill="#fff" stroke="#2b3a46" stroke-width="5"/><text class="mnt" y="12" text-anchor="middle" font-size="40" font-weight="800" fill="#2b3a46">0</text><text y="38" text-anchor="middle" font-size="16" font-weight="700" fill="#2b3a46">menit</text></g>
    <rect x="530" y="440" width="200" height="56" rx="12" fill="#fff" stroke="#2b3a46" stroke-width="3"/><text class="isi" x="630" y="478" text-anchor="middle" font-size="30" font-weight="800" fill="#2b3a46">5 liter</text></svg>`;
  const q = c => w.querySelector('.' + c), L = [[0, 5], [2, 11], [10, '?']];
  return { tampil(k) { const [m, v] = L[Math.min(k, 2)], h = v === '?' ? 230 : v * 8; q('air').style.transform = `translateY(${-h}px)`; q('mnt').textContent = m; q('isi').textContent = v + ' liter'; } };
}
