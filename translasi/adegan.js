/* @file: translasi/adegan.js. Gambar yang hanya dipakai materi ini. */
"use strict";
/* Denah ILUSTRASI kompleks madrasah (posisi rekaan, bukan letak sebenarnya). Simbol di peta, nama di legenda.
   Ubah daftar TEMPAT untuk menggeser simbol: [kode, simbol, nama, x, y]. */
const TEMPAT = [
  ['U', '🏫', 'Gedung Utama', -5, -2],
  ['P', '📚', 'Perpustakaan', -7, -4],
  ['S', '🏛️', 'Gedung PSA', -5, 4],
  ['K', '🏢', 'Gedung Kamalia', 3, 2],
  ['A', '🏠', 'Asrama', -6, 1],
  ['M', '🕌', 'Masjid', 5, -4]
];
function denah() {
  const svg = bidang(h => {
    let s = `<line x1="${h.X(-5)}" y1="${h.Y(-2)}" x2="${h.X(3)}" y2="${h.Y(-2)}" style="stroke:var(--gold);stroke-width:2.5;stroke-dasharray:5 4" marker-end="${h.mk}"/><line x1="${h.X(3)}" y1="${h.Y(-2)}" x2="${h.X(3)}" y2="${h.Y(2)}" style="stroke:var(--gold);stroke-width:2.5;stroke-dasharray:5 4" marker-end="${h.mk}"/>`;
    TEMPAT.forEach(([k, ik, , x, y]) => {
      s += `<circle cx="${h.X(x)}" cy="${h.Y(y)}" r="15" style="fill:var(--card);stroke:var(--acc);stroke-width:2"/><text x="${h.X(x)}" y="${h.Y(y) + 7}" text-anchor="middle" font-size="19">${ik}</text>`
         + `<text x="${h.X(x) + 13}" y="${h.Y(y) - 12}" font-size="13" font-weight="800" style="fill:var(--acc)">${k}</text>`;
    });
    s += `<g><text x="${h.X(-5)}" y="${h.Y(-2) + 7}" text-anchor="middle" font-size="20">🚶</text><animateTransform attributeName="transform" type="translate" from="0 0" to="${8 * h.u} ${-4 * h.u}" begin="0.3s" dur="2.4s" fill="freeze" repeatCount="indefinite"/></g>`;
    return s;
  }, 'Denah ilustrasi kompleks madrasah. ' + TEMPAT.map(t => t[2] + ' di ' + t[0] + koord(t[3], t[4])).join(', ') + '.');
  const leg = `<div class="kartu" style="text-align:left;margin-top:.5em;font-size:.72em;padding:.5em .8em;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,170px),1fr));gap:.1em .8em;line-height:1.35"><b style="grid-column:1/-1">Legenda (posisi ilustrasi)</b>${TEMPAT.map(([k, ik, n, x, y]) => `<span>${ik} <b>${k}${koord(x, y)}</b> ${n}</span>`).join('')}</div>`;
  return svg + leg;
}

/* Garis g: y = 2x + 1 melalui A(0,1) dan B(2,5), digeser T(3, −2). */
function garisSVG(n) {
  return bidang(h => {
    const ruas = (x1, y1, x2, y2, gaya) => `<line x1="${h.X(x1)}" y1="${h.Y(y1)}" x2="${h.X(x2)}" y2="${h.Y(y2)}" style="${gaya}"/>`;
    let s = ruas(-4.5, -8, 3.5, 8, 'stroke:currentColor;stroke-opacity:.6;stroke-width:2.5') + titik(h, 0, 1, 'A', 'var(--soft)') + titik(h, 2, 5, 'B', 'var(--soft)');
    if (n >= 2) s += ruas(0, 1, 3, -1, 'stroke:var(--gold);stroke-width:2;stroke-dasharray:4 3') + titik(h, 3, -1, 'A′');
    if (n >= 3) s += ruas(2, 5, 5, 3, 'stroke:var(--gold);stroke-width:2;stroke-dasharray:4 3') + titik(h, 5, 3, 'B′');
    if (n >= 4) s += ruas(-.5, -8, 7.5, 8, 'stroke:var(--acc);stroke-width:3');
    return s;
  }, 'Garis g melalui A(0, 1) dan B(2, 5) serta bayangannya.');
}
/* Denah: orang digeser dari satu tempat ke tempat lain; jejaknya mendatar dulu, lalu tegak. */
function papanDenah(w, dari, ke) {
  const A = TEMPAT.find(t => t[0] === dari), B = TEMPAT.find(t => t[0] === ke); let H, p = [A[3], A[4]];
  w.innerHTML = bidang(h => { H = h; return `<polyline class="jj" style="fill:none;stroke:var(--gold);stroke-width:4;stroke-linejoin:round"/>`
    + TEMPAT.map(([k, ik, , x, y]) => `<circle cx="${h.X(x)}" cy="${h.Y(y)}" r="15" style="fill:${k === dari || k === ke ? 'var(--accw)' : 'var(--card)'};stroke:var(--acc);stroke-width:${k === dari || k === ke ? 3 : 1.5}"/><text x="${h.X(x)}" y="${h.Y(y) + 6}" text-anchor="middle" style="font-size:17px">${ik}</text><text class="nm" x="${h.X(x) + 15}" y="${h.Y(y) - 11}" font-weight="800" style="fill:var(--acc)">${k}</text>`).join('')
    + `<g class="bay" aria-label="Orang. Geser dengan tombol panah."><circle class="sorot" cx="${h.X(0)}" cy="${h.Y(0)}" r="16" style="fill:var(--gold);fill-opacity:.9" stroke="var(--ink)" stroke-width="2"/><text x="${h.X(0)}" y="${h.Y(0) + 7}" text-anchor="middle" style="font-size:20px">🚶</text></g>`; }, 'Denah ilustrasi madrasah. ' + TEMPAT.map(t => t[2] + ' di ' + t[0] + koord(t[3], t[4])).join(', '))
    + `<p class="cap ps" aria-live="polite"></p><p class="cap">${TEMPAT.map(([k, ik, n]) => `<span style="white-space:nowrap">${ik} <b>${k}</b> ${n}</span>`).join(' &nbsp; ')}</p>`;
  const set = () => { $('.bay', w).style.transform = `translate(${p[0] * H.u}px,${-p[1] * H.u}px)`; $('.jj', w).setAttribute('points', `${H.X(A[3])},${H.Y(A[4])} ${H.X(p[0])},${H.Y(A[4])} ${H.X(p[0])},${H.Y(p[1])}`);
    $('.ps', w).innerHTML = p[0] === B[3] && p[1] === B[4] ? `<b>Sampai di ${B[2]}.</b> Hitung petak pada jejak kuning.` : `Geser 🚶 dari ${A[2]} ke ${B[2]}. Posisi sekarang ${koord(...p)}.`; };
  seret($('.bay', w), $('svg', w), H.u, () => p, (x, y) => { p = [jepit(x, BIDANG.xmin, BIDANG.xmax), jepit(y, BIDANG.ymin, BIDANG.ymax)]; set(); }); set();
}

/* ---------- Adegan lantai kelas dilihat dari atas (dunia nyata, belum ada sumbu dan koordinat). tampil(k): 0 awal, 1 ke kanan 8 ubin, 2 ke depan 5 ubin ---------- */
function adeganLantai(w) {
  const U = 50; let ubin = ''; for (let i = 0; i < 18; i++) for (let j = 0; j < 10; j++) ubin += `<rect x="${i * U}" y="${j * U}" width="${U}" height="${U}" fill="${(i + j) % 2 ? '#e9e2d2' : '#f5f0e4'}"/>`;
  for (let i = 0; i <= 18; i++) ubin += `<path d="M${i * U} 0V500" stroke="#c9bea6" stroke-width="2"/>`; for (let j = 0; j <= 10; j++) ubin += `<path d="M0 ${j * U}H900" stroke="#c9bea6" stroke-width="2"/>`;
  const meja = (x, y) => `<g transform="translate(${x} ${y})"><rect x="6" y="4" width="88" height="42" rx="5" fill="#b98a55" stroke="#7a5226" stroke-width="2"/><rect x="20" y="14" width="24" height="17" rx="2" fill="#fff" transform="rotate(-8 32 22)"/><rect x="34" y="54" width="34" height="28" rx="7" fill="#5d7a8c"/></g>`;
  const santri = (x, y, b, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><g class="jalan"><path d="M14 -13L32 -10M14 13L32 10" stroke="#d79c70" stroke-width="8" stroke-linecap="round"/><ellipse rx="13" ry="23" fill="${b}"/><circle cx="3" r="12.5" fill="#20242c"/><circle cx="3" r="7" fill="#343a46"/></g></g>`;
  w.innerHTML = `<svg viewBox="-24 -64 948 588" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Ruang kelas berlantai ubin dilihat dari atas. Dua santri memindahkan lemari buku."><rect x="-24" y="-64" width="948" height="588" fill="#8fa39b"/><rect x="-24" y="-64" width="948" height="64" fill="#cfdad4"/>${ubin}
    <rect x="230" y="-40" width="440" height="30" rx="4" fill="#1f5c46" stroke="#e8dcc0" stroke-width="5"/><text x="450" y="-18" text-anchor="middle" font-size="20" font-weight="700" fill="#eaf5ef">Papan tulis</text><rect x="900" y="120" width="14" height="150" fill="#a9d4ea" stroke="#fff" stroke-width="3"/>
    ${[[50, 100], [200, 100], [350, 100], [50, 220], [200, 220], [350, 220]].map(m => meja(...m)).join('')}
    <rect class="g tuju" x="502" y="152" width="146" height="46" rx="3" fill="none" stroke="#d23f31" stroke-width="4" stroke-dasharray="12 8" style="transform:translate(0,0)"/>
    <rect x="102" y="402" width="146" height="46" fill="#8d7f63" opacity=".28" stroke="#6b5f45" stroke-width="2" stroke-dasharray="5 5"/>
    <g class="g lm"><g class="g sk">${santri(72, 413, '#2e7d5b', 0)}${santri(72, 440, '#31639c', 0)}</g><g class="g sb" style="opacity:0">${santri(138, 480, '#2e7d5b', -90)}${santri(212, 480, '#31639c', -90)}</g>
      <rect x="104" y="404" width="148" height="48" rx="3" fill="#000" opacity=".18"/><rect x="100" y="400" width="150" height="50" rx="3" fill="#8a5a2b" stroke="#4f3110" stroke-width="3"/><path d="M175 402V448M104 440H246" stroke="#4f3110" stroke-width="2"/><circle cx="122" cy="420" r="13" fill="#b5522c"/><path d="M122 420q-14 -12 -3 -17q4 8 3 17q10 -14 16 -5q-6 8 -16 5q6 12 -5 13q-4 -7 5 -13z" fill="#3c8d40"/><rect x="200" y="408" width="34" height="23" rx="2" fill="#d8b04a" stroke="#4f3110" stroke-width="2"/></g></svg>`;
  const q = c => $('.' + c, w), W = pewaktu(), lm = q('lm'); let posisi = 0;
  const ke = (x, y, t) => { lm.style.setProperty('--t', t + 's'); lm.style.transform = `translate(${x}px,${y}px)`; };
  return { tampil(k) { W.batal(); const sk = q('sk'), sb = q('sb'); $$('.jalan', w).forEach(e => e.classList.toggle('goyang', k === 1 || k === 2));
    sk.style.opacity = k < 2 ? 1 : 0; sb.style.opacity = k < 2 ? 0 : 1;
    if (!k) ke(0, 0, posisi ? .6 : 0); else if (k === 1) { if (posisi !== 0) ke(0, 0, 0); ke(400, 0, 4); } else ke(400, -250, posisi === 1 ? 3 : 0);
    posisi = k; W.nanti(() => $$('.jalan', w).forEach(e => e.classList.remove('goyang')), 4100); } };
}
/* Lemari pada bidang Kartesius, muncul bertahap. */
const LEMARI = [[-7, -4], [-4, -4], [-4, -3], [-7, -3]], HL = ['A', 'B', 'C', 'D'];
function modelLemari(w, k) {
  if (!k) { w.innerHTML = '<p class="soft" style="margin:auto">Belum ada gambar. Ubah dulu dunia nyatanya.</p>'; return; }
  w.innerHTML = bidang(h => { const ls = (a, b, c, d, m) => `<line x1="${h.X(a)}" y1="${h.Y(b)}" x2="${h.X(c)}" y2="${h.Y(d)}" style="stroke:var(--gold);stroke-width:4" marker-end="${m ? h.mk : ''}"/>`; let s = '';
    if (k > 1) s += `<polygon points="${pts(h, LEMARI)}" style="fill:var(--line);fill-opacity:.6;stroke:currentColor;stroke-width:2;stroke-dasharray:5 4"/>` + LEMARI.map((p, i) => titik(h, ...p, k > 1 ? HL[i] : '', 'var(--soft)')).join('');
    if (k > 4) s += `<polygon points="${pts(h, LEMARI.map(([x, y]) => [x + 8, y + 5]))}" style="fill:var(--acc);fill-opacity:.3;stroke:var(--acc);stroke-width:3"/>` + LEMARI.map(([x, y], i) => titik(h, x + 8, y + 5, HL[i] + '′')).join('');
    if (k > 2) s += ls(-7, -4, 1, -4, k < 4); if (k > 3) s += ls(1, -4, 1, 1, 1); return s; }, 'Model lemari pada bidang Kartesius');
}
