/* @file: mesin/tree.js. Jenis slide untuk struktur data tree (Informatika IX).
   Dimuat sesudah gambar.js dan sebelum isi.js, hanya oleh materi yang memakainya.
   Pohon ditulis sebagai teks bersarang: 'A(B(D,E),C(F))'. Label boleh berisi spasi.
   Slide 'istilahpohon': s.soal[] = {n, pohon, tugas: [{t, jawab: [label]}], tanya, a}. Murid mengetuk simpul lalu memeriksa.
   Slide 'susunpohon': s.soal[] = {n, akar, kartu: [[label, labelParent]], tanya, a}. Murid memilih kartu lalu mengetuk parent-nya.
   Slide 'labirin': s.soal[] = {n, peta: ['#..', '.S.'], tanya, a}. '#' batu, 'S' sumber air. Air mengisi ruang tetangga setiap jam; pohon alirannya bisa dilihat.
   Slide 'keputusan': s.soal[] = {n, pohon: {q, ya, tidak} atau {h}, kasus: [{t, h}], tanya, a}. Murid menelusuri pohon aturan untuk setiap kasus. */
'use strict';
const WR = { acc: 'var(--acc)', ink: 'var(--ink)', biru: '#3c8dbc', jingga: '#e07b39', hijau: '#4c9a2a', merah: '#c2410c', emas: '#c99a1a', abu: '#9aa5a0' };
/* Ubah teks 'A(B,C)' menjadi {t, c: []}. */
function urai(teks) {
  let i = 0;
  const simpul = () => { let t = ''; while (i < teks.length && !'(),'.includes(teks[i])) t += teks[i++]; const n = { t: t.trim(), c: [] };
    if (teks[i] === '(') { i++; n.c.push(simpul()); while (teks[i] === ',') { i++; n.c.push(simpul()); } i++; } return n; };
  return simpul();
}
/* Tata letak: daun berurutan dari kiri, induk di tengah anak-anaknya. Mengembalikan daftar {n, x, d, p}. */
function tata(akar) {
  const out = []; let daun = 0;
  const jalan = (n, d, p) => { const o = { n, d, p, x: 0 }; out.push(o); if (!n.c.length) o.x = daun++; else { const anak = n.c.map(c => jalan(c, d + 1, o)); o.x = (anak[0].x + anak[anak.length - 1].x) / 2; } return o; };
  jalan(akar, 0, null); return { simpul: out, lebar: Math.max(1, daun), dalam: Math.max(...out.map(o => o.d)) + 1 };
}
const GELAP = new Set([WR.biru, WR.hijau, WR.merah, WR.emas, WR.jingga, '#1d5f8a']);
const potong = (t, maks) => { const k = t.split(' '), b = []; let l = ''; k.forEach(w => { if ((l + ' ' + w).trim().length > maks && l) { b.push(l); l = w; } else l = (l + ' ' + w).trim(); }); if (l) b.push(l); return b; };
/* Gambar pohon. o = {W, H, atas, warna(o) → isi, garis(o) → warna sisi, label sisi(o), maks huruf per baris, f}. */
function gambarPohon(akar, o = {}) {
  const W = o.W || 600, H = o.H || 400, atas = o.atas ?? 40, { simpul, lebar, dalam } = tata(akar), f = o.f || 17, maks = o.maks || 14;
  const sx = W / lebar, sy = dalam > 1 ? (H - atas - 72) / (dalam - 1) : 0, X = s => (s.x + .5) * sx, Y = s => atas + 20 + s.d * sy;
  let sisi = '', kotak = '';
  simpul.forEach(s => { if (s.p) { const w = o.garis ? o.garis(s) : WR.ink; sisi += `<path d="M${X(s.p)} ${Y(s.p)}L${X(s)} ${Y(s)}" stroke="${w}" stroke-width="${w === WR.ink ? 2.5 : 5}"/>`;
    if (o.labelSisi) { const t = o.labelSisi(s); if (t) sisi += `<text x="${(X(s.p) + X(s)) / 2 + (X(s) < X(s.p) ? -8 : 8)}" y="${(Y(s.p) + Y(s)) / 2}" text-anchor="${X(s) < X(s.p) ? 'end' : 'start'}" font-size="14" font-weight="800" fill="${WR.ink}">${t}</text>`; } } });
  simpul.forEach((s, i) => { const b = potong(s.n.t, maks), lw = Math.min(sx - 6, Math.max(...b.map(x => x.length)) * f * .66 + 16), lh = b.length * (f + 3) + 12, isi = o.warna ? o.warna(s) : '#fff';
    kotak += `<g data-s="${i}" style="cursor:pointer"><rect x="${X(s) - lw / 2}" y="${Y(s) - lh / 2}" width="${lw}" height="${lh}" rx="10" fill="${isi}" stroke="${WR.ink}" stroke-width="2.5"/>${b.map((t, j) => `<text x="${X(s)}" y="${Y(s) - lh / 2 + 6 + (j + 1) * (f + 3) - 3}" text-anchor="middle" font-size="${f}" font-weight="800" fill="${GELAP.has(isi) ? '#fff' : WR.ink}">${t}</text>`).join('')}</g>`; });
  return { svg: `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${o.label || 'Struktur data tree'}">${o.judul ? `<text x="${W / 2}" y="26" text-anchor="middle" font-size="20" font-weight="800" fill="${WR.ink}">${o.judul}</text>` : ''}${sisi}${kotak}</svg>`, simpul };
}
/* Untuk slide langkah: gambar pohon dari teks, simpul tertentu disorot. */
function pohonSVG(teks, judul, sorot = {}) { return gambarPohon(urai(teks), { W: 560, H: 420, atas: 50, judul, warna: s => sorot[s.n.t] || '#fff' }).svg; }
const pilihanR = s => `<div class="chips" role="group" aria-label="Pilih percobaan">${s.soal.map((q, i) => `<button type="button" class="chip" data-q="${i}" aria-pressed="${!i}">${q.n}</button>`).join('')}</div>`;
const kerangkaR = (s, panel) => kpl(s) + pilihanR(s) + `<div class="gk rl w1 gf"><div class="kartu layar"><div class="vw" style="flex:1;display:flex;align-items:center;justify-content:center;padding:.4em;overflow:hidden"></div></div><div class="sisi" style="gap:.4em"><p class="lead rt"></p>${panel}<div class="umpan" hidden aria-live="polite"></div></div></div>`;
const selesaiR = (s, U, q, catat) => { umpan(U, 'info', 'Temuan.', q.a); if (!(q.n in catat)) { catat[q.n] = true; poin(s.id, s.judul, true); } };
const TIPE_TREE = {
  istilahpohon(s, el) {
    el.innerHTML = kerangkaR(s, `<div class="aksi nn" role="group" aria-label="Pilih tugas" style="gap:.3em;font-size:.85em"></div><div class="kartu hs" style="padding:.35em .7em;line-height:1.45"></div><div class="aksi"><button type="button" class="btn" data-m>Periksa</button><button type="button" class="btn o" data-u>Hapus pilihan</button></div>`);
    const V = $('.vw', el), HS = $('.hs', el), U = $('.umpan', el); let q, akar, k, pilih, hasil, benar; const catat = {};
    const gambar = () => {
      const tg = q.tugas[k];
      const r = gambarPohon(akar, { H: 380, warna: s => pilih.has(s.n.t) ? (hasil === false ? WR.merah : hasil ? WR.hijau : WR.biru) : '#fff' });
      V.innerHTML = r.svg;
      $$('[data-s]', V).forEach(g => g.onclick = () => { const t = r.simpul[+g.dataset.s].n.t; pilih.has(t) ? pilih.delete(t) : pilih.add(t); hasil = null; gambar(); });
      HS.innerHTML = `<b>${tg.t}</b>${hasil === false ? `<br><span style="color:var(--bad,#c2410c)">Belum tepat. ${tg.salah || 'Coba periksa lagi setiap simpul.'}</span>` : hasil ? `<br><b style="color:#4c9a2a">Tepat: ${tg.jawab.join(', ')}.</b>` : ''}`;
      $$('[data-k]', el).forEach(t => { t.setAttribute('aria-pressed', +t.dataset.k === k); t.textContent = (benar.has(+t.dataset.k) ? '✓ ' : '') + (+t.dataset.k + 1); });
      if (benar.size >= q.tugas.length) selesaiR(s, U, q, catat); else U.hidden = true;
    };
    const ke = j => { k = j; pilih = new Set(); hasil = null; gambar(); };
    const mulai = i => { q = s.soal[i]; akar = urai(q.pohon); benar = new Set(); $('.rt', el).innerHTML = q.tanya;
      $('.nn', el).innerHTML = '<span class="soft">tugas</span>' + q.tugas.map((t, j) => `<button type="button" class="chip" data-k="${j}" aria-pressed="false">${j + 1}</button>`).join('');
      $$('[data-k]', el).forEach(t => t.onclick = () => ke(+t.dataset.k));
      $$('[data-q]', el).forEach(t => t.setAttribute('aria-pressed', +t.dataset.q === i)); ke(0); };
    $('[data-m]', el).onclick = () => { const j = q.tugas[k].jawab; hasil = j.length === pilih.size && j.every(t => pilih.has(t)); if (hasil) { benar.add(k); const nx = k + 1; if (nx < q.tugas.length && !benar.has(nx)) { gambar(); setTimeout(() => { if (k === nx - 1 && q.tugas[nx]) ke(nx); }, 1100); return; } } gambar(); };
    $('[data-u]', el).onclick = () => ke(k);
    $$('[data-q]', el).forEach(t => t.onclick = () => mulai(+t.dataset.q)); mulai(0);
  },
  susunpohon(s, el) {
    el.innerHTML = kerangkaR(s, `<div class="aksi nn" role="group" aria-label="Kartu yang belum dipasang" style="gap:.3em;font-size:.85em"></div><div class="kartu hs" style="padding:.35em .7em;line-height:1.45"></div><div class="aksi"><button type="button" class="btn o" data-u aria-label="Ulang">↺ susun ulang</button></div>`);
    const V = $('.vw', el), HS = $('.hs', el), U = $('.umpan', el); let q, akar, peta, sisa, pilih, pesan; const catat = {};
    const gambar = () => {
      const r = gambarPohon(akar, { H: 400, f: 15, maks: 12, warna: s => s.n.t === pilih ? WR.emas : s.d === 0 ? '#f5e7c3' : '#fff' });
      V.innerHTML = r.svg;
      $$('[data-s]', V).forEach(g => g.onclick = () => {
        if (!pilih) { pesan = 'Pilih dulu satu kartu di panel.'; gambar(); return; }
        const tujuan = r.simpul[+g.dataset.s].n, benarP = peta[pilih];
        if (tujuan.t === benarP) { tujuan.c.push({ t: pilih, c: [] }); sisa = sisa.filter(t => t !== pilih); pesan = `<b style="color:#4c9a2a">${pilih} dipasang di bawah ${tujuan.t}.</b>`; pilih = null; }
        else pesan = `<span style="color:var(--bad,#c2410c)">${pilih} tidak langsung di bawah ${tujuan.t}.${sisa.includes(benarP) ? ' Atasan langsungnya belum dipasang; pasang dulu yang lain.' : ''}</span>`;
        gambar(); });
      $('.nn', el).innerHTML = sisa.map(t => `<button type="button" class="chip" data-c="${t}" aria-pressed="${t === pilih}">${t}</button>`).join('');
      $$('[data-c]', el).forEach(b => b.onclick = () => { pilih = b.dataset.c; pesan = `Ketuk simpul yang menjadi atasan langsung (parent) <b>${pilih}</b>.`; gambar(); });
      HS.innerHTML = sisa.length ? (pesan || 'Pilih kartu, lalu ketuk parent-nya di pohon.') : '<b style="color:#4c9a2a">Semua kartu sudah terpasang.</b>';
      if (!sisa.length) selesaiR(s, U, q, catat); else U.hidden = true;
    };
    const mulai = i => { q = s.soal[i]; akar = { t: q.akar, c: [] }; peta = Object.fromEntries(q.kartu); sisa = q.kartu.map(k => k[0]); pilih = null; pesan = ''; $('.rt', el).innerHTML = q.tanya; $$('[data-q]', el).forEach(t => t.setAttribute('aria-pressed', +t.dataset.q === i)); gambar(); };
    $('[data-u]', el).onclick = () => mulai(s.soal.indexOf(q));
    $$('[data-q]', el).forEach(t => t.onclick = () => mulai(+t.dataset.q)); mulai(0);
  },
  labirin(s, el) {
    el.innerHTML = kerangkaR(s, `<div class="aksi"><button type="button" class="btn" data-m>Jam berikutnya</button><button type="button" class="btn o" data-v>Lihat pohon aliran</button><button type="button" class="btn o" data-u aria-label="Ulang">↺</button></div><div class="kartu hs" style="padding:.35em .7em;line-height:1.45"></div>`);
    const V = $('.vw', el), HS = $('.hs', el), U = $('.umpan', el); let q, jam, isi, induk, lihat, pernah, maksJam; const catat = {};
    const nama = (r, c) => String.fromCharCode(65 + c) + (r + 1);
    const siapkan = () => { isi = {}; induk = {}; const R = q.peta.length; let sr, sc; q.peta.forEach((b, r) => [...b].forEach((ch, c) => { if (ch === 'S') { sr = r; sc = c; } }));
      isi[nama(sr, sc)] = 0; let antre = [[sr, sc]]; const D = [[-1, 0], [0, 1], [1, 0], [0, -1]];
      while (antre.length) { const baru = []; antre.forEach(([r, c]) => D.forEach(([dr, dc]) => { const rr = r + dr, cc = c + dc; if (rr < 0 || cc < 0 || rr >= R || cc >= q.peta[0].length || q.peta[rr][cc] === '#') return; const n = nama(rr, cc); if (n in isi) return; isi[n] = isi[nama(r, c)] + 1; induk[n] = nama(r, c); baru.push([rr, cc]); })); antre = baru; }
      maksJam = Math.max(...Object.values(isi)); };
    const pohon = () => { const nodes = {}; Object.keys(isi).forEach(n => nodes[n] = { t: n, c: [] }); let akar; Object.keys(isi).sort((a, b) => isi[a] - isi[b]).forEach(n => { if (induk[n]) nodes[induk[n]].c.push(nodes[n]); else akar = nodes[n]; }); return akar; };
    const gambar = () => {
      if (lihat) { const r = gambarPohon(pohon(), { H: 410, f: 15, maks: 4, warna: s => isi[s.n.t] <= jam ? (s.d === 0 ? WR.emas : WR.biru) : '#fff' }); V.innerHTML = r.svg; }
      else { const R = q.peta.length, C = q.peta[0].length, u = Math.min(560 / C, 380 / R), ox = (600 - C * u) / 2, oy = (420 - R * u) / 2; let g = '';
        q.peta.forEach((b, r) => [...b].forEach((ch, c) => { const n = nama(r, c), x = ox + c * u, y = oy + r * u, air = n in isi && isi[n] <= jam;
          g += `<rect x="${x}" y="${y}" width="${u - 4}" height="${u - 4}" rx="6" fill="${ch === '#' ? '#8d8478' : air ? (ch === 'S' ? '#1d5f8a' : WR.biru) : '#f3efe6'}" stroke="${WR.ink}" stroke-width="1.5"/>`;
          g += `<text x="${x + (u - 4) / 2}" y="${y + (u - 4) / 2 - 4}" text-anchor="middle" font-size="${u * .2}" font-weight="800" fill="${air || ch === '#' ? '#fff' : WR.ink}">${ch === '#' ? 'batu' : n}</text>`;
          if (air) g += `<text x="${x + (u - 4) / 2}" y="${y + (u - 4) / 2 + u * .24}" text-anchor="middle" font-size="${u * .2}" fill="#fff">${ch === 'S' ? 'sumber' : 'jam ' + isi[n]}</text>`; }));
        V.innerHTML = `<svg viewBox="0 0 600 420" role="img" aria-label="Labirin air">${g}</svg>`; }
      const baru = Object.keys(isi).filter(n => isi[n] === jam);
      HS.innerHTML = jam === 0 ? 'Air ada di sumber. Tekan Jam berikutnya.' : `<p style="margin:0">Jam ke-${jam}: ${baru.length} ruang baru terisi (${baru.join(', ')})</p>${jam >= maksJam ? `<p style="margin:0;font-weight:800;color:var(--acc)">Semua ruang terisi setelah ${maksJam} jam.</p>` : ''}`;
      $('[data-m]', el).disabled = jam >= maksJam; $('[data-v]', el).textContent = lihat ? 'Lihat labirin' : 'Lihat pohon aliran';
      if (jam >= maksJam && pernah) selesaiR(s, U, q, catat); else U.hidden = true;
    };
    const mulai = i => { q = s.soal[i]; jam = 0; lihat = false; pernah = false; siapkan(); $('.rt', el).innerHTML = q.tanya; $$('[data-q]', el).forEach(t => t.setAttribute('aria-pressed', +t.dataset.q === i)); gambar(); };
    $('[data-m]', el).onclick = () => { jam++; gambar(); };
    $('[data-v]', el).onclick = () => { lihat = !lihat; if (lihat && jam >= maksJam) pernah = true; gambar(); };
    $('[data-u]', el).onclick = () => mulai(s.soal.indexOf(q));
    $$('[data-q]', el).forEach(t => t.onclick = () => mulai(+t.dataset.q)); mulai(0);
  },
  keputusan(s, el) {
    el.innerHTML = kerangkaR(s, `<div class="aksi nn" role="group" aria-label="Pilih kasus" style="gap:.3em;font-size:.85em"></div><div class="kartu hs" style="padding:.35em .7em;line-height:1.45"></div><div class="aksi"><button type="button" class="btn" data-j="ya">Ya</button><button type="button" class="btn" data-j="tidak">Tidak</button><button type="button" class="btn o" data-u>Ulang kasus</button></div>`);
    const V = $('.vw', el), HS = $('.hs', el), U = $('.umpan', el); let q, k, jalur, benar; const catat = {};
    const ubah = (p, lbl) => p.h ? { t: p.h, c: [], daun: true, lbl } : { t: p.q, c: [ubah(p.ya, 'ya'), ubah(p.tidak, 'tidak')], lbl };
    const gambar = () => {
      const akar = ubah(q.pohon), lewat = new Set([akar]); let n = akar; jalur.forEach(j => { n = n.c[j === 'ya' ? 0 : 1]; lewat.add(n); });
      V.innerHTML = gambarPohon(akar, { H: 420, f: 13, maks: 10, atas: 20, labelSisi: s => s.n.lbl, garis: s => lewat.has(s.n) ? WR.jingga : WR.ink, warna: s => s.n === n ? (s.n.daun ? (s.n.t === q.kasus[k].h ? WR.hijau : WR.merah) : WR.emas) : lewat.has(s.n) ? '#fbe3c8' : s.n.daun ? '#eef4f3' : '#fff' }).svg;
      const kasus = q.kasus[k], tiba = n.daun, tepat = tiba && n.t === kasus.h;
      if (tepat) benar.add(k);
      HS.innerHTML = `<p style="margin:0">${kasus.t}</p>${tiba ? `<p style="margin:0;font-weight:800;color:${tepat ? '#4c9a2a' : 'var(--bad,#c2410c)'}">${tepat ? 'Tepat: ' + n.t + '.' : 'Hasilmu: ' + n.t + '. Baca lagi kasusnya, lalu ulang.'}</p>` : `<p style="margin:0">Pertanyaan: <b>${n.t}</b></p>`}`;
      $$('[data-j]', el).forEach(b => b.disabled = tiba);
      $$('[data-k]', el).forEach(t => { t.setAttribute('aria-pressed', +t.dataset.k === k); t.textContent = (benar.has(+t.dataset.k) ? '✓ ' : '') + 'Kasus ' + (+t.dataset.k + 1); });
      if (benar.size >= q.kasus.length) selesaiR(s, U, q, catat); else U.hidden = true;
    };
    const ke = j => { k = j; jalur = []; gambar(); };
    const mulai = i => { q = s.soal[i]; benar = new Set(); $('.rt', el).innerHTML = q.tanya;
      $('.nn', el).innerHTML = q.kasus.map((c, j) => `<button type="button" class="chip" data-k="${j}" aria-pressed="false">Kasus ${j + 1}</button>`).join('');
      $$('[data-k]', el).forEach(t => t.onclick = () => ke(+t.dataset.k));
      $$('[data-q]', el).forEach(t => t.setAttribute('aria-pressed', +t.dataset.q === i)); ke(0); };
    $$('[data-j]', el).forEach(b => b.onclick = () => { jalur.push(b.dataset.j); gambar(); });
    $('[data-u]', el).onclick = () => ke(k);
    $$('[data-q]', el).forEach(t => t.onclick = () => mulai(+t.dataset.q)); mulai(0);
  }
};
