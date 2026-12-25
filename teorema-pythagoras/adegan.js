/* @file: teorema-pythagoras/adegan.js. Gambar yang hanya dipakai materi ini. */
"use strict";
const tampilBertahap = (w, aturan) => ({ tampil(k) { aturan.forEach(([c, n]) => { const e = w.querySelector(c); if (e) e.style.opacity = k >= n ? 1 : 0; }); } });
const muncul = 'style="opacity:0;transition:opacity .6s"';
const papan = (x, y, t, w = 260) => `<g transform="translate(${x} ${y})"><rect width="${w}" height="44" rx="10" fill="#fff" stroke="#2f7d6d" stroke-width="3"/><text x="${w / 2}" y="30" text-anchor="middle" font-size="22" font-weight="800" fill="#2f7d6d">${t}</text></g>`;
const orang = (x, y, s = 1, warna = '#2f7d6d') => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-34" r="11" fill="#f1c9a5"/><path d="M-11 -42a11 7 0 0 1 22 0z" fill="#fff"/><path d="M-14 -22h28l4 38h-36z" fill="${warna}"/></g>`;
const tulisan = (x, y, t, w = '#2b2118', f = 24, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="${f}" font-weight="800" fill="${w}">${t}</text>`;

/* ---------- Tukang membuat sudut siku fondasi musala: 0 patok dan tali, 1 tali 3-4, 2 diagonal 5 ---------- */
function adeganTukang(w) {
  const u = 90, B = [230, 470], C = [230 + 4 * u, 470], A = [230, 470 - 3 * u];
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Tukang memasang tali 3 meter, 4 meter, dan 5 meter untuk membuat sudut siku-siku fondasi musala.">
    <rect width="900" height="640" fill="#efe6d4"/><rect y="500" width="900" height="140" fill="#cdb98f"/>${papan(560, 60, 'Fondasi musala', 260)}
    ${[A, B, C].map(([x, y]) => `<rect x="${x - 6}" y="${y - 30}" width="12" height="40" fill="#7a5530"/>`).join('')}${orang(140, 520, 1.5, '#7a4a1c')}
    <g class="t1" ${muncul}><path d="M${A[0]} ${A[1]}L${B[0]} ${B[1]}L${C[0]} ${C[1]}" stroke="#c2410c" stroke-width="5" fill="none"/>${tulisan(B[0] - 20, (A[1] + B[1]) / 2, '3 m', '#c2410c', 26, 'end')}${tulisan((B[0] + C[0]) / 2, B[1] + 44, '4 m', '#c2410c', 26)}</g>
    <g class="t2" ${muncul}><path d="M${A[0]} ${A[1]}L${C[0]} ${C[1]}" stroke="#2f7d6d" stroke-width="5" stroke-dasharray="14 8"/>${tulisan((A[0] + C[0]) / 2 + 30, (A[1] + C[1]) / 2 - 16, '5 m', '#2f7d6d', 26, 'start')}
      <path d="M${B[0] + 24} ${B[1]}V${B[1] - 24}H${B[0]}" fill="none" stroke="#2b2118" stroke-width="3"/>${tulisan(700, 300, 'Sudutnya siku-siku?', '#2f7d6d', 28)}</g></svg>`;
  return tampilBertahap(w, [['.t1', 1], ['.t2', 2]]);
}
/* ---------- Dua petak taman segitiga: 0 taman, 1 petak 6-8-10, 2 petak 4-5-6 ---------- */
function adeganTaman(w) {
  const petak = (x, y, s, sisi, warna) => { const [a, b, c] = sisi, px = (b * b + c * c - a * a) / (2 * c), py = Math.sqrt(b * b - px * px);
    return `<path d="M${x} ${y}L${x + c * s} ${y}L${x + px * s} ${y - py * s}Z" fill="${warna}" stroke="#2b2118" stroke-width="3"/>${tulisan(x + c * s / 2, y + 36, `${c} m`)}${tulisan(x + px * s / 2 - 14, y - py * s / 2, `${b} m`, '#2b2118', 24, 'end')}${tulisan(x + (c + px) * s / 2 + 14, y - py * s / 2, `${a} m`, '#2b2118', 24, 'start')}`; };
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Dua petak taman segitiga di halaman pondok: bersisi 6, 8, 10 meter dan 4, 5, 6 meter.">
    <rect width="900" height="640" fill="#e6efdd"/>${papan(300, 50, 'Petak taman pondok', 300)}
    <g class="p1" ${muncul}>${petak(70, 470, 34, [6, 8, 10], '#9cc58a')}${tulisan(240, 560, 'Petak A')}</g>
    <g class="p2" ${muncul}>${petak(520, 470, 50, [4, 5, 6], '#e6c77a')}${tulisan(670, 560, 'Petak B')}${tulisan(450, 150, 'Mana yang siku-siku?', '#2f7d6d', 28)}</g></svg>`;
  return tampilBertahap(w, [['.p1', 1], ['.p2', 2]]);
}
/* ---------- Ubin persegi dibelah diagonal: 0 ubin, 1 garis potong, 2 dua segitiga ---------- */
function adeganUbin(w) {
  const x = 300, y = 140, z = 300;
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Ubin persegi bersisi 30 cm dipotong menurut diagonal untuk hiasan lantai musala.">
    <rect width="900" height="640" fill="#efe9dc"/>${papan(560, 50, 'Hiasan lantai musala', 290)}
    <rect x="${x}" y="${y}" width="${z}" height="${z}" fill="#3c8dbc" stroke="#2b2118" stroke-width="4"/>${tulisan(x + z / 2, y + z + 40, '30 cm')}${tulisan(x - 50, y + z / 2, '30 cm', '#2b2118', 24, 'end')}
    <g class="u1" ${muncul}><path d="M${x} ${y}L${x + z} ${y + z}" stroke="#c2410c" stroke-width="6" stroke-dasharray="14 8"/>${tulisan(x + z / 2 + 40, y + z / 2 - 20, 'potong', '#c2410c', 24, 'start')}</g>
    <g class="u2" ${muncul}><rect x="${x - 4}" y="${y - 4}" width="${z + 8}" height="${z + 8}" fill="#efe9dc"/><path d="M${x - 30} ${y + 15}L${x - 30} ${y + z + 15}L${x + z - 30} ${y + z + 15}Z" fill="#3c8dbc" stroke="#2b2118" stroke-width="4"/><path d="M${x + 30} ${y - 15}L${x + z + 30} ${y - 15}L${x + z + 30} ${y + z - 15}Z" fill="#e07b39" stroke="#2b2118" stroke-width="4"/>${tulisan(450, 600, 'Berapa panjang garis potongnya?', '#2f7d6d', 28)}</g></svg>`;
  return tampilBertahap(w, [['.u1', 1], ['.u2', 2]]);
}
/* ---------- Tangga di dinding asrama: 0 dinding dan lampu, 1 tangga 5 m, 2 kaki 3 m ---------- */
function adeganTangga(w) {
  const wx = 300, gy = 540, u = 90, kaki = [wx + 3 * u, gy], atas = [wx, gy - 4 * u];
  let anak = ''; for (let i = 1; i < 7; i++) { const t = i / 7, cx = kaki[0] + (atas[0] - kaki[0]) * t, cy = kaki[1] + (atas[1] - kaki[1]) * t; anak += `<path d="M${cx - 12} ${cy - 4}L${cx + 12} ${cy + 4}" stroke="#7a5530" stroke-width="6"/>`; }
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Tangga sepanjang 5 meter bersandar di dinding asrama, kakinya 3 meter dari dinding, untuk memasang lampu.">
    <rect width="900" height="640" fill="#dfe8ee"/><rect x="80" y="40" width="${wx - 80}" height="${gy - 40}" fill="#f3e7cf" stroke="#2b2118" stroke-width="3"/><path d="M0 ${gy}H900" stroke="#2b2118" stroke-width="5"/>
    <circle cx="${wx - 30}" cy="${atas[1] - 10}" r="20" fill="#f5d24a" stroke="#2b2118" stroke-width="3"/>${papan(535, 60, 'Memasang lampu asrama', 340)}
    <g class="g1" ${muncul}><path d="M${kaki[0]} ${kaki[1]}L${atas[0]} ${atas[1]}" stroke="#7a5530" stroke-width="10" stroke-linecap="round"/>${anak}${tulisan((kaki[0] + atas[0]) / 2 + 30, (kaki[1] + atas[1]) / 2 - 10, '5 m', '#7a5530', 28, 'start')}</g>
    <g class="g2" ${muncul}><path d="M${wx} ${gy + 30}H${kaki[0]}" stroke="#3c8dbc" stroke-width="4"/>${tulisan((wx + kaki[0]) / 2, gy + 70, '3 m', '#3c8dbc', 28)}${tulisan(wx - 20, (gy + atas[1]) / 2, 'tinggi?', '#c2410c', 28, 'end')}</g></svg>`;
  return tampilBertahap(w, [['.g1', 1], ['.g2', 2]]);
}
