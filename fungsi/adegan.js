/* @file: fungsi/adegan.js. Gambar yang hanya dipakai materi ini. */
"use strict";
/* ---------- Pesan sandi antarkamar: 0 pesan datang, 1 kunci geser tiga huruf, 2 kunci yang rusak ---------- */
function adeganSandi(w) {
  const K = [['A', 'D'], ['G', 'J'], ['I', 'L'], ['K', 'N'], ['M', 'P'], ['N', 'Q'], ['S', 'V']], X = i => 110 + i * 112;
  const kotak = (x, y, h, c) => `<rect x="${x - 34}" y="${y - 34}" width="68" height="64" rx="10" fill="${c}" stroke="#5c3a17" stroke-width="3"/><text x="${x}" y="${y + 13}" text-anchor="middle" font-size="40" font-weight="800" fill="#2b2118">${h}</text>`;
  w.innerHTML = `<svg viewBox="0 0 900 520" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Secarik pesan sandi dan kunci untuk membacanya."><rect width="900" height="520" fill="#c99a62"/>${[60, 160, 260, 360, 460].map(y => `<path d="M0 ${y}H900" stroke="#b4834b" stroke-width="3"/>`).join('')}
    <g transform="rotate(-2 450 120)"><rect x="160" y="34" width="580" height="150" rx="6" fill="#fffaf0" stroke="#b4834b" stroke-width="3"/><text x="450" y="78" text-anchor="middle" font-size="24" fill="#6b5a44">Untuk kamar sebelah, rahasia:</text><text class="psn" x="450" y="148" text-anchor="middle" font-size="56" font-weight="800" letter-spacing="6" fill="#2b2118">PDNDQ VLDQJ</text></g>
    <g class="g k1" style="opacity:0"><text x="450" y="246" text-anchor="middle" font-size="27" font-weight="800" fill="#2b2118">Kunci: setiap huruf diganti huruf ketiga sesudahnya</text>${K.map(([a, b], i) => kotak(X(i), 314, a, '#fff') + `<path d="M${X(i)} 350V378" stroke="#1d6b34" stroke-width="5" marker-end="url(#ps)"/>` + kotak(X(i), 424, b, '#d8efd9')).join('')}</g>
    <g class="g k2" style="opacity:0"><text x="450" y="246" text-anchor="middle" font-size="27" font-weight="800" fill="#b4400c">Kunci lain: A boleh ditulis D, boleh juga X</text>${kotak(450, 314, 'A', '#fff')}<path d="M440 350L370 384M460 350L530 384" stroke="#b4400c" stroke-width="5" marker-end="url(#pb)"/>${kotak(340, 424, 'D', '#fbe1d6')}${kotak(560, 424, 'X', '#fbe1d6')}<text x="450" y="500" text-anchor="middle" font-size="26" font-weight="700" fill="#2b2118">DAQ, XAQ, DXQ ... mana yang benar?</text></g>
    <defs><marker id="ps" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#1d6b34"/></marker><marker id="pb" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#b4400c"/></marker></defs></svg>`;
  const q = c => w.querySelector('.' + c);
  return { tampil(k) { q('k1').style.opacity = k === 1 ? 1 : 0; q('k2').style.opacity = k >= 2 ? 1 : 0; q('psn').textContent = k === 1 ? 'MAKAN SIANG' : 'PDNDQ VLDQJ'; } };
}
