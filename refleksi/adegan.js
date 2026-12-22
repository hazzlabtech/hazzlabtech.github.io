/* @file: refleksi/adegan.js. Gambar yang hanya dipakai materi ini. */
"use strict";
/* ---------- Kolam pondok: 0 menara di tepi kolam, 1 bayangan di air, 2 ukuran tinggi dan dalam, 3 pertanyaan ---------- */
function adeganKolam(w) {
  const menara = (bal = 1) => `<g transform="translate(0 ${bal > 0 ? 0 : 640}) scale(1 ${bal})">
      <rect x="590" y="110" width="70" height="210" fill="#f2efe6" stroke="#8a7f6a" stroke-width="3"/><rect x="580" y="150" width="90" height="16" fill="#1d6b54"/><rect x="580" y="230" width="90" height="16" fill="#1d6b54"/>
      <path d="M598 110 Q625 52 652 110 Z" fill="#1d6b54"/><path d="M625 58 V30" stroke="#d9a441" stroke-width="5"/><circle cx="625" cy="26" r="7" fill="#d9a441"/>
      <rect x="160" y="200" width="330" height="120" fill="#f2efe6" stroke="#8a7f6a" stroke-width="3"/><path d="M140 200 L325 130 L510 200 Z" fill="#1d6b54"/>${[0, 1, 2, 3].map(k => `<path d="M${195 + k * 75} 320 v-60 a22 22 0 0 1 44 0 v60" fill="#9cc3b5"/>`).join('')}</g>`;
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Masjid dan menara di tepi kolam pondok, bayangannya tampak di permukaan air.">
    <defs><linearGradient id="lgt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe3ee"/><stop offset="1" stop-color="#eef7f4"/></linearGradient><linearGradient id="lair" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5aa6b8"/><stop offset="1" stop-color="#2f6f85"/></linearGradient><clipPath id="kair"><rect x="0" y="320" width="900" height="320"/></clipPath></defs>
    <rect width="900" height="320" fill="url(#lgt)"/><rect y="300" width="900" height="20" fill="#8db07a"/>${menara(1)}<rect y="320" width="900" height="320" fill="url(#lair)"/>
    <g class="bay" style="opacity:0;transition:opacity .8s" clip-path="url(#kair)"><g opacity=".55">${menara(-1)}</g>${[0, 1, 2, 3, 4].map(k => `<path d="M${60 + k * 170} ${380 + k * 40} q30 -8 60 0 t60 0" stroke="#d7eef4" stroke-width="3" fill="none" opacity=".7"/>`).join('')}</g>
    <path d="M0 320 H900" stroke="#e8a317" stroke-width="5" stroke-dasharray="18 10"/><text x="880" y="310" text-anchor="end" font-size="22" font-weight="800" fill="#7a4f0f">permukaan air</text>
    <g class="uk" style="opacity:0;transition:opacity .6s"><path d="M720 26 V320 M705 26 H735 M720 320 V614 M705 614 H735" stroke="#b4400c" stroke-width="4"/><text x="735" y="180" font-size="26" font-weight="800" fill="#b4400c">6 m</text><text x="735" y="470" font-size="26" font-weight="800" fill="#fff">? m</text></g>
    <g class="q" style="opacity:0;transition:opacity .6s"><rect x="110" y="540" width="560" height="74" rx="12" fill="#fffdf6"/><text x="390" y="586" text-anchor="middle" font-size="24" font-weight="800" fill="#b4400c">Seberapa dalam ujung bayangan menara?</text></g></svg>`;
  return { tampil(k) { w.querySelector('.bay').style.opacity = k >= 1 ? 1 : 0; w.querySelector('.uk').style.opacity = k >= 2 ? 1 : 0; w.querySelector('.q').style.opacity = k >= 3 ? 1 : 0; } };
}
