/* @file: mesin/lingkaran.js. Jenis slide dan gambar untuk lingkaran: keliling, luas, panjang busur, luas juring.
   Dimuat sesudah gambar.js dan sebelum isi.js, hanya oleh materi yang memakainya.
   Slide 'gelinding': s.benda[] = {n, d (cm)}. Benda digelindingkan satu putaran di atas penggaris; keliling dan K : d dicatat ke tabel.
     s.minCatat (bawaan 3) baris sebelum tombol temuan aktif; s.temuan = teks temuan.
   Slide 'susunjuring': s.soal[] = {n, petak: r} (taksiran luas dengan petak satuan) atau {n, juring: banyak juring, r}. Tombol Susun mengubah lingkaran menjadi bangun mirip jajar genjang.
   Slide 'sudutpusat': s.soal[] = {n, r, pi: '22/7' atau '3,14', tanya, a}. Murid mengatur sudut pusat; panjang busur dan luas juring dihitung; tombol Catat mengisi tabel. */
'use strict';
const WL = { acc: 'var(--acc)', gold: 'var(--gold)', bad: 'var(--bad, #c2410c)', ink: 'var(--ink)', soft: 'var(--soft)', biru: '#3c8dbc', jingga: '#e07b39' };
const fmtL = v => String(Math.round(v * 100) / 100).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const fpb = (a, b) => b ? fpb(b, a % b) : a;
const pecahanSudut = t => { const g = fpb(t, 360); return t % 360 === 0 ? '1' : `${t / g}/${360 / g}`; };
const nilaiPi = p => p === '3,14' ? 3.14 : 22 / 7;
/* Titik pada lingkaran (cx, cy, r) dengan sudut a derajat diukur dari arah kanan, berlawanan jarum jam. */
const titikL = (cx, cy, r, a) => [cx + r * Math.cos(a * Math.PI / 180), cy - r * Math.sin(a * Math.PI / 180)];
/* Jalur juring dari sudut a1 ke a2 (derajat). */
function jalurJuring(cx, cy, r, a1, a2) {
  if (a2 - a1 >= 360) return `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
  const [x1, y1] = titikL(cx, cy, r, a1), [x2, y2] = titikL(cx, cy, r, a2);
  return `M${cx} ${cy}L${x1} ${y1}A${r} ${r} 0 ${a2 - a1 > 180 ? 1 : 0} 0 ${x2} ${y2}Z`;
}
function jalurBusur(cx, cy, r, a1, a2) {
  if (a2 - a1 >= 360) return `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
  const [x1, y1] = titikL(cx, cy, r, a1), [x2, y2] = titikL(cx, cy, r, a2);
  return `M${x1} ${y1}A${r} ${r} 0 ${a2 - a1 > 180 ? 1 : 0} 0 ${x2} ${y2}`;
}
/* Gambar lingkaran untuk slide langkah dan contoh. o: {r (label), d, teta, busur, juring, judul, label: [teks jari-jari]} */
function lingkaranSVG(o = {}) {
  const W = 560, H = 420, cx = 280, cy = 215, R = 160, t = o.teta || 0;
  let isi = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="#fff" stroke="${WL.acc}" stroke-width="4"/>`;
  if (t && o.juring !== false) isi += `<path d="${jalurJuring(cx, cy, R, 0, t)}" fill="${WL.gold}" fill-opacity=".35" stroke="${WL.gold}" stroke-width="3"/>`;
  if (t && o.busur !== false) isi += `<path d="${jalurBusur(cx, cy, R, 0, t)}" fill="none" stroke="${WL.bad}" stroke-width="9" stroke-linecap="round"/>`;
  if (t) { const [x, y] = titikL(cx, cy, t < 60 ? 78 : 58, t / 2); isi += `<path d="${jalurBusur(cx, cy, 30, 0, t)}" fill="none" stroke="${WL.ink}" stroke-width="2.5"/><text x="${x}" y="${y + 8}" text-anchor="middle" font-size="24" font-weight="800" fill="${WL.ink}">${t}°</text>`; }
  if (o.d) isi += `<path d="M${cx - R} ${cy}H${cx + R}" stroke="${WL.biru}" stroke-width="4"/><text x="${cx}" y="${cy + 36}" text-anchor="middle" font-size="24" font-weight="800" fill="${WL.biru}">d = ${o.d}</text>`;
  else if (o.r) { const [x, y] = titikL(cx, cy, R, 0); isi += `<path d="M${cx} ${cy}L${x} ${y}" stroke="${WL.biru}" stroke-width="4"/><text x="${cx + R / 2}" y="${cy + 32}" text-anchor="middle" font-size="24" font-weight="800" fill="${WL.biru}">r = ${o.r}</text>`; }
  isi += `<circle cx="${cx}" cy="${cy}" r="5" fill="${WL.ink}"/>`;
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${o.judul || 'Lingkaran'}">${o.judul ? `<text x="${W / 2}" y="30" text-anchor="middle" font-size="22" font-weight="800" fill="${WL.ink}">${o.judul}</text>` : ''}${isi}</svg>`;
}
/* Lingkaran berjari-jari r satuan di atas petak satuan; bertanda penuh dan sebagian. */
function petakSVG(r, tahap) {
  const n = r + 1, u = Math.min(380 / (2 * n), 30), W = 560, H = 420, cx = W / 2, cy = H / 2 + 6, sel = []; let penuh = 0, sebagian = 0;
  for (let i = -n; i < n; i++) for (let j = -n; j < n; j++) {
    const jauh = Math.max(...[[i, j], [i + 1, j], [i, j + 1], [i + 1, j + 1]].map(([x, y]) => Math.hypot(x, y)));
    const dekat = Math.hypot(Math.max(i, Math.min(0, i + 1)), Math.max(j, Math.min(0, j + 1)));
    const jenis = jauh <= r ? 'p' : dekat < r ? 's' : '';
    if (jenis === 'p') penuh++; else if (jenis === 's') sebagian++;
    const warna = jenis === 'p' && tahap >= 1 ? `fill="${WL.acc}" fill-opacity=".45"` : jenis === 's' && tahap >= 2 ? `fill="${WL.gold}" fill-opacity=".45"` : 'fill="none"';
    sel.push(`<rect x="${cx + i * u}" y="${cy + j * u}" width="${u}" height="${u}" ${warna} stroke="#c9d6d2" stroke-width="1.2"/>`);
  }
  const svg = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Lingkaran berjari-jari ${r} satuan di atas kertas berpetak">${sel.join('')}<circle cx="${cx}" cy="${cy}" r="${r * u}" fill="none" stroke="${WL.bad}" stroke-width="4"/><path d="M${cx} ${cy}H${cx + r * u}" stroke="${WL.biru}" stroke-width="4"/><text x="${cx + r * u / 2}" y="${cy - 8}" text-anchor="middle" font-size="20" font-weight="800" fill="${WL.biru}">r = ${r}</text></svg>`;
  return { svg, penuh, sebagian };
}
/* Lingkaran dibagi n juring; susun: false = lingkaran, true = disusun berselang menjadi mirip jajar genjang. */
function juringSVG(n, susun) {
  const W = 600, H = 420, w1 = WL.biru, w2 = WL.jingga;
  if (!susun) {
    const cx = W / 2, cy = H / 2, R = 170, a = 360 / n;
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Lingkaran dibagi ${n} juring sama besar">${Array.from({ length: n }, (_, i) => `<path d="${jalurJuring(cx, cy, R, i * a, (i + 1) * a)}" fill="${i < n / 2 ? w1 : w2}" fill-opacity=".8" stroke="#fff" stroke-width="2"/>`).join('')}<path d="M${cx} ${cy}L${cx + R} ${cy}" stroke="${WL.ink}" stroke-width="3"/><text x="${cx + R / 2}" y="${cy + 30}" text-anchor="middle" font-size="22" font-weight="800" fill="#fff">r</text></svg>`;
  }
  const a = 2 * Math.PI / n, R = Math.min(150, 520 / ((n + 1) * Math.sin(a / 2))), c = 2 * R * Math.sin(a / 2), h = R * Math.cos(a / 2), lebar = (n + 1) * c / 2, x0 = (W - lebar) / 2, y0 = (H - R) / 2 + 10;
  const busur = (x1, y1, x2, y2, naik) => `A${R} ${R} 0 0 ${naik ? 1 : 0} ${x2} ${y2}`;
  const bag = [];
  for (let i = 0; i < n; i++) {
    const xc = x0 + c / 2 + i * c / 2, atas = i % 2 === 0;
    const d = atas ? `M${xc} ${y0}L${xc - c / 2} ${y0 + h}${busur(0, 0, xc + c / 2, y0 + h, false)}Z` : `M${xc} ${y0 + R}L${xc - c / 2} ${y0 + R - h}${busur(0, 0, xc + c / 2, y0 + R - h, true)}Z`;
    bag.push(`<path d="${d}" fill="${atas ? w1 : w2}" fill-opacity=".8" stroke="#fff" stroke-width="2"/>`);
  }
  const ya = y0 + R + 34;
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${n} juring disusun berselang menjadi bangun mirip jajar genjang">${bag.join('')}
    <path d="M${x0} ${ya - 14}v14H${x0 + lebar}v-14" fill="none" stroke="${WL.ink}" stroke-width="2.5"/><text x="${W / 2}" y="${ya + 26}" text-anchor="middle" font-size="22" font-weight="800" fill="${WL.ink}">alas ≈ ½ × keliling = πr</text>
    <path d="M${x0 - 16} ${y0}v${R}" stroke="${WL.bad}" stroke-width="4"/><text x="${x0 - 26}" y="${y0 + R / 2 + 8}" text-anchor="end" font-size="22" font-weight="800" fill="${WL.bad}">r</text></svg>`;
}
const TIPE_LING = {
  gelinding(s, el) {
    el.innerHTML = kpl(s) + `<p class="lead">${s.soal}</p><div class="chips" role="group" aria-label="Pilih benda">${s.benda.map((b, i) => `<button type="button" class="chip" data-b="${i}" aria-pressed="${!i}">${b.n}</button>`).join('')}</div>
      <div class="gk rl w1 gf"><div class="kartu layar"><div class="svg"></div></div><div class="sisi">
      <div class="aksi"><button type="button" class="btn" data-g>Gelindingkan satu putaran</button><button type="button" class="btn o" data-u>↺ Kosongkan tabel</button></div>
      <table class="tb-m tb-g"><thead><tr><th scope="col">Benda</th><th scope="col">d (cm)</th><th scope="col">K (cm)</th><th scope="col">K : d</th></tr></thead><tbody></tbody></table>
      <div class="aksi"><button type="button" class="btn o" data-t disabled>Apa kesimpulanmu?</button></div><div class="umpan" hidden aria-live="polite"></div></div></div>`;
    const wad = $('.svg', el), U = $('.umpan', el), TB = $('tbody', el), u = 11.4, x0 = 140, ya = 330; let b = s.benda[0], baris = [], sudah = false;
    const ukur = d => Math.round(Math.PI * d * 10) / 10;
    const gambar = (gerak) => {
      const K = ukur(b.d), r = b.d / 2 * u, maks = Math.ceil(s.benda.reduce((m, x) => Math.max(m, ukur(x.d)), 0) / 5) * 5;
      const tik = Array.from({ length: maks / 5 + 1 }, (_, i) => `<path d="M${x0 + i * 5 * u} ${ya}v${i % 2 ? 10 : 18}" stroke="${WL.ink}" stroke-width="2"/>${i % 2 ? '' : `<text x="${x0 + i * 5 * u}" y="${ya + 40}" text-anchor="middle" font-size="18" fill="${WL.ink}">${i * 5}</text>`}`).join('');
      wad.innerHTML = `<svg viewBox="0 0 1040 420" role="img" aria-label="${b.n} digelindingkan satu putaran di atas penggaris"><rect x="${x0 - 20}" y="${ya}" width="${maks * u + 40}" height="56" rx="6" fill="#f7e3a1" stroke="#c99a1a" stroke-width="2"/>${tik}
        <path class="jejak" d="M${x0} ${ya - 3}H${x0 + K * u}" stroke="${WL.bad}" stroke-width="6" stroke-dasharray="${K * u}" stroke-dashoffset="${gerak ? 0 : K * u}" style="transition:stroke-dashoffset 1.6s linear"/>
        <g transform="translate(${x0} ${ya - r})"><g class="roda" style="transition:transform 1.6s linear;transform:translate(${gerak ? K * u : 0}px,0) rotate(${gerak ? 360 : 0}deg)"><circle r="${r}" fill="${WL.biru}" fill-opacity=".25" stroke="${WL.biru}" stroke-width="4"/><path d="M0 0V${r}" stroke="${WL.ink}" stroke-width="2"/><circle cy="${r}" r="7" fill="${WL.bad}"/></g></g>
        <text x="520" y="40" text-anchor="middle" font-size="24" font-weight="800" fill="${WL.ink}">${b.n}: diameter ${fmtL(b.d)} cm</text>${gerak ? `<text x="${x0 + K * u / 2}" y="${ya - 2 * r - 18 < 70 ? 80 : ya - 2 * r - 18}" text-anchor="middle" font-size="24" font-weight="800" fill="${WL.bad}">K ≈ ${fmtL(K)} cm</text>` : ''}</svg>`;
    };
    const tulis = () => { TB.innerHTML = baris.map(x => `<tr><td>${x.n}</td><td>${fmtL(x.d)}</td><td>${fmtL(x.K)}</td><td><b>${fmtL(Math.round(x.K / x.d * 100) / 100)}</b></td></tr>`).join(''); $('[data-t]', el).disabled = baris.length < (s.minCatat || 3); };
    $$('[data-b]', el).forEach(t => t.onclick = () => { b = s.benda[+t.dataset.b]; $$('[data-b]', el).forEach(x => x.setAttribute('aria-pressed', x === t)); gambar(false); });
    $('[data-g]', el).onclick = () => { gambar(false); requestAnimationFrame(() => requestAnimationFrame(() => gambar(true)));
      if (!baris.some(x => x.n === b.n)) { baris.push({ n: b.n, d: b.d, K: ukur(b.d) }); tulis(); } };
    $('[data-u]', el).onclick = () => { baris = []; tulis(); U.hidden = true; gambar(false); };
    $('[data-t]', el).onclick = () => { umpan(U, true, 'Temuan.', s.temuan); if (!sudah) { sudah = true; poin(s.id, s.judul, true); } };
    gambar(false); tulis();
  },
  susunjuring(s, el) {
    el.innerHTML = kpl(s) + `<div class="chips" role="group" aria-label="Pilih percobaan">${s.soal.map((q, i) => `<button type="button" class="chip" data-q="${i}" aria-pressed="${!i}">${q.n}</button>`).join('')}</div>
      <div class="gk rl w1 gf"><div class="kartu layar"><div class="svg"></div></div><div class="sisi"><p class="lead rt"></p>
      <div class="aksi"><button type="button" class="btn" data-m></button><button type="button" class="btn o" data-u>↺ Ulang</button></div><p class="soft" data-s aria-live="polite"></p><div class="umpan" hidden aria-live="polite"></div></div></div>`;
    const wad = $('.svg', el), U = $('.umpan', el), ST = $('[data-s]', el), M = $('[data-m]', el); let q, k = 0; const catat = {};
    const gambar = () => {
      if (q.petak) {
        const p = petakSVG(q.petak, k); wad.innerHTML = p.svg; M.textContent = k === 0 ? 'Tandai petak penuh' : k === 1 ? 'Tandai petak sebagian' : 'Bandingkan dengan rumus'; M.disabled = k > 2;
        ST.innerHTML = [`Lingkaran berjari-jari ${q.petak} satuan. Berapa petak luasnya?`, `Petak penuh: <b>${p.penuh}</b>`, `Petak penuh ${p.penuh}, sebagian ${p.sebagian}. Taksiran: ${p.penuh} + ½ × ${p.sebagian} = <b>${fmtL(p.penuh + p.sebagian / 2)}</b> petak`, `Taksiran ${fmtL(p.penuh + p.sebagian / 2)} petak; rumus 3,14 × ${q.petak} × ${q.petak} = <b>${fmtL(3.14 * q.petak * q.petak)}</b>`][k];
      } else {
        wad.innerHTML = juringSVG(q.juring, k > 0); M.disabled = false; M.textContent = k ? 'Kembalikan ke lingkaran' : 'Susun juring-juringnya';
        ST.innerHTML = k ? `${q.juring} juring disusun berselang. Makin banyak juring, makin mirip jajar genjang.` : `Lingkaran dibagi ${q.juring} juring sama besar. Setengahnya biru, setengahnya jingga.`;
      }
      if (q.petak ? k >= 3 : k > 0) { umpan(U, 'info', 'Temuan.', q.a); if (!(q.n in catat)) { catat[q.n] = true; poin(s.id, s.judul, true); } } else U.hidden = true;
    };
    const pilih = i => { q = s.soal[i]; k = 0; $('.rt', el).innerHTML = q.tanya; $$('[data-q]', el).forEach(b => b.setAttribute('aria-pressed', +b.dataset.q === i)); gambar(); };
    M.onclick = () => { k = q.petak ? k + 1 : (k ? 0 : 1); gambar(); };
    $('[data-u]', el).onclick = () => pilih(s.soal.indexOf(q));
    $$('[data-q]', el).forEach(b => b.onclick = () => pilih(+b.dataset.q)); pilih(0);
  },
  sudutpusat(s, el) {
    el.innerHTML = kpl(s) + `<div class="chips" role="group" aria-label="Pilih lingkaran">${s.soal.map((q, i) => `<button type="button" class="chip" data-q="${i}" aria-pressed="${!i}">${q.n}</button>`).join('')}</div>
      <div class="gk rl w1 gf"><div class="kartu layar"><div class="svg"></div></div><div class="sisi"><p class="lead rt"></p>
      <div class="aksi" role="group" aria-label="Atur sudut pusat"><button type="button" class="btn o s" data-d="-15">−15°</button>${[30, 60, 90, 120, 180].map(t => `<button type="button" class="chip" data-t="${t}">${t}°</button>`).join('')}<button type="button" class="btn o s" data-d="15">+15°</button></div>
      <div class="kartu hs" style="padding:.25em .7em;line-height:1.3"></div><div class="aksi"><button type="button" class="btn" data-c>Catat ke tabel</button><button type="button" class="btn o" data-u>↺ Ulang</button></div>
      <table class="tb-m tb-g" style="font-size:.92em"><thead><tr><th scope="col">θ</th><th scope="col">θ/360°</th><th scope="col">Busur</th><th scope="col">Juring</th></tr></thead><tbody></tbody></table><div class="umpan" hidden aria-live="polite"></div></div></div>`;
    const wad = $('.svg', el), U = $('.umpan', el), HS = $('.hs', el), TB = $('tbody', el); let q, t = 60, baris = []; const catat = {};
    const hitung = () => { const p = nilaiPi(q.pi), K = 2 * p * q.r, L = p * q.r * q.r; return { K, L, b: t / 360 * K, j: t / 360 * L }; };
    const gambar = () => {
      const h = hitung(); wad.innerHTML = lingkaranSVG({ r: q.r, teta: t, judul: `r = ${q.r}, π ≈ ${q.pi}` });
      HS.innerHTML = `<p style="margin:0"><b>${t}°</b> = <b>${pecahanSudut(t)}</b> lingkaran · K = ${fmtL(h.K)}, L = ${fmtL(h.L)}</p><p style="margin:0;color:${WL.bad};font-weight:800">Busur = ${pecahanSudut(t)} × ${fmtL(h.K)} = ${fmtL(h.b)}</p><p style="margin:0;color:var(--acc);font-weight:800">Juring = ${pecahanSudut(t)} × ${fmtL(h.L)} = ${fmtL(h.j)}</p>`;
      $$('[data-t]', el).forEach(b => b.setAttribute('aria-pressed', +b.dataset.t === t)); $$('[data-d]', el).forEach(b => b.disabled = +b.dataset.d < 0 ? t <= 15 : t >= 345);
    };
    const tulis = () => { TB.innerHTML = baris.map(x => `<tr><td>${x[0]}°</td><td>${pecahanSudut(x[0])}</td><td>${fmtL(x[1])}</td><td>${fmtL(x[2])}</td></tr>`).join('');
      if (baris.length >= 3) { umpan(U, 'info', 'Temuan.', q.a); if (!(q.n in catat)) { catat[q.n] = true; poin(s.id, s.judul, true); } } else U.hidden = true; };
    const pilih = i => { q = s.soal[i]; t = 60; baris = []; $('.rt', el).innerHTML = q.tanya; $$('[data-q]', el).forEach(b => b.setAttribute('aria-pressed', +b.dataset.q === i)); tulis(); gambar(); };
    $$('[data-d]', el).forEach(b => b.onclick = () => { t = Math.min(345, Math.max(15, t + +b.dataset.d)); gambar(); });
    $$('[data-t]', el).forEach(b => b.onclick = () => { t = +b.dataset.t; gambar(); });
    $('[data-c]', el).onclick = () => { if (!baris.some(x => x[0] === t)) { const h = hitung(); baris.push([t, h.b, h.j]); if (baris.length > 4) baris.shift(); baris.sort((a, b) => a[0] - b[0]); tulis(); } };
    $('[data-u]', el).onclick = () => pilih(s.soal.indexOf(q));
    $$('[data-q]', el).forEach(b => b.onclick = () => pilih(+b.dataset.q)); pilih(0);
  }
};
