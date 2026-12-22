/* @file: mesin/statistik.js. Jenis slide untuk statistika (pemusatan data).
   Dimuat sesudah gambar.js dan sebelum isi.js, hanya oleh materi yang memakainya.
   DATA: s.soal[] = {n, t, data: [...], R: [min, max], langkah, satuan, mode, a}
     mode 'modus'  : diagram titik + tabel frekuensi, tombol menampilkan modus.
     mode 'median' : kartu data, tombol Urutkan lalu Pasangkan dari luar ke dalam.
     mode 'rata'   : diagram titik di atas papan jungkat-jungkit; murid menggeser titik tumpu sampai seimbang.
     mode 'semua'  : murid mengetuk diagram untuk menambah atau menghapus data; modus, median, rata-rata berubah langsung.
                     Dengan ukuran: 'sebar', yang ditampilkan jangkauan, kuartil, jangkauan kuartil, dan simpangan kuartil.
     mode 'jangkauan': diagram titik (bisa dua kelompok: data2, nama: ['A', 'B'], rata: true); tombol menampilkan data terbesar, terkecil, dan jangkauan.
     mode 'kuartil': kartu data, tombol Urutkan, lalu Q2, lalu Q1 dan Q3. Aturan kuartil: Q1 dan Q3 adalah median separuh bawah dan separuh atas;
                     bila banyak data ganjil, median (Q2) tidak ikut separuh mana pun, seperti di buku siswa. */
'use strict';
const STAT = {
  urut: d => [...d].sort((a, b) => a - b),
  jumlah: d => d.reduce((t, x) => t + x, 0),
  rata: d => d.length ? STAT.jumlah(d) / d.length : NaN,
  median: d => { const u = STAT.urut(d), n = u.length; return n ? (n % 2 ? u[(n - 1) / 2] : (u[n / 2 - 1] + u[n / 2]) / 2) : NaN; },
  frek: d => { const m = new Map(); STAT.urut(d).forEach(x => m.set(x, (m.get(x) || 0) + 1)); return m; },
  modus: d => { const f = STAT.frek(d), mx = Math.max(0, ...f.values()); if (!d.length) return { jenis: 'kosong', nilai: [] }; const v = [...f].filter(([, c]) => c === mx).map(([x]) => x);
    if (f.size === 1) return { jenis: 'sama', nilai: v, f: mx }; if (mx === 1) return { jenis: 'tidak', nilai: [], f: 1 }; if (v.length === f.size) return { jenis: 'tidak', nilai: [], f: mx }; return { jenis: v.length > 1 ? 'banyak' : 'satu', nilai: v, f: mx }; },
  kuartil: d => { const u = STAT.urut(d), n = u.length, b = u.slice(0, Math.floor(n / 2)), a = u.slice(Math.ceil(n / 2)); return { q1: STAT.median(b), q2: STAT.median(u), q3: STAT.median(a), b, a, u }; },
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
      const [lo, hi] = q.R, lg = q.langkah || 1, W = 560, H = 400, L = 30, Rr = 30, pw = W - L - Rr, X = v => L + (v - lo) / (hi - lo) * pw, kol = Math.round((hi - lo) / lg) + 1, tiap = kol > 14 ? Math.ceil(kol / 12) : 1;
      const sebar = q.mode === 'kuartil' || (q.mode === 'semua' && q.ukuran === 'sebar');
      const sumbu = (y, lbl = true) => { let g = `<path d="M${L - 10} ${y}H${W - Rr + 10}" stroke="var(--ink)" stroke-width="3"/>`; for (let k = 0; k < kol; k++) { const v = lo + k * lg; g += `<path d="M${X(v)} ${y}v8" stroke="var(--ink)" stroke-width="2"/>` + (lbl && k % tiap === 0 ? `<text x="${X(v)}" y="${y + 28}" text-anchor="middle" class="ax">${tanda(v)}</text>` : ''); } return g; };
      const titik = (d, y, tinggi, warna) => { const f = STAT.frek(d), mx = Math.max(1, ...f.values()), r = Math.max(5, Math.min(15, pw / kol / 2.3, tinggi / mx / 2.2)); let g = ''; f.forEach((c, v) => { for (let j = 0; j < c; j++) g += `<circle cx="${X(v)}" cy="${y - r - j * r * 2.1}" r="${r}" fill="${warna(v)}" stroke="var(--card)" stroke-width="2"/>`; }); return g; };
      let o = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Diagram titik">`;
      if (q.mode === 'jangkauan') { const kel = q.data2 ? [[st.d, 165], [q.data2, 345]] : [[st.d, 330]], tg = q.data2 ? 125 : 270;
        kel.forEach(([d, y], i) => { const mn = Math.min(...d), mxv = Math.max(...d); o += sumbu(y) + titik(d, y, tg - 20, v => st.buka && (v === mn || v === mxv) ? 'var(--gold)' : 'var(--acc)');
          if (q.data2) o += `<text x="${L - 6}" y="${y - tg + 6}" class="ax b">${(q.nama || ['A', 'B'])[i]}</text>`;
          if (q.rata) { const a = STAT.rata(d); o += `<path d="M${X(a)} ${y + 2}l-9 18h18z" fill="var(--ink)"/>`; }
          if (st.buka) { const yb = y - tg + 14; o += `<path d="M${X(mn)} ${yb + 10}V${yb}H${X(mxv)}V${yb + 10}" fill="none" stroke="var(--bad)" stroke-width="3"/><text x="${(X(mn) + X(mxv)) / 2}" y="${yb - 6}" text-anchor="middle" class="ax b" style="fill:var(--bad)">jangkauan ${dk(mxv - mn)}</text>`; } });
        wad.innerHTML = o + '</svg>'; return; }
      const axY = q.mode === 'rata' ? 290 : sebar ? 290 : 330, md = q.mode === 'modus' && st.buka ? STAT.modus(st.d) : null;
      let g = sumbu(axY) + titik(st.d, axY, axY - 40, v => md && md.nilai.includes(v) ? 'var(--gold)' : 'var(--acc)');
      if (q.mode === 'semua' || q.ubah) for (let k = 0; k < kol; k++) { const v = lo + k * lg; g += `<rect class="tk" data-v="${v}" x="${X(v) - pw / kol / 2}" y="20" width="${pw / kol}" height="${axY - 10}" fill="transparent"/>`; }
      if (q.mode === 'rata') { const p = st.p, tor = STAT.jumlah(st.d.map(x => x - p)), span = Math.max(1, (hi - lo)), ang = Math.max(-12, Math.min(12, tor / (st.d.length * span) * 90));
        o += `<g transform="rotate(${ang.toFixed(2)} ${X(p)} ${axY})">${g}</g><path d="M${X(p)} ${axY + 3}l-20 40h40z" fill="var(--gold)" stroke="var(--ink)" stroke-width="2"/><path d="M${L} ${axY + 43}H${W - Rr}" stroke="var(--line)" stroke-width="4"/>`;
        if (st.buka || Math.abs(tor) < 1e-9) o += `<text x="${X(p)}" y="${axY + 72}" text-anchor="middle" class="ax b">titik seimbang ${dk(p)}</text>`; }
      else { o += g; if (q.mode === 'median' && st.buka) { const m = STAT.median(st.d); o += `<path d="M${X(m)} 30V${axY}" stroke="var(--bad)" stroke-width="3" stroke-dasharray="9 6"/><text x="${X(m)}" y="24" text-anchor="middle" class="ax b" style="fill:var(--bad)">median ${dk(m)}</text>`; }
        if (q.mode === 'semua' && !sebar && st.d.length) { const m = STAT.median(st.d), a = STAT.rata(st.d); o += `<path d="M${X(m)} 40V${axY}" stroke="var(--bad)" stroke-width="3" stroke-dasharray="9 6"/><path d="M${X(a)} ${axY + 2}l-11 22h22z" fill="var(--gold)" stroke="var(--ink)" stroke-width="1.5"/><text x="${W - Rr}" y="${H - 8}" text-anchor="end" class="ax"><tspan style="fill:var(--bad)">┊ median</tspan>   ▲ rata-rata</text>`; }
        if (sebar && st.d.length > 1) { const K = STAT.kuartil(st.d), lihat = q.mode === 'semua' ? 3 : st.tahap, yb = axY + 42, mn = Math.min(...st.d), mxv = Math.max(...st.d);
          const garis = (v, nm, w) => `<path d="M${X(v)} 34V${axY}" stroke="${w}" stroke-width="3" stroke-dasharray="9 6"/>${(() => { const dekat = nm !== 'Q2' && Math.abs(X(v) - X(K.q2)) < 36, kiri = nm === 'Q1'; return `<text x="${!dekat ? X(v) : kiri ? Math.min(X(v), X(K.q2) - 14) : Math.max(X(v), X(K.q2) + 14)}" y="26" text-anchor="${dekat ? (kiri ? 'end' : 'start') : 'middle'}" class="ax b" style="fill:${w}">${nm}</text>`; })()}`;
          if (lihat >= 2) o += garis(K.q2, 'Q2', 'var(--bad)');
          if (lihat >= 3 && st.d.length > 3) o += garis(K.q1, 'Q1', 'var(--gold)') + garis(K.q3, 'Q3', 'var(--gold)') + `<path d="M${X(mn)} ${yb + 14}H${X(K.q1)}M${X(K.q3)} ${yb + 14}H${X(mxv)}M${X(mn)} ${yb + 6}v16M${X(mxv)} ${yb + 6}v16" stroke="var(--ink)" stroke-width="2.5"/><rect x="${X(K.q1)}" y="${yb}" width="${Math.max(2, X(K.q3) - X(K.q1))}" height="28" fill="var(--accw)" stroke="var(--acc)" stroke-width="2.5"/><path d="M${X(K.q2)} ${yb}v28" stroke="var(--bad)" stroke-width="3"/><text x="${(X(K.q1) + X(K.q3)) / 2}" y="${yb + 52}" text-anchor="middle" class="ax">50% data di tengah</text>`; } }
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
      if (q.mode === 'jangkauan') { const kel = q.data2 ? [[d, (q.nama || ['A', 'B'])[0]], [q.data2, (q.nama || ['A', 'B'])[1]]] : [[d, '']];
        T.innerHTML = `<table class="tb-m st-r"><tbody>${q.data2 ? `<tr><th></th>${kel.map(([, nm]) => `<th>${nm}</th>`).join('')}</tr>` : ''}<tr><th scope="row">terbesar</th>${kel.map(([x]) => `<td>${st.buka ? dk(Math.max(...x)) : '?'}</td>`).join('')}</tr><tr><th scope="row">terkecil</th>${kel.map(([x]) => `<td>${st.buka ? dk(Math.min(...x)) : '?'}</td>`).join('')}</tr><tr><th scope="row" style="color:var(--bad)">jangkauan</th>${kel.map(([x]) => `<td><b>${st.buka ? dk(Math.max(...x) - Math.min(...x)) : '?'}</b></td>`).join('')}</tr>${q.rata ? `<tr><th scope="row">rata-rata ▲</th>${kel.map(([x]) => `<td>${dk(STAT.rata(x))}</td>`).join('')}</tr>` : ''}</tbody></table>${st.buka ? `<p>Jangkauan = data terbesar − data terkecil.</p>` : `<p>Data mana yang lebih menyebar? Tebak dulu dari diagramnya.</p>`}`; return; }
      const cara = x => { const m = x.length, t = Math.floor(m / 2); return m % 2 ? tanda(x[t]) : x[t - 1] === x[t] ? tanda(x[t]) : `(${tanda(x[t - 1])} + ${tanda(x[t])}) : 2 = ${dk(STAT.median(x))}`; };
      if (q.mode === 'kuartil') { const K = STAT.kuartil(d), u = st.tahap ? K.u : d, h = Math.floor(n / 2);
        const tanda2 = []; if (st.tahap >= 2) { if (n % 2) tanda2.push(['c', (n - 1) / 2, 'Q2']); else tanda2.push(['g', n / 2 - 1, 'Q2']); }
        if (st.tahap >= 3) { const sub = (off, len, nm) => { if (len % 2) tanda2.push(['c', off + (len - 1) / 2, nm]); else tanda2.push(['g', off + len / 2 - 1, nm]); }; sub(0, h, 'Q1'); sub(Math.ceil(n / 2), h, 'Q3'); }
        const grup = i => st.tahap < 3 ? '' : i < h / 2 ? ' g1' : i < h ? ' g2' : (n % 2 && i === h) ? '' : i < Math.ceil(n / 2) + h / 2 ? ' g3' : ' g4';
        T.innerHTML = `<div class="st-k">${u.map((v, i) => { const c = tanda2.find(([t, k]) => t === 'c' && k === i), gg = tanda2.filter(([t, k]) => t === 'g' && k === i); return `<span class="${c ? 'tg' : ''}${grup(i)}">${tanda(v)}${c ? `<small>${c[2]}</small>` : ''}</span>${gg.map(([, , nm]) => `<i class="qd">${nm}</i>`).join('')}`; }).join('')}</div>
          <p>${st.tahap === 0 ? `Banyak data: ${n}. Urutkan dulu dari yang terkecil.` : st.tahap === 1 ? 'Sudah urut. Cari dulu Q2, yaitu median seluruh data.' : ''}</p>${st.tahap >= 2 ? `<div class="formula st-q">${[`Q2 = ${cara(K.u)}${n % 2 ? ' (data tengah)' : ''}`, ...(st.tahap >= 3 ? [`Q1 = ${cara(K.b)} (median separuh bawah)`, `Q3 = ${cara(K.a)} (median separuh atas)`] : [])].map(x => `<p>${x}</p>`).join('')}</div>` : ''}`; return; }
      if (q.ukuran === 'sebar') { const K = n > 1 ? STAT.kuartil(d) : null, j = n ? Math.max(...d) - Math.min(...d) : 0;
        T.innerHTML = `<p class="st-d">${n ? STAT.urut(d).map(tanda).join(', ') : '<i>belum ada data</i>'}</p><table class="tb-m st-r"><tbody><tr><th scope="row">banyak data</th><td>${n}</td></tr><tr><th scope="row">jangkauan</th><td>${n ? dk(j) : '−'}</td></tr><tr><th scope="row">Q1, Q2, Q3</th><td>${K && n > 3 ? `${dk(K.q1)}; ${dk(K.q2)}; ${dk(K.q3)}` : '−'}</td></tr><tr><th scope="row">jangkauan kuartil</th><td>${K && n > 3 ? dk(K.q3 - K.q1) : '−'}</td></tr><tr><th scope="row">simpangan kuartil</th><td>${K && n > 3 ? dk((K.q3 - K.q1) / 2) : '−'}</td></tr></tbody></table><small class="soft">${st.hapus ? 'Mode hapus: ketuk kolom untuk mengurangi satu data.' : 'Ketuk kolom di diagram untuk menambah satu data.'}</small>`; return; }
      const md = STAT.modus(d);
      T.innerHTML = `<p class="st-d">${n ? STAT.urut(d).map(tanda).join(', ') : '<i>belum ada data</i>'}</p><table class="tb-m st-r"><tbody><tr><th scope="row">banyak data</th><td>${n}</td></tr><tr><th scope="row">modus</th><td>${STAT.teksModus(md)}</td></tr><tr><th scope="row" style="color:var(--bad)">median</th><td>${n ? dk(STAT.median(d)) : '−'}</td></tr><tr><th scope="row">rata-rata ▲</th><td>${n ? dk(STAT.rata(d)) : '−'}</td></tr></tbody></table><small class="soft">${st.hapus ? 'Mode hapus: ketuk kolom untuk mengurangi satu data.' : 'Ketuk kolom di diagram untuk menambah satu data.'}</small>`;
    };
    const segar = () => { gambar(); tabel(); $('.vp', el).textContent = q.mode === 'rata' ? dk(st.p) : '';
      if (q.mode === 'rata' && !st.buka && Math.abs(STAT.jumlah(st.d.map(x => x - st.p))) < 1e-9) { if (!catat[q.n]) { catat[q.n] = true; poin(s.id, s.judul, true); } umpan(U, true, 'Seimbang.', `Titik seimbangnya ${dk(st.p)}. Coba hitung rata-ratanya: apakah sama? ${q.a || ''}`); } };
    const tombolA = () => { A.hidden = false; Bb.hidden = true;
      if (q.mode === 'modus') A.textContent = 'Tampilkan modus';
      else if (q.mode === 'median') { A.textContent = !st.urut ? 'Urutkan' : 'Pasangkan'; A.disabled = st.buka; Bb.hidden = !st.urut || st.buka; Bb.textContent = 'Langsung ke median'; }
      else if (q.mode === 'rata') A.textContent = 'Tampilkan rata-rata';
      else if (q.mode === 'jangkauan') { A.textContent = 'Tampilkan jangkauan'; A.disabled = st.buka; }
      else if (q.mode === 'kuartil') { A.textContent = ['Urutkan', 'Tentukan Q2', 'Tentukan Q1 dan Q3', 'Semua kuartil tampil'][st.tahap]; A.disabled = st.tahap >= 3; }
      else { A.textContent = st.hapus ? 'Mode tambah' : 'Mode hapus'; Bb.hidden = false; Bb.textContent = 'Kosongkan'; } };
    const awal = () => { st = { d: [...q.data], buka: false, tahap: 0, urut: false, k: 0, hapus: false, p: q.tumpu ?? q.R[0] + Math.round((q.R[1] - q.R[0]) / 2) }; U.hidden = true; A.disabled = false; $('.atur', el).hidden = q.mode !== 'rata'; tombolA(); segar(); };
    const pilih = i => { q = s.soal[i]; $('.rt', el).innerHTML = q.t; $$('[data-q]', el).forEach(b => b.setAttribute('aria-pressed', +b.dataset.q === i)); awal(); };
    A.onclick = () => {
      if (q.mode === 'modus') { st.buka = true; segar(); umpan(U, 'info', 'Modusnya.', q.a || ''); }
      else if (q.mode === 'median') { const n = st.d.length; if (!st.urut) st.urut = true; else { st.k++; if (n - 2 * st.k <= 2) { st.buka = true; umpan(U, 'info', 'Mediannya.', q.a || ''); } } tombolA(); segar(); }
      else if (q.mode === 'rata') { st.buka = true; st.p = STAT.rata(st.d); segar(); umpan(U, 'info', 'Rata-ratanya.', `Titik seimbang papan sama dengan rata-rata. ${q.a || ''}`); }
      else if (q.mode === 'jangkauan') { st.buka = true; tombolA(); segar(); umpan(U, 'info', 'Jangkauannya.', q.a || ''); }
      else if (q.mode === 'kuartil') { st.tahap = Math.min(3, st.tahap + 1); if (st.tahap === 3) umpan(U, 'info', 'Kuartilnya.', q.a || ''); tombolA(); segar(); }
      else { st.hapus = !st.hapus; tombolA(); tabel(); } };
    Bb.onclick = () => { if (q.mode === 'median') { const n = st.d.length; st.k = Math.floor((n - 1) / 2); st.buka = true; umpan(U, 'info', 'Mediannya.', q.a || ''); tombolA(); segar(); } else { st.d = []; segar(); } };
    $('[data-u]', el).onclick = awal;
    $$('[data-p]', el).forEach(b => b.onclick = () => { const g = q.geser || q.langkah || 1; st.p = Math.max(q.R[0], Math.min(q.R[1], Math.round((st.p + +b.dataset.p * g) * 1000) / 1000)); st.buka = false; U.hidden = true; segar(); });
    wad.addEventListener('click', e => { const t = e.target.closest('.tk'); if (!t) return; const v = +t.dataset.v; if (st.hapus) { const k = st.d.indexOf(v); if (k >= 0) st.d.splice(k, 1); } else if (st.d.filter(x => x === v).length < 12) st.d.push(v); U.hidden = true; segar(); });
    $$('[data-q]', el).forEach(b => b.onclick = () => pilih(+b.dataset.q)); pilih(0);
  }
};
