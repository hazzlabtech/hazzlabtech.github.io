/* @file: kongruen/adegan.js. Gambar yang hanya dipakai materi ini. */
"use strict";
/* ---------- Jendela asrama: 0 dua jendela kembar, 1 kaca kanan retak, 2 ukuran jendela kiri, 3 pertanyaan ---------- */
function adeganJendela(w) {
  const jendela = (x, retak) => `<g transform="translate(${x} 0)"><rect x="0" y="120" width="250" height="330" rx="6" fill="#8a5a2b"/><rect x="18" y="138" width="214" height="294" fill="#cfe8ef" stroke="#5c3a19" stroke-width="4"/>
    <path d="M18 285H232M125 138V432" stroke="#8a5a2b" stroke-width="12"/><path d="M40 160l40 40M150 160l40 40M40 305l40 40M150 305l40 40" stroke="#fff" stroke-width="6" opacity=".55"/>
    ${retak ? `<g class="rt" style="opacity:0;transition:opacity .6s"><path d="M175 190l-18 22 14 10-22 26M175 190l24 14 6 24M175 190l-6-30M157 212l-24-4M171 222l20 18" stroke="#3a3f44" stroke-width="3" fill="none"/></g>` : ''}</g>`;
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Dua jendela asrama yang kembar; kaca jendela kanan retak.">
    <rect width="900" height="640" fill="#f3ead8"/><rect y="520" width="900" height="120" fill="#d8c7a6"/><path d="M0 520H900" stroke="#b9a37c" stroke-width="4"/>
    ${jendela(110, false)}${jendela(540, true)}
    <g class="uk" style="opacity:0;transition:opacity .6s"><path d="M128 100H235M128 88V112M235 88V112" stroke="#b4400c" stroke-width="4"/><text x="182" y="80" text-anchor="middle" font-size="26" font-weight="800" fill="#b4400c">50 cm</text>
      <path d="M90 138V285M78 138H102M78 285H102" stroke="#b4400c" stroke-width="4"/><text x="80" y="220" text-anchor="end" font-size="26" font-weight="800" fill="#b4400c">70 cm</text>
      <path d="M128 162H150V138" fill="none" stroke="#b4400c" stroke-width="4"/><text x="760" y="100" text-anchor="middle" font-size="26" font-weight="800" fill="#b4400c">? × ?</text></g>
    <g class="q" style="opacity:0;transition:opacity .6s"><rect x="150" y="548" width="600" height="62" rx="12" fill="#fffdf6" stroke="#e8a317" stroke-width="3"/><text x="450" y="588" text-anchor="middle" font-size="24" font-weight="800" fill="#b4400c">Apa saja yang harus sama agar kaca baru pas?</text></g></svg>`;
  return { tampil(k) { const o = (c, v) => { w.querySelector(c).style.opacity = v ? 1 : 0; }; o('.rt', k >= 1); o('.uk', k >= 2); o('.q', k >= 3); } };
}
