/* @file: pemusatan-data/adegan.js. Gambar yang hanya dipakai materi ini. */
"use strict";
/* ---------- Koperasi pondok memesan sandal: 0 rak sandal, 1 daftar ukuran santri baru, 2 pertanyaan ---------- */
function adeganSandal(w) {
  const uk = [40, 39, 41, 40, 38, 40, 42, 41, 39, 40, 41, 40, 39, 38, 40, 41, 42, 39, 40, 41];
  w.innerHTML = `<svg viewBox="0 0 900 520" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Koperasi pondok dan daftar ukuran sandal santri baru."><rect width="900" height="520" fill="#efe4cf"/><rect y="430" width="900" height="90" fill="#b98d5e"/>
    <rect x="40" y="70" width="360" height="360" fill="#fffdf6" stroke="#5c3a17" stroke-width="5"/><rect x="40" y="40" width="360" height="50" fill="#1d6b54"/><text x="220" y="74" text-anchor="middle" font-size="26" font-weight="800" fill="#fff">KOPERASI PONDOK</text>
    ${[0, 1, 2].map(r => `<path d="M60 ${190 + r * 100}H380" stroke="#a88f63" stroke-width="5"/>` + [0, 1, 2, 3].map(c => `<ellipse cx="${100 + c * 80}" cy="${176 + r * 100}" rx="30" ry="11" fill="${['#b4400c', '#1d6b54', '#2b3a46', '#c8902a'][(r + c) % 4]}"/>`).join('')).join('')}
    <g class="d" style="opacity:0;transition:opacity .6s"><rect x="470" y="60" width="390" height="330" rx="12" fill="#fffdf6" stroke="#5c3a17" stroke-width="4"/><text x="665" y="100" text-anchor="middle" font-size="24" font-weight="800" fill="#1d6b54">Ukuran sandal santri baru</text>
      ${uk.map((u, i) => `<text x="${520 + (i % 5) * 75}" y="${150 + Math.floor(i / 5) * 55}" text-anchor="middle" font-size="28" font-weight="700" fill="#2b3a46">${u}</text>`).join('')}</g>
    <g class="t" style="opacity:0;transition:opacity .6s"><rect x="230" y="440" width="640" height="52" rx="10" fill="#fffdf6"/><text x="550" y="476" text-anchor="middle" font-size="26" font-weight="800" fill="#b4400c">Ukuran mana yang paling banyak dipesan?</text></g></svg>`;
  const q = c => w.querySelector('.' + c);
  return { tampil(k) { q('d').style.opacity = k >= 1 ? 1 : 0; q('t').style.opacity = k >= 2 ? 1 : 0; } };
}
/* ---------- Barisan santri urut tinggi badan: 0 barisan acak, 1 sudah urut, 2 santri di tengah ditandai ---------- */
function adeganBaris(w) {
  const t = [150, 147, 155, 152, 149, 158, 151, 153, 148, 156, 154], u = [...t].sort((a, b) => a - b);
  const orang = (x, h, warna, lbl) => `<g transform="translate(${x} 0)"><rect x="-16" y="${400 - (h - 120) * 7}" width="32" height="${(h - 120) * 7 - 40}" rx="12" fill="${warna}"/><circle cx="0" cy="${400 - (h - 120) * 7 - 18}" r="17" fill="#e7c9a1"/><rect x="-16" y="360" width="13" height="40" fill="#2b3a46"/><rect x="3" y="360" width="13" height="40" fill="#2b3a46"/><text x="0" y="430" text-anchor="middle" font-size="18" font-weight="700" fill="#2b3a46">${lbl}</text></g>`;
  w.innerHTML = `<svg viewBox="0 0 900 520" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Sebelas santri berbaris menurut tinggi badan."><rect width="900" height="520" fill="#e3eef4"/><rect y="400" width="900" height="120" fill="#cdbb99"/>
    <g class="a">${t.map((h, i) => orang(80 + i * 74, h, '#1d6b54', h)).join('')}</g>
    <g class="b" style="opacity:0">${u.map((h, i) => orang(80 + i * 74, h, i === 5 ? '#b4400c' : '#1d6b54', h)).join('')}</g>
    <text class="c" x="450" y="490" text-anchor="middle" font-size="26" font-weight="800" fill="#b4400c" style="opacity:0;transition:opacity .6s">Santri ke-6 berdiri tepat di tengah barisan</text></svg>`;
  const q = c => w.querySelector('.' + c);
  return { tampil(k) { q('a').style.opacity = k >= 1 ? 0 : 1; q('b').style.opacity = k >= 1 ? 1 : 0; q('c').style.opacity = k >= 2 ? 1 : 0; } };
}
/* ---------- Bank sampah: 0 lima karung tidak sama, 1 angka kg, 2 diratakan ---------- */
function adeganSampah(w) {
  const kg = [4, 7, 3, 8, 8], nama = ['Kamar 1', 'Kamar 2', 'Kamar 3', 'Kamar 4', 'Kamar 5'];
  const karung = (x, k, warna) => `<path d="M${x - 45} 420L${x - 52} ${420 - k * 36}Q${x} ${410 - k * 36 - 26} ${x + 52} ${420 - k * 36}L${x + 45} 420Z" fill="${warna}" stroke="#5c3a17" stroke-width="3"/>`;
  w.innerHTML = `<svg viewBox="0 0 900 520" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Lima karung sampah plastik dari lima kamar."><rect width="900" height="520" fill="#e8f0e3"/><rect y="420" width="900" height="100" fill="#b9a07a"/><text x="450" y="50" text-anchor="middle" font-size="30" font-weight="800" fill="#1d6b54">BANK SAMPAH PONDOK</text>
    <g class="a">${kg.map((k, i) => karung(130 + i * 160, k, '#d9c9a0')).join('')}</g>
    <g class="r" style="opacity:0;transition:opacity .8s">${kg.map((_, i) => karung(130 + i * 160, 6, '#9fc6b8')).join('')}<path d="M60 ${420 - 6 * 36 - 18}H840" stroke="#b4400c" stroke-width="4" stroke-dasharray="12 8"/></g>
    ${kg.map((k, i) => `<text x="${130 + i * 160}" y="470" text-anchor="middle" font-size="22" font-weight="700" fill="#2b3a46">${nama[i]}</text><text class="n" x="${130 + i * 160}" y="500" text-anchor="middle" font-size="24" font-weight="800" fill="#1d6b54" style="opacity:0">${k} kg</text>`).join('')}</svg>`;
  return { tampil(k) { w.querySelectorAll('.n').forEach(t => t.style.opacity = k >= 1 ? 1 : 0); w.querySelector('.a').style.opacity = k >= 2 ? .25 : 1; w.querySelector('.r').style.opacity = k >= 2 ? 1 : 0; } };
}
