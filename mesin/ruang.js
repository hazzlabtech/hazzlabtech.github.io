/* @file: mesin/ruang.js. Jenis slide dan gambar untuk bangun ruang sisi lengkung (tabung, kerucut, bola).
   Dimuat sesudah gambar.js dan sebelum isi.js, hanya oleh materi yang memakainya.
   Gambar memakai tampak miring sederhana: lingkaran alas digambar sebagai elips.
   Slide 'jaring': s.soal[] = {n, bangun: 'tabung' | 'kerucut', r, t, tanya: teks, a: temuan}. Tombol Buka menampilkan jaring-jaring beserta ukurannya,
     lalu baris rumus menghitung luas permukaan dalam π.
   Slide 'tuang': s.soal[] = {n, dari: {bangun, r, t}, ke: {bangun: 'tabung', r, t}, isi (bagian wadah yang terisi tiap tuangan), tuang (banyak tuangan),
     opsi: ['2 kali', ...], kunci (indeks opsi), tanya: teks, a: penjelasan}. Murid memilih tebakan dulu, lalu menuang dan melihat air naik. */
'use strict';
const fmtR = v => String(Math.round(v * 100) / 100).replace('.', ',');
const WR = { acc: 'var(--acc)', bad: 'var(--bad, #c2410c)', gold: 'var(--gold)', air: '#4aa3d8' };

/* Bangun ruang di titik (cx, alas) dengan skala sk piksel per satuan. isi = bagian tinggi yang berisi air (0 sampai 1). */
function lukisRuang(b, cx, alas, sk, o = {}) {
  const w = WR[o.warna || 'acc'], R = b.r * sk, ry = Math.max(6, R * 0.28), T = (b.t || 0) * sk, lb = o.label !== false;
  let s = '';
  if (b.bangun === 'tabung') {
    const h = (o.isi || 0) * T;
    if (h > 0) s += `<path d="M${cx - R} ${alas}V${alas - h}A${R} ${ry} 0 0 0 ${cx + R} ${alas - h}V${alas}A${R} ${ry} 0 0 1 ${cx - R} ${alas}Z" fill="${WR.air}" fill-opacity=".55"/><ellipse cx="${cx}" cy="${alas - h}" rx="${R}" ry="${ry}" fill="${WR.air}" fill-opacity=".75"/>`;
    s += `<path d="M${cx - R} ${alas - T}V${alas}A${R} ${ry} 0 0 0 ${cx + R} ${alas}V${alas - T}" fill="${w}" fill-opacity=".08" stroke="${w}" stroke-width="4"/><path d="M${cx - R} ${alas}A${R} ${ry} 0 0 1 ${cx + R} ${alas}" fill="none" stroke="${w}" stroke-width="2.5" stroke-dasharray="7 6"/>`;
    s += `<ellipse cx="${cx}" cy="${alas - T}" rx="${R}" ry="${ry}" fill="${w}" fill-opacity=".12" stroke="${w}" stroke-width="4"/>`;
    if (lb) s += `<path d="M${cx} ${alas}H${cx + R}" stroke="${w}" stroke-width="3"/><circle cx="${cx}" cy="${alas}" r="4" fill="${w}"/><text x="${cx + R / 2}" y="${alas + ry + 24}" text-anchor="middle" style="font:800 16px var(--fd)" fill="${w}">r = ${fmtR(b.r)}</text><text x="${cx + R + 10}" y="${alas - T / 2 + 6}" style="font:800 16px var(--fd)" fill="${w}">t = ${fmtR(b.t)}</text>`;
  } else if (b.bangun === 'kerucut') {
    s += `<path d="M${cx - R} ${alas}L${cx} ${alas - T}L${cx + R} ${alas}A${R} ${ry} 0 0 1 ${cx - R} ${alas}Z" fill="${w}" fill-opacity="${o.isi ? .55 : .08}" stroke="${w}" stroke-width="4"${o.isi ? ` style="fill:${WR.air}"` : ''}/><path d="M${cx - R} ${alas}A${R} ${ry} 0 0 0 ${cx + R} ${alas}" fill="none" stroke="${w}" stroke-width="4"/>`;
    if (lb) s += `<path d="M${cx} ${alas}V${alas - T}M${cx} ${alas}H${cx + R}" stroke="${w}" stroke-width="2.5" stroke-dasharray="7 6"/><text x="${cx + R / 2}" y="${alas + ry + 24}" text-anchor="middle" style="font:800 16px var(--fd)" fill="${w}">r = ${fmtR(b.r)}</text><text x="${cx + R / 2 + 12}" y="${alas - T / 2}" style="font:800 16px var(--fd)" fill="${w}">t = ${fmtR(b.t)}</text>`;
  } else {
    const setengah = b.bangun === 'setengah-bola', cy = setengah ? alas : alas - R;
    if (setengah) s += `<path d="M${cx - R} ${alas}A${R} ${R} 0 0 1 ${cx + R} ${alas}A${R} ${ry} 0 0 1 ${cx - R} ${alas}Z" fill="${o.isi ? WR.air : w}" fill-opacity="${o.isi ? .55 : .1}" stroke="${w}" stroke-width="4"/><path d="M${cx - R} ${alas}A${R} ${ry} 0 0 0 ${cx + R} ${alas}" fill="none" stroke="${w}" stroke-width="4"/>`;
    else s += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${o.isi ? WR.air : w}" fill-opacity="${o.isi ? .55 : .1}" stroke="${w}" stroke-width="4"/><path d="M${cx - R} ${cy}A${R} ${ry} 0 0 0 ${cx + R} ${cy}" fill="none" stroke="${w}" stroke-width="2.5" stroke-dasharray="7 6"/>`;
    if (lb) s += `<path d="M${cx} ${cy}H${cx + R}" stroke="${w}" stroke-width="3"/><circle cx="${cx}" cy="${cy}" r="4" fill="${w}"/><text x="${cx + R / 2}" y="${cy - 10}" text-anchor="middle" style="font:800 16px var(--fd)" fill="${w}">r = ${fmtR(b.r)}</text>`;
  }
  return s;
}
/* Satu bangun ruang (atau beberapa, berdampingan) yang diskalakan agar pas di kotak W × H. */
function ruangSVG(list, W = 560, H = 420, judul = 'Bangun ruang') {
  const lebar = list.reduce((a, b) => a + 2 * b.r + 1.5, 0), tinggi = Math.max(...list.map(b => (b.bangun === 'bola' ? 2 * b.r : b.bangun === 'setengah-bola' ? b.r : b.t) + b.r * .56));
  const sk = Math.min((W - 60) / lebar, (H - 70) / tinggi), alas = H - Math.max(6, .28 * Math.max(...list.map(b => b.r)) * sk) - 32; let x = 30 + (W - 60 - lebar * sk) / 2;
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${judul}" style="width:100%;height:100%"><rect width="${W}" height="${H}" fill="var(--card)"/>`;
  list.forEach(b => { x += (b.r + .75) * sk; s += lukisRuang(b, x, alas, sk, b); x += (b.r + .75) * sk; });
  return s + '</svg>';
}
/* Jaring-jaring tabung atau kerucut. */
function jaringSVG(b, W = 560, H = 420) {
  const { r, t } = b, kel = 2 * Math.PI * r; let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Jaring-jaring ${b.bangun}" style="width:100%;height:100%"><rect width="${W}" height="${H}" fill="var(--card)"/>`;
  const teks = (x, y, v, w = 'var(--ink)', a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" style="font:800 16px var(--fd)" fill="${w}" paint-order="stroke" stroke="var(--card)" stroke-width="5">${v}</text>`;
  if (b.bangun === 'tabung') {
    const sk = Math.min((W - 80) / kel, (H - 60) / (t + 4 * r)), x0 = (W - kel * sk) / 2, y0 = (H - (t + 4 * r) * sk) / 2 + 2 * r * sk, R = r * sk;
    s += `<circle cx="${x0 + R}" cy="${y0 - R}" r="${R}" fill="var(--acc)" fill-opacity=".15" stroke="var(--acc)" stroke-width="4"/><circle cx="${x0 + R}" cy="${y0 + t * sk + R}" r="${R}" fill="var(--acc)" fill-opacity=".15" stroke="var(--acc)" stroke-width="4"/>`;
    s += `<rect x="${x0}" y="${y0}" width="${kel * sk}" height="${t * sk}" fill="var(--gold)" fill-opacity=".18" stroke="var(--gold)" stroke-width="4"/>`;
    s += teks(x0 + kel * sk / 2, y0 + t * sk / 2 + 6, 'selimut') + teks(x0 + 2 * R + 12, y0 - 10, `panjang = keliling alas = 2πr = ${fmtR(2 * r)}π`, 'var(--bad, #c2410c)', 'start') + teks(x0 + kel * sk + 8, y0 + t * sk / 2 + 6, `t = ${fmtR(t)}`, 'var(--ink)', 'start');
    s += teks(x0 + R, y0 - R + 6, 'tutup') + teks(x0 + R, y0 + t * sk + R - 10, 'alas') + `<path d="M${x0 + R} ${y0 + t * sk + R}H${x0 + 2 * R}" stroke="var(--acc)" stroke-width="3"/>` + teks(x0 + 2 * R + 10, y0 + t * sk + R + 6, `r = ${fmtR(r)}`, 'var(--acc)', 'start');
  } else {
    const sl = Math.sqrt(r * r + t * t), sud = 360 * r / sl, a = sud * Math.PI / 180, sk = Math.min((W - 60) / (2 * sl + 2 * r + 1), (H - 60) / (2 * sl)), S = sl * sk, R = r * sk;
    const cx = 40 + S, cy = H / 2, a0 = -Math.PI / 2 - a / 2, p1 = [cx + S * Math.cos(a0), cy + S * Math.sin(a0)], p2 = [cx + S * Math.cos(a0 + a), cy + S * Math.sin(a0 + a)];
    s += `<path d="M${cx} ${cy}L${p1[0]} ${p1[1]}A${S} ${S} 0 ${a > Math.PI ? 1 : 0} 1 ${p2[0]} ${p2[1]}Z" fill="var(--gold)" fill-opacity=".18" stroke="var(--gold)" stroke-width="4"/>`;
    const ax = Math.min(W - R - 12, cx + S + R + sk * .5), ay = cy + Math.min(S * .45, H / 2 - R - 12);
    s += `<circle cx="${ax}" cy="${ay}" r="${R}" fill="var(--acc)" fill-opacity=".15" stroke="var(--acc)" stroke-width="4"/>`;
    s += `<path d="M${cx} ${cy}L${p1[0]} ${p1[1]}" stroke="var(--gold)" stroke-width="2"/>` + teks(cx, cy - S * .45, `selimut (juring ${fmtR(sud)}°)`) + teks((cx + p1[0]) / 2 + 26 * Math.cos(a0 - Math.PI / 2), (cy + p1[1]) / 2 + 26 * Math.sin(a0 - Math.PI / 2) + 6, `s = ${fmtR(sl)}`, 'var(--ink)') + teks(cx, cy - S - 10, `busur = keliling alas = ${fmtR(2 * r)}π`, 'var(--bad, #c2410c)');
    s += teks(ax, ay + 6, `alas r = ${fmtR(r)}`, 'var(--acc)');
  }
  return s + '</svg>';
}

const TIPE_RUANG = {
  jaring(s, el) {
    el.innerHTML = kpl(s) + `<div class="chips" role="group" aria-label="Pilih bangun">${s.soal.map((q, i) => `<button type="button" class="chip" data-q="${i}" aria-pressed="${!i}">${i + 1}. ${q.n}</button>`).join('')}</div>
      <div class="gk rl w1 gf st"><div class="kartu layar"><div class="svg"></div></div><div class="sisi"><p class="lead rt"></p>
      <div class="aksi"><button type="button" class="btn" data-b>Buka jaring-jaring</button></div><div class="kartu rm" hidden></div><div class="umpan" hidden aria-live="polite"></div></div></div>`;
    const wad = $('.svg', el), RM = $('.rm', el), U = $('.umpan', el); let q, buka = false;
    const gambar = () => {
      wad.innerHTML = buka ? jaringSVG(q) : ruangSVG([{ bangun: q.bangun, r: q.r, t: q.t }], 560, 420, `${q.bangun} dengan jari-jari ${q.r} dan tinggi ${q.t}`);
      $('[data-b]', el).textContent = buka ? 'Tutup lagi' : 'Buka jaring-jaring';
      RM.hidden = !buka; U.hidden = !buka;
      if (!buka) return;
      const { r, t } = q;
      if (q.bangun === 'tabung') RM.innerHTML = `<p><b>L = 2 × luas alas + luas selimut</b></p><p>= 2πr² + 2πrt</p><p>= 2π × ${r}² + 2π × ${r} × ${t}</p><p>= ${2 * r * r}π + ${2 * r * t}π = <b>${2 * r * r + 2 * r * t}π</b></p>`;
      else { const sl = Math.sqrt(r * r + t * t); RM.innerHTML = `<p><b>s² = r² + t² = ${r * r} + ${t * t} = ${fmtR(sl * sl)}, s = ${fmtR(sl)}</b></p><p>L = luas alas + luas selimut = πr² + πrs</p><p>= ${r * r}π + ${fmtR(r * sl)}π = <b>${fmtR(r * r + r * sl)}π</b></p>`; }
      umpan(U, 'info', 'Temuan.', q.a);
    };
    const pilih = i => { q = s.soal[i]; buka = false; $('.rt', el).innerHTML = q.tanya; $$('[data-q]', el).forEach(b => b.setAttribute('aria-pressed', +b.dataset.q === i)); gambar(); };
    $('[data-b]', el).onclick = () => { buka = !buka; gambar(); };
    $$('[data-q]', el).forEach(b => b.onclick = () => pilih(+b.dataset.q)); pilih(0);
  },
  tuang(s, el) {
    el.innerHTML = kpl(s) + `<div class="chips" role="group" aria-label="Pilih percobaan">${s.soal.map((q, i) => `<button type="button" class="chip" data-q="${i}" aria-pressed="${!i}">${i + 1}. ${q.n}</button>`).join('')}</div>
      <div class="gk rl w1 gf st"><div class="kartu layar"><div class="svg"></div></div><div class="sisi"><p class="lead rt"></p>
      <p class="soft">Tebakanmu:</p><div class="aksi ops" role="group" aria-label="Tebakan"></div>
      <div class="aksi"><button type="button" class="btn" data-t disabled>Tuang 💧</button><button type="button" class="btn o" data-u>↺ Ulang</button></div><p class="soft" data-s aria-live="polite"></p><div class="umpan" hidden aria-live="polite"></div></div></div>`;
    const wad = $('.svg', el), U = $('.umpan', el), ST = $('[data-s]', el); let q, n = 0, tebak = null; const catat = {};
    const gambar = () => {
      const isi = Math.min(1, n * q.isi), d = { ...q.dari, isi: n < q.tuang ? 1 : 0, warna: 'bad' }, k = { ...q.ke, isi, warna: 'acc' };
      wad.innerHTML = ruangSVG([d, k], 600, 420, `Menuang ${q.dari.bangun} ke ${q.ke.bangun}`);
      ST.textContent = n ? `Sudah dituang ${n} kali. Wadah terisi ${Math.round(isi * 100)}%.` : '';
      $('[data-t]', el).disabled = tebak === null || n >= q.tuang;
      if (n >= q.tuang) { const ok = tebak === q.kunci; if (!(q.n in catat)) { catat[q.n] = ok; poin(s.id, s.judul, ok); } umpan(U, ok, ok ? 'Tebakanmu tepat!' : 'Belum tepat.', q.a); }
    };
    const pilih = i => { q = s.soal[i]; n = 0; tebak = null; U.hidden = true; $('.rt', el).innerHTML = q.tanya;
      $('.ops', el).innerHTML = q.opsi.map((o, j) => `<button type="button" class="chip" data-o="${j}" aria-pressed="false">${o}</button>`).join('');
      $$('[data-o]', el).forEach(b => b.onclick = () => { if (n) return; tebak = +b.dataset.o; $$('[data-o]', el).forEach(x => x.setAttribute('aria-pressed', x === b)); gambar(); });
      $$('[data-q]', el).forEach(b => b.setAttribute('aria-pressed', +b.dataset.q === i)); gambar(); };
    $('[data-t]', el).onclick = () => { n++; gambar(); };
    $('[data-u]', el).onclick = () => pilih(s.soal.indexOf(q));
    $$('[data-q]', el).forEach(b => b.onclick = () => pilih(+b.dataset.q)); pilih(0);
  }
};
