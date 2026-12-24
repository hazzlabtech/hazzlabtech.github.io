/* @file: mesin/peluang.js. Jenis slide untuk peluang dan pemilihan sampel.
   Dimuat sesudah gambar.js dan sebelum isi.js, hanya oleh materi yang memakainya.
   Slide 'ruangsampel': s.soal[] = {n, jenis: 'koin1'|'koin2'|'koin3'|'dadu1'|'dadu2', tanya, kejadian: [{n, f: v => boolean}], a}.
     Titik sampel v selalu berupa larik, misalnya ['A','G'] atau [3,5]. Murid mengetuk kejadian; titik yang termasuk menyala dan P(A) = n(A)/n(S) dihitung.
   Slide 'percobaan': s.soal[] = {n, sisi: ['A','G'], bobot: [1,1], target: 'A', tanya, a, rahasia: false, tebak: [opsi], kunci}.
     Percobaan acak 1, 10, atau 100 kali; grafik frekuensi relatif target terhadap banyak percobaan; garis peluang teoretis dibuka sesudah 100 percobaan.
   Slide 'harapan': s.soal[] = {n, sisi, bobot, target, lempar, ulang, tanya, a}. Satu eksperimen = lempar kali percobaan; histogram banyak target per eksperimen.
   Slide 'sampel': s.soal[] = {n, pop: [nilai urut], satuan, k, cara: [{n, pilih: 'depan'|'belakang'|'acak'|'kelipatan'}], tanya, a}. */
'use strict';
const WP = { acc: 'var(--acc)', gold: 'var(--gold)', bad: 'var(--bad, #c2410c)', ink: 'var(--ink)', soft: 'var(--soft)', biru: '#3c8dbc', jingga: '#e07b39', hijau: '#4c9a2a' };
const fpbP = (a, b) => b ? fpbP(b, a % b) : a;
const pecP = (a, b) => a === 0 ? '0' : a === b ? '1' : `${a / fpbP(a, b)}/${b / fpbP(a, b)}`;
const fmtP = v => String(Math.round(v * 1000) / 1000).replace('.', ',');
const rataP = a => a.reduce((x, y) => x + y, 0) / a.length;
function titikSampel(jenis) {
  const K = ['A', 'G'], D = [1, 2, 3, 4, 5, 6];
  if (jenis === 'koin1') return K.map(x => [x]);
  if (jenis === 'koin2') return K.flatMap(a => K.map(b => [a, b]));
  if (jenis === 'koin3') return K.flatMap(a => K.flatMap(b => K.map(c => [a, b, c])));
  if (jenis === 'dadu1') return D.map(x => [x]);
  return D.flatMap(a => D.map(b => [a, b]));
}
const labelTitik = v => v.length === 1 ? String(v[0]) : `(${v.join(', ')})`;
function undi(sisi, bobot) { const t = bobot.reduce((a, b) => a + b, 0); let r = Math.random() * t; for (let i = 0; i < sisi.length; i++) { r -= bobot[i]; if (r < 0) return sisi[i]; } return sisi[sisi.length - 1]; }
const cocokTarget = (q, h) => typeof q.target === 'function' ? q.target(h) : h === q.target;
const peluangTeoretis = q => q.bobot.reduce((a, b, i) => a + (cocokTarget(q, q.sisi[i]) ? b : 0), 0) / q.bobot.reduce((a, b) => a + b, 0);
const pilihanChip = (s, attr = 'q') => `<div class="chips" role="group" aria-label="Pilih percobaan">${s.soal.map((q, i) => `<button type="button" class="chip" data-${attr}="${i}" aria-pressed="${!i}">${q.n}</button>`).join('')}</div>`;
/* Gambar untuk slide langkah: titik sampel dengan sorotan, diagram batang sederhana, roda putar. */
function titikSVG(jenis, f, judul) {
  const T = titikSampel(jenis), kol = jenis === 'dadu2' ? 6 : Math.min(T.length, 4), bw = 520 / kol, bh = jenis === 'dadu2' ? 52 : 70, br = Math.ceil(T.length / kol), y0 = (420 - br * bh) / 2 + 20;
  return `<svg viewBox="0 0 560 420" role="img" aria-label="${judul}"><text x="280" y="34" text-anchor="middle" font-size="22" font-weight="800" fill="${WP.ink}">${judul}</text>${T.map((v, i) => { const x = 20 + (i % kol) * bw, y = y0 + Math.floor(i / kol) * bh, on = f && f(v); return `<rect x="${x + 4}" y="${y + 4}" width="${bw - 8}" height="${bh - 8}" rx="8" fill="${on ? WP.gold : '#fff'}" stroke="${on ? WP.gold : 'var(--line)'}" stroke-width="2.5"/><text x="${x + bw / 2}" y="${y + bh / 2 + 7}" text-anchor="middle" font-size="${jenis === 'dadu2' ? 17 : 22}" font-weight="800" fill="${WP.ink}">${labelTitik(v)}</text>`; }).join('')}</svg>`;
}
function batangSVG(data, judul) {
  const mx = Math.max(...data.map(d => d[1])), bw = 460 / data.length;
  return `<svg viewBox="0 0 560 420" role="img" aria-label="${judul}"><text x="280" y="34" text-anchor="middle" font-size="22" font-weight="800" fill="${WP.ink}">${judul}</text>${data.map((d, i) => { const h = 280 * d[1] / mx, x = 60 + i * bw; return `<rect x="${x + 14}" y="${360 - h}" width="${bw - 28}" height="${h}" fill="${i % 2 ? WP.jingga : WP.biru}"/><text x="${x + bw / 2}" y="${350 - h}" text-anchor="middle" font-size="20" font-weight="800" fill="${WP.ink}">${d[1]}</text><text x="${x + bw / 2}" y="390" text-anchor="middle" font-size="18" fill="${WP.ink}">${d[0]}</text>`; }).join('')}<path d="M50 360H520" stroke="${WP.ink}" stroke-width="2.5"/></svg>`;
}
function rodaSVG(juring, judul) {
  const cx = 280, cy = 225, R = 165, n = juring.length;
  return `<svg viewBox="0 0 560 420" role="img" aria-label="${judul}"><text x="280" y="30" text-anchor="middle" font-size="22" font-weight="800" fill="${WP.ink}">${judul}</text>${juring.map((j, i) => { const a1 = 2 * Math.PI * i / n + Math.PI / 2, a2 = 2 * Math.PI * (i + 1) / n + Math.PI / 2, am = (a1 + a2) / 2;
    return `<path d="M${cx} ${cy}L${cx + R * Math.cos(a1)} ${cy - R * Math.sin(a1)}A${R} ${R} 0 0 0 ${cx + R * Math.cos(a2)} ${cy - R * Math.sin(a2)}Z" fill="${j[1]}" stroke="#fff" stroke-width="3"/><text x="${cx + R * .62 * Math.cos(am)}" y="${cy - R * .62 * Math.sin(am) + 7}" text-anchor="middle" font-size="17" font-weight="800" fill="#fff">${j[0]}</text>`; }).join('')}<circle cx="${cx}" cy="${cy}" r="10" fill="${WP.ink}"/></svg>`;
}
const TIPE_PELUANG = {
  ruangsampel(s, el) {
    el.innerHTML = kpl(s) + pilihanChip(s) + `<div class="gk rl w1 gf"><div class="kartu layar"><div class="rs" style="flex:1;display:flex;align-items:center;justify-content:center;padding:.4em"></div></div><div class="sisi" style="gap:.35em"><p class="lead rt"></p>
      <div class="aksi kj" role="group" aria-label="Pilih kejadian"></div><div class="kartu hs" style="padding:.35em .7em" hidden></div><div class="umpan" hidden aria-live="polite"></div></div></div>`;
    const RS = $('.rs', el), HS = $('.hs', el), U = $('.umpan', el); let q, T, dilihat; const catat = {};
    const gambar = k => {
      const cocok = k === null ? [] : T.filter(v => q.kejadian[k].f(v)), on = v => cocok.includes(v);
      const sel = v => `<span class="chip" style="cursor:default;min-width:2.6em;text-align:center;${on(v) ? 'background:var(--gold);border-color:var(--gold);color:#1b1b1b;font-weight:800' : ''}">${labelTitik(v)}</span>`;
      if (q.jenis === 'dadu2') RS.innerHTML = `<table class="tb-m" style="font-size:.8em;line-height:1.15;max-width:100%"><tbody><tr><th scope="col">I \\ II</th>${[1, 2, 3, 4, 5, 6].map(b => `<th scope="col">${b}</th>`).join('')}</tr>${[1, 2, 3, 4, 5, 6].map(a => `<tr><th scope="row">${a}</th>${T.filter(v => v[0] === a).map(v => `<td style="padding:0 .15em;${on(v) ? 'background:var(--gold);font-weight:800' : ''}">${v.join(',')}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
      else RS.innerHTML = `<div><p class="soft" style="text-align:center;margin:0 0 .4em">S = { … }, n(S) = ${T.length}</p><div style="display:flex;flex-wrap:wrap;gap:.45em;justify-content:center;font-size:1.25em">${T.map(sel).join('')}</div></div>`;
      $$('[data-k]', el).forEach(b => b.setAttribute('aria-pressed', +b.dataset.k === k));
      if (k === null) { HS.hidden = true; return; }
      HS.hidden = false; HS.innerHTML = `<p style="margin:0"><b>A = ${q.kejadian[k].n}</b></p><p style="margin:0">n(A) = ${cocok.length}, n(S) = ${T.length}</p><p style="margin:0;font-weight:800;color:var(--acc)">P(A) = ${cocok.length}/${T.length}${pecP(cocok.length, T.length) !== `${cocok.length}/${T.length}` ? ` = ${pecP(cocok.length, T.length)}` : ''}</p>`;
      dilihat.add(k); if (dilihat.size >= Math.min(2, q.kejadian.length)) { umpan(U, 'info', 'Temuan.', q.a); if (!(q.n in catat)) { catat[q.n] = true; poin(s.id, s.judul, true); } }
    };
    const pilih = i => { q = s.soal[i]; T = titikSampel(q.jenis); dilihat = new Set(); U.hidden = true; $('.rt', el).innerHTML = q.tanya;
      $('.kj', el).innerHTML = q.kejadian.map((x, j) => `<button type="button" class="chip" data-k="${j}" aria-pressed="false">${x.n}</button>`).join('');
      $$('[data-k]', el).forEach(b => b.onclick = () => gambar(+b.dataset.k)); $$('[data-q]', el).forEach(b => b.setAttribute('aria-pressed', +b.dataset.q === i)); gambar(null); };
    $$('[data-q]', el).forEach(b => b.onclick = () => pilih(+b.dataset.q)); pilih(0);
  },
  percobaan(s, el) {
    el.innerHTML = kpl(s) + pilihanChip(s) + `<div class="gk rl w1 gf"><div class="kartu layar"><div class="svg"></div></div><div class="sisi" style="gap:.35em"><p class="lead rt"></p>
      <div class="aksi">${[1, 10, 100].map(n => `<button type="button" class="btn${n === 1 ? '' : ' o'}" data-n="${n}">${n === 1 ? 'Lakukan 1×' : n + '×'}</button>`).join('')}<button type="button" class="btn o" data-u aria-label="Ulang">↺</button><button type="button" class="btn o" data-t disabled>Bandingkan</button></div>
      <table class="tb-m tb-g" style="font-size:.9em"><thead><tr><th scope="col">Hasil</th><th scope="col">Frekuensi</th><th scope="col">Frek. relatif</th></tr></thead><tbody></tbody></table>
      <div class="aksi tb" role="group" aria-label="Tebakan"></div><div class="umpan" hidden aria-live="polite"></div></div></div>`;
    const wad = $('.svg', el), U = $('.umpan', el), TB = $('tbody', el); let q, hist, hitung, buka, tebak; const catat = {};
    const gambar = () => {
      const N = hist.length, W = 600, H = 420, x0 = 70, x1 = 570, y0 = 360, y1 = 40, X = i => x0 + (x1 - x0) * i / Math.max(N, 10), Y = v => y0 - (y0 - y1) * v;
      let k = 0; const pts = []; const step = Math.max(1, Math.floor(N / 300)); hist.forEach((h, i) => { if (cocokTarget(q, h)) k++; if (i % step === 0 || i === N - 1) pts.push(`${X(i + 1).toFixed(1)},${Y(k / (i + 1)).toFixed(1)}`); });
      const p = peluangTeoretis(q), fr = N ? k / N : 0;
      wad.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Grafik frekuensi relatif terhadap banyak percobaan">
        ${[0, .25, .5, .75, 1].map(v => `<path d="M${x0} ${Y(v)}H${x1}" stroke="#d8e2df" stroke-width="1.5"/><text x="${x0 - 10}" y="${Y(v) + 6}" text-anchor="end" font-size="17" fill="${WP.ink}">${fmtP(v)}</text>`).join('')}
        <path d="M${x0} ${y1}V${y0}H${x1}" fill="none" stroke="${WP.ink}" stroke-width="2.5"/><text x="${(x0 + x1) / 2}" y="${H - 18}" text-anchor="middle" font-size="18" fill="${WP.ink}">banyak percobaan: ${N}</text>
        <text x="${x0}" y="24" font-size="18" font-weight="800" fill="${WP.ink}">frekuensi relatif ${q.namaTarget || q.target}</text>
        ${pts.length > 1 ? `<polyline points="${pts.join(' ')}" fill="none" stroke="${WP.biru}" stroke-width="3"/>` : ''}
        ${buka ? `<path d="M${x0} ${Y(p)}H${x1}" stroke="${WP.bad}" stroke-width="3" stroke-dasharray="10 7"/><text x="${x1}" y="${Y(p) - 10}" text-anchor="end" font-size="19" font-weight="800" fill="${WP.bad}">peluang teoretis ${fmtP(p)}</text>` : ''}
        ${N ? `<text x="${x1}" y="24" text-anchor="end" font-size="20" font-weight="800" fill="${WP.biru}">${fmtP(fr)}</text>` : ''}</svg>`;
      const nm = q.namaTarget || q.target; TB.innerHTML = [[nm, k], ['bukan ' + nm, N - k]].map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${N ? `${r[1]}/${N} = ${fmtP(r[1] / N)}` : '–'}</td></tr>`).join('');
      $('[data-t]', el).disabled = N < 100 || (q.rahasia && tebak === null) || buka;
      $$('[data-n]', el).forEach(b => b.disabled = N >= 2000);
    };
    const pilih = i => { q = s.soal[i]; hist = []; hitung = {}; buka = false; tebak = null; U.hidden = true; $('.rt', el).innerHTML = q.tanya;
      $('.tb', el).innerHTML = q.rahasia ? `<span class="soft">Tebakanmu:</span>${q.tebak.map((o, j) => `<button type="button" class="chip" data-o="${j}" aria-pressed="false">${o}</button>`).join('')}` : '';
      $$('[data-o]', el).forEach(b => b.onclick = () => { if (buka) return; tebak = +b.dataset.o; $$('[data-o]', el).forEach(x => x.setAttribute('aria-pressed', x === b)); gambar(); });
      $$('[data-q]', el).forEach(b => b.setAttribute('aria-pressed', +b.dataset.q === i)); gambar(); };
    $$('[data-n]', el).forEach(b => b.onclick = () => { for (let j = 0; j < +b.dataset.n; j++) { const h = undi(q.sisi, q.bobot); hist.push(h); hitung[h] = (hitung[h] || 0) + 1; } gambar(); });
    $('[data-u]', el).onclick = () => pilih(s.soal.indexOf(q));
    $('[data-t]', el).onclick = () => { buka = true; const ok = q.rahasia ? tebak === q.kunci : true; umpan(U, q.rahasia ? ok : true, q.rahasia ? (ok ? 'Tebakanmu tepat!' : 'Belum tepat.') : 'Temuan.', q.a); if (!(q.n in catat)) { catat[q.n] = true; poin(s.id, s.judul, ok); } gambar(); };
    $$('[data-q]', el).forEach(b => b.onclick = () => pilih(+b.dataset.q)); pilih(0);
  },
  harapan(s, el) {
    el.innerHTML = kpl(s) + pilihanChip(s) + `<div class="gk rl w1 gf"><div class="kartu layar"><div class="svg"></div></div><div class="sisi" style="gap:.35em"><p class="lead rt"></p>
      <div class="aksi ops" role="group" aria-label="Tebakan" style="gap:.3em"></div>
      <div class="aksi"><button type="button" class="btn" data-e>1 eksperimen</button><button type="button" class="btn o" data-s>Sampai selesai</button><button type="button" class="btn o" data-t disabled>Bandingkan P × n</button><button type="button" class="btn o" data-u aria-label="Ulang">↺</button></div>
      <p class="soft" data-st aria-live="polite" style="margin:0"></p><div class="umpan" hidden aria-live="polite"></div></div></div>`;
    const wad = $('.svg', el), U = $('.umpan', el), ST = $('[data-st]', el); let q, hasil, tebak, buka; const catat = {};
    const gambar = () => {
      const n = q.lempar, f = Array(n + 1).fill(0); hasil.forEach(h => f[h]++); const maks = Math.max(4, ...f), W = 600, H = 420, x0 = 60, x1 = 580, y0 = 350, y1 = 78, bw = (x1 - x0) / (n + 1), fh = peluangTeoretis(q) * n;
      wad.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Histogram hasil eksperimen">
        <text x="${x0}" y="26" font-size="19" font-weight="800" fill="${WP.ink}">Banyak ${q.namaTarget || q.target} dalam ${n} percobaan</text>
        ${f.map((v, i) => `<rect x="${x0 + i * bw + 4}" y="${y0 - (y0 - y1) * v / maks}" width="${bw - 8}" height="${(y0 - y1) * v / maks}" fill="${i === tebak ? WP.gold : WP.biru}" fill-opacity=".85"/>${v ? `<text x="${x0 + i * bw + bw / 2}" y="${y0 - (y0 - y1) * v / maks - 6}" text-anchor="middle" font-size="16" font-weight="800" fill="${WP.ink}">${v}</text>` : ''}<text x="${x0 + i * bw + bw / 2}" y="${y0 + 24}" text-anchor="middle" font-size="16" fill="${WP.ink}">${i}</text>`).join('')}
        <path d="M${x0} ${y0}H${x1}" stroke="${WP.ink}" stroke-width="2.5"/><text x="${(x0 + x1) / 2}" y="${y0 + 52}" text-anchor="middle" font-size="17" fill="${WP.ink}">banyak ${q.namaTarget || q.target}</text>
        ${buka ? `<path d="M${x0 + (fh + .5) * bw} ${y1 - 18}V${y0}" stroke="${WP.bad}" stroke-width="3" stroke-dasharray="9 6"/><text x="${x0 + (fh + .5) * bw + 8}" y="54" font-size="18" font-weight="800" fill="${WP.bad}">P × n = ${fmtP(fh)}</text>` : ''}</svg>`;
      ST.innerHTML = hasil.length ? `${hasil.length} dari ${q.ulang} eksperimen. Hasil terakhir: <b>${hasil[hasil.length - 1]}</b>. Rata-rata: <b>${fmtP(rataP(hasil))}</b>` : `Satu eksperimen = ${n} kali percobaan. Lakukan ${q.ulang} eksperimen.`;
      $('[data-e]', el).disabled = $('[data-s]', el).disabled = tebak === null || hasil.length >= q.ulang; $('[data-t]', el).disabled = hasil.length < q.ulang || buka;
    };
    const satu = () => { let k = 0; for (let j = 0; j < q.lempar; j++) if (cocokTarget(q, undi(q.sisi, q.bobot))) k++; hasil.push(k); };
    const pilih = i => { q = s.soal[i]; hasil = []; tebak = null; buka = false; U.hidden = true; $('.rt', el).innerHTML = q.tanya;
      $('.ops', el).innerHTML = '<span class="soft">Tebakanmu:</span>' + Array.from({ length: q.lempar + 1 }, (_, j) => `<button type="button" class="chip" data-o="${j}" aria-pressed="false" style="min-width:1.8em;padding:.1em .4em;font-size:.9em">${j}</button>`).join('');
      $$('[data-o]', el).forEach(b => b.onclick = () => { if (hasil.length) return; tebak = +b.dataset.o; $$('[data-o]', el).forEach(x => x.setAttribute('aria-pressed', x === b)); gambar(); });
      $$('[data-q]', el).forEach(b => b.setAttribute('aria-pressed', +b.dataset.q === i)); gambar(); };
    $('[data-e]', el).onclick = () => { satu(); gambar(); };
    $('[data-s]', el).onclick = () => { while (hasil.length < q.ulang) satu(); gambar(); };
    $('[data-u]', el).onclick = () => pilih(s.soal.indexOf(q));
    $('[data-t]', el).onclick = () => { buka = true; const fh = peluangTeoretis(q) * q.lempar, ok = Math.abs(tebak - fh) < 1; umpan(U, ok, ok ? 'Tebakanmu tepat.' : `Tebakanmu ${tebak}.`, q.a); if (!(q.n in catat)) { catat[q.n] = true; poin(s.id, s.judul, ok); } gambar(); };
    $$('[data-q]', el).forEach(b => b.onclick = () => pilih(+b.dataset.q)); pilih(0);
  },
  sampel(s, el) {
    el.innerHTML = kpl(s) + pilihanChip(s) + `<div class="gk rl w1 gf"><div class="kartu layar"><div class="svg"></div></div><div class="sisi" style="gap:.35em"><p class="lead rt"></p>
      <div class="aksi cr" role="group" aria-label="Cara memilih sampel"></div>
      <div class="aksi"><button type="button" class="btn o" data-t disabled>Rata-rata populasi</button><button type="button" class="btn o" data-u aria-label="Ulang">↺</button></div><div class="umpan" hidden aria-live="polite"></div></div></div>`;
    const wad = $('.svg', el), U = $('.umpan', el); let q, pilihan = [], log = [], buka = false; const catat = {};
    const ambil = cara => { const N = q.pop.length, k = q.k, idx = [...Array(N).keys()];
      if (cara === 'depan') return idx.slice(0, k); if (cara === 'belakang') return idx.slice(N - k);
      if (cara === 'kelipatan') { const j = Math.floor(N / k), a = Math.floor(Math.random() * j); return Array.from({ length: k }, (_, i) => a + i * j); }
      for (let i = N - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; } return idx.slice(0, k).sort((a, b) => a - b); };
    const gambar = () => {
      const N = q.pop.length, W = 620, H = 420, x0 = 40, x1 = 600, y0 = 360, mn = Math.min(...q.pop) - 5, mx = Math.max(...q.pop), bw = (x1 - x0) / N, Y = v => y0 - (y0 - 150) * (v - mn) / (mx - mn), rp = rataP(q.pop);
      wad.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Populasi ${N} santri berbaris dari yang terkecil">
        <text x="${x0}" y="30" font-size="18" font-weight="800" fill="${WP.ink}">Populasi: ${N} santri, berbaris dari ${q.namaNilai || 'nilai'} terkecil</text>
        ${q.pop.map((v, i) => `<rect x="${x0 + i * bw + 1}" y="${Y(v)}" width="${bw - 2}" height="${y0 - Y(v)}" fill="${pilihan.includes(i) ? WP.gold : WP.biru}" fill-opacity="${pilihan.includes(i) ? 1 : .45}"/>`).join('')}
        <path d="M${x0} ${y0}H${x1}" stroke="${WP.ink}" stroke-width="2.5"/><text x="${x0}" y="${y0 + 26}" font-size="16" fill="${WP.ink}">nomor 1 (depan)</text><text x="${x1}" y="${y0 + 26}" text-anchor="end" font-size="16" fill="${WP.ink}">nomor ${N} (belakang)</text>
        ${log.map((x, i) => `<text x="${x0}" y="${62 + i * 26}" font-size="18" font-weight="${i === log.length - 1 ? 800 : 400}" fill="${i === log.length - 1 ? '#a06a00' : WP.ink}">${x[0]}: rata-rata ${fmtP(x[2])}</text>`).join('')}
        ${pilihan.length ? `<path d="M${x0} ${Y(rataP(pilihan.map(i => q.pop[i])))}H${x1}" stroke="${WP.gold}" stroke-width="3"/>` : ''}
        ${buka ? `<path d="M${x0} ${Y(rp)}H${x1}" stroke="${WP.bad}" stroke-width="3" stroke-dasharray="10 7"/><text x="${x1}" y="${Y(rp) - 8}" text-anchor="end" font-size="18" font-weight="800" fill="${WP.bad}">rata-rata populasi ${fmtP(rp)}</text>` : ''}</svg>`;
      $('[data-t]', el).disabled = log.length < 3 || buka;
    };
    const pilih = i => { q = s.soal[i]; pilihan = []; log = []; buka = false; U.hidden = true; $('.rt', el).innerHTML = q.tanya;
      $('.cr', el).innerHTML = q.cara.map((c, j) => `<button type="button" class="chip" data-c="${j}">${c.n}</button>`).join('');
      $$('[data-c]', el).forEach(b => b.onclick = () => { const c = q.cara[+b.dataset.c]; pilihan = ambil(c.pilih); log.push([c.n, pilihan.map(x => x + 1).join(', '), rataP(pilihan.map(x => q.pop[x]))]); if (log.length > 3) log.shift(); gambar(); });
      $$('[data-q]', el).forEach(b => b.setAttribute('aria-pressed', +b.dataset.q === i)); gambar(); };
    $('[data-u]', el).onclick = () => pilih(s.soal.indexOf(q));
    $('[data-t]', el).onclick = () => { buka = true; umpan(U, 'info', 'Temuan.', q.a); if (!(q.n in catat)) { catat[q.n] = true; poin(s.id, s.judul, true); } gambar(); };
    $$('[data-q]', el).forEach(b => b.onclick = () => pilih(+b.dataset.q)); pilih(0);
  }
};
