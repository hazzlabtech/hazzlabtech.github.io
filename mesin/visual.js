/* @file: mesin/visual.js. Jenis slide untuk analisis data dengan teknik visualisasi (Informatika IX).
   Dimuat sesudah gambar.js dan sebelum isi.js, hanya oleh materi yang memakainya.
   Data diagram: { label: [...], seri: [{ n, v: [...] }] } untuk batang, grup, garis, lingkaran; { x: [...], y: [...], xl, yl } untuk pencar.
   Slide 'bersihdata': s.soal[] = {n, kolom: [nama, angka], baris: [[nama, angka atau '-']], tanya, a}. Murid mengetuk baris yang kosong atau ganda, lalu memeriksa.
     Sesudah benar, tampil rata-rata dengan data ganda, bila kosong diisi 0, dan sesudah dibersihkan.
   Slide 'lembarkerja': s.soal[] = {n, kolom, baris, grafik, judulGrafik, tanya, a}. Simulasi aplikasi pengolah angka untuk peragaan guru:
     tombol COUNT, MIN, MAX, AVERAGE (ketuk sekali untuk rumus, sekali lagi untuk hasil) dan Sisipkan grafik.
   Slide 'pilihdiagram': s.soal[] = {n, kasus: [{t, data, jawab, alasan}], tanya, a}. Murid memilih jenis diagram yang cocok dengan tujuan; diagram pilihannya digambar.
   Slide 'korelasi': s.soal[] = {n, kasus: [{t, x, y, xl, yl, jawab: 'positif' | 'negatif' | 'tidak', alasan}], tanya, a}. Murid membaca diagram pencar; garis tren muncul sesudah menjawab. */
'use strict';
const WV = { ink: '#2b2118', soft: '#6b6359', garis: '#d9d2c3', seri: ['#3c8dbc', '#e07b39', '#4c9a2a', '#c99a1a', '#8e5ea2', '#c2410c'], hijau: '#4c9a2a', merah: '#c2410c', emas: '#c99a1a' };
const JENIS = [['batang', 'Batang'], ['grup', 'Batang grup'], ['garis', 'Garis'], ['lingkaran', 'Lingkaran'], ['pencar', 'Pencar']];
const fmtV = v => (Math.round(v * 100) / 100).toString().replace('.', ',');
/* Skala sumbu: batas atas yang rapi dan langkah garis bantu. */
function skala(maks) { const kasar = maks / 5, p = Math.pow(10, Math.floor(Math.log10(kasar || 1))), l = [1, 2, 5, 10].map(k => k * p).find(k => k >= kasar) || p * 10; return { atas: Math.ceil(maks / l) * l || l, l }; }
const tv = (x, y, t, f = 15, a = 'middle', w = WV.ink, b = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="${f}" font-weight="${b}" fill="${w}">${t}</text>`;
const legenda = (seri, x, y) => seri.map((s, i) => `<rect x="${x + i * 150}" y="${y - 12}" width="16" height="16" rx="3" fill="${WV.seri[i]}"/>${tv(x + i * 150 + 22, y + 1, s.n, 15, 'start')}`).join('');
/* Gambar diagram. Mengembalikan SVG 600 x 420, atau null bila data tidak cocok untuk jenis itu. */
function gambarDiagram(jenis, d, o = {}) {
  const W = 600, H = 420, judul = o.judul ? tv(W / 2, 26, o.judul, 19, 'middle', WV.ink, 800) : '';
  const bingkai = isi => `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Diagram ${jenis}">${judul}${isi}</svg>`;
  if (jenis === 'pencar') {
    if (!d.x) return null;
    const X0 = 70, X1 = 570, Y0 = 360, Y1 = 50, minx = Math.min(...d.x), maxx = Math.max(...d.x), miny = Math.min(...d.y), maxy = Math.max(...d.y);
    const px = v => X0 + (v - minx) / ((maxx - minx) || 1) * (X1 - X0 - 20) + 10, py = v => Y0 - (v - miny) / ((maxy - miny) || 1) * (Y0 - Y1 - 20) - 10;
    let g = `<path d="M${X0} ${Y1}V${Y0}H${X1}" fill="none" stroke="${WV.ink}" stroke-width="2"/>`;
    [0, .5, 1].forEach(k => { const vx = minx + k * (maxx - minx), vy = miny + k * (maxy - miny); g += tv(px(vx), Y0 + 20, fmtV(vx), 13, 'middle', WV.soft) + tv(X0 - 8, py(vy) + 5, fmtV(vy), 13, 'end', WV.soft); });
    g += tv((X0 + X1) / 2, Y0 + 46, d.xl || 'x', 15) + `<text transform="translate(20 ${(Y0 + Y1) / 2}) rotate(-90)" text-anchor="middle" font-size="15" font-weight="700" fill="${WV.ink}">${d.yl || 'y'}</text>`;
    if (o.tren) { const n = d.x.length, mx = d.x.reduce((a, b) => a + b) / n, my = d.y.reduce((a, b) => a + b) / n, sxy = d.x.reduce((a, x, i) => a + (x - mx) * (d.y[i] - my), 0), sxx = d.x.reduce((a, x) => a + (x - mx) ** 2, 0), m = sxx ? sxy / sxx : 0;
      g += `<path d="M${px(minx)} ${py(my + m * (minx - mx))}L${px(maxx)} ${py(my + m * (maxx - mx))}" stroke="${WV.merah}" stroke-width="3" stroke-dasharray="10 6"/>`; }
    g += d.x.map((x, i) => `<circle cx="${px(x)}" cy="${py(d.y[i])}" r="7" fill="${WV.seri[0]}" stroke="#fff" stroke-width="2"/>`).join('');
    return bingkai(g);
  }
  if (!d.seri) return null;
  if (jenis === 'lingkaran') {
    const v = d.seri[0].v, tot = v.reduce((a, b) => a + b, 0), cx = 210, cy = 225, r = 150; let a0 = -Math.PI / 2, g = '';
    v.forEach((x, i) => { const a1 = a0 + x / tot * 2 * Math.PI, besar = a1 - a0 > Math.PI ? 1 : 0, am = (a0 + a1) / 2;
      g += `<path d="M${cx} ${cy}L${cx + r * Math.cos(a0)} ${cy + r * Math.sin(a0)}A${r} ${r} 0 ${besar} 1 ${cx + r * Math.cos(a1)} ${cy + r * Math.sin(a1)}Z" fill="${WV.seri[i % 6]}" stroke="#fff" stroke-width="3"/>`;
      g += tv(cx + r * .62 * Math.cos(am), cy + r * .62 * Math.sin(am) + 6, fmtV(x / tot * 100) + '%', 17, 'middle', '#fff', 800); a0 = a1; });
    g += d.label.map((l, i) => `<rect x="400" y="${120 + i * 34}" width="18" height="18" rx="3" fill="${WV.seri[i % 6]}"/>${tv(426, 135 + i * 34, `${l} (${fmtV(v[i])})`, 16, 'start')}`).join('');
    return bingkai(g);
  }
  if (jenis === 'grup' && d.seri.length < 2) return null;
  const seri = jenis === 'batang' ? [d.seri[0]] : d.seri, maks = Math.max(...seri.flatMap(s => s.v)), { atas, l } = skala(maks);
  const X0 = 70, X1 = 575, Y0 = 350, Y1 = 60, n = d.label.length, lebar = (X1 - X0) / n, py = v => Y0 - v / atas * (Y0 - Y1);
  let g = '';
  for (let v = 0; v <= atas + 1e-9; v += l) g += `<path d="M${X0} ${py(v)}H${X1}" stroke="${WV.garis}" stroke-width="1.5"/>${tv(X0 - 8, py(v) + 5, fmtV(v), 13, 'end', WV.soft)}`;
  g += `<path d="M${X0} ${Y1 - 10}V${Y0}H${X1}" fill="none" stroke="${WV.ink}" stroke-width="2"/>`;
  g += d.label.map((t, i) => tv(X0 + (i + .5) * lebar, Y0 + 22, t, n > 7 ? 12 : 15)).join('');
  if (jenis === 'garis') seri.forEach((s, k) => { const p = s.v.map((v, i) => [X0 + (i + .5) * lebar, py(v)]);
    g += `<path d="M${p.map(q => q.join(' ')).join('L')}" fill="none" stroke="${WV.seri[k]}" stroke-width="4"/>` + p.map((q, i) => `<circle cx="${q[0]}" cy="${q[1]}" r="6" fill="${WV.seri[k]}"/>${seri.length === 1 ? tv(q[0], q[1] - 12, fmtV(s.v[i]), 14) : ''}`).join(''); });
  else { const bw = lebar * .7 / seri.length; seri.forEach((s, k) => s.v.forEach((v, i) => { const x = X0 + i * lebar + lebar * .15 + k * bw;
    g += `<rect x="${x}" y="${py(v)}" width="${bw - 3}" height="${Y0 - py(v)}" rx="3" fill="${WV.seri[k]}"/>${tv(x + (bw - 3) / 2, py(v) - 6, fmtV(v), seri.length > 1 ? 12 : 14)}`; })); }
  if (seri.length > 1) g += legenda(seri, X0 + 10, 395);
  return bingkai(g);
}
const pilihanV = s => `<div class="chips" role="group" aria-label="Pilih percobaan">${s.soal.map((q, i) => `<button type="button" class="chip" data-q="${i}" aria-pressed="${!i}">${q.n}</button>`).join('')}</div>`;
const kerangkaV = (s, panel) => kpl(s) + pilihanV(s) + `<div class="gk rl w1 gf"><div class="kartu layar"><div class="vw" style="flex:1;display:flex;align-items:center;justify-content:center;padding:.4em;overflow:hidden"></div></div><div class="sisi" style="gap:.4em"><p class="lead rt"></p>${panel}<div class="umpan" hidden aria-live="polite"></div></div></div>`;
const selesaiV = (s, U, q, catat) => { umpan(U, 'info', 'Temuan.', q.a); if (!(q.n in catat)) { catat[q.n] = true; poin(s.id, s.judul, true); } };
const tandaiV = (el, i) => $$('[data-q]', el).forEach(t => t.setAttribute('aria-pressed', +t.dataset.q === i));
const okV = t => `<b style="color:#4c9a2a">${t}</b>`, noV = t => `<span style="color:var(--bad,#c2410c)">${t}</span>`;
const rata = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0;
/* Lembar seperti aplikasi pengolah angka. o = {sorot: Set baris, coret: Set baris, rentang: true, rumus, hasil, tanda: index baris}. */
function lembarSVG(kolom, baris, o = {}) {
  const n = baris.length, top = o.rumus !== undefined ? 46 : 8, rh = Math.min(42, (400 - top - 42 - (o.hasil !== undefined ? 46 : 0)) / (n + 1)), cw = [40, 250, 200], X = [10, 50, 300, 500];
  let g = o.rumus !== undefined ? `<rect x="10" y="6" width="490" height="32" rx="4" fill="#fff" stroke="${WV.soft}"/>${tv(22, 28, 'fx', 15, 'start', WV.soft, 800)}${tv(54, 28, o.rumus || '', 17, 'start', WV.ink, 800)}` : '';
  const sel = (r, c, t, isi, b = 600, w = WV.ink) => `<rect x="${X[c]}" y="${top + r * rh}" width="${cw[c]}" height="${rh}" fill="${isi}" stroke="${WV.garis}"/>${tv(X[c] + (c ? 10 : cw[0] / 2), top + r * rh + rh * .66, t, Math.min(17, rh * .48), c ? 'start' : 'middle', w, b)}`;
  g += sel(0, 0, '', '#ece7dc') + sel(0, 1, 'A', '#ece7dc', 800, WV.soft) + sel(0, 2, 'B', '#ece7dc', 800, WV.soft);
  g += sel(1, 0, '1', '#ece7dc', 700, WV.soft) + sel(1, 1, kolom[0], '#f5e7c3', 800) + sel(1, 2, kolom[1], '#f5e7c3', 800);
  baris.forEach((b, i) => { const r = i + 2, coret = o.coret && o.coret.has(i), isi = o.sorot && o.sorot.has(i) ? (o.salah ? '#f6d5c8' : '#fbe3c8') : o.rentang ? '#e3f0f7' : '#fff', tanda = o.tanda === i;
    g += `<g data-r="${i}" style="cursor:pointer">${sel(r, 0, String(r), '#ece7dc', 700, WV.soft)}${sel(r, 1, b[0], isi)}${sel(r, 2, b[1], tanda ? '#cfe8c2' : isi, tanda ? 800 : 600)}${coret ? `<path d="M${X[1] + 6} ${top + r * rh + rh / 2}H${X[3] - 6}" stroke="${WV.merah}" stroke-width="3"/>` : ''}</g>`; });
  if (o.rentang) g += `<rect x="${X[2] + 2}" y="${top + 2 * rh + 2}" width="${cw[2] - 4}" height="${n * rh - 4}" fill="none" stroke="${WV.seri[0]}" stroke-width="3" stroke-dasharray="8 5"/>`;
  if (o.hasil !== undefined) { const y = top + (n + 2) * rh + 6; g += `<rect x="${X[2]}" y="${y}" width="${cw[2]}" height="38" fill="#fff" stroke="${WV.seri[0]}" stroke-width="3"/>${tv(X[2] + 10, y + 26, o.hasil, 18, 'start', WV.ink, 800)}${tv(X[2] - 10, y + 26, o.lblHasil || 'hasil', 15, 'end', WV.soft)}`; }
  return `<svg viewBox="0 0 600 420" role="img" aria-label="Lembar kerja">${g}</svg>`;
}
const TIPE_VISUAL = {
  bersihdata(s, el) {
    el.innerHTML = kerangkaV(s, `<div class="kartu hs" style="padding:.35em .7em;line-height:1.45"></div><div class="aksi"><button type="button" class="btn" data-m>Periksa</button><button type="button" class="btn o" data-u>Hapus pilihan</button></div>`);
    const V = $('.vw', el), HS = $('.hs', el), U = $('.umpan', el); let q, pilih, hasil, salah, catat = {};
    const masalah = () => { const s0 = new Set(), lihat = new Set(); q.baris.forEach((b, i) => { const k = b.join('|'); if (b[1] === '-' || b[1] === '') s0.add(i); else if (lihat.has(k)) s0.add(i); lihat.add(k); }); return s0; };
    const gambar = () => {
      V.innerHTML = lembarSVG(q.kolom, q.baris, { sorot: pilih, salah: hasil === false, coret: hasil ? pilih : null });
      $$('[data-r]', V).forEach(g => g.onclick = () => { if (hasil) return; const i = +g.dataset.r; pilih.has(i) ? pilih.delete(i) : pilih.add(i); hasil = null; gambar(); });
      if (hasil) { const angka = q.baris.map(b => +b[1]).filter((v, i) => !isNaN(v) && q.baris[i][1] !== '-'), bersih = q.baris.filter((b, i) => !salah.has(i)).map(b => +b[1]), nol = q.baris.map(b => b[1] === '-' ? 0 : +b[1]);
        HS.innerHTML = `${okV('Tepat.')} Rata-rata dengan data ganda <b>${fmtV(rata(angka))}</b>; bila kosong diisi 0 <b>${fmtV(rata(nol))}</b>; sesudah dibersihkan (${bersih.length} data) <b>${fmtV(rata(bersih))}</b>.`; }
      else HS.innerHTML = `Ketuk baris yang <b>kosong</b> atau <b>ganda</b>, lalu Periksa. Dipilih: <b>${[...pilih].map(i => q.baris[i][0]).join(', ') || '-'}</b>${hasil === false ? '<br>' + noV('Belum tepat. Periksa sel kosong dan baris yang persis sama. Pada data ganda, cukup satu baris yang dihapus.') : ''}`;
      if (hasil) selesaiV(s, U, q, catat); else U.hidden = true;
    };
    const mulai = i => { q = s.soal[i]; salah = masalah(); pilih = new Set(); hasil = null; $('.rt', el).innerHTML = q.tanya; tandaiV(el, i); gambar(); };
    $('[data-m]', el).onclick = () => { hasil = pilih.size === salah.size && [...salah].every(i => pilih.has(i)); gambar(); };
    $('[data-u]', el).onclick = () => { pilih = new Set(); hasil = null; gambar(); };
    $$('[data-q]', el).forEach(t => t.onclick = () => mulai(+t.dataset.q)); mulai(0);
  },
  lembarkerja(s, el) {
    el.innerHTML = kerangkaV(s, `<div class="aksi fs" role="group" aria-label="Fungsi" style="gap:.3em">${['COUNT', 'MIN', 'MAX', 'AVERAGE'].map(f => `<button type="button" class="btn o" data-f="${f}">${f}</button>`).join('')}</div><div class="kartu hs" style="padding:.35em .7em;line-height:1.45"></div><div class="aksi"><button type="button" class="btn" data-g>Sisipkan grafik</button><button type="button" class="btn o" data-l hidden>Lihat lembar</button></div>`);
    const V = $('.vw', el), HS = $('.hs', el), U = $('.umpan', el); let q, f, buka, sudah, grafik, catat = {};
    const nilai = () => q.baris.map(b => +b[1]);
    const hitung = fn => { const v = nilai(); return { COUNT: v.length, MIN: Math.min(...v), MAX: Math.max(...v), AVERAGE: rata(v) }[fn]; };
    const arti = { COUNT: 'banyak data', MIN: 'data terkecil', MAX: 'data terbesar', AVERAGE: 'rata-rata' };
    const gambar = () => {
      const n = q.baris.length, rng = `B2:B${n + 1}`;
      if (grafik) V.innerHTML = gambarDiagram(q.grafik, { label: q.baris.map(b => b[0]), seri: [{ n: q.kolom[1], v: nilai() }] }, { judul: q.judulGrafik });
      else { const v = f ? hitung(f) : null, tanda = f && buka && (f === 'MIN' || f === 'MAX') ? nilai().indexOf(v) : -1;
        V.innerHTML = lembarSVG(q.kolom, q.baris, { rumus: f ? `=${f}(${rng})` : '', rentang: !!f, hasil: f ? (buka ? fmtV(v) : '?') : undefined, lblHasil: f ? arti[f] : '', tanda }); }
      HS.innerHTML = grafik ? `Insert → Chart → <b>${(JENIS.find(j => j[0] === q.grafik) || [])[1]}</b>. Pilih data A1:B${n + 1}, lalu sisipkan grafik.` : f ? (buka ? `<b>=${f}(${rng})</b> = <b>${fmtV(hitung(f))}</b> (${arti[f]}).` : `Tebak dulu hasil <b>=${f}(${rng})</b> di buku, lalu ketuk ${f} lagi.`) : 'Ketuk satu fungsi. Rentang data ada di kolom B.';
      HS.innerHTML += `<br><span class="soft">Sudah: ${[...sudah].join(', ') || '-'}${grafik !== null && catat.g ? ' · grafik' : ''}</span>`;
      $$('[data-f]', el).forEach(b => b.setAttribute('aria-pressed', b.dataset.f === f));
      $('[data-g]', el).hidden = grafik; $('[data-l]', el).hidden = !grafik;
      if (sudah.size === 4 && catat.g === q.n) selesaiV(s, U, q, catat); else U.hidden = true;
    };
    const mulai = i => { q = s.soal[i]; f = null; buka = false; sudah = new Set(); grafik = false; catat.g = null; $('.rt', el).innerHTML = q.tanya; tandaiV(el, i); gambar(); };
    $$('[data-f]', el).forEach(b => b.onclick = () => { grafik = false; if (f === b.dataset.f && !buka) { buka = true; sudah.add(f); } else { f = b.dataset.f; buka = false; } gambar(); });
    $('[data-g]', el).onclick = () => { grafik = true; catat.g = q.n; gambar(); };
    $('[data-l]', el).onclick = () => { grafik = false; gambar(); };
    $$('[data-q]', el).forEach(t => t.onclick = () => mulai(+t.dataset.q)); mulai(0);
  },
  pilihdiagram(s, el) {
    el.innerHTML = kerangkaV(s, `<div class="aksi nn" role="group" aria-label="Pilih kasus" style="gap:.3em;font-size:.85em"></div><div class="kartu hs" style="padding:.35em .7em;line-height:1.45"></div><div class="chips" role="group" aria-label="Jenis diagram" style="gap:.3em;font-size:.85em">${JENIS.map(([k, t]) => `<button type="button" class="chip" data-j="${k}" aria-pressed="false">${t}</button>`).join('')}</div>`);
    const V = $('.vw', el), HS = $('.hs', el), U = $('.umpan', el); let q, k, pilih, benar, catat = {};
    const gambar = () => {
      const c = q.kasus[k], svg = pilih ? gambarDiagram(pilih, c.data, { judul: c.judul }) : null, tepat = pilih === c.jawab;
      V.innerHTML = svg || `<div class="soft" style="font-size:1.1em;padding:1em">${pilih ? 'Data ini tidak bisa digambar dengan diagram itu.' : 'Pilih jenis diagram di panel.'}</div>`;
      HS.innerHTML = `<b>Tujuan:</b> ${c.t}${pilih ? '<br>' + (tepat ? okV('Tepat. ' + c.alasan) : noV(c.salah && c.salah[pilih] || 'Kurang tepat untuk tujuan ini. Coba jenis lain.')) : ''}`;
      if (tepat) benar.add(k);
      $$('[data-j]', el).forEach(b => b.setAttribute('aria-pressed', b.dataset.j === pilih));
      $$('[data-k]', el).forEach(t => { t.setAttribute('aria-pressed', +t.dataset.k === k); t.textContent = (benar.has(+t.dataset.k) ? '✓ ' : '') + 'Kasus ' + (+t.dataset.k + 1); });
      if (benar.size >= q.kasus.length) selesaiV(s, U, q, catat); else U.hidden = true;
    };
    const ke = j => { k = j; pilih = null; gambar(); };
    const mulai = i => { q = s.soal[i]; benar = new Set(); $('.rt', el).innerHTML = q.tanya;
      $('.nn', el).innerHTML = q.kasus.map((c, j) => `<button type="button" class="chip" data-k="${j}" aria-pressed="false">Kasus ${j + 1}</button>`).join('');
      $$('[data-k]', el).forEach(t => t.onclick = () => ke(+t.dataset.k)); tandaiV(el, i); ke(0); };
    $$('[data-j]', el).forEach(b => b.onclick = () => { pilih = b.dataset.j; gambar(); const nx = k + 1; if (pilih === q.kasus[k].jawab && nx < q.kasus.length && !benar.has(nx)) setTimeout(() => { if (k === nx - 1 && q.kasus[nx]) ke(nx); }, 1800); });
    $$('[data-q]', el).forEach(t => t.onclick = () => mulai(+t.dataset.q)); mulai(0);
  },
  korelasi(s, el) {
    el.innerHTML = kerangkaV(s, `<div class="aksi nn" role="group" aria-label="Pilih kasus" style="gap:.3em;font-size:.85em"></div><div class="kartu hs" style="padding:.35em .7em;line-height:1.45"></div><div class="chips" role="group" aria-label="Jenis hubungan" style="gap:.3em;font-size:.85em"><button type="button" class="chip" data-j="positif" aria-pressed="false">Korelasi positif</button><button type="button" class="chip" data-j="negatif" aria-pressed="false">Korelasi negatif</button><button type="button" class="chip" data-j="tidak" aria-pressed="false">Tidak berhubungan</button></div>`);
    const V = $('.vw', el), HS = $('.hs', el), U = $('.umpan', el); let q, k, pilih, benar, catat = {};
    const nama = { positif: 'korelasi positif', negatif: 'korelasi negatif', tidak: 'tidak berhubungan' };
    const gambar = () => {
      const c = q.kasus[k], tepat = pilih === c.jawab;
      V.innerHTML = gambarDiagram('pencar', c, { tren: tepat && c.jawab !== 'tidak', judul: c.judul });
      HS.innerHTML = `${c.t}${pilih ? '<br>' + (tepat ? okV('Tepat: ' + nama[c.jawab] + '. ' + c.alasan) : noV('Belum tepat. Lihat arah titik-titik dari kiri ke kanan.')) : ''}`;
      if (tepat) benar.add(k);
      $$('[data-j]', el).forEach(b => b.setAttribute('aria-pressed', b.dataset.j === pilih));
      $$('[data-k]', el).forEach(t => { t.setAttribute('aria-pressed', +t.dataset.k === k); t.textContent = (benar.has(+t.dataset.k) ? '✓ ' : '') + 'Kasus ' + (+t.dataset.k + 1); });
      if (benar.size >= q.kasus.length) selesaiV(s, U, q, catat); else U.hidden = true;
    };
    const ke = j => { k = j; pilih = null; gambar(); };
    const mulai = i => { q = s.soal[i]; benar = new Set(); $('.rt', el).innerHTML = q.tanya;
      $('.nn', el).innerHTML = q.kasus.map((c, j) => `<button type="button" class="chip" data-k="${j}" aria-pressed="false">Kasus ${j + 1}</button>`).join('');
      $$('[data-k]', el).forEach(t => t.onclick = () => ke(+t.dataset.k)); tandaiV(el, i); ke(0); };
    $$('[data-j]', el).forEach(b => b.onclick = () => { pilih = b.dataset.j; gambar(); const nx = k + 1; if (pilih === q.kasus[k].jawab && nx < q.kasus.length && !benar.has(nx)) setTimeout(() => { if (k === nx - 1 && q.kasus[nx]) ke(nx); }, 1800); });
    $$('[data-q]', el).forEach(t => t.onclick = () => mulai(+t.dataset.q)); mulai(0);
  }
};
