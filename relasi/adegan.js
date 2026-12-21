/* @file: relasi/adegan.js. Gambar yang hanya dipakai materi ini. */
"use strict";
const WARNA_J = { hijau: '#2e7d5b', ungu: '#7a4a8f', biru: '#2f6fa8', merah: '#b4503a', kuning: '#d9a02e' };
/* Santriwati sederhana. s = tinggi badan (1 = biasa). */
const santri = (kelas, x, y, warna, nama, s = 1) => `<g class="g ${kelas}"><g transform="translate(${x} ${y})"><g transform="scale(${s})"><path d="M-40 0Q-42 -92 0 -92T40 0Z" fill="#e9e3d4"/><path d="M-34 -62Q-44 -128 0 -132T34 -62Q0 -40 -34 -62Z" fill="${warna}"/><ellipse cy="-98" rx="19" ry="22" fill="#e0a97e"/><circle cx="-7" cy="-99" r="2.8" fill="#222"/><circle cx="7" cy="-99" r="2.8" fill="#222"/><path d="M-7 -89Q0 -83 7 -89" fill="none" stroke="#7a3b1e" stroke-width="2.4" stroke-linecap="round"/></g>${nama ? `<text y="28" text-anchor="middle" font-size="23" font-weight="700" fill="#2b2118">${nama}</text>` : ''}</g></g>`;
const lantai = (y = 400) => `<rect width="900" height="520" fill="#f3e7cb"/><rect y="${y}" width="900" height="${520 - y}" fill="#dcc79a"/>`;

/* ---------- Halaman asrama: 0 semua berbaris, 1 "santri yang tinggi", 2 "santri berjilbab hijau" ---------- */
function adeganBaris(w) {
  const O = [['hijau', 1], ['ungu', 1.12], ['biru', .94], ['hijau', 1.05], ['merah', 1.16], ['ungu', .98], ['hijau', 1.1], ['biru', 1.02]];
  w.innerHTML = `<svg viewBox="0 0 900 520" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Delapan santri berbaris di halaman asrama dengan tinggi dan warna jilbab yang berbeda.">${lantai(300)}
    <rect x="60" y="40" width="780" height="190" fill="#e2b98a"/><path d="M36 44L90 6H810L864 44Z" fill="#a0522d"/>${[130, 290, 450, 610, 770].map(x => `<rect x="${x - 34}" y="86" width="68" height="78" rx="4" fill="#bfe0ea" stroke="#7a4c1c" stroke-width="5"/>`).join('')}
    <ellipse class="g lk" cx="450" cy="452" rx="330" ry="52" fill="none" stroke="#1d6b34" stroke-width="6" stroke-dasharray="14 10" style="opacity:0"/>
    ${O.map(([c, s], i) => santri('s' + i, 88 + i * 103, 360, WARNA_J[c], '', s)).join('')}
    ${O.map((_, i) => `<text class="g t${i}" x="${88 + i * 103}" y="205" text-anchor="middle" font-size="46" font-weight="800" fill="#b4400c" style="opacity:0">?</text>`).join('')}
    <g class="g pk" style="opacity:0"><rect x="180" y="12" width="540" height="62" rx="31" fill="#fff" stroke="#2b2118" stroke-width="3"/><text x="450" y="54" text-anchor="middle" font-size="29" font-weight="800" fill="#2b2118"></text></g></svg>`;
  const q = c => w.querySelector('.' + c);
  return { tampil(k) { q('pk').style.opacity = k ? 1 : 0; q('pk').querySelector('text').textContent = ['', 'Santri yang tinggi, maju!', 'Santri berjilbab hijau, maju!'][k] || ''; q('lk').style.opacity = k === 2 ? 1 : 0;
    O.forEach(([c], i) => { const maju = k === 2 && c === 'hijau'; q('s' + i).style.transform = maju ? `translate(${(450 - 88 - i * 103) * .35}px,96px)` : ''; q('t' + i).style.opacity = k === 1 ? 1 : 0; }); } };
}
/* ---------- Pembagian kamar: 0 santri datang, 1 daftar kamar, 2 setiap santri mendapat kamar ---------- */
const SANTRI = ['Aisya', 'Dina', 'Fitri', 'Hana', 'Laila'], KAMAR = ['Kamar 1', 'Kamar 2', 'Kamar 3'], TINGGAL = [[0, 0], [1, 1], [2, 0], [3, 2], [4, 1]];
function adeganKamar(w) {
  const C = ['hijau', 'ungu', 'biru', 'merah', 'kuning'], X = i => 110 + i * 170, K = j => 190 + j * 260;
  w.innerHTML = `<svg viewBox="0 0 900 520" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Lima santri di depan asrama dengan tiga kamar.">${lantai(270)}
    <rect x="40" y="46" width="820" height="194" fill="#e2b98a"/><path d="M16 50L74 8H826L884 50Z" fill="#a0522d"/>
    ${KAMAR.map((n, j) => `<g class="g k${j}"><rect x="${K(j) - 52}" y="104" width="104" height="136" rx="6" fill="#8a5a2b" stroke="#5c3a17" stroke-width="4"/><circle cx="${K(j) + 34}" cy="176" r="6" fill="#ffd27a"/><g class="g n${j}" style="opacity:0"><rect x="${K(j) - 66}" y="58" width="132" height="38" rx="8" fill="#0e6e6e"/><text x="${K(j)}" y="85" text-anchor="middle" font-size="24" font-weight="800" fill="#fff">${n}</text></g></g>`).join('')}
    ${TINGGAL.map(([i, j]) => `<path class="g j${i}" d="M${X(i)} 330Q${(X(i) + K(j)) / 2} 268 ${K(j) + (X(i) - K(j)) * .07} 246" fill="none" stroke="#b4400c" stroke-width="6" stroke-linecap="round" style="opacity:0"/>`).join('')}
    ${SANTRI.map((n, i) => santri('o' + i, X(i), 468, WARNA_J[C[i]], n, 1)).join('')}</svg>`;
  const q = c => w.querySelector('.' + c), W = pewaktu();
  return { tampil(k) { W.batal(); KAMAR.forEach((_, j) => { q('n' + j).style.opacity = k ? 1 : 0; }); TINGGAL.forEach(([i]) => { q('j' + i).style.opacity = 0; if (k >= 2) W.nanti(() => { q('j' + i).style.opacity = 1; }, 300 + i * 450); }); } };
}
