/* @file: kemiringan/adegan.js. Gambar yang hanya dipakai materi ini. */
"use strict";
/* ---------- Jalur landai ke aula: 0 beranda bertangga, 1 rencana jalur 90 cm dan 7 m, 2 kursi roda dan pertanyaan ---------- */
function adeganLandai(w) {
  w.innerHTML = `<svg viewBox="0 0 900 520" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Beranda aula dan rencana jalur landai."><rect width="900" height="520" fill="#e3eef4"/><rect y="430" width="900" height="90" fill="#cdbb99"/>
    <rect x="40" y="130" width="300" height="200" fill="#efe4cf" stroke="#5c3a17" stroke-width="4"/><path d="M20 135L190 60L360 135z" fill="#3b6b5c" stroke="#244a3f" stroke-width="4"/><text x="190" y="120" text-anchor="middle" font-size="26" font-weight="800" fill="#fff">AULA</text><rect x="160" y="230" width="70" height="100" fill="#7a5230"/>
    <rect x="20" y="330" width="340" height="100" fill="#b7a27a" stroke="#5c3a17" stroke-width="3"/>${[0, 1, 2].map(i => `<rect x="${360 + i * 0}" y="${355 + i * 25}" width="${30 + i * 30}" height="${25}" fill="#a88f63" stroke="#5c3a17" stroke-width="2"/>`).join('')}
    <g class="r" style="opacity:0;transition:opacity .6s"><path d="M360 330L860 430H360z" fill="#9fc6b8" stroke="#1d6b54" stroke-width="5" stroke-linejoin="round"/><path d="M340 330V430" stroke="#b4400c" stroke-width="4" marker-start="url(#pa)" marker-end="url(#pa)"/><text x="330" y="390" text-anchor="end" font-size="26" font-weight="800" fill="#b4400c">90 cm</text><path d="M360 470H860" stroke="#b4400c" stroke-width="4" marker-start="url(#pa)" marker-end="url(#pa)"/><text x="610" y="502" text-anchor="middle" font-size="26" font-weight="800" fill="#b4400c">7 m mendatar</text></g>
    <g class="k" style="opacity:0;transition:opacity .6s"><g transform="translate(700 340) rotate(11)"><circle cx="0" cy="40" r="30" fill="none" stroke="#2b3a46" stroke-width="7"/><circle cx="44" cy="62" r="9" fill="#2b3a46"/><path d="M-8 -30V20H40L46 56M-8 20H-30" fill="none" stroke="#2b3a46" stroke-width="7" stroke-linecap="round"/></g><text x="790" y="250" font-size="64" font-weight="800" fill="#b4400c">?</text></g>
    <defs><marker id="pa" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#b4400c"/></marker></defs></svg>`;
  const q = c => w.querySelector('.' + c);
  return { tampil(k) { q('r').style.opacity = k >= 1 ? 1 : 0; q('k').style.opacity = k >= 2 ? 1 : 0; } };
}
