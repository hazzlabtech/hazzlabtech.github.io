/* @file: mesin/kongruen.js. Jenis slide dan gambar untuk kekongruenan.
   Dimuat sesudah gambar.js dan sebelum isi.js, hanya oleh materi yang memakainya.
   bangunSVG(o): menggambar satu atau beberapa bangun datar (koordinat dalam cm) dan menskalakannya agar pas.
     o.bentuk[] = {titik: [[x, y], ...], nama: ['A', ...], warna: 'acc' | 'bad', sisi: [[i, 'label'], ...] (sisi dari titik i ke i+1),
                   sudut: [[i, 'label'], ...], centang: [[i, banyak], ...] (tanda sisi sama panjang), siku: [i, ...]}
     o.garis[] = [[x1, y1], [x2, y2]] garis putus-putus (misalnya diagonal).
   Slide 'syarat': s.soal[] = {n, kode, data, t, pasti, a}
     kode: 'sss' {AB, BC, AC} | 'sas' {AB, A, AC} | 'asa' {A, AB, B} | 'aas' {A, B, BC} | 'ssa' {A, AB, BC} | 'aaa' {A, B}
     Murid menebak "Pasti kongruen" atau "Belum tentu", lalu muncul segitiga lain yang memenuhi ukuran yang sama. */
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
