/* @file: mesin/datar.js. Jenis slide dan gambar untuk bangun ruang sisi datar (kubus, balok, prisma segitiga, limas segi empat).
   Dimuat sesudah gambar.js dan sebelum isi.js, hanya oleh materi yang memakainya.
   Gambar memakai tampak miring: rusuk ke belakang digambar miring ke kanan atas dan rusuk tersembunyi putus-putus.
   Ukuran bangun b: {bangun: 'kubus', s} | {bangun: 'balok', p, l, t} | {bangun: 'prisma', sa, sb, sc, t} (alas segitiga siku-siku dengan sisi siku sa dan sb, sisi miring sc, panjang prisma t)
     | {bangun: 'limas', s, tl, ts} (alas persegi s, tinggi limas tl, tinggi sisi tegak ts).
   Slide 'pilihjaring': s.pola[] = {sel: [[kolom, baris], ...6 persegi], jaring: true/false, a: alasan}. Murid menandai pola yang bisa dilipat menjadi kubus, lalu memeriksa.
   Slide 'jaringdatar': s.soal[] = {n, ...ukuran bangun, rumus (bawaan true), tanya, a}. Tombol Buka menampilkan jaring-jaring berwarna dan luas tiap sisi.
   Slide 'susun': s.soal[] = {n, p, l, t, lubang: [lp, ll] (opsional, lubang tegak di tengah), opsi, kunci, tanya, a}. Murid menebak, lalu menyusun kubus satuan per lapis.
   Slide 'tuangdatar': s.soal[] = {n, dari: ukuran bangun, ke: ukuran balok, tuang, opsi, kunci, tanya, a}. Wadah 'ke' harus balok atau kubus. */
'use strict';
const WD = { acc: 'var(--acc)', gold: 'var(--gold)', bad: 'var(--bad, #c2410c)', ink: 'var(--ink)', air: '#4aa3d8' };
const fmtD2 = v => String(Math.round(v * 100) / 100).replace('.', ',');
const KX = 0.5, KY = 0.32;
/* Ukuran kotak pembungkus (lebar, tinggi) bangun dalam satuan. */
function kotakBangun(b) {
  const B = b.bangun === 'kubus' ? { p: b.s, l: b.s, t: b.s } : b;
  if (b.bangun === 'prisma') return [b.sa + b.t * KX, b.sb + b.t * KY];
  if (b.bangun === 'limas') return [b.s + b.s * KX, Math.max(b.tl, 1) + b.s * KY];
  return [B.p + B.l * KX, B.t + B.l * KY];
}
/* Menggambar bangun pada titik asal (ox, oy) = pojok kiri depan bawah, u piksel per satuan. o.isi: bagian tinggi berisi air (balok); o.penuh: seluruhnya air. */
function lukisDatar(b, ox, oy, u, o = {}) {
  const P = (x, y, z) => [ox + (x + y * KX) * u, oy - (z + y * KY) * u], w = WD[o.warna || 'acc'], lb = o.label !== false;
  const garis = (A, B, putus) => `<path d="M${A[0]} ${A[1]}L${B[0]} ${B[1]}" stroke="${w}" stroke-width="${putus ? 2.5 : 4}"${putus ? ' stroke-dasharray="7 6"' : ''} stroke-linecap="round"/>`;
  const bidang = (pts, isi, op) => `<path d="M${pts.map(p => p.join(' ')).join('L')}Z" fill="${isi}" fill-opacity="${op}"/>`;
  const teks = (p, t, gaya = '') => `<text x="${p[0]}" y="${p[1]}" text-anchor="middle" style="font:800 16px var(--fd)${gaya}" fill="${w}" paint-order="stroke" stroke="var(--card)" stroke-width="4">${t}</text>`;
  let s = '';
  if (b.bangun === 'kubus' || b.bangun === 'balok') {
    const p = b.p ?? b.s, l = b.l ?? b.s, t = b.t ?? b.s;
    const A = P(0, 0, 0), B = P(p, 0, 0), C = P(p, l, 0), D = P(0, l, 0), E = P(0, 0, t), F = P(p, 0, t), G = P(p, l, t), H = P(0, l, t);
    if (o.isi || o.penuh) { const h = (o.penuh ? 1 : o.isi) * t, a = P(0, 0, h), bb = P(p, 0, h), c = P(p, l, h), d = P(0, l, h);
      s += bidang([A, B, bb, a], WD.air, .5) + bidang([B, C, c, bb], WD.air, .4) + bidang([a, bb, c, d], WD.air, .7); }
    s += bidang([A, B, F, E], w, .08) + bidang([B, C, G, F], w, .14) + bidang([E, F, G, H], w, .2);
    s += garis(D, C, 1) + garis(D, A, 1) + garis(D, H, 1) + garis(A, B) + garis(B, C) + garis(A, E) + garis(B, F) + garis(C, G) + garis(E, F) + garis(F, G) + garis(G, H) + garis(H, E);
    if (lb) s += teks([(A[0] + B[0]) / 2, A[1] + 24], b.bangun === 'kubus' ? `s = ${fmtD2(p)}` : `p = ${fmtD2(p)}`) + (b.bangun === 'balok' ? teks([(B[0] + C[0]) / 2 + 26, (B[1] + C[1]) / 2 + 12], `l = ${fmtD2(l)}`) + teks([C[0] + 34, (C[1] + G[1]) / 2], `t = ${fmtD2(t)}`) : '');
  } else if (b.bangun === 'prisma') {
    const { sa: a, t } = b, h = b.sb, A = P(0, 0, 0), B = P(a, 0, 0), C = P(0, 0, h), A2 = P(0, t, 0), B2 = P(a, t, 0), C2 = P(0, t, h);
    s += bidang([A, B, C], w, .14) + bidang([B, B2, C2, C], w, .2);
    s += garis(A, A2, 1) + garis(A2, B2, 1) + garis(A2, C2, 1) + garis(A, B) + garis(B, C) + garis(C, A) + garis(B, B2) + garis(C, C2) + garis(B2, C2);
    if (lb) s += teks([(A[0] + B[0]) / 2, A[1] + 24], `a = ${fmtD2(a)}`) + teks([A[0] - 30, (A[1] + C[1]) / 2 + 6], `b = ${fmtD2(h)}`) + teks([(B[0] + B2[0]) / 2 + 30, (B[1] + B2[1]) / 2 + 14], `t = ${fmtD2(t)}`) + `<path d="M${A[0] + 12} ${A[1]}V${A[1] - 12}H${A[0]}" fill="none" stroke="${w}" stroke-width="2"/>`;
  } else if (b.bangun === 'limas') {
    const { s: k, tl } = b, A = P(0, 0, 0), B = P(k, 0, 0), C = P(k, k, 0), D = P(0, k, 0), T = P(k / 2, k / 2, tl), O = P(k / 2, k / 2, 0), M = P(k / 2, 0, 0);
    if (o.penuh) s += bidang([A, B, C, T], WD.air, .55);
    s += bidang([A, B, T], w, .12) + bidang([B, C, T], w, .2);
    s += garis(D, A, 1) + garis(D, C, 1) + garis(D, T, 1) + garis(A, B) + garis(B, C) + garis(A, T) + garis(B, T) + garis(C, T);
    if (lb) { s += teks([(A[0] + B[0]) / 2, A[1] + 24], `s = ${fmtD2(k)}`);
      if (o.tinggi !== false) s += `<path d="M${O[0]} ${O[1]}L${T[0]} ${T[1]}" stroke="${WD.bad}" stroke-width="2.5" stroke-dasharray="6 5"/>` + teks([O[0] - 4, (O[1] + T[1]) / 2], `t = ${fmtD2(tl)}`, ';text-anchor:end');
      if (b.ts && o.ts !== false) s += `<path d="M${M[0]} ${M[1]}L${T[0]} ${T[1]}" stroke="${WD.gold}" stroke-width="3"/>` + `<text x="${(M[0] + T[0]) / 2 + 10}" y="${(M[1] + T[1]) / 2 + 22}" style="font:800 16px var(--fd)" fill="${WD.gold}" paint-order="stroke" stroke="var(--card)" stroke-width="4">ts = ${fmtD2(b.ts)}</text>`; }
  }
  return s;
}
/* Beberapa bangun berdampingan, diskalakan agar pas. */
function datarSVG(list, W = 560, H = 420, judul = 'Bangun ruang', o = {}) {
  const uk = list.map(kotakBangun), lebar = uk.reduce((a, k) => a + k[0], 0) + (list.length - 1) * 1.2, tinggi = Math.max(...uk.map(k => k[1]));
  const u = Math.min((W - 110) / lebar, (H - 80) / tinggi); let x = 55 + (W - 110 - lebar * u) / 2;
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${judul}" style="width:100%;height:100%"><rect width="${W}" height="${H}" fill="var(--card)"/>`;
  list.forEach((b, i) => { s += lukisDatar(b, x, H - 40 - (H - 80 - uk[i][1] * u) / 2, u, { ...o, ...(b.gaya || {}) }); x += (uk[i][0] + 1.2) * u; });
  return s + '</svg>';
}
/* Jaring-jaring berwarna. Sisi yang berpasangan memakai warna yang sama. Mengembalikan {svg, sisi: [[nama, rumus, luas], ...], total}. */
function jaringDatar(b, W = 560, H = 420) {
  const rs = []; let el = [], lebar, tinggi;
  const kotak = (x, y, w, h, war, t) => el.push({ k: 'r', x, y, w, h, war, t });
  const segi = (pts, war, t) => el.push({ k: 'p', pts, war, t });
  if (b.bangun === 'kubus' || b.bangun === 'balok') {
    const p = b.p ?? b.s, l = b.l ?? b.s, t = b.t ?? b.s, c1 = 'gold', c2 = 'acc', c3 = 'bad';
    kotak(l, 0, p, l, c1, 'tutup'); kotak(0, l, l, t, c3, 'kiri'); kotak(l, l, p, t, c2, 'depan'); kotak(l + p, l, l, t, c3, 'kanan'); kotak(2 * l + p, l, p, t, c2, 'belakang'); kotak(l, l + t, p, l, c1, 'alas');
    lebar = 2 * l + 2 * p; tinggi = 2 * l + t;
    rs.push(['alas dan tutup', `2 × ${p} × ${l}`, 2 * p * l], ['depan dan belakang', `2 × ${p} × ${t}`, 2 * p * t], ['kiri dan kanan', `2 × ${l} × ${t}`, 2 * l * t]);
  } else if (b.bangun === 'prisma') {
    const { sa: a, sc: c, t } = b, h = b.sb;
    kotak(0, h, h, t, 'acc', 'tegak 1'); kotak(h, h, a, t, 'bad', 'tegak 2'); kotak(h + a, h, c, t, 'acc', 'tegak 3');
    segi([[h, h], [h + a, h], [h, 0]], 'gold', 'alas'); segi([[h, h + t], [h + a, h + t], [h, h + t + h]], 'gold', 'tutup');
    lebar = h + a + c; tinggi = 2 * h + t;
    rs.push(['2 segitiga', `2 × ½ × ${a} × ${h}`, a * h], ['sisi tegak', `(${a} + ${h} + ${c}) × ${t}`, (a + h + c) * t]);
  } else {
    const { s: k, ts } = b;
    kotak(ts, ts, k, k, 'gold', 'alas');
    segi([[ts, ts], [ts + k, ts], [ts + k / 2, 0]], 'acc'); segi([[ts, ts + k], [ts + k, ts + k], [ts + k / 2, 2 * ts + k]], 'acc');
    segi([[ts, ts], [ts, ts + k], [0, ts + k / 2]], 'bad'); segi([[ts + k, ts], [ts + k, ts + k], [2 * ts + k, ts + k / 2]], 'bad');
    lebar = tinggi = 2 * ts + k;
    rs.push(['alas', `${k} × ${k}`, k * k], ['4 sisi tegak', `4 × ½ × ${k} × ${ts}`, 2 * k * ts]);
  }
  const u = Math.min((W - 40) / lebar, (H - 40) / tinggi), ox = (W - lebar * u) / 2, oy = (H - tinggi * u) / 2, X = v => ox + v * u, Y = v => oy + v * u;
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Jaring-jaring ${b.bangun}" style="width:100%;height:100%"><rect width="${W}" height="${H}" fill="var(--card)"/>`;
  el.forEach(e => {
    const war = WD[e.war];
    if (e.k === 'r') s += `<rect x="${X(e.x)}" y="${Y(e.y)}" width="${e.w * u}" height="${e.h * u}" fill="${war}" fill-opacity=".18" stroke="${war}" stroke-width="3"/>` + (e.w * u > 40 && e.h * u > 26 ? `<text x="${X(e.x + e.w / 2)}" y="${Y(e.y + e.h / 2) + 6}" text-anchor="middle" style="font:700 ${e.w * u > 70 ? 15 : 12}px var(--f)" fill="var(--ink)">${e.w}×${e.h}</text>` : '');
    else { s += `<path d="M${e.pts.map(p => X(p[0]) + ' ' + Y(p[1])).join('L')}Z" fill="${war}" fill-opacity=".18" stroke="${war}" stroke-width="3"/>`; }
  });
  return { svg: s + '</svg>', sisi: rs, total: rs.reduce((a, r) => a + r[2], 0) };
}
const namaBangun = b => ({ kubus: 'Kubus', balok: 'Balok', prisma: 'Prisma segitiga', limas: 'Limas segi empat' })[b.bangun];
/* Kubus satuan yang disusun per lapis: lapis = banyak lapis yang sudah tampil. */
function kubusSatuanSVG(q, lapis, W = 560, H = 420) {
  const { p, l, t } = q, [lp, ll] = q.lubang || [0, 0], x0 = Math.floor((p - lp) / 2), y0 = Math.floor((l - ll) / 2);
  const u = Math.min((W - 80) / (p + l * KX), (H - 70) / (t + l * KY)), ox = (W - (p + l * KX) * u) / 2, oy = H - 35 - (H - 70 - (t + l * KY) * u) / 2;
  const P = (x, y, z) => [ox + (x + y * KX) * u, oy - (z + y * KY) * u], d = pts => `M${pts.map(v => v.join(' ')).join('L')}Z`;
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Kubus satuan ${p} × ${l} × ${t}" style="width:100%;height:100%"><rect width="${W}" height="${H}" fill="var(--card)"/>`;
  /* kerangka balok utuh, tipis */
  s += `<path d="${d([P(0, 0, 0), P(p, 0, 0), P(p, l, 0), P(0, l, 0)])}" fill="none" stroke="var(--line)" stroke-width="2"/><path d="${d([P(0, 0, t), P(p, 0, t), P(p, l, t), P(0, l, t)])}" fill="none" stroke="var(--line)" stroke-width="2" stroke-dasharray="5 5"/>`;
  for (let z = 0; z < lapis; z++) for (let y = l - 1; y >= 0; y--) for (let x = 0; x < p; x++) {
    if (lp && x >= x0 && x < x0 + lp && y >= y0 && y < y0 + ll) continue;
    const war = z % 2 ? 'var(--gold)' : 'var(--acc)';
    s += `<g stroke="var(--card)" stroke-width="1.5"><path d="${d([P(x, y, z), P(x + 1, y, z), P(x + 1, y, z + 1), P(x, y, z + 1)])}" fill="${war}" fill-opacity=".75"/><path d="${d([P(x + 1, y, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x + 1, y, z + 1)])}" fill="${war}" fill-opacity=".55"/><path d="${d([P(x, y, z + 1), P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)])}" fill="${war}" fill-opacity=".95"/></g>`;
  }
  const lbl = (pt, t, anchor = 'middle') => `<text x="${pt[0]}" y="${pt[1]}" text-anchor="${anchor}" style="font:800 16px var(--fd)" fill="var(--ink)" paint-order="stroke" stroke="var(--card)" stroke-width="4">${t}</text>`;
  s += lbl([(P(0, 0, 0)[0] + P(p, 0, 0)[0]) / 2, P(0, 0, 0)[1] + 24], `${p}`) + lbl([P(p, l / 2, 0)[0] + 18, P(p, l / 2, 0)[1] + 14], `${l}`) + lbl([P(p, l, t / 2)[0] + 14, P(p, l, t / 2)[1]], `${t}`, 'start');
  return s + '</svg>';
}

const TIPE_DATAR = {
  pilihjaring(s, el) {
    el.innerHTML = kpl(s) + `<p class="lead">${s.soal}</p><div class="pj" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:.6em"></div>
      <div class="aksi"><button type="button" class="btn" data-c>Periksa</button><button type="button" class="btn o" data-u>↺ Ulang</button></div><div class="umpan" hidden aria-live="polite"></div>`;
    const U = $('.umpan', el); let pilih = [], sudah = false;
    const pola = (sel, war) => { const w = Math.max(...sel.map(c => c[0])) + 1, h = Math.max(...sel.map(c => c[1])) + 1, u = Math.min(120 / w, 90 / h);
      return `<svg viewBox="0 0 140 100" style="width:100%;height:auto" aria-hidden="true">${sel.map(([c, r]) => `<rect x="${(140 - w * u) / 2 + c * u}" y="${(100 - h * u) / 2 + r * u}" width="${u}" height="${u}" fill="${war}" fill-opacity=".25" stroke="${war}" stroke-width="2.5"/>`).join('')}</svg>`; };
    const tulis = () => { $('.pj', el).innerHTML = s.pola.map((p, i) => { const on = pilih.includes(i), war = sudah ? (p.jaring ? WD.acc : WD.bad) : on ? WD.gold : 'var(--soft)';
      return `<button type="button" class="kartu" data-p="${i}" aria-pressed="${on}" style="padding:.3em;border:3px solid ${on ? WD.gold : 'var(--line)'};cursor:pointer;background:var(--card)"><b>${String.fromCharCode(65 + i)}</b>${pola(p.sel, war)}${sudah ? `<small style="display:block">${p.jaring ? '✓ jaring kubus' : '✗ bukan'}${on === p.jaring ? '' : ' (pilihanmu keliru)'}</small>` : ''}</button>`; }).join('');
      $$('[data-p]', el).forEach(b => b.onclick = () => { if (sudah) return; const i = +b.dataset.p; pilih = pilih.includes(i) ? pilih.filter(x => x !== i) : [...pilih, i]; tulis(); }); };
    $('[data-c]', el).onclick = () => { if (sudah) return; sudah = true; tulis(); const benar = s.pola.filter((p, i) => p.jaring === pilih.includes(i)).length, ok = benar === s.pola.length;
      umpan(U, ok, ok ? 'Semua tepat!' : `${benar} dari ${s.pola.length} tepat.`, s.pola.map((p, i) => `<b>${String.fromCharCode(65 + i)}</b>: ${p.a}`).join('<br>')); poin(s.id, s.judul, ok); };
    $('[data-u]', el).onclick = () => { pilih = []; sudah = false; U.hidden = true; tulis(); };
    tulis();
  },
  jaringdatar(s, el) {
    el.innerHTML = kpl(s) + `<div class="chips" role="group" aria-label="Pilih bangun">${s.soal.map((q, i) => `<button type="button" class="chip" data-q="${i}" aria-pressed="${!i}">${i + 1}. ${q.n}</button>`).join('')}</div>
      <div class="gk rl w1 gf"><div class="kartu layar"><div class="svg"></div></div><div class="sisi"><p class="lead rt"></p>
      <div class="aksi"><button type="button" class="btn" data-b>Buka jaring-jaring</button></div><div class="kartu rm" style="padding:.4em .7em" hidden></div><div class="umpan" hidden aria-live="polite"></div></div></div>`;
    const wad = $('.svg', el), RM = $('.rm', el), U = $('.umpan', el); let q, buka = false; const catat = {};
    const gambar = () => {
      $('[data-b]', el).textContent = buka ? 'Tutup lagi' : 'Buka jaring-jaring';
      if (!buka) { wad.innerHTML = datarSVG([q], 560, 420, namaBangun(q)); RM.hidden = true; U.hidden = true; return; }
      const j = jaringDatar(q); wad.innerHTML = j.svg;
      if (q.rumus !== false) { RM.hidden = false; RM.innerHTML = `<p style="margin:0"><b>Luas permukaan ${namaBangun(q).toLowerCase()}</b></p>` + j.sisi.map(r => `<p style="margin:0">${r[0]}: ${r[1]} = ${r[2]}</p>`).join('') + `<p style="margin:.2em 0 0;font-weight:800;color:var(--acc)">Jumlah = ${j.total} satuan luas</p>`; }
      umpan(U, 'info', 'Temuan.', q.a);
      if (!(q.n in catat)) { catat[q.n] = true; poin(s.id, s.judul, true); }
    };
    const pilih = i => { q = s.soal[i]; buka = false; $('.rt', el).innerHTML = q.tanya; $$('[data-q]', el).forEach(b => b.setAttribute('aria-pressed', +b.dataset.q === i)); gambar(); };
    $('[data-b]', el).onclick = () => { buka = !buka; gambar(); };
    $$('[data-q]', el).forEach(b => b.onclick = () => pilih(+b.dataset.q)); pilih(0);
  },
  susun(s, el) {
    el.innerHTML = kpl(s) + `<div class="chips" role="group" aria-label="Pilih percobaan">${s.soal.map((q, i) => `<button type="button" class="chip" data-q="${i}" aria-pressed="${!i}">${i + 1}. ${q.n}</button>`).join('')}</div>
      <div class="gk rl w1 gf"><div class="kartu layar"><div class="svg"></div></div><div class="sisi"><p class="lead rt"></p>
      <p class="soft">Tebakanmu:</p><div class="aksi ops" role="group" aria-label="Tebakan"></div>
      <div class="aksi"><button type="button" class="btn" data-t disabled>Tambah satu lapis 🧱</button><button type="button" class="btn o" data-u>↺ Ulang</button></div><p class="soft" data-s aria-live="polite"></p><div class="umpan" hidden aria-live="polite"></div></div></div>`;
    const wad = $('.svg', el), U = $('.umpan', el), ST = $('[data-s]', el); let q, n = 0, tebak = null; const catat = {};
    const perLapis = () => q.p * q.l - (q.lubang ? q.lubang[0] * q.lubang[1] : 0);
    const gambar = () => {
      wad.innerHTML = kubusSatuanSVG(q, n);
      ST.innerHTML = n ? `${n} lapis × ${perLapis()} kubus = <b>${n * perLapis()}</b> kubus satuan` : `Satu lapis berisi ${q.lubang ? `${q.p} × ${q.l} − ${q.lubang[0]} × ${q.lubang[1]}` : `${q.p} × ${q.l}`} = ${perLapis()} kubus.`;
      $('[data-t]', el).disabled = tebak === null || n >= q.t;
      if (n >= q.t) { const ok = tebak === q.kunci; if (!(q.n in catat)) { catat[q.n] = ok; poin(s.id, s.judul, ok); } umpan(U, ok, ok ? 'Tebakanmu tepat!' : 'Belum tepat.', q.a); }
    };
    const pilih = i => { q = s.soal[i]; n = 0; tebak = null; U.hidden = true; $('.rt', el).innerHTML = q.tanya;
      $('.ops', el).innerHTML = q.opsi.map((o, j) => `<button type="button" class="chip" data-o="${j}" aria-pressed="false">${o}</button>`).join('');
      $$('[data-o]', el).forEach(b => b.onclick = () => { if (n) return; tebak = +b.dataset.o; $$('[data-o]', el).forEach(x => x.setAttribute('aria-pressed', x === b)); gambar(); });
      $$('[data-q]', el).forEach(b => b.setAttribute('aria-pressed', +b.dataset.q === i)); gambar(); };
    $('[data-t]', el).onclick = () => { n++; gambar(); };
    $('[data-u]', el).onclick = () => pilih(s.soal.indexOf(q));
    $$('[data-q]', el).forEach(b => b.onclick = () => pilih(+b.dataset.q)); pilih(0);
  },
  tuangdatar(s, el) {
    el.innerHTML = kpl(s) + `<div class="chips" role="group" aria-label="Pilih percobaan">${s.soal.map((q, i) => `<button type="button" class="chip" data-q="${i}" aria-pressed="${!i}">${i + 1}. ${q.n}</button>`).join('')}</div>
      <div class="gk rl w1 gf"><div class="kartu layar"><div class="svg"></div></div><div class="sisi"><p class="lead rt"></p>
      <p class="soft">Tebakanmu:</p><div class="aksi ops" role="group" aria-label="Tebakan"></div>
      <div class="aksi"><button type="button" class="btn" data-t disabled>Tuang 🌾</button><button type="button" class="btn o" data-u>↺ Ulang</button></div><p class="soft" data-s aria-live="polite"></p><div class="umpan" hidden aria-live="polite"></div></div></div>`;
    const wad = $('.svg', el), U = $('.umpan', el), ST = $('[data-s]', el); let q, n = 0, tebak = null; const catat = {};
    const gambar = () => {
      const isi = Math.min(1, n / q.tuang);
      wad.innerHTML = datarSVG([{ ...q.dari, gaya: { warna: 'bad', penuh: n < q.tuang, label: false } }, { ...q.ke, gaya: { warna: 'acc', isi, label: false } }], 600, 420, 'Menuang isi bangun ke wadah balok');
      ST.textContent = n ? `Sudah dituang ${n} kali. Wadah terisi ${Math.round(isi * 100)}%.` : 'Alas dan tinggi kedua bangun sama.';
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
