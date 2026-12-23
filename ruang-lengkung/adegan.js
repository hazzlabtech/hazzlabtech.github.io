/* @file: ruang-lengkung/adegan.js. Gambar yang hanya dipakai materi ini. */
"use strict";
const tampilBertahap = (w, aturan) => ({ tampil(k) { aturan.forEach(([c, n]) => { const e = w.querySelector(c); if (e) e.style.opacity = k >= n ? 1 : 0; }); } });
const kotakTanya = (x, w, teks) => `<g class="q" style="opacity:0;transition:opacity .6s"><rect x="${x}" y="560" width="${w}" height="62" rx="12" fill="#fffdf6" stroke="#e8a317" stroke-width="3"/><text x="${x + w / 2}" y="600" text-anchor="middle" font-size="24" font-weight="800" fill="#b4400c">${teks}</text></g>`;
const muncul = 'style="opacity:0;transition:opacity .6s"';

/* ---------- Beduk masjid: 0 beduk, 1 bagian yang dicat dan kulit, 2 ukuran, 3 pertanyaan ---------- */
function adeganBeduk(w) {
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Beduk masjid berbentuk tabung tergeletak di atas penyangga kayu.">
    <rect width="900" height="640" fill="#f3ead8"/><rect y="470" width="900" height="170" fill="#c9a979"/><path d="M0 470H900" stroke="#a88758" stroke-width="4"/>
    <path d="M250 470V380M650 470V380M230 470H290M630 470H690" stroke="#6b4423" stroke-width="16" stroke-linecap="round"/>
    <path d="M250 200H650A60 140 0 0 1 650 480H250Z" fill="#8a4b22"/><path d="M250 200H650" stroke="#5c2f12" stroke-width="4"/><path d="M250 480H650" stroke="#5c2f12" stroke-width="4"/>
    <path d="M330 200V480M570 200V480" stroke="#d9a441" stroke-width="10"/>
    <ellipse cx="250" cy="340" rx="60" ry="140" fill="#e8d4a8" stroke="#5c2f12" stroke-width="6"/>
    <g class="ct" ${muncul}><path d="M250 200H650A60 140 0 0 1 650 480H250" fill="#1d6b54" fill-opacity=".35"/><text x="450" y="350" text-anchor="middle" font-size="26" font-weight="800" fill="#fff">badan dicat</text><text x="250" y="348" text-anchor="middle" font-size="22" font-weight="800" fill="#5c2f12">kulit</text></g>
    <g class="uk" ${muncul}><path d="M190 200V480M178 200H202M178 480H202" stroke="#b4400c" stroke-width="4"/><text x="170" y="350" text-anchor="end" font-size="26" font-weight="800" fill="#b4400c">70 cm</text>
      <path d="M250 150H650M250 138V162M650 138V162" stroke="#b4400c" stroke-width="4"/><text x="450" y="130" text-anchor="middle" font-size="26" font-weight="800" fill="#b4400c">100 cm</text></g>
    ${kotakTanya(150, 600, 'Berapa luas badan beduk yang dicat?')}</svg>`;
  return tampilBertahap(w, [['.ct', 1], ['.uk', 2], ['.q', 3]]);
}
/* ---------- Tumpeng syukuran: 0 tumpeng, 1 daun pisang penutup (selimut), 2 ukuran, 3 pertanyaan ---------- */
function adeganTumpeng(w) {
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Nasi tumpeng berbentuk kerucut di atas tampah.">
    <rect width="900" height="640" fill="#f6efe0"/><ellipse cx="450" cy="470" rx="300" ry="60" fill="#b98b4e"/><ellipse cx="450" cy="460" rx="280" ry="50" fill="#6aa84f"/>
    <path d="M300 440L450 130L600 440A150 36 0 0 1 300 440Z" fill="#f4c542" stroke="#c99a1a" stroke-width="4"/><path d="M300 440A150 36 0 0 0 600 440" fill="none" stroke="#c99a1a" stroke-width="4"/>
    <circle cx="390" cy="470" r="16" fill="#c0392b"/><circle cx="520" cy="472" r="14" fill="#e67e22"/><path d="M640 455q20-20 40 0" stroke="#3a7d2c" stroke-width="10" fill="none"/>
    <g class="sl" ${muncul}><path d="M300 440L450 130L600 440A150 36 0 0 1 300 440Z" fill="#2e8b57" fill-opacity=".45"/><text x="395" y="380" text-anchor="middle" font-size="24" font-weight="800" fill="#fff">selimut</text></g>
    <g class="uk" ${muncul}><path d="M450 440V130M450 440H600" stroke="#b4400c" stroke-width="4" stroke-dasharray="10 7"/><text x="462" y="290" font-size="24" font-weight="800" fill="#b4400c">t = 24 cm</text><text x="525" y="430" text-anchor="middle" font-size="24" font-weight="800" fill="#b4400c">r = 7 cm</text>
      <text x="560" y="250" font-size="24" font-weight="800" fill="#1d6b54">s = ?</text></g>
    ${kotakTanya(150, 600, 'Berapa luas daun pisang dan volume nasinya?')}</svg>`;
  return tampilBertahap(w, [['.sl', 1], ['.uk', 2], ['.q', 3]]);
}
/* ---------- Kubah masjid: 0 masjid, 1 kubah disorot, 2 ukuran, 3 pertanyaan ---------- */
function adeganKubah(w) {
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Masjid dengan kubah berbentuk setengah bola.">
    <rect width="900" height="640" fill="#cfe9f2"/><rect y="500" width="900" height="140" fill="#8db07a"/>
    <rect x="230" y="300" width="440" height="200" fill="#f2efe6" stroke="#8a7f6a" stroke-width="3"/><path d="M410 500V400A40 40 0 0 1 490 400V500Z" fill="#9cc3b5"/>
    <rect x="300" y="280" width="300" height="24" fill="#e2dccd"/><path d="M310 280A140 140 0 0 1 590 280Z" fill="#1d6b54" stroke="#0f4a39" stroke-width="4"/><path d="M450 140V100" stroke="#d9a441" stroke-width="6"/><circle cx="450" cy="94" r="8" fill="#d9a441"/>
    <rect x="160" y="200" width="36" height="300" fill="#f2efe6" stroke="#8a7f6a" stroke-width="3"/><path d="M154 200L178 140L202 200Z" fill="#1d6b54"/>
    <g class="sr" ${muncul}><path d="M310 280A140 140 0 0 1 590 280Z" fill="#e8a317" fill-opacity=".45"/><text x="450" y="235" text-anchor="middle" font-size="24" font-weight="800" fill="#fff">setengah bola</text></g>
    <g class="uk" ${muncul}><path d="M450 280H590" stroke="#b4400c" stroke-width="4"/><circle cx="450" cy="280" r="5" fill="#b4400c"/><text x="520" y="268" text-anchor="middle" font-size="24" font-weight="800" fill="#b4400c">r = 7 m</text></g>
    ${kotakTanya(150, 600, 'Berapa luas kubah yang akan dicat?')}</svg>`;
  return tampilBertahap(w, [['.sr', 1], ['.uk', 2], ['.q', 3]]);
}
