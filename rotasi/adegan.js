/* @file: rotasi/adegan.js. Gambar yang hanya dipakai materi ini. */
"use strict";
/* ---------- Jam dinding masjid: 0 pukul 12.00, 1 jarum menit berputar ke angka 3, 2 koordinat ujung jarum, 3 pertanyaan ---------- */
function adeganJam(w) {
  const cx = 450, cy = 300, r = 220, angka = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((n, i) => { const t = i * Math.PI / 6;
    return `<text x="${cx + 182 * Math.sin(t)}" y="${cy - 182 * Math.cos(t) + 12}" text-anchor="middle" font-size="34" font-weight="800" fill="#1f3b33">${n}</text>`; }).join('');
  const strip = Array.from({ length: 60 }, (_, i) => { const t = i * Math.PI / 30, a = i % 5 ? 206 : 196;
    return `<path d="M${cx + a * Math.sin(t)} ${cy - a * Math.cos(t)}L${cx + 214 * Math.sin(t)} ${cy - 214 * Math.cos(t)}" stroke="#1f3b33" stroke-width="${i % 5 ? 2 : 5}"/>`; }).join('');
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Jam dinding masjid. Jarum menit menunjuk angka 12, lalu berputar ke angka 3.">
    <defs><linearGradient id="ldin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef7f4"/><stop offset="1" stop-color="#d8ebe3"/></linearGradient>
    <marker id="pjam" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e8a317"/></marker></defs>
    <rect width="900" height="640" fill="url(#ldin)"/><path d="M0 560 H900" stroke="#b9d6cb" stroke-width="3"/>
    <circle cx="${cx}" cy="${cy}" r="${r + 18}" fill="#1d6b54"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="#fffdf6"/>${strip}${angka}
    <g class="sb" style="opacity:0;transition:opacity .6s"><path d="M${cx - 160} ${cy}H${cx + 160}M${cx} ${cy + 160}V${cy - 160}" stroke="#8aa89c" stroke-width="2.5" stroke-dasharray="8 7"/></g>
    <path d="M${cx} ${cy}L${cx - 70} ${cy - 70}" stroke="#1f3b33" stroke-width="12" stroke-linecap="round"/>
    <g class="jl"><path d="M${cx} ${cy}V${cy - 160}" stroke="#0e6e6e" stroke-width="9" stroke-linecap="round"/></g>
    <g class="bay" style="opacity:0;transition:opacity .8s"><path d="M${cx} ${cy}H${cx + 160}" stroke="#c2410c" stroke-width="9" stroke-linecap="round" opacity=".85"/>
      <path d="M${cx + 25} ${cy - 92} A95 95 0 0 1 ${cx + 92} ${cy - 25}" fill="none" stroke="#e8a317" stroke-width="7" marker-end="url(#pjam)"/></g>
    <circle cx="${cx}" cy="${cy}" r="14" fill="#d9a441" stroke="#1f3b33" stroke-width="3"/>
    <g class="uk" style="opacity:0;transition:opacity .6s"><text x="${cx + 18}" y="${cy + 40}" font-size="26" font-weight="800" fill="#1f3b33">O</text>
      <rect x="${cx - 130}" y="${cy - 142}" width="110" height="40" rx="10" fill="#0e6e6e"/><text x="${cx - 75}" y="${cy - 113}" text-anchor="middle" font-size="24" font-weight="800" fill="#fff">(0, 4)</text>
      <rect x="${cx + 130}" y="${cy - 64}" width="70" height="40" rx="10" fill="#c2410c"/><text x="${cx + 165}" y="${cy - 35}" text-anchor="middle" font-size="26" font-weight="800" fill="#fff">?</text></g>
    <text x="40" y="70" font-size="26" font-weight="800" fill="#1d6b54">pukul 12.00</text><g class="uk2" style="opacity:0;transition:opacity .6s"><text x="860" y="70" text-anchor="end" font-size="26" font-weight="800" fill="#c2410c">15 menit kemudian</text></g>
    <g class="q" style="opacity:0;transition:opacity .6s"><rect x="130" y="566" width="640" height="62" rx="12" fill="#fffdf6" stroke="#e8a317" stroke-width="3"/><text x="450" y="606" text-anchor="middle" font-size="24" font-weight="800" fill="#b4400c">Di mana ujung jarum menit setelah 15 menit?</text></g></svg>`;
  return { tampil(k) { const o = (c, v) => { w.querySelector(c).style.opacity = v ? 1 : 0; }; o('.bay', k >= 1); o('.uk2', k >= 1); o('.uk', k >= 2); o('.sb', k >= 2); o('.q', k >= 3); } };
}
