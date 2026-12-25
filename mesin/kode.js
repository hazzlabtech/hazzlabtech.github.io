/* @file: mesin/kode.js. Jenis slide untuk transisi pemrograman visual blok ke tekstual (Informatika IX): menerjemahkan blok ke Python dan menelusuri flowchart.
   Dimuat sesudah gambar.js dan blok.js (memakai gambarBlok, kerangkaB, pengatur, dan pembantu lain dari blok.js), sebelum isi.js.
   Slide 'terjemah': s.soal[] = {n, tumpukan?, pseudo?, python, param?, langkah, keluar, tanya, a, vw?, vh? (ukuran kotak gambar blok), samping? (blok di kiri, kode di kanan, untuk program panjang)}.
     tumpukan, pseudo (baris pseudocode), python (baris kode), langkah, dan keluar boleh berupa fungsi dari nilai param.
     langkah[] = {m, b (baris blok yang disorot), ps: [nomor baris pseudocode], py: [nomor baris Python, mulai 0], t}. Tanpa tumpukan, bagian atas menampilkan pseudocode.
   Slide 'telusur': s.soal[] = {n, utama: [simpul], sub?: [simpul], param, isian: [nama baris lembar kerja], langkah(v), tanya, a}.
     simpul = {j: 'terminal'|'io'|'proses'|'sub'|'keputusan', t, ya?: teks kotak cabang Ya (hanya keputusan)}.
     langkah(v)[] = {f: 'u'|'s'|'y' (kotak cabang Ya), i, t, isi: {nama: nilai}, keluar?}. Lembar kerja menampilkan isian dari semua langkah sampai langkah aktif. */
'use strict';
(() => { const st = document.createElement('style'); st.textContent = '.bk svg{height:100%;width:auto;max-width:100%}.pyk{flex:none;font-family:ui-monospace,Consolas,"Courier New",monospace;font-size:.95em;background:#1e2a33;color:#e8eef2;border-radius:.4em;padding:.3em .5em;margin:0;text-align:left;line-height:1.4;white-space:pre;overflow:hidden;width:100%;box-sizing:border-box}.pyk.ps{background:#f3efe4;color:#2b2118}.pyk span{display:block;border-radius:.2em;padding:0 .2em}.pyk .on{background:rgba(255,212,0,.32);outline:2px solid #ffd400}.pyk i{font-style:normal;color:#7f8c96;display:inline-block;width:1.6em}.pyk.ps i{color:#9a8f7f}.pyk b.lb{float:right;font-weight:700;font-size:.7em;color:#9fb3c0;font-family:inherit}.out{flex:none;font-family:ui-monospace,Consolas,monospace;background:#0f1a12;color:#9be59b;border-radius:.4em;padding:.2em .6em;text-align:left;white-space:pre-wrap;font-size:.9em;width:100%;box-sizing:border-box}.lk{border-collapse:collapse;width:100%;font-size:.88em}.lk th,.lk td{border:2px solid var(--line,#ccc);padding:.12em .45em;text-align:left}.lk th{background:var(--accw,#eef);width:45%}.lk td.baru{background:rgba(255,212,0,.25)}'; document.head.appendChild(st); })();
const nilaiK = (x, v) => typeof x === 'function' ? x(v) : x;
const preKode = (baris, on, kelas, label) => `<pre class="pyk ${kelas}"><b class="lb">${label}</b>${baris.map((t, i) => `<span class="${on.includes(i) ? 'on' : ''}"><i>${i + 1}</i>${t.replace(/</g, '&lt;')}</span>`).join('')}</pre>`;

/* ---------- Flowchart: simpul disusun ke bawah; kolom kiri program utama, kolom kanan subprogram atau kotak cabang Ya ---------- */
let nomorFC = 0;
function gambarFlowchart(q, sorot) {
  const id = 'fc' + (++nomorFC), L = 58, H = 42, TOP = 12, lebarU = 280, cxU = 22 + lebarU / 2, cxS = 455, lebarS = 230, f = 15;
  const bentuk = (j, cx, y, w, t, on) => { const x = cx - w / 2, gr = on ? 'stroke="#ffd400" stroke-width="5"' : 'stroke="#2b2118" stroke-width="2.5"', isi = { terminal: '#d6eadf', io: '#fbe3c8', proses: '#ffffff', sub: '#e6dcf2', keputusan: '#fff4c2' }[j];
    let b = '';
    if (j === 'terminal') b = `<rect x="${x}" y="${y}" width="${w}" height="${H}" rx="${H / 2}" fill="${isi}" ${gr}/>`;
    else if (j === 'io') b = `<path d="M${x + 16} ${y}H${x + w}L${x + w - 16} ${y + H}H${x}Z" fill="${isi}" ${gr}/>`;
    else if (j === 'sub') b = `<rect x="${x}" y="${y}" width="${w}" height="${H}" fill="${isi}" ${gr}/><path d="M${x + 12} ${y}V${y + H}M${x + w - 12} ${y}V${y + H}" stroke="#2b2118" stroke-width="2"/>`;
    else if (j === 'keputusan') b = `<path d="M${cx} ${y - 5}L${x + w} ${y + H / 2}L${cx} ${y + H + 5}L${x} ${y + H / 2}Z" fill="${isi}" ${gr}/>`;
    else b = `<rect x="${x}" y="${y}" width="${w}" height="${H}" fill="${isi}" ${gr}/>`;
    return b + `<text x="${cx}" y="${y + H / 2 + 5}" text-anchor="middle" font-size="${t.length > 28 ? f - 3 : t.length > 22 ? f - 1 : f}" font-weight="700" fill="#2b2118">${t.replace(/</g, '&lt;')}</text>`; };
  const panah = (x1, y1, x2, y2, garis = '') => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="#2b2118" stroke-width="2.2" fill="none" marker-end="url(#${id})" ${garis}/>`;
  let g = `<defs><marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#2b2118"/></marker></defs>`;
  const yU = i => TOP + i * L, akhir = q.utama.length - 1;
  q.utama.forEach((n, i) => { const w = n.j === 'keputusan' ? 200 : lebarU;
    g += bentuk(n.j, cxU, yU(i), w, n.t, sorot && sorot.f === 'u' && sorot.i === i);
    if (i < akhir) { g += panah(cxU, yU(i) + H + (n.j === 'keputusan' ? 5 : 0), cxU, yU(i + 1) - (q.utama[i + 1].j === 'keputusan' ? 5 : 0)); if (n.j === 'keputusan') g += `<text x="${cxU + 8}" y="${yU(i) + H + 14}" font-size="13" font-weight="700" fill="#c2410c">Tidak</text>`; }
    if (n.ya) { const yy = yU(i); g += panah(cxU + 100, yy + H / 2, cxS - lebarS / 2 + 16, yy + H / 2) + `<text x="${cxU + 108}" y="${yy + H / 2 - 6}" font-size="13" font-weight="700" fill="#2f7d6d">Ya</text>` + bentuk('io', cxS, yy, lebarS, n.ya, sorot && sorot.f === 'y' && sorot.i === i);
      g += `<path d="M${cxS + lebarS / 2 - 8} ${yy + H / 2}H585V${yU(akhir) + H / 2}" stroke="#2b2118" stroke-width="2.2" fill="none"/>` + panah(585, yU(akhir) + H / 2, cxU + lebarU / 2, yU(akhir) + H / 2); }
    if (n.j === 'sub' && q.sub) g += panah(cxU + lebarU / 2, yU(i) + H / 2, cxS - lebarS / 2, TOP + H / 2, 'stroke-dasharray="7 5"');
  });
  if (q.sub) { g += `<text x="${cxS}" y="${TOP - 2 + q.sub.length * L + 14}" text-anchor="middle" font-size="13" font-weight="800" fill="#6b6359">subprogram</text>`;
    q.sub.forEach((n, i) => { g += bentuk(n.j, cxS, TOP + i * L, lebarS, n.t, sorot && sorot.f === 's' && sorot.i === i); if (i < q.sub.length - 1) g += panah(cxS, TOP + i * L + H, cxS, TOP + (i + 1) * L); }); }
  return `<svg viewBox="0 0 600 ${Math.max(TOP + q.utama.length * L, 300)}" role="img" aria-label="Flowchart">${g}</svg>`;
}

const TIPE_KODE = {
  terjemah(s, el) {
    el.innerHTML = kerangkaB(s, `<div class="pg"></div><div class="kartu hs" style="padding:.35em .7em;line-height:1.45"></div><div class="aksi"><button type="button" class="btn" data-l>Langkah</button><button type="button" class="btn o" data-j>Jalankan semua</button><button type="button" class="btn o" data-u aria-label="Ulang">↺</button></div>`);
    const V = $('.vw', el), HS = $('.hs', el), U = $('.umpan', el); let q, nilai, k, catat = {}, riwayat;
    V.style.flexDirection = 'column'; V.style.gap = '.35em';
    const gambar = () => {
      const L = nilaiK(q.langkah, nilai), st = k >= 0 ? L[Math.min(k, L.length - 1)] : null, habis = k >= L.length - 1, tp = nilaiK(q.tumpukan, nilai), ps = nilaiK(q.pseudo, nilai);
      const kode = preKode(nilaiK(q.python, nilai), st ? st.py || [] : [], '', 'Python') + (habis ? `<div class="out">▶ ${nilaiK(q.keluar, nilai)}</div>` : '');
      const blok = gambarBlok(tp || [], { sorot: st, vh: q.vh || 250, vw: q.vw || 360 });
      V.innerHTML = tp && q.samping ? `<div style="display:grid;grid-template-columns:1fr 1.1fr;gap:.5em;width:100%;height:100%;align-items:center"><div class="bk" style="height:100%;min-height:0;display:flex;align-items:center;justify-content:center">${blok}</div><div style="display:flex;flex-direction:column;gap:.35em;min-width:0;font-size:.8em">${kode}</div></div>`
        : tp ? `<div class="bk" style="flex:1 1 0;min-height:0;width:100%;display:flex;justify-content:center">${blok}</div>${kode}`
        : (ps ? preKode(ps, st ? st.ps || [] : [], 'ps', 'Pseudocode') : '') + kode;
      if (q.param) { $('.pg', el).innerHTML = pengatur(q.param, nilai); pasangPengatur(el, q, nilai, () => { k = -1; gambar(); }); } else $('.pg', el).innerHTML = '';
      HS.innerHTML = st ? `<b>Langkah ${k + 1}/${L.length}:</b> ${st.t}` : 'Tekan Langkah untuk mencocokkan blok dengan kode Python baris demi baris.';
      if (habis) { const kunci = q.param ? nilai.join(',') : 'x'; if (!riwayat.includes(kunci)) riwayat.push(kunci); }
      if (riwayat.length >= (q.param ? 2 : 1)) selesaiB(s, U, q, catat); else U.hidden = true;
    };
    const mulai = i => { q = s.soal[i]; nilai = q.param ? q.param.map(p => p.v) : []; k = -1; riwayat = []; $('.rt', el).innerHTML = q.tanya; tandaiB(el, i); gambar(); };
    $('[data-l]', el).onclick = () => { const L = nilaiK(q.langkah, nilai); k = k >= L.length - 1 ? 0 : k + 1; gambar(); };
    $('[data-j]', el).onclick = () => { k = nilaiK(q.langkah, nilai).length - 1; gambar(); };
    $('[data-u]', el).onclick = () => { k = -1; gambar(); };
    $$('[data-q]', el).forEach(t => t.onclick = () => mulai(+t.dataset.q)); mulai(0);
  },
  telusur(s, el) {
    el.innerHTML = kerangkaB(s, `<div class="pg"></div><table class="lk"></table><div class="kartu hs" style="padding:.3em .7em;line-height:1.4"></div><div class="aksi"><button type="button" class="btn" data-l>Langkah</button><button type="button" class="btn o" data-j>Sampai selesai</button><button type="button" class="btn o" data-u aria-label="Ulang">↺</button></div>`);
    const V = $('.vw', el), HS = $('.hs', el), U = $('.umpan', el); let q, nilai, k, catat = {}, riwayat;
    const gambar = () => {
      const L = q.langkah(nilai), st = k >= 0 ? L[Math.min(k, L.length - 1)] : null, habis = k >= L.length - 1, isi = {};
      L.slice(0, k + 1).forEach(x => Object.assign(isi, x.isi || {}));
      const baru = st ? Object.keys(st.isi || {}) : [], keluar = L.slice(0, k + 1).map(x => x.keluar).filter(x => x != null);
      V.innerHTML = gambarFlowchart(q, st);
      $('.pg', el).innerHTML = pengatur(q.param, nilai); pasangPengatur(el, q, nilai, () => { k = -1; gambar(); });
      $('.lk', el).innerHTML = `<tr><th>Masukan</th><td>${q.param.map((p, i) => fmtB(nilai[i])).join(', ')}</td></tr>` + q.isian.map(n => `<tr><th>${n}</th><td class="${baru.includes(n) ? 'baru' : ''}">${isi[n] != null ? isi[n] : ''}</td></tr>`).join('') + `<tr><th>Keluaran</th><td class="${st && st.keluar != null ? 'baru' : ''}">${keluar.join('<br>')}</td></tr>`;
      HS.innerHTML = st ? `<b>Langkah ${k + 1}/${L.length}:</b> ${st.t}` : 'Lembar kerja masih kosong. Tekan Langkah dan telusuri flowchart dari Mulai.';
      if (habis) { const kunci = nilai.join(','); if (!riwayat.includes(kunci)) riwayat.push(kunci); }
      if (riwayat.length >= 2) selesaiB(s, U, q, catat); else U.hidden = true;
    };
    const mulai = i => { q = s.soal[i]; nilai = q.param.map(p => p.v); k = -1; riwayat = []; $('.rt', el).innerHTML = q.tanya; tandaiB(el, i); gambar(); };
    $('[data-l]', el).onclick = () => { const L = q.langkah(nilai); k = k >= L.length - 1 ? 0 : k + 1; gambar(); };
    $('[data-j]', el).onclick = () => { k = q.langkah(nilai).length - 1; gambar(); };
    $('[data-u]', el).onclick = () => { k = -1; gambar(); };
    $$('[data-q]', el).forEach(t => t.onclick = () => mulai(+t.dataset.q)); mulai(0);
  }
};
