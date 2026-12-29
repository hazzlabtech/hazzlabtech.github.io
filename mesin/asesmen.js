/* @file: mesin/asesmen.js. Halaman Asesmen: daftar asesmen dari spreadsheet, dibuka dengan PIN, lalu ditayangkan.
   Soal asesmen tidak pernah ditulis di repositori. Spreadsheet baru mengirim soal bila kunci sambungan dan PIN cocok.
   Setelah berhasil dibuka saat online, soal disimpan di laptop ini dalam keadaan terkunci (AES-GCM, kuncinya diturunkan dari PIN),
   supaya tetap bisa dibuka tanpa internet dengan PIN yang sama. */
"use strict";
let IDENTITAS = null, PAKET = null;
const PETUNJUK = [
  'Tulis nama, kelas, dan paket soal di lembar jawabanmu.',
  'Soalnya berbentuk uraian. Makin besar nomornya, makin tinggi levelnya dan makin besar skornya.',
  'Tuliskan langkah pengerjaan runtut ke bawah. Langkah yang benar tetap diberi skor walaupun hasil akhirnya keliru.',
  'Kerjakan sendiri, tanpa kalkulator. Desimal ditulis dengan koma, misalnya 7,5.',
  'Setiap layar memuat soal paket A (kolom kiri) dan paket B (kolom kanan). Kerjakan paket milikmu saja.',
  'Waktu {menit} menit. Setiap soal punya batas waktu sendiri (lihat jam di pojok kanan atas), dan soal berganti otomatis saat waktunya habis.'
];
/* Untuk mapel Informatika, butir 3 dan 4 petunjuk diganti (murid menggambar tree, graph, atau diagram). */
const PETUNJUK_INF = { 2: 'Tulis langkah atau alasanmu dengan rapi. Bila soal meminta gambar, beri keterangan yang jelas: nama simpul dan ujung panah pada tree atau graph, judul dan label sumbu pada diagram.', 3: 'Kerjakan sendiri. Gambar dan langkah yang benar tetap diberi skor walaupun jawaban akhirnya keliru.' };
/* Bila ada layar PG, butir 2 dan 3 petunjuk diganti. */
const PETUNJUK_PG = { 1: () => `Ada ${PAKET.A.filter(isPG).reduce((n, q) => n + q.tanya.length, 0)} soal pilihan ganda dan ${PAKET.A.filter(q => !isPG(q)).length} soal uraian. Untuk pilihan ganda, tulis nomor dan huruf jawabanmu, misalnya 1. B.`, 2: () => 'Soal uraian makin tinggi levelnya dan makin besar skornya. Tulis alasan atau langkahmu dengan rapi.' };
const petunjuk = () => { const pg = PAKET.A.some(isPG); return PETUNJUK.map((p, i) => (pg && PETUNJUK_PG[i] && PETUNJUK_PG[i]()) || (/informatika/i.test(IDENTITAS.mapel) && PETUNJUK_INF[i]) || p); };
/* Teks dari spreadsheet tidak boleh menjadi kode: hanya tag tanpa atribut di bawah ini yang dibiarkan. <big> = baris data yang ditulis besar. */
const amanA = t => String(t == null ? '' : t).trim().replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
  .replace(/&lt;(\/?(?:b|i|u|sup|sub|table|tr|th|td|big))&gt;/gi, '<$1>').replace(/&lt;br\s*\/?&gt;/gi, '<br>').replace(/\r?\n/g, '<br>');
const isian = (x, awal) => ['a', 'b', 'c'].map(h => x[awal + ' ' + h]).filter(v => v != null && String(v).trim()).map(amanA);
/* Baris lembar SoalAsesmen menjadi PAKET. Melempar galat yang bisa dibaca guru bila isinya belum lengkap. */
function susun(d) {
  const a = d.asesmen || {}, pk = { A: [], B: [] };
  (d.soal || []).forEach(x => {
    const p = String(x.Paket || '').trim().toUpperCase(); if (!pk[p]) return;
    pk[p].push({ no: +x.No, level: /^pg$/i.test(String(x.Level || '').trim()) ? 'PG' : +x.Level || +x.No, skor: +x.Skor || 0, menit: +String(x.Menit).replace(',', '.') || 0, stimulus: amanA(x.Stimulus), tanya: isian(x, 'Tanya'), kunci: isian(x, 'Kunci') });
  });
  ['A', 'B'].forEach(p => pk[p].sort((x, y) => x.no - y.no));
  if (!pk.A.length) throw new Error('Lembar SoalAsesmen belum berisi soal paket A untuk asesmen ini.');
  if (pk.A.length !== pk.B.length || pk.A.some((q, i) => q.no !== pk.B[i].no)) throw new Error('Nomor soal paket A dan paket B harus sama.');
  const kurang = [...pk.A, ...pk.B].find(q => !q.tanya.length || !q.menit);
  if (kurang) throw new Error(`Soal nomor ${kurang.no}: kolom Tanya a dan Menit wajib diisi.`);
  IDENTITAS = { judul: String(a.Judul || 'Asesmen'), sub: String(a.Sub || ''), mapel: String(a.Mapel || 'Matematika'), kelas: String(a.Kelas || ''), sekolah: 'MTs An-Nawawi 01 Berjan', menit: 65 };
  PAKET = pk;
}
const $ = s => document.querySelector(s);
/* Mesin tayangan (diambil dari tayangan PH yang disetujui guru). Isinya diisi oleh susun() di bawah. */
let idx = 0, guru = false, durasi = 65, dipakai = 0, t0 = 0, jalan = false, selesai = false, terakhir = -1, toastT = null;
const PILIHAN_MENIT = [60, 65];
/* Waktu tiap soal = saran waktu di soal (menit) yang diskalakan ke total waktu terpilih, dibulatkan dengan sisa terbesar. */
function alokasi() {
  const base = PAKET.A.map(q => q.menit), jml = base.reduce((a, b) => a + b, 0), raw = base.map(m => m * durasi / jml), f = raw.map(Math.floor);
  const kurang = durasi - f.reduce((a, b) => a + b, 0);
  raw.map((r, i) => [r - f[i], i]).sort((a, b) => b[0] - a[0]).slice(0, kurang).forEach(([, i]) => f[i]++);
  return f;
}
function batas() { let c = 0; return alokasi().map(m => (c += m * 60)); }
const sudahMulai = () => jalan || dipakai > 0 || selesai;

/* Layar PG (kolom Level = PG) berisi beberapa butir pilihan ganda. Nomor butir dihitung berurutan, lalu soal uraian melanjutkan nomornya. */
const isPG = q => String(q.level).toUpperCase() === 'PG';
const nomorAwal = i => PAKET.A.slice(0, i).reduce((n, q) => n + (isPG(q) ? q.tanya.length : 1), 1);
const labelSoal = i => { const a = nomorAwal(i), q = PAKET.A[i]; return isPG(q) && q.tanya.length > 1 ? `Soal ${a}–${a + q.tanya.length - 1}` : `Soal ${a}`; };
const bentuk = () => { const pg = PAKET.A.filter(isPG).reduce((n, q) => n + q.tanya.length, 0), ur = PAKET.A.filter(q => !isPG(q)).length; return pg ? `${pg} pilihan ganda dan ${ur} uraian` : `${ur} soal uraian`; };
function slides() {
  return [{ t: 'judul', n: 'Judul' }, { t: 'petunjuk', n: 'Petunjuk' }, ...PAKET.A.map((s, i) => ({ t: 'soal', n: `${labelSoal(i)} · ${isPG(s) ? 'Pilihan ganda' : 'Level ' + s.level}`, s, b: PAKET.B[i], i })), { t: 'selesai', n: 'Selesai' }];
}
function html(sl) {
  if (sl.t === 'judul') return `<div class="slide"><h1>${esc(IDENTITAS.judul)}</h1><p class="sub">${esc(IDENTITAS.sub)}</p>
    <div class="pilih"><span class="pk-chip">Kolom kiri: Paket A</span><span class="pk-chip b">Kolom kanan: Paket B</span></div>
    <div class="durasi">Waktu mengerjakan:${PILIHAN_MENIT.map(m => `<button data-durasi="${m}" class="${m === durasi ? 'on' : ''}"${sudahMulai() ? ' disabled' : ''}>${m} menit</button>`).join('')}</div>
    <div class="info"><span>Mata pelajaran: <b>${esc(IDENTITAS.mapel)}</b></span><span>Kelas: <b>${esc(IDENTITAS.kelas)}</b></span><span>Waktu: <b>${durasi} menit</b></span><span>Bentuk: <b>${bentuk()}</b></span><span><b>${IDENTITAS.sekolah}</b></span></div></div>`;
  if (sl.t === 'petunjuk') return `<div class="slide"><h2>Petunjuk mengerjakan</h2><ol class="pt">${petunjuk().map(p => `<li>${p.replace('{menit}', durasi)}</li>`).join('')}</ol></div>`;
  if (sl.t === 'selesai') return `<div class="slide selesai"><h1>Waktu mengerjakan selesai</h1><p class="sub">Periksa lagi nama, kelas, dan paket soal di lembar jawabanmu, lalu kumpulkan.</p></div>`;
  const s = sl.s, kol = (q, k) => `<div class="pk${k === 'B' ? ' b' : ''}"><div class="lbl">Paket ${k}</div><div class="badan">${q.stimulus}<ol class="tanya${isPG(q) ? ' pg' : q.tanya.length === 1 ? ' tunggal' : ''}"${isPG(q) ? ` start="${nomorAwal(sl.i)}"` : ''}>${q.tanya.map(t => `<li>${t}</li>`).join('')}</ol></div></div>`;
  return `<div class="slide"><div class="atas"><span class="no">${labelSoal(sl.i)}</span><span class="lv">${isPG(s) ? 'Pilihan ganda' : 'Level ' + s.level}</span><span class="sk">Skor ${isPG(s) ? s.skor / s.tanya.length + ' per butir' : s.skor} · waktu ${alokasi()[s.no - 1]} menit</span></div>
    <div class="isi">${kol(s, 'A')}${kol(sl.b, 'B')}</div></div>`;
}
function render() {
  const S = slides();
  $('#isi').innerHTML = S.map(html).join('') + '<div id="pembahasan"></div>';
  $('#menu').innerHTML = S.map((s, i) => `<button data-go="${i}">${i + 1}. ${s.n}</button>`).join('');
  $('#jd').textContent = `${IDENTITAS.judul} · ${IDENTITAS.mapel} ${IDENTITAS.kelas}`;
  go(Math.min(idx, S.length - 1));
}
function go(i) {
  const S = slides(); idx = Math.max(0, Math.min(S.length - 1, i));
  document.querySelectorAll('.slide').forEach((el, k) => el.classList.toggle('aktif', k === idx));
  document.querySelectorAll('#menu button').forEach((el, k) => el.classList.toggle('on', k === idx));
  $('#nomor').textContent = `${idx + 1} / ${S.length}`;
  $('#bar i').style.width = (idx / (S.length - 1) * 100) + '%';
  $('#prev').disabled = idx === 0; $('#next').disabled = idx === S.length - 1;
  $('#bahasBtn').style.visibility = S[idx].t === 'soal' ? 'visible' : 'hidden';
  pas();
  tutupBahas();
}
function bukaBahas() {
  const sl = slides()[idx]; if (!guru || sl.t !== 'soal') return;
  const el = $('#pembahasan'), daftar = q => `<ol class="${isPG(q) ? 'pg' : q.kunci.length === 1 ? 'tunggal' : ''}"${isPG(q) ? ` start="${nomorAwal(sl.i)}"` : ''}>${q.kunci.map(k => `<li>${k}</li>`).join('')}</ol>`;
  el.innerHTML = `<button class="btn tutup" data-tutup>Tutup</button><h3>Pembahasan ${labelSoal(sl.i).replace('Soal', 'soal')}</h3><div class="dua"><div><h4>Paket A</h4>${daftar(sl.s)}</div><div><h4 style="color:var(--emas)">Paket B</h4>${daftar(sl.b)}</div></div>`;
  el.classList.add('buka');
  let f = 38; el.style.fontSize = f + 'px';
  while (el.scrollHeight > el.clientHeight + 1 && f > 24) { f -= 1; el.style.fontSize = f + 'px'; }
}
/* Huruf tiap kolom dikecilkan sampai muat, paling kecil 28px (setara pada layar 1920 x 1080). Kedua kolom memakai ukuran yang sama. */
function pas() {
  const sl = document.querySelectorAll('.slide')[idx]; if (!sl) return;
  const b = [...sl.querySelectorAll('.pk .badan')]; if (!b.length) return;
  let f = 40; const luap = () => b.some(e => e.scrollHeight > e.clientHeight + 1 || e.scrollWidth > e.clientWidth + 1);
  b.forEach(e => e.style.fontSize = f + 'px');
  while (luap() && f > 28) { f -= 1; b.forEach(e => e.style.fontSize = f + 'px'); }
  b.forEach(e => e.style.overflow = luap() ? 'auto' : 'hidden');
}
function tutupBahas() { const el = $('#pembahasan'); if (el) el.classList.remove('buka'); }
const fmt = x => { x = Math.max(0, Math.ceil(x)); return `${String(Math.floor(x / 60)).padStart(2, '0')}:${String(x % 60).padStart(2, '0')}`; };
const lewat = () => dipakai + (jalan ? (Date.now() - t0) / 1000 : 0);
function kabar(t) { const el = $('#toast'); el.textContent = t; el.classList.add('buka'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('buka'), 4000); }
function jam() {
  const el = $('#jam'), btn = $('#jamBtn');
  if (!sudahMulai()) { $('#jamLbl').textContent = 'Total'; el.textContent = fmt(durasi * 60); el.className = ''; $('#total').textContent = ''; btn.textContent = 'Mulai'; return; }
  const e = lewat(), B = batas(), k = B.findIndex(b => e < b);
  if (k === -1) {
    if (!selesai) { selesai = true; jalan = false; dipakai = B[B.length - 1]; go(slides().length - 1); kabar('Waktu mengerjakan selesai'); }
    $('#jamLbl').textContent = 'Selesai'; el.textContent = '00:00'; el.className = 'habis'; $('#total').textContent = ''; btn.textContent = 'Ulang'; return;
  }
  if (k !== terakhir) { if (terakhir !== -1) kabar(`Waktu soal ${terakhir + 1} habis. Lanjut ke soal ${k + 1}.`); terakhir = k; go(2 + k); }
  const sisaSoal = B[k] - e;
  $('#jamLbl').textContent = `Soal ${k + 1}`; el.textContent = fmt(sisaSoal); el.className = sisaSoal <= 60 ? 'kuning' : '';
  $('#total').textContent = 'total ' + fmt(B[B.length - 1] - e); btn.textContent = jalan ? 'Jeda' : 'Lanjut';
}
function toggleJam() {
  if (selesai) { selesai = false; dipakai = 0; jalan = false; terakhir = -1; render(); go(0); jam(); return; }
  if (jalan) { dipakai += (Date.now() - t0) / 1000; jalan = false; }
  else { const awal = !sudahMulai(); jalan = true; t0 = Date.now(); if (awal) render(); }
  jam();
}
function setGuru(v) { guru = v; $('#panggung').classList.toggle('mode-guru', guru); $('#tanyaGuru').classList.remove('buka'); tutupBahas(); }
function toggleGuru() { if (guru) setGuru(false); else $('#tanyaGuru').classList.add('buka'); }
function skala() { const p = $('#panggung'), k = Math.min(innerWidth / 1920, innerHeight / 1080); p.style.transform = `translate(-50%,-50%) scale(${k})`; }
document.addEventListener('click', e => {
  if (!PAKET) return;
  const t = e.target.closest('button'); if (!t) { $('#menu').classList.remove('buka'); return; }
  if (t.id === 'keluar') return keluar();
  if (t.dataset.go !== undefined) { go(+t.dataset.go); $('#menu').classList.remove('buka'); return; }
  if (t.dataset.durasi) { if (!sudahMulai()) { durasi = +t.dataset.durasi; render(); jam(); } return; }
  if (t.dataset.tutup !== undefined) return tutupBahas();
  if (t.dataset.guru !== undefined) return t.dataset.guru === '1' ? setGuru(true) : $('#tanyaGuru').classList.remove('buka');
  if (t.id === 'prev') go(idx - 1); else if (t.id === 'next') go(idx + 1);
  else if (t.id === 'menuBtn') $('#menu').classList.toggle('buka');
  else if (t.id === 'jamBtn') toggleJam();
  else if (t.id === 'bahasBtn') ($('#pembahasan').classList.contains('buka') ? tutupBahas() : bukaBahas());
});
document.addEventListener('keydown', e => {
  if (!PAKET || e.ctrlKey || e.metaKey || e.altKey) return;
  const k = e.key;
  if (['ArrowRight', 'ArrowDown', 'PageDown', ' '].includes(k)) { e.preventDefault(); go(idx + 1); }
  else if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(k)) { e.preventDefault(); go(idx - 1); }
  else if (k === 'Home') go(0); else if (k === 'End') go(slides().length - 1);
  else if (k === 'f' || k === 'F') { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen && document.documentElement.requestFullscreen().catch(() => {}); }
  else if (k === 'g' || k === 'G') toggleGuru();
  else if ((k === 'p' || k === 'P') && guru) ($('#pembahasan').classList.contains('buka') ? tutupBahas() : bukaBahas());
  else if (k === 'Escape') { tutupBahas(); $('#tanyaGuru').classList.remove('buka'); $('#menu').classList.remove('buka'); }
});
let x0 = null;
document.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
document.addEventListener('touchend', e => { if (x0 === null || !PAKET) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 60) go(idx + (dx < 0 ? 1 : -1)); x0 = null; });


/* ---------- Salinan terkunci di laptop ---------- */
const ENK = new TextEncoder(), DEK = new TextDecoder();
const keB64 = u => { let s = ''; u.forEach(c => { s += String.fromCharCode(c); }); return btoa(s); };
const dariB64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
const bacaSimpan = () => { try { return JSON.parse(localStorage.getItem(Sheet.K_ASESMEN)) || {}; } catch (e) { return {}; } };
const tulisSimpan = o => { try { localStorage.setItem(Sheet.K_ASESMEN, JSON.stringify(o)); } catch (e) { /* penyimpanan diblokir: tetap jalan tanpa salinan */ } };
async function kunciPin(pin, garam) {
  const k = await crypto.subtle.importKey('raw', ENK.encode(pin), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({ name: 'PBKDF2', salt: garam, iterations: 200000, hash: 'SHA-256' }, k, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}
async function simpanSalinan(id, pin, d) {
  if (!window.crypto || !crypto.subtle) return;
  const garam = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
  const isi = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await kunciPin(pin, garam), ENK.encode(JSON.stringify(d)));
  const o = bacaSimpan(); o[id] = { g: keB64(garam), iv: keB64(iv), d: keB64(new Uint8Array(isi)), w: Date.now() }; tulisSimpan(o);
}
async function bacaSalinan(id, pin) {
  const s = bacaSimpan()[id]; if (!s || !window.crypto || !crypto.subtle) return null;
  try { return JSON.parse(DEK.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: dariB64(s.iv) }, await kunciPin(pin, dariB64(s.g)), dariB64(s.d)))); }
  catch (e) { return null; }                                               // PIN lain menghasilkan kunci lain, jadi isi gagal dibuka
}
function hapusSalinan(id) { const o = bacaSimpan(); delete o[id]; tulisSimpan(o); }

/* ---------- Daftar asesmen dan PIN ---------- */
const esc = t => String(t == null ? '' : t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
let pilihan = null;
function daftar() {
  const L = Sheet.asesmen(), s = Sheet.sambungan(), sal = bacaSimpan(), el = $('#daftar-asesmen');
  if (!L) {
    el.innerHTML = `<p class="kosong">${s.url ? 'Daftar asesmen belum terbaca. Perbarui Apps Script di spreadsheet, lalu tekan <b>Ambil data</b> di Ruang guru.' : 'Laptop ini belum tersambung ke spreadsheet. Buka Ruang guru, isi alamat dan kunci sambungan, lalu tekan <b>Ambil data</b>.'}</p><p><a class="tbl" href="../ruang-guru.html">Buka Ruang guru</a></p>`;
    return;
  }
  if (!L.length) { el.innerHTML = '<p class="kosong">Belum ada asesmen di lembar Asesmen pada spreadsheet.</p>'; return; }
  el.innerHTML = '<ul>' + L.map(a => `<li><div><h3>${esc(a.judul)}</h3><p>${esc([a.sub, [a.mapel, a.kelas && 'kelas ' + a.kelas].filter(Boolean).join(' ')].filter(Boolean).join(' · '))}${sal[a.id] ? ' · bisa dibuka tanpa internet' : ''}</p></div>${a.aktif ? `<button class="tbl" data-buka="${esc(a.id)}">Buka</button>` : '<span class="mati">Nonaktif</span>'}</li>`).join('') + '</ul>';
  el.querySelectorAll('[data-buka]').forEach(b => { b.onclick = () => mintaPin(L.find(a => a.id === b.dataset.buka)); });
}
function mintaPin(a) {
  pilihan = a; const f = $('#f-pin'); f.reset(); $('#pin-judul').textContent = a.judul; $('#st-pin').textContent = ''; $('#st-pin').className = '';
  $('#d-pin').showModal(); f.pin.focus();
}
$('#f-pin').onsubmit = async e => {
  e.preventDefault();
  const pin = e.target.pin.value.trim(), st = $('#st-pin'), b = $('#b-pin'), a = pilihan; if (!pin || !a) return;
  b.disabled = true; st.className = ''; st.textContent = 'Memeriksa PIN …';
  const salah = t => { st.className = 'psn'; st.textContent = t; b.disabled = false; };
  let d = null, catatan = '';
  try { d = await Sheet.buka(a.id, pin); try { await simpanSalinan(a.id, pin, d); } catch (x) { /* salinan gagal dibuat: tayangan tetap jalan */ } }
  catch (x) {
    if (x.kode === 'pin') hapusSalinan(a.id);
    if (x.kode !== 'jaringan') return salah(x.message);
    d = await bacaSalinan(a.id, pin);
    if (!d) return salah(bacaSimpan()[a.id] ? 'Tidak ada internet, dan PIN tidak cocok dengan salinan di laptop ini.' : 'Tidak ada internet, dan asesmen ini belum pernah dibuka di laptop ini saat online.');
    catatan = 'Dibuka dari salinan di laptop (tanpa internet).';
  }
  try { susun(d); } catch (x) { return salah(x.message); }
  b.disabled = false; $('#d-pin').close(); tampilkan(catatan);
};
function tampilkan(catatan) {
  idx = 0; guru = false; durasi = IDENTITAS.menit; dipakai = 0; jalan = false; selesai = false; terakhir = -1;
  $('#panggung').classList.remove('mode-guru');
  $('#pilih').hidden = true; $('#wadah').hidden = false; document.body.classList.add('tayang');
  skala(); render(); jam();
  if (catatan) kabar(catatan);
}
function keluar() {
  jalan = false; PAKET = null; IDENTITAS = null;
  $('#isi').innerHTML = ''; $('#wadah').hidden = true; $('#pilih').hidden = false; document.body.classList.remove('tayang');
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  daftar();
}
document.querySelectorAll('[data-tutup-pin]').forEach(b => { b.onclick = () => $('#d-pin').close(); });
addEventListener('resize', () => { if (PAKET) skala(); });
setInterval(() => { if (PAKET) jam(); }, 250);
daftar();
