/* @file: peluang/adegan.js. Gambar yang hanya dipakai materi ini. */
"use strict";
const tampilBertahap = (w, aturan) => ({ tampil(k) { aturan.forEach(([c, n]) => { const e = w.querySelector(c); if (e) e.style.opacity = k >= n ? 1 : 0; }); } });
const muncul = 'style="opacity:0;transition:opacity .6s"';
const papan = (x, y, t, w = 260) => `<g transform="translate(${x} ${y})"><rect width="${w}" height="44" rx="10" fill="#fff" stroke="#2f7d6d" stroke-width="3"/><text x="${w / 2}" y="30" text-anchor="middle" font-size="22" font-weight="800" fill="#2f7d6d">${t}</text></g>`;
const dadu = (x, y, s, n, warna = '#fff') => { const P = { 1: [[.5, .5]], 2: [[.25, .25], [.75, .75]], 3: [[.25, .25], [.5, .5], [.75, .75]], 4: [[.25, .25], [.75, .25], [.25, .75], [.75, .75]], 5: [[.25, .25], [.75, .25], [.5, .5], [.25, .75], [.75, .75]], 6: [[.25, .22], [.75, .22], [.25, .5], [.75, .5], [.25, .78], [.75, .78]] }[n];
  return `<g><rect x="${x}" y="${y}" width="${s}" height="${s}" rx="${s * .16}" fill="${warna}" stroke="#2b2118" stroke-width="4"/>${P.map(([a, b]) => `<circle cx="${x + a * s}" cy="${y + b * s}" r="${s * .08}" fill="#2b2118"/>`).join('')}</g>`; };
const santri = (x, y, s = 1, warna = '#2f7d6d') => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-70" r="18" fill="#f1c9a5"/><path d="M-18 -84a18 12 0 0 1 36 0z" fill="#fff"/><path d="M-24 -48h48l6 70h-60z" fill="${warna}"/></g>`;

/* ---------- Lomba di asrama: 0 dadu, 1 tiga aturan, 2 pertanyaan ---------- */
function adeganDadu(w) {
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Lomba di asrama: santri memilih satu dari tiga aturan lempar dadu.">
    <rect width="900" height="640" fill="#eef4f1"/><rect y="470" width="900" height="170" fill="#d9cdb4"/>
    ${santri(150, 470, 1.6)}${santri(760, 470, 1.6, '#b4400c')}
    <g transform="rotate(-12 380 300)">${dadu(330, 250, 110, 5)}</g><g transform="rotate(10 520 320)">${dadu(480, 280, 100, 2)}</g>
    <g class="at" ${muncul}>${papan(250, 70, 'Menang bila mata 2', 400)}${papan(250, 122, 'Menang bila mata genap', 400)}${papan(250, 174, 'Menang bila mata 1 atau 5', 400)}</g>
    <g class="tn" ${muncul}><rect x="160" y="545" width="580" height="58" rx="12" fill="#fffdf6" stroke="#e8a317" stroke-width="3"/><text x="450" y="583" text-anchor="middle" font-size="24" font-weight="800" fill="#7a4a1c">Aturan mana yang paling menguntungkan?</text></g></svg>`;
  return tampilBertahap(w, [['.at', 1], ['.tn', 2]]);
}
/* ---------- Kantong kelereng rahasia: 0 kantong, 1 diambil dan dikembalikan, 2 catatan di papan ---------- */
function adeganKantong(w) {
  const kel = (x, y, c) => `<circle cx="${x}" cy="${y}" r="20" fill="${c}" stroke="#2b2118" stroke-width="2"/>`;
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Kantong kain berisi kelereng berwarna yang isinya dirahasiakan. Satu kelereng diambil, dicatat warnanya, lalu dikembalikan.">
    <rect width="900" height="640" fill="#f4eee2"/><path d="M200 520c-60 0-70-180 10-240l-20-40h180l-20 40c80 60 70 240 10 240z" fill="#a77b4f" stroke="#7a5530" stroke-width="4"/><path d="M200 240h160" stroke="#7a5530" stroke-width="6"/>
    <text x="280" y="420" text-anchor="middle" font-size="64" font-weight="800" fill="#f4eee2">?</text>
    <g class="am" ${muncul}><path d="M400 300c40-40 80-40 120 0" fill="none" stroke="#c2410c" stroke-width="4" marker-end=""/>${kel(560, 300, '#3c8dbc')}<text x="560" y="360" text-anchor="middle" font-size="22" font-weight="800" fill="#2b2118">catat, kembalikan</text></g>
    <g class="pp" ${muncul}><rect x="600" y="90" width="250" height="220" rx="10" fill="#2f5d50"/><text x="725" y="130" text-anchor="middle" font-size="22" font-weight="800" fill="#fff">Catatan</text>
      <text x="725" y="175" text-anchor="middle" font-size="24" fill="#fff">biru IIII I</text><text x="725" y="215" text-anchor="middle" font-size="24" fill="#fff">merah III</text><text x="725" y="255" text-anchor="middle" font-size="24" fill="#fff">kuning I</text></g></svg>`;
  return tampilBertahap(w, [['.am', 1], ['.pp', 2]]);
}
/* ---------- Roda putar kuis koperasi: 0 roda, 1 juring hadiah, 2 berapa hadiah disiapkan ---------- */
function adeganRoda(w) {
  const cx = 360, cy = 320, R = 190, n = 8, warna = ['#3c8dbc', '#e07b39', '#3c8dbc', '#4c9a2a', '#3c8dbc', '#e07b39', '#3c8dbc', '#4c9a2a'];
  const jur = i => { const a1 = i * 45 * Math.PI / 180, a2 = (i + 1) * 45 * Math.PI / 180; return `<path d="M${cx} ${cy}L${cx + R * Math.cos(a1)} ${cy - R * Math.sin(a1)}A${R} ${R} 0 0 0 ${cx + R * Math.cos(a2)} ${cy - R * Math.sin(a2)}Z" fill="${warna[i]}" stroke="#fff" stroke-width="4"/>`; };
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Roda putar kuis di koperasi santri dengan 8 juring sama besar, 2 juring bertuliskan hadiah.">
    <rect width="900" height="640" fill="#f3ead8"/><rect x="${cx - 12}" y="${cy}" width="24" height="280" fill="#7a5530"/>${Array.from({ length: n }, (_, i) => jur(i)).join('')}<circle cx="${cx}" cy="${cy}" r="18" fill="#2b2118"/><path d="M${cx} ${cy - R - 40}l-16 -30h32z" fill="#c2410c" transform="rotate(180 ${cx} ${cy - R - 45})"/>
    <g class="hd" ${muncul}>${[22.5 + 45, 22.5 + 225].map(a => `<text x="${cx + R * .62 * Math.cos(a * Math.PI / 180)}" y="${cy - R * .62 * Math.sin(a * Math.PI / 180) + 8}" text-anchor="middle" font-size="17" font-weight="800" fill="#fff">HADIAH</text>`).join('')}</g>
    <g class="tn" ${muncul}>${papan(600, 140, '120 santri ikut', 250)}${papan(600, 200, 'hadiah: … buah?', 250)}</g></svg>`;
  return tampilBertahap(w, [['.hd', 1], ['.tn', 2]]);
}
/* ---------- Survei di asrama: 0 santri banyak, 1 hanya bertanya ke satu kamar, 2 pertanyaan ---------- */
function adeganSurvei(w) {
  const baris = Array.from({ length: 24 }, (_, i) => santri(80 + (i % 12) * 66, 300 + Math.floor(i / 12) * 150, .9, i % 12 < 3 && i < 12 ? '#b4400c' : '#2f7d6d')).join('');
  w.innerHTML = `<svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Ratusan santri di halaman asrama. Pengurus hanya bertanya kepada santri dari satu kamar.">
    <rect width="900" height="640" fill="#eaf3ef"/><rect y="520" width="900" height="120" fill="#d8c6a3"/>${baris}
    <g class="km" ${muncul}><rect x="40" y="150" width="200" height="180" rx="14" fill="none" stroke="#c2410c" stroke-width="5" stroke-dasharray="12 8"/>${papan(40, 90, 'hanya kamar A', 200)}</g>
    <g class="tn" ${muncul}><rect x="190" y="560" width="520" height="58" rx="12" fill="#fffdf6" stroke="#e8a317" stroke-width="3"/><text x="450" y="598" text-anchor="middle" font-size="23" font-weight="800" fill="#7a4a1c">Apakah kamar A mewakili 600 santri?</text></g></svg>`;
  return tampilBertahap(w, [['.km', 1], ['.tn', 2]]);
}
