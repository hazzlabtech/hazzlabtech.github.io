/* @file: mesin/graph.js. Jenis slide untuk struktur data graph (Informatika IX).
   Dimuat sesudah gambar.js dan sebelum isi.js, hanya oleh materi yang memakainya.
   Graph ditulis sebagai objek: { simpul: { Nama: [x, y] }, ruas: [[dari, ke, bobot atau label]], arah: true bila berarah }. Koordinat dalam kotak 600 x 420.
   Slide 'istilahgraph': s.soal[] = {n, graf, tugas: [{t, jawab: [nama], salah}], tanya, a}. Murid mengetuk simpul lalu memeriksa.
   Slide 'susungraph': s.soal[] = {n, graf (ruas diisi dari kartu), kartu: [{t, ruas: [[a, b, label]]}], otomatis, telusur: {dari, ke}, tanya, a}.
     Tanpa otomatis: murid memilih kartu lalu mengetuk dua simpul ujungnya (berurutan bila berarah). Dengan otomatis: kartu langsung memasang ruasnya.
     Bila ada telusur, sesudah semua kartu terpasang murid mengetuk simpul satu per satu dari 'dari' sampai 'ke' mengikuti ruas.
   Slide 'rutegraph': s.soal[] = {n, graf berbobot, mode: 'rute' dengan dari, ke; atau mode: 'jangkau' dengan dari, batas; satuan, tanya, a}.
     'rute': murid menyusun rute dengan mengetuk simpul; selesai bila rute terpendek ditemukan. 'jangkau': murid menandai simpul yang tidak terjangkau dalam batas jarak. */
'use strict';
const WG = { ink: 'var(--ink)', biru: '#3c8dbc', jingga: '#e07b39', hijau: '#4c9a2a', merah: '#c2410c', emas: '#c99a1a', abu: '#9aa5a0', pucat: '#f5e7c3' };
const GELAPG = new Set([WG.biru, WG.hijau, WG.merah, WG.emas, WG.jingga]);
/* Ukuran kotak simpul dari panjang namanya. */
const ukuranSimpul = (t, f) => ({ w: Math.max(54, t.length * f * .62 + 22), h: f + 22 });
/* Titik di tepi kotak simpul (pusat cx, cy) ke arah (dx, dy). */
const tepi = (cx, cy, u, dx, dy) => { const k = Math.min(Math.abs(dx) > 1e-6 ? (u.w / 2 + 3) / Math.abs(dx) : 1e9, Math.abs(dy) > 1e-6 ? (u.h / 2 + 3) / Math.abs(dy) : 1e9); return [cx + dx * k, cy + dy * k]; };
/* Gambar graph. o = {f, warna(nama), warnaRuas(i), tebal(i), label(i) teks di ruas, catatan(nama) teks kecil di bawah simpul, judul}. */
let nomorGraph = 0;
/* Id penanda panah dibuat unik per gambar: id yang sama di slide tersembunyi membuat panah tidak tampil. */
function gambarGraph(g, o = {}) {
  const uid = 'g' + (++nomorGraph) + '_', f = o.f || 17, S = g.simpul, U = {}; Object.keys(S).forEach(n => U[n] = ukuranSimpul(n, f));
  let sisi = '', teks = '', kotak = '';
  const sudah = {};
  g.ruas.forEach((r, i) => {
    const [a, b] = r, [x1, y1] = S[a], [x2, y2] = S[b], w = o.warnaRuas ? o.warnaRuas(i) : WG.ink, tb = o.tebal ? o.tebal(i) : 2.5;
    const kunci = [a, b].sort().join('|'), ke = (sudah[kunci] = (sudah[kunci] || 0) + 1), dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1;
    const lengkung = g.arah ? 22 : (ke > 1 ? 26 : 0), nx = -dy / L, ny = dx / L, cx = (x1 + x2) / 2 + nx * lengkung, cy = (y1 + y2) / 2 + ny * lengkung;
    const [sx, sy] = tepi(x1, y1, U[a], cx - x1, cy - y1), [ex, ey] = tepi(x2, y2, U[b], cx - x2, cy - y2);
    sisi += `<path d="M${sx} ${sy}Q${cx} ${cy} ${ex} ${ey}" fill="none" stroke="${w}" stroke-width="${tb}"${g.arah ? `  marker-end="url(#${uid}ujung${w === WG.ink ? '' : w.slice(1)})"` : ''}/>`;
    const t = o.label ? o.label(i) : r[2];
    if (t !== undefined && t !== '') { const mx = .25 * sx + .5 * cx + .25 * ex, my = .25 * sy + .5 * cy + .25 * ey, lw = String(t).length * 9 + 14;
      teks += `<rect x="${mx - lw / 2}" y="${my - 13}" width="${lw}" height="26" rx="8" fill="#fff" stroke="${w}" stroke-width="1.5"/><text x="${mx}" y="${my + 6}" text-anchor="middle" font-size="16" font-weight="800" fill="${WG.ink}">${t}</text>`; }
  });
  Object.keys(S).forEach(n => { const [x, y] = S[n], u = U[n], isi = o.warna ? o.warna(n) : '#fff';
    kotak += `<g data-n="${n}" style="cursor:pointer"><rect x="${x - u.w / 2}" y="${y - u.h / 2}" width="${u.w}" height="${u.h}" rx="${u.h / 2}" fill="${isi}" stroke="${WG.ink}" stroke-width="2.5"/><text x="${x}" y="${y + f * .35}" text-anchor="middle" font-size="${f}" font-weight="800" fill="${GELAPG.has(isi) ? '#fff' : WG.ink}">${n}</text>${o.catatan && o.catatan(n) ? `<text x="${x}" y="${y + u.h / 2 + 17}" text-anchor="middle" font-size="15" font-weight="800" fill="${WG.merah}">${o.catatan(n)}</text>` : ''}</g>`; });
  const mk = (id, w) => `<marker id="${uid}ujung${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${w}"/></marker>`;
  return `<svg viewBox="0 0 600 420" role="img" aria-label="${o.label_ || 'Struktur data graph'}"><defs>${mk('', '#2b2118')}${[WG.jingga, WG.hijau, WG.merah, WG.biru].map(w => mk(w.slice(1), w)).join('')}</defs>${o.judul ? `<text x="300" y="24" text-anchor="middle" font-size="20" font-weight="800" fill="${WG.ink}">${o.judul}</text>` : ''}${sisi}${teks}${kotak}</svg>`;
}
/* Tetangga: berarah hanya mengikuti panah. */
const tetangga = (g, n) => g.ruas.filter(r => r[0] === n || (!g.arah && r[1] === n)).map(r => ({ ke: r[0] === n ? r[1] : r[0], w: +r[2] || 0, r }));
/* Jarak terpendek dari satu simpul ke semua simpul (Dijkstra sederhana). */
function jarakDari(g, awal) {
  const d = {}, sel = new Set(); Object.keys(g.simpul).forEach(n => d[n] = Infinity); d[awal] = 0;
  for (;;) { let u = null; Object.keys(d).forEach(n => { if (!sel.has(n) && d[n] < Infinity && (u === null || d[n] < d[u])) u = n; }); if (u === null) break; sel.add(u);
    tetangga(g, u).forEach(t => { if (d[u] + t.w < d[t.ke]) d[t.ke] = d[u] + t.w; }); }
  return d;
}
const indeksRuas = (g, a, b) => g.ruas.findIndex(r => (r[0] === a && r[1] === b) || (!g.arah && r[0] === b && r[1] === a));
const pilihanG = s => `<div class="chips" role="group" aria-label="Pilih percobaan">${s.soal.map((q, i) => `<button type="button" class="chip" data-q="${i}" aria-pressed="${!i}">${q.n}</button>`).join('')}</div>`;
const kerangkaG = (s, panel) => kpl(s) + pilihanG(s) + `<div class="gk rl w1 gf"><div class="kartu layar"><div class="vw" style="flex:1;display:flex;align-items:center;justify-content:center;padding:.4em;overflow:hidden"></div></div><div class="sisi" style="gap:.4em"><p class="lead rt"></p>${panel}<div class="umpan" hidden aria-live="polite"></div></div></div>`;
const selesaiG = (s, U, q, catat) => { umpan(U, 'info', 'Temuan.', q.a); if (!(q.n in catat)) { catat[q.n] = true; poin(s.id, s.judul, true); } };
const tandaiPilihan = (el, i) => $$('[data-q]', el).forEach(t => t.setAttribute('aria-pressed', +t.dataset.q === i));
const merahG = t => `<span style="color:var(--bad,#c2410c)">${t}</span>`, hijauG = t => `<b style="color:#4c9a2a">${t}</b>`;
const TIPE_GRAPH = {
  istilahgraph(s, el) {
    el.innerHTML = kerangkaG(s, `<div class="aksi nn" role="group" aria-label="Pilih tugas" style="gap:.3em;font-size:.85em"></div><div class="kartu hs" style="padding:.35em .7em;line-height:1.45"></div><div class="aksi"><button type="button" class="btn" data-m>Periksa</button><button type="button" class="btn o" data-u>Hapus pilihan</button></div>`);
    const V = $('.vw', el), HS = $('.hs', el), U = $('.umpan', el); let q, k, pilih, hasil, benar; const catat = {};
    const gambar = () => {
      const tg = q.tugas[k];
      V.innerHTML = gambarGraph(q.graf, { warna: n => pilih.has(n) ? (hasil === false ? WG.merah : hasil ? WG.hijau : WG.biru) : '#fff' });
      $$('[data-n]', V).forEach(g => g.onclick = () => { const n = g.dataset.n; pilih.has(n) ? pilih.delete(n) : pilih.add(n); hasil = null; gambar(); });
      HS.innerHTML = `<b>${tg.t}</b>${hasil === false ? '<br>' + merahG('Belum tepat. ' + (tg.salah || 'Periksa lagi setiap ruas.')) : hasil ? '<br>' + hijauG('Tepat: ' + tg.jawab.join(', ') + '.') : ''}`;
      $$('[data-k]', el).forEach(t => { t.setAttribute('aria-pressed', +t.dataset.k === k); t.textContent = (benar.has(+t.dataset.k) ? '✓ ' : '') + (+t.dataset.k + 1); });
      if (benar.size >= q.tugas.length) selesaiG(s, U, q, catat); else U.hidden = true;
    };
    const ke = j => { k = j; pilih = new Set(); hasil = null; gambar(); };
    const mulai = i => { q = s.soal[i]; benar = new Set(); $('.rt', el).innerHTML = q.tanya;
      $('.nn', el).innerHTML = '<span class="soft">tugas</span>' + q.tugas.map((t, j) => `<button type="button" class="chip" data-k="${j}" aria-pressed="false">${j + 1}</button>`).join('');
      $$('[data-k]', el).forEach(t => t.onclick = () => ke(+t.dataset.k)); tandaiPilihan(el, i); ke(0); };
    $('[data-m]', el).onclick = () => { const j = q.tugas[k].jawab; hasil = j.length === pilih.size && j.every(t => pilih.has(t)); if (hasil) { benar.add(k); const nx = k + 1; if (nx < q.tugas.length && !benar.has(nx)) { gambar(); setTimeout(() => { if (k === nx - 1 && q.tugas[nx]) ke(nx); }, 1100); return; } } gambar(); };
    $('[data-u]', el).onclick = () => ke(k);
    $$('[data-q]', el).forEach(t => t.onclick = () => mulai(+t.dataset.q)); mulai(0);
  },
  susungraph(s, el) {
    el.innerHTML = kerangkaG(s, `<div class="aksi nn" role="group" aria-label="Kartu yang belum dipasang" style="gap:.3em;font-size:.85em"></div><div class="kartu hs" style="padding:.35em .7em;line-height:1.45"></div><div class="aksi"><button type="button" class="btn o" data-semua hidden>Pasang semua</button><button type="button" class="btn o" data-u aria-label="Ulang">↺ ulang</button></div>`);
    const V = $('.vw', el), HS = $('.hs', el), U = $('.umpan', el); let q, g, sisa, pilih, ujung, pesan, jalan; const catat = {};
    const pasang = kt => { kt.ruas.forEach(r => g.ruas.push(r)); sisa = sisa.filter(x => x !== kt); };
    const gambar = () => {
      const lewat = new Set(); if (jalan) for (let j = 1; j < jalan.length; j++) lewat.add(indeksRuas(g, jalan[j - 1], jalan[j]));
      V.innerHTML = gambarGraph(g, { f: 16, warna: n => n === ujung ? WG.emas : jalan && jalan[jalan.length - 1] === n ? (n === q.telusur.ke ? WG.hijau : WG.emas) : jalan && jalan.includes(n) ? '#fbe3c8' : q.telusur && !sisa.length && n === q.telusur.ke ? WG.pucat : '#fff', warnaRuas: i => lewat.has(i) ? WG.jingga : WG.ink, tebal: i => lewat.has(i) ? 5 : 2.5 });
      $$('[data-n]', V).forEach(e => e.onclick = () => ketuk(e.dataset.n));
      $('.nn', el).innerHTML = sisa.map((kt, j) => `<button type="button" class="chip" data-c="${q.kartu.indexOf(kt)}" aria-pressed="${kt === pilih}">${kt.t}</button>`).join('');
      $$('[data-c]', el).forEach(b => b.onclick = () => { const kt = q.kartu[+b.dataset.c]; if (q.otomatis) { pasang(kt); pesan = hijauG(kt.t + ' dipasang.'); } else { pilih = kt; ujung = null; pesan = `Ketuk ${g.arah ? 'simpul asal, lalu simpul tujuan' : 'kedua simpul'} untuk <b>${kt.t}</b>.`; } gambar(); });
      $('[data-semua]', el).hidden = !q.otomatis || !sisa.length;
      const selesai = !sisa.length && (!q.telusur || (jalan && jalan[jalan.length - 1] === q.telusur.ke));
      if (sisa.length) HS.innerHTML = pesan || (q.otomatis ? 'Ketuk kartu satu per satu. Perhatikan arah panahnya.' : 'Pilih kartu, lalu ketuk simpul ujung-ujungnya.');
      else if (q.telusur) { const lbl = jalan.slice(1).map((n, j) => g.ruas[indeksRuas(g, jalan[j], n)][2]).filter(Boolean);
        HS.innerHTML = `<p style="margin:0">${pesan || `Semua ruas terpasang. Sekarang telusuri dari <b>${q.telusur.dari}</b> ke <b>${q.telusur.ke}</b>: ketuk simpul satu per satu mengikuti ${g.arah ? 'arah panah' : 'ruas'}.`}</p><p style="margin:0">Rute: <b>${jalan.join(' → ')}</b>${lbl.length ? ` · lewat ${lbl.join(', ')}` : ''}</p>`; }
      else HS.innerHTML = hijauG('Semua ruas terpasang.');
      if (selesai) selesaiG(s, U, q, catat); else U.hidden = true;
    };
    const ketuk = n => {
      if (sisa.length) {
        if (q.otomatis) { pesan = 'Pilih kartu di panel; ruasnya terpasang sendiri.'; return gambar(); }
        if (!pilih) { pesan = 'Pilih dulu satu kartu di panel.'; return gambar(); }
        if (!ujung) { ujung = n; pesan = `Dari <b>${n}</b> ke simpul mana?`; return gambar(); }
        const [a, b] = pilih.ruas[0], cocok = g.arah ? ujung === a && n === b : (ujung === a && n === b) || (ujung === b && n === a);
        if (cocok) { pasang(pilih); pesan = hijauG(pilih.t + ' dipasang.'); pilih = null; }
        else pesan = merahG(`Bukan itu. ${pilih.t} menghubungkan ${a} ${g.arah ? 'ke' : 'dan'} ${b}.`);
        ujung = null; return gambar();
      }
      if (!q.telusur) return;
      const akhir = jalan[jalan.length - 1];
      if (akhir === q.telusur.ke) return;
      if (indeksRuas(g, akhir, n) < 0) pesan = merahG(`Tidak ada ${g.arah ? 'panah' : 'ruas'} dari ${akhir} ke ${n}.`);
      else { jalan.push(n); pesan = n === q.telusur.ke ? hijauG(`Sampai di ${n}.`) : ''; }
      gambar();
    };
    const mulai = i => { q = s.soal[i]; g = { simpul: q.graf.simpul, ruas: [], arah: !!q.graf.arah }; sisa = [...q.kartu]; pilih = null; ujung = null; pesan = ''; jalan = q.telusur ? [q.telusur.dari] : null; $('.rt', el).innerHTML = q.tanya; tandaiPilihan(el, i); gambar(); };
    $('[data-semua]', el).onclick = () => { [...sisa].forEach(pasang); pesan = ''; gambar(); };
    $('[data-u]', el).onclick = () => { if (!sisa.length && q.telusur && jalan.length > 1) { jalan = [q.telusur.dari]; pesan = 'Rute dihapus. Mulai lagi.'; gambar(); } else mulai(s.soal.indexOf(q)); };
    $$('[data-q]', el).forEach(t => t.onclick = () => mulai(+t.dataset.q)); mulai(0);
  },
  rutegraph(s, el) {
    el.innerHTML = kerangkaG(s, `<div class="kartu hs" style="padding:.35em .7em;line-height:1.45"></div><div class="aksi"><button type="button" class="btn" data-m>Periksa</button><button type="button" class="btn o" data-j>Tunjukkan jarak</button><button type="button" class="btn o" data-b>Mundur satu</button><button type="button" class="btn o" data-u aria-label="Ulang">↺</button></div>`);
    const V = $('.vw', el), HS = $('.hs', el), U = $('.umpan', el); let q, d, jalan, tanda, hasil, lihat, ketemu; const catat = {};
    const sat = () => q.satuan || 'km', panjang = () => jalan.slice(1).reduce((t, n, j) => t + +q.graf.ruas[indeksRuas(q.graf, jalan[j], n)][2], 0);
    const gambar = () => {
      const lewat = new Set(); if (q.mode === 'rute') for (let j = 1; j < jalan.length; j++) lewat.add(indeksRuas(q.graf, jalan[j - 1], jalan[j]));
      const sumber = q.dari;
      V.innerHTML = gambarGraph(q.graf, { f: 16,
        warna: n => n === sumber ? WG.emas : q.mode === 'rute' ? (n === jalan[jalan.length - 1] ? (n === q.ke ? WG.hijau : WG.biru) : jalan.includes(n) ? '#fbe3c8' : n === q.ke ? WG.pucat : '#fff') : tanda.has(n) ? (hasil === null ? WG.merah : d[n] > q.batas ? WG.hijau : WG.merah) : '#fff',
        warnaRuas: i => lewat.has(i) ? WG.jingga : WG.ink, tebal: i => lewat.has(i) ? 5 : 2.5,
        catatan: n => lihat && n !== sumber ? (d[n] === Infinity ? '∞' : d[n] + ' ' + sat()) : '' });
      $$('[data-n]', V).forEach(e => e.onclick = () => ketuk(e.dataset.n));
      if (q.mode === 'rute') {
        const sampai = jalan[jalan.length - 1] === q.ke, pj = panjang();
        HS.innerHTML = `<p style="margin:0">Rute: <b>${jalan.join(' → ')}</b></p><p style="margin:0">Panjang: <b>${pj} ${sat()}</b></p>${sampai ? (pj === d[q.ke] ? '<p style="margin:0">' + hijauG('Ini rute terpendek.') + '</p>' : '<p style="margin:0">' + merahG('Sudah sampai, tetapi masih ada rute yang lebih pendek. Coba lagi.') + '</p>') : ''}`;
      } else HS.innerHTML = `<p style="margin:0">Batas ${q.batas} ${sat()} dari ${q.dari}. Ditandai tidak terjangkau: <b>${[...tanda].join(', ') || '-'}</b></p>${hasil === false ? '<p style="margin:0">' + merahG('Belum tepat. Hitung jarak terpendek ke setiap simpul, bukan hanya satu rute.') + '</p>' : hasil ? '<p style="margin:0">' + hijauG('Tepat.') + '</p>' : ''}`;
      $('[data-m]', el).hidden = q.mode === 'rute'; $('[data-b]', el).hidden = q.mode !== 'rute'; $('[data-j]', el).textContent = lihat ? 'Sembunyikan jarak' : 'Tunjukkan jarak';
      if (ketemu) selesaiG(s, U, q, catat); else U.hidden = true;
    };
    const ketuk = n => {
      if (q.mode === 'rute') { const a = jalan[jalan.length - 1]; if (a === q.ke) return; if (indeksRuas(q.graf, a, n) < 0 || jalan.includes(n)) return; jalan.push(n); if (n === q.ke && panjang() === d[q.ke]) ketemu = true; }
      else { if (n === q.dari) return; tanda.has(n) ? tanda.delete(n) : tanda.add(n); hasil = null; }
      gambar();
    };
    const mulai = i => { q = s.soal[i]; d = jarakDari(q.graf, q.dari); jalan = [q.dari]; tanda = new Set(); hasil = null; lihat = false; ketemu = false; $('.rt', el).innerHTML = q.tanya; tandaiPilihan(el, i); gambar(); };
    $('[data-m]', el).onclick = () => { const jw = Object.keys(d).filter(n => d[n] > q.batas); hasil = jw.length === tanda.size && jw.every(n => tanda.has(n)); if (hasil) ketemu = true; gambar(); };
    $('[data-j]', el).onclick = () => { lihat = !lihat; gambar(); };
    $('[data-b]', el).onclick = () => { if (jalan.length > 1) jalan.pop(); gambar(); };
    $('[data-u]', el).onclick = () => { jalan = [q.dari]; tanda = new Set(); hasil = null; gambar(); };
    $$('[data-q]', el).forEach(t => t.onclick = () => mulai(+t.dataset.q)); mulai(0);
  }
};
