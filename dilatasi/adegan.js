/* @file: dilatasi/adegan.js. Gambar yang hanya dipakai materi ini. */
"use strict";
/* ---------- Wayang dan kelir: 0 blencong dan gunungan, 1 bayangan di kelir, 2 ukuran jarak dan tinggi, 3 pertanyaan ---------- */
function adeganWayang(w) {
  const lx = 120, ly = 320, gun = `M330 260 C368 296 374 346 360 362 L360 380 L300 380 L300 362 C286 346 292 296 330 260 Z`;
  const hias = `<path d="M330 282 V372 M312 330 Q330 312 348 330 M314 352 Q330 336 346 352" stroke="#f2d27a" stroke-width="3" fill="none"/>`;
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Lampu blencong, gunungan wayang, dan bayangannya yang lebih besar di kelir.">
    <defs><radialGradient id="lcah" cx="${lx}" cy="${ly}" r="760" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff3c4"/><stop offset=".6" stop-color="#f6e7b8"/><stop offset="1" stop-color="#d9c38a"/></radialGradient></defs>
    <rect width="900" height="640" fill="#2b2018"/><path d="M${lx} ${ly} L750 60 L750 580 Z" fill="url(#lcah)" opacity=".35"/>
    <rect x="750" y="40" width="26" height="560" fill="#f8f2e2" stroke="#b49a63" stroke-width="3"/><text x="763" y="628" text-anchor="middle" font-size="22" font-weight="800" fill="#f8f2e2">kelir</text>
    <g class="bay" style="opacity:0;transition:opacity .8s"><path d="M${lx} ${ly}L750 140M${lx} ${ly}L750 500" stroke="#f2d27a" stroke-width="2.5" stroke-dasharray="10 8"/>
      <rect x="750" y="140" width="26" height="360" fill="#3a2c20" opacity=".9"/><text x="763" y="320" transform="rotate(-90 763 320)" text-anchor="middle" dominant-baseline="central" font-size="19" font-weight="800" fill="#f8f2e2">bayangan</text></g>
    <path d="${gun}" fill="#b8542b" stroke="#5a2a12" stroke-width="3"/>${hias}<path d="M330 380 V470" stroke="#5a2a12" stroke-width="5"/>
    <circle cx="${lx}" cy="${ly}" r="16" fill="#ffd34d" stroke="#fff6d0" stroke-width="5"/><path d="M${lx} ${ly + 16} V560" stroke="#8a6a3a" stroke-width="8"/><text x="${lx}" y="${ly - 30}" text-anchor="middle" font-size="22" font-weight="800" fill="#ffd34d">blencong</text>
    <g class="uk" style="opacity:0;transition:opacity .6s">
      <path d="M${lx} 560 H330 M${lx} 548 V572 M330 548 V572" stroke="#fff" stroke-width="3"/><text x="${(lx + 330) / 2}" y="548" text-anchor="middle" font-size="24" font-weight="800" fill="#fff">1 m</text>
      <path d="M${lx} 600 H750 M750 588 V612" stroke="#ffd34d" stroke-width="3"/><text x="440" y="592" text-anchor="middle" font-size="24" font-weight="800" fill="#ffd34d">3 m</text>
      <path d="M395 260 V380 M383 260 H407 M383 380 H407" stroke="#fff" stroke-width="3"/><text x="412" y="328" font-size="24" font-weight="800" fill="#fff">30 cm</text>
      <path d="M720 140 V500 M708 140 H732 M708 500 H732" stroke="#ffd34d" stroke-width="3"/><text x="708" y="328" text-anchor="end" font-size="26" font-weight="800" fill="#ffd34d">? cm</text></g>
    <g class="q" style="opacity:0;transition:opacity .6s"><rect x="150" y="30" width="520" height="62" rx="12" fill="#fffdf6" stroke="#e8a317" stroke-width="3"/><text x="410" y="70" text-anchor="middle" font-size="24" font-weight="800" fill="#b4400c">Berapa tinggi bayangan di kelir?</text></g></svg>`;
  return { tampil(k) { const o = (c, v) => { w.querySelector(c).style.opacity = v ? 1 : 0; }; o('.bay', k >= 1); o('.uk', k >= 2); o('.q', k >= 3); } };
}
