/* @file: mesin/relasi.js. Alat relasi: diagram panah, himpunan pasangan berurutan, dan diagram Cartesius yang saling mengikuti.
   Dimuat sesudah gambar.js dan sebelum isi.js, hanya oleh materi yang memakainya (relasi, nanti fungsi). */
"use strict";
/* Pasangan disimpan sebagai [nomor anggota A, nomor anggota B]. P boleh berupa fungsi (a, b) => benar atau salah. */
const pasanganDari = q => { if (Array.isArray(q.P)) return q.P; const h = []; q.A.forEach((a, i) => q.B.forEach((b, j) => { if (q.P(a, b)) h.push([i, j]); })); return h; };
const urutPasangan = P => [...P].sort((p, q) => p[0] - q[0] || p[1] - q[1]);
const himpunan = a => `{${a.map(x => typeof x === 'number' ? tanda(x) : x).join(', ')}}`;
const teksPasangan = (q, P) => { const t = urutPasangan(P).map(([i, j]) => `<span class="ps1">(${tanda(q.A[i])}, ${tanda(q.B[j])})</span>`); return `{${t.join(', ')}}`; };
const selamat = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
let NREL = 0;
/* Fungsi: setiap anggota A punya tepat satu pasangan. Mengembalikan nomor anggota A yang belum punya dan yang punya lebih dari satu. */
function cekFungsi(q, P) { const n = q.A.map((_, i) => P.filter(p => p[0] === i).length); return { ok: n.every(x => x === 1), kurang: n.map((x, i) => x ? -1 : i).filter(i => i >= 0), lebih: n.map((x, i) => x > 1 ? i : -1).filter(i => i >= 0) }; }
const kunciFungsi = P => urutPasangan(P).map(String).join('|');

/* o: {tampil: [A, B, relasi] (bawaan semua), pilih: nomor anggota A yang sedang dipilih, salah: Set 'i-j', bisa: boleh disentuh} */
function gambarPanah(q, P, o = {}) {
  const nA = q.A.length, nB = q.B.length, id = 'pn' + (++NREL), T = o.tampil || [1, 1, 1], W = o.ramping ? 480 : 640, xA = o.ramping ? 116 : 160, xB = W - xA, rx = o.ramping ? 106 : 128;   // ramping: dipakai bila dua diagram berdampingan
  const y = (i, n) => 238 + (i - (n - 1) / 2) * Math.min(66, 340 / Math.max(n, 1)), f = n => (n > 6 ? 20 : 24), dA = xA + rx * .68, dB = xB - rx * .68, tx = rx * .14;
  const butir = (n, i, k) => { const Y = y(i, k ? nB : nA), x = k ? xB : xA, on = !k && o.pilih === i, buruk = !k && o.masalah && o.masalah.has(i);
    return `<g ${o.bisa ? `data-${k ? 'b' : 'a'}="${i}" tabindex="0" role="button" aria-label="${k ? 'Anggota B' : 'Anggota A'} ${selamat(n)}"` : ''}><rect x="${x - rx * .88}" y="${Y - 25}" width="${rx * 1.76}" height="50" rx="12" fill="${on ? 'var(--gold)' : 'transparent'}"/><text x="${x + (k ? tx : -tx)}" y="${Y + 8}" text-anchor="middle" style="font:700 ${f(k ? nB : nA)}px var(--f)" fill="${on ? '#1b2430' : buruk ? 'var(--bad)' : 'var(--ink)'}" ${buruk ? 'text-decoration="underline"' : ''}>${selamat(tanda(n))}</text><circle cx="${k ? dB : dA}" cy="${Y}" r="7" fill="var(--acc)"/></g>`; };
  const lonjong = (x, n, kiri) => `<ellipse cx="${x}" cy="238" rx="${rx}" ry="196" fill="var(--accw)" stroke="var(--acc)" stroke-width="3"/><text x="${kiri ? x - rx * .98 : x + rx * .98}" y="60" text-anchor="${kiri ? 'start' : 'end'}" style="font:800 30px var(--fd)" fill="var(--acc)">${n}</text>`;
  return `<svg class="pnh" viewBox="0 0 ${W} 450" role="img" aria-label="Diagram panah, relasi ${selamat(q.rel)}"><defs>${['acc', 'bad'].map(c => `<marker id="${id}${c}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--${c})"/></marker>`).join('')}</defs>
    ${T[0] ? lonjong(xA, q.namaA || 'A', true) : ''}${T[1] ? lonjong(xB, q.namaB || 'B', false) : ''}
    ${T[2] ? `<text x="${W / 2}" y="28" text-anchor="middle" style="font:700 24px var(--f)" fill="var(--ink)">${selamat(q.rel)}</text>` : ''}
    ${P.map(([i, j]) => { const c = o.salah && o.salah.has(i + '-' + j) ? 'bad' : 'acc'; return `<line x1="${dA + 8}" y1="${y(i, nA)}" x2="${dB - 9}" y2="${y(j, nB)}" stroke="var(--${c})" stroke-width="4" marker-end="url(#${id}${c})"/>`; }).join('')}
    ${T[0] ? q.A.map((n, i) => butir(n, i, 0)).join('') : ''}${T[1] ? q.B.map((n, i) => butir(n, i, 1)).join('') : ''}</svg>`;
}
/* Anggota A di sumbu mendatar, anggota B di sumbu tegak. Bila semua anggota bilangan, letaknya mengikuti nilainya. */
function gambarTitik(q, P, o = {}) {
  const angka = [...q.A, ...q.B].every(x => typeof x === 'number' && x >= 0), mA = angka ? Math.max(...q.A) + .6 : q.A.length, mB = angka ? Math.max(...q.B) + .6 : q.B.length;
  const W = o.ramping ? 460 : 560, H = 450, L = angka ? 58 : 108, D = 392, X = i => L + (W - L - 34) * (angka ? q.A[i] / mA : (i + .6) / mA), Y = j => D - (D - 38) * (angka ? q.B[j] / mB : (j + .6) / mB), ada = new Set(P.map(p => p.join('-')));
  const potong = t => { t = String(tanda(t)); return t.length > 10 ? t.slice(0, 9) + '…' : t; }, miring = !angka && q.A.length > 4;
  return `<svg class="ttk" viewBox="0 0 ${W} ${H}" role="img" aria-label="Diagram Cartesius, relasi ${selamat(q.rel)}">
    ${q.A.map((n, i) => `<line x1="${X(i)}" y1="${D}" x2="${X(i)}" y2="38" stroke="${o.masalah && o.masalah.has(i) ? 'var(--bad)' : 'var(--line)'}" stroke-width="${o.masalah && o.masalah.has(i) ? 4 : 2}" ${o.masalah && o.masalah.has(i) ? 'stroke-dasharray="10 7"' : ''}/><text x="${X(i)}" y="${D + 27}" text-anchor="middle" style="font:700 ${miring ? 16 : 20}px var(--f)" fill="var(--ink)">${selamat(potong(n))}</text>`).join('')}
    ${q.B.map((n, j) => `<line x1="${L}" y1="${Y(j)}" x2="${W - 34}" y2="${Y(j)}" stroke="var(--line)" stroke-width="2"/><text x="${L - 11}" y="${Y(j) + 7}" text-anchor="end" style="font:700 ${angka ? 20 : 16}px var(--f)" fill="var(--ink)">${selamat(potong(n))}</text>`).join('')}
    <path d="M${L} ${D}H${W - 14}M${L} ${D}V20" stroke="var(--ink)" stroke-width="3.5" fill="none"/><path d="M${W - 6} ${D}l-13 -7v14zM${L} 10l-7 13h14z" fill="var(--ink)"/><text x="${W - 8}" y="${D - 14}" text-anchor="end" style="font:800 23px var(--fd)" fill="var(--acc)">${q.namaA || 'A'}</text><text x="${L + 16}" y="28" style="font:800 23px var(--fd)" fill="var(--acc)">${q.namaB || 'B'}</text>
    ${q.A.map((a, i) => q.B.map((b, j) => { const k = i + '-' + j, on = ada.has(k); if (!on && !o.bisa) return ''; const c = o.salah && o.salah.has(k) ? 'bad' : 'acc';
      return `<g ${o.bisa ? `data-t="${k}" tabindex="0" role="button" aria-pressed="${on}" aria-label="Titik (${selamat(a)}, ${selamat(b)})"` : ''}><circle cx="${X(i)}" cy="${Y(j)}" r="24" fill="transparent"/><circle class="nk${on ? ' on' : ''}" cx="${X(i)}" cy="${Y(j)}" r="${on ? 11 : 5}" fill="${on ? `var(--${c})` : 'var(--card)'}" stroke="${on ? `var(--${c})` : 'var(--soft)'}" stroke-width="2"/></g>`; }).join('')).join('')}</svg>`;
}

/* Pasang satu wajah yang bisa disentuh. st = {q, P, salah, pilih}. ubah() dipanggil setiap pasangan berubah. */
function wajahRelasi(w, jenis, st, bisa, ubah) {
  const alih = (i, j) => { const n = st.P.findIndex(p => p[0] === i && p[1] === j); if (n < 0) st.P.push([i, j]); else st.P.splice(n, 1); st.salah = null; ubah(); };
  const g = () => { w.innerHTML = jenis === 'panah' ? gambarPanah(st.q, st.P, { bisa, pilih: st.pilih, salah: st.salah, ramping: st.ramping, masalah: st.masalah }) : gambarTitik(st.q, st.P, { bisa, salah: st.salah, ramping: st.ramping, masalah: st.masalah }); };
  if (bisa) {
    const aksi = (e, papan) => { const a = e.target.closest('[data-a]'), b = e.target.closest('[data-b]'), t = e.target.closest('[data-t]'); let fokus = '';
      if (a) { const i = +a.dataset.a; st.pilih = st.pilih === i ? -1 : i; fokus = `[data-a="${i}"]`; g(); }
      else if (b && st.pilih >= 0) { fokus = `[data-b="${b.dataset.b}"]`; alih(st.pilih, +b.dataset.b); }
      else if (t) { fokus = `[data-t="${t.dataset.t}"]`; alih(...t.dataset.t.split('-').map(Number)); }
      if (papan && fokus) w.querySelector(fokus)?.focus(); };
    let tarik = null;                                                       // menarik garis dari anggota A langsung ke anggota B
    w.addEventListener('pointerdown', e => { const a = jenis === 'panah' && e.button === 0 && e.target.closest('[data-a]'); if (a) tarik = { i: +a.dataset.a, x: e.clientX, y: e.clientY }; });
    w.addEventListener('pointerup', e => { if (!tarik) return; const b = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-b]'); if (b && w.contains(b) && Math.hypot(e.clientX - tarik.x, e.clientY - tarik.y) > 20) { st.pilih = -1; alih(tarik.i, +b.dataset.b); } tarik = null; });
    w.addEventListener('click', e => aksi(e, false)); w.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); aksi(e, true); } });
    w.setAttribute('data-geser', '');
  }
  g(); return g;
}

/* Papan bebas untuk karya murid: anggota dan nama relasinya bisa diganti. */
function papanRelasi(w, q) {
  const st = { q: { ...q }, P: pasanganDari(q).map(p => [...p]), pilih: -1, salah: null };
  w.innerHTML = '<div class="svg"></div><p class="hpb"></p><details class="ubh"><summary>Ganti anggota dan nama relasi</summary><div class="aksi"><label>A <input type="text" data-k="A" autocomplete="off"></label><label>B <input type="text" data-k="B" autocomplete="off"></label><label>Relasi <input type="text" data-k="rel" autocomplete="off"></label><button type="button" class="btn s">Terapkan</button></div></details>';
  const s = w.querySelector('.svg'), segar = () => { gambar(); w.querySelector('.hpb').innerHTML = teksPasangan({ A: st.q.A.map(selamat), B: st.q.B.map(selamat) }, st.P); }, gambar = wajahRelasi(s, 'panah', st, true, () => segar());
  const isi = k => w.querySelector(`[data-k=${k}]`); isi('A').value = q.A.join(', '); isi('B').value = q.B.join(', '); isi('rel').value = q.rel;
  w.querySelector('.ubh button').onclick = () => { const p = k => [...new Set(isi(k).value.split(',').map(x => x.trim()).filter(Boolean))].slice(0, 7), A = p('A'), B = p('B'); if (!A.length || !B.length) return; st.q = { ...st.q, A, B, rel: isi('rel').value.trim() || 'relasi' }; st.P = []; st.pilih = -1; w.querySelector('.ubh').open = false; segar(); };
  segar();
}

const TIPE_RELASI = {
  /* RELASI: s.soal[] = {n, t, A, B, rel, P, diket, a}. s.wajah = ['panah', 'titik'], s.pasangan = tampilkan himpunan pasangan.
     diket = wajah yang sudah jadi (kunci), murid membuat wajah lainnya. */
  relasi(s, el) {
    el.innerHTML = kpl(s) + `<div class="chips" role="group" aria-label="Pilih relasi">${s.soal.map((q, i) => `<button type="button" class="chip" data-q="${i}" aria-pressed="${!i}">${i + 1}. ${q.n}</button>`).join('')}</div><div class="gk rl w${s.wajah.length}">${s.wajah.map(x => `<div class="kartu layar"><div class="svg" data-w="${x}"></div></div>`).join('')}<div class="sisi"><p class="lead rt"></p>${s.pasangan ? '<div class="kartu"><b class="eb">Himpunan pasangan berurutan</b><p class="hpb"></p></div>' : ''}${s.fungsi ? '<div class="kartu vf" aria-live="polite"></div>' : ''}<div class="kol" hidden></div><div class="umpan" hidden aria-live="polite"></div><div class="aksi"><button type="button" class="btn" data-c>Periksa</button><button type="button" class="btn o" data-j>Lihat jawaban</button><button type="button" class="btn o" data-u>↺ Kosongkan</button></div></div></div>`;
    const U = $('.umpan', el); let st, kunci, q, g = [], catat = false;
    const vonis = () => { const v = $('.vf', el); if (!v) return; v.hidden = !!q.koleksi; const P_ = q.diket && q.diket !== 'pasangan' ? kunci : st.P, c = cekFungsi(q, P_), nm = i => tanda(q.A[i]);
      st.masalah = s.fungsi && P_.length ? new Set([...c.kurang, ...c.lebih]) : null;
      v.className = 'kartu vf ' + (P_.length ? c.ok ? 'ya' : 'tdk' : '');
      v.innerHTML = !P_.length ? '<b class="eb">Fungsi atau bukan?</b><p class="soft">Belum ada pasangan.</p>' : c.ok ? '<b class="eb">Fungsi atau bukan?</b><p><b>Fungsi.</b> Setiap anggota A punya tepat satu pasangan.</p>' : `<b class="eb">Fungsi atau bukan?</b><p><b>Bukan fungsi.</b> ${[c.kurang.length && `${c.kurang.map(nm).join(', ')} belum punya pasangan.`, c.lebih.length && `${c.lebih.map(nm).join(', ')} punya lebih dari satu pasangan.`].filter(Boolean).join(' ')}</p>`;
      if (q.koleksi) { const k = $('.kol[hidden], .kol.koleksi', el); k.hidden = false; k.className = 'kol koleksi'; const target = q.B.length ** q.A.length; k.innerHTML = `<div class="kartu"><b class="eb">Fungsi yang sudah ditemukan: ${st.temu.length}${st.buka ? ' dari ' + target : ''}</b><ol class="k${q.A.length > 2 ? 2 : 3}">${st.temu.map(x => `<li>${teksPasangan(q, x).replace(/, /g, ',')}</li>`).join('')}</ol></div>`; } };
    const segar = () => { g.forEach(f => f()); vonis(); g.forEach(f => f()); const h = $('.hpb', el); if (h) h.innerHTML = teksPasangan(q, q.diket === 'pasangan' ? kunci : st.P); };
    const pilih = i => { q = s.soal[i]; kunci = pasanganDari(q); st = { q, P: (q.awal || []).map(p => [...p]), pilih: -1, salah: null, masalah: null, ramping: s.wajah.length > 1, temu: [], buka: false }; U.hidden = true; $$('[data-q]', el).forEach(b => b.setAttribute('aria-pressed', +b.dataset.q === i)); $('.rt', el).innerHTML = q.t;
      g = $$('[data-w]', el).map(w0 => { const w = w0.cloneNode(false); w0.replaceWith(w); const diket = q.diket === w.dataset.w; return diket ? wajahRelasi(w, w.dataset.w, { q, P: kunci, ramping: s.wajah.length > 1 }, false) : wajahRelasi(w, w.dataset.w, st, true, () => { U.hidden = true; segar(); }); }); segar(); };
    $$('[data-q]', el).forEach(b => b.onclick = () => pilih(+b.dataset.q));
    $('[data-c]', el).onclick = () => { if (q.tujuan || q.koleksi) { const c = cekFungsi(q, st.P); segar();
        if (!c.ok) { umpan(U, false, 'Belum fungsi.', 'Periksa anggota yang bergaris merah.'); return; }
        if (q.taat) { const k = new Set(kunci.map(String)), m = st.P.filter(p => !k.has(String(p))); if (m.length) { st.salah = new Set(m.map(p => p.join('-'))); segar(); umpan(U, false, 'Sudah fungsi, tetapi ada pasangan yang tidak mengikuti aturan.', `Aturannya "${q.rel}". Periksa yang merah.`); return; } }
        if (q.koleksi) { const kk = kunciFungsi(st.P), baru = !st.temu.some(x => kunciFungsi(x) === kk); if (baru) st.temu.push(st.P.map(p => [...p])); const target = q.B.length ** q.A.length; st.P = []; st.pilih = -1;
          umpan(U, baru, baru ? 'Fungsi baru, disimpan.' : 'Fungsi itu sudah ada.', st.temu.length >= target ? `Lengkap. ${q.a || ''}` : 'Panah dikosongkan. Buat fungsi lain.'); if (st.temu.length >= target) st.buka = true; segar(); return; }
        if (!catat) { catat = true; poin(s.id, s.judul, true); } umpan(U, true, 'Sudah fungsi.', q.a || ''); return; }
      const k = new Set(kunci.map(String)), m = st.P.filter(p => !k.has(String(p))), benar = st.P.length - m.length, kurang = kunci.length - benar, ok = !m.length && !kurang; st.salah = new Set(m.map(p => p.join('-'))); segar();
      const tukar = m.filter(([i, j]) => k.has(String([q.A.indexOf(q.B[j]), q.B.indexOf(q.A[i])]))).length;
      if (!st.P.length) { umpan(U, 'info', 'Belum ada pasangan.', q.diket === 'panah' ? 'Ketuk perpotongan garis untuk membuat titik.' : 'Ketuk anggota A, lalu ketuk pasangannya di B.'); return; }
      if (!catat) { catat = true; poin(s.id, s.judul, ok); }
      umpan(U, ok, ok ? 'Tepat.' : 'Belum lengkap.', ok ? q.a || `Ada ${kunci.length} pasangan.` : [benar && `${benar} pasangan sudah tepat.`, m.length && `${m.length} tidak sesuai (merah).`, tukar && 'Periksa arahnya: baca dari A ke B.', kurang && `Masih kurang ${kurang}.`].filter(Boolean).join(' ')); };
    $('[data-j]', el).onclick = () => { if (q.koleksi) { st.buka = true; segar(); umpan(U, 'info', `Ada ${q.B.length ** q.A.length} fungsi.`, q.a || ''); return; } st.P = (q.contoh || kunci).map(p => [...p]); st.salah = null; st.pilih = -1; segar(); umpan(U, 'info', 'Jawaban.', q.a || `Ada ${kunci.length} pasangan.`); };
    $('[data-u]', el).onclick = () => { st.P = q.koleksi ? [] : (q.awal || []).map(p => [...p]); st.salah = null; st.pilih = -1; U.hidden = true; segar(); };
    pilih(0);
  },
  /* MESIN: aturan rahasia f(x) = a·x + b. Kelas memasukkan x, mengamati hasilnya, lalu menebak aturannya. s.tingkat = [[nama, aturan()], ...] */
  mesin(s, el) {
    el.innerHTML = kpl(s) + `<div class="gk ms"><div class="kartu layar"><svg viewBox="0 0 560 360" role="img" aria-label="Mesin fungsi"><path d="M100 18h120l-30 64h-60z" fill="var(--gold)"/><text x="160" y="52" text-anchor="middle" style="font:800 22px var(--fd)" fill="#1b2430">x masuk</text><rect x="50" y="82" width="390" height="176" rx="26" fill="var(--acc)"/><rect x="80" y="110" width="270" height="74" rx="14" fill="var(--card)"/><text class="aturan" x="215" y="158" text-anchor="middle" style="font:800 30px var(--fd)" fill="var(--ink)"></text><g class="gir"><circle cx="395" cy="140" r="26" fill="none" stroke="var(--gold)" stroke-width="12" stroke-dasharray="8 6"/></g><g class="gir g2"><circle cx="392" cy="208" r="17" fill="none" stroke="var(--accw)" stroke-width="9" stroke-dasharray="5 5"/></g><text class="stt" x="215" y="226" text-anchor="middle" style="font:700 19px var(--f)" fill="var(--on)">Siap</text><path d="M440 200l92 62v40l-92-52z" fill="var(--acc)" opacity=".75"/><text x="488" y="340" text-anchor="middle" style="font:800 20px var(--fd)" fill="var(--soft)">f(x) keluar</text>
      <g class="bl bi"><circle r="28" fill="var(--card)" stroke="var(--gold)" stroke-width="5"/><text y="9" text-anchor="middle" style="font:800 25px var(--fd)" fill="var(--ink)"></text></g><g class="bl bo"><circle r="30" fill="var(--gold)" stroke="var(--card)" stroke-width="4"/><text y="9" text-anchor="middle" style="font:800 25px var(--fd)" fill="#1b2430"></text></g></svg></div>
      <div class="sisi"><p class="lead">${s.soal}</p><div class="aksi"><span class="hitung"><button type="button" class="btn o s" data-d="-1" aria-label="Kurangi x">−</button><output class="mx">1</output><button type="button" class="btn o s" data-d="1" aria-label="Tambah x">+</button></span><button type="button" class="btn" data-go>Masukkan x</button></div>
      <div class="kartu"><table class="tb-m"><thead><tr><th scope="col">x</th><th scope="col">f(x)</th></tr></thead><tbody></tbody></table></div><div class="aksi"><div class="chips" role="group" aria-label="Tingkat">${s.tingkat.map((t, i) => `<button type="button" class="chip" data-t="${i}" aria-pressed="${!i}">${t[0]}</button>`).join('')}</div></div><div class="aksi"><button type="button" class="btn o" data-b>Tampilkan aturan</button><button type="button" class="btn o" data-n>Aturan baru</button></div></div></div>`;
    const svg = $('svg', el), sx = $('.mx', el); let x = 1, lv = 0, m, data, buka, sibuk = false;
    const letak = (c, px, py, o) => { const e = $(c, svg); e.style.transform = `translate(${px}px,${py}px)`; e.style.opacity = o; };
    const teks = () => `f(x) = ${m.a === 1 ? '' : m.a}x${m.b > 0 ? ' + ' + m.b : m.b < 0 ? ' − ' + -m.b : ''}`;
    const segar = () => { $('.aturan', svg).textContent = buka ? teks() : 'f(x) = ?'; sx.textContent = tanda(x); $('[data-b]', el).textContent = buka ? 'Sembunyikan aturan' : 'Tampilkan aturan';
      $('.tb-m tbody', el).innerHTML = data.length ? data.map(([u, v]) => `<tr><td>${tanda(u)}</td><td><b>${tanda(v)}</b></td></tr>`).join('') : '<tr><td colspan="2" class="soft">Belum ada x yang dimasukkan</td></tr>'; };
    const baru = () => { m = s.tingkat[lv][1](); data = []; buka = false; $('.stt', svg).textContent = 'Aturan baru siap'; letak('.bi', 160, -40, 0); letak('.bo', 470, 250, 0); segar(); };
    const tunggu = ms => new Promise(r => setTimeout(r, DIAM.matches ? 0 : ms));
    $('[data-go]', el).onclick = async () => { if (sibuk) return; sibuk = true; const v = x, y = m.a * v + m.b; $('.bi text', svg).textContent = tanda(v); $('.bo text', svg).textContent = tanda(y);
      letak('.bo', 470, 250, 0); $('.bi', svg).classList.add('cepat'); letak('.bi', 160, -40, 1); await tunggu(30); $('.bi', svg).classList.remove('cepat'); letak('.bi', 160, 110, 1); await tunggu(650); letak('.bi', 160, 110, 0);
      $('.stt', svg).textContent = 'Menghitung …'; svg.classList.add('jalan'); await tunggu(700); svg.classList.remove('jalan'); letak('.bo', 488, 290, 1);
      $('.stt', svg).textContent = `x = ${tanda(v)} menghasilkan ${tanda(y)}`; if (!data.some(p => p[0] === v)) { data.push([v, y]); data.sort((p, q) => p[0] - q[0]); if (data.length > 7) data.shift(); } segar(); sibuk = false; };
    $$('[data-d]', el).forEach(b => b.onclick = () => { x = Math.max(-5, Math.min(20, x + +b.dataset.d)); segar(); });
    $$('[data-t]', el).forEach(b => b.onclick = () => { lv = +b.dataset.t; $$('[data-t]', el).forEach(c => c.setAttribute('aria-pressed', c === b)); baru(); });
    $('[data-b]', el).onclick = () => { buka = !buka; segar(); }; $('[data-n]', el).onclick = baru; baru();
  },
  /* KELOMPOKKAN: satu kartu tampil besar, kelas memilih wadahnya. s.wadah = [nama, nama], s.kartu = [{t, w: 0 atau 1, a: alasan}] */
  kelompokkan(s, el) {
    el.innerHTML = kpl(s) + `<p class="lead">${s.soal}</p><div class="kbesar" aria-live="polite"></div><div class="grid2 wd">${s.wadah.map((n, i) => `<div class="kartu"><button type="button" class="btn" data-w="${i}">${n}</button><ul></ul></div>`).join('')}</div><div class="umpan" hidden aria-live="polite"></div><div class="aksi"><button type="button" class="btn o" data-u>↺ Ulangi</button></div>`;
    const B = $('.kbesar', el), U = $('.umpan', el), bt = $$('[data-w]', el); let d, k;
    const g = () => { B.innerHTML = k < d.length ? `<small class="soft">Kartu ${k + 1} dari ${d.length}</small><b>${d[k].t}</b>` : '<b>Selesai</b>'; bt.forEach(b => b.disabled = k >= d.length); };
    const mulai = () => { d = acak(s.kartu); k = 0; $$('ul', el).forEach(x => x.innerHTML = ''); U.hidden = true; g(); };
    bt.forEach(b => b.onclick = () => { const c = d[k], ok = +b.dataset.w === c.w; poin(s.id, s.judul, ok); $$('ul', el)[c.w].insertAdjacentHTML('beforeend', `<li>${c.t}</li>`); umpan(U, ok, ok ? 'Tepat.' : `Masuk ke "${s.wadah[c.w]}".`, c.a); k++; g(); });
    $('[data-u]', el).onclick = mulai; mulai();
  }
};
