/* @file: mesin/gambar.js. Alat gambar bersama: bidang Kartesius, neraca, dan papan persamaan.
   Dimuat sebelum isi.js, supaya bisa dipakai di dalam SLIDES dan BANK setiap materi.
   Alat baru yang akan dipakai lebih dari satu materi ditambahkan di sini. */
"use strict";
/* ---- Alat gambar dan format (dipakai slide dan bank soal) ---- */
const tanda = n => String(n).replace('-', '−');
/* Penyelesaian runtut ke bawah dengan tanda = sejajar.
   langkahHTML(['f(−2) = 4(−2) − 3 = −8 − 3 = −11', 'Jadi ...']) atau runtut('A = B = C | D = E').
   Baris yang diawali '≈ ' menyambung dengan tanda ≈.
   Baris berupa kalimat (ada koma, "jadi", atau kata panjang) ditulis utuh satu baris. */
const kalimat = s => /,(?!\d)|\bjadi\b|\bdan\b|[A-Za-z]{5,}/.test(s.replace(/<[^>]+>/g, ''));
function langkahHTML(L) {
  const r = [];
  L.forEach(s => { s = String(s).trim(); const lanjut = s.startsWith('= ') || s.startsWith('≈ '), tg = s[0] === '≈' ? '≈' : '=';
    if (!lanjut && (!s.includes(' = ') || kalimat(s))) { r.push(`<span class="rt-p">${s}</span>`); return; }
    const p = (lanjut ? s.slice(2) : s).split(' = '), kiri = lanjut ? '' : p.shift();
    if (kalimat(p.join(' '))) { r.push(`<span class="rt-p">${s}</span>`); return; }
    p.forEach((x, i) => r.push(`<span class="rt-k">${i ? '' : kiri}</span><span class="rt-s">${i ? '=' : tg}</span><span>${x}</span>`)); });
  return `<span class="rt-f">${r.join('')}</span>`;
}
const runtut = teks => langkahHTML(teks.split(' | '));
const koord = (x, y) => `(${tanda(x)}, ${tanda(y)})`;
const arah = (a, b) => {                  // 3, -2 -> "3 satuan ke kanan dan 2 satuan ke bawah"
  const t = [];
  if (a) t.push(`${Math.abs(a)} satuan ke ${a > 0 ? 'kanan' : 'kiri'}`);
  if (b) t.push(`${Math.abs(b)} satuan ke ${b > 0 ? 'atas' : 'bawah'}`);
  return t.length ? t.join(' dan ') : 'tidak bergeser';
};
let NSVG = 0;
/* Batas bidang Kartesius di layar (ubah di sini bila perlu). Setiap bilangan bulat pada sumbu diberi angka. */
const BIDANG = { xmin: -10, xmax: 10, ymin: -8, ymax: 8 };
/* isi(h) mengembalikan isi SVG; h = { X, Y, u, mk }. */
function bidang(isi, aria) {
  const { xmin, xmax, ymin, ymax } = BIDANG, u = 26, p = 24;
  const W = p * 2 + (xmax - xmin) * u, H = p * 2 + (ymax - ymin) * u;
  const X = x => p + (x - xmin) * u, Y = y => p + (ymax - y) * u, id = 'pk' + (++NSVG);
  let g = '';
  for (let x = xmin; x <= xmax; x++) g += `<line x1="${X(x)}" y1="${Y(ymin)}" x2="${X(x)}" y2="${Y(ymax)}" style="stroke:currentColor;stroke-opacity:${x ? .13 : .75};stroke-width:${x ? 1 : 1.8}"/>`;
  for (let y = ymin; y <= ymax; y++) g += `<line x1="${X(xmin)}" y1="${Y(y)}" x2="${X(xmax)}" y2="${Y(y)}" style="stroke:currentColor;stroke-opacity:${y ? .13 : .75};stroke-width:${y ? 1 : 1.8}"/>`;
  for (let x = xmin + 1; x < xmax; x++) if (x) g += `<text x="${X(x)}" y="${Y(0) + 17}" text-anchor="middle" font-size="12.5" style="fill:currentColor;opacity:.7">${tanda(x)}</text>`;
  for (let y = ymin + 1; y < ymax; y++) if (y) g += `<text x="${X(0) - 5}" y="${Y(y) + 4}" text-anchor="end" font-size="12.5" style="fill:currentColor;opacity:.7">${tanda(y)}</text>`;
  g += `<text x="${X(xmax) - 4}" y="${Y(0) - 6}" text-anchor="end" font-size="13" font-weight="700" style="fill:currentColor">x</text><text x="${X(0) + 7}" y="${Y(ymax) + 12}" font-size="13" font-weight="700" style="fill:currentColor">y</text><text x="${X(0) - 5}" y="${Y(0) + 15}" text-anchor="end" font-size="10" style="fill:currentColor;opacity:.7">O</text>`;
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${aria || 'Bidang Kartesius'}" class="bk" style="color:var(--ink)"><defs><marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:var(--gold)"/></marker></defs>${g}${isi({ X, Y, u, mk: `url(#${id})` })}</svg>`;
}
const titik = (h, x, y, lbl, w = 'var(--acc)') => `<circle cx="${h.X(x)}" cy="${h.Y(y)}" r="5.5" style="fill:${w};stroke:#fff;stroke-width:1.5"/><text x="${h.X(x) + 7}" y="${h.Y(y) - 8}" font-size="16" font-weight="800" style="fill:currentColor">${lbl}</text>`;
const pts = (h, P) => P.map(([x, y]) => h.X(x) + ',' + h.Y(y)).join(' ');
/* Gambar translasi bergerak. P: [[x,y],...], nama: ['A','B',...]. Bangun asli putus-putus, bayangan bergerak dari asli ke posisi baru. */
function geserSVG(P, a, b, nama, tutup) {
  const Q = P.map(([x, y]) => [x + a, y + b]);
  if (tutup) return gambarObjek(P, nama);          // bayangan disembunyikan sampai murid menebak
  return bidang(h => {
    const bentuk = P.length > 2 ? 'polygon' : P.length === 2 ? 'polyline' : '';
    let s = bentuk ? `<${bentuk} points="${pts(h, P)}" style="fill:${P.length > 2 ? 'var(--line)' : 'none'};fill-opacity:.45;stroke:currentColor;stroke-opacity:.55;stroke-width:2;stroke-dasharray:5 4"/>` : '';
    if (a || b) P.forEach(([x, y]) => { s += `<line x1="${h.X(x)}" y1="${h.Y(y)}" x2="${h.X(x + a)}" y2="${h.Y(y + b)}" style="stroke:var(--gold);stroke-width:2;stroke-dasharray:4 3" marker-end="${h.mk}"/>`; });
    P.forEach(([x, y], i) => { s += titik(h, x, y, nama[i], 'var(--soft)'); });
    let gerak = bentuk ? `<${bentuk} points="${pts(h, P)}" style="fill:${P.length > 2 ? 'var(--acc)' : 'none'};fill-opacity:.25;stroke:var(--acc);stroke-width:3"/>` : '';
    P.forEach(([x, y], i) => { gerak += titik(h, x, y, nama[i] + '′'); });
    s += `<g>${gerak}<animateTransform attributeName="transform" type="translate" from="0 0" to="${a * h.u} ${-b * h.u}" begin="0.15s" dur="1.3s" fill="freeze"/></g>`;
    return s;
  }, `Translasi ${arah(a, b)}. Asal: ${P.map((p, i) => nama[i] + koord(...p)).join(', ')}. Bayangan: ${Q.map((q, i) => nama[i] + '′' + koord(...q)).join(', ')}.`);
}
/* Objek saja, tanpa bayangan (dipakai saat menebak dan pada soal). */
function gambarObjek(P, nama) {
  return bidang(h => (P.length > 2 ? `<polygon points="${pts(h, P)}" style="fill:var(--acc);fill-opacity:.2;stroke:var(--acc);stroke-width:2.5"/>` : '')
    + P.map(([x, y], i) => titik(h, x, y, nama[i])).join(''), 'Bidang Kartesius dengan ' + P.map((q, i) => nama[i] + koord(...q)).join(', ') + '.');
}
/* Gambar bertahap: n = banyak titik sudut yang bayangannya sudah ditampilkan. */
function bertahapSVG(P, a, b, nama, n) {
  return bidang(h => {
    let s = `<polygon points="${pts(h, P)}" style="fill:var(--line);fill-opacity:.45;stroke:currentColor;stroke-opacity:.6;stroke-width:2;stroke-dasharray:5 4"/>`;
    if (n >= P.length) s += `<polygon points="${pts(h, P.map(([x, y]) => [x + a, y + b]))}" style="fill:var(--acc);fill-opacity:.25;stroke:var(--acc);stroke-width:3"/>`;
    P.forEach(([x, y], i) => { s += titik(h, x, y, nama[i], 'var(--soft)');
      if (i < n) s += `<line x1="${h.X(x)}" y1="${h.Y(y)}" x2="${h.X(x + a)}" y2="${h.Y(y + b)}" style="stroke:var(--gold);stroke-width:2;stroke-dasharray:4 3" marker-end="${h.mk}"/>` + titik(h, x + a, y + b, nama[i] + '′'); });
    return s;
  }, `Segitiga ${nama.join('')} dan ${n} titik bayangan.`);
}
const vk = (a, b) => `<span class="vk"><span class="sr">(</span><span>${tanda(a)}</span><span class="sr">, </span><span>${tanda(b)}</span><span class="sr">)</span></span>`;

/* ===================== NERACA DAN PERSAMAAN ===================== */
function suku(a, c) {                     // 3, 5 -> "3x + 5" ; 1, 0 -> "x" ; 0, 8 -> "8"
  const t = [];
  if (a) t.push(a === 1 ? 'x' : a + 'x');
  if (c || !t.length) t.push(String(c));
  return t.join(' + ').replace('+ -', '− ');
}
/* Neraca SVG. L, R = { x: banyak kardus, c: jeruk lepas }; xv = isi satu kardus.
   Opsi o: x (tulis isi kardus pada kardus), total (tampilkan total jeruk tiap piringan). */
function neraca(L, R, xv, o = {}) {
  const ml = L.x * xv + L.c, mr = R.x * xv + R.c, sel = mr - ml;
  const rad = Math.max(-14, Math.min(14, sel * 1.5)) * Math.PI / 180;
  const cx = 200, cy = 70, ex = 130 * Math.cos(rad), ey = 130 * Math.sin(rad);
  const f = n => n.toFixed(1);
  const ln = (x1, y1, x2, y2, w = 1.5) => `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="currentColor" stroke-width="${w}" stroke-linecap="round"/>`;
  const piringan = (px, py, sisi, nama, total) => {
    const y0 = py + 46, nk = Math.min(sisi.x, 5), w = 20, dasar = y0 - (nk ? 24 : 0);
    let g = ln(px, py, px - 50, y0) + ln(px, py, px + 50, y0);
    for (let i = 0; i < nk; i++) {
      const bx = px - nk * w / 2 + i * w + 1;
      g += `<rect x="${f(bx)}" y="${f(y0 - 22)}" width="${w - 2}" height="22" rx="3" fill="#e8a317" stroke="currentColor" stroke-width="1.5"/><text x="${f(bx + (w - 2) / 2)}" y="${f(y0 - 7)}" text-anchor="middle" font-size="${o.x ? 11 : 13}" font-weight="800" fill="#1b2430">${o.x ? xv : 'x'}</text>`;
    }
    if (sisi.c > 18) g += `<circle cx="${f(px)}" cy="${f(dasar - 14)}" r="14" fill="#f97316" stroke="#9a3412"/><text x="${f(px)}" y="${f(dasar - 9)}" text-anchor="middle" font-size="13" font-weight="800" fill="#1b2430">${sisi.c}</text>`;
    else for (let j = 0; j < sisi.c; j++) g += `<circle cx="${f(px - 32.5 + (j % 6) * 13)}" cy="${f(dasar - 6.5 - Math.floor(j / 6) * 12.5)}" r="5.5" fill="#f97316" stroke="#9a3412"/>`;
    g += `<path d="M${f(px - 56)} ${f(y0)} Q${f(px)} ${f(y0 + 20)} ${f(px + 56)} ${f(y0)} Z" fill="var(--accw)" stroke="currentColor" stroke-width="2"/>`;
    g += `<text x="${f(px)}" y="${f(y0 + 38)}" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">${nama}</text>`;
    if (o.total) g += `<text x="${f(px)}" y="${f(y0 + 54)}" text-anchor="middle" font-size="13" font-weight="800" fill="currentColor">${total} jeruk</text>`;
    return g;
  };
  const status = sel === 0 ? 'seimbang' : sel < 0 ? 'miring ke kiri' : 'miring ke kanan';
  return `<svg viewBox="0 0 400 270" role="img" aria-label="Neraca ${status}. Ruas kiri: ${L.x} kardus dan ${L.c} jeruk lepas. Ruas kanan: ${R.x} kardus dan ${R.c} jeruk lepas." style="width:100%;max-width:460px;color:var(--ink)">
    <path d="M200 70 L172 238 L228 238 Z" fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-width="2"/><rect x="146" y="238" width="108" height="9" rx="4" fill="currentColor"/>
    ${ln(cx - ex, cy - ey, cx + ex, cy + ey, 7)}${piringan(cx - ex, cy - ey, L, 'Ruas kiri', ml)}${piringan(cx + ex, cy + ey, R, 'Ruas kanan', mr)}
    <circle cx="${cx}" cy="${cy}" r="8" fill="#e8a317" stroke="currentColor" stroke-width="2.5"/>
    <text x="${cx}" y="34" text-anchor="middle" font-size="14" font-weight="800" fill="${sel === 0 ? 'var(--ok)' : 'var(--bad)'}">${sel === 0 ? '✓ seimbang' : 'miring'}</text></svg>`;
}

/* ---------- Neraca interaktif. o = { L:{x,c}, R:{x,c}, x: isi satu kardus, geser, isi (tulis isi kardus), total, ubah(L,R) } ----------
   Ketuk benda di piringan untuk memindahkannya ke meja, atau seret ke meja maupun ke piringan lain. */
function papanNeraca(w, o) {
  let xv = o.x, isi = !!o.isi, brg = []; const CX = 400, CY = 46, LG = 235, TALI = 150, T = o.geser ? 480 : 400;
  const st = 'stroke="var(--ink)" stroke-linecap="round" stroke-linejoin="round"';
  const piring = s => `<g class="piring" data-s="${s}"><path d="M0 0L-138 ${TALI}M0 0L138 ${TALI}" fill="none" ${st} stroke-width="2"/><circle r="6" fill="var(--ink)"/><g class="isi"></g><path d="M-146 ${TALI}H146Q120 ${TALI + 34} 0 ${TALI + 34}T-146 ${TALI}Z" fill="var(--accw)" ${st} stroke-width="3"/><text class="tt" y="${TALI + 25}" text-anchor="middle" font-size="19" font-weight="700" fill="var(--ink)"></text></g>`;
  w.innerHTML = `<svg viewBox="0 0 800 ${T}" role="group" class="nr"><path d="M400 ${CY}L374 352H426Z" fill="var(--line)" ${st} stroke-width="3"/><rect x="300" y="350" width="200" height="14" rx="7" fill="var(--ink)"/>
    ${o.geser ? `<rect x="10" y="384" width="780" height="88" rx="12" fill="var(--paper)" stroke="var(--line)" stroke-width="3"/><text class="mj" x="400" y="434" text-anchor="middle" font-size="19" fill="var(--soft)">Meja: taruh benda yang kamu ambil di sini</text>` : ''}
    <g class="palang" style="transform-origin:${CX}px ${CY}px"><path d="M${CX - LG} ${CY}H${CX + LG}" ${st} stroke-width="10"/></g>${piring('L')}${piring('R')}<g class="meja"></g><circle cx="${CX}" cy="${CY}" r="13" fill="var(--gold)" ${st} stroke-width="3"/></svg>`;
  const svg = $('svg', w), wadah = { L: $('[data-s=L] .isi', w), R: $('[data-s=R] .isi', w), M: $('.meja', w) };
  const hit = s => ({ x: brg.filter(b => b.di === s && b.j === 'x').length, c: brg.filter(b => b.di === s && b.j === 'c').length }), berat = n => n.x * xv + n.c;
  const buat = (j, rumah) => { const e = document.createElementNS('http://www.w3.org/2000/svg', 'g'); e.setAttribute('class', 'brg');
    e.innerHTML = j === 'x' ? `<rect class="sorot" x="-23" y="-42" width="46" height="42" rx="4" fill="#d9a05b" stroke="#5b3a12" stroke-width="2"/><path d="M-23 -31H23" stroke="#5b3a12" stroke-width="1.5"/><path d="M-5 -42V-31H5V-42" fill="#f2d3a2" stroke="#5b3a12" stroke-width="1.2"/><text y="-9" text-anchor="middle" font-size="20" font-weight="800" fill="#2b1a05"></text>`
      : `<circle cy="-11.5" r="13" fill="transparent"/><circle class="sorot" cy="-11.5" r="11" fill="#f98a1d" stroke="#8a3d07" stroke-width="1.8"/><path d="M0 -22q6 -6 9 -1q-4 4 -9 1z" fill="#2f8f46"/><circle cx="-4" cy="-15" r="2.4" fill="#ffd0a0"/>`;
    const b = { j, di: rumah, rumah, e }; if (o.geser) pasangSeret(b); return b; };
  const susun = () => {
    for (const s of ['L', 'R']) { const X = brg.filter(b => b.di === s && b.j === 'x'), C = brg.filter(b => b.di === s && b.j === 'c'); let lebar = 264 - X.length * 49, atas = 0; if (lebar < 46) { lebar = 264; atas = X.length ? 43 : 0; }
      const per = Math.floor(lebar / 24), n = Math.min(per, C.length), mulai = atas ? 0 : X.length * 49, tot = atas ? Math.max(X.length * 49, n * 24) : mulai + n * 24;
      X.forEach((b, i) => { b.p = [-(atas ? X.length * 49 : tot) / 2 + i * 49 + 24.5, TALI]; }); C.forEach((b, i) => { b.p = [(atas ? -n * 12 : -tot / 2 + mulai) + (i % per) * 24 + 12, TALI - atas - Math.floor(i / per) * 22]; }); }
    for (const s of ['L', 'R']) { let x = s === 'L' ? 22 : 412, k = 0; const M = brg.filter(b => b.di === 'M' && b.rumah === s); M.filter(b => b.j === 'x').forEach(b => { b.p = [x + 25, 464]; x += 50; }); const per = Math.floor(((s === 'L' ? 392 : 782) - x) / 24); M.filter(b => b.j === 'c').forEach(b => { b.p = [x + 12 + (k % per) * 24, 466 - Math.floor(k / per) * 24]; k++; }); }
    brg.forEach(b => { if (b.e.parentNode !== wadah[b.di]) wadah[b.di].append(b.e); b.e.style.transform = `translate(${b.p[0]}px,${b.p[1]}px)`; if (b.j === 'x') $('text', b.e).textContent = isi ? xv : 'x';
      b.e.setAttribute('aria-label', `${b.j === 'x' ? 'Kardus' : 'Jeruk'} di ${{ L: 'piringan kiri', R: 'piringan kanan', M: 'meja' }[b.di]}`); });
    const L = hit('L'), R = hit('R'), d = berat(R) - berat(L), sud = d ? Math.sign(d) * Math.min(11, 2.5 + Math.abs(d) * .9) : 0, rad = sud * Math.PI / 180, dx = LG * Math.cos(rad), dy = LG * Math.sin(rad);
    $('.palang', w).style.transform = `rotate(${sud}deg)`; $('[data-s=L]', w).style.transform = `translate(${CX - dx}px,${CY - dy}px)`; $('[data-s=R]', w).style.transform = `translate(${CX + dx}px,${CY + dy}px)`;
    if (o.total) { $('[data-s=L] .tt', w).textContent = berat(L) + ' jeruk'; $('[data-s=R] .tt', w).textContent = berat(R) + ' jeruk'; }
    const mj = $('.mj', w); if (mj) mj.style.display = brg.some(b => b.di === 'M') ? 'none' : '';
    svg.setAttribute('aria-label', `Neraca ${d ? d < 0 ? 'miring ke kiri' : 'miring ke kanan' : 'seimbang'}. Kiri ${suku(L.x, L.c)}, kanan ${suku(R.x, R.c)}.`);
    if (o.ubah) o.ubah(L, R, d);
  };
  function pasangSeret(b) { let p = null; const e = b.e; e.setAttribute('data-geser', ''); e.setAttribute('role', 'button'); e.setAttribute('tabindex', '0');
    const pindah = () => { b.di = b.di === 'M' ? b.rumah : 'M'; susun(); };
    e.addEventListener('pointerdown', v => { if (v.button !== 0) return; v.preventDefault(); p = { x: v.clientX, y: v.clientY, s: svg.getScreenCTM().a, jauh: false }; e.setPointerCapture(v.pointerId); });
    e.addEventListener('pointermove', v => { if (!p) return; const dx = v.clientX - p.x, dy = v.clientY - p.y; if (!p.jauh && Math.hypot(dx, dy) < 6) return; p.jauh = true; e.classList.add('pegang'); e.style.transform = `translate(${b.p[0] + dx / p.s}px,${b.p[1] + dy / p.s}px)`; });
    e.addEventListener('pointerup', v => { if (!p) return; const jauh = p.jauh; p = null; e.classList.remove('pegang'); if (!jauh) { pindah(); return; }
      const t = new DOMPoint(v.clientX, v.clientY).matrixTransform(svg.getScreenCTM().inverse()); b.di = t.y > 345 ? 'M' : t.x < CX ? 'L' : 'R'; susun(); });
    e.addEventListener('pointercancel', () => { p = null; e.classList.remove('pegang'); susun(); });
    e.addEventListener('keydown', v => { if (v.key === 'Enter' || v.key === ' ') { v.preventDefault(); pindah(); e.focus(); } }); }
  const atur = (L, R, x = xv, buka = !!o.isi) => { xv = x; isi = buka; brg.forEach(b => b.e.remove()); brg = []; [['L', L], ['R', R]].forEach(([s, n]) => { for (let i = 0; i < n.x; i++) brg.push(buat('x', s)); for (let i = 0; i < n.c; i++) brg.push(buat('c', s)); }); susun(); };
  atur(o.L, o.R);
  return { atur, setX(x) { xv = x; susun(); }, buka() { isi = true; brg.forEach(b => { if (b.j === 'x') $('text', b.e).textContent = xv; }); } };
}
/* Neraca beserta persamaannya yang berubah langsung di atas piringan. */
function neracaPersamaan(w, o) {
  w.innerHTML = '<p class="pers" aria-live="polite"><span></span><b></b><span></span></p><div class="svg"></div>' + (o.cap ? `<p class="cap">${o.cap}</p>` : '');
  const p = $('.pers', w), [k, t, n] = p.children;
  return papanNeraca($('.svg', w), { ...o, ubah(L, R, d) { k.textContent = suku(L.x, L.c); n.textContent = suku(R.x, R.c); t.textContent = d ? '≠' : '='; p.classList.toggle('miring', !!d); if (o.ubah) o.ubah(L, R, d); } });
}
/* Persamaan ditulis bertahap, tanda = selalu lurus. baris: [tampil mulai langkah ke-, ruas kiri, ruas kanan, jenis, operasi]
   jenis 'asal' = baris merah yang menunjukkan asal-usul baris berikutnya; '✓' = pemeriksaan. */
const tulisBaris = baris => `<div class="papan-p${baris.length > 8 ? ' rapat' : ''}">${baris.map((b, i) => { const j = b[3], kls = j === 'asal' ? ' asal' : j === '✓' ? ' cek' : i === baris.length - 1 && i ? ' akhir' : '', op = k => b[4] ? `<span class="op ${k}">${b[4]}</span>` : `<span class="${k}"></span>`; return `${op('kr')}<span class="ki${kls}">${b[1]}</span><span class="${kls}">${j === '✓' ? '✓' : '='}</span><span class="ka${kls}">${b[2]}</span>${op('kn')}`; }).join('')}</div>`;
function papanPersamaan(baris, cap) { return k => tulisBaris(baris.filter(b => k >= b[0])) + (cap ? `<p class="cap" style="margin-top:auto">${cap}</p>` : ''); }

/* ===================== PAPAN PADA BIDANG KARTESIUS ===================== */
/* ---------- Papan translasi: bangun hijau bisa digeser. o = { P, nama, a, b, batas:[amin,amax,bmin,bmax], garis, onGeser } ---------- */
function papanGeser(w, o) {
  const { P, nama } = o, [r1, r2, r3, r4] = o.batas, garis = P.length === 2; let a = o.a || 0, b = o.b || 0, H;
  const ujung = h => { const [[x1, y1], [x2, y2]] = P, dx = x2 - x1, dy = y2 - y1; return [[x1 - 9 * dx, y1 - 9 * dy], [x2 + 9 * dx, y2 + 9 * dy]].map(([x, y]) => [h.X(x), h.Y(y)]); };
  const ruas = (h, gaya, kls = '') => { const [p, q] = ujung(h); return `<line class="${kls}" x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" style="${gaya}"/>`; };
  const svg = bidang(h => { H = h; const id = 'kl' + NSVG;
    return `<defs><clipPath id="${id}"><rect x="${h.X(BIDANG.xmin)}" y="${h.Y(BIDANG.ymax)}" width="${h.u * (BIDANG.xmax - BIDANG.xmin)}" height="${h.u * (BIDANG.ymax - BIDANG.ymin)}"/></clipPath></defs><g clip-path="url(#${id})">`
      + (garis ? ruas(h, 'stroke:currentColor;stroke-opacity:.6;stroke-width:2.5') : P.length > 2 ? `<polygon points="${pts(h, P)}" style="fill:var(--line);fill-opacity:.45;stroke:currentColor;stroke-opacity:.6;stroke-width:2;stroke-dasharray:5 4"/>` : '')
      + P.map(([x, y]) => `<line class="pn" x1="${h.X(x)}" y1="${h.Y(y)}" style="stroke:var(--gold);stroke-width:2.2;stroke-dasharray:4 3" marker-end="${h.mk}"/>`).join('')
      + P.map(([x, y], i) => titik(h, x, y, nama[i], 'var(--soft)')).join('')
      + `<g class="bay" aria-label="Bayangan ${nama.join('')}. Geser dengan tombol panah.">`
      + (garis ? ruas(h, 'stroke:transparent;stroke-width:30') + ruas(h, 'stroke:var(--acc);stroke-width:3.5', 'sorot') : P.length > 2 ? `<polygon class="sorot" points="${pts(h, P)}" style="fill:var(--acc);fill-opacity:.4" stroke="var(--acc)" stroke-width="3"/>` : '')
      + P.map(([x, y], i) => titik(h, x, y, nama[i] + '′')).join('') + '</g></g>'; }, 'Bidang Kartesius dengan bangun yang bisa digeser');
  w.innerHTML = svg + (o.cap ? `<p class="cap">${o.cap}</p>` : '');
  const s = $('svg', w), bay = $('.bay', w), pn = $$('.pn', w);
  const set = (x, y) => { a = jepit(x, r1, r2); b = jepit(y, r3, r4); bay.style.transform = `translate(${a * H.u}px,${-b * H.u}px)`;
    bay.classList.toggle('nol', !a && !b); pn.forEach((l, i) => { l.setAttribute('x2', H.X(P[i][0] + a)); l.setAttribute('y2', H.Y(P[i][1] + b)); l.style.display = a || b ? '' : 'none'; }); };
  seret(bay, s, H.u, () => [a, b], (x, y) => { const p = a, q = b; set(x, y); if ((p !== a || q !== b) && o.onGeser) o.onGeser(a, b); });
  set(a, b); return { set };
}
/* Papan tebakan: penanda "?" digeser ke posisi tebakan, lalu P′ berjalan dari P saat tebakan dicek. */
function papanTebak(w, [px, py], api) {
  const PARKIR = [-9, -7]; let H, g = PARKIR, v = { a: 0, b: 0 }, buka = false;
  w.innerHTML = bidang(h => { H = h; return `<line class="pn" x1="${h.X(px)}" y1="${h.Y(py)}" style="stroke:var(--gold);stroke-width:2.5;stroke-dasharray:5 4" marker-end="${h.mk}"/>` + titik(h, px, py, 'P', 'var(--soft)')
    + `<g class="bay bn">${titik(h, px, py, 'P′')}</g><g class="bay tk" aria-label="Penanda tebakan. Geser dengan tombol panah."><circle class="sorot" cx="${h.X(px)}" cy="${h.Y(py)}" r="14" style="fill:var(--gold);fill-opacity:.85" stroke="var(--ink)" stroke-width="2"/><text class="nm" x="${h.X(px)}" y="${h.Y(py) + 6}" text-anchor="middle" font-weight="800" style="fill:#1b2430">?</text></g>`; }, 'Bidang Kartesius dengan titik P dan penanda tebakan');
  const s = $('svg', w), tk = $('.tk', w), bn = $('.bn', w), pn = $('.pn', w), di = (e, a, b) => { e.style.transform = `translate(${a * H.u}px,${-b * H.u}px)`; };
  const taruh = () => di(tk, g[0] - px, g[1] - py);
  seret(tk, s, H.u, () => g, (x, y) => { if (buka) return; const n = [jepit(x, BIDANG.xmin, BIDANG.xmax), jepit(y, BIDANG.ymin, BIDANG.ymax)]; if (n[0] === g[0] && n[1] === g[1]) return; g = n; taruh(); api.tebakan(...g); });
  taruh();
  return { tandai(n) { g = n ? [jepit(n[0], BIDANG.xmin, BIDANG.xmax), jepit(n[1], BIDANG.ymin, BIDANG.ymax)] : PARKIR; taruh(); },
    perbarui(n, b) { v = n; const baru = b && !buka; buka = b; bn.style.display = pn.style.display = b ? '' : 'none'; tk.style.opacity = b ? .45 : 1;
      pn.setAttribute('x2', H.X(px + v.a)); pn.setAttribute('y2', H.Y(py + v.b)); if (baru) { bn.classList.remove('jalan'); di(bn, 0, 0); void bn.getBoundingClientRect(); bn.classList.add('jalan'); } di(bn, b ? v.a : 0, b ? v.b : 0); } };
}
/* Papan dua titik untuk slide studi kasus: titik yang diketahui bisa digeser. */
function papanTitik(w, geser) {
  let H, r = null; w.innerHTML = bidang(h => { H = h; return `<line class="pn" style="stroke:var(--gold);stroke-width:2.5;stroke-dasharray:5 4" marker-end="${h.mk}"/>` + ['P', 'P′'].map((n, i) => `<g class="bay" aria-label="Titik ${n}. Geser dengan tombol panah."><circle class="kena" cx="${h.X(0)}" cy="${h.Y(0)}" r="20"/>${titik(h, 0, 0, n, i ? 'var(--acc)' : 'var(--soft)').replace('<circle', '<circle class="sorot"')}</g>`).join(''); }, 'Bidang Kartesius dengan titik yang bisa digeser');
  const s = $('svg', w), g = $$('.bay', w), pn = $('.pn', w), pos = i => i ? [r.xx, r.yy] : [r.x, r.y]; let boleh = [false, false];
  g.forEach((e, i) => seret(e, s, H.u, () => pos(i), (x, y) => { if (boleh[i]) geser(i, jepit(x, BIDANG.xmin, BIDANG.xmax), jepit(y, BIDANG.ymin, BIDANG.ymax)); }));
  return { gambar(n, tampak, bisa) { r = n; boleh = bisa; g.forEach((e, i) => { const ok = r && tampak[i]; e.style.display = ok ? '' : 'none'; e.style.cursor = bisa[i] ? '' : 'default'; if (ok) { const [x, y] = pos(i); e.style.transform = `translate(${x * H.u}px,${-y * H.u}px)`; } });
    const ada = r && tampak[0] && tampak[1] && (r.a || r.b); pn.style.display = ada ? '' : 'none'; if (ada) { pn.setAttribute('x1', H.X(r.x)); pn.setAttribute('y1', H.Y(r.y)); pn.setAttribute('x2', H.X(r.xx)); pn.setAttribute('y2', H.Y(r.yy)); } } };
}
