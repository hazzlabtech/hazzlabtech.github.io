/* @file: korespondensi/adegan.js. Gambar yang hanya dipakai materi ini. */
"use strict";
/* ---------- Lemari santri: 0 lima lemari dan lima santri, 1 tiap santri satu lemari, 2 santri baru datang ---------- */
function adeganLemari(w) {
  const N = ['Aisya', 'Dina', 'Fitri', 'Hana', 'Laila'], X = i => 130 + i * 140;
  const orang = (x, nama, warna, cls = '') => `<g class="${cls}" transform="translate(${x} 0)"><circle cy="372" r="24" fill="#e8b98a"/><path d="M-30 470q0-62 30-66 30 4 30 66z" fill="${warna}"/><path d="M-26 372q2-34 26-34t26 34q-6-18-26-18t-26 18z" fill="${warna}"/><text y="500" text-anchor="middle" font-size="20" font-weight="800" fill="#2b2118">${nama}</text></g>`;
  w.innerHTML = `<svg viewBox="0 0 900 520" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Lima lemari bernomor dan lima santri."><rect width="900" height="520" fill="#efe4d0"/><rect y="300" width="900" height="220" fill="#d9c7a6"/>
    ${N.map((_, i) => `<g transform="translate(${X(i) - 50} 60)"><rect width="100" height="200" rx="6" fill="#9a6a3c" stroke="#5c3a17" stroke-width="4"/><path d="M50 8V192" stroke="#5c3a17" stroke-width="3"/><circle cx="42" cy="104" r="4" fill="#f2c14e"/><circle cx="58" cy="104" r="4" fill="#f2c14e"/><rect x="25" y="22" width="50" height="30" rx="5" fill="#fffaf0"/><text x="50" y="45" text-anchor="middle" font-size="22" font-weight="800" fill="#2b2118">${i + 1}</text></g>`).join('')}
    <g class="pn" style="opacity:0;transition:opacity .6s">${N.map((_, i) => `<path d="M${X(i)} 335V275" stroke="#1d6b34" stroke-width="5" marker-end="url(#pl)"/>`).join('')}</g>
    ${N.map((n, i) => orang(X(i), n, ['#2a7f62', '#b4400c', '#3b5ba5', '#8a4a9c', '#c08a1e'][i])).join('')}
    <g class="br" style="opacity:0;transition:opacity .6s">${orang(805, 'Zahra', '#d1495b')}<text x="805" y="320" text-anchor="middle" font-size="40" font-weight="800" fill="#b4400c">?</text></g>
    <defs><marker id="pl" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#1d6b34"/></marker></defs></svg>`;
  const q = c => w.querySelector('.' + c);
  return { tampil(k) { q('pn').style.opacity = k >= 1 ? 1 : 0; q('br').style.opacity = k >= 2 ? 1 : 0; } };
}
