/* @file: mesin/kongruen.js. Jenis slide dan gambar untuk kekongruenan dan kesebangunan.
   Dimuat sesudah gambar.js dan sebelum isi.js, hanya oleh materi yang memakainya.
   bangunSVG(o): menggambar satu atau beberapa bangun datar (koordinat dalam cm) dan menskalakannya agar pas.
     o.bentuk[] = {titik: [[x, y], ...], nama: ['A', ...], warna: 'acc' | 'bad', sisi: [[i, 'label'], ...] (sisi dari titik i ke i+1),
                   sudut: [[i, 'label'], ...], centang: [[i, banyak], ...] (tanda sisi sama panjang), siku: [i, ...]}
     o.garis[] = [[x1, y1], [x2, y2]] garis putus-putus (misalnya diagonal).
   Slide 'syarat': s.soal[] = {n, kode, data, t, pasti, a}
     kode: 'sss' {AB, BC, AC} | 'sas' {AB, A, AC} | 'asa' {A, AB, B} | 'aas' {A, B, BC} | 'ssa' {A, AB, BC} | 'aaa' {A, B}
     Murid menebak "Pasti kongruen" atau "Belum tentu", lalu muncul segitiga lain yang memenuhi ukuran yang sama.
   Slide 'rasio': s.dasar = [panjang, lebar] persegi panjang asal; s.awal = [panjang, lebar] persegi panjang kedua; s.maks; s.target (banyak ukuran sebangun yang dicari).
     Murid mengubah panjang dan lebar persegi panjang kedua. Kedua persegi panjang ditumpuk di pojok kiri bawah; bila sebangun, diagonalnya berimpit.
   Slide 'sejajar': s.sisi = {AB, BC, AC}; titik D di AB dan E di AC dengan DE sejajar BC. Tombol panah menggeser D; tabel menunjukkan perbandingan. */
'use strict';
const KW = { acc: 'var(--acc)', bad: 'var(--bad, #c2410c)', gold: 'var(--gold)' };
const rad = d => d * Math.PI / 180;
const fmtD = v => String(Math.round(v * 10) / 10).replace('.', ',');

/* Menggambar bangun pada kotak [x, y, w, h] piksel dengan skala sk (piksel per cm) dan geser yang sudah dihitung. */
function lukisBangun(b, X, Y) {
  const w = KW[b.warna || 'acc'], P = b.titik, n = P.length, cx = P.reduce((s, p) => s + p[0], 0) / n, cy = P.reduce((s, p) => s + p[1], 0) / n;
  let s = `<polygon points="${P.map(p => X(p[0]) + ',' + Y(p[1])).join(' ')}" fill="${w}" fill-opacity=".14" stroke="${w}" stroke-width="4" stroke-linejoin="round"${b.putus ? ' stroke-dasharray="10 8"' : ''}/>`;
  const luar = (x, y, d) => { const vx = X(x) - X(cx), vy = Y(y) - Y(cy), L = Math.hypot(vx, vy) || 1; return [X(x) + vx / L * d, Y(y) + vy / L * d]; };
  (b.siku || []).forEach(i => { const p = P[i], a = P[(i + n - 1) % n], c = P[(i + 1) % n], u = (q) => { const dx = X(q[0]) - X(p[0]), dy = Y(q[1]) - Y(p[1]), L = Math.hypot(dx, dy); return [dx / L * 18, dy / L * 18]; }, [ax, ay] = u(a), [bx, by] = u(c);
    s += `<path d="M${X(p[0]) + ax} ${Y(p[1]) + ay}L${X(p[0]) + ax + bx} ${Y(p[1]) + ay + by}L${X(p[0]) + bx} ${Y(p[1]) + by}" fill="none" stroke="${w}" stroke-width="2.5"/>`; });
  (b.sudut || []).forEach(([i, lb]) => { const p = P[i], a = P[(i + n - 1) % n], c = P[(i + 1) % n], px = X(p[0]), py = Y(p[1]);
    const t1 = Math.atan2(Y(a[1]) - py, X(a[0]) - px), t2 = Math.atan2(Y(c[1]) - py, X(c[0]) - px); let d = t2 - t1; while (d <= -Math.PI) d += 2 * Math.PI; while (d > Math.PI) d -= 2 * Math.PI;
    const r = 26, q1 = [px + r * Math.cos(t1), py + r * Math.sin(t1)], q2 = [px + r * Math.cos(t1 + d), py + r * Math.sin(t1 + d)], tm = t1 + d / 2;
    s += `<path d="M${q1[0]} ${q1[1]}A${r} ${r} 0 0 ${d > 0 ? 1 : 0} ${q2[0]} ${q2[1]}" fill="none" stroke="var(--gold)" stroke-width="4"/>`;
    if (lb) s += `<text x="${px + 50 * Math.cos(tm)}" y="${py + 50 * Math.sin(tm) + 6}" text-anchor="middle" style="font:800 16px var(--fd)" fill="var(--ink)" paint-order="stroke" stroke="var(--card)" stroke-width="5">${lb}</text>`; });
  (b.centang || []).forEach(([i, k]) => { const p = P[i], q = P[(i + 1) % n], mx = (X(p[0]) + X(q[0])) / 2, my = (Y(p[1]) + Y(q[1])) / 2, dx = X(q[0]) - X(p[0]), dy = Y(q[1]) - Y(p[1]), L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
    for (let j = 0; j < k; j++) { const o = (j - (k - 1) / 2) * 7; s += `<path d="M${mx + ux * o - uy * 9} ${my + uy * o + ux * 9}L${mx + ux * o + uy * 9} ${my + uy * o - ux * 9}" stroke="var(--ink)" stroke-width="3"/>`; } });
  (b.sisi || []).forEach(([i, lb]) => { const p = P[i], q = P[(i + 1) % n], [lx, ly] = luar((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, 22);
    s += `<text x="${lx}" y="${ly + 6}" text-anchor="middle" style="font:800 16px var(--fd)" fill="${w}" paint-order="stroke" stroke="var(--card)" stroke-width="5">${lb}</text>`; });
  P.forEach((p, i) => { const [lx, ly] = luar(p[0], p[1], 20); s += `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="5" fill="${w}"/><text x="${lx}" y="${ly + 7}" text-anchor="middle" style="font:800 19px var(--fd)" fill="${w}" paint-order="stroke" stroke="var(--card)" stroke-width="5">${(b.nama || [])[i] || ''}</text>`; });
  return s;
}
function bangunSVG(o, W = 560, H = 420) {
  const semua = o.bentuk.flatMap(b => b.titik).concat((o.garis || []).flat()), m = 48;
  const x0 = Math.min(...semua.map(p => p[0])), x1 = Math.max(...semua.map(p => p[0])), y0 = Math.min(...semua.map(p => p[1])), y1 = Math.max(...semua.map(p => p[1]));
  const sk = Math.min((W - 2 * m) / ((x1 - x0) || 1), (H - 2 * m) / ((y1 - y0) || 1)), ox = (W - (x1 - x0) * sk) / 2, oy = (H - (y1 - y0) * sk) / 2;
  const X = x => ox + (x - x0) * sk, Y = y => H - oy - (y - y0) * sk;
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${o.label || 'Gambar bangun datar'}" style="width:100%;height:100%"><rect width="${W}" height="${H}" fill="var(--card)"/>`;
  (o.garis || []).forEach(([p, q]) => { s += `<path d="M${X(p[0])} ${Y(p[1])}L${X(q[0])} ${Y(q[1])}" stroke="var(--soft)" stroke-width="3" stroke-dasharray="8 7"/>`; });
  o.bentuk.forEach(b => { s += lukisBangun(b, X, Y); });
  return s + '</svg>';
}

/* Segitiga dari data syarat. A di (0, 0), B di (AB, 0). Mengembalikan titik C (dan C2 untuk kasus s.s.sd yang mendua). */
function segitigaDari(kode, d) {
  const lewat = (AB, A, AC) => ({ AB, C: [AC * Math.cos(rad(A)), AC * Math.sin(rad(A))] });
  if (kode === 'sss') { const x = (d.AC ** 2 + d.AB ** 2 - d.BC ** 2) / (2 * d.AB); return { AB: d.AB, C: [x, Math.sqrt(d.AC ** 2 - x * x)] }; }
  if (kode === 'sas') return lewat(d.AB, d.A, d.AC);
  if (kode === 'asa') return lewat(d.AB, d.A, d.AB * Math.sin(rad(d.B)) / Math.sin(rad(d.A + d.B)));
  if (kode === 'aas') { const C = 180 - d.A - d.B, AB = d.BC * Math.sin(rad(C)) / Math.sin(rad(d.A)); return lewat(AB, d.A, AB * Math.sin(rad(d.B)) / Math.sin(rad(d.A + d.B))); }
  if (kode === 'ssa') { const h = d.AB * Math.sin(rad(d.A)), m = d.AB * Math.cos(rad(d.A)), r = Math.sqrt(Math.max(0, d.BC ** 2 - h * h)); return { ...lewat(d.AB, d.A, m + r), C2: [(m - r) * Math.cos(rad(d.A)), (m - r) * Math.sin(rad(d.A))] }; }
  if (kode === 'aaa') return lewat(5, d.A, 5 * Math.sin(rad(d.B)) / Math.sin(rad(d.A + d.B)));
  throw new Error('kode syarat tidak dikenal: ' + kode);
}
/* Label sisi dan sudut yang diketahui untuk segitiga ABC (urutan titik A, B, C: sisi 0 = AB, 1 = BC, 2 = CA). */
function labelSyarat(kode, d) {
  const sisi = [], sudut = [];
  if (d.AB != null && kode !== 'aaa') sisi.push([0, fmtD(d.AB) + ' cm']);
  if (d.BC != null) sisi.push([1, fmtD(d.BC) + ' cm']);
  if (d.AC != null) sisi.push([2, fmtD(d.AC) + ' cm']);
  if (d.A != null) sudut.push([0, d.A + '°']);
  if (d.B != null) sudut.push([1, d.B + '°']);
  if (kode === 'aaa') sudut.push([2, (180 - d.A - d.B) + '°']);
  return { sisi, sudut };
}

const TIPE_KONG = {
  syarat(s, el) {
    el.innerHTML = kpl(s) + `<div class="chips" role="group" aria-label="Pilih ukuran">${s.soal.map((q, i) => `<button type="button" class="chip" data-q="${i}" aria-pressed="${!i}">${i + 1}. ${q.n}</button>`).join('')}</div>
      <div class="gk rl w1 gf st"><div class="kartu layar"><div class="svg"></div></div><div class="sisi"><p class="lead rt"></p>
      <div class="aksi" role="group" aria-label="Jawaban"><button type="button" class="btn" data-j="1">Pasti kongruen</button><button type="button" class="btn o" data-j="0">Belum tentu</button></div>
      <div class="umpan" hidden aria-live="polite"></div><div class="aksi"><button type="button" class="btn o" data-u>↺ Ulang</button></div></div></div>`;
    const wad = $('.svg', el), U = $('.umpan', el); let q, buka = false; const catat = {};
    const gambar = () => {
      const g = segitigaDari(q.kode, q.data), lb = labelSyarat(q.kode, q.data), A = [0, 0], B = [g.AB, 0];
      const satu = { titik: [A, B, g.C], nama: ['A', 'B', 'C'], ...lb };
      const geser = g.AB + 2.2;
      let kedua;
      if (q.kode === 'ssa') kedua = { titik: [[geser, 0], [geser + g.AB, 0], [geser + g.C2[0], g.C2[1]]], nama: ['P', 'Q', 'R'], warna: 'bad', sisi: [[0, fmtD(q.data.AB) + ' cm'], [1, fmtD(q.data.BC) + ' cm']], sudut: [[0, q.data.A + '°']] };
      else if (q.kode === 'aaa') { const k = 1.5; kedua = { titik: [[geser, 0], [geser + g.AB * k, 0], [geser + g.C[0] * k, g.C[1] * k]], nama: ['P', 'Q', 'R'], warna: 'bad', sudut: lb.sudut }; }
      else kedua = { titik: [[geser + g.AB, 0], [geser, 0], [geser + g.AB - g.C[0], g.C[1]]], nama: ['P', 'Q', 'R'], warna: 'bad', sisi: lb.sisi, sudut: lb.sudut };
      if (!buka) kedua = { titik: kedua.titik, nama: ['?', '', ''], warna: 'bad', putus: true };
      wad.innerHTML = bangunSVG({ bentuk: [satu, kedua], label: 'Segitiga ABC dengan ukuran yang diketahui' + (buka ? ' dan segitiga PQR lain dengan ukuran yang sama' : '') }, 720, 400);
    };
    const pilih = i => { q = s.soal[i]; buka = false; $('.rt', el).innerHTML = q.t; U.hidden = true; $$('[data-j]', el).forEach(b => b.disabled = false); $$('[data-q]', el).forEach(b => b.setAttribute('aria-pressed', +b.dataset.q === i)); gambar(); };
    $$('[data-j]', el).forEach(b => b.onclick = () => {
      const ok = (+b.dataset.j === 1) === !!q.pasti; if (ok && !catat[q.n]) { catat[q.n] = true; poin(s.id, s.judul, true); }
      buka = true; $$('[data-j]', el).forEach(x => x.disabled = true);
      umpan(U, ok, ok ? 'Tepat!' : 'Belum tepat.', `${q.pasti ? 'Pasti kongruen.' : 'Belum tentu kongruen.'} ${q.a}`); gambar();
    });
    $('[data-u]', el).onclick = () => pilih(s.soal.indexOf(q));
    $$('[data-q]', el).forEach(b => b.onclick = () => pilih(+b.dataset.q)); pilih(0);
  }
};

/* Pecahan sederhana a/b untuk ditampilkan: 3/2 -> "1,5", 4/3 -> "4/3 ≈ 1,33". */
function teksRasio(a, b) { const v = a / b, r = Math.round(v * 100) / 100; return Math.abs(v - r) < 1e-9 ? fmtD(r) : `${a}/${b} ≈ ${fmtD(r)}`; }
Object.assign(TIPE_KONG, {
  rasio(s, el) {
    const [P0, L0] = s.dasar, M = s.maks || 12, target = s.target || 3; let [p, l] = s.awal; const temu = new Set();
    el.innerHTML = kpl(s) + `<div class="gk rl w1 gf st"><div class="kartu layar"><div class="svg"></div></div><div class="sisi"><p class="lead">${s.t}</p>
      <div class="aksi" role="group" aria-label="Ubah panjang"><b style="min-width:4.2em">Panjang</b><button type="button" class="btn o s" data-u="p,-1" aria-label="Kurangi panjang">−</button><b class="np" style="min-width:2em;text-align:center"></b><button type="button" class="btn o s" data-u="p,1" aria-label="Tambah panjang">+</button></div>
      <div class="aksi" role="group" aria-label="Ubah lebar"><b style="min-width:4.2em">Lebar</b><button type="button" class="btn o s" data-u="l,-1" aria-label="Kurangi lebar">−</button><b class="nl" style="min-width:2em;text-align:center"></b><button type="button" class="btn o s" data-u="l,1" aria-label="Tambah lebar">+</button></div>
      <div class="kartu tb"></div><div class="umpan" aria-live="polite"></div><p class="soft temu"></p></div></div>`;
    const wad = $('.svg', el), T = $('.tb', el), U = $('.umpan', el);
    const gambar = () => {
      const W = 560, H = 440, m = 40, sk = Math.min((W - 2 * m) / M, (H - 2 * m) / M), X = x => m + x * sk, Y = y => H - m - y * sk;
      let g = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Persegi panjang ${P0} kali ${L0} dan persegi panjang ${p} kali ${l} yang ditumpuk" style="width:100%;height:100%"><rect width="${W}" height="${H}" fill="var(--card)"/>`;
      for (let i = 0; i <= M; i++) g += `<path d="M${X(i)} ${Y(0)}V${Y(M)}M${X(0)} ${Y(i)}H${X(M)}" stroke="var(--line)"/>`;
      const kotak = (a, b, w, isi) => `<rect x="${X(0)}" y="${Y(b)}" width="${a * sk}" height="${b * sk}" fill="${w}" fill-opacity="${isi}" stroke="${w}" stroke-width="4"/><path d="M${X(0)} ${Y(0)}L${X(a)} ${Y(b)}" stroke="${w}" stroke-width="3" stroke-dasharray="9 7"/>`;
      g += kotak(p, l, 'var(--bad, #c2410c)', .1) + kotak(P0, L0, 'var(--acc)', .25);
      g += `<text x="${X(P0) - 6}" y="${Y(L0) - 8}" text-anchor="end" style="font:800 16px var(--fd)" fill="var(--acc)" paint-order="stroke" stroke="var(--card)" stroke-width="5">ABCD ${P0} × ${L0}</text>`;
      g += `<text x="${X(p) - 6}" y="${Y(l) + 22}" text-anchor="end" style="font:800 16px var(--fd)" fill="var(--bad, #c2410c)" paint-order="stroke" stroke="var(--card)" stroke-width="5">PQRS ${p} × ${l}</text>`;
      wad.innerHTML = g + '</svg>';
      $('.np', el).textContent = p; $('.nl', el).textContent = l;
      const sb = p * L0 === l * P0, sama = p === P0 && l === L0;
      T.innerHTML = `<table class="tb-m"><tbody><tr><th scope="col"></th><th scope="col">PQRS : ABCD</th></tr><tr><td>panjang</td><td>${p} : ${P0} = ${teksRasio(p, P0)}</td></tr><tr><td>lebar</td><td>${l} : ${L0} = ${teksRasio(l, L0)}</td></tr></tbody></table>`;
      if (sama) umpan(U, 'info', 'Kongruen.', 'Ukurannya sama persis (faktor skala 1). Cari ukuran lain yang sebangun.');
      else if (sb) { const baru = !temu.has(p + 'x' + l); temu.add(p + 'x' + l); if (baru && temu.size <= target) poin(s.id, s.judul, true);
        umpan(U, true, 'Sebangun!', `Kedua perbandingan sama, faktor skala ${teksRasio(p, P0)}. Diagonalnya berimpit.`); }
      else umpan(U, false, 'Tidak sebangun.', 'Perbandingan panjang dan lebar berbeda, sehingga diagonalnya tidak berimpit.');
      $('.temu', el).textContent = temu.size ? `Ukuran sebangun yang sudah ditemukan: ${[...temu].map(t => t.replace('x', ' × ')).join(', ')}` + (temu.size >= target ? '. Target tercapai!' : ` (${temu.size} dari ${target})`) : `Target: temukan ${target} ukuran yang sebangun dengan ABCD.`;
    };
    $$('[data-u]', el).forEach(b => b.onclick = () => { const [k, d] = b.dataset.u.split(','); if (k === 'p') p = Math.min(M, Math.max(1, p + +d)); else l = Math.min(M, Math.max(1, l + +d)); gambar(); });
    gambar();
  },
  sejajar(s, el) {
    const { AB, BC, AC } = s.sisi, x = (AB * AB + BC * BC - AC * AC) / (2 * BC), A = [x, Math.sqrt(AB * AB - x * x)], B = [0, 0], C = [BC, 0];
    let k = s.awal || 5, sembunyi = false; const n = 10;
    el.innerHTML = kpl(s) + `<div class="gk rl w1 gf st"><div class="kartu layar"><div class="svg"></div></div><div class="sisi"><p class="lead">${s.t}</p>
      <div class="aksi" role="group" aria-label="Geser titik D"><button type="button" class="btn o s" data-g="-1" aria-label="Geser D ke atas">▲ D</button><button type="button" class="btn o s" data-g="1" aria-label="Geser D ke bawah">▼ D</button><button type="button" class="btn o" data-h>Sembunyikan DE</button></div>
      <div class="kartu tb"></div><p class="rm"></p></div></div>`;
    const wad = $('.svg', el), T = $('.tb', el);
    const gambar = () => {
      const t = k / n, D = [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t], E = [A[0] + (C[0] - A[0]) * t, A[1] + (C[1] - A[1]) * t];
      const AD = AB * t, AE = AC * t, DE = BC * t, DB = AB - AD;
      wad.innerHTML = bangunSVG({ label: `Segitiga ABC dengan DE sejajar BC`, bentuk: [
        { titik: [A, B, C], nama: ['A', 'B', 'C'], sisi: [[1, `BC = ${fmtD(BC)}`]] },
        { titik: [A, D, E], nama: ['', 'D', 'E'], warna: 'bad', sisi: [[0, `AD = ${fmtD(AD)}`], [2, `AE = ${fmtD(AE)}`], ...(sembunyi ? [[1, 'DE = ?']] : [[1, `DE = ${fmtD(DE)}`]])] }] });
      const baris = (a, b, x, y, hl) => `<tr${hl ? ' style="color:var(--bad, #c2410c)"' : ''}><td>${a} : ${b}</td><td>${fmtD(x)} : ${fmtD(y)}</td><td>${fmtD(Math.round(x / y * 100) / 100)}</td></tr>`;
      T.innerHTML = `<table class="tb-m"><tbody><tr><th scope="col">perbandingan</th><th scope="col">nilai</th><th scope="col">hasil</th></tr>${baris('AD', 'AB', AD, AB)}${baris('AE', 'AC', AE, AC)}${sembunyi ? '<tr><td>DE : BC</td><td>? : ' + fmtD(BC) + '</td><td>?</td></tr>' : baris('DE', 'BC', DE, BC)}${baris('AD', 'DB', AD, DB, true)}</tbody></table>`;
      $('.rm', el).innerHTML = sembunyi ? 'Tebak dulu panjang DE dari perbandingan di atas, lalu tekan Tampilkan DE.' : `ΔADE ∼ ΔABC dengan faktor skala <b>${fmtD(t)}</b>. Perhatikan baris merah: AD : DB <b>tidak</b> sama dengan DE : BC.`;
      $('[data-h]', el).textContent = sembunyi ? 'Tampilkan DE' : 'Sembunyikan DE';
    };
    $$('[data-g]', el).forEach(b => b.onclick = () => { k = Math.min(n - 1, Math.max(2, k + +b.dataset.g)); gambar(); });
    $('[data-h]', el).onclick = () => { sembunyi = !sembunyi; gambar(); };
    gambar();
  }
});
