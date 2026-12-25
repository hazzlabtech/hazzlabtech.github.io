/* @file: mesin/ptlsv.js. Jenis slide untuk pertidaksamaan linear satu variabel.
   Dimuat sesudah gambar.js dan sebelum isi.js, hanya oleh materi yang memakainya.
   Slide 'garisbilangan': s.soal[] = {n, bentuk: [{t, op, k}], tanya, a}. Murid memilih bulatan (penuh/kosong) dan arah (kiri/kanan), lalu memeriksa.
   Slide 'sifatpt': s.soal[] = {n, kiri, kanan, tanya, a}. Dua bilangan kiri < kanan; kedua ruas dikenai operasi yang sama dan tanda hasilnya dibandingkan.
   Slide 'ujinilai': s.soal[] = {n, A, B, C, op, tanya, a}. Pertidaksamaan A·x + B op C; murid mencoba nilai x lalu menyelesaikannya.
   Slide 'batas': s.soal[] = {n, tetap, per, batas, op, min, max, langkah, rupiah, nama, tanya, a}. tetap + per × n op batas; murid mencari n terbesar/terkecil.
   op ditulis '<', '>', '<=', '>='. */
'use strict';
const WT = { acc: 'var(--acc)', ink: 'var(--ink)', biru: '#3c8dbc', jingga: '#e07b39', hijau: '#4c9a2a', merah: '#c2410c' };
const SIMT = { '<': '<', '>': '>', '<=': '≤', '>=': '≥' };
const BALIKT = { '<': '>', '>': '<', '<=': '>=', '>=': '<=' };
const ujiT = (v, op, k) => op === '<' ? v < k : op === '>' ? v > k : op === '<=' ? v <= k : v >= k;
const fmtT = v => (v < 0 ? '−' : '') + String(Math.abs(Math.round(v * 100) / 100)).replace('.', ',');
const rpT = v => 'Rp' + String(v).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const pilihanT = s => `<div class="chips" role="group" aria-label="Pilih percobaan">${s.soal.map((q, i) => `<button type="button" class="chip" data-q="${i}" aria-pressed="${!i}">${q.n}</button>`).join('')}</div>`;
const kerangkaT = (s, panel) => kpl(s) + pilihanT(s) + `<div class="gk rl w1 gf"><div class="kartu layar"><div class="vw" style="flex:1;display:flex;align-items:center;justify-content:center;padding:.4em;overflow:hidden"></div></div><div class="sisi" style="gap:.4em"><p class="lead rt"></p>${panel}<div class="umpan" hidden aria-live="polite"></div></div></div>`;
const selesaiT = (s, U, q, catat) => { umpan(U, 'info', 'Temuan.', q.a); if (!(q.n in catat)) { catat[q.n] = true; poin(s.id, s.judul, true); } };
/* Garis bilangan sebagai potongan SVG. o = {min, max, y, x0, x1, op, k, warna, titik: [[v, warna]], label}. */
function garisT(o) {
  const { min = -8, max = 8, y = 200, x0 = 40, x1 = 560 } = o, X = v => x0 + (v - min) * (x1 - x0) / (max - min), langkah = max - min > 20 ? 5 : max - min > 12 ? 2 : 1;
  let g = `<path d="M${x0 - 20} ${y}H${x1 + 20}" stroke="${WT.ink}" stroke-width="3"/><path d="M${x1 + 20} ${y}l-12 -7v14z M${x0 - 20} ${y}l12 -7v14z" fill="${WT.ink}"/>`;
  for (let v = Math.ceil(min); v <= max; v++) { const besar = v % langkah === 0; g += `<path d="M${X(v)} ${y - (besar ? 9 : 5)}V${y + (besar ? 9 : 5)}" stroke="${WT.ink}" stroke-width="2"/>`; if (besar) g += `<text x="${X(v)}" y="${y + 32}" text-anchor="middle" font-size="18" font-weight="700" fill="${WT.ink}">${fmtT(v)}</text>`; }
  if (o.op) { const w = o.warna || WT.biru, ke = o.op[0] === '<' ? x0 - 20 : x1 + 20, xk = X(o.k);
    g += `<path d="M${xk} ${y - 22}H${ke}" stroke="${w}" stroke-width="7"/><path d="M${ke} ${y - 22}l${ke < xk ? 16 : -16} -10v20z" fill="${w}"/><circle cx="${xk}" cy="${y - 22}" r="11" fill="${o.op.length === 2 ? w : '#fff'}" stroke="${w}" stroke-width="4"/>`; }
  (o.titik || []).forEach(([v, w]) => { g += `<circle cx="${X(v)}" cy="${y}" r="9" fill="${w}" stroke="#fff" stroke-width="2"/>`; });
  if (o.label) g += `<text x="${(x0 + x1) / 2}" y="${y - 54}" text-anchor="middle" font-size="24" font-weight="800" fill="${o.warna || WT.biru}">${o.label}</text>`;
  return g;
}
/* Untuk slide langkah: garis bilangan dengan judul. */
function garisSVG(op, k, judul, label) { return `<svg viewBox="0 0 600 300" role="img" aria-label="${judul}"><text x="300" y="40" text-anchor="middle" font-size="22" font-weight="800" fill="${WT.ink}">${judul}</text>${garisT({ op, k, y: 190, label })}</svg>`; }
function rumusT(baris, judul) { return `<svg viewBox="0 0 560 420" role="img" aria-label="${judul}"><text x="280" y="40" text-anchor="middle" font-size="22" font-weight="800" fill="${WT.ink}">${judul}</text>${baris.map((t, i) => `<text x="280" y="${110 + i * 70}" text-anchor="middle" font-size="${i === baris.length - 1 ? 34 : 28}" font-weight="800" fill="${i === baris.length - 1 ? WT.acc : WT.ink}">${t}</text>`).join('')}</svg>`; }
const TIPE_PTLSV = {
  garisbilangan(s, el) {
    el.innerHTML = kerangkaT(s, `<div class="aksi nn" role="group" aria-label="Pilih pertidaksamaan" style="gap:.3em;font-size:.85em"></div><div class="aksi" style="gap:.3em"><button type="button" class="btn o s" data-p="1">● penuh</button><button type="button" class="btn o s" data-p="0">○ kosong</button><button type="button" class="btn o s" data-r="kiri">← kiri</button><button type="button" class="btn o s" data-r="kanan">kanan →</button><button type="button" class="btn s" data-m>Periksa</button></div><div class="kartu hs" style="padding:.35em .7em;line-height:1.45"></div>`);
    const V = $('.vw', el), HS = $('.hs', el), U = $('.umpan', el); let q, k, penuh, arah, hasil, benar; const catat = {};
    const gambar = () => {
      const b = q.bentuk[k], op = penuh === null || !arah ? null : (arah === 'kiri' ? '<' : '>') + (penuh ? '=' : '');
      V.innerHTML = `<svg viewBox="0 0 600 320" role="img" aria-label="Garis bilangan untuk ${b.t}"><text x="300" y="60" text-anchor="middle" font-size="30" font-weight="800" fill="${WT.ink}">${b.t}</text>${garisT({ op, k: b.k, y: 210, warna: hasil === false ? WT.merah : hasil ? WT.hijau : WT.biru, titik: op ? [] : [[b.k, WT.jingga]] })}</svg>`;
      HS.innerHTML = hasil === false ? `<span style="color:var(--bad,#c2410c)">Belum tepat. ${penuh !== (b.op.length === 2) ? 'Apakah ' + fmtT(b.k) + ' ikut?' : 'Periksa arahnya.'}</span>` : hasil ? `<b style="color:#4c9a2a">Tepat: ${b.op.length === 2 ? 'penuh, ' + fmtT(b.k) + ' ikut' : 'kosong, ' + fmtT(b.k) + ' tidak ikut'}.</b>` : `Pilih bulatan dan arah, lalu periksa.`;
      $$('[data-p]', el).forEach(t => t.setAttribute('aria-pressed', penuh !== null && +t.dataset.p === +penuh));
      $$('[data-r]', el).forEach(t => t.setAttribute('aria-pressed', t.dataset.r === arah));
      $$('[data-k]', el).forEach(t => { t.setAttribute('aria-pressed', +t.dataset.k === k); t.textContent = (benar.has(+t.dataset.k) ? '✓ ' : '') + q.bentuk[+t.dataset.k].t; });
      $('[data-m]', el).disabled = penuh === null || !arah;
      if (benar.size >= q.bentuk.length) selesaiT(s, U, q, catat); else U.hidden = true;
    };
    const ke = j => { k = j; penuh = null; arah = null; hasil = null; gambar(); };
    const pilih = i => { q = s.soal[i]; benar = new Set(); $('.rt', el).innerHTML = q.tanya;
      $('.nn', el).innerHTML = q.bentuk.map((b, j) => `<button type="button" class="chip" data-k="${j}" aria-pressed="false">${b.t}</button>`).join('');
      $$('[data-k]', el).forEach(t => t.onclick = () => ke(+t.dataset.k));
      $$('[data-q]', el).forEach(t => t.setAttribute('aria-pressed', +t.dataset.q === i)); ke(0); };
    $$('[data-p]', el).forEach(t => t.onclick = () => { penuh = t.dataset.p === '1'; hasil = null; gambar(); });
    $$('[data-r]', el).forEach(t => t.onclick = () => { arah = t.dataset.r; hasil = null; gambar(); });
    $('[data-m]', el).onclick = () => { const b = q.bentuk[k]; hasil = penuh === (b.op.length === 2) && arah === (b.op[0] === '<' ? 'kiri' : 'kanan'); if (hasil) benar.add(k); gambar(); };
    $$('[data-q]', el).forEach(t => t.onclick = () => pilih(+t.dataset.q)); pilih(0);
  },
  sifatpt(s, el) {
    const OPS = [['+', 3, '+ 3'], ['-', 4, '− 4'], ['*', 2, '× 2'], ['/', 2, ': 2'], ['*', -1, '× (−1)'], ['*', -2, '× (−2)']];
    el.innerHTML = kerangkaT(s, `<div class="aksi" role="group" aria-label="Operasi pada kedua ruas" style="gap:.3em;font-size:.9em">${OPS.map((o, i) => `<button type="button" class="btn o s" data-o="${i}">${o[2]}</button>`).join('')}</div><div class="aksi"><button type="button" class="btn o" data-u aria-label="Ulang">↺ kembali ke awal</button></div><div class="kartu hs" style="padding:.35em .7em;line-height:1.45"></div>`);
    const V = $('.vw', el), HS = $('.hs', el), U = $('.umpan', el); let q, o, dicoba; const catat = {};
    const kenai = (v, op) => op[0] === '+' ? v + op[1] : op[0] === '-' ? v - op[1] : op[0] === '*' ? v * op[1] : v / op[1];
    const gambar = () => {
      const a2 = o === null ? q.kiri : kenai(q.kiri, OPS[o]), b2 = o === null ? q.kanan : kenai(q.kanan, OPS[o]), tanda = a2 < b2 ? '<' : '>', balik = tanda === '>';
      const lo = Math.floor(Math.min(q.kiri, q.kanan, a2, b2) - 2), hi = Math.ceil(Math.max(q.kiri, q.kanan, a2, b2) + 2);
      V.innerHTML = `<svg viewBox="0 0 600 340" role="img" aria-label="Dua bilangan pada garis bilangan">
        <text x="300" y="50" text-anchor="middle" font-size="30" font-weight="800" fill="${WT.ink}">${fmtT(q.kiri)} &lt; ${fmtT(q.kanan)}</text>
        ${o === null ? '' : `<text x="300" y="100" text-anchor="middle" font-size="30" font-weight="800" fill="${balik ? WT.merah : WT.hijau}">${fmtT(a2)} ${tanda === '<' ? '&lt;' : '&gt;'} ${fmtT(b2)}</text>`}
        ${garisT({ min: lo, max: hi, y: 230, titik: [[a2, WT.biru], [b2, WT.jingga]] })}
        <text x="300" y="320" text-anchor="middle" font-size="18" fill="${WT.ink}">biru: ruas kiri, jingga: ruas kanan</text></svg>`;
      HS.innerHTML = o === null ? 'Kenai kedua ruas dengan operasi yang sama. Apakah tandanya tetap?' : `<p style="margin:0">(${fmtT(q.kiri)}) ${OPS[o][2]} = ${fmtT(a2)}, (${fmtT(q.kanan)}) ${OPS[o][2]} = ${fmtT(b2)}</p><p style="margin:0;font-weight:800;color:${balik ? '#c2410c' : '#4c9a2a'}">Tanda ${balik ? 'berbalik menjadi >' : 'tetap <'}</p>`;
      $$('[data-o]', el).forEach(t => t.setAttribute('aria-pressed', +t.dataset.o === o));
      const neg = [...dicoba].some(i => OPS[i][0] === '*' && OPS[i][1] < 0), pos = [...dicoba].filter(i => !(OPS[i][0] === '*' && OPS[i][1] < 0)).length;
      if (neg && pos >= 2) selesaiT(s, U, q, catat); else U.hidden = true;
    };
    const pilih = i => { q = s.soal[i]; o = null; dicoba = new Set(); $('.rt', el).innerHTML = q.tanya; $$('[data-q]', el).forEach(t => t.setAttribute('aria-pressed', +t.dataset.q === i)); gambar(); };
    $$('[data-o]', el).forEach(t => t.onclick = () => { o = +t.dataset.o; dicoba.add(o); gambar(); });
    $('[data-u]', el).onclick = () => { o = null; gambar(); };
    $$('[data-q]', el).forEach(t => t.onclick = () => pilih(+t.dataset.q)); pilih(0);
  },
  ujinilai(s, el) {
    el.innerHTML = kerangkaT(s, `<div class="aksi" data-st></div><div class="aksi"><button type="button" class="btn" data-m></button><button type="button" class="btn o" data-u aria-label="Ulang">↺</button></div><div class="kartu hs" style="padding:.35em .7em;line-height:1.45"></div>`);
    const V = $('.vw', el), HS = $('.hs', el), U = $('.umpan', el), ST = $('[data-st]', el); let q, x, uji, tahap; const catat = {};
    const ruasKiri = () => `${q.A === 1 ? '' : q.A === -1 ? '−' : fmtT(q.A)}x ${q.B < 0 ? '−' : '+'} ${fmtT(Math.abs(q.B))}`;
    const gambar = () => {
      const val = q.A * x + q.B, ok = ujiT(val, q.op, q.C), k = (q.C - q.B) / q.A, opH = q.A < 0 ? BALIKT[q.op] : q.op;
      V.innerHTML = `<svg viewBox="0 0 600 340" role="img" aria-label="Menguji nilai x pada ${ruasKiri()} ${SIMT[q.op]} ${q.C}">
        <text x="300" y="50" text-anchor="middle" font-size="30" font-weight="800" fill="${WT.ink}">${ruasKiri()} ${SIMT[q.op]} ${fmtT(q.C)}</text>
        ${garisT({ y: 240, op: tahap ? opH : null, k, warna: WT.hijau, label: tahap ? `x ${SIMT[opH]} ${fmtT(k)}` : '', titik: [...uji].map(([v, b]) => [v, b ? WT.hijau : WT.merah]) })}
        <text x="300" y="320" text-anchor="middle" font-size="18" fill="${WT.ink}">hijau: memenuhi, merah: tidak memenuhi</text></svg>`;
      HS.innerHTML = tahap ? `<p style="margin:0">${ruasKiri()} ${SIMT[q.op]} ${fmtT(q.C)}</p><p style="margin:0">${fmtT(q.A)}x ${SIMT[q.op]} ${fmtT(q.C - q.B)}</p><p style="margin:0;font-weight:800;color:var(--acc)">x ${SIMT[opH]} ${fmtT(k)}${q.A < 0 ? ' <span style="font-weight:400">(dibagi bilangan negatif, tanda berbalik)</span>' : ''}</p>`
        : `<p style="margin:0">x = ${fmtT(x)}: ${fmtT(q.A)} × (${fmtT(x)}) ${q.B < 0 ? '−' : '+'} ${fmtT(Math.abs(q.B))} = <b>${fmtT(val)}</b></p><p style="margin:0;font-weight:800;color:${ok ? '#4c9a2a' : '#c2410c'}">${fmtT(val)} ${SIMT[q.op]} ${fmtT(q.C)}? ${ok ? 'benar, memenuhi' : 'salah, tidak memenuhi'}</p>`;
      $('[data-m]', el).textContent = tahap ? 'Kembali mencoba' : 'Selesaikan dengan sifat';
      if (tahap && uji.size >= 4) selesaiT(s, U, q, catat); else U.hidden = true;
    };
    const atur = () => { ST.innerHTML = `<span class="soft">coba x =</span><button type="button" class="btn o s" data-a="-">−</button><b style="min-width:2em;text-align:center">${fmtT(x)}</b><button type="button" class="btn o s" data-a="+">+</button><button type="button" class="btn o s" data-t>Uji</button>`;
      $$('[data-a]', el).forEach(t => t.onclick = () => { x = Math.max(-8, Math.min(8, x + (t.dataset.a === '+' ? 1 : -1))); atur(); gambar(); });
      $('[data-t]', el).onclick = () => { uji.set(x, ujiT(q.A * x + q.B, q.op, q.C)); tahap = 0; gambar(); }; };
    const pilih = i => { q = s.soal[i]; x = 0; uji = new Map(); tahap = 0; $('.rt', el).innerHTML = q.tanya; $$('[data-q]', el).forEach(t => t.setAttribute('aria-pressed', +t.dataset.q === i)); atur(); gambar(); };
    $('[data-m]', el).onclick = () => { tahap = tahap ? 0 : 1; gambar(); };
    $('[data-u]', el).onclick = () => pilih(s.soal.indexOf(q));
    $$('[data-q]', el).forEach(t => t.onclick = () => pilih(+t.dataset.q)); pilih(0);
  },
  batas(s, el) {
    el.innerHTML = kerangkaT(s, `<div class="aksi" data-st></div><div class="kartu hs" style="padding:.35em .7em;line-height:1.45"></div>`);
    const V = $('.vw', el), HS = $('.hs', el), U = $('.umpan', el), ST = $('[data-st]', el); let q, n, dicoba; const catat = {};
    const tulis = v => q.rupiah ? rpT(v) : fmtT(v);
    const ujung = () => { for (let m = q.min; m <= q.max; m++) if (q.op[0] === '<' ? !ujiT(q.tetap + q.per * (m + 1), q.op, q.batas) && ujiT(q.tetap + q.per * m, q.op, q.batas) : ujiT(q.tetap + q.per * m, q.op, q.batas)) return m; return q.max; };
    const gambar = () => {
      const tot = q.tetap + q.per * n, ok = ujiT(tot, q.op, q.batas), puncak = Math.max(q.batas, q.tetap + q.per * q.max) * 1.08, H = 270, y0 = 320, sk = H / puncak;
      const hT = q.tetap * sk, hP = q.per * n * sk, yb = y0 - q.batas * sk;
      V.innerHTML = `<svg viewBox="0 0 600 380" role="img" aria-label="Jumlah dibanding batas">
        <rect x="200" y="${y0 - hT}" width="160" height="${hT}" fill="${WT.biru}" fill-opacity=".8"/><rect x="200" y="${y0 - hT - hP}" width="160" height="${hP}" fill="${ok ? WT.hijau : WT.merah}" fill-opacity=".8"/>
        <path d="M80 ${yb}H520" stroke="${WT.ink}" stroke-width="3" stroke-dasharray="10 6"/><text x="520" y="${yb - 10}" text-anchor="end" font-size="20" font-weight="800" fill="${WT.ink}">batas ${tulis(q.batas)}</text>
        <path d="M60 ${y0}H540" stroke="${WT.ink}" stroke-width="3"/>
        <text x="380" y="${y0 - hT / 2 + 6}" font-size="17" fill="${WT.ink}">tetap ${tulis(q.tetap)}</text>
        ${n ? `<text x="380" y="${y0 - hT - hP / 2 + 6}" font-size="17" fill="${WT.ink}">${n} × ${tulis(q.per)}</text>` : ''}
        <text x="280" y="${Math.min(y0 - hT - hP, yb) - 16}" text-anchor="middle" font-size="24" font-weight="800" fill="${ok ? WT.hijau : WT.merah}">${tulis(tot)}</text>
        <text x="300" y="${y0 + 36}" text-anchor="middle" font-size="20" font-weight="800" fill="${WT.ink}">${q.nama} = ${n}</text></svg>`;
      HS.innerHTML = `<p style="margin:0">${tulis(q.tetap)} + ${tulis(q.per)} × ${n} = <b>${tulis(tot)}</b></p><p style="margin:0;font-weight:800;color:${ok ? '#4c9a2a' : '#c2410c'}">${tulis(tot)} ${SIMT[q.op]} ${tulis(q.batas)}? ${ok ? 'ya, memenuhi' : 'tidak memenuhi'}</p>`;
      dicoba.add(n);
      const u = ujung(), lewat = q.op[0] === '<' ? u + 1 : u - 1;
      if (dicoba.has(u) && dicoba.has(lewat)) selesaiT(s, U, q, catat); else U.hidden = true;
    };
    const atur = () => { const l = q.langkah || 1; ST.innerHTML = `<span class="soft">${q.nama}</span>${l > 1 ? `<button type="button" class="btn o s" data-a="-${l}">−${l}</button>` : ''}<button type="button" class="btn o s" data-a="-1">−1</button><b style="min-width:2em;text-align:center">${n}</b><button type="button" class="btn o s" data-a="1">+1</button>${l > 1 ? `<button type="button" class="btn o s" data-a="${l}">+${l}</button>` : ''}`;
      $$('[data-a]', el).forEach(t => t.onclick = () => { n = Math.max(q.min, Math.min(q.max, n + +t.dataset.a)); atur(); gambar(); }); };
    const pilih = i => { q = s.soal[i]; n = q.mulai ?? q.min; dicoba = new Set(); $('.rt', el).innerHTML = q.tanya; $$('[data-q]', el).forEach(t => t.setAttribute('aria-pressed', +t.dataset.q === i)); atur(); gambar(); };
    $$('[data-q]', el).forEach(t => t.onclick = () => pilih(+t.dataset.q)); pilih(0);
  }
};
