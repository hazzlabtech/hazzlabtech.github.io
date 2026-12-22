/* @file: sebangun/adegan.js. Gambar yang hanya dipakai materi ini. */
"use strict";
/* Gambar dasar foto (kotak 100 × 150): langit, kubah, menara, halaman. */
const FOTO = `<rect width="100" height="150" fill="#bfe3ee"/><rect y="112" width="100" height="38" fill="#8db07a"/><circle cx="80" cy="22" r="9" fill="#ffd34d"/>
  <rect x="22" y="70" width="46" height="42" fill="#f2efe6"/><path d="M22 70 Q45 32 68 70Z" fill="#1d6b54"/><path d="M45 42V30" stroke="#d9a441" stroke-width="2"/>
  <rect x="74" y="44" width="10" height="68" fill="#f2efe6"/><path d="M72 44 L79 30 L86 44Z" fill="#1d6b54"/><rect x="38" y="90" width="14" height="22" rx="7" fill="#9cc3b5"/>`;
/* ---------- Foto dicetak ulang: 0 foto asli, 1 dua hasil cetak besar, 2 ukuran, 3 pertanyaan ---------- */
function adeganFoto(w) {
  const foto = (x, y, lb, tg, kls) => `<g class="${kls || ''}"${kls ? ' style="opacity:0;transition:opacity .7s"' : ''}><g transform="translate(${x} ${y}) scale(${lb / 100} ${tg / 150})">${FOTO}</g><rect x="${x}" y="${y}" width="${lb}" height="${tg}" fill="none" stroke="#5c3a19" stroke-width="5"/></g>`;
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Foto kegiatan pondok dan dua hasil cetak besarnya; satu tampak gepeng.">
    <rect width="900" height="640" fill="#f3ead8"/>${foto(40, 230, 100, 150)}${foto(200, 100, 200, 300, 'b1')}${foto(470, 100, 200 * 1.6, 300 * 0.8 + 60, 'b2')}
    <g class="uk" style="opacity:0;transition:opacity .6s"><text x="90" y="410" text-anchor="middle" font-size="22" font-weight="800" fill="#7a4f0f">10 × 15</text>
      <text x="300" y="440" text-anchor="middle" font-size="24" font-weight="800" fill="#1d6b54">20 × 30</text><text x="630" y="440" text-anchor="middle" font-size="24" font-weight="800" fill="#b4400c">32 × 30</text></g>
    <g class="q" style="opacity:0;transition:opacity .6s"><rect x="150" y="540" width="600" height="62" rx="12" fill="#fffdf6" stroke="#e8a317" stroke-width="3"/><text x="450" y="580" text-anchor="middle" font-size="24" font-weight="800" fill="#b4400c">Mengapa cetakan kanan tampak gepeng?</text></g></svg>`;
  return { tampil(k) { const o = (c, v) => { w.querySelector(c).style.opacity = v ? 1 : 0; }; o('.b1', k >= 1); o('.b2', k >= 1); o('.uk', k >= 2); o('.q', k >= 3); } };
}
/* ---------- Bayangan menara: 0 menara dan tongkat, 1 bayangan dan sinar, 2 ukuran, 3 pertanyaan ---------- */
function adeganMenara(w) {
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Menara masjid dan tongkat beserta bayangannya di halaman.">
    <defs><linearGradient id="lgm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe3ee"/><stop offset="1" stop-color="#eef7f4"/></linearGradient></defs>
    <rect width="900" height="640" fill="url(#lgm)"/><rect y="470" width="900" height="170" fill="#d8c7a6"/><circle cx="60" cy="70" r="34" fill="#ffd34d"/>
    <rect x="240" y="110" width="44" height="360" fill="#f2efe6" stroke="#8a7f6a" stroke-width="3"/><path d="M234 110 L262 50 L290 110Z" fill="#1d6b54"/><rect x="232" y="200" width="60" height="12" fill="#1d6b54"/><rect x="232" y="330" width="60" height="12" fill="#1d6b54"/>
    <rect x="640" y="410" width="8" height="60" fill="#8a5a2b"/>
    <g class="bay" style="opacity:0;transition:opacity .8s"><path d="M262 470 L802 470 L262 110Z" fill="#3a3f44" opacity=".18"/><path d="M262 470H802" stroke="#3a3f44" stroke-width="10" opacity=".55"/><path d="M644 470H734" stroke="#3a3f44" stroke-width="7" opacity=".7"/>
      <path d="M262 110L802 470M644 410L734 470" stroke="#e8a317" stroke-width="3" stroke-dasharray="10 8"/></g>
    <g class="uk" style="opacity:0;transition:opacity .6s"><text x="668" y="400" font-size="22" font-weight="800" fill="#7a4f0f">2 m</text><text x="693" y="505" text-anchor="middle" font-size="22" font-weight="800" fill="#7a4f0f">3 m</text>
      <text x="532" y="530" text-anchor="middle" font-size="24" font-weight="800" fill="#b4400c">bayangan menara 27 m</text><text x="215" y="300" text-anchor="end" font-size="28" font-weight="800" fill="#b4400c">? m</text></g>
    <g class="q" style="opacity:0;transition:opacity .6s"><rect x="300" y="560" width="560" height="62" rx="12" fill="#fffdf6" stroke="#e8a317" stroke-width="3"/><text x="580" y="600" text-anchor="middle" font-size="24" font-weight="800" fill="#b4400c">Berapa tinggi menara masjid?</text></g></svg>`;
  return { tampil(k) { const o = (c, v) => { w.querySelector(c).style.opacity = v ? 1 : 0; }; o('.bay', k >= 1); o('.uk', k >= 2); o('.q', k >= 3); } };
}
