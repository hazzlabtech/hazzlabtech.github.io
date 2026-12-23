/* @file: mesin/spldv.js. Jenis slide untuk persamaan dan sistem persamaan linear dua variabel.
   Dimuat sesudah gambar.js dan sebelum isi.js, hanya oleh materi yang memakainya.
   Persamaan ditulis sebagai [a, b, c] yang berarti ax + by = c.
   Slide 'pldv': s.soal[] = {n, g: [a, b, c], R: [xmin, xmax, ymin, ymax], cacah (hanya bilangan cacah yang masuk akal), minimal (titik benar sebelum garis boleh dibuka, bawaan 3), tanya, a}.
     Murid mengetuk titik pada bidang. Setiap titik diperiksa dengan substitusi.
   Slide 'potong': s.soal[] = {n, g1, g2, R, geser (garis 2 boleh digeser), tanya, a}. Murid mengetuk titik potong yang ditebak,
     atau menekan "Tidak ada titik potong" / "Tak hingga banyak".
   Slide 'eliminasi': s.soal[] = {n, p1, p2, tanya, a}. Murid mengalikan tiap persamaan, lalu menjumlahkan atau mengurangkan. */
'use strict';
/* 2, -1, 3 -> "2x − y = 3" */
function pers(a, b, c, vx = 'x', vy = 'y') {
  const s = (k, v, awal) => k === 0 ? '' : (k < 0 ? (awal ? '−' : ' − ') : (awal ? '' : ' + ')) + (Math.abs(k) === 1 ? '' : Math.abs(k)) + v;
  const kiri = (s(a, vx, true) + s(b, vy, !a)) || '0';
  return `${kiri} = ${tanda(c)}`;
}
const cocok = (g, x, y) => g[0] * x + g[1] * y === g[2];
const kali = (k, v) => { const w = v < 0 ? '(' + tanda(v) + ')' : tanda(v); return k === 1 ? w : `${k < 0 ? '(' + tanda(k) + ')' : k} × ${w}`; };
/* Substitusi yang ditulis lengkap: "3 × 2 + 2 × 3 = 12". */
const subst = (g, x, y) => `${kali(g[0], x)} ${g[1] < 0 ? '−' : '+'} ${kali(Math.abs(g[1]), y)} = ${tanda(g[0] * x + g[1] * y)}`;
/* Jenis sistem: 'satu' (berpotongan), 'sejajar', 'berimpit'. */
function jenisSistem(g1, g2) {
  const D = g1[0] * g2[1] - g1[1] * g2[0];
  if (D) return { jenis: 'satu', x: (g1[2] * g2[1] - g1[1] * g2[2]) / D, y: (g1[0] * g2[2] - g1[2] * g2[0]) / D };
  return { jenis: g1[0] * g2[2] === g2[0] * g1[2] && g1[1] * g2[2] === g2[1] * g1[2] ? 'berimpit' : 'sejajar' };
}
const WG = ['var(--acc)', 'var(--gold)', 'var(--bad, #c2410c)'];
/* Bidang Kartesius dengan rentang R. o.garis = [[a, b, c, warna, label], ...], o.titik = [[x, y, warna, label], ...]. */
function bidangSL(R, o = {}) {
  const [x0, x1, y0, y1] = R, W = 460, H = 400, L = 34, T = 12, pw = W - L - 14, ph = H - T - 30, sx = pw / (x1 - x0), sy = ph / (y1 - y0);
  const X = x => L + (x - x0) * sx, Y = y => T + (y1 - y) * sy, lk = (x1 - x0) > 14 ? (x1 - x0) > 28 ? 5 : 2 : 1, ly = (y1 - y0) > 14 ? (y1 - y0) > 28 ? 5 : 2 : 1, id = 'sl' + (++NSVG);
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${o.aria || 'Bidang Kartesius'}" style="width:100%;height:100%;touch-action:manipulation"><defs><clipPath id="${id}"><rect x="${L}" y="${T}" width="${pw}" height="${ph}"/></clipPath></defs><rect x="${L}" y="${T}" width="${pw}" height="${ph}" fill="var(--card)"/>`;
  for (let x = x0; x <= x1; x++) s += `<path d="M${X(x)} ${T}V${T + ph}" stroke="var(--line)"/>` + (x && x % lk === 0 ? `<text x="${X(x)}" y="${(y0 <= 0 && y1 >= 0 ? Y(0) : T + ph) + 17}" text-anchor="middle" style="font:700 14px var(--f)" fill="var(--soft)">${tanda(x)}</text>` : '');
  for (let y = y0; y <= y1; y++) s += `<path d="M${L} ${Y(y)}H${L + pw}" stroke="var(--line)"/>` + (y && y % ly === 0 ? `<text x="${(x0 <= 0 && x1 >= 0 ? X(0) : L) - 5}" y="${Y(y) + 5}" text-anchor="end" style="font:700 14px var(--f)" fill="var(--soft)">${tanda(y)}</text>` : '');
  if (y0 <= 0 && y1 >= 0) s += `<path d="M${L} ${Y(0)}H${L + pw}" stroke="var(--ink)" stroke-width="2.5"/>`;
  if (x0 <= 0 && x1 >= 0) s += `<path d="M${X(0)} ${T + ph}V${T}" stroke="var(--ink)" stroke-width="2.5"/>`;
  s += `<g clip-path="url(#${id})">`;
  (o.garis || []).forEach(([a, b, c, w, putus], i) => {
    const p = b ? [[x0 - 1, (c - a * (x0 - 1)) / b], [x1 + 1, (c - a * (x1 + 1)) / b]] : [[c / a, y0 - 1], [c / a, y1 + 1]];
    s += `<path d="M${X(p[0][0])} ${Y(p[0][1])}L${X(p[1][0])} ${Y(p[1][1])}" stroke="${w || WG[i]}" stroke-width="${putus ? 3 : 5}" stroke-linecap="round"${putus ? ' stroke-dasharray="10 8"' : ''}/>`;
  });
  s += '</g>';
  (o.titik || []).forEach(([x, y, w, l]) => s += `<circle cx="${X(x)}" cy="${Y(y)}" r="8" fill="${w || 'var(--acc)'}" stroke="var(--card)" stroke-width="2"/>` + (l ? `<text x="${X(x) + 12}" y="${Y(y) - 10}" style="font:800 15px var(--fd)" fill="var(--ink)" paint-order="stroke" stroke="var(--card)" stroke-width="4">${l}</text>` : ''));
  return s + '</svg>';
}
/* Titik kisi terdekat dari ketukan pada svg bidangSL. */
function ketukKisi(svg, R, e) {
  const [x0, x1, y0, y1] = R, L = 34, T = 12, pw = 460 - L - 14, ph = 400 - T - 30, t = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse());
  const x = Math.round(x0 + (t.x - L) / pw * (x1 - x0)), y = Math.round(y1 - (t.y - T) / ph * (y1 - y0));
  return x < x0 || x > x1 || y < y0 || y > y1 ? null : [x, y];
}
const chipSoal = s => `<div class="chips" role="group" aria-label="Pilih soal">${s.soal.map((q, i) => `<button type="button" class="chip" data-q="${i}" aria-pressed="${!i}">${i + 1}. ${q.n}</button>`).join('')}</div>`;

const TIPE_SPLDV = {
  pldv(s, el) {
    el.innerHTML = kpl(s) + chipSoal(s) + `<div class="gk rl w1 gf"><div class="kartu layar"><div class="svg"></div></div><div class="sisi"><p class="lead rt"></p>
      <p class="formula pe"></p><div class="aksi"><button type="button" class="btn" data-g disabled>Tampilkan garis</button><button type="button" class="btn o" data-u>↺ Kosongkan</button></div><div class="umpan" hidden aria-live="polite"></div>
      <div class="kartu tb" style="padding:.3em .6em"><b class="eb">Titik terakhir yang dicoba</b><ul class="dt" style="margin:.2em 0 0;padding-left:1.3em"></ul></div></div></div>`;
    const wad = $('.svg', el), U = $('.umpan', el); let q, st; const catat = {};
    const gambar = () => {
      const benar = st.coba.filter(c => c.ok), min = q.minimal || 3;
      wad.innerHTML = bidangSL(q.R, { garis: st.garis ? [[...q.g, 'var(--acc)', !!q.cacah]] : [], titik: st.coba.map(c => [c.x, c.y, c.ok ? 'var(--acc)' : c.neg ? 'var(--gold)' : 'var(--bad, #c2410c)']), aria: `Bidang untuk ${pers(...q.g)}` });
      $('svg', wad).onclick = e => { const k = ketukKisi($('svg', wad), q.R, e); if (k) coba(...k); };
      $('.dt', el).innerHTML = st.coba.length ? st.coba.slice(-4).map(c => `<li>(${tanda(c.x)}, ${tanda(c.y)}): ${subst(q.g, c.x, c.y)} ${c.ok ? '✓' : c.neg ? '✓, tetapi negatif' : `≠ ${tanda(q.g[2])}`}</li>`).join('') : '<li class="soft">Ketuk titik pada bidang.</li>';
      $('[data-g]', el).disabled = benar.length < min || st.garis;
      $('[data-g]', el).textContent = benar.length < min ? `Tampilkan garis (${benar.length}/${min})` : 'Tampilkan garis';
    };
    const coba = (x, y) => {
      if (st.coba.some(c => c.x === x && c.y === y)) return;
      const ok0 = cocok(q.g, x, y), neg = q.cacah && ok0 && (x < 0 || y < 0), ok = ok0 && !neg;
      st.coba.push({ x, y, ok, neg });
      if (ok) umpan(U, true, `(${tanda(x)}, ${tanda(y)}) penyelesaian.`, `Substitusi: ${subst(q.g, x, y)}.`);
      else if (neg) umpan(U, 'info', 'Memenuhi persamaan,', 'tetapi banyak barang tidak mungkin negatif. Dalam cerita ini titik itu tidak dipakai.');
      else umpan(U, false, `(${tanda(x)}, ${tanda(y)}) bukan penyelesaian.`, `${subst(q.g, x, y)}, bukan ${tanda(q.g[2])}.`);
      if (st.coba.filter(c => c.ok).length === (q.minimal || 3) && !(q.n in catat)) { catat[q.n] = true; poin(s.id, s.judul, true); }
      gambar();
    };
    const pilih = i => { q = s.soal[i]; st = { coba: [], garis: false }; U.hidden = true; $('.rt', el).innerHTML = q.tanya; $('.pe', el).textContent = pers(...q.g); $$('[data-q]', el).forEach(b => b.setAttribute('aria-pressed', +b.dataset.q === i)); gambar(); };
    $('[data-g]', el).onclick = () => { st.garis = true; gambar(); umpan(U, 'info', 'Temuan.', q.a); };
    $('[data-u]', el).onclick = () => pilih(s.soal.indexOf(q));
    $$('[data-q]', el).forEach(b => b.onclick = () => pilih(+b.dataset.q)); pilih(0);
  },
  potong(s, el) {
    el.innerHTML = kpl(s) + chipSoal(s) + `<div class="gk rl w1 gf"><div class="kartu layar"><div class="svg"></div></div><div class="sisi"><p class="lead rt"></p>
      <div class="kartu pe" style="padding:.35em .7em"></div><div class="aksi gs" hidden><span class="hitung"><b>Geser garis 2</b><button type="button" class="btn o s" data-d="-1" aria-label="Geser garis 2 turun">−</button><button type="button" class="btn o s" data-d="1" aria-label="Geser garis 2 naik">+</button></span></div>
      <p class="soft">Ketuk titik potongnya pada bidang, atau pilih:</p><div class="aksi"><button type="button" class="btn o" data-k="sejajar">Tidak ada titik potong</button><button type="button" class="btn o" data-k="berimpit">Tak hingga banyak</button></div>
      <div class="umpan" hidden aria-live="polite"></div><div class="aksi"><button type="button" class="btn o" data-j>Lihat jawaban</button></div></div></div>`;
    const wad = $('.svg', el), U = $('.umpan', el); let q, g2, tebak; const catat = {};
    const gambar = (buka) => {
      const j = jenisSistem(q.g1, g2), tt = [];
      if (tebak) tt.push([tebak[0], tebak[1], tebak[2] ? 'var(--acc)' : 'var(--bad, #c2410c)', `(${tanda(tebak[0])}, ${tanda(tebak[1])})`]);
      if (buka && j.jenis === 'satu' && !(tebak && tebak[2])) tt.push([j.x, j.y, 'var(--acc)', `(${fmtA(j.x)}, ${fmtA(j.y)})`]);
      wad.innerHTML = bidangSL(q.R, { garis: [[...q.g1, WG[0]], [...g2, WG[1], j.jenis === 'berimpit']], titik: tt, aria: `Garis ${pers(...q.g1)} dan ${pers(...g2)}` });
      $('svg', wad).onclick = e => { const k = ketukKisi($('svg', wad), q.R, e); if (k) cek(k); };
      $('.pe', el).innerHTML = `<p style="margin:0"><b style="color:${WG[0]}">━</b> ${pers(...q.g1)}</p><p style="margin:0"><b style="color:${WG[1]}">━</b> ${pers(...g2)}</p>`;
    };
    const nilai = ok => { if (!(q.n in catat)) { catat[q.n] = ok; poin(s.id, s.judul, ok); } };
    const cek = k => {
      const j = jenisSistem(q.g1, g2);
      if (typeof k === 'string') { const ok = j.jenis === k; tebak = null; gambar(!ok);
        if (ok) umpan(U, true, k === 'sejajar' ? 'Tepat, kedua garis sejajar.' : 'Tepat, kedua garis berimpit.', q.a || (k === 'sejajar' ? 'Koefisien x dan y sebanding, tetapi konstantanya tidak. Sistem tidak punya penyelesaian.' : 'Persamaan kedua adalah kelipatan persamaan pertama. Setiap titik pada garis adalah penyelesaian.'));
        else umpan(U, false, 'Belum tepat.', j.jenis === 'satu' ? 'Kedua garis berpotongan di satu titik. Cari titiknya.' : j.jenis === 'sejajar' ? 'Kedua garis tidak pernah bertemu.' : 'Kedua garis ternyata berimpit.');
        nilai(ok); return; }
      const [x, y] = k, a = cocok(q.g1, x, y), b = cocok(g2, x, y); tebak = [x, y, a && b]; gambar();
      const baris = `<br>${pers(...q.g1)}: ${subst(q.g1, x, y)} ${a ? '✓' : '✗'}<br>${pers(...g2)}: ${subst(g2, x, y)} ${b ? '✓' : '✗'}`;
      if (a && b) umpan(U, true, `(${tanda(x)}, ${tanda(y)}) memenuhi kedua persamaan.`, baris + (j.jenis === 'berimpit' ? '<br>Tetapi masih banyak titik lain yang juga memenuhi. Coba tombol yang sesuai.' : q.a ? '<br>' + q.a : ''));
      else umpan(U, false, `(${tanda(x)}, ${tanda(y)}) belum memenuhi keduanya.`, baris);
      if (j.jenis === 'satu') nilai(a && b);
    };
    const pilih = i => { q = s.soal[i]; g2 = [...q.g2]; tebak = null; U.hidden = true; $('.rt', el).innerHTML = q.tanya; $('.gs', el).hidden = !q.geser; $$('[data-q]', el).forEach(b => b.setAttribute('aria-pressed', +b.dataset.q === i)); gambar(); };
    $$('[data-d]', el).forEach(b => b.onclick = () => { g2[2] += +b.dataset.d * (g2[1] || 1) * Math.sign(g2[1] || 1); tebak = null; U.hidden = true; gambar(); });
    $$('[data-k]', el).forEach(b => b.onclick = () => cek(b.dataset.k));
    $('[data-j]', el).onclick = () => { tebak = null; gambar(true); const j = jenisSistem(q.g1, g2); umpan(U, 'info', 'Jawaban.', j.jenis === 'satu' ? `Titik potongnya (${fmtA(j.x)}, ${fmtA(j.y)}).` + (q.a ? ' ' + q.a : '') : j.jenis === 'sejajar' ? 'Kedua garis sejajar, tidak ada penyelesaian.' : 'Kedua garis berimpit, penyelesaiannya tak hingga banyak.'); };
    $$('[data-q]', el).forEach(b => b.onclick = () => pilih(+b.dataset.q)); pilih(0);
  },
  eliminasi(s, el) {
    const kendali = n => `<span class="hitung"><b>× </b><button type="button" class="btn o s" data-m="${n},-1" aria-label="Kurangi pengali persamaan ${n + 1}">−</button><output data-o="${n}">1</output><button type="button" class="btn o s" data-m="${n},1" aria-label="Tambah pengali persamaan ${n + 1}">+</button></span>`;
    el.innerHTML = kpl(s) + chipSoal(s) + `<div class="gk"><div class="kartu el" style="display:grid;gap:.5em;align-content:start;font-size:1.05em">
        <div class="aksi" style="justify-content:space-between"><span><b>(1)</b> <span data-p="0"></span></span>${kendali(0)}</div>
        <div class="aksi" style="justify-content:space-between"><span><b>(2)</b> <span data-p="1"></span></span>${kendali(1)}</div>
        <div class="aksi"><button type="button" class="btn" data-op="+">(1) + (2)</button><button type="button" class="btn" data-op="-">(1) − (2)</button><button type="button" class="btn o" data-u>↺ Ulang</button></div>
        <div class="hs" aria-live="polite" style="border-top:3px solid var(--line);padding-top:.4em;min-height:3.2em"></div></div>
      <div class="sisi"><p class="lead rt"></p><div class="umpan" hidden aria-live="polite"></div></div></div>`;
    const U = $('.umpan', el), HS = $('.hs', el); let q, m; const catat = {};
    const kalikan = (p, k) => p.map(v => v * k);
    const tulis = () => { [q.p1, q.p2].forEach((p, n) => { $(`[data-p="${n}"]`, el).innerHTML = m[n] === 1 ? pers(...p) : `<span class="soft">${pers(...p)} →</span> <b>${pers(...kalikan(p, m[n]))}</b>`; $(`[data-o="${n}"]`, el).textContent = tanda(m[n]); }); };
    const hitung = op => {
      const a = kalikan(q.p1, m[0]), b = kalikan(q.p2, m[1]), r = a.map((v, i) => op === '+' ? v + b[i] : v - b[i]);
      const j = jenisSistem(q.p1, q.p2);
      let h = `<p style="margin:0">${pers(...a)}<br>${pers(...b)} <b>${op === '+' ? '+' : '−'}</b></p><p style="margin:.1em 0;font-size:1.25em;font-weight:800;color:var(--acc)">${pers(...r)}</p>`;
      if (r[0] === 0 && r[1] === 0) { HS.innerHTML = h; umpan(U, false, 'Kedua variabel hilang.', 'Pengalinya membuat kedua persamaan sama. Pilih pengali lain.'); return; }
      if (r[0] !== 0 && r[1] !== 0) { HS.innerHTML = h; umpan(U, 'info', 'Belum ada variabel yang hilang.', 'Samakan dulu koefisien x atau koefisien y, lalu pilih dijumlahkan atau dikurangkan.'); return; }
      const v = r[0] === 0 ? 'y' : 'x', k = r[0] || r[1], nil = r[2] / k, lain = v === 'y' ? 'x' : 'y';
      h += `<p style="margin:0">${v} = ${tanda(r[2])} : ${k < 0 ? '(' + tanda(k) + ')' : k} = <b>${fmtA(nil)}</b></p>`;
      if (j.jenis === 'satu') h += `<p class="soft" style="margin:.1em 0 0;font-size:.9em">Substitusi ke (1): ${lain} = <b>${fmtA(lain === 'x' ? j.x : j.y)}</b>. Penyelesaian (${fmtA(j.x)}, ${fmtA(j.y)}).</p>`;
      HS.innerHTML = h; umpan(U, true, `${lain} tereliminasi.`, q.a || '');
      if (!(q.n in catat)) { catat[q.n] = true; poin(s.id, s.judul, true); }
    };
    const pilih = i => { q = s.soal[i]; m = [1, 1]; HS.innerHTML = ''; U.hidden = true; $('.rt', el).innerHTML = q.tanya; $$('[data-q]', el).forEach(b => b.setAttribute('aria-pressed', +b.dataset.q === i)); tulis(); };
    $$('[data-m]', el).forEach(b => b.onclick = () => { const [n, d] = b.dataset.m.split(',').map(Number); let k = m[n] + d; if (k === 0) k += d; m[n] = Math.max(-5, Math.min(5, k)); HS.innerHTML = ''; U.hidden = true; tulis(); });
    $$('[data-op]', el).forEach(b => b.onclick = () => hitung(b.dataset.op));
    $('[data-u]', el).onclick = () => pilih(s.soal.indexOf(q));
    $$('[data-q]', el).forEach(b => b.onclick = () => pilih(+b.dataset.q)); pilih(0);
  }
};
/* Bilangan untuk ditampilkan: bulat apa adanya, pecahan dengan koma. */
const fmtA = v => Number.isInteger(v) ? tanda(v) : tanda(Math.round(v * 100) / 100).replace('.', ',');
