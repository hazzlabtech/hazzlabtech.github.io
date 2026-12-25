/* @file: mesin/pythagoras.js. Jenis slide untuk Teorema Pythagoras.
   Dimuat sesudah gambar.js dan sebelum isi.js, hanya oleh materi yang memakainya.
   Slide 'persegisisi': s.soal[] = {n, x, y, tanya, a}. Segitiga siku-siku bersisi siku-siku x dan y, dengan persegi pada ketiga sisinya. Murid mengubah x dan y lalu membandingkan luas persegi.
   Slide 'ujisegitiga': s.soal[] = {n, set: [[a, b, c], …], tanya, a}. Tiga batang dirangkai menjadi segitiga sungguhan; sudut di depan sisi terpanjang menentukan siku-siku, lancip, atau tumpul.
   Slide 'istimewa': s.soal[] = {n, mode: '45'|'3060', nilai: [sisi persegi atau sisi segitiga sama sisi], tanya, a}. Persegi atau segitiga sama sisi dibelah menjadi segitiga istimewa.
   Slide 'tangga': s.soal[] = {n, L, jarak: [jarak kaki tangga], tanya, a}. Tangga sepanjang L bersandar di dinding; tinggi ujung atas dihitung dengan Pythagoras. */
'use strict';
const WP2 = { acc: 'var(--acc)', ink: 'var(--ink)', biru: '#3c8dbc', jingga: '#e07b39', hijau: '#4c9a2a', merah: '#c2410c', emas: '#c99a1a' };
const fmtY = v => String(Math.round(v * 100) / 100).replace('.', ',');
/* √N dalam bentuk paling sederhana, misalnya 7√2; bilangan bulat bila kuadrat sempurna. */
function akarY(N) { for (let k = Math.floor(Math.sqrt(N)); k >= 1; k--) if (N % (k * k) === 0) { const m = N / (k * k); return m === 1 ? String(k) : k === 1 ? `√${m}` : `${k}√${m}`; } return `√${N}`; }
const nilaiAkarY = N => Number.isInteger(Math.sqrt(N)) ? `= ${Math.sqrt(N)}` : `${akarY(N) === `√${N}` ? '' : `= ${akarY(N)} `}≈ ${fmtY(Math.sqrt(N))}`;
const pilihanY = s => `<div class="chips" role="group" aria-label="Pilih percobaan">${s.soal.map((q, i) => `<button type="button" class="chip" data-q="${i}" aria-pressed="${!i}">${q.n}</button>`).join('')}</div>`;
const kerangkaY = (s, panel) => kpl(s) + pilihanY(s) + `<div class="gk rl w1 gf"><div class="kartu layar"><div class="vw" style="flex:1;display:flex;align-items:center;justify-content:center;padding:.4em;overflow:hidden"></div></div><div class="sisi" style="gap:.4em"><p class="lead rt"></p>${panel}<div class="umpan" hidden aria-live="polite"></div></div></div>`;
const teksY = (x, y, t, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || 'middle'}" font-size="${o.f || 20}" font-weight="800" fill="${o.c || WP2.ink}">${t}</text>`;
/* Tanda sudut siku-siku di titik P, dengan arah u dan v (vektor satuan) sepanjang kedua kaki. */
const sikuY = (P, u, v, r = 16) => `<path d="M${P[0] + u[0] * r} ${P[1] + u[1] * r}L${P[0] + (u[0] + v[0]) * r} ${P[1] + (u[1] + v[1]) * r}L${P[0] + v[0] * r} ${P[1] + v[1] * r}" fill="none" stroke="${WP2.ink}" stroke-width="2.5"/>`;
/* Segitiga siku-siku untuk slide langkah. o = {x, y, lx, ly, lc, judul, kotak}. Sudut siku di kiri bawah. */
function segitigaSikuSVG(o) {
  const W = 560, H = 420, u = Math.min(380 / o.x, 260 / o.y), ox = (W - o.x * u) / 2, oy = 90 + (260 + o.y * u) / 2;
  const B = [ox, oy], C = [ox + o.x * u, oy], A = [ox, oy - o.y * u];
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${o.judul}">${teksY(W / 2, 34, o.judul, { f: 22 })}
    <path d="M${A[0]} ${A[1]}L${B[0]} ${B[1]}L${C[0]} ${C[1]}Z" fill="${WP2.biru}" fill-opacity=".18" stroke="${WP2.ink}" stroke-width="3"/>${sikuY(B, [1, 0], [0, -1])}
    ${teksY((B[0] + C[0]) / 2, oy + 32, o.lx, { c: WP2.biru })}${teksY(ox - 14, (A[1] + B[1]) / 2 + 7, o.ly, { a: 'end', c: WP2.jingga })}${teksY((A[0] + C[0]) / 2 + 18, (A[1] + C[1]) / 2 - 10, o.lc, { a: 'start', c: WP2.merah })}
    ${o.kotak ? teksY(W / 2, H - 8, o.kotak, { f: 22, c: WP2.acc }) : ''}</svg>`;
}
/* Segitiga istimewa untuk slide langkah. mode '45' atau '3060'; label = [alas, tegak, miring]. */
function istimewaSVG(mode, label, judul) {
  const W = 560, H = 420, s = mode === '45' ? 240 : 190, tg = mode === '45' ? 240 : 190 * Math.sqrt(3), ox = (W - s) / 2 - (mode === '45' ? 0 : 20), oy = 60 + (300 + tg) / 2;
  const B = [ox, oy], C = [ox + s, oy], A = [ox, oy - tg];
  const sud = mode === '45' ? ['45°', '45°'] : ['30°', '60°'];
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${judul}">${teksY(W / 2, 30, judul, { f: 22 })}
    <path d="M${A[0]} ${A[1]}L${B[0]} ${B[1]}L${C[0]} ${C[1]}Z" fill="${WP2.hijau}" fill-opacity=".16" stroke="${WP2.ink}" stroke-width="3"/>${sikuY(B, [1, 0], [0, -1])}
    ${teksY(A[0] + 8, A[1] + (mode === '45' ? 44 : 66), sud[0], { a: 'start', f: 17 })}${teksY(C[0] - 52, C[1] - 10, sud[1], { a: 'start', f: 17 })}
    ${teksY((B[0] + C[0]) / 2, oy + 32, label[0], { c: WP2.biru })}${teksY(ox - 14, (A[1] + B[1]) / 2 + 7, label[1], { a: 'end', c: WP2.jingga })}${teksY((A[0] + C[0]) / 2 + 16, (A[1] + C[1]) / 2 - 8, label[2], { a: 'start', c: WP2.merah })}</svg>`;
}
function rumusY(baris, judul) {
  return `<svg viewBox="0 0 560 420" role="img" aria-label="${judul}">${teksY(280, 40, judul, { f: 22 })}${baris.map((t, i) => teksY(280, 110 + i * 70, t, { f: i === baris.length - 1 ? 34 : 28, c: i === baris.length - 1 ? WP2.acc : WP2.ink })).join('')}</svg>`;
}
const selesaiY = (s, U, q, catat, teks) => { umpan(U, 'info', 'Temuan.', teks || q.a); if (!(q.n in catat)) { catat[q.n] = true; poin(s.id, s.judul, true); } };
const TIPE_PYTH = {
  persegisisi(s, el) {
    el.innerHTML = kerangkaY(s, `<div class="aksi" data-st></div><div class="aksi"><button type="button" class="btn" data-m></button><button type="button" class="btn o" data-u aria-label="Ulang">↺</button></div><div class="kartu hs" style="padding:.35em .7em;line-height:1.45"></div>`);
    const V = $('.vw', el), HS = $('.hs', el), U = $('.umpan', el), ST = $('[data-st]', el); let q, x, y, tahap, dicoba; const catat = {};
    const gambar = () => {
      const W = 600, H = 440, u = Math.min(560 / (x + 2 * y), 360 / (2 * x + y + 1.4)), ox = (W - (x + 2 * y) * u) / 2 + y * u, oy = (H - (2 * x + y + 1.4) * u) / 2 + (x + y + .9) * u;
      const P = (X, Y) => `${ox + X * u} ${oy - Y * u}`, poli = (pts, f, o) => `<path d="M${pts.map(p => P(...p)).join('L')}Z" fill="${f}" fill-opacity="${o}" stroke="${WP2.ink}" stroke-width="2"/>`;
      const grid = (x0, y0, nx, ny) => { let g = ''; for (let i = 1; i < nx; i++) g += `<path d="M${P(x0 + i, y0)}L${P(x0 + i, y0 + ny)}" stroke="#fff" stroke-width="1.5"/>`; for (let j = 1; j < ny; j++) g += `<path d="M${P(x0, y0 + j)}L${P(x0 + nx, y0 + j)}" stroke="#fff" stroke-width="1.5"/>`; return g; };
      const c2 = x * x + y * y, tengah = (pts) => [pts.reduce((t, p) => t + p[0], 0) / 4, pts.reduce((t, p) => t + p[1], 0) / 4];
      const sqC = [[0, y], [x, 0], [x + y, x], [y, x + y]], [hx, hy] = tengah(sqC), f = Math.max(15, Math.min(24, u * .9));
      const tx = (X, Y, t, c) => `<text x="${ox + X * u}" y="${oy - Y * u + f / 3}" text-anchor="middle" font-size="${f}" font-weight="800" fill="${c}">${t}</text>`;
      V.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Segitiga siku-siku dengan persegi pada ketiga sisinya">
        ${poli([[0, 0], [x, 0], [x, -x], [0, -x]], WP2.biru, .75)}${grid(0, -x, x, x)}${poli([[0, 0], [-y, 0], [-y, y], [0, y]], WP2.jingga, .75)}${grid(-y, 0, y, y)}${poli(sqC, WP2.merah, tahap ? .55 : .15)}
        ${poli([[0, 0], [x, 0], [0, y]], '#fff', 1)}<path d="M${P(.5, 0)}L${P(.5, .5)}L${P(0, .5)}" fill="none" stroke="${WP2.ink}" stroke-width="2"/>
        ${tahap ? tx(x / 2, -x / 2, x * x, '#fff') + tx(-y / 2, y / 2, y * y, '#fff') + tx(hx, hy, c2, WP2.ink) : tx(x / 2, -x / 2, '?', '#fff') + tx(-y / 2, y / 2, '?', '#fff') + tx(hx, hy, '?', WP2.ink)}
        ${tx(x / 2, -x - .7, `sisi ${x}`, WP2.biru)}${tx(-y / 2, y + .55, `sisi ${y}`, WP2.jingga)}</svg>`;
      HS.innerHTML = tahap ? `<p style="margin:0">${x}² + ${y}² = ${x * x} + ${y * y} = <b>${c2}</b></p><p style="margin:0;font-size:1.2em;font-weight:800;color:var(--acc)">sisi miring = √${c2} ${nilaiAkarY(c2)}</p>` : `Sisi siku-siku ${x} dan ${y}. Berapa luas tiap persegi?`;
      $('[data-m]', el).textContent = tahap ? 'Sembunyikan luas' : 'Tampilkan luas persegi';
      if (dicoba.size >= 2) selesaiY(s, U, q, catat); else U.hidden = true;
    };
    const atur = () => { ST.innerHTML = `<span class="soft">sisi siku-siku</span><button type="button" class="btn o s" data-a="x-">−</button><b>${x}</b><button type="button" class="btn o s" data-a="x+">+</button><span class="soft">dan</span><button type="button" class="btn o s" data-a="y-">−</button><b>${y}</b><button type="button" class="btn o s" data-a="y+">+</button>`;
      $$('[data-a]', el).forEach(b => b.onclick = () => { const d = b.dataset.a[1] === '+' ? 1 : -1; if (b.dataset.a[0] === 'x') x = Math.max(1, Math.min(8, x + d)); else y = Math.max(1, Math.min(8, y + d)); tahap = 0; atur(); gambar(); }); };
    const pilih = i => { q = s.soal[i]; x = q.x; y = q.y; tahap = 0; dicoba = new Set(); $('.rt', el).innerHTML = q.tanya; $$('[data-q]', el).forEach(b => b.setAttribute('aria-pressed', +b.dataset.q === i)); atur(); gambar(); };
    $('[data-m]', el).onclick = () => { tahap = tahap ? 0 : 1; if (tahap) dicoba.add(`${x},${y}`); gambar(); };
    $('[data-u]', el).onclick = () => pilih(s.soal.indexOf(q));
    $$('[data-q]', el).forEach(b => b.onclick = () => pilih(+b.dataset.q)); pilih(0);
  },
  ujisegitiga(s, el) {
    el.innerHTML = kerangkaY(s, `<div class="aksi nn" role="group" aria-label="Pilih ukuran batang" style="gap:.3em;font-size:.85em"></div><div class="aksi"><button type="button" class="btn" data-m></button><button type="button" class="btn o" data-u aria-label="Ulang">↺</button></div><div class="kartu hs" style="padding:.35em .7em;line-height:1.45"></div>`);
    const V = $('.vw', el), HS = $('.hs', el), U = $('.umpan', el); let q, k, tahap, dilihat; const catat = {};
    const gambar = () => {
      const [a, b, c] = [...q.set[k]].sort((m, n) => m - n), W = 600, H = 440, a2b2 = a * a + b * b, c2 = c * c;
      const jenis = c2 === a2b2 ? 'siku-siku' : c2 < a2b2 ? 'lancip' : 'tumpul', warna = jenis === 'siku-siku' ? WP2.hijau : jenis === 'lancip' ? WP2.biru : WP2.merah;
      let isi;
      if (!tahap) { const u = 520 / c; isi = [[a, WP2.biru], [b, WP2.jingga], [c, WP2.merah]].map(([p, w], i) => `<rect x="${40}" y="${110 + i * 90}" width="${p * u}" height="22" rx="11" fill="${w}"/>${teksY(40 + p * u + 12, 128 + i * 90, p, { a: 'start', f: 22 })}`).join('') + teksY(W / 2, 60, 'Tiga batang sebelum dirangkai', { f: 22 }); }
      else {
        const px = (b * b + c2 - a * a) / (2 * c), py = Math.sqrt(Math.max(0, b * b - px * px)), u = Math.min(520 / c, 290 / py), ox = (W - c * u) / 2, oy = 390;
        const P = [ox, oy], Q = [ox + c * u, oy], R = [ox + px * u, oy - py * u], sudut = Math.acos((a2b2 - c2) / (2 * a * b)) * 180 / Math.PI;
        const ua = [(P[0] - R[0]) / (b * u), (P[1] - R[1]) / (b * u)], ub = [(Q[0] - R[0]) / (a * u), (Q[1] - R[1]) / (a * u)];
        const busur = jenis === 'siku-siku' ? sikuY(R, ua, ub, 22) : `<path d="M${R[0] + ua[0] * 34} ${R[1] + ua[1] * 34}A34 34 0 0 ${ua[0] * ub[1] - ua[1] * ub[0] > 0 ? 1 : 0} ${R[0] + ub[0] * 34} ${R[1] + ub[1] * 34}" fill="none" stroke="${warna}" stroke-width="4"/>`;
        isi = `<path d="M${P[0]} ${P[1]}L${Q[0]} ${Q[1]}L${R[0]} ${R[1]}Z" fill="${warna}" fill-opacity=".15" stroke="${WP2.ink}" stroke-width="3"/>${busur}
          ${teksY((P[0] + Q[0]) / 2, oy + 32, c, { c: WP2.merah })}${teksY((P[0] + R[0]) / 2 - 16, (P[1] + R[1]) / 2, b, { a: 'end', c: WP2.jingga })}${teksY((Q[0] + R[0]) / 2 + 16, (Q[1] + R[1]) / 2, a, { a: 'start', c: WP2.biru })}
          ${teksY(R[0], R[1] - 16, `${fmtY(Math.round(sudut * 10) / 10)}°`, { f: 18, c: warna })}${teksY(W / 2, 34, `Segitiga ${jenis}`, { f: 26, c: warna })}`;
      }
      V.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Segitiga bersisi ${a}, ${b}, dan ${c}">${isi}</svg>`;
      HS.innerHTML = `<p style="margin:0">sisi terpanjang ${c}: ${c}² = <b>${c2}</b></p><p style="margin:0">${a}² + ${b}² = ${a * a} + ${b * b} = <b>${a2b2}</b></p>${tahap ? `<p style="margin:0;font-weight:800;color:${warna}">${c2} ${c2 === a2b2 ? '=' : c2 < a2b2 ? '<' : '>'} ${a2b2}: ${jenis}</p>` : ''}`;
      $('[data-m]', el).textContent = tahap ? 'Lepaskan lagi' : 'Rangkai menjadi segitiga';
      $$('[data-k]', el).forEach(t => t.setAttribute('aria-pressed', +t.dataset.k === k));
      if (tahap) dilihat.add(k);
      if (dilihat.size >= Math.min(3, q.set.length)) selesaiY(s, U, q, catat); else U.hidden = true;
    };
    const pilih = i => { q = s.soal[i]; k = 0; tahap = 0; dilihat = new Set(); $('.rt', el).innerHTML = q.tanya;
      $('.nn', el).innerHTML = q.set.map((t, j) => `<button type="button" class="chip" data-k="${j}" aria-pressed="false">${t.join(', ')}</button>`).join('');
      $$('[data-k]', el).forEach(t => t.onclick = () => { k = +t.dataset.k; tahap = 0; gambar(); });
      $$('[data-q]', el).forEach(t => t.setAttribute('aria-pressed', +t.dataset.q === i)); gambar(); };
    $('[data-m]', el).onclick = () => { tahap = tahap ? 0 : 1; gambar(); };
    $('[data-u]', el).onclick = () => pilih(s.soal.indexOf(q));
    $$('[data-q]', el).forEach(t => t.onclick = () => pilih(+t.dataset.q)); pilih(0);
  },
  istimewa(s, el) {
    el.innerHTML = kerangkaY(s, `<div class="aksi nn" role="group" aria-label="Pilih panjang sisi" style="gap:.3em"></div><div class="aksi"><button type="button" class="btn" data-m></button><button type="button" class="btn o" data-u aria-label="Ulang">↺</button></div><div class="kartu hs" style="padding:.35em .7em;line-height:1.45"></div>`);
    const V = $('.vw', el), HS = $('.hs', el), U = $('.umpan', el); let q, n, tahap, dilihat; const catat = {};
    const gambar = () => {
      const W = 600, H = 420, d45 = q.mode === '45';
      let isi, hs;
      if (d45) {
        const z = 280, ox = (W - z) / 2, oy = 60;
        isi = `<rect x="${ox}" y="${oy}" width="${z}" height="${z}" fill="${tahap ? 'none' : WP2.biru}" fill-opacity=".2" stroke="${WP2.ink}" stroke-width="3" ${tahap ? 'stroke-dasharray="8 8"' : ''}/>
          ${tahap ? `<path d="M${ox} ${oy}L${ox} ${oy + z}L${ox + z} ${oy + z}Z" fill="${WP2.hijau}" fill-opacity=".25" stroke="${WP2.ink}" stroke-width="3"/>${sikuY([ox, oy + z], [1, 0], [0, -1], 20)}${teksY(ox + 18, oy + 64, '45°', { a: 'start', f: 18 })}${teksY(ox + z - 64, oy + z - 12, '45°', { a: 'start', f: 18 })}` : ''}
          <path d="M${ox} ${oy}L${ox + z} ${oy + z}" stroke="${WP2.merah}" stroke-width="4" ${tahap ? '' : 'stroke-dasharray="10 8"'}/>
          ${teksY(ox + z / 2, oy + z + 34, n, { c: WP2.biru })}${teksY(ox - 14, oy + z / 2 + 7, n, { a: 'end', c: WP2.jingga })}${teksY(ox + z / 2 + 20, oy + z / 2 - 14, tahap ? `${n}√2` : '?', { a: 'start', c: WP2.merah })}`;
        hs = tahap ? `<p style="margin:0">d² = ${n}² + ${n}² = ${2 * n * n}</p><p style="margin:0;font-size:1.2em;font-weight:800;color:var(--acc)">d = √${2 * n * n} = ${n}√2</p>` : `Persegi bersisi ${n}. Berapa panjang diagonalnya?`;
      } else {
        const z = 300, t = z * Math.sqrt(3) / 2, ox = (W - z) / 2, oy = 380, A = [ox, oy], B = [ox + z, oy], C = [ox + z / 2, oy - t], M = [ox + z / 2, oy], h = n / 2;
        isi = `<path d="M${A[0]} ${A[1]}L${B[0]} ${B[1]}L${C[0]} ${C[1]}Z" fill="${tahap ? 'none' : WP2.biru}" fill-opacity=".2" stroke="${WP2.ink}" stroke-width="3" ${tahap ? 'stroke-dasharray="8 8"' : ''}/>
          ${tahap ? `<path d="M${M[0]} ${M[1]}L${B[0]} ${B[1]}L${C[0]} ${C[1]}Z" fill="${WP2.hijau}" fill-opacity=".25" stroke="${WP2.ink}" stroke-width="3"/>${sikuY(M, [1, 0], [0, -1], 18)}${teksY(C[0] + 8, C[1] + 58, '30°', { a: 'start', f: 18 })}${teksY(B[0] - 62, B[1] - 12, '60°', { a: 'start', f: 18 })}` : ''}
          <path d="M${C[0]} ${C[1]}L${M[0]} ${M[1]}" stroke="${WP2.merah}" stroke-width="4" ${tahap ? '' : 'stroke-dasharray="10 8"'}/>
          ${teksY((A[0] + C[0]) / 2 - 16, (A[1] + C[1]) / 2, n, { a: 'end', c: WP2.ink })}${teksY(tahap ? (M[0] + B[0]) / 2 : M[0], oy + 34, tahap ? h : n, { c: WP2.biru })}${teksY((B[0] + C[0]) / 2 + 16, (B[1] + C[1]) / 2, n, { a: 'start', c: WP2.jingga })}${teksY(C[0] - 12, (C[1] + M[1]) / 2 + 30, tahap ? `${h}√3` : '?', { a: 'end', c: WP2.merah })}`;
        hs = tahap ? `<p style="margin:0">t² = ${n}² − ${h}² = ${n * n - h * h}</p><p style="margin:0;font-size:1.2em;font-weight:800;color:var(--acc)">t = √${n * n - h * h} = ${h}√3</p>` : `Segitiga sama sisi bersisi ${n}. Berapa tingginya?`;
      }
      V.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${d45 ? 'Persegi dibelah diagonal' : 'Segitiga sama sisi dibelah garis tinggi'}">${isi}</svg>`;
      HS.innerHTML = hs;
      $('[data-m]', el).textContent = tahap ? 'Satukan lagi' : (d45 ? 'Belah menurut diagonal' : 'Belah menurut garis tinggi');
      $$('[data-n]', el).forEach(t => t.setAttribute('aria-pressed', +t.dataset.n === n));
      if (tahap) dilihat.add(n);
      if (dilihat.size >= 2) selesaiY(s, U, q, catat); else U.hidden = true;
    };
    const pilih = i => { q = s.soal[i]; n = q.nilai[0]; tahap = 0; dilihat = new Set(); $('.rt', el).innerHTML = q.tanya;
      $('.nn', el).innerHTML = `<span class="soft">sisi</span>` + q.nilai.map(v => `<button type="button" class="chip" data-n="${v}" aria-pressed="false">${v}</button>`).join('');
      $$('[data-n]', el).forEach(t => t.onclick = () => { n = +t.dataset.n; tahap = 0; gambar(); });
      $$('[data-q]', el).forEach(t => t.setAttribute('aria-pressed', +t.dataset.q === i)); gambar(); };
    $('[data-m]', el).onclick = () => { tahap = tahap ? 0 : 1; gambar(); };
    $('[data-u]', el).onclick = () => pilih(s.soal.indexOf(q));
    $$('[data-q]', el).forEach(t => t.onclick = () => pilih(+t.dataset.q)); pilih(0);
  },
  tangga(s, el) {
    el.innerHTML = kerangkaY(s, `<div class="aksi nn" role="group" aria-label="Pilih jarak kaki tangga" style="gap:.3em"></div><div class="aksi"><button type="button" class="btn" data-m></button><button type="button" class="btn o" data-u aria-label="Ulang">↺</button></div><div class="kartu hs" style="padding:.35em .7em;line-height:1.45"></div>`);
    const V = $('.vw', el), HS = $('.hs', el), U = $('.umpan', el); let q, d, tahap, dilihat; const catat = {};
    const gambar = () => {
      const W = 600, H = 420, L = q.L, h2 = L * L - d * d, h = Math.sqrt(h2), u = 320 / L, wx = 150, gy = 360, kaki = [wx + d * u, gy], atas = [wx, gy - h * u];
      let anak = ''; const nAnak = Math.max(3, Math.round(L * 1.2)); for (let i = 1; i < nAnak; i++) { const t = i / nAnak, cx = kaki[0] + (atas[0] - kaki[0]) * t, cy = kaki[1] + (atas[1] - kaki[1]) * t; anak += `<path d="M${cx - 9} ${cy - 3}L${cx + 9} ${cy + 3}" stroke="#7a5530" stroke-width="4"/>`; }
      V.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Tangga ${L} m bersandar di dinding, kakinya ${d} m dari dinding">
        <rect x="60" y="20" width="${wx - 60}" height="${gy - 20}" fill="#e8dcc6" stroke="${WP2.ink}" stroke-width="2"/><path d="M30 ${gy}H580" stroke="${WP2.ink}" stroke-width="4"/>
        ${sikuY([wx, gy], [1, 0], [0, -1], 18)}<path d="M${kaki[0]} ${kaki[1]}L${atas[0]} ${atas[1]}" stroke="#7a5530" stroke-width="7" stroke-linecap="round"/>${anak}
        <path d="M${wx} ${gy + 26}H${kaki[0]}" stroke="${WP2.biru}" stroke-width="3"/>${teksY((wx + kaki[0]) / 2, gy + 30 + 22, `${d} m`, { c: WP2.biru })}
        ${teksY((kaki[0] + atas[0]) / 2 + 18, (kaki[1] + atas[1]) / 2 - 10, `${L} m`, { a: 'start', c: '#7a5530' })}
        <path d="M${wx - 12} ${gy}V${atas[1]}" stroke="${WP2.merah}" stroke-width="3" stroke-dasharray="${tahap ? '0' : '8 6'}"/>${teksY(wx - 20, (gy + atas[1]) / 2, tahap ? `${fmtY(h)} m` : '? m', { a: 'end', c: WP2.merah })}</svg>`;
      HS.innerHTML = tahap ? `<p style="margin:0">t² = ${L}² − ${d}² = ${L * L} − ${d * d} = ${h2}</p><p style="margin:0;font-size:1.2em;font-weight:800;color:var(--acc)">t = √${h2} ${Number.isInteger(h) ? `= ${h}` : `≈ ${fmtY(h)}`} m</p>` : `Tangga ${L} m, kakinya ${d} m dari dinding. Setinggi apa ujung atasnya?`;
      $('[data-m]', el).textContent = tahap ? 'Sembunyikan tinggi' : 'Hitung tinggi ujung tangga';
      $$('[data-d]', el).forEach(t => t.setAttribute('aria-pressed', +t.dataset.d === d));
      if (tahap) dilihat.add(d);
      if (dilihat.size >= 2) selesaiY(s, U, q, catat); else U.hidden = true;
    };
    const pilih = i => { q = s.soal[i]; d = q.jarak[0]; tahap = 0; dilihat = new Set(); $('.rt', el).innerHTML = q.tanya;
      $('.nn', el).innerHTML = `<span class="soft">jarak kaki</span>` + q.jarak.map(v => `<button type="button" class="chip" data-d="${v}" aria-pressed="false">${v} m</button>`).join('');
      $$('[data-d]', el).forEach(t => t.onclick = () => { d = +t.dataset.d; tahap = 0; gambar(); });
      $$('[data-q]', el).forEach(t => t.setAttribute('aria-pressed', +t.dataset.q === i)); gambar(); };
    $('[data-m]', el).onclick = () => { tahap = tahap ? 0 : 1; gambar(); };
    $('[data-u]', el).onclick = () => pilih(s.soal.indexOf(q));
    $$('[data-q]', el).forEach(t => t.onclick = () => pilih(+t.dataset.q)); pilih(0);
  }
};
