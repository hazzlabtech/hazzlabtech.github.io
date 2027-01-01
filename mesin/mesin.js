/* @file: mesin/mesin.js. SATU MESIN UNTUK SEMUA MATERI. Dimuat paling akhir, sesudah gambar.js dan isi.js.
   Membaca CONFIG, SLIDES, BANK (wajib) dan LKPD (boleh tidak ada) dari isi.js, lalu menampilkan slidenya.
   Perbaikan di file ini langsung berlaku untuk semua materi. Tipe slide baru: tambahkan satu fungsi di RENDER. */
"use strict";
/* ---------- isi.js salah ketik? Tampilkan petunjuk, jangan halaman kosong. ---------- */
(() => { let ada = false; try { ada = !!(CONFIG && SLIDES.length && BANK); } catch (e) { /* isi.js gagal dibaca */ }
  if (ada) return;
  document.body.insertAdjacentHTML('afterbegin', '<div style="max-width:44em;margin:10vh auto;padding:1em"><h1>Isi materi belum terbaca</h1><p style="margin-top:1em">Biasanya ada tanda koma, kutip, atau kurung yang kurang di <b>isi.js</b>. Tekan F12, buka tab Console, lalu lihat nomor baris yang ditulis merah.</p></div>');
  throw new Error('isi.js belum terbaca');
})();
/* ---------- Kerangka halaman: baris atas, panggung slide, navigasi, daftar slide, Panel guru ---------- */
document.body.insertAdjacentHTML('afterbegin', `
<div id="app">
  <header class="top">
    <a class="btn s" id="b-rumah" href="../">← Beranda</a>
    <span class="brand" id="brand"></span>
  <div class="jam" id="jam" role="group" aria-label="Waktu pelajaran">
    <button class="btn s" id="b-jam" aria-label="Mulai atau jeda jam pelajaran (tombol J)">Mulai jam</button>
    <span class="jam-sisa" id="jam-sisa" role="timer">00:00</span>
    <span class="jam-ket soft" id="jam-ket"></span>
    <span class="cw" id="jam-slide" title="Rencana waktu slide ini"></span>
    <span class="cw" id="jam-jadwal"></span>
  </div>
    <div class="tools">
      <div class="hud" aria-label="Poin"><span title="Poin XP">⭐ <b id="xp">0</b> XP</span><span title="Benar beruntun">🔥 <b id="str">0</b></span></div>
      <a class="btn s" id="b-akhiri" href="#" hidden style="text-decoration:none" aria-label="Akhiri pertemuan" title="Simpan dan akhiri pertemuan">✓ Akhiri</a>
      <button class="btn s" id="b-menu" aria-label="Daftar slide">☰<span class="lbl"> Slide</span></button>
      <button class="btn s" id="b-guru" aria-label="Panel guru">🎓<span class="lbl"> Guru</span></button>
      <button class="btn s" id="b-tema" aria-label="Ganti tema terang atau gelap">◐</button>
      <button class="btn s" id="b-penuh" aria-label="Layar penuh">⤢</button>
    </div>
  </header>
  <div class="bar" role="group" aria-label="Tahap pelajaran" id="pb"><b id="mk" aria-hidden="true" hidden></b></div>
  <main id="stage" tabindex="-1"></main>
  <footer class="nav">
    <button class="btn o" id="b-prev" aria-label="Slide sebelumnya">←<span class="lbl"> Kembali</span></button>
    <span class="soft" id="cnt" style="margin:0 auto;font-variant-numeric:tabular-nums"></span>
    <button class="btn" id="b-next" aria-label="Slide berikutnya"><span class="lbl">Lanjut </span>→</button>
  </footer>
</div>

<dialog id="dm" aria-labelledby="dmt"><div class="dh"><h2 id="dmt">Daftar slide</h2><span class="soft" id="mt"></span><button class="btn o s" data-x>Tutup ✕</button></div><div class="menu" id="mg"></div></dialog>

<dialog id="dg" aria-labelledby="dgt">
  <div class="dh"><h2 id="dgt">Panel guru</h2><button class="btn o s" data-x>Tutup ✕</button></div>
  <div class="tabs" role="tablist"><button class="chip" role="tab" data-tab="alat" aria-selected="true">Alat kelas</button><button class="chip" role="tab" data-tab="cat" aria-selected="false">Catatan slide</button><button class="chip" role="tab" data-tab="wkt" aria-selected="false">Rencana waktu</button><button class="chip" role="tab" data-tab="mdl" aria-selected="false" id="t-mdl" hidden>Model dan diferensiasi</button><button class="chip" role="tab" data-tab="pkt" aria-selected="false">Generator paket soal</button></div>
  <section data-p="alat" style="display:grid;gap:12px">
    <label><input type="checkbox" id="o-kunci"> <b>Tampilkan kunci jawaban.</b> <span class="soft">Matikan sebelum siswa mengerjakan.</span></label>
    <label>Tampilan jenjang <select id="o-jenjang"><option value="sd">SD</option><option value="mts">MTs</option><option value="sma">SMA/SMK</option></select></label>
    <div class="aksi" id="w-lkpd" hidden><button class="btn" id="b-lkpd">Cetak LKPD</button><span class="soft">Pilih kertas A4. Kunci tidak ikut tercetak.</span></div>
    <div class="aksi"><button class="btn" id="b-ke-alat">Undian, regu, dan waktu</button><a class="btn o" href="../kartu.html" target="_blank" rel="noopener" style="text-decoration:none">Cetak kartu A-B-C-D</a></div>
    <div class="kartu"><h3>⏱ Jam pelajaran</h3>
      <p class="soft">Jam di atas layar menghitung mundur dari total alokasi dan membandingkannya dengan rencana tiap slide (lihat tab Rencana waktu). Pintasan: tombol J.</p>
      <div class="aksi" style="margin-top:8px"><button class="btn o" id="b-jam-reset">Atur ulang jam</button><span class="soft" id="st-jam" aria-live="polite"></span></div></div>
    <div class="aksi"><button class="btn o" id="b-reset">Hapus semua poin siswa</button><span class="soft" id="st-reset" aria-live="polite"></span></div>
  </section>
  <section data-p="cat" hidden><p class="eb" id="cat-meta"></p><p id="cat-isi" class="lead"></p><p class="soft" id="kisi" style="margin-top:1em"></p></section>
  <section data-p="wkt" hidden><p class="soft" id="wkt-ket" aria-live="polite"></p><div style="overflow-x:auto"><table id="wkt-tab"></table></div></section>
  <section data-p="mdl" hidden><div id="mdl-isi"></div></section>
  <section data-p="pkt" hidden>
    <p class="soft">Buat paket soal acak berjenjang dari bank soal. Soal hitungan memakai angka baru setiap kali dibuat.</p>
    <div class="aksi" style="margin:10px 0">
      <label>Level 1 <input type="number" id="j1" min="0" max="20" value="4" style="width:5em"></label>
      <label>Level 2 <input type="number" id="j2" min="0" max="20" value="4" style="width:5em"></label>
      <label>Level 3 <input type="number" id="j3" min="0" max="20" value="3" style="width:5em"></label>
      <label id="w-j4" hidden>Pengayaan <input type="number" id="j4" min="0" max="20" value="0" style="width:5em"></label>
      <label><input type="checkbox" id="o-bahas" checked> Pembahasan</label>
      <button class="btn" id="b-paket">Buat paket</button><button class="btn o" id="b-salin" disabled>Salin teks</button></div>
    <p class="soft" id="st-paket" aria-live="polite"></p><ol class="pkt" id="paket-out"></ol><textarea id="paket-teks" rows="8" style="width:100%" readonly hidden aria-label="Teks paket soal"></textarea>
  </section>
</dialog>
<p class="sr" id="live" aria-live="polite"></p>
<section id="lkpd"></section>`);

/*PURE-START*/
const R = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a, P = a => a[R(0, a.length - 1)];
const acak = a => { const x = [...a]; for (let i = x.length - 1; i > 0; i--) { const j = R(0, i); [x[i], x[j]] = [x[j], x[i]]; } return x; };
const fmt = n => String(Number(n.toFixed(2))).replace('.', ',');
function buatSoal(it) {
  const m = { id: it.id, level: it.level, kognitif: it.kognitif, tp: it.tp, indikator: it.indikator };
  if (it.tipe === 'gen') {
    const g = it.gen(), pakai = new Set([g.jawab]), sl = [];
    const sah = n => Number.isInteger(n) && !pakai.has(n) && (!(g.positif || CONFIG.positif) || n > 0);
    g.salah.forEach(([n]) => { if (sah(n) && sl.length < 3) { pakai.add(n); sl.push(n); } });
    for (let k = 1; sl.length < 3 && k < 60; k++) [g.jawab + k, g.jawab - k].forEach(n => { if (sl.length < 3 && sah(n)) { pakai.add(n); sl.push(n); } });
    const o = acak([g.jawab, ...sl]);
    return { ...m, tipe: 'pg', soal: g.soal, opsi: o.map(n => `${tanda(n)} ${g.satuan || ''}`.trim()), kunci: o.indexOf(g.jawab), pembahasan: langkahHTML(g.langkah), gambar: g.gambar, mentah: g };
  }
  if (it.tipe === 'bs') return { ...m, tipe: 'bs', soal: it.soal, opsi: ['Benar', 'Salah'], kunci: it.kunci ? 0 : 1, pembahasan: it.pembahasan || '' };
  const u = acak(it.opsi.map((_, i) => i));
  return { ...m, tipe: 'pg', soal: it.soal, gambar: it.gambar, opsi: u.map(i => it.opsi[i]), kunci: u.indexOf(it.kunci), pembahasan: it.pembahasan || '' };
}
function paket(jml) {
  const out = [];
  [1, 2, 3, 4].forEach(l => {
    const n = jml[l] || 0, pool = BANK.filter(b => b.level === l), gen = pool.filter(b => b.tipe === 'gen'), h = [];
    const inti = acak(pool.filter(b => b.inti)).slice(0, 1);
    [...inti, ...acak(pool.filter(b => !inti.includes(b)))].forEach(b => { if (h.length < n) h.push(buatSoal(b)); });
    for (let i = 0; h.length < n && gen.length; i++) h.push(buatSoal(gen[i % gen.length]));
    out.push(...acak(h));
  });
  return out;
}
const bacaAngka = t => { const r = String(t).replace(/[−–]/g, '-').replace(/\s/g, '').replace(',', '.'); return /^-?\d+(\.\d+)?$/.test(r) ? Number(r) : null; };
/*PURE-END*/

const $ = (q, e = document) => e.querySelector(q), $$ = (q, e = document) => [...e.querySelectorAll(q)];
const polos = h => { const d = document.createElement('div'); d.innerHTML = String(h).replace(/<br\s*\/?>/gi, '\n'); return d.textContent.trim(); };
const HURUF = 'ABCDEFG', TIM = new Set();
const S = { xp: 0, streak: 0, badges: [], skor: {}, rating: {}, salah: [], aktif: 0 };
const say = m => { $('#live').textContent = m; };
function toast(m) { const t = document.createElement('div'); t.className = 'toast'; t.textContent = m; document.body.append(t); setTimeout(() => t.remove(), 2600); }
function hud() { $('#xp').textContent = S.xp; $('#str').textContent = S.streak; }
function poin(id, judul, ok) {
  const k = S.skor[id] || (S.skor[id] = { judul, benar: 0, total: 0 }); k.total++;
  if (ok) { k.benar++; S.xp += 10 + Math.min(S.streak, 5) * 2; S.streak++; } else S.streak = 0;
  [[S.streak >= 3, '🔥 3 benar beruntun'], [S.streak >= 5, '⚡ 5 benar beruntun'], [S.xp >= 100, '🏆 100 XP']].forEach(([c, t]) => { if (c && !S.badges.includes(t)) { S.badges.push(t); toast('Lencana baru: ' + t); say('Lencana baru: ' + t); } });
  hud();
}
function umpan(el, t, judul, pesan) { el.className = 'umpan ' + (t === true ? 'ok' : t === false ? 'no' : ''); el.innerHTML = `<b>${judul}</b> ${pesan || ''}`; el.hidden = false; }
const esc = t => { const d = document.createElement('div'); d.textContent = String(t); return d.innerHTML; };
function catatSalah(sumber, soal, jawab, benar, alasan) {          // bahan slide Tinjau kesalahan
  if (S.salah.length >= 40 || S.salah.some(x => x.soal === soal && String(x.jawab) === String(jawab))) return;
  S.salah.push({ sumber, soal, jawab, benar, alasan });
}
const kpl = s =>  `<div class="kepala"><p class="eb">${s.label || ''}</p><h2>${s.judul}</h2></div>`;
const tombol = (h, c = 'opsi') => { const b = document.createElement('button'); b.type = 'button'; b.className = c; b.innerHTML = `<span>${h}</span>`; return b; };

function pilihan(w, q, cb) {
  w.innerHTML = `<div class="opsis">${q.opsi.map((o, i) => `<button type="button" class="opsi" data-i="${i}"${i === q.kunci ? ' data-benar' : ''}><b class="hrf">${q.tipe === 'bs' ? o[0] : HURUF[i]}</b><span>${o}</span></button>`).join('')}</div><div class="umpan" hidden aria-live="polite"></div>`;
  const bt = $$('.opsi', w), u = $('.umpan', w);
  bt.forEach(b => b.onclick = () => {
    const ok = +b.dataset.i === q.kunci; bt.forEach(t => t.disabled = true); bt[q.kunci].classList.add('benar'); if (!ok) b.classList.add('salah');
    umpan(u, ok, ok ? 'Benar.' : 'Belum tepat.', (ok ? '' : `Jawaban: <b>${q.tipe === 'bs' ? q.opsi[q.kunci] : HURUF[q.kunci] + '. ' + q.opsi[q.kunci]}</b>. `) + (q.pembahasan || '')); if (cb) cb(ok, +b.dataset.i);
  });
}
function timer(el, total) {
  const g = $('.ring', el), b = $('[data-t=mulai]', el), u = $('[data-t=ulang]', el); let sisa = total, id = null;
  const tampil = () => { g.textContent = String(Math.floor(sisa / 60)).padStart(2, '0') + ':' + String(sisa % 60).padStart(2, '0'); g.classList.toggle('habis', sisa === 0); };
  const stop = () => { clearInterval(id); TIM.delete(id); id = null; };
  b.onclick = () => { if (id) { stop(); b.textContent = 'Lanjutkan'; return; } if (!sisa) return; b.textContent = 'Jeda';
    id = setInterval(() => { sisa--; tampil(); if (sisa <= 0) { stop(); b.textContent = 'Waktu habis'; say('Waktu habis. Bandingkan idemu dengan teman sebelah.'); } }, 1000); TIM.add(id); };
  u.onclick = () => { stop(); sisa = total; b.textContent = 'Mulai'; tampil(); }; tampil();
}
const TIMER_HTML = '<div class="aksi"><span class="ring" role="timer"></span><button class="btn" data-t="mulai">Mulai</button><button class="btn o" data-t="ulang">Ulang</button></div>';
function bukaBertahap(root, item, btnMaju, btnUlang, label, awal = 0) {
  let k = awal; const it = $$(item, root);
  const g = () => { it.forEach((x, i) => x.hidden = i >= k); btnMaju.disabled = k >= it.length; btnMaju.textContent = k >= it.length ? 'Semua sudah tampil' : label; }; 
  btnMaju.onclick = () => { if (k < it.length) { k++; g(); } }; if (btnUlang) btnUlang.onclick = () => { k = awal; g(); }; g();
}

/* ---------- Menggeser benda pada bidang berpetak: mouse, sentuhan, atau tombol panah ---------- */
function seret(t, svg, u, ambil, geser) {
  let p = null; t.setAttribute('data-geser', ''); t.setAttribute('role', 'button'); t.setAttribute('tabindex', '0');
  t.addEventListener('pointerdown', e => { if (e.button !== 0) return; e.preventDefault(); t.focus({ preventScroll: true }); p = { x: e.clientX, y: e.clientY, s: svg.getScreenCTM().a * u, w: ambil() }; t.setPointerCapture(e.pointerId); t.classList.add('pegang'); });
  t.addEventListener('pointermove', e => { if (p) geser(p.w[0] + Math.round((e.clientX - p.x) / p.s), p.w[1] - Math.round((e.clientY - p.y) / p.s)); });
  t.addEventListener('lostpointercapture', () => { p = null; t.classList.remove('pegang'); });
  t.addEventListener('keydown', e => { const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (d) { e.preventDefault(); const w = ambil(); geser(w[0] + d[0], w[1] + d[1]); } });
}
const jepit = (v, r, s) => Math.max(r, Math.min(s, v));
/* ---------- Pas layar: bila isi slide lebih tinggi dari layar, huruf slide itu dikecilkan bertahap ---------- */
function pasLayar() {
  const st = $('#stage'), el = $$('.slide', st)[S.aktif]; if (!el) return; el.style.fontSize = ''; if (innerWidth <= 900) return;
  const besar = { materi: 1.1, variasi: 1.12, konsep: 1.2, urutkan: 1.15, pasangkan: 1.2, kuis: 1.25, latihan: 1.25, penentu: 1.25, lengkapi: 1.2, ingat: 1.2, juara: 1.2, mesin: 1.1, tinjau: 1.2, refleksi: 1.2, rekap: 1.25, 'benar-salah': 1.1 }[el.dataset.tipe] || 1;
  const lebih = () => [st, el, ...$$('.sisi,.layar,.flip,.penuh,.jk,.cara', el)].some(x => x.clientHeight && x.scrollHeight > x.clientHeight + 2);
  let f = besar; el.style.fontSize = f + 'em'; while (f > .84 && lebih()) { f -= .03; el.style.fontSize = f + 'em'; }
}
let pasNanti = 0; const jadwalPas = () => { cancelAnimationFrame(pasNanti); pasNanti = requestAnimationFrame(pasLayar); };
new MutationObserver(jadwalPas).observe($('#stage'), { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden'] });
addEventListener('resize', jadwalPas); document.fonts?.ready.then(jadwalPas);


/* ---------- Gelas ilmu: isi 0 sampai 1. isiGelas() mengubah tinggi airnya. ---------- */
let NGELAS = 0;
function gelas(isi = 0) { const id = 'gl' + (++NGELAS);
  return `<svg class="gelas" viewBox="0 0 120 160" aria-hidden="true"><defs><clipPath id="${id}"><path d="M16 12H104L94 146Q93 152 87 152H33Q27 152 26 146Z"/></clipPath></defs><g clip-path="url(#${id})"><rect width="120" height="160" fill="var(--accw)" opacity=".5"/><g class="air" style="transform:translateY(${152 - 128 * isi}px)"><path class="ombak" d="M0 4q15 -8 30 0t30 0t30 0t30 0t30 0t30 0V170H0Z" fill="#2f9fd0"/></g></g><path d="M16 12H104L94 146Q93 152 87 152H33Q27 152 26 146Z" fill="none" stroke="var(--ink)" stroke-width="4" stroke-linejoin="round"/><path d="M30 30L37 120" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".55"/></svg>`; }
const isiGelas = (w, isi) => { $('.air', w).style.transform = `translateY(${152 - 128 * isi}px)`; };
/* ---------- Tiga jalur belajar (diferensiasi menurut kesiapan). Jumlah siswa diingat per kelas, tanpa nama. ---------- */
const JALUR = [{ n: 'Mengisi', b: '0 atau 1 benar', isi: .2 }, { n: 'Menambah', b: '2 benar', isi: .55 }, { n: 'Berbagi', b: '3 benar', isi: .9 }];
const kunciJalur = () => `papan-jalur:${new URLSearchParams(location.search).get('kelas')}:${CONFIG.id}`;
const bacaJalur = () => { try { const a = JSON.parse(localStorage.getItem(kunciJalur())); return location.search.includes('kelas=') && Array.isArray(a) && a.length === 3 ? a : [0, 0, 0]; } catch (e) { return [0, 0, 0]; } };
const simpanJalur = () => { if (!location.search.includes('kelas=')) return; try { localStorage.setItem(kunciJalur(), JSON.stringify(S.jalur)); } catch (e) { /* penyimpanan diblokir */ } };
const DIAM = matchMedia('(prefers-reduced-motion: reduce)');
/* Pewaktu adegan: semua jadwal lama dibatalkan saat adegan berpindah langkah. */
function pewaktu() { let a = []; return { nanti(f, ms) { if (DIAM.matches) { f(); return; } const id = setTimeout(f, ms); a.push(id); TIM.add(id); }, batal() { a.forEach(clearTimeout); a = []; } }; }


/* ---------- Model pembelajaran: CONFIG.model = 'discovery' | 'pbl' | 'pjbl' | 'langsung'. Pilih yang cocok dengan alur slidenya. ----------
   Tiap sintaks: [nama, kegiatan, f(slide, indeks) yang memilih slide]. Nomor slide di Panel guru dihitung otomatis dari SLIDES. */
const MAIN_ = (s, i) => s.tipe === 'kelompokkan' && !SLIDES.slice(0, i).some(x => x.p === s.p && x.tipe === 'konsep');   // mengelompokkan sebelum konsep = eksplorasi
const TP_ = (...t) => s => t.includes(s.tipe), AWAL_ = s => s.tipe === 'ingat' && s.n === 'Ingat', AKHIR_ = s => s.tipe === 'refleksi' || (s.tipe === 'ingat' && s.n !== 'Ingat');
const UMUM_ = ['judul', 'materi', 'cek', 'cerita', 'ingat', 'jembatan', 'konsep', 'flipcard', 'langkah', 'lengkapi', 'variasi', 'tinjau', 'benar-salah', 'pasangkan', 'kelompokkan', 'urutkan', 'pilah', 'penentu', 'jalur', 'juara', 'diskusi', 'karya', 'lkpd', 'kuis', 'refleksi', 'rekap', 'praktik', 'latihan'];
const ALAT_ = (s, i) => !UMUM_.includes(s.tipe) || MAIN_(s, i), LANJUT_ = (s, i) => s.tipe === 'praktik' && SLIDES.slice(0, i).some(x => x.p === s.p && x.tipe === 'penentu');
const MODEL = {
  discovery: { n: 'Discovery Learning', arti: 'amati, coba, lalu temukan sendiri aturannya', s: [
    ['Stimulasi', 'Murid mengamati kejadian sehari-hari atau mengingat pelajaran sebelumnya. Guru belum menjelaskan rumus.', s => TP_('cerita', 'jembatan')(s) || AWAL_(s)],
    ['Identifikasi masalah', 'Murid menulis dugaan atas pertanyaan di akhir cerita atau di awal eksplorasi.', (s, i) => TP_('cerita')(s) || ALAT_(s, i)],
    ['Pengumpulan data', 'Murid mencoba lewat alat di layar dan mencatat hasilnya di buku.', ALAT_],
    ['Pengolahan data', 'Murid mencari pola dari catatannya, lalu membandingkan dengan bagian Temuan.', ALAT_],
    ['Pembuktian', 'Temuan murid dicocokkan dengan konsep dan istilah yang tepat.', TP_('konsep', 'flipcard')],
    ['Generalisasi', 'Murid memakai aturan yang ditemukan pada soal lain, sesuai jalurnya.', (s, i) => TP_('langkah', 'lengkapi', 'variasi', 'tinjau', 'benar-salah', 'pasangkan', 'kelompokkan', 'penentu', 'jalur', 'juara', 'diskusi', 'karya', 'lkpd')(s) && !MAIN_(s, i)]] },
  pbl: { n: 'Problem-Based Learning', arti: 'berangkat dari masalah nyata, lalu cari jalan keluarnya', s: [
    ['Orientasi pada masalah', 'Murid membaca kasus, lalu menulis dugaan penyebab dan jalan keluarnya.', TP_('cerita')],
    ['Mengorganisasi murid untuk belajar', 'Murid mengetahui jalurnya dari cek awal dan mengumpulkan bekal konsep untuk membahas kasus.', TP_('cek', 'konsep')],
    ['Membimbing penyelidikan', 'Murid memilah contoh, menguji dugaan, dan memberi alasan. Guru berkeliling dan bertanya balik.', (s, i) => TP_('pilah', 'benar-salah', 'urutkan')(s) || ALAT_(s, i) || (s.tipe === 'diskusi' && s.n !== 'Nambahi')],
    ['Mengembangkan dan menyajikan hasil', 'Murid mengerjakan solusi, lalu menyampaikan atau mencocokkan hasilnya.', s => TP_('praktik', 'jalur', 'juara', 'karya')(s) || (s.tipe === 'diskusi' && s.n === 'Nambahi')],
    ['Menganalisis dan mengevaluasi', 'Kelas memeriksa pemahaman, lalu kembali ke kasus awal: apakah jalan keluarnya sudah tepat?', s => s.tipe === 'penentu' || AKHIR_(s)]] },
  pjbl: { n: 'Project-Based Learning', arti: 'belajar sambil membuat karya', s: [
    ['Pertanyaan mendasar', 'Murid membandingkan contoh karya dan menemukan apa yang membuatnya berhasil.', TP_('cerita')],
    ['Merancang proyek', 'Murid mempelajari langkah perancangan dan menentukan tujuan serta sasaran karyanya.', TP_('konsep', 'urutkan', 'pilah')],
    ['Menyusun jadwal', 'Guru menyampaikan batas waktu tiap langkah praktik sebelum murid mulai.', TP_('praktik')],
    ['Memantau kemajuan', 'Murid membuat karya. Guru berkeliling dan memeriksa kemajuannya.', TP_('praktik')],
    ['Menguji hasil', 'Karya dan pemahaman murid diperiksa.', TP_('penentu', 'jalur', 'benar-salah', 'karya')],
    ['Mengevaluasi pengalaman', 'Murid menulis apa yang berhasil dan apa yang akan diperbaiki.', AKHIR_]] },
  langsung: { n: 'Pembelajaran Langsung', arti: 'lihat contoh, berlatih bersama, lalu kerjakan sendiri', s: [
    ['Menyampaikan tujuan dan menyiapkan murid', 'Guru membacakan tujuan dan mengaitkannya dengan cerita atau pelajaran sebelumnya.', s => s.id === 'tujuan' || s.tipe === 'cerita' || AWAL_(s)],
    ['Mendemonstrasikan', 'Guru menjelaskan konsep dan menjalankan contoh langkah demi langkah.', s => TP_('konsep', 'jalanmodul', 'terjemah')(s)],
    ['Membimbing latihan', 'Murid berlatih mengikuti langkah di layar. Guru berkeliling.', (s, i) => TP_('benar-salah', 'pilah', 'telusur')(s) || (s.tipe === 'praktik' && !LANJUT_(s, i))],
    ['Mengecek pemahaman', 'Jawaban kartu A-B-C-D menentukan lanjut atau diulas dulu.', TP_('penentu')],
    ['Latihan lanjutan', 'Murid mengerjakan sendiri sesuai jalurnya.', (s, i) => TP_('jalur', 'juara', 'karya')(s) || LANJUT_(s, i)]] } };
const ADA_JALUR = SLIDES.some(s => s.tipe === 'jalur');
function isiModel() {
  const m = MODEL[CONFIG.model]; $('#t-mdl').hidden = !m; if (!m) return;
  const tombol = f => { const a = {}; SLIDES.forEach((s, i) => { if (s.p && f(s, i)) (a[s.p] = a[s.p] || []).push(i); }); const k = Object.keys(a);
    return k.length ? k.map(p => `<div class="mdl-p">${CONFIG.pertemuan > 1 ? `<small>P${p}</small> ` : ''}${a[p].map(i => `<button type="button" class="btn o s" data-ke="${i}" title="${esc(polos(SLIDES[i].judul || ''))}">${i + 1}</button>`).join(' ')}</div>`).join('') : '<span class="soft">Tidak ada slide khusus</span>'; };
  const produk = s => /diferensiasi produk/i.test(s.catatan || '');
  const dif = [['Asesmen awal', 'Hasil cek awal menempatkan murid di jalur ' + JALUR.map(j => `<b>${j.n}</b> (${j.b})`).join(', ') + '. Jalur bukan label tetap; murid pindah begitu siap.', TP_('cek')],
    ['Proses', 'Tujuannya sama, titik mulai dan bantuannya berbeda di latihan bertingkat. Dampingi dulu kelompok Mengisi.', TP_('jalur')],
    ['Keputusan di tengah pelajaran', 'Jawaban kartu A-B-C-D menunjukkan apakah kelas siap lanjut atau perlu ulasan.', TP_('penentu')],
    SLIDES.some(produk) ? ['Produk', 'Kelompok memilih bentuk karyanya sesuai minat; kriteria penilaiannya sama.', produk] : ['Produk', 'Slide materi ini belum menyediakan pilihan bentuk karya. Bila perlu, guru dapat memberi pilihan sendiri, misalnya poster, penjelasan lisan, atau soal buatan murid.', null]];
  const baris = (a, no) => `<tr><td>${no ? no + '. ' : ''}<b>${a[0]}</b></td><td>${a[1]}</td><td>${a[2] ? tombol(a[2]) : '<span class="soft">Belum ada</span>'}</td></tr>`;
  const tabel = (h, r) => `<div style="overflow-x:auto"><table class="mdl-t"><thead><tr><th>${h}</th><th>Kegiatan</th><th>Nomor slide</th></tr></thead><tbody>${r}</tbody></table></div>`;
  $('#mdl-isi').innerHTML = `<p><b>${m.n}</b>: ${m.arti}. Ketuk nomor untuk membuka slidenya.</p>${tabel('Sintaks', m.s.map((a, i) => baris(a, i + 1)).join(''))}${ADA_JALUR ? `<h3 style="margin:1em 0 .3em">Pembelajaran berdiferensiasi (menurut kesiapan dan pilihan karya)</h3>${tabel('Bagian', dif.map(a => baris(a)).join(''))}` : ''}`;
}

/* ---------- Bank soal dari spreadsheet: ID yang sama menggantikan soal bawaan, ID baru menambah, Aktif = tidak mematikan ---------- */
const SHEET_SOAL = Sheet.untuk(CONFIG.id);
SHEET_SOAL.latihan.forEach(b => { const i = BANK.findIndex(x => x.id === b.id); if (i < 0) BANK.push(b); else BANK[i] = { ...BANK[i], ...b }; });
for (let i = BANK.length - 1; i >= 0; i--) if (SHEET_SOAL.mati.includes(BANK[i].id) && BANK.length > 1) BANK.splice(i, 1);
const DIPAKAI = new Set(SLIDES.filter(s => s.tipe === 'penentu').flatMap(s => s.soal.map(q => q.id)));   // soal penentu yang sudah punya slide

const RENDER = {
  ...TIPE_KELAS, ...(typeof TIPE_RELASI === 'undefined' ? {} : TIPE_RELASI), ...(typeof TIPE_STAT === 'undefined' ? {} : TIPE_STAT), ...(typeof TIPE_TRANS === 'undefined' ? {} : TIPE_TRANS), ...(typeof TIPE_KONG === 'undefined' ? {} : TIPE_KONG), ...(typeof TIPE_RUANG === 'undefined' ? {} : TIPE_RUANG), ...(typeof TIPE_SPLDV === 'undefined' ? {} : TIPE_SPLDV), ...(typeof TIPE_DATAR === 'undefined' ? {} : TIPE_DATAR), ...(typeof TIPE_LING === 'undefined' ? {} : TIPE_LING), ...(typeof TIPE_PELUANG === 'undefined' ? {} : TIPE_PELUANG), ...(typeof TIPE_PANGKAT === 'undefined' ? {} : TIPE_PANGKAT), ...(typeof TIPE_PYTH === 'undefined' ? {} : TIPE_PYTH), ...(typeof TIPE_PTLSV === 'undefined' ? {} : TIPE_PTLSV), ...(typeof TIPE_TREE === 'undefined' ? {} : TIPE_TREE), ...(typeof TIPE_GRAPH === 'undefined' ? {} : TIPE_GRAPH), ...(typeof TIPE_VISUAL === 'undefined' ? {} : TIPE_VISUAL), ...(typeof TIPE_BLOK === 'undefined' ? {} : TIPE_BLOK), ...(typeof TIPE_KODE === 'undefined' ? {} : TIPE_KODE),
  judul(s, el) {
    const teks = `<p class="eb">${CONFIG.mapel} · Kelas ${CONFIG.kelas} · Fase ${CONFIG.fase}</p><h1>${s.judul}</h1><p class="lead">${s.sub || ''}</p>
      <div class="aksi"><button class="btn" data-go="1">Mulai belajar →</button></div><p class="soft"><b>${CONFIG.guru}</b> · ${CONFIG.sekolah}<br>${CONFIG.pertemuan} pertemuan, masing-masing ${CONFIG.jp} JP x ${CONFIG.menitJP} menit. Tekan Mulai jam (atau tombol J) saat pelajaran dimulai.</p>`;
    el.innerHTML = s.pasang ? `<div class="gk"><div class="sisi" style="justify-content:center;gap:1em">${teks}</div><div class="layar pt-gambar"></div></div>` : teks;
    if (s.pasang) { $('.gk', el).style.gridTemplateColumns = innerWidth > 900 ? 'minmax(0,1fr) minmax(0,1.15fr)' : ''; s.pasang($('.layar', el)); }
    $('[data-go]', el).onclick = () => go(1);
  },
  materi(s, el) {
    const k = s.id === 'tujuan' && CONFIG.kbc;
    el.innerHTML = kpl(s) + `<ol class="kol">${s.poin.map((p, i) => `<li class="kartu"><b style="color:var(--acc)">${s.penanda === 'TP' ? 'TP' + (i + 1) : '•'}</b> ${p}</li>`).join('')}</ol>`
      + (k ? `<div class="kbc"><span><b>Panca Cinta:</b> ${k.cinta.map(c => `<span class="kc">${c}</span>`).join(' ')}</span><span><b>Profil lulusan:</b> ${k.dpl.join(', ')}</span></div>` : '')
      + (s.id === 'tujuan' && MODEL[CONFIG.model] ? `<div class="kbc mdl"><span><b>Model belajar:</b> <span class="kc">${MODEL[CONFIG.model].n}</span> ${MODEL[CONFIG.model].arti}</span>${ADA_JALUR ? `<span><b>Berdiferensiasi:</b> tiga jalur sesuai kesiapan (${JALUR.map(j => j.n).join(', ')})</span>` : ''}</div>` : '');
  },
  simulasi(s, el) {
    const v = {}, rows = [], MAXB = 8; let sudah = false, buka = !s.tebak, alat = null;
    el.innerHTML = kpl(s) + `<div class="gk"><div class="kartu layar"><div class="svg"></div>${s.cap ? `<p class="cap">${s.cap}</p>` : ''}</div><div class="sisi"><p class="lead">${s.soal}</p>
      <div class="kartu" style="display:grid;gap:.25em">${s.slider.map(x => `<label for="sl-${x.k}"><b>${x.label}:</b> <output id="o-${x.k}">${x.val}</output></label><input type="range" id="sl-${x.k}" min="${x.min}" max="${x.max}" step="1" value="${x.val}">`).join('')}<dl class="hasil" style="display:grid;grid-template-columns:auto 1fr;gap:.1em 1em;margin:.2em 0 0"></dl></div>
      ${s.tebak ? `<form class="aksi tebak" novalidate><b>P′(</b><input type="text" aria-label="Tebakan absis P aksen" autocomplete="off"><b>,</b><input type="text" aria-label="Tebakan ordinat P aksen" autocomplete="off"><b>)</b><button class="btn">Cek tebakan</button></form><div class="utb"><div class="umpan" hidden aria-live="polite"></div></div>` : ''}
      <div class="aksi"><button class="btn${s.tebak ? ' o' : ''}" data-c>Catat ke tabel</button><button class="btn o" data-h aria-label="Hapus tabel">↺</button><button class="btn o" data-t disabled>Temuan</button></div><p class="soft st" aria-live="polite" style="font-size:.85em"></p>
      <div class="kartu tb" hidden style="padding:.3em .6em"><table><thead><tr>${s.kolom.map(c => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody></tbody></table></div><div class="umpan ok tm" hidden><b>Temuanmu:</b> ${s.temuan}</div></div></div>`;
    const kotak = $$('.tebak input', el), U = $('.utb .umpan', el);
    const tutup = () => { if (s.tebak) { buka = false; U.hidden = true; kotak.forEach(t => t.value = ''); if (alat) alat.tandai(null); } };
    const draw = () => { s.slider.forEach(x => { v[x.k] = +$('#sl-' + x.k, el).value; $('#o-' + x.k, el).textContent = tanda(v[x.k]); });
      if (alat) alat.perbarui(v, buka); else $('.svg', el).innerHTML = s.gambar(v, !buka);
      $('.hasil', el).innerHTML = s.hasil(v).map(([a, b]) => `<dt>${a}</dt><dd style="margin:0;text-align:right;font-weight:700">${!buka && a === 'Bayangan' ? '?' : b}</dd>`).join('');
      $('[data-c]', el).disabled = !buka; };
    const log = () => { $('tbody', el).innerHTML = rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join(''); $('.tb', el).hidden = !rows.length; $('[data-t]', el).disabled = rows.length < s.minCatat;
      $('.st', el).textContent = rows.length < s.minCatat ? `Tercatat ${rows.length} dari ${s.minCatat} percobaan.` : `Tercatat ${rows.length} percobaan. Apa pola yang kamu lihat?`; };
    if (s.pasang) alat = s.pasang($('.svg', el), { ubah: n => { s.slider.forEach(x => { if (x.k in n) $('#sl-' + x.k, el).value = n[x.k]; }); draw(); }, tebakan: (x, y) => { kotak[0].value = tanda(x); kotak[1].value = tanda(y); } });
    $$('input[type=range]', el).forEach(i => i.oninput = () => { tutup(); draw(); });
    kotak.forEach(i => i.oninput = () => { const n = kotak.map(t => bacaAngka(t.value)); if (alat && n.every(x => x !== null)) alat.tandai(n); });
    if (s.tebak) $('.tebak', el).onsubmit = e => { e.preventDefault(); const isi = kotak.map(t => bacaAngka(t.value));
      if (isi.some(n => n === null) && kotak.some(t => t.value.trim())) { umpan(U, 'info', 'Tebakan belum lengkap.', 'Isi kedua kotak dengan bilangan, atau kosongkan keduanya.'); return; }
      buka = true; draw(); const [X, Y] = s.tebak(v);
      if (isi[0] === null) umpan(U, 'info', 'Bandingkan dengan tebakanmu.', `Bayangannya P′${koord(X, Y)}.`);
      else { const ok = isi[0] === X && isi[1] === Y; umpan(U, ok, ok ? 'Tebakanmu tepat.' : 'Belum tepat.', ok ? 'Catat, lalu coba a atau b yang negatif.' : `Bayangannya P′${koord(X, Y)}. Hitung lagi petaknya dari P.`); } };
    $('[data-c]', el).onclick = () => { const r = s.baris(v), key = r.join('|');
      if (rows.some(x => x.join('|') === key)) { $('.st', el).textContent = 'Data itu sudah tercatat. Coba nilai lain.'; return; }
      if (rows.length >= MAXB) { $('.st', el).textContent = `Tabel penuh (${MAXB} data). Tekan Hapus tabel untuk mulai lagi.`; return; } rows.push(r); log(); };
    $('[data-h]', el).onclick = () => { rows.length = 0; $('.tm', el).hidden = true; log(); };
    $('[data-t]', el).onclick = () => { $('.tm', el).hidden = false; $('.tm', el).scrollIntoView({ block: 'nearest' }); if (!sudah) { sudah = true; poin(s.id, s.judul, true); } };
    draw(); log();
  },
  flipcard(s, el) {
    el.innerHTML = kpl(s) + `<p class="soft">Ketuk kartu untuk melihat artinya.</p><div class="grid2">${s.kartu.map(k => `<button class="flip" aria-pressed="false"><small class="eb">Istilah</small><b>${k.d}</b><span hidden>${k.b}</span></button>`).join('')}</div>`;
    $$('.flip', el).forEach(b => b.onclick = () => { const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); $('span', b).hidden = !on; });
  },
  konsep(s, el) {
    el.innerHTML = kpl(s) + `<div role="tablist" class="chips" aria-label="Rumusan konsep">${s.tab.map((t, i) => `<button class="chip" role="tab" id="tb${i}" aria-selected="${i === 0}" tabindex="${i ? -1 : 0}">${t.n}</button>`).join('')}</div>${s.tab.map((t, i) => `<div class="kartu" role="tabpanel" aria-labelledby="tb${i}" ${i ? 'hidden' : ''}>${t.h}</div>`).join('')}`;
    const tb = $$('[role=tab]', el), pn = $$('[role=tabpanel]', el);
    const pilih = (i, f) => { tb.forEach((t, j) => { t.setAttribute('aria-selected', j === i); t.tabIndex = j === i ? 0 : -1; pn[j].hidden = j !== i; }); if (f) tb[i].focus(); };
    tb.forEach((t, i) => { t.onclick = () => pilih(i); t.onkeydown = e => { const m = { ArrowRight: (i + 1) % tb.length, ArrowLeft: (i + tb.length - 1) % tb.length }; if (e.key in m) { e.preventDefault(); pilih(m[e.key], true); } }; });
  },
  langkah(s, el) {
    const daftar = `<div class="aksi"><button class="btn" data-m></button><button class="btn o" data-u>↺ Ulang</button></div><ol class="kol">${s.langkah.map((l, i) => `<li class="kartu lk" style="display:flex;gap:.8em"><b class="hrf">${i + 1}</b><div><b>${l[0].replace(/^\d\. /, '')}</b><br><span class="soft">${l[1]}</span></div></li>`).join('')}</ol>`;
    el.innerHTML = kpl(s) + `<div class="gk"><div class="kartu layar gb"></div><div class="sisi"><p class="lead">${s.soal}</p>${daftar}</div></div>`;
    bukaBertahap(el, '.lk', $('[data-m]', el), $('[data-u]', el), 'Buka langkah berikutnya');
    const muat = () => { const sisi = $('.sisi', el); if (!sisi || innerWidth <= 900) return; sisi.style.fontSize = ''; let f = 1; while (sisi.scrollHeight > sisi.clientHeight + 1 && f > .7) { f -= .03; sisi.style.fontSize = f + 'em'; } };
    const g = () => { const lk = $$('.lk', el).filter(x => !x.hidden), k = lk.length, w = $('.gb', el); if (!k && s.coba) s.coba(w); else w.innerHTML = s.gambar(k); muat(); if (k) lk[k - 1].scrollIntoView({ block: 'nearest' }); };
    ['[data-m]', '[data-u]'].forEach(q => $(q, el).addEventListener('click', g)); g();
    if (window.ResizeObserver) { let lebar = 0; new ResizeObserver(e => { const w = Math.round(e[0].contentRect.width); if (w !== lebar) { lebar = w; requestAnimationFrame(muat); } }).observe(el); }
  },
  urutkan(s, el) {
    const n = s.langkah.length; let pool, pl, sudah = false;
    el.innerHTML = kpl(s) + `<p class="lead">${s.soal}</p><div class="grid2"><div><h3>Pilih langkah (ketuk)</h3><div class="kol pool"></div></div><div><h3>Urutanmu (ketuk untuk mengembalikan)</h3><ol class="kol jaw"></ol></div></div>
      <div class="aksi"><button class="btn" data-c>Periksa urutan</button><button class="btn o" data-r>↺ Ulangi</button></div><div class="umpan" hidden aria-live="polite"></div>`;
    const P_ = $('.pool', el), J = $('.jaw', el), U = $('.umpan', el);
    const gb = tanda => {
      P_.innerHTML = ''; J.innerHTML = '';
      pool.forEach(o => { const b = tombol(o.t); b.onclick = () => { pool = pool.filter(x => x !== o); pl.push(o); U.hidden = true; gb(); }; P_.append(b); });
      pl.forEach((o, k) => { const li = document.createElement('li'), b = tombol(`<b>${k + 1}.</b> ${o.t}`); if (tanda) b.classList.add(o.i === k ? 'benar' : 'salah'); b.onclick = () => { pl = pl.filter(x => x !== o); pool.push(o); U.hidden = true; gb(); }; li.append(b); J.append(li); });
      if (!pl.length) J.innerHTML = '<li class="soft">Belum ada langkah. Ketuk langkah di kolom kiri.</li>';
    };
    const mulai = () => { pool = acak([...s.langkah.map((t, i) => ({ t, i })), ...(s.pengecoh ? [{ t: s.pengecoh, i: -1 }] : [])]); pl = []; U.hidden = true; gb(); };
    $('[data-c]', el).onclick = () => {
      if (pl.length < n) { umpan(U, 'info', 'Belum lengkap.', `Urutanmu baru ${pl.length} langkah. Pilih ${n} langkah yang kamu anggap benar.`); return; }
      gb(true); const tepat = pl.filter((o, k) => o.i === k).length, ok = tepat === n && !pl.some(o => o.i < 0);
      if (!sudah) { sudah = true; poin(s.id, s.judul, ok); }
      if (pl.some(o => o.i < 0)) umpan(U, false, 'Ada langkah pengecoh.', s.pesanPengecoh || '');
      else umpan(U, ok, ok ? 'Urutan tepat.' : 'Belum tepat.', ok ? (s.pola || 'Urutan sudah sesuai alur penyelesaian.') : `${tepat} dari ${n} langkah sudah di posisi yang benar. Perbaiki yang bertanda merah.`);
    };
    $('[data-r]', el).onclick = mulai; mulai();
  },
  kartesius(s, el) {
    /* Tiga mode: dua baris diisi murid, baris ketiga dihitung otomatis */
    const MODE = [
      { n: '1. Cari bayangan', isi: ['P', 'T'], cari: 'B',
        hitung: v => ({ ...v, xx: v.x + v.a, yy: v.y + v.b }),
        langkah: r => [`x′ = x + a = ${tm(r.x, r.a)} = ${tanda(r.xx)}`, `y′ = y + b = ${tm(r.y, r.b)} = ${tanda(r.yy)}`, `Jadi bayangannya <b>P′${koord(r.xx, r.yy)}</b>.`] },
      { n: '2. Cari translasi', isi: ['P', 'B'], cari: 'T',
        hitung: v => ({ ...v, a: v.xx - v.x, b: v.yy - v.y }),
        langkah: r => [`a = x′ − x = ${kr(r.xx, r.x)} = ${tanda(r.a)}`, `b = y′ − y = ${kr(r.yy, r.y)} = ${tanda(r.b)}`, `Jadi translasinya <b>T${koord(r.a, r.b)}</b>: ${arah(r.a, r.b)}.`] },
      { n: '3. Cari titik asal', isi: ['B', 'T'], cari: 'P',
        hitung: v => ({ ...v, x: v.xx - v.a, y: v.yy - v.b }),
        langkah: r => [`x = x′ − a = ${kr(r.xx, r.a)} = ${tanda(r.x)}`, `y = y′ − b = ${kr(r.yy, r.b)} = ${tanda(r.y)}`, `Jadi titik asalnya <b>P${koord(r.x, r.y)}</b>. Periksa: ${koord(r.x, r.y)} + T${koord(r.a, r.b)} = ${koord(r.xx, r.yy)}.`] }
    ];
    const kr = (p, q) => `${tanda(p)} − ${q < 0 ? '(' + tanda(q) + ')' : q}`, tm = (p, q) => `${tanda(p)} + ${q < 0 ? '(' + tanda(q) + ')' : q}`;
    const BAR = { P: ['Titik asal', 'P', 'x', 'y'], T: ['Translasi', 'T', 'a', 'b'], B: ['Bayangan', 'P′', 'xx', 'yy'] };
    const LBL = { x: 'x', y: 'y', a: 'a', b: 'b', xx: 'x′', yy: 'y′' };
    const v = { ...s.awal }, rows = []; let m = 0, buka = true, r = null;
    el.innerHTML = kpl(s) + `<div role="tablist" class="chips" aria-label="Studi kasus">${MODE.map((d, i) => `<button class="chip" role="tab" data-m="${i}" aria-selected="${i === 0}">${d.n}</button>`).join('')}</div>
      <div class="gk"><div class="kartu layar"><div class="svg"></div><p class="cap">Geser titiknya, atau ketik angkanya.</p></div>
      <div class="sisi"><div class="kartu kk"></div>
        <label><input type="checkbox" data-tb> Tebak dulu (hasil disembunyikan)</label>
        <div class="aksi"><button class="btn" data-bk hidden>Buka hasil</button><button class="btn o" data-c>Catat ke tabel</button><button class="btn o" data-h>↺ Hapus tabel</button></div>
        <div class="umpan" hidden aria-live="polite"></div>
        <div class="kartu lk" hidden><b>Cara menghitung</b><ol class="langkah-k"></ol></div>
        <div class="kartu tb" hidden style="overflow-x:auto"><table><thead><tr><th scope="col">Kasus</th><th scope="col">P</th><th scope="col">T</th><th scope="col">P′</th></tr></thead><tbody></tbody></table></div></div></div>`;
    const kk = $('.kk', el), U = $('.umpan', el), bk = $('[data-bk]', el), tb = $('[data-tb]', el);
    const dalam = (x, y) => x >= BIDANG.xmin && x <= BIDANG.xmax && y >= BIDANG.ymin && y <= BIDANG.ymax;
    const susun = () => {     // baris yang diisi berupa kotak isian, baris yang dicari berupa kotak hasil
      const d = MODE[m];
      kk.innerHTML = ['P', 'T', 'B'].map(k => { const [nm, sb, p, q] = BAR[k], cari = d.cari === k;
        const sel = f => cari ? `<span class="hasil-k" data-o="${f}">?</span>` : `<input type="text" inputmode="text" autocomplete="off" data-f="${f}" value="${tanda(v[f])}" aria-label="${nm}, ${LBL[f]}">`;
        return `<span class="nm">${nm}${cari ? '<br><small class="soft">(otomatis)</small>' : ''}</span><span class="isian">${sb}(${sel(p)},${sel(q)})</span>`; }).join('');
      $$('input', kk).forEach(i => i.oninput = () => hitung());
      hitung();
    };
    const papan = papanTitik($('.svg', el), (i, x, y) => { const [p, q] = i ? ['xx', 'yy'] : ['x', 'y']; $(`[data-f=${p}]`, kk).value = tanda(x); $(`[data-f=${q}]`, kk).value = tanda(y); hitung(); });
    const gambar = () => {
      const cari = MODE[m].cari, bisa = [MODE[m].isi.includes('P'), MODE[m].isi.includes('B')];
      papan.gambar(r, r ? [dalam(r.x, r.y) && (buka || cari !== 'P'), dalam(r.xx, r.yy) && (buka || cari !== 'B')] : [], bisa);
    };
    const tulisHasil = () => {
      const d = MODE[m], [, , p, q] = BAR[d.cari];
      $$('[data-o]', kk).forEach(o => { o.textContent = !r ? '?' : buka ? tanda(r[o.dataset.o]) : '?'; });
      const lk = $('.lk', el); lk.hidden = !r || !buka;
      if (r && buka) $('.langkah-k', el).innerHTML = d.langkah(r).map(t => `<li>${t}</li>`).join('');
      bk.hidden = !r || buka;
      if (!r) return;
      if (!dalam(r.x, r.y) || !dalam(r.xx, r.yy)) umpan(U, 'info', 'Ada titik di luar bidang.', `Bidang hanya memuat x dari ${tanda(BIDANG.xmin)} sampai ${BIDANG.xmax} dan y dari ${tanda(BIDANG.ymin)} sampai ${BIDANG.ymax}, jadi titik itu tidak digambar. Perhitungannya tetap berlaku.`);
      else U.hidden = true;
    };
    function hitung() {
      const d = MODE[m], isi = {}; let sah = true;
      $$('input', kk).forEach(i => { const n = bacaAngka(i.value); const ok = n !== null && Number.isInteger(n) && Math.abs(n) <= 30; i.style.borderColor = ok ? '' : 'var(--bad)'; if (ok) isi[i.dataset.f] = n; else sah = false; });
      if (!sah) { r = null; umpan(U, 'info', 'Isi semua kotak dengan bilangan bulat.', 'Contoh: 4, −3, atau -3.'); gambar(); tulisHasil(); U.hidden = false; return; }
      Object.assign(v, isi); r = d.hitung({ ...v });
      if (tb.checked) buka = false;
      gambar(); tulisHasil();
    }
    tb.onchange = () => { buka = !tb.checked; gambar(); tulisHasil(); };
    bk.onclick = () => { buka = true; gambar(); tulisHasil(); };
    const log = () => { $('tbody', el).innerHTML = rows.map(x => `<tr>${x.map(c => `<td>${c}</td>`).join('')}</tr>`).join(''); $('.tb', el).hidden = !rows.length; };
    $('[data-c]', el).onclick = () => { if (!r) return; if (!buka) { umpan(U, 'info', 'Buka hasil dulu.', 'Tebak di buku, lalu tekan Buka hasil sebelum mencatat.'); return; }
      const baris = [String(m + 1), koord(r.x, r.y), koord(r.a, r.b), koord(r.xx, r.yy)];
      if (rows.some(x => x.join('|') === baris.join('|'))) { umpan(U, 'info', 'Data itu sudah tercatat.', 'Ubah angkanya untuk kasus baru.'); return; }
      if (rows.length >= 8) rows.shift(); rows.push(baris); log(); };
    $('[data-h]', el).onclick = () => { rows.length = 0; log(); };
    $$('[data-m]', el).forEach(b => b.onclick = () => { m = +b.dataset.m; $$('[data-m]', el).forEach(x => x.setAttribute('aria-selected', x === b)); buka = !tb.checked; susun(); });
    susun();
  },
  'benar-salah'(s, el) {
    el.innerHTML = kpl(s) + `<div class="kol">${s.pernyataan.map((p, i) => `<div class="kartu" data-i="${i}"><p><b>${i + 1}.</b> ${p.t}</p><div class="aksi" style="margin:.5em 0"><button class="btn o" data-j="1" ${p.j ? 'data-benar' : ''}>Benar</button><button class="btn o" data-j="0" ${p.j ? '' : 'data-benar'}>Salah</button></div><div class="umpan" hidden aria-live="polite"></div></div>`).join('')}</div>`;
    $$('[data-i]', el).forEach(r => { const p = s.pernyataan[+r.dataset.i], bt = $$('button', r);
      bt.forEach(b => b.onclick = () => { const ok = (b.dataset.j === '1') === p.j; bt.forEach(x => x.disabled = true); b.style.background = ok ? 'var(--okw)' : 'var(--badw)'; b.style.borderColor = ok ? 'var(--ok)' : 'var(--bad)'; b.style.color = 'var(--ink)'; b.textContent += ok ? ' ✓' : ' ✗';
        umpan($('.umpan', r), ok, ok ? 'Tepat.' : 'Belum tepat.', p.a); if (!ok) catatSalah('Benar atau salah', p.t, b.dataset.j === '1' ? 'Benar' : 'Salah', p.j ? 'Benar' : 'Salah', p.a); poin(s.id, s.judul, ok); }); });
  },
  pasangkan(s, el) {
    const kn = acak(s.pasangan.map((p, i) => ({ t: p.r, i }))), gagal = new Set(); let pil = null, cocok = 0;
    el.innerHTML = kpl(s) + `<p class="soft">${s.instruksi || ''}</p><div class="pasang"><div class="kol" data-k>${s.pasangan.map((p, i) => `<button class="opsi" data-i="${i}"><span>${p.k}</span></button>`).join('')}</div><div class="kol" data-r>${kn.map(k => `<button class="opsi" data-i="${k.i}"><span>${k.t}</span></button>`).join('')}</div></div><p class="umpan" hidden aria-live="polite"></p>`;
    const U = $('.umpan', el), L = $$('[data-k] .opsi', el), Rr = $$('[data-r] .opsi', el);
    L.forEach(b => b.onclick = () => { L.forEach(x => x.classList.remove('pilih')); b.classList.add('pilih'); pil = b; umpan(U, 'info', 'Sekarang pilih pasangannya di kolom kanan.'); });
    Rr.forEach(b => b.onclick = () => {
      if (!pil) { umpan(U, 'info', 'Pilih dulu satu item di kolom kiri.'); return; } const i = +pil.dataset.i;
      if (+b.dataset.i === i) { [pil, b].forEach(x => { x.classList.remove('pilih'); x.classList.add('benar'); x.disabled = true; }); poin(s.id, s.judul, !gagal.has(i)); pil = null; cocok++;
        umpan(U, true, cocok === s.pasangan.length ? 'Selesai!' : 'Cocok.', cocok === s.pasangan.length ? 'Semua pasangan sudah benar.' : 'Lanjutkan.'); }
      else { gagal.add(i); umpan(U, false, 'Belum cocok.', 'Hitung lagi, lalu coba pasangan lain.'); }
    });
  },
  kuis(s, el) {
    let d = paket(s.jumlah), k = 0, benar = 0;
    el.innerHTML = kpl(s) + `<div class="kartu" style="display:grid;gap:.8em"><p class="soft hs"></p><div class="lead sq"></div><div class="wo"></div><div class="aksi"><button class="btn" data-n hidden></button></div></div>`;
    const hs = $('.hs', el), sq = $('.sq', el), wo = $('.wo', el), nx = $('[data-n]', el);
    const tampil = () => { const q = d[k]; hs.textContent = `Soal ${k + 1} dari ${d.length} · Level ${q.level}`; sq.innerHTML = q.soal + (q.gambar ? `<div class="gbr">${q.gambar}</div>` : ''); nx.hidden = true;
      pilihan(wo, q, (ok, i) => { if (ok) benar++; else catatSalah('Kuis', q.soal, q.opsi[i], q.opsi[q.kunci], q.pembahasan); poin(s.id, s.judul, ok); nx.textContent = k < d.length - 1 ? 'Soal berikutnya' : 'Lihat skor'; nx.hidden = false; }); };
    nx.onclick = () => { if (nx.dataset.selesai) { delete nx.dataset.selesai; d = paket(s.jumlah); k = 0; benar = 0; tampil(); return; }
      if (k < d.length - 1) { k++; tampil(); return; } nx.dataset.selesai = 1; hs.textContent = 'Selesai'; sq.innerHTML = `Skor kuis: <b>${benar}</b> dari ${d.length}.`; wo.innerHTML = ''; nx.textContent = 'Ulangi dengan soal baru'; };
    tampil();
  },
  latihan(s, el) {
    let lv = 1, q, hint = 0, coba = 0, selesai = false, dicatat = false;
    el.innerHTML = kpl(s) + `<div class="chips" role="group" aria-label="Level soal">${s.levelNama.map((_, i) => i + 1).map(l => `<button class="chip" data-l="${l}" aria-pressed="${l === 1}">${l === 4 ? 'Pengayaan' : 'Level ' + l}: ${s.levelNama[l - 1]}</button>`).join('')}</div>
      <div class="kartu" style="display:grid;gap:.7em"><p class="lead sq"></p><form class="aksi" novalidate><label>Jawabanmu <span class="sat"></span> <input type="text" inputmode="${CONFIG.positif ? 'decimal' : 'text'}" autocomplete="off" style="width:7em"></label><button class="btn">Periksa</button></form>
      <div class="aksi"><button type="button" class="btn o" data-p>Butuh petunjuk?</button><button type="button" class="btn o" data-b>Lihat pembahasan</button><button type="button" class="btn o" data-n>Soal baru →</button></div>
      <div class="umpan" hidden aria-live="polite"></div><ol class="kartu bh" hidden style="margin:0;padding-left:2em"></ol></div><p class="soft st"></p>`;
    const sq = $('.sq', el), inp = $('input', el), U = $('.umpan', el), bh = $('.bh', el), bp = $('[data-p]', el);
    const catat = ok => { if (dicatat) return; dicatat = true; poin(s.id, s.judul, ok); $('.st', el).textContent = `Soal dikerjakan: ${S.skor[s.id].total} · benar di percobaan pertama tanpa petunjuk: ${S.skor[s.id].benar}`; };
    const kunci = () => { selesai = true; inp.disabled = true; $('form button', el).disabled = true; bp.disabled = true; };
    const baru = () => { const pool = BANK.filter(b => b.level === lv && b.tipe === 'gen'); q = buatSoal(P(pool)).mentah; hint = 0; coba = 0; selesai = false; dicatat = false;
      sq.innerHTML = q.soal + (q.gambar ? `<div class="gbr">${q.gambar}</div>` : ''); $('.sat', el).textContent = (q.label || q.satuan) ? '(' + (q.label || q.satuan) + ')' : ''; inp.value = ''; inp.disabled = false; $('form button', el).disabled = false; bp.disabled = false; bp.textContent = 'Butuh petunjuk?'; U.hidden = true; bh.hidden = true; bh.innerHTML = ''; };
    const bahas = () => { bh.innerHTML = `<li class="rt-li">${langkahHTML(q.langkah)}</li>`; bh.hidden = false; };
    $('form', el).onsubmit = e => { e.preventDefault(); if (selesai) return; const x = bacaAngka(inp.value);
      if (x === null || CONFIG.positif && x < 0) { umpan(U, 'info', 'Jawaban belum terbaca.', CONFIG.positif ? 'Tulis angka saja, misalnya 13.' : 'Tulis bilangan saja, misalnya 4 atau -3.'); return; } coba++;
      if (Math.abs(x - q.jawab) < 1e-9) { catat(coba === 1 && hint === 0); kunci(); bahas(); umpan(U, true, coba === 1 ? 'Benar.' : 'Benar, kamu berhasil memperbaikinya.', 'Cocokkan langkahmu dengan pembahasan di bawah.'); return; }
      const d = q.salah.find(z => Math.abs(z[0] - x) < 1e-9); catatSalah('Latihan level ' + lv, q.soal, tanda(x), tanda(q.jawab) + (q.satuan ? ' ' + q.satuan : ''), (d ? d[1] : 'Belum ada pola kesalahan yang dikenali. Cocokkan dengan pembahasan.') + '<br><small>Pembahasan: ' + q.langkah.join(' → ') + '</small>'); umpan(U, false, 'Belum tepat.', d ? d[1] : 'Periksa lagi langkahmu. Butuh petunjuk? Tekan tombol petunjuk.'); };
    bp.onclick = () => { if (selesai) return; hint = Math.min(hint + 1, q.petunjuk.length); umpan(U, 'info', `Petunjuk ${hint} dari ${q.petunjuk.length}.`, q.petunjuk[hint - 1]); bp.disabled = hint >= q.petunjuk.length; };
    $('[data-b]', el).onclick = () => { catat(false); bahas(); if (!selesai) { kunci(); umpan(U, 'info', 'Pembahasan dibuka.', 'Pelajari langkahnya, lalu coba soal baru dengan angka berbeda.'); } };
    $('[data-n]', el).onclick = baru;
    $$('[data-l]', el).forEach(b => b.onclick = () => { lv = +b.dataset.l; $$('[data-l]', el).forEach(x => x.setAttribute('aria-pressed', x === b)); baru(); });
    baru();
  },
  lkpd(s, el) {
    const n = LKPD.soal.length, skor = LKPD.soal.map((_, i) => `${i + 1} [&emsp;]`).join('&emsp;');
    el.innerHTML = kpl(s) + `<p class="soft">Di buku tulis judul <b>${LKPD.judul}</b> dan tanggal hari ini.</p><div class="chips" role="group" aria-label="Nomor soal">${LKPD.soal.map((q, i) => `<button type="button" class="chip" data-n="${i}" aria-pressed="${i === 0}">Nomor ${i + 1}</button>`).join('')}<button type="button" class="chip" data-n="${n}" aria-pressed="false">Skor</button></div><div class="isi-lkpd"></div>`;
    const w = $('.isi-lkpd', el);
    const tampil = i => { $$('[data-n]', el).forEach(b => b.setAttribute('aria-pressed', +b.dataset.n === i));
      if (i === n) { w.innerHTML = `<div class="kartu" style="overflow-x:auto"><table><tr><th scope="col">Soal</th><th scope="col">Skor 3</th><th scope="col">Skor 2</th><th scope="col">Skor 1</th></tr>${LKPD.rubrik.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table></div><div class="kartu buku" style="margin-top:.8em"><p class="eb">Tulis di bawah jawabanmu</p>Skor: ${skor}&emsp;Jumlah [&emsp;]&emsp;Paraf [&emsp;]</div>`; return; }
      const q = LKPD.soal[i];
      w.innerHTML = `<div class="grid2"><div class="soal-buku"><h3>${i + 1}. ${q.judul}</h3>${q.teks.map(t => `<p>${t}</p>`).join('')}${q.bidang ? `<div class="gbr">${gambarObjek(q.bidang.titik, q.bidang.nama)}</div>` : ''}</div>
        <div style="display:grid;gap:.7em"><div class="kartu buku"><p class="eb">Salin ke buku tugas</p>${q.buku.join('<br>')}</div>${q.tips ? `<p class="soft">${q.tips}</p>` : ''}${q.cocok ? '<div class="aksi"><button type="button" class="btn o" data-c>Cocokkan jawaban (tukar buku)</button></div><div class="umpan ok" hidden><b>Jawaban:</b> ' + q.cocok + '</div>' : ''}</div></div>`;
      const c = $('[data-c]', w); if (c) c.onclick = () => { $('.umpan', w).hidden = false; c.hidden = true; };
    };
    $$('[data-n]', el).forEach(b => b.onclick = () => tampil(+b.dataset.n)); tampil(0);
  },
  /* Karya pilihan (diferensiasi produk): tiga bentuk, kriteria sama. pilihan: [{t, c}] urut menggambar, menulis, berbicara. */
  karya(s, el) {
    const CARA = [['✏️', 'Menggambar'], ['📝', 'Menulis'], ['💬', 'Berbicara']];
    el.innerHTML = kpl(s) + `<div class="aksi"><p class="lead" style="flex:1 1 20em">${s.soal}</p>${TIMER_HTML}</div><div class="kol3">${s.pilihan.map((x, i) => `<section class="kartu kry"><header><h3><span aria-hidden="true">${CARA[i][0]}</span> ${CARA[i][1]}</h3><button class="btn o s" aria-expanded="false" aria-label="Contoh ${CARA[i][1].toLowerCase()}">Contoh</button></header><p>${x.t}</p><p class="umpan ok" hidden>${x.c}</p></section>`).join('')}</div><p class="kry-n"><b>Dinilai sama:</b> isinya benar, mudah dipahami, dan ada alasannya.</p>`;
    timer(el, s.durasi || 300); $$('.kry .btn', el).forEach(b => b.onclick = () => { const u = $('.umpan', b.closest('.kry')); u.hidden = !u.hidden; b.setAttribute('aria-expanded', !u.hidden); b.textContent = u.hidden ? 'Contoh' : 'Tutup'; });
  },
  diskusi(s, el) {
    el.innerHTML = kpl(s) + `<div class="gk kanan"><div class="sisi"><p class="lead">${s.soal}</p><ol style="margin:0;padding-left:1.4em">${s.langkah.map(l => `<li>${l}</li>`).join('')}</ol>${TIMER_HTML}<div class="aksi"><button class="btn o" data-j>Buka jawaban</button></div><div class="umpan ok" hidden><b>Jawaban:</b> ${s.jawab}</div></div><div class="kartu layar"></div></div>`;
    s.pasang($('.layar', el)); timer(el, s.durasi || 60); $('[data-j]', el).onclick = () => { $('[data-j]', el).hidden = true; const u = $('.umpan', el); u.hidden = false; u.scrollIntoView({ block: 'nearest' }); };
  },
  refleksi(s, el) {
    el.innerHTML = kpl(s) + `<div style="display:grid;grid-template-columns:minmax(0,1fr) 7.5em;gap:1em;align-items:stretch"><div class="kol">${s.tujuan.map((t, i) => `<div class="kartu nilai" data-i="${i}"><p><b>${i + 1}.</b> ${t.t}</p><div class="rb" role="radiogroup" aria-label="Penilaian tujuan ${i + 1}" >${['Belum paham', 'Hampir paham', 'Sudah paham'].map((n, j) => `<button class="chip" role="radio" aria-checked="false" data-v="${j + 1}">${n}</button>`).join('')}</div></div>`).join('')}</div><div class="isi-g" style="height:100%;max-height:15em">${gelas(.05)}</div></div>
      <div class="kol hs" aria-live="polite"></div><div class="rf-b">${CONFIG.kbc && CONFIG.kbc.nilai ? `<details class="kartu kbc-n" name="rf"><summary><b>Renungan:</b> ${CONFIG.kbc.nilai.t}</summary><p style="margin-top:.5em">${CONFIG.kbc.nilai.contoh}</p></details>` : ''}<details class="kartu" name="rf"><summary><b>Tiket keluar:</b> ${s.tiket}</summary><p style="margin-top:.5em">${s.contoh}</p></details></div>`;
    const hasil = () => { const w = $('.hs', el); w.innerHTML = '';
      const kurang = s.tujuan.map((t, i) => [t, i, S.rating[i]]).filter(([, , r]) => r && r < 3);
      if (kurang.length) { const d = document.createElement('div'); d.className = 'umpan'; d.style.cssText = 'display:flex;flex-wrap:wrap;gap:.4em;align-items:center'; d.append('Perlu diulang:');
        kurang.forEach(([t, i, r]) => { const b = tombol(`Tujuan ${i + 1} (${r === 1 ? 'belum' : 'hampir'} paham)`, 'btn s'); b.onclick = () => go(SLIDES.findIndex(x => x.id === t.ulang)); d.append(b); }); w.append(d); }
      if (s.tujuan.every((t, i) => S.rating[i] === 3)) umpan(w.appendChild(document.createElement('div')), true, 'Mantap.', 'Coba jelaskan ketiga tujuan itu ke temanmu untuk memastikan.'); };
    const muat = () => { if (el.hidden || innerWidth <= 900) { el.style.fontSize = ''; return; } el.style.fontSize = ''; let f = 1; while ((stage.scrollHeight > stage.clientHeight + 1 || el.scrollHeight > el.clientHeight + 1) && f > .7) { f -= .03; el.style.fontSize = f + 'em'; } };   // layar lebar: kecilkan huruf sampai muat
    $$('[data-i]', el).forEach(r => $$('[data-v]', r).forEach(b => b.onclick = () => { S.rating[+r.dataset.i] = +b.dataset.v; $$('[data-v]', r).forEach(x => x.setAttribute('aria-checked', x === b)); isiGelas($('.isi-g', el), s.tujuan.reduce((t, _, i) => t + [0, .25, .6, 1][S.rating[i] || 0], 0) / s.tujuan.length * .92 + .04); hasil(); muat(); }));
    $$('details', el).forEach(d => d.addEventListener('toggle', muat));
    return { onShow: () => requestAnimationFrame(muat) };
  },
  tinjau(s, el) {
    const c = s.kasus; let sudah = false;
    el.innerHTML = kpl(s) + `<div class="gk"><div class="sisi"><p class="lead">${c.soal} <b>Ketuk baris pertama yang salah.</b></p><ol class="kerja">${c.baris.map((b, i) => `<li><button type="button" data-i="${i}">${b}</button></li>`).join('')}</ol><div class="umpan" hidden aria-live="polite"></div></div><div class="sisi"><div class="catatan"><b>Buku salah</b> (salin ke halaman belakang bukumu)<div class="bs"></div></div><div class="kol dl" aria-live="polite"></div></div></div>`;
    const U = $('.umpan', el), B = $('.bs', el), kosong = () => { B.innerHTML = 'Soal: …<br>Letak salahku: …<br>Sebabnya: …<br>Yang benar: …'; }; kosong();
    $$('.kerja button', el).forEach(b => b.onclick = () => { const i = +b.dataset.i, ok = i === c.salah; $$('.kerja button', el).forEach(x => x.classList.remove('benar', 'salah')); b.classList.add(ok ? 'salah' : 'benar');
      if (ok) { umpan(U, true, 'Ketemu.', c.sebab); B.innerHTML = `Soal: ${c.s}<br>Letak salahku: baris ${i + 1}<br>Sebabnya: ${c.singkat}<br>Yang benar: ${c.benar}`; } else umpan(U, 'info', i < c.salah ? 'Baris ini masih benar.' : 'Baris ini ikut salah, tetapi bukan yang pertama.', 'Bandingkan setiap baris dengan baris di atasnya.');
      if (!sudah) { sudah = true; poin(s.id, s.judul, ok); } });
    const g = () => { const w = $('.dl', el); w.innerHTML = S.salah.length ? '<b>Kesalahan dari kuis hari ini</b>' : ''; S.salah.slice(-6).forEach(x => { const d = document.createElement('details'); d.className = 'kartu'; d.style.padding = '.4em .8em'; d.innerHTML = `<summary>${polos(x.soal).slice(0, 90)}</summary><p><b>Dijawab:</b> ${esc(x.jawab)} &nbsp; <b>Seharusnya:</b> ${esc(x.benar)}</p><p class="soft">${x.alasan}</p>`; w.append(d); }); };
    g(); return { onShow: g };
  },
  rekap(s, el) {
    el.innerHTML = kpl(s) + '<div class="rk grid2"></div><div class="aksi"><button class="btn o" data-r>Mulai ulang semua aktivitas</button></div>';
    const g = () => { const it = Object.values(S.skor), B = it.reduce((a, x) => a + x.benar, 0), T = it.reduce((a, x) => a + x.total, 0), tingkat = S.xp >= 200 ? 'Ahli' : S.xp >= 80 ? 'Pemecah Masalah' : S.xp >= 20 ? 'Penjelajah' : 'Pemula';
      $('.rk', el).innerHTML = `<div class="kartu"><p class="big">${T ? Math.round(B / T * 100) : 0}<small>%</small></p><p class="soft">${B} dari ${T} jawaban benar pada percobaan pertama</p><p style="margin-top:.6em">⭐ <b>${S.xp} XP</b> · Peringkat: <b>${tingkat}</b></p><p>${S.badges.length ? S.badges.join(' · ') : 'Belum ada lencana. Kerjakan kuis dan latihan untuk mengumpulkannya.'}</p></div>
        <div class="kartu"><h3>Per aktivitas</h3><table>${it.map(x => `<tr><td>${x.judul}</td><td>${x.benar}/${x.total}</td></tr>`).join('') || '<tr><td class="soft">Belum ada aktivitas.</td></tr>'}</table></div>`; };
    let siap = false; $('[data-r]', el).onclick = e => { if (!siap) { siap = true; e.target.textContent = 'Ketuk sekali lagi untuk menghapus'; setTimeout(() => { siap = false; e.target.textContent = 'Mulai ulang semua aktivitas'; }, 3500); return; } resetSemua(); };
    g(); return { onShow: g };
  },
  neraca(s, el) {
    let soal = s.awal, riw = [], selesai = false, sudah = false, pernahMiring = false;
    el.innerHTML = kpl(s) + `<div class="gk"><div class="kartu layar"></div><div class="sisi"><p class="lead">${s.soal}</p><div class="kartu"><b>Persamaan yang setara</b><ol class="riw" style="margin-top:.3em"></ol></div>
      <div class="umpan" aria-live="polite"></div><div class="aksi"><button class="btn" data-bagi hidden></button><button class="btn o" data-ulang>↺ Mulai lagi</button><button class="btn o" data-baru>Soal baru</button><button class="btn o" data-t disabled>Rumuskan temuan</button></div><div class="umpan ok tm" hidden><b>Temuanmu:</b> ${s.temuan}</div></div></div>`;
    const U = $('.sisi .umpan', el), bagi = $('[data-bagi]', el); let alat = null, kini = null;
    const tulis = () => { $('.riw', el).innerHTML = riw.map(r => `<li><span>${r[0]}</span><span>=</span><span>${r[1]}</span></li>`).join(''); };
    const ubah = (L, R, d) => {
      kini = [L, R]; bagi.hidden = true; if (selesai) return;
      if (d) { pernahMiring = true; umpan(U, false, d < 0 ? 'Miring ke kiri.' : 'Miring ke kanan.', 'Kedua ruas tidak sama lagi. Bagaimana cara membuatnya seimbang?'); return; }
      if (L.x === R.x) { umpan(U, 'info', 'Seimbang, tetapi isi kardus tidak bisa diketahui.', 'Banyak kardus di kedua piringan sama. Kembalikan satu kardus ke kiri atau kanan.'); return; }
      const t = [suku(L.x, L.c), suku(R.x, R.c)]; if (!riw.some(r => r[0] === t[0] && r[1] === t[1])) { riw.push(t); if (riw.length > 6) riw.splice(1, 1); tulis(); }
      const [K, J] = L.x ? [L, R] : [R, L], tunggal = !J.x && !K.c;
      if (tunggal && K.x === 1) { selesai = true; if (alat) alat.buka(); umpan(U, true, `x = ${J.c}.`, `Satu kardus berisi ${J.c} jeruk. Periksa: masukkan ${J.c} ke ${riw[0][0]} = ${riw[0][1]}.`); if (!sudah) { sudah = true; poin(s.id, s.judul, true); } }
      else if (tunggal && J.c % K.x === 0) { bagi.hidden = false; bagi.textContent = `Bagi kedua ruas dengan ${K.x}`; umpan(U, true, 'Seimbang.', `${K.x} kardus berisi ${J.c} jeruk. Berapa isi satu kardus?`); }
      else umpan(U, true, 'Seimbang.', riw.length > 1 ? 'Persamaannya berubah, tetapi nilai x tetap sama.' : 'Ketuk atau seret benda dari piringan ke meja.');
      $('[data-t]', el).disabled = riw.length < s.minCatat && !selesai;
    };
    const mulai = () => { riw = []; selesai = false; tulis(); $('.tm', el).hidden = true; $('[data-t]', el).disabled = true; if (alat) alat.atur(soal.L, soal.R, soal.x); else alat = neracaPersamaan($('.layar', el), { ...soal, geser: true, ubah }); };
    bagi.onclick = () => { const [L, R] = kini, n = L.x || R.x, q = r => ({ x: r.x / n, c: r.c / n }); alat.atur(q(L), q(R)); };
    $('[data-ulang]', el).onclick = mulai;
    $('[data-baru]', el).onclick = () => { const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1)); let a, c, b, x, d; do { a = r(2, 4); c = r(0, a - 1); x = r(2, 6); b = r(1, 8); d = (a - c) * x + b; } while (d > 18 || (soal.L.x === a && soal.L.c === b && soal.x === x)); soal = { L: { x: a, c: b }, R: { x: c, c: d }, x }; mulai(); };
    $('[data-t]', el).onclick = () => { $('.tm', el).hidden = false; $('.tm', el).scrollIntoView({ block: 'nearest' }); };
    mulai();
  },
  cek(s, el) {
    if (!S.jalur) S.jalur = bacaJalur();
    el.innerHTML = kpl(s) + `<div class="gk kanan"><div class="sisi"><p class="lead">${s.soal}</p><ol class="kol">${s.butir.map((q, i) => `<li class="kartu" style="display:flex;gap:.8em;align-items:center"><b class="hrf">${i + 1}</b><div style="flex:1;font-size:1.2em">${q.t}<div class="umpan ok" hidden style="font-size:.85em;margin-top:.3em"><b>${q.j}</b></div></div></li>`).join('')}</ol><div class="aksi"><button class="btn" data-m></button><button class="btn o" data-u>↺ Sembunyikan</button></div></div><div class="kartu layar"></div></div>`;
    const w = $('.layar', el), jw = $$('.umpan', el), m = $('[data-m]', el); let k = 0;
    const g = () => { jw.forEach((x, i) => x.hidden = i >= k);
      if (k <= 3) { if (!$('.besar', w)) w.innerHTML = `<div class="besar" style="flex:1 1 0;min-height:0">${gelas(0)}</div><p class="lead tx" style="padding:.4em"></p>`; isiGelas(w, [.06, .34, .62, .92][k]); $('.tx', w).innerHTML = k ? 'Setiap jawaban yang benar menambah isi gelasmu.' : s.gelas; }
      else { w.innerHTML = `<p class="lead" style="padding:.2em">Berapa jawabanmu yang benar? Tulis nama jalurmu di buku.</p><div class="kol3 jl3">${JALUR.map((j, i) => `<div class="jl"><div class="gl">${gelas(j.isi)}</div><b>${j.b}</b><span style="font:800 1.4em var(--fd);color:var(--acc)">${j.n}</span><span class="soft" style="font-size:.9em">${s.jalur[i]}</span><div class="hitung" role="group" aria-label="Jumlah siswa jalur ${j.n}"><button class="btn o s" data-j="${i}" data-d="-1" aria-label="Kurangi">−</button><output>${S.jalur[i]}</output><button class="btn o s" data-j="${i}" data-d="1" aria-label="Tambah">+</button></div></div>`).join('')}</div>`;
        $$('[data-j]', w).forEach(b => b.onclick = () => { const i = +b.dataset.j; S.jalur[i] = Math.max(0, S.jalur[i] + +b.dataset.d); $$('output', w)[i].textContent = S.jalur[i]; simpanJalur(); }); }
      m.textContent = k < 3 ? `Buka jawaban nomor ${k + 1}` : 'Tentukan jalur'; m.disabled = k > 3; };
    m.onclick = () => { k++; g(); }; $('[data-u]', el).onclick = () => { k = 0; w.innerHTML = ''; g(); }; g();
  },
  cerita(s, el) {
    el.innerHTML = kpl(s) + `<div class="gk"><div class="kartu layar adegan"></div><div class="sisi"><ol class="kisah">${s.kisah.map(t => `<li>${t}</li>`).join('')}</ol><div class="tanya" hidden>${s.tanya}</div><div class="aksi"><button class="btn" data-m></button><button class="btn o" data-u>↺ Ulang cerita</button></div><div class="wt" hidden>${TIMER_HTML}</div></div></div>`;
    const a = s.adegan($('.layar', el)), li = $$('.kisah li', el), m = $('[data-m]', el), n = li.length; let k = 0;
    const g = () => { li.forEach((x, i) => { x.hidden = i > k; x.classList.toggle('kini', i === Math.min(k, n - 1)); }); const t = k >= n; $('.tanya', el).hidden = !t; $('.wt', el).hidden = !t; m.hidden = t; m.textContent = k === n - 1 ? 'Apa pertanyaannya?' : 'Lanjut cerita'; if (k < n) a.tampil(k); };
    timer(el, s.detik || 60); m.onclick = () => { k++; g(); }; $('[data-u]', el).onclick = () => { k = 0; g(); }; g();
  },
  jembatan(s, el) {
    el.innerHTML = kpl(s) + `<div class="gk3"><div class="kartu layar"><h3>Dunia nyata</h3><div class="svg dn"></div></div><div class="sisi"><p class="lead">${s.soal}</p><ol class="peta">${s.peta.map(p => `<li><span>${p[0]}</span><span aria-label="menjadi">→</span><b>${p[1]}</b></li>`).join('')}</ol><div class="aksi"><button class="btn" data-m></button><button class="btn o" data-u>↺</button></div><div class="umpan an" hidden><b>Kita menganggap:</b> ${s.anggap}</div></div><div class="kartu layar"><h3>Model matematika</h3><div class="md svg"></div></div></div>`;
    s.adegan($('.dn', el)); bukaBertahap(el, '.peta li', $('[data-m]', el), $('[data-u]', el), 'Ubah ke matematika');
    const g = () => { const k = $$('.peta li', el).filter(x => !x.hidden).length; s.model($('.md', el), k); $('.an', el).hidden = k < s.peta.length; };
    ['[data-m]', '[data-u]'].forEach(q => $(q, el).addEventListener('click', g)); g();
  },
  variasi(s, el) {
    el.innerHTML = kpl(s) + `<p class="lead">${s.soal}</p><ol class="vr">${s.butir.map(b => `<li><span class="q">${b.q}</span><span>${b.u}</span><span class="j"><button class="btn o s">Cek jawaban</button><span hidden>${b.j}</span></span></li>`).join('')}</ol><div class="aksi"><button class="btn" data-m></button><button class="btn o" data-u>↺ Ulangi</button><button class="btn o" data-t>Apa yang tetap?</button></div><div class="umpan ok tm" hidden><b>Yang tetap:</b> ${s.tetap}</div>`;
    const li = $$('.vr li', el), tutup = () => { li.forEach((x, i) => { $('.j button', x).hidden = !i; $('.j span', x).hidden = !!i; }); $('.tm', el).hidden = true; };
    li.forEach(x => { $('.j button', x).onclick = e => { e.target.hidden = true; $('.j span', x).hidden = false; }; });
    bukaBertahap(el, '.vr li', $('[data-m]', el), $('[data-u]', el), 'Ubah soalnya', 1); $('[data-u]', el).addEventListener('click', tutup); $('[data-t]', el).onclick = () => { $('.tm', el).hidden = false; }; tutup();
  },
  jalur(s, el) {
    if (!S.jalur) S.jalur = bacaJalur();
    el.innerHTML = kpl(s) + `<div class="aksi"><p class="lead" style="flex:1 1 20em">${s.soal}</p>${TIMER_HTML}<button class="btn o" data-b>Soal baru</button></div><div class="kol3">${JALUR.map((j, i) => `<section class="kartu jk"><header><div class="gl">${gelas(j.isi)}</div><div><b>${j.n}</b><br><span class="soft jm"></span></div><div class="aksi"><button class="btn o s" data-p="${i}">Petunjuk</button><button class="btn o s" data-k="${i}">Jawaban</button></div></header><p class="soft">${s.tugas[i]}</p><ol></ol></section>`).join('')}</div>`;
    const kl = $$('.jk', el); timer(el, s.durasi);
    const isi = () => kl.forEach((x, i) => { const pool = acak(BANK.filter(b => b.level === i + 1 && b.tipe === 'gen' && !b.gambarPerlu && (!s.tag || b.tag === s.tag))), q = []; for (let n = 0; n < s.banyak[i]; n++) { let c, aman = 0; do { c = buatSoal(pool[n % pool.length]).mentah; } while (q.some(z => z.soal === c.soal) && ++aman < 20); q.push(c); }
      $('ol', x).innerHTML = q.map(z => `<li>${z.soal.replace(/ Nilai x adalah …$/, '')}<small class="pt" hidden>${z.petunjuk[0]}</small><small class="kj" hidden>${langkahHTML(z.langkah)}</small></li>`).join(''); });
    $$('[data-p],[data-k]', el).forEach(b => b.onclick = () => { const t = $$(b.dataset.p ? '.pt' : '.kj', b.closest('.jk')), buka = t[0].hidden; t.forEach(x => x.hidden = !buka); });
    $('[data-b]', el).onclick = isi; isi();
    const g = () => kl.forEach((x, i) => { $('.jm', x).textContent = S.jalur[i] ? S.jalur[i] + ' siswa' : JALUR[i].b; }); g(); return { onShow: g };
  },
  cara(s, el) {
    el.innerHTML = kpl(s) + `<p class="lead">${s.soal}</p><div class="kol3" style="grid-template-columns:${innerWidth > 900 ? `repeat(${s.cara.length},minmax(0,1fr))` : '1fr'}">${s.cara.map((c, i) => `<section class="kartu cara tutup"><div class="aksi"><h3 style="flex:1">Cara ${i + 1}: ${c.n}</h3><button class="btn o s" aria-expanded="false">Buka</button></div><div class="isi"></div><p class="soft ket">${c.ket}</p></section>`).join('')}</div><div class="aksi"><button class="btn o" data-t>Cara mana yang kamu pilih?</button></div><div class="umpan tm" hidden><b>${s.banding[0]}</b> ${s.banding[1]}</div>`;
    $$('.cara', el).forEach((x, i) => { $('.isi', x).innerHTML = s.cara[i].g(); $('button', x).onclick = e => { const t = x.classList.toggle('tutup'); e.target.textContent = t ? 'Buka' : 'Tutup'; e.target.setAttribute('aria-expanded', !t); }; });
    $('[data-t]', el).onclick = () => { $('.tm', el).hidden = false; };
  }
};

/* ---------- Papan Kelas: mengingat slide terakhir tiap kelas. Aktif hanya bila dibuka lewat ?kelas=... ---------- */
const PAPAN_ID = CONFIG.id;                                                // sama dengan id di materi.js pada halaman utama
const PAPAN_KELAS = new URLSearchParams(location.search).get('kelas');
function simpanPosisi(i) {
  if (!PAPAN_KELAS) return;
  try { localStorage.setItem(`papan-posisi:${PAPAN_KELAS}:${PAPAN_ID}`, JSON.stringify({ slide: i + 1, daftar: SLIDES.map(s => polos(s.judul || '')), waktu: Date.now() })); } catch (e) { toast('Posisi slide tidak tersimpan.'); }
}
if (PAPAN_KELAS) { document.body.classList.add('kelas'); $('#b-akhiri').hidden = false; $('#b-akhiri').href = '../ruang-guru.html#tutup=' + encodeURIComponent(PAPAN_KELAS); }
let AWAL_RENCANA = 0;                                                      // detik rencana pada slide pembuka pertemuan ini

/* ---------- Jam pelajaran: hitung mundur total alokasi, dibandingkan dengan rencana tiap slide ---------- */
const TOTAL_MENIT = CONFIG.jp * CONFIG.menitJP, TOTAL_DETIK = TOTAL_MENIT * 60;
const RENCANA_MENIT = CONFIG.pertemuan * TOTAL_MENIT;                        // seluruh pertemuan
const RENCANA = (() => { let t = 0; return SLIDES.map(s => { const a = t; t += (s.waktu || 0) * 60; return [a, t]; }); })();
const JUMLAH_DETIK = RENCANA[RENCANA.length - 1][1];
const JAM = { dasar: 0, mulai: null, id: null, tanda: new Set() };          // dasar: ms terkumpul saat dijeda; mulai: Date.now() saat berjalan
const mmss = d => { d = Math.max(0, Math.ceil(d)); return String(Math.floor(d / 60)).padStart(2, '0') + ':' + String(d % 60).padStart(2, '0'); };
const terpakai = () => (JAM.dasar + (JAM.mulai !== null ? Date.now() - JAM.mulai : 0)) / 1000;
function tampilJam() {
  const pita = pitaKini();
  const e = terpakai(), sisa = TOTAL_DETIK - e, ada = JAM.mulai !== null || JAM.dasar > 0, [a, b] = RENCANA[S.aktif].map(v => v - AWAL_RENCANA), w = $('#jam-sisa'), c = $('#jam-jadwal');
  w.textContent = mmss(sisa); w.classList.toggle('habis', sisa <= 0);
  $('#mk').style.left = Math.max(0, Math.min(100, (e + AWAL_RENCANA - pita.t0) / (pita.t1 - pita.t0) * 100)) + '%'; $('#mk').hidden = !ada;
  let t = '', k = ''; c.hidden = !ada; $('#jam-slide').hidden = ada;
  if (ada && e < a) t = 'Lebih cepat ' + mmss(a - e) + '';
  else if (ada && e > b) { t = '⚠ Terlambat ' + mmss(e - b); k = ' tl'; }
  else if (ada) { t = '✓ Sisa slide ' + mmss(b - e); k = ' ok'; }
  c.textContent = t; c.className = 'cw' + k;
  if (JAM.mulai !== null) [[600, 'Sisa 10 menit.'], [300, 'Sisa 5 menit.'], [0, 'Waktu pelajaran habis.']].forEach(([m, pesan]) => { if (sisa <= m && !JAM.tanda.has(m)) { JAM.tanda.add(m); toast(pesan); say(pesan); } });
}
function infoSlide(i) { const s = SLIDES[i], [a, b] = RENCANA[i]; $('#jam-slide').textContent = s.waktu ? `${s.waktu} menit` : 'Tambahan'; tampilJam(); }
function infoKet() { const sel = JUMLAH_DETIK - RENCANA_MENIT * 60; $('#jam-ket').hidden = !sel; $('#jam-ket').textContent = `dari ${TOTAL_MENIT} menit (${CONFIG.jp} JP)` + (sel ? ` · ⚠ jumlah waktu slide ${JUMLAH_DETIK / 60} menit, cek Panel guru` : ''); }
function labelJam() { const jalan = JAM.mulai !== null; $('#b-jam').textContent = jalan ? 'Jeda jam' : (JAM.dasar > 0 ? 'Lanjut jam' : 'Mulai jam'); }
function jamToggle() {
  if (JAM.mulai !== null) { JAM.dasar += Date.now() - JAM.mulai; JAM.mulai = null; clearInterval(JAM.id); JAM.id = null; }
  else { if (!JAM.dasar) AWAL_RENCANA = RENCANA[S.aktif][0]; JAM.mulai = Date.now(); JAM.id = setInterval(tampilJam, 500); }
  labelJam(); tampilJam();
}
function jamReset() { clearInterval(JAM.id); JAM.id = null; JAM.dasar = 0; JAM.mulai = null; JAM.tanda.clear(); labelJam(); tampilJam(); }
function isiRencana() {
  const sel = JUMLAH_DETIK - RENCANA_MENIT * 60;
  $('#wkt-ket').textContent = sel === 0 ? `Jumlah waktu slide ${JUMLAH_DETIK / 60} menit, tepat sama dengan ${CONFIG.pertemuan} pertemuan x ${CONFIG.jp} JP x ${CONFIG.menitJP} menit.`
    : `⚠ Jumlah waktu slide ${JUMLAH_DETIK / 60} menit, ${sel > 0 ? 'lebih' : 'kurang'} ${Math.abs(sel) / 60} menit dari ${RENCANA_MENIT} menit. Ubah nilai waktu pada SLIDES.`;
  $('#wkt-tab').innerHTML = '<thead><tr><th scope="col">No</th><th scope="col">Tahap</th><th scope="col">Slide</th><th scope="col">Menit</th><th scope="col">Rencana (menit ke-)</th></tr></thead><tbody>'
    + SLIDES.map((s, i) => `<tr${i === S.aktif ? ' aria-current="true"' : ''}><td>${i + 1}</td><td>${esc(s.label || s.tipe)}</td><td>${esc(polos(s.judul || ''))}</td><td>${s.waktu || 0}</td><td>${RENCANA[i][0] / 60} sampai ${RENCANA[i][1] / 60}</td></tr>`).join('') + '</tbody>';
}
$('#b-jam').onclick = jamToggle;
(() => { let siap = false; const b = $('#b-jam-reset'); b.onclick = () => { if (!siap) { siap = true; b.textContent = 'Klik sekali lagi untuk mengatur ulang'; setTimeout(() => { siap = false; b.textContent = 'Atur ulang jam'; }, 3500); return; }
  siap = false; b.textContent = 'Atur ulang jam'; jamReset(); $('#st-jam').textContent = 'Jam kembali ke ' + mmss(TOTAL_DETIK) + '.'; }; })();

/* ---------- Navigasi ---------- */
const stage = $('#stage'), ONSHOW = [];
/* Pita tahap: Buka, Niteni, Nirokke, Nambahi, Tutup. Lebarnya sebanding dengan waktu; ketuk untuk melompat. */
const TAHAP = SLIDES.reduce((a, s, i) => { if (!s.waktu) return a; const k = a[a.length - 1]; if (k && k.n === s.n && k.p === s.p) { k.z = i; k.t1 = RENCANA[i][1]; } else a.push({ n: s.n, p: s.p, a: i, z: i, t0: RENCANA[i][0], t1: RENCANA[i][1] }); return a; }, []);
const PITA = CONFIG.pertemuan > 2, pitaKini = () => { const p = SLIDES[S.aktif].p || CONFIG.pertemuan, t = TAHAP.filter(x => x.p === p); return PITA && t.length ? { p, t0: t[0].t0, t1: t[t.length - 1].t1 } : { p: 0, t0: 0, t1: JUMLAH_DETIK }; };   // banyak pertemuan: pita hanya memuat pertemuan yang dibuka
function pasangTahap() { const pb = $('#pb'); TAHAP.forEach((t, i) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'tahap'; b.style.flexGrow = t.t1 - t.t0; b.innerHTML = `<i></i><span>${t.n}</span>`; b.onclick = () => go(t.a); pb.insertBefore(b, $('#mk')); }); }
function tampilTahap(i) { const pt = pitaKini().p; $$('.tahap').forEach((b, k) => { const t = TAHAP[k]; b.hidden = !!pt && t.p !== pt; const isi = i > t.z ? 1 : i < t.a ? 0 : (RENCANA[i][1] - t.t0) / (t.t1 - t.t0); $('i', b).style.width = isi * 100 + '%'; b.setAttribute('aria-current', i >= t.a && i <= t.z); }); }
/* KBC (Kurikulum Berbasis Cinta, Kepdirjen Pendis 6077/2025): CONFIG.kbc = {cinta: [2 topik Panca Cinta], dpl: [2 dimensi profil lulusan], integrasi: 'materi integrasi KBC', nilai: {t, contoh}}.
   Ditampilkan di slide Tujuan dan Refleksi; rinciannya masuk ke catatan guru slide Tujuan. */
if (CONFIG.kbc) { const k = CONFIG.kbc, t = SLIDES.find(s => s.id === 'tujuan'), r = SLIDES.find(s => s.tipe === 'refleksi');
  if (t) t.catatan = `${t.catatan || ''} KBC. Topik Panca Cinta: ${k.cinta.join(' dan ')}. Materi integrasi KBC: ${k.integrasi} Dimensi profil lulusan: ${k.dpl.join(' dan ')}.`.trim();
  if (r && k.nilai) r.catatan = `${r.catatan || ''} Renungan (KBC) dibahas lisan 1 menit setelah tiket keluar; tidak dinilai.`.trim(); }
if (MODEL[CONFIG.model]) { const t = SLIDES.find(s => s.id === 'tujuan'); if (t) t.catatan = `${t.catatan || ''} Model pembelajaran: ${MODEL[CONFIG.model].n}. Sintaks, nomor slide, dan diferensiasinya ada di Panel guru, tab Model dan diferensiasi.`.trim(); }
function renderSemua() {
  TIM.forEach(clearInterval); TIM.clear(); TIM_PN.forEach(clearInterval); TIM_PN.clear(); stage.innerHTML = ''; ONSHOW.length = 0;
  SLIDES.forEach((s, i) => { const el = document.createElement('section'); el.className = 'slide'; el.dataset.tipe = s.tipe; el.hidden = true; el.setAttribute('aria-label', `Slide ${i + 1}: ${polos(s.judul || '')}`);
    stage.append(el); ONSHOW[i] = (RENDER[s.tipe] || RENDER.materi)(s, el) || {}; });
}
function resetSemua() { Object.assign(S, { xp: 0, streak: 0, badges: [], skor: {}, rating: {}, salah: [] }); hud(); renderSemua(); go(0); }
function go(i) {
  i = Math.max(0, Math.min(SLIDES.length - 1, i)); const els = $$('.slide', stage); els.forEach((e, j) => e.hidden = j !== i);
  els[i].classList.remove('in'); void els[i].offsetWidth; els[i].classList.add('in'); stage.scrollTop = 0; S.aktif = i; simpanPosisi(i); jadwalPas(); if (ONSHOW[i].onShow) ONSHOW[i].onShow();
  $('#cnt').textContent = `${SLIDES[i].p ? 'Pertemuan ' + SLIDES[i].p + ' · ' : ''}${i + 1} / ${SLIDES.length}`; tampilTahap(i); infoSlide(i); 
  $('#b-prev').disabled = i === 0; $('#b-next').disabled = i === SLIDES.length - 1; say(`Slide ${i + 1} dari ${SLIDES.length}: ${polos(SLIDES[i].judul || '')}`);
  try { history.replaceState(null, '', '#' + (i + 1)); } catch (e) { /* pratinjau tersandbox: navigasi tetap jalan */ }
}
const tema = () => { const r = document.documentElement; r.dataset.theme = r.dataset.theme === 'dark' ? 'light' : 'dark'; };
const penuh = () => { try { const p = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); if (p) p.catch(() => {}); } catch (e) {} };

/* ---------- Dialog menu & panel guru ---------- */
const dm = $('#dm'), dg = $('#dg');
function bukaMenu() { const tot = SLIDES.reduce((a, s) => a + (s.waktu || 0), 0); $('#mt').textContent = tot ? `Alur ${tot} menit dari ${RENCANA_MENIT} menit (${CONFIG.pertemuan} x ${CONFIG.jp} JP)` + (tot === RENCANA_MENIT ? '' : ' · ⚠ tidak sama') : '';
  $('#mg').innerHTML = SLIDES.map((s, i) => `${PITA && (!i || SLIDES[i - 1].p !== s.p) ? `<h3>${s.p ? 'Pertemuan ' + s.p : 'Tambahan'}</h3>` : ''}<button type="button" data-ke="${i}" ${i === S.aktif ? 'aria-current="true"' : ''}><small>${i + 1} · ${s.n}${s.p ? ' · Pertemuan ' + s.p : ''} · ${s.label || s.tipe}${s.waktu ? ' · ' + s.waktu + ' mnt' : ''}</small>${esc(polos(s.judul || ''))}</button>`).join(''); dm.showModal(); }
function tabGuru(n) { $$('[data-tab]', dg).forEach(b => b.setAttribute('aria-selected', b.dataset.tab === n)); $$('[data-p]', dg).forEach(p => p.hidden = p.dataset.p !== n); }
function bukaGuru(n = 'alat') { const s = SLIDES[S.aktif]; $('#cat-meta').textContent = `Slide ${S.aktif + 1} · ${s.label || s.tipe}${s.waktu ? ' · sekitar ' + s.waktu + ' menit' : ''}`; $('#cat-isi').textContent = s.catatan || 'Belum ada catatan untuk slide ini.';
  const per = l => BANK.filter(b => b.level === l).length; $('#kisi').textContent = `Bank soal: Level 1 = ${per(1)} butir, Level 2 = ${per(2)}, Level 3 = ${per(3)}${per(4) ? `, Pengayaan = ${per(4)}` : ''}. Total ${BANK.length} butir (soal bertipe gen menghasilkan angka baru setiap kali). Dari spreadsheet: ${SHEET_SOAL.latihan.length + SHEET_SOAL.penentu.length + SHEET_SOAL.ingat.length + SHEET_SOAL.juara.length} soal.`; isiRencana(); isiModel(); tabGuru(n); if (!dg.open) dg.showModal(); }
[dm, dg].forEach(d => d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-x]')) d.close(); }));
$('#mdl-isi').onclick = e => { const b = e.target.closest('[data-ke]'); if (b) { dg.close(); go(+b.dataset.ke); } };
$('#mg').onclick = e => { const b = e.target.closest('[data-ke]'); if (b) { dm.close(); go(+b.dataset.ke); } };
$$('[data-tab]', dg).forEach(b => b.onclick = () => tabGuru(b.dataset.tab));
$('#o-kunci').onchange = e => document.body.classList.toggle('kunci', e.target.checked);
$('#o-jenjang').onchange = e => { document.documentElement.dataset.jenjang = e.target.value; };
$('#b-ke-alat').onclick = () => { dg.close(); bukaAlat('undian'); };
(() => { let siap = false; const b = $('#b-reset'); b.onclick = () => { if (!siap) { siap = true; b.textContent = 'Klik sekali lagi untuk menghapus'; setTimeout(() => { siap = false; b.textContent = 'Hapus semua poin siswa'; }, 3500); return; } siap = false; b.textContent = 'Hapus semua poin siswa'; resetSemua(); $('#st-reset').textContent = 'Semua poin sudah dihapus.'; }; })();

/* Generator paket soal */
let PAKET = [];
$('#b-paket').onclick = () => { const jml = { 1: +$('#j1').value || 0, 2: +$('#j2').value || 0, 3: +$('#j3').value || 0, 4: +$('#j4').value || 0 }; PAKET = paket(jml); const bahas = $('#o-bahas').checked;
  $('#paket-out').innerHTML = PAKET.map(q => `<li><small class="soft">Level ${q.level} · ${q.kognitif} · ${q.tp} · ${q.id}</small><div>${q.soal}</div><ol style="list-style:upper-alpha">${q.opsi.map((o, i) => `<li class="${i === q.kunci ? 'k' : ''}">${o}${i === q.kunci ? ' ✓' : ''}</li>`).join('')}</ol>${bahas && q.pembahasan ? `<div class="soft">Pembahasan: ${q.pembahasan}</div>` : ''}</li>`).join('');
  $('#st-paket').textContent = PAKET.length ? `${PAKET.length} soal dibuat.` : 'Isi jumlah soal minimal 1.'; $('#b-salin').disabled = !PAKET.length; $('#paket-teks').hidden = true; };
$('#b-salin').onclick = () => { const bahas = $('#o-bahas').checked, L = [`PAKET SOAL: ${polos(CONFIG.judul)}`, `${CONFIG.sekolah} · ${CONFIG.mapel} · Kelas ${CONFIG.kelas} · Fase ${CONFIG.fase}`, `Guru: ${CONFIG.guru}`, 'Nama: ....................   Kelas: ......   Tanggal: ..........', ''];
  PAKET.forEach((q, n) => { L.push(`${n + 1}. [Level ${q.level} · ${q.kognitif}] ${polos(q.soal)}`); q.opsi.forEach((o, i) => L.push(`   ${HURUF[i]}. ${polos(o)}`)); L.push(''); });
  L.push('KUNCI JAWABAN'); PAKET.forEach((q, n) => L.push(`${n + 1}. ${HURUF[q.kunci]}${bahas && q.pembahasan ? ' | ' + polos(q.pembahasan) : ''}`));
  const t = L.join('\n'), ta = $('#paket-teks'), st = $('#st-paket'), cad = () => { ta.value = t; ta.hidden = false; ta.focus(); ta.select(); st.textContent = 'Teks sudah dipilih. Tekan Ctrl+C untuk menyalin.'; };
  try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(() => { st.textContent = 'Paket soal tersalin. Tempel ke Word atau Google Docs.'; }).catch(cad); else cad(); } catch (e) { cad(); } };

/* ---------- Event global ---------- */
$('#b-prev').onclick = () => go(S.aktif - 1); $('#b-next').onclick = () => go(S.aktif + 1);
$('#b-menu').onclick = bukaMenu; $('#b-guru').onclick = () => bukaGuru(); $('#b-tema').onclick = tema; $('#b-penuh').onclick = penuh;
document.addEventListener('keydown', e => {
  if (e.altKey || e.ctrlKey || e.metaKey || e.defaultPrevented || $('dialog[open]')) return;
  const t = e.target; if (t.closest('input, textarea, select') || t.closest('[role=tab]') && ['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
  const k = e.key;
  if (k === 'ArrowRight' || k === 'PageDown') { e.preventDefault(); go(S.aktif + 1); }
  else if (k === 'ArrowLeft' || k === 'PageUp') { e.preventDefault(); go(S.aktif - 1); }
  else if (k === ' ' && !t.closest('button, summary, a')) { e.preventDefault(); go(S.aktif + (e.shiftKey ? -1 : 1)); }
  else if (k === 'Home') { e.preventDefault(); go(0); } else if (k === 'End') { e.preventDefault(); go(SLIDES.length - 1); }
  else if (/^[fF]$/.test(k)) penuh(); else if (/^[mM]$/.test(k)) bukaMenu(); else if (/^[gG]$/.test(k)) bukaGuru(); else if (/^[tT]$/.test(k)) tema();
  else if (/^[jJ]$/.test(k)) jamToggle();
  else if (/^[rR]$/.test(k)) bukaAlat('undian'); else if (/^[wW]$/.test(k)) bukaAlat('waktu');
});
let tx = null;
stage.addEventListener('touchstart', e => { tx = e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null; }, { passive: true });
stage.addEventListener('touchend', e => { if (!tx) return; const dx = e.changedTouches[0].clientX - tx[0], dy = e.changedTouches[0].clientY - tx[1]; tx = null;
  if (Math.abs(dx) > 90 && Math.abs(dx) > Math.abs(dy) * 2 && !e.target.closest('input, table, [data-geser]')) go(S.aktif + (dx < 0 ? 1 : -1)); }, { passive: true });

/* ---------- LKPD cetak ---------- */
const CETAK_LKPD = `
@page{size:A4;margin:11mm}
@media print{
  :root{color-scheme:light}
  html,body{height:auto;margin:0;background:#fff!important}
  body>*:not(#lkpd){display:none!important}
  #lkpd{display:block;color:#000;font:10.5pt/1.4 "Segoe UI",system-ui,sans-serif}
  #lkpd h1{font-size:14pt;line-height:1.3}#lkpd h2{font-size:11pt;line-height:1.3;margin:3.5mm 0 1mm}#lkpd p{margin:0 0 1mm}
  #lkpd .id{display:grid;grid-template-columns:2fr 1fr 1fr;gap:4mm;margin-top:2mm;border-bottom:.5mm solid #000;padding-bottom:2mm}
  #lkpd svg{display:block;margin:1mm auto;max-width:100%}
  #lkpd .isi{border-bottom:.2mm solid #777;height:6.5mm}
  #lkpd table{font-size:8.5pt;margin-top:3mm;break-inside:avoid}#lkpd td,#lkpd th{border:.2mm solid #000;padding:.7mm 1.2mm;vertical-align:top}
}`;
function bidangLKPD({ nama, titik: T }) {
  const U = 6.5, m = 5, W = 16 * U + 2 * m, H = 12 * U + 2 * m, X = x => m + (x + 8) * U, Y = y => m + (6 - y) * U;
  const grs = (x1, y1, x2, y2, utama) => `<line x1="${X(x1)}" y1="${Y(y1)}" x2="${X(x2)}" y2="${Y(y2)}" stroke="#000" stroke-width="${utama ? .45 : .12}"/>`;
  let g = '';
  for (let x = -8; x <= 8; x++) { g += grs(x, -6, x, 6, !x); if (x && Math.abs(x) < 8) g += `<text x="${X(x)}" y="${Y(0) + 3.2}" text-anchor="middle">${tanda(x)}</text>`; }
  for (let y = -6; y <= 6; y++) { g += grs(-8, y, 8, y, !y); if (y && Math.abs(y) < 6) g += `<text x="${X(0) - 1}" y="${Y(y) + 1}" text-anchor="end">${tanda(y)}</text>`; }
  g += `<text x="${X(8) + 1}" y="${Y(0) + 1}">x</text><text x="${X(0) + 1}" y="${Y(6) - 1}">y</text>`;
  if (T.length > 1) g += `<polygon points="${pts({ X, Y }, T)}" fill="#000" fill-opacity=".1" stroke="#000" stroke-width=".6"/>`;
  T.forEach(([x, y], i) => { g += `<circle cx="${X(x)}" cy="${Y(y)}" r="1"/><text font-size="4" font-weight="700" x="${X(x) + 1.3}" y="${Y(y) - 1.3}">${nama[i]}</text>`; });
  return `<svg viewBox="0 0 ${W} ${H}" style="width:${W}mm;height:${H}mm" font-size="2.8" role="img" aria-label="Bidang Kartesius ${nama.join('')}">${g}</svg>`;
}
function htmlLKPD() {
  return `<h1>${LKPD.judul}</h1><p>${CONFIG.mapel} Kelas ${CONFIG.kelas} · ${CONFIG.sekolah}</p><div class="id"><span>Nama:</span><span>Kelas:</span><span>Tanggal:</span></div>`
    + LKPD.soal.map((q, i) => `<h2>${i + 1}. ${q.judul}</h2>${q.teks.map(t => `<p>${t}</p>`).join('')}${q.bidang ? bidangLKPD(q.bidang) : ''}${q.akhir ? `<p>${q.akhir}</p>` : ''}${'<div class="isi"></div>'.repeat(q.baris || 0)}`).join('')
    + `<table><tr><th>Rubrik (diisi guru)</th><th>Skor 3</th><th>Skor 2</th><th>Skor 1</th><th>Nilai</th></tr>${LKPD.rubrik.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}<td></td></tr>`).join('')}<tr><td colspan="4">Jumlah (maksimum ${LKPD.rubrik.length * 3}; kosong = 0)</td><td></td></tr></table>`;
}
if (typeof LKPD !== 'undefined') {                                          // materi tanpa LKPD tidak menampilkan tombol cetaknya
  document.head.append(Object.assign(document.createElement('style'), { textContent: CETAK_LKPD }));
  $('#lkpd').innerHTML = htmlLKPD(); $('#w-lkpd').hidden = false;
  $('#b-lkpd').onclick = () => { dg.close(); window.print(); };
}
$('#w-j4').hidden = !BANK.some(b => b.level === 4);

/* ---------- Mulai ---------- */
document.documentElement.dataset.jenjang = CONFIG.jenjang; $('#o-jenjang').value = CONFIG.jenjang;
document.documentElement.dataset.theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
if (location.protocol === 'file:') $('#b-rumah').href = '../index.html';
$('#brand').textContent = `${CONFIG.singkat} · ${CONFIG.mapel} ${CONFIG.kelas}`; document.title = `${polos(CONFIG.judul)} — ${CONFIG.mapel} · ${CONFIG.sekolah}`;
pasangTahap(); renderSemua(); pasangAlat(); hud(); labelJam(); infoKet();
let awal = parseInt(location.hash.slice(1), 10);
if (PAPAN_KELAS && awal > 1) try {                                          // susunan slide berubah: cari judul yang sama
  const p = JSON.parse(localStorage.getItem(`papan-posisi:${PAPAN_KELAS}:${PAPAN_ID}`)), t = p && p.daftar[awal - 1], j = SLIDES.map(s => polos(s.judul || ''));
  if (t && j[awal - 1] !== t && j.includes(t)) awal = j.indexOf(t) + 1;
} catch (e) { /* tidak ada catatan posisi */ }
go(Number.isNaN(awal) ? 0 : awal - 1);
