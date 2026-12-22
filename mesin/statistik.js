/* @file: mesin/statistik.js. Jenis slide untuk statistika (pemusatan data).
   Dimuat sesudah gambar.js dan sebelum isi.js, hanya oleh materi yang memakainya.
   DATA: s.soal[] = {n, t, data: [...], R: [min, max], langkah, satuan, mode, a}
     mode 'modus'  : diagram titik + tabel frekuensi, tombol menampilkan modus.
     mode 'median' : kartu data, tombol Urutkan lalu Pasangkan dari luar ke dalam.
     mode 'rata'   : diagram titik di atas papan jungkat-jungkit; murid menggeser titik tumpu sampai seimbang.
     mode 'semua'  : murid mengetuk diagram untuk menambah atau menghapus data; modus, median, rata-rata berubah langsung. */
'use strict';
const STAT = {
  urut: d => [...d].sort((a, b) => a - b),
  jumlah: d => d.reduce((t, x) => t + x, 0),
  rata: d => d.length ? STAT.jumlah(d) / d.length : NaN,
  median: d => { const u = STAT.urut(d), n = u.length; return n ? (n % 2 ? u[(n - 1) / 2] : (u[n / 2 - 1] + u[n / 2]) / 2) : NaN; },
  frek: d => { const m = new Map(); STAT.urut(d).forEach(x => m.set(x, (m.get(x) || 0) + 1)); return m; },
  modus: d => { const f = STAT.frek(d), mx = Math.max(0, ...f.values()); if (!d.length) return { jenis: 'kosong', nilai: [] }; const v = [...f].filter(([, c]) => c === mx).map(([x]) => x);
    if (f.size === 1) return { jenis: 'sama', nilai: v, f: mx }; if (mx === 1) return { jenis: 'tidak', nilai: [], f: 1 }; if (v.length === f.size) return { jenis: 'tidak', nilai: [], f: mx }; return { jenis: v.length > 1 ? 'banyak' : 'satu', nilai: v, f: mx }; },
  dk: v => { const r = Math.round(v * 100) / 100; return tanda(String(r).replace('.', ',')); },
  teksModus: m => m.jenis === 'kosong' ? '−' : m.jenis === 'tidak' ? 'tidak ada' : m.nilai.map(x => STAT.dk(x)).join(' dan ')
};

const TIPE_STAT = {
  data(s, el) {
    el.innerHTML = kpl(s) + `<div class="chips" role="group" aria-label="Pilih soal">${s.soal.map((q, i) => `<button type="button" class="chip" data-q="${i}" aria-pressed="${!i}">${i + 1}. ${q.n}</button>`).join('')}</div>
      <div class="gk rl w1 gf st"><div class="kartu layar"><div class="svg"></div></div><div class="sisi"><p class="lead rt"></p><div class="kartu tb"></div>
      <div class="aksi atur" hidden><span class="hitung"><b>titik tumpu</b><button type="button" class="btn o s" data-p="-1" aria-label="Geser titik tumpu ke kiri">−</button><output class="vp"></output><button type="button" class="btn o s" data-p="1" aria-label="Geser titik tumpu ke kanan">+</button></span></div>
      <div class="umpan" hidden aria-live="polite"></div><div class="aksi"><button type="button" class="btn" data-a></button><button type="button" class="btn o" data-b hidden></button><button type="button" class="btn o" data-u>↺ Ulang</button></div></div></div>`;
    const U = $('.umpan', el), wad = $('.svg', el), T = $('.tb', el), A = $('[data-a]', el), Bb = $('[data-b]', el); let q, st, catat = {};
    const dk = STAT.dk;
    const gambar = () => {
      const [lo, hi] = q.R, lg = q.langkah || 1, W = 560, H = 400, L = 30, Rr = 30, axY = q.mode === 'rata' ? 290 : 330, pw = W - L - Rr, X = v => L + (v - lo) / (hi - lo) * pw;
      const f = STAT.frek(st.d), mx = Math.max(1, ...f.values()), kol = Math.round((hi - lo) / lg) + 1, r = Math.max(6, Math.min(15, pw / kol / 2.3, (axY - 40) / mx / 2.2));
      const md = q.mode === 'modus' && st.buka ? STAT.modus(st.d) : null;
      let g = `<path d="M${L - 10} ${axY}H${W - Rr + 10}" stroke="var(--ink)" stroke-width="3"/>`;
      const tiap = kol > 14 ? Math.ceil(kol / 12) : 1;
      for (let k = 0; k < kol; k++) { const v = lo + k * lg; g += `<path d="M${X(v)} ${axY}v8" stroke="var(--ink)" stroke-width="2"/>` + (k % tiap === 0 ? `<text x="${X(v)}" y="${axY + 28}" text-anchor="middle" class="ax">${tanda(v)}</text>` : ''); }
      f.forEach((c, v) => { for (let j = 0; j < c; j++) { const hl = md && md.nilai.includes(v); g += `<circle cx="${X(v)}" cy="${axY - r - j * r * 2.1}" r="${r}" fill="${hl ? 'var(--gold)' : 'var(--acc)'}" stroke="var(--card)" stroke-width="2"/>`; } });
      if (q.mode === 'semua' || q.ubah) for (let k = 0; k < kol; k++) { const v = lo + k * lg; g += `<rect class="tk" data-v="${v}" x="${X(v) - pw / kol / 2}" y="20" width="${pw / kol}" height="${axY - 10}" fill="transparent"/>`; }
      let o = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Diagram titik">`;
      if (q.mode === 'rata') { const p = st.p, tor = STAT.jumlah(st.d.map(x => x - p)), span = Math.max(1, (hi - lo)), ang = Math.max(-12, Math.min(12, tor / (st.d.length * span) * 90));
        o += `<g transform="rotate(${ang.toFixed(2)} ${X(p)} ${axY})">${g}</g><path d="M${X(p)} ${axY + 3}l-20 40h40z" fill="var(--gold)" stroke="var(--ink)" stroke-width="2"/><path d="M${L} ${axY + 43}H${W - Rr}" stroke="var(--line)" stroke-width="4"/>`;
        if (st.buka || Math.abs(tor) < 1e-9) o += `<text x="${X(p)}" y="${axY + 72}" text-anchor="middle" class="ax b">titik seimbang ${dk(p)}</text>`; }
      else { o += g; if (q.mode === 'median' && st.buka) { const m = STAT.median(st.d); o += `<path d="M${X(m)} 30V${axY}" stroke="var(--bad)" stroke-width="3" stroke-dasharray="9 6"/><text x="${X(m)}" y="24" text-anchor="middle" class="ax b" style="fill:var(--bad)">median ${dk(m)}</text>`; }
        if (q.mode === 'semua' && st.d.length) { const m = STAT.median(st.d), a = STAT.rata(st.d); o += `<path d="M${X(m)} 40V${axY}" stroke="var(--bad)" stroke-width="3" stroke-dasharray="9 6"/><path d="M${X(a)} ${axY + 2}l-11 22h22z" fill="var(--gold)" stroke="var(--ink)" stroke-width="1.5"/><text x="${W - Rr}" y="${H - 8}" text-anchor="end" class="ax"><tspan style="fill:var(--bad)">┊ median</tspan>   ▲ rata-rata</text>`; } }
      wad.innerHTML = o + '</svg>';
    };
    const tabel = () => {
      const d = st.d, n = d.length, sat = q.satuan ? ' ' + q.satuan : '';
      if (q.mode === 'modus') { const f = STAT.frek(d), md = STAT.modus(d);
        T.innerHTML = `<div class="st-w"><table class="tb-m tb-g st-f"><tbody><tr><th scope="row">data</th>${[...f.keys()].map(v => `<td>${tanda(v)}</td>`).join('')}</tr><tr><th scope="row">frekuensi</th>${[...f].map(([v, c]) => `<td${st.buka && md.nilai.includes(v) ? ' class="hl"' : ''}>${c}</td>`).join('')}</tr></tbody></table></div>
          <p>${st.buka ? (md.jenis === 'tidak' ? `<b>Tidak ada modus:</b> ${md.f === 1 ? 'setiap data muncul satu kali' : 'semua nilai muncul sama sering'}.` : md.jenis === 'sama' ? `Semua data sama, jadi <b>modusnya ${dk(md.nilai[0])}${sat}</b>.` : `<b>Modus = ${STAT.teksModus(md)}${sat}</b>${md.jenis === 'banyak' ? ' (lebih dari satu modus)' : ''}, muncul ${md.f} kali.`) : `Banyak data: ${n}. Nilai mana yang paling sering muncul?`}</p>`; return; }
      if (q.mode === 'median') { const u = st.urut ? STAT.urut(d) : d, k = st.k, mid = n % 2 ? [(n - 1) / 2] : [n / 2 - 1, n / 2];
        T.innerHTML = `<div class="st-k">${u.map((v, i) => { const pas = st.urut && (i < k || i >= n - k), tg = st.urut && st.buka && mid.includes(i); return `<span class="${pas ? 'ps' : ''}${tg ? ' tg' : ''}">${tanda(v)}${pas ? `<small>${Math.min(i, n - 1 - i) + 1}</small>` : ''}</span>`; }).join('')}</div>
          <p>${!st.urut ? `Banyak data: ${n} (${n % 2 ? 'ganjil' : 'genap'}). Urutkan dulu dari yang terkecil.` : st.buka ? (n % 2 ? `Tersisa satu data di tengah: <b>median = ${dk(u[mid[0]])}${sat}</b>.` : `Tersisa dua data di tengah.<br>${langkahHTML([`median = (${tanda(u[mid[0]])} + ${tanda(u[mid[1]])}) : 2`, `= ${dk(u[mid[0]] + u[mid[1]])} : 2`, `= ${dk((u[mid[0]] + u[mid[1]]) / 2)}`])}`) : `Sudah urut. Pasangkan data dari ujung kiri dan kanan, sampai tersisa ${n % 2 ? 'satu' : 'dua'} di tengah.`}</p>`; return; }
      if (q.mode === 'rata') { const p = st.p, kiri = STAT.jumlah(d.filter(x => x < p).map(x => p - x)), kanan = STAT.jumlah(d.filter(x => x > p).map(x => x - p)), sum = STAT.jumlah(d), a = sum / n;
        T.innerHTML = `<p>Data: ${d.map(tanda).join(', ')}</p><p>Jarak ke titik tumpu: kiri <b>${dk(kiri)}</b>, kanan <b>${dk(kanan)}</b>. ${Math.abs(kiri - kanan) < 1e-9 ? '<b>Seimbang.</b>' : kiri > kanan ? 'Papan miring ke kiri.' : 'Papan miring ke kanan.'}</p>${st.buka ? `<p class="formula">${langkahHTML([`rata-rata = ${n <= 8 ? '(' + d.map(tanda).join(' + ') + ')' : 'jumlah data'} : ${n}`, `= ${dk(sum)} : ${n}`, `= ${dk(a)}${sat}`])}</p>` : ''}`; return; }
      const md = STAT.modus(d);
      T.innerHTML = `<p class="st-d">${n ? STAT.urut(d).map(tanda).join(', ') : '<i>belum ada data</i>'}</p><table class="tb-m st-r"><tbody><tr><th scope="row">banyak data</th><td>${n}</td></tr><tr><th scope="row">modus</th><td>${STAT.teksModus(md)}</td></tr><tr><th scope="row" style="color:var(--bad)">median</th><td>${n ? dk(STAT.median(d)) : '−'}</td></tr><tr><th scope="row">rata-rata ▲</th><td>${n ? dk(STAT.rata(d)) : '−'}</td></tr></tbody></table><small class="soft">${st.hapus ? 'Mode hapus: ketuk kolom untuk mengurangi satu data.' : 'Ketuk kolom di diagram untuk menambah satu data.'}</small>`;
    };
    const segar = () => { gambar(); tabel(); $('.vp', el).textContent = q.mode === 'rata' ? dk(st.p) : '';
      if (q.mode === 'rata' && !st.buka && Math.abs(STAT.jumlah(st.d.map(x => x - st.p))) < 1e-9) { if (!catat[q.n]) { catat[q.n] = true; poin(s.id, s.judul, true); } umpan(U, true, 'Seimbang.', `Titik seimbangnya ${dk(st.p)}. Coba hitung rata-ratanya: apakah sama? ${q.a || ''}`); } };
    const tombolA = () => { A.hidden = false; Bb.hidden = true;
      if (q.mode === 'modus') A.textContent = 'Tampilkan modus';
      else if (q.mode === 'median') { A.textContent = !st.urut ? 'Urutkan' : 'Pasangkan'; A.disabled = st.buka; Bb.hidden = !st.urut || st.buka; Bb.textContent = 'Langsung ke median'; }
      else if (q.mode === 'rata') A.textContent = 'Tampilkan rata-rata';
      else { A.textContent = st.hapus ? 'Mode tambah' : 'Mode hapus'; Bb.hidden = false; Bb.textContent = 'Kosongkan'; } };
    const awal = () => { st = { d: [...q.data], buka: false, urut: false, k: 0, hapus: false, p: q.tumpu ?? q.R[0] + Math.round((q.R[1] - q.R[0]) / 2) }; U.hidden = true; A.disabled = false; $('.atur', el).hidden = q.mode !== 'rata'; tombolA(); segar(); };
    const pilih = i => { q = s.soal[i]; $('.rt', el).innerHTML = q.t; $$('[data-q]', el).forEach(b => b.setAttribute('aria-pressed', +b.dataset.q === i)); awal(); };
    A.onclick = () => {
      if (q.mode === 'modus') { st.buka = true; segar(); umpan(U, 'info', 'Modusnya.', q.a || ''); }
      else if (q.mode === 'median') { const n = st.d.length; if (!st.urut) st.urut = true; else { st.k++; if (n - 2 * st.k <= 2) { st.buka = true; umpan(U, 'info', 'Mediannya.', q.a || ''); } } tombolA(); segar(); }
      else if (q.mode === 'rata') { st.buka = true; st.p = STAT.rata(st.d); segar(); umpan(U, 'info', 'Rata-ratanya.', `Titik seimbang papan sama dengan rata-rata. ${q.a || ''}`); }
      else { st.hapus = !st.hapus; tombolA(); tabel(); } };
    Bb.onclick = () => { if (q.mode === 'median') { const n = st.d.length; st.k = Math.floor((n - 1) / 2); st.buka = true; umpan(U, 'info', 'Mediannya.', q.a || ''); tombolA(); segar(); } else { st.d = []; segar(); } };
    $('[data-u]', el).onclick = awal;
    $$('[data-p]', el).forEach(b => b.onclick = () => { const g = q.geser || q.langkah || 1; st.p = Math.max(q.R[0], Math.min(q.R[1], Math.round((st.p + +b.dataset.p * g) * 1000) / 1000)); st.buka = false; U.hidden = true; segar(); });
    wad.addEventListener('click', e => { const t = e.target.closest('.tk'); if (!t) return; const v = +t.dataset.v; if (st.hapus) { const k = st.d.indexOf(v); if (k >= 0) st.d.splice(k, 1); } else if (st.d.filter(x => x === v).length < 12) st.d.push(v); U.hidden = true; segar(); });
    $$('[data-q]', el).forEach(b => b.onclick = () => pilih(+b.dataset.q)); pilih(0);
  }
};
