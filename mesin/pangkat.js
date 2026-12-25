/* @file: mesin/pangkat.js. Jenis slide untuk bilangan berpangkat, bentuk akar, dan bentuk baku.
   Dimuat sesudah gambar.js dan sebelum isi.js, hanya oleh materi yang memakainya.
   Slide 'berantai': s.soal[] = {n, basis, maks, tanya, a}. Setiap putaran, setiap orang meneruskan ke 'basis' orang baru; banyaknya basis^k.
   Slide 'sifatpangkat': s.soal[] = {n, mode: 'kali'|'bagi'|'pangkat'|'pola', basis: 'a' atau angka, m, k, tanya, a}.
     Faktor ditampilkan sebagai kartu; tombol aksi menggabung, mencoret, atau mengelompokkan kartu. Mode pola menurunkan pangkat satu per satu sampai negatif.
   Slide 'akar': s.soal[] = {n, N: [bilangan], tanya, a}. N kotak satuan disusun menjadi m persegi k × k, sehingga √N = k√m.
   Slide 'baku': s.soal[] = {n, angka: '149600000' atau '0,000007', satuan, tanya, a}. Murid menggeser koma sampai 1 ≤ a < 10. */
'use strict';
const WK = { acc: 'var(--acc)', gold: 'var(--gold)', bad: 'var(--bad, #c2410c)', ink: 'var(--ink)', biru: '#3c8dbc', jingga: '#e07b39', hijau: '#4c9a2a' };
const SUPK = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const pk = n => String(n).split('').map(c => c === '-' ? '⁻' : SUPK[+c] || c).join('');
const fmtK = v => String(v).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const kartuK = (t, warna, coret) => `<span style="display:inline-flex;align-items:center;justify-content:center;min-width:1.9em;height:1.9em;margin:.12em;border-radius:.35em;font-weight:800;background:${coret ? '#eee' : warna};color:${coret ? '#999' : '#fff'};${coret ? 'text-decoration:line-through;text-decoration-thickness:3px' : ''}">${t}</span>`;
const pilihanK = s => `<div class="chips" role="group" aria-label="Pilih percobaan">${s.soal.map((q, i) => `<button type="button" class="chip" data-q="${i}" aria-pressed="${!i}">${q.n}</button>`).join('')}</div>`;
const kerangkaK = (s, panel) => kpl(s) + pilihanK(s) + `<div class="gk rl w1 gf"><div class="kartu layar"><div class="vw" style="flex:1;display:flex;align-items:center;justify-content:center;padding:.4em;overflow:hidden"></div></div><div class="sisi" style="gap:.4em"><p class="lead rt"></p>${panel}<div class="umpan" hidden aria-live="polite"></div></div></div>`;
/* Faktor kuadrat terbesar: N = k² × m. */
function faktorKuadrat(N) { for (let k = Math.floor(Math.sqrt(N)); k >= 1; k--) if (N % (k * k) === 0) return [k, N / (k * k)]; return [1, N]; }
const akarTeks = (k, m) => m === 1 ? String(k) : k === 1 ? `√${m}` : `${k}√${m}`;
/* Gambar untuk slide langkah. faktorSVG: baris kartu faktor, coret = banyak kartu dicoret. akarBlokSVG: N kotak sebagai m persegi k × k. rumusSVG: baris rumus besar. */
function faktorSVG(baris, judul) {
  const H = 420, bh = Math.min(90, 330 / baris.length);
  return `<svg viewBox="0 0 560 ${H}" role="img" aria-label="${judul}"><text x="280" y="34" text-anchor="middle" font-size="22" font-weight="800" fill="${WK.ink}">${judul}</text>${baris.map((b, r) => { const [lbl, n, warna, coret = 0] = b, w = Math.min(52, 380 / n), y = 70 + r * bh;
    return `<text x="110" y="${y + 32}" text-anchor="end" font-size="22" font-weight="800" fill="${WK.ink}">${lbl}</text>` + Array.from({ length: n }, (_, i) => `<rect x="${125 + i * w}" y="${y}" width="${w - 6}" height="46" rx="8" fill="${i < coret ? '#ddd' : warna}"/><text x="${125 + i * w + (w - 6) / 2}" y="${y + 31}" text-anchor="middle" font-size="20" font-weight="800" fill="${i < coret ? '#999' : '#fff'}">${b[4] || 'a'}</text>${i < coret ? `<path d="M${125 + i * w} ${y + 46}L${125 + i * w + w - 6} ${y}" stroke="${WK.bad}" stroke-width="4"/>` : ''}`).join(''); }).join('')}</svg>`;
}
function akarBlokSVG(N, judul) {
  const [k, m] = faktorKuadrat(N), kol = Math.ceil(Math.sqrt(m * 1.6)), br = Math.ceil(m / kol), u = Math.min((520 - (kol - 1) * 14) / (kol * k), (320 - (br - 1) * 14) / (br * k), 30);
  let svg = ''; for (let b = 0; b < m; b++) { const ox = (560 - (kol * k * u + (kol - 1) * 14)) / 2 + (b % kol) * (k * u + 14), oy = 70 + Math.floor(b / kol) * (k * u + 14);
    for (let i = 0; i < k * k; i++) svg += `<rect x="${ox + (i % k) * u}" y="${oy + Math.floor(i / k) * u}" width="${u - 2}" height="${u - 2}" fill="${b % 2 ? WK.jingga : WK.biru}" fill-opacity=".8"/>`; }
  return `<svg viewBox="0 0 560 420" role="img" aria-label="${judul}"><text x="280" y="34" text-anchor="middle" font-size="22" font-weight="800" fill="${WK.ink}">${judul}</text>${svg}<text x="280" y="405" text-anchor="middle" font-size="22" font-weight="800" fill="${WK.ink}">${N} = ${m} × ${k}² → √${N} = ${akarTeks(k, m)}</text></svg>`;
}
function rumusSVG(baris, judul) {
  return `<svg viewBox="0 0 560 420" role="img" aria-label="${judul}"><text x="280" y="40" text-anchor="middle" font-size="22" font-weight="800" fill="${WK.ink}">${judul}</text>${baris.map((t, i) => `<text x="280" y="${110 + i * 70}" text-anchor="middle" font-size="${i === baris.length - 1 ? 34 : 28}" font-weight="800" fill="${i === baris.length - 1 ? WK.acc : WK.ink}">${t}</text>`).join('')}</svg>`;
}
const TIPE_PANGKAT = {
  berantai(s, el) {
    el.innerHTML = kerangkaK(s, `<div class="aksi"><button type="button" class="btn" data-m>Putaran berikutnya</button><button type="button" class="btn o" data-u aria-label="Ulang">↺</button></div><div class="kartu hs" style="padding:.35em .7em;line-height:1.45"></div>`);
    const V = $('.vw', el), HS = $('.hs', el), U = $('.umpan', el); let q, k; const catat = {};
    const gambar = () => {
      const W = 600, H = 420, b = q.basis, rows = Array.from({ length: k + 1 }, (_, i) => i), rh = Math.min(70, 360 / (q.maks + 1));
      let svg = '';
      rows.forEach(i => { const n = b ** i, y = 40 + i * rh, tampil = Math.min(n, 81), r = Math.max(3, Math.min(14, 520 / tampil / 2.6));
        for (let j = 0; j < tampil; j++) svg += `<circle cx="${W / 2 + (j - (tampil - 1) / 2) * Math.min(520 / tampil, 34)}" cy="${y}" r="${r}" fill="${i === k ? WK.jingga : WK.biru}"/>`;
        svg += `<text x="12" y="${y + 6}" font-size="17" font-weight="800" fill="${WK.ink}">${i}</text><text x="${W - 10}" y="${y + 6}" text-anchor="end" font-size="17" font-weight="800" fill="${WK.ink}">${fmtK(n)}${n > 81 ? '*' : ''}</text>`; });
      V.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Banyak orang yang baru tahu pada setiap putaran"><text x="12" y="20" font-size="15" fill="${WK.ink}">putaran</text><text x="${W - 10}" y="20" text-anchor="end" font-size="15" fill="${WK.ink}">baru tahu</text>${svg}${b ** k > 81 ? `<text x="${W / 2}" y="${H - 8}" text-anchor="middle" font-size="15" fill="${WK.ink}">* titik yang digambar dibatasi 81</text>` : ''}</svg>`;
      const kali = k ? Array(k).fill(b).join(' × ') : '1';
      HS.innerHTML = `<p style="margin:0">Putaran <b>${k}</b>: ${kali}</p><p style="margin:0;font-size:1.25em;font-weight:800;color:var(--acc)">= ${b}${pk(k)} = ${fmtK(b ** k)}</p><p class="soft" style="margin:0">basis ${b}, pangkat (eksponen) ${k}</p>`;
      $('[data-m]', el).disabled = k >= q.maks;
      if (k >= q.maks) { umpan(U, 'info', 'Temuan.', q.a); if (!(q.n in catat)) { catat[q.n] = true; poin(s.id, s.judul, true); } } else U.hidden = true;
    };
    const pilih = i => { q = s.soal[i]; k = 0; $('.rt', el).innerHTML = q.tanya; $$('[data-q]', el).forEach(b => b.setAttribute('aria-pressed', +b.dataset.q === i)); gambar(); };
    $('[data-m]', el).onclick = () => { k++; gambar(); };
    $('[data-u]', el).onclick = () => pilih(s.soal.indexOf(q));
    $$('[data-q]', el).forEach(b => b.onclick = () => pilih(+b.dataset.q)); pilih(0);
  },
  sifatpangkat(s, el) {
    el.innerHTML = kerangkaK(s, `<div class="aksi" data-st></div><div class="aksi"><button type="button" class="btn" data-m></button><button type="button" class="btn o" data-u aria-label="Ulang">↺</button></div><div class="kartu hs" style="padding:.35em .7em;line-height:1.45"></div>`);
    const V = $('.vw', el), HS = $('.hs', el), U = $('.umpan', el), ST = $('[data-st]', el); let q, m, n, tahap, dicoba; const catat = {};
    const B = () => q.basis;
    const pang = (x, e) => `${x}${pk(e)}`;
    const gambar = () => {
      const a = B(), c1 = WK.biru, c2 = WK.jingga, baris = (t, isi) => `<div style="display:flex;align-items:center;gap:.5em;margin:.25em 0"><span class="soft" style="min-width:5.5em;text-align:right">${t}</span><div style="display:flex;flex-wrap:wrap">${isi}</div></div>`;
      let v = '', h = '';
      if (q.mode === 'kali') {
        v = tahap ? baris('gabungan', Array(m).fill(kartuK(a, c1)).join('') + Array(n).fill(kartuK(a, c2)).join('')) : baris(pang(a, m), Array(m).fill(kartuK(a, c1)).join('')) + baris(pang(a, n), Array(n).fill(kartuK(a, c2)).join(''));
        h = `${pang(a, m)} × ${pang(a, n)}` + (tahap ? `<br><b style="font-size:1.25em;color:var(--acc)">= ${pang(a, m + n)}</b> (${m} + ${n} faktor)` : '');
      } else if (q.mode === 'bagi') {
        const c = tahap ? Math.min(m, n) : 0;
        v = `<div style="text-align:center"><div style="display:flex;flex-wrap:wrap;justify-content:center">${Array.from({ length: m }, (_, i) => kartuK(a, c1, i < c)).join('')}</div><div style="border-top:4px solid var(--ink);margin:.3em 0"></div><div style="display:flex;flex-wrap:wrap;justify-content:center">${Array.from({ length: n }, (_, i) => kartuK(a, c2, i < c)).join('')}</div></div>`;
        const sisa = m - n, hasil = sisa > 0 ? pang(a, sisa) : sisa === 0 ? `1 = ${pang(a, 0)}` : `1/${pang(a, -sisa)} = ${pang(a, sisa)}`;
        h = `${pang(a, m)} : ${pang(a, n)}` + (tahap ? `<br><b style="font-size:1.25em;color:var(--acc)">= ${hasil}</b> (pangkat ${m} − ${n})` : '');
      } else if (q.mode === 'pangkat') {
        v = Array.from({ length: n }, (_, j) => baris(`(${pang(a, m)}) ke-${j + 1}`, Array(m).fill(kartuK(a, j % 2 ? c2 : c1)).join(''))).join('');
        h = `(${pang(a, m)})${pk(n)} = ${Array(n).fill(pang(a, m)).join(' × ')}` + (tahap ? `<br><b style="font-size:1.25em;color:var(--acc)">= ${pang(a, m * n)}</b> (${m} × ${n} faktor)` : '');
      } else {
        const rows = Array.from({ length: tahap + 1 }, (_, i) => 3 - i);
        v = `<table class="tb-m" style="font-size:.95em"><tbody style="max-height:none"><tr><th scope="col">Bentuk</th><th scope="col">Nilai</th><th scope="col">Langkah</th></tr>${rows.map(e => `<tr><td><b>${pang(a, e)}</b></td><td>${e >= 0 ? a ** e : `1/${a ** -e}`}</td><td class="soft">${e === 3 ? '' : `÷ ${a}`}</td></tr>`).join('')}</tbody></table>`;
        h = tahap >= 3 ? `${pang(a, 0)} = 1, ${pang(a, -1)} = 1/${a}` : 'Setiap baris turun satu pangkat: nilainya dibagi ' + a;
      }
      V.innerHTML = v; HS.innerHTML = h;
      $('[data-m]', el).textContent = q.mode === 'kali' ? (tahap ? 'Pisahkan lagi' : 'Gabungkan') : q.mode === 'bagi' ? (tahap ? 'Kembalikan' : 'Coret pasangan yang sama') : q.mode === 'pangkat' ? (tahap ? 'Kembalikan' : 'Hitung semua faktor') : 'Turunkan pangkat';
      $('[data-m]', el).disabled = q.mode === 'pola' && tahap >= 6;
      const selesai = q.mode === 'pola' ? tahap >= 6 : dicoba.size >= 2;
      if (selesai) { umpan(U, 'info', 'Temuan.', q.a); if (!(q.n in catat)) { catat[q.n] = true; poin(s.id, s.judul, true); } } else U.hidden = true;
    };
    const atur = () => { ST.innerHTML = q.mode === 'pola' ? '' : `<span class="soft">pangkat pertama</span><button type="button" class="btn o s" data-a="m-">−</button><b>${m}</b><button type="button" class="btn o s" data-a="m+">+</button><span class="soft">kedua</span><button type="button" class="btn o s" data-a="n-">−</button><b>${n}</b><button type="button" class="btn o s" data-a="n+">+</button>`;
      $$('[data-a]', el).forEach(b => b.onclick = () => { const [v, d] = [b.dataset.a[0], b.dataset.a[1]]; if (v === 'm') m = Math.max(1, Math.min(q.mode === 'pangkat' ? 4 : 7, m + (d === '+' ? 1 : -1))); else n = Math.max(1, Math.min(q.mode === 'pangkat' ? 4 : 7, n + (d === '+' ? 1 : -1))); tahap = 0; atur(); gambar(); }); };
    const pilih = i => { q = s.soal[i]; m = q.m; n = q.k; tahap = 0; dicoba = new Set(); $('.rt', el).innerHTML = q.tanya; $$('[data-q]', el).forEach(b => b.setAttribute('aria-pressed', +b.dataset.q === i)); atur(); gambar(); };
    $('[data-m]', el).onclick = () => { if (q.mode === 'pola') tahap++; else { tahap = tahap ? 0 : 1; if (tahap) dicoba.add(`${m},${n}`); } gambar(); };
    $('[data-u]', el).onclick = () => pilih(s.soal.indexOf(q));
    $$('[data-q]', el).forEach(b => b.onclick = () => pilih(+b.dataset.q)); pilih(0);
  },
  akar(s, el) {
    el.innerHTML = kerangkaK(s, `<div class="aksi nn" role="group" aria-label="Pilih bilangan" style="font-size:.85em;gap:.3em"></div><div class="aksi"><button type="button" class="btn" data-m></button><button type="button" class="btn o" data-u aria-label="Ulang">↺</button></div><div class="kartu hs" style="padding:.35em .7em;line-height:1.45"></div>`);
    const V = $('.vw', el), HS = $('.hs', el), U = $('.umpan', el); let q, N, tahap, dilihat; const catat = {};
    const gambar = () => {
      const [k, m] = faktorKuadrat(N), W = 600, H = 420, kol = Math.ceil(Math.sqrt(m * 1.6)), br = Math.ceil(m / kol), u = Math.min((W - 40 - (kol - 1) * 16) / (kol * k), (H - 70 - (br - 1) * 16) / (br * k), 34);
      let svg = '';
      if (tahap === 0) { const c = Math.ceil(Math.sqrt(N)), uu = Math.min(520 / c, 300 / Math.ceil(N / c)); for (let i = 0; i < N; i++) svg += `<rect x="${(W - c * uu) / 2 + (i % c) * uu}" y="${60 + Math.floor(i / c) * uu}" width="${uu - 2}" height="${uu - 2}" fill="${WK.biru}" fill-opacity=".7"/>`; }
      else for (let b = 0; b < m; b++) { const ox = (W - (kol * k * u + (kol - 1) * 16)) / 2 + (b % kol) * (k * u + 16), oy = 56 + Math.floor(b / kol) * (k * u + 16);
        for (let i = 0; i < k * k; i++) svg += `<rect x="${ox + (i % k) * u}" y="${oy + Math.floor(i / k) * u}" width="${u - 2}" height="${u - 2}" fill="${b % 2 ? WK.jingga : WK.biru}" fill-opacity=".8"/>`;
        if (k > 1) svg += `<text x="${ox + k * u / 2}" y="${oy + k * u + 14}" text-anchor="middle" font-size="14" font-weight="800" fill="${WK.ink}">${k}×${k}</text>`; }
      V.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${N} kotak satuan"><text x="${W / 2}" y="30" text-anchor="middle" font-size="20" font-weight="800" fill="${WK.ink}">${tahap ? `${N} kotak = ${m} persegi ${k} × ${k}` : `${N} kotak satuan`}</text>${svg}</svg>`;
      const bawah = Math.floor(Math.sqrt(N));
      HS.innerHTML = tahap === 0 ? `Berapa √${N}? ${bawah * bawah === N ? '' : `Antara ${bawah} dan ${bawah + 1}, karena ${bawah}² = ${bawah * bawah} dan ${bawah + 1}² = ${(bawah + 1) ** 2}.`}`
        : `<p style="margin:0">${N} = ${k * k} × ${m} = ${k}² × ${m}</p><p style="margin:0;font-size:1.25em;font-weight:800;color:var(--acc)">√${N} = √${k}² × √${m} = ${akarTeks(k, m)}${m > 1 ? ` <span class="soft" style="font-size:.7em;font-weight:400">≈ ${fmtK(Math.round(Math.sqrt(N) * 100) / 100)}</span>` : ''}</p>`;
      $('[data-m]', el).textContent = tahap ? 'Kembalikan' : 'Susun menjadi persegi sama besar';
      $$('[data-n]', el).forEach(b => b.setAttribute('aria-pressed', +b.dataset.n === N));
      if (tahap) dilihat.add(N);
      if (dilihat.size >= 2) { umpan(U, 'info', 'Temuan.', q.a); if (!(q.n in catat)) { catat[q.n] = true; poin(s.id, s.judul, true); } } else U.hidden = true;
    };
    const pilih = i => { q = s.soal[i]; N = q.N[0]; tahap = 0; dilihat = new Set(); $('.rt', el).innerHTML = q.tanya;
      $('.nn', el).innerHTML = '<span class="soft">√</span>' + q.N.map(x => `<button type="button" class="chip" data-n="${x}" aria-pressed="false">${x}</button>`).join('');
      $$('[data-n]', el).forEach(b => b.onclick = () => { N = +b.dataset.n; tahap = 0; gambar(); });
      $$('[data-q]', el).forEach(b => b.setAttribute('aria-pressed', +b.dataset.q === i)); gambar(); };
    $('[data-m]', el).onclick = () => { tahap = tahap ? 0 : 1; gambar(); };
    $('[data-u]', el).onclick = () => pilih(s.soal.indexOf(q));
    $$('[data-q]', el).forEach(b => b.onclick = () => pilih(+b.dataset.q)); pilih(0);
  },
  baku(s, el) {
    el.innerHTML = kerangkaK(s, `<div class="aksi"><button type="button" class="btn o" data-g="-1">← geser koma</button><button type="button" class="btn o" data-g="1">geser koma →</button><button type="button" class="btn o" data-u aria-label="Ulang">↺</button></div><div class="kartu hs" style="padding:.35em .7em;line-height:1.45"></div>`);
    const V = $('.vw', el), HS = $('.hs', el), U = $('.umpan', el); let q, dig, k0, pos, catat = {};
    /* dig: angka tanpa koma dan tanpa nol di depan/belakang yang tidak perlu; pos: banyak angka di depan koma (boleh <= 0 atau > panjang). */
    const siapkan = () => { const t = q.angka.replace(/\./g, ''), [d, p = ''] = t.split(','), semua = (d + p).replace(/^0+/, ''), lead = (d + p).length - semua.length;
      dig = semua.replace(/0+$/, '') || '0'; k0 = d.length - lead; pos = k0; };
    const tulis = (ds, ps) => { let s2 = ds; if (ps <= 0) s2 = '0,' + '0'.repeat(-ps) + ds; else if (ps >= ds.length) s2 = ds + '0'.repeat(ps - ds.length); else s2 = ds.slice(0, ps) + ',' + ds.slice(ps);
      const [a, b] = s2.split(','); return a.replace(/\B(?=(\d{3})+(?!\d))/g, '.') + (b ? ',' + b : ''); };
    const gambar = () => {
      const e = k0 - pos, baku = pos === 1;
      V.innerHTML = `<div style="text-align:center;width:100%"><p class="soft" style="margin:0 0 .3em">${q.konteks}</p><p style="font-size:clamp(1.3em,3.2vw,2.4em);font-weight:800;margin:.2em 0;word-break:break-all">${tulis(dig, pos)}${e ? ` <span style="color:var(--acc)">× 10${pk(e)}</span>` : ''} <span style="font-size:.6em">${q.satuan}</span></p>
        <p style="margin:.4em 0 0;font-size:1.1em">${baku ? '<b style="color:var(--acc)">Bentuk baku: satu angka bukan nol di depan koma.</b>' : pos > 1 ? 'Masih lebih dari satu angka di depan koma.' : 'Belum ada angka bukan nol di depan koma.'}</p></div>`;
      HS.innerHTML = `<p style="margin:0">Koma bergeser <b>${Math.abs(e)}</b> tempat ke ${e > 0 ? 'kiri' : e < 0 ? 'kanan' : '…'}</p><p style="margin:0">Pangkat 10: <b>${e}</b>${e > 0 ? ' (bilangan besar)' : e < 0 ? ' (bilangan kecil)' : ''}</p>`;
      $$('[data-g]', el).forEach(b => b.disabled = +b.dataset.g < 0 ? pos <= -3 : pos >= dig.length + 3);
      if (baku) { umpan(U, true, 'Tepat.', q.a); if (!(q.n in catat)) { catat[q.n] = true; poin(s.id, s.judul, true); } } else U.hidden = true;
    };
    const pilih = i => { q = s.soal[i]; siapkan(); $('.rt', el).innerHTML = q.tanya; $$('[data-q]', el).forEach(b => b.setAttribute('aria-pressed', +b.dataset.q === i)); gambar(); };
    $$('[data-g]', el).forEach(b => b.onclick = () => { pos += +b.dataset.g; gambar(); });
    $('[data-u]', el).onclick = () => pilih(s.soal.indexOf(q));
    $$('[data-q]', el).forEach(b => b.onclick = () => pilih(+b.dataset.q)); pilih(0);
  }
};
