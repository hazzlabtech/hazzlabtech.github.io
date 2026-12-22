/* @file: mesin/transformasi.js. Jenis slide untuk transformasi geometri (refleksi dan rotasi).
   Dimuat sesudah gambar.js dan sebelum isi.js, hanya oleh materi yang memakainya.
   CERMIN: kode cermin -> nama, rumus, dan fungsi bayangan. Kode: 'x', 'y', 'O', 'y=x', 'y=-x', 'x=h', 'y=k' (h dan k diisi di soal).
   Slide 'cermin': s.soal[] = {n, t, g, h, titik: [[x, y], ...], nama: ['A', ...], R: [xmin, xmax, ymin, ymax], gerak, tebak, a}
     gerak: objek satu titik bisa digeser dengan tombol panah; setiap posisi yang sudah dicek dicatat di tabel.
     tebak: murid mengetuk titik tempat bayangan menurut tebakannya, lalu menekan Cek. Untuk bangun datar, Cek langsung menampilkan bayangan.
   Slide 'skala' juga sama, soalnya memakai faktor skala k (boleh negatif atau ½) dan pusat [a, b]; langkah: 2 membuat tombol panah menggeser 2 petak.
   Slide 'putar' sama dengan 'cermin', tetapi soalnya memakai sudut (90 dan 270 = berlawanan arah jarum jam, -90 = searah jarum jam, 180) dan pusat [a, b] (bawaan O). */
'use strict';
const ko = (x, y) => `(${tanda(x)}, ${tanda(y)})`;
function cerminDari(g, h = 0) {
  const t = { x: ['sumbu x', 'x, −y', ([x, y]) => [x, -y]], y: ['sumbu y', '−x, y', ([x, y]) => [-x, y]], O: ['titik asal O(0, 0)', '−x, −y', ([x, y]) => [-x, -y]],
    'y=x': ['garis y = x', 'y, x', ([x, y]) => [y, x]], 'y=-x': ['garis y = −x', '−y, −x', ([x, y]) => [-y, -x]],
    'x=h': [`garis x = ${tanda(h)}`, `2 × ${tanda(h)} − x, y`, ([x, y]) => [2 * h - x, y]], 'y=k': [`garis y = ${tanda(h)}`, `x, 2 × ${tanda(h)} − y`, ([x, y]) => [x, 2 * h - y]] }[g];
  return { nama: t[0], rumus: `(x, y) → (${t[1]})`, f: t[2], g, h, jenis: 'refleksi' };
}
function putaranDari(sudut, pusat = [0, 0]) {
  const [a, b] = pusat, O = !a && !b, arah = { 90: '90° berlawanan arah jarum jam', '-90': '90° searah jarum jam', 180: '180°', 270: '270° berlawanan arah jarum jam' }[sudut];
  const ki = ([x, y]) => [y, -x], r = { 90: ([x, y]) => [-y, x], '-90': ki, 180: ([x, y]) => [-x, -y], 270: ki }[sudut], rumus = { 90: '−y, x', '-90': 'y, −x', 180: '−x, −y', 270: 'y, −x' }[sudut];
  return { nama: arah, pusat: [a, b], sudut, jenis: 'rotasi', pusatNama: O ? 'O(0, 0)' : `(${tanda(a)}, ${tanda(b)})`,
    rumus: O ? `(x, y) → (${rumus})` : `geser pusat ke O, putar (x, y) → (${rumus}), lalu geser kembali`, f: ([x, y]) => { const [u, v] = r([x - a, y - b]); return [u + a, v + b]; } };
}
/* Teks faktor skala: 2, −3, ½, −½, 1/3. */
function teksK(k) { const b = { 0.5: '½', '-0.5': '−½', 0.25: '¼', '-0.25': '−¼' }[k]; if (b) return b; if (Number.isInteger(k)) return tanda(k); const n = Math.round(1 / Math.abs(k)); return (k < 0 ? '−' : '') + '1/' + n; }
function dilatasiDari(k, pusat = [0, 0]) {
  const [a, b] = pusat, O = !a && !b, tk = k === 1 ? '' : k === -1 ? '−' : teksK(k), bulat = v => Math.round(v * 1e9) / 1e9;
  return { nama: `faktor skala k = ${teksK(k)}`, k, pusat: [a, b], jenis: 'dilatasi', pusatNama: O ? 'O(0, 0)' : `(${tanda(a)}, ${tanda(b)})`,
    rumus: O ? `(x, y) → (${tk}x, ${tk}y)` : 'geser pusat ke O, kalikan kedua koordinat dengan k, lalu geser kembali', f: ([x, y]) => [bulat(a + k * (x - a)), bulat(b + k * (y - b))] };
}
const transDari = q => q.k != null ? dilatasiDari(q.k, q.pusat) : q.sudut != null ? putaranDari(q.sudut, q.pusat) : cerminDari(q.g, q.h);
/* Bidang dengan cermin, objek, dan (bila buka) bayangan. Dipakai slide cermin dan gambar contoh. */
function bidangCermin(R, o) {
  const [x0, x1, y0, y1] = R, W = 560, H = 480, L = 34, T = 14, pw = W - L - 16, ph = H - T - 32, sx = pw / (x1 - x0), sy = ph / (y1 - y0), X = x => L + (x - x0) * sx, Y = y => T + (y1 - y) * sy;
  const c = o.cermin, warna = 'var(--gold)', jejak = [];
  const putar = c.jenis === 'rotasi', dil = c.jenis === 'dilatasi', berpusat = putar || dil;
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Bidang Cartesius dengan ${berpusat ? (putar ? 'rotasi ' : 'dilatasi ') + c.nama + ' pusat ' + c.pusatNama : 'cermin ' + c.nama}" style="width:100%;height:100%"><rect x="${L}" y="${T}" width="${pw}" height="${ph}" fill="var(--card)" class="tb-bg"/>`;
  for (let x = x0; x <= x1; x++) s += `<path d="M${X(x)} ${T}V${T + ph}" stroke="var(--line)"/>` + (x ? `<text x="${X(x)}" y="${(y0 <= 0 && y1 >= 0 ? Y(0) : T + ph) + 17}" text-anchor="middle" style="font:700 14px var(--f)" fill="var(--soft)">${tanda(x)}</text>` : '');
  for (let y = y0; y <= y1; y++) s += `<path d="M${L} ${Y(y)}H${L + pw}" stroke="var(--line)"/>` + (y ? `<text x="${(x0 <= 0 && x1 >= 0 ? X(0) : L) - 6}" y="${Y(y) + 5}" text-anchor="end" style="font:700 14px var(--f)" fill="var(--soft)">${tanda(y)}</text>` : '');
  if (y0 <= 0 && y1 >= 0) s += `<path d="M${L} ${Y(0)}H${L + pw}" stroke="var(--ink)" stroke-width="2.5"/><text x="${L + pw - 4}" y="${Y(0) - 8}" text-anchor="end" style="font:800 15px var(--fd)" fill="var(--ink)">x</text>`;
  if (x0 <= 0 && x1 >= 0) s += `<path d="M${X(0)} ${T + ph}V${T}" stroke="var(--ink)" stroke-width="2.5"/><text x="${X(0) + 8}" y="${T + 16}" style="font:800 15px var(--fd)" fill="var(--ink)">y</text>`;
  /* cermin */
  const tebal = `stroke="${warna}" stroke-width="7" stroke-dasharray="16 9" stroke-linecap="round" opacity=".9"`;
  if (berpusat) s += `<circle cx="${X(c.pusat[0])}" cy="${Y(c.pusat[1])}" r="11" fill="var(--gold)" stroke="var(--card)" stroke-width="3"/>`;
  else if (c.g === 'x' || c.g === 'y=k') { const k = c.g === 'x' ? 0 : c.h; s += `<path d="M${L} ${Y(k)}H${L + pw}" ${tebal}/>`; }
  else if (c.g === 'y' || c.g === 'x=h') { const h = c.g === 'y' ? 0 : c.h; s += `<path d="M${X(h)} ${T}V${T + ph}" ${tebal}/>`; }
  else if (c.g === 'y=x' || c.g === 'y=-x') { const m = c.g === 'y=x' ? 1 : -1, a = Math.max(x0, m > 0 ? y0 : -y1), b = Math.min(x1, m > 0 ? y1 : -y0); s += `<path d="M${X(a)} ${Y(m * a)}L${X(b)} ${Y(m * b)}" ${tebal}/>`; }
  else s += `<circle cx="${X(0)}" cy="${Y(0)}" r="13" fill="none" stroke="${warna}" stroke-width="6"/>`;
  const sudut = (P, Q, nm, isi, gar, ofs) => {
    let g = P.length > 1 ? `<polygon points="${P.map(([x, y]) => X(x) + ',' + Y(y)).join(' ')}" fill="${isi}" fill-opacity=".28" stroke="${gar}" stroke-width="4" stroke-linejoin="round"/>` : '';
    P.forEach(([x, y], i) => { g += `<circle cx="${X(x)}" cy="${Y(y)}" r="9" fill="${gar}" stroke="var(--card)" stroke-width="2"/><text x="${X(x) + ofs[0]}" y="${Y(y) + ofs[1]}" style="font:800 17px var(--fd)" fill="${gar}" paint-order="stroke" stroke="var(--card)" stroke-width="5">${nm[i] || ''}</text>`; });
    return g;
  };
  if (o.buka && putar) {
    const [a, b] = c.pusat, p = o.titik.reduce((m, v) => Math.hypot(v[0] - a, v[1] - b) > Math.hypot(m[0] - a, m[1] - b) ? v : m), cx = X(a), cy = Y(b), dx = X(p[0]) - cx, dy = Y(p[1]) - cy, rr = Math.hypot(dx, dy);
    if (rr > 1) {
      const t0 = Math.atan2(-dy, dx), ang = c.sudut * Math.PI / 180, rho = Math.min(rr * .55, 70), pt = t => [cx + rho * Math.cos(t), cy - rho * Math.sin(t)];
      const [x0a, y0a] = pt(t0), [xm, ym] = pt(t0 + ang / 2), [x1a, y1a] = pt(t0 + ang), sw = ang > 0 ? 0 : 1;
      o.titik.forEach(v => { const w = c.f(v); s += `<path d="M${cx} ${cy}L${X(v[0])} ${Y(v[1])}M${cx} ${cy}L${X(w[0])} ${Y(w[1])}" stroke="var(--soft)" stroke-width="2.5" stroke-dasharray="6 6"/>`; });
      s += `<path d="M${x0a} ${y0a}A${rho} ${rho} 0 0 ${sw} ${xm} ${ym}A${rho} ${rho} 0 0 ${sw} ${x1a} ${y1a}" fill="none" stroke="var(--gold)" stroke-width="5" marker-end="url(#panah-putar)"/>`;
      const [lx, ly] = [cx + (rho + 26) * Math.cos(t0 + ang / 2), cy - (rho + 26) * Math.sin(t0 + ang / 2)];
      s += `<defs><marker id="panah-putar" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--gold)"/></marker></defs><text x="${lx}" y="${ly + 6}" text-anchor="middle" style="font:900 17px var(--fd)" fill="var(--gold)" paint-order="stroke" stroke="var(--card)" stroke-width="5">${Math.abs(c.sudut)}°</text>`;
      jejak.push(...o.titik.map(c.f));
    }
  }
  if (o.buka && dil) {
    const [a, b] = c.pusat;
    o.titik.forEach(v => { const w = c.f(v); s += `<path d="M${X(v[0])} ${Y(v[1])}L${X(a)} ${Y(b)}L${X(w[0])} ${Y(w[1])}" stroke="var(--soft)" stroke-width="2.5" stroke-dasharray="6 6"/>`; jejak.push(w); });
  }
  if (o.buka && !berpusat) o.titik.forEach((p, i) => {
    const q = c.f(p), mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2;
    if (p[0] === q[0] && p[1] === q[1]) return;
    s += `<path d="M${X(p[0])} ${Y(p[1])}L${X(q[0])} ${Y(q[1])}" stroke="var(--soft)" stroke-width="2.5" stroke-dasharray="6 6"/><rect x="${X(mx) - 6}" y="${Y(my) - 6}" width="12" height="12" fill="var(--ink)" transform="rotate(45 ${X(mx)} ${Y(my)})"/>`;
    if (o.jarak && o.titik.length === 1 && ['x', 'y', 'x=h', 'y=k'].includes(c.g)) {
      const d = c.g === 'x' || c.g === 'y=k' ? Math.abs(p[1] - my) : Math.abs(p[0] - mx), tg = c.g === 'x' || c.g === 'y=k';
      [[p, [mx, my]], [[mx, my], q]].forEach(([a, b]) => { const tx = (a[0] + b[0]) / 2, ty = (a[1] + b[1]) / 2; s += `<text x="${X(tx) + (tg ? 12 : 0)}" y="${Y(ty) + (tg ? 6 : -10)}" text-anchor="${tg ? 'start' : 'middle'}" style="font:800 15px var(--fd)" fill="var(--soft)" paint-order="stroke" stroke="var(--card)" stroke-width="5">${tanda(d)}</text>`; });
    }
    jejak.push(q);
  });
  s += sudut(o.titik, null, o.nama, 'var(--acc)', 'var(--acc)', [11, -11]);
  if (o.buka) s += sudut(jejak.length === o.titik.length ? jejak : o.titik.map(c.f), null, o.nama.map(n => n + '′'), 'var(--bad, #c2410c)', 'var(--bad, #c2410c)', [11, 22]);
  if (o.tebakan) { const [x, y] = o.tebakan; s += `<circle cx="${X(x)}" cy="${Y(y)}" r="13" fill="none" stroke="var(--gold)" stroke-width="5" stroke-dasharray="5 4"/><text x="${X(x)}" y="${Y(y) + 6}" text-anchor="middle" style="font:900 16px var(--fd)" fill="var(--gold)">?</text>`; }
  s += `<text x="${L + 8}" y="${T + ph - 10}" style="font:800 15px var(--fd)" fill="var(--gold)" paint-order="stroke" stroke="var(--card)" stroke-width="5">${berpusat ? `pusat ${c.pusatNama}, ${c.nama}` : 'cermin: ' + c.nama}</text>`;
  s += `<rect class="ketuk" x="${L}" y="${T}" width="${pw}" height="${ph}" fill="transparent" data-rg="${x0},${x1},${y0},${y1}" data-bd="${L},${T},${pw},${ph}"/>`;
  return s + '</svg>';
}

const TIPE_TRANS = {
  cermin(s, el) {
    el.innerHTML = kpl(s) + `<div class="chips" role="group" aria-label="Pilih soal">${s.soal.map((q, i) => `<button type="button" class="chip" data-q="${i}" aria-pressed="${!i}">${i + 1}. ${q.n}</button>`).join('')}</div>
      <div class="gk rl w1 gf st"><div class="kartu layar"><div class="svg"></div></div><div class="sisi"><p class="lead rt"></p><p class="rm" hidden></p>
      <div class="aksi gr" hidden role="group" aria-label="Geser titik"><button type="button" class="btn o s" data-g="-1,0" aria-label="Ke kiri">←</button><button type="button" class="btn o s" data-g="1,0" aria-label="Ke kanan">→</button><button type="button" class="btn o s" data-g="0,1" aria-label="Ke atas">↑</button><button type="button" class="btn o s" data-g="0,-1" aria-label="Ke bawah">↓</button></div>
      <div class="kartu tb" hidden></div><div class="umpan" hidden aria-live="polite"></div>
      <div class="aksi"><button type="button" class="btn" data-a>Cek bayangan</button><button type="button" class="btn o" data-u>↺ Ulang</button></div></div></div>`;
    const wad = $('.svg', el), U = $('.umpan', el), T = $('.tb', el), A = $('[data-a]', el), RM = $('.rm', el); let q, c, st, catat = {};
    const gambar = () => { wad.innerHTML = bidangCermin(q.R, { cermin: c, titik: st.P, nama: q.nama || ['P'], buka: st.buka, tebakan: st.tebak, jarak: true }); };
    const tabel = () => {
      T.hidden = !st.log.length;
      T.innerHTML = `<table class="tb-m"><tbody><tr><th scope="col">${(q.nama || ['P'])[0]}</th><th scope="col">${(q.nama || ['P'])[0]}′</th></tr>${st.log.map(([p, b]) => `<tr><td>${ko(...p)}</td><td>${ko(...b)}</td></tr>`).join('')}</tbody></table>`;
    };
    const catatPos = () => { if (st.P.length !== 1) return; const p = st.P[0], b = c.f(p); if (!st.log.some(([r]) => r[0] === p[0] && r[1] === p[1])) { st.log.push([[...p], b]); if (st.log.length > 6) st.log.shift(); } tabel(); };
    const awal = () => { st = { P: q.titik.map(p => [...p]), buka: false, tebak: null, log: [] }; U.hidden = true; RM.hidden = true; $('.gr', el).hidden = !q.gerak; A.hidden = false; A.textContent = q.tebak && q.titik.length === 1 ? 'Cek tebakan' : 'Tampilkan bayangan'; tabel(); gambar(); };
    const pilih = i => { q = s.soal[i]; c = transDari(q); $('.rt', el).innerHTML = q.t; $$('[data-q]', el).forEach(b => b.setAttribute('aria-pressed', +b.dataset.q === i)); awal(); };
    const buka = () => {
      if (q.tebak && st.P.length === 1 && !st.buka) {
        if (!st.tebak) { umpan(U, false, 'Tebak dulu.', 'Ketuk titik di bidang tempat bayangannya menurutmu.'); return; }
        const b = c.f(st.P[0]), ok = st.tebak[0] === b[0] && st.tebak[1] === b[1];
        if (ok && !catat[q.n]) { catat[q.n] = true; poin(s.id, s.judul, true); }
        umpan(U, ok, ok ? 'Tepat!' : 'Belum tepat.', ok ? `Bayangannya ${(q.nama || ['P'])[0]}′${ko(...b)}. ${q.a || ''}` : `Bayangannya ${(q.nama || ['P'])[0]}′${ko(...b)}, bukan ${ko(...st.tebak)}. ${c.jenis === 'rotasi' ? 'Jarak titik ke pusat tidak berubah; ikuti busur putarannya.' : c.jenis === 'dilatasi' ? 'Bayangan terletak pada garis yang melalui pusat dan titik itu; jaraknya ke pusat dikali faktor skala.' : 'Lihat garis putus-putus: titik tengahnya selalu tepat di cermin.'}`);
      } else umpan(U, 'info', 'Bayangannya.', q.a || '');
      st.buka = true; st.tebak = null; A.hidden = true; RM.hidden = !q.rumus; RM.innerHTML = q.rumus ? `Aturan: <b>${c.rumus}</b>` : ''; catatPos(); gambar();
    };
    A.onclick = buka; $('[data-u]', el).onclick = awal;
    $$('[data-g]', el).forEach(b => b.onclick = () => {
      const [dx, dy] = b.dataset.g.split(',').map(v => v * (q.langkah || 1)), p = st.P[0], [x0, x1, y0, y1] = q.R, n = [p[0] + dx, p[1] + dy], m = c.f(n);
      if (!Number.isInteger(m[0]) || !Number.isInteger(m[1]) || n[0] < x0 || n[0] > x1 || n[1] < y0 || n[1] > y1 || m[0] < x0 || m[0] > x1 || m[1] < y0 || m[1] > y1) return;
      st.P = [n]; st.tebak = null;
      if (st.buka && q.tebak) { st.buka = false; A.hidden = false; U.hidden = true; } else if (st.buka) catatPos();
      gambar();
    });
    wad.addEventListener('click', e => {
      if (!q.tebak || st.buka || st.P.length !== 1) return;
      const svg = wad.querySelector('svg'), r = wad.querySelector('.ketuk'); if (!svg || !r) return;
      const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; const v = pt.matrixTransform(svg.getScreenCTM().inverse());
      const [x0, x1, y0, y1] = r.dataset.rg.split(',').map(Number), [L, Tt, pw, ph] = r.dataset.bd.split(',').map(Number);
      const x = Math.round(x0 + (v.x - L) / pw * (x1 - x0)), y = Math.round(y1 - (v.y - Tt) / ph * (y1 - y0));
      if (x < x0 || x > x1 || y < y0 || y > y1) return;
      st.tebak = [x, y]; U.hidden = true; gambar();
    });
    $$('[data-q]', el).forEach(b => b.onclick = () => pilih(+b.dataset.q)); pilih(0);
  }
};
TIPE_TRANS.putar = TIPE_TRANS.cermin;
TIPE_TRANS.skala = TIPE_TRANS.cermin;
