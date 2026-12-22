/* @file: mesin/kelas.js. Alat kelas untuk murid tanpa HP: undian, regu, waktu, dan slide yang dijawab dengan kartu A-B-C-D.
   Dimuat sebelum mesin.js. Fungsi bantu seperti $, acak, umpan, dan timer berasal dari mesin.js. */
"use strict";
const ILMUWAN = ['Khawarizmi', 'Biruni', 'Khayyam', 'Haitham', 'Kindi', 'Karaji', 'Battani', 'Tusi'];
const simpanLokal = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* penyimpanan diblokir: tetap jalan selama halaman terbuka */ } };
const bacaLokal = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };

/* ---------- Hasil pertanyaan penentu dan tiket keluar, dibaca Ruang guru saat pertemuan diakhiri. Hanya jumlah, tanpa nama. ---------- */
function simpanCek(id, judul, tp, benar, total) {
  if (!PAPAN_KELAS || !total) return;
  const k = `papan-cek:${PAPAN_KELAS}:${PAPAN_ID}`, d = bacaLokal(k) || {};
  d[id] = { judul, tp: Math.max(0, (parseInt(String(tp).replace(/\D/g, ''), 10) || 1) - 1), benar, total, waktu: Date.now() }; simpanLokal(k, d);
}
const persen = (a, b) => Math.round(a / b * 100);

/* ---------- Tipe slide tambahan ---------- */
const TIPE_KELAS = {
  /* PENENTU: satu pertanyaan sebelum melangkah. Tiap opsi salah mewakili satu salah paham. */
  penentu(s, el) {
    const pool = [...s.soal.filter(q => !SHEET_SOAL.mati.includes(q.id)).map(q => SHEET_SOAL.penentu.find(x => x.id === q.id) || q), ...SHEET_SOAL.penentu.filter(q => !DIPAKAI.has(q.id) && s.tp.includes(q.tp))];
    if (!pool.length) pool.push(s.soal[0]);
    let n = 0, q, u, tahap;
    el.innerHTML = kpl(s) + `<p class="lead sp"></p><div class="opsis pn"></div><div class="aksi pt"></div><div class="umpan ps" hidden aria-live="polite"></div>`;
    const O = $('.pn', el), A = $('.pt', el), U = $('.ps', el), isi = () => $$('input', O).map(i => Math.max(0, parseInt(i.value, 10) || 0));
    const tombolAksi = (t, f, c = 'btn') => { const b = document.createElement('button'); b.type = 'button'; b.className = c; b.innerHTML = t; b.onclick = f; A.append(b); return b; };
    const mulai = () => {
      TIM_PN.forEach(clearInterval); TIM_PN.clear(); q = pool[n % pool.length]; u = acak(q.opsi.map((_, i) => i)); tahap = 0; U.hidden = true;
      $('.sp', el).innerHTML = q.soal;
      O.innerHTML = u.map((o, i) => `<div class="opsi ps-${i}"${o === q.kunci ? ' data-benar' : ''}><b class="hrf">${HURUF[i]}</b><span class="tk">${q.opsi[o].t}</span><span class="hitung" hidden><button class="btn o s" data-d="-1" aria-label="Kurangi ${HURUF[i]}">−</button><input type="number" min="0" max="60" value="0" aria-label="Banyak murid memilih ${HURUF[i]}"><button class="btn o s" data-d="1" aria-label="Tambah ${HURUF[i]}">+</button></span><i class="btg" hidden></i></div>`).join('');
      $$('.hitung button', O).forEach(b => b.onclick = () => { const x = $('input', b.parentElement); x.value = Math.max(0, (parseInt(x.value, 10) || 0) + +b.dataset.d); });
      A.innerHTML = '<span class="ket"><b>Pikir sendiri dulu.</b> Tulis pilihan dan alasannya di buku.</span>';
      tombolAksi('Angkat kartu', angkat);
      if (pool.length > 1) tombolAksi('Soal lain', () => { n++; mulai(); }, 'btn o');
    };
    const angkat = () => { let k = 3; A.innerHTML = '<span class="ring">3</span><span class="ket">Semua angkat bersama.</span>';
      const id = setInterval(() => { k--; if (k) { $('.ring', A).textContent = k; return; } clearInterval(id); TIM_PN.delete(id); hitung(); }, DIAM.matches ? 200 : 800); TIM_PN.add(id); };
    const hitung = () => { tahap = 1; $$('.hitung', O).forEach(x => x.hidden = false); A.innerHTML = '<span class="ket"><b>Tahan kartunya.</b> Hitung tiap huruf, atau perkirakan saja.</span>'; tombolAksi('Buka jawaban', buka); jadwalPas(); };
    const buka = () => {
      if (tahap === 2) return; tahap = 2; const j = isi(), T = j.reduce((a, b) => a + b, 0), iB = u.indexOf(q.kunci), benar = j[iB], ke = SLIDES.findIndex(x => x.id === s.ulang);
      $$('.opsi', O).forEach((x, i) => { x.classList.toggle('benar', i === iB); $('.hitung', x).hidden = true; const b = $('.btg', x); b.hidden = false; b.style.setProperty('--p', T ? j[i] / T : 0); b.textContent = T ? `${j[i]} murid` : ''; });
      let top = -1; j.forEach((v, i) => { if (i !== iB && v > 0 && (top < 0 || v > j[top])) top = i; });
      const sp = top >= 0 && q.opsi[u[top]].s ? ` <br><b>${HURUF[top]}</b> paling banyak dipilih setelahnya. ${q.opsi[u[top]].s}` : '';
      const p = T ? persen(benar, T) : null, inti = `<br><b>Jawaban ${HURUF[iB]}.</b> ${/<br>/.test(q.alasan) && !/rt-f/.test(q.alasan) ? langkahHTML(q.alasan.split(/<br>\s*/)) : q.alasan}`;
      if (p === null) umpan(U, 'info', 'Belum ada hitungan.', 'Bandingkan alasanmu dengan teman sebelah.' + inti);
      else if (p >= 80) umpan(U, true, `${p}% tepat.`, 'Kita lanjut. Yang belum tepat, tanya teman di sebelahmu.' + inti + sp);
      else if (p >= 50) umpan(U, 'info', `${p}% tepat.`, 'Dua menit: jelaskan alasanmu ke teman yang jawabannya berbeda, lalu coba soal lain.' + inti + sp);
      else umpan(U, false, `${p}% tepat.`, 'Kita ulang dulu bagian ini bersama-sama.' + inti + sp);
      if (T) { simpanCek(s.id, s.judul, q.tp, benar, T); }
      A.innerHTML = ''; if (pool.length > 1) tombolAksi('Soal lain', () => { n++; mulai(); }, p !== null && p < 80 ? 'btn' : 'btn o');
      if (ke >= 0) tombolAksi(`Ulang: ${polos(SLIDES[ke].label || SLIDES[ke].judul)}`, () => go(ke), 'btn o'); tombolAksi('↺ Hitung lagi', mulai, 'btn o'); jadwalPas();
    };
    mulai();
  },

  /* LENGKAPI: contoh yang langkahnya makin banyak dikerjakan murid. kosong = banyak baris terakhir yang disembunyikan. */
  lengkapi(s, el) {
    el.innerHTML = kpl(s) + `<div class="chips" role="group" aria-label="Tahap bantuan">${s.tahap.map((t, i) => `<button type="button" class="chip" data-t="${i}" aria-pressed="${!i}">${i + 1}. ${t.n}</button>`).join('')}</div><p class="lead sl"></p><ol class="lkp"></ol><div class="aksi"><button class="btn" data-m></button><button class="btn o" data-u>↺ Tutup lagi</button><div class="umpan" hidden aria-live="polite"></div></div>`;
    const U = $('.umpan', el), m = $('[data-m]', el); let t, k;
    const g = () => { const buka = t.baris.length - t.kosong + k; $$('.lkp li', el).forEach((x, i) => x.classList.toggle('kosong', i >= buka)); m.disabled = k >= t.kosong; m.textContent = k >= t.kosong ? 'Semua sudah tampil' : k ? 'Cocokkan baris berikutnya' : 'Cocokkan baris pertamamu';
      if (k >= t.kosong) umpan(U, 'info', 'Jelaskan ke teman sebelah:', t.tanya); else U.hidden = true; };
    const pilih = i => { t = s.tahap[i]; k = 0; $$('[data-t]', el).forEach(b => b.setAttribute('aria-pressed', +b.dataset.t === i)); $('.sl', el).innerHTML = t.soal;
      $('.lkp', el).innerHTML = t.baris.map(b => `<li><b>${b[0]}</b><span class="soft">${b[1]}</span></li>`).join(''); g(); };
    $$('[data-t]', el).forEach(b => b.onclick = () => pilih(+b.dataset.t)); m.onclick = () => { k++; g(); }; $('[data-u]', el).onclick = () => { k = 0; g(); }; pilih(0);
  },

  /* INGAT: mengingat tanpa membuka catatan. Dengan s.hitung, slide ini menjadi tiket keluar. */
  ingat(s, el) {
    const pool = [...s.soal, ...(s.hitung ? [] : SHEET_SOAL.ingat.filter(x => !s.lembar || s.lembar.includes(x.tp)))], n = s.banyak || s.soal.length;
    el.innerHTML = kpl(s) + `<div class="aksi"><p class="lead" style="flex:1 1 18em">${s.ajakan || 'Tutup buku. Tulis yang kamu ingat, boleh salah. Tidak dinilai.'}</p>${TIMER_HTML}</div><ol class="kol ig"></ol><div class="aksi ia"><button class="btn" data-m></button>${pool.length > n ? '<button class="btn o" data-g>Ganti soal</button>' : ''}${s.hitung ? '<span class="tk-h" hidden><label>Benar 2 atau 3 soal: <input type="number" min="0" max="60" data-b></label> <label>dari <input type="number" min="0" max="60" data-n> murid</label> <button class="btn o" data-c>Simpan</button></span>' : ''}</div><div class="umpan" hidden aria-live="polite"></div>`;
    timer(el, s.durasi || 180); const m = $('[data-m]', el), U = $('.umpan', el); let k;
    const g = () => { const j = $$('.ig .jw', el); j.forEach((x, i) => x.hidden = i >= k); m.disabled = k >= j.length; m.textContent = k >= j.length ? 'Semua sudah dibuka' : `Buka jawaban nomor ${k + 1}`; if (s.hitung) $('.tk-h', el).hidden = k < j.length; };
    const susun = q => { k = 0; $('.ig', el).innerHTML = q.map((x, i) => `<li class="kartu"><b class="hrf">${i + 1}</b><div><p>${x.t}</p><p class="jw" hidden>${x.j}</p></div></li>`).join(''); g(); };
    m.onclick = () => { k++; g(); }; susun(s.soal.slice(0, n));
    if ($('[data-g]', el)) $('[data-g]', el).onclick = () => susun(acak(pool).slice(0, n));
    if (s.hitung) { const R_ = daftarNama(); if (!['nomor', 'tempel'].includes(AK.sumber)) $('[data-n]', el).value = R_.length;
      $('[data-c]', el).onclick = () => { const b = parseInt($('[data-b]', el).value, 10), T = parseInt($('[data-n]', el).value, 10); if (!(T > 0) || !(b >= 0) || b > T) { umpan2(false, 'Angkanya belum cocok.', 'Isi banyak murid yang benar dan jumlah murid.'); return; }
        const p = persen(b, T); simpanCek(s.id, s.judul, s.tp, b, T); umpan2(p >= 80, `${p}% siap lanjut.`, p >= 80 ? 'Pertemuan berikutnya langsung lanjut.' : p >= 50 ? 'Pertemuan berikutnya dibuka dengan mengulang soal yang paling banyak salah.' : 'Pertemuan berikutnya dimulai dari contoh lagi, sebelum latihan.'); }; }
    const umpan2 = (a, b, c) => { umpan(U, a, b, c); jadwalPas(); };
  },

  /* JUARA: soal bernalar. Petunjuk dibuka satu per satu, supaya murid sempat berusaha dulu. */
  juara(s, el) {
    const d = [...s.soal.filter(q => !SHEET_SOAL.mati.includes(q.id)).map(q => { const x = SHEET_SOAL.juara.find(y => y.id === q.id); return x ? { ...q, t: x.t, jawab: x.jawab, judul: x.judul } : q; }), ...SHEET_SOAL.juara.filter(x => !s.soal.some(q => q.id === x.id))];
    el.innerHTML = kpl(s) + `<div class="chips" role="group" aria-label="Pilih soal">${d.map((q, i) => `<button type="button" class="chip" data-q="${i}" aria-pressed="${!i}">${i + 1}. ${q.judul}</button>`).join('')}</div><div class="gk jr"><div class="sisi"><div class="kartu st"></div>${TIMER_HTML}<p class="soft">${s.aturan}</p></div><div class="sisi"><div class="aksi"><button class="btn o" data-p></button><button class="btn o" data-j>Buka jawaban</button></div><ol class="kol pj"></ol><div class="umpan ok jb" hidden></div></div></div>`;
    timer(el, s.durasi || 240); const p = $('[data-p]', el), j = $('[data-j]', el), J = $('.jb', el); let q, k;
    const g = () => { $('.pj', el).innerHTML = q.petunjuk.slice(0, k).map((t, i) => `<li class="kartu"><b>Petunjuk ${i + 1}.</b> ${t}</li>`).join(''); p.hidden = !q.petunjuk.length; p.disabled = k >= q.petunjuk.length; p.textContent = k >= q.petunjuk.length ? 'Petunjuk habis' : `Petunjuk ${k + 1} dari ${q.petunjuk.length}`; };
    const pilih = i => { q = d[i]; k = 0; $$('[data-q]', el).forEach(b => b.setAttribute('aria-pressed', +b.dataset.q === i)); $('.st', el).innerHTML = q.t; J.innerHTML = `<b>Jawaban.</b> ${q.jawab}`; J.hidden = true; j.disabled = false; g(); };
    $$('[data-q]', el).forEach(b => b.onclick = () => pilih(+b.dataset.q)); p.onclick = () => { k++; g(); }; j.onclick = () => { J.hidden = false; j.disabled = true; J.scrollIntoView({ block: 'nearest' }); };
    if (d.length) pilih(0);
  }
};
const TIM_PN = new Set();

/* ---------- Daftar nama: dari spreadsheet menurut kelas, atau nomor absen ---------- */
const KELAS_INI = () => { const d = bacaLokal('papan-kelas:v1'); return d && Array.isArray(d.kelas) ? d.kelas.find(k => k.id === PAPAN_KELAS) : null; };
const AK = { sumber: null, nomor: 30, tempel: '', absen: new Set(), tab: 'undian' };
const kunciAlat = () => ['nomor', 'tempel'].includes(AK.sumber) ? AK.sumber + ':' + (PAPAN_KELAS || 'umum') : AK.sumber;
function daftarNama() {
  if (!AK.sumber) { const k = KELAS_INI(); AK.sumber = k && Sheet.murid(k.nama).length ? Sheet.kelasSama(k.nama) : 'nomor'; }
  if (AK.sumber === 'tempel') return AK.tempel.split('\n').map(x => x.trim()).filter(Boolean);
  if (AK.sumber === 'nomor') return Array.from({ length: AK.nomor }, (_, i) => 'Nomor ' + (i + 1));
  const m = Sheet.murid(AK.sumber), hit = {}; m.forEach(x => { const p = x.panggilan || x.nama; hit[p] = (hit[p] || 0) + 1; });
  return m.map(x => { const p = x.panggilan || x.nama; return hit[p] > 1 ? x.nama : p; });
}
const hadir = () => daftarNama().filter(n => !AK.absen.has(n));

/* ---------- Dialog Alat kelas. Aman ditampilkan di proyektor: tidak ada kunci jawaban di sini. ---------- */
function pasangAlat() {
  document.body.insertAdjacentHTML('beforeend', `<dialog id="da" aria-labelledby="dat"><div class="dh"><h2 id="dat">Alat kelas</h2><label class="soft">Nama dari <select id="ak-sumber"></select></label><label class="soft" id="ak-nomor-w">Jumlah murid <input type="number" id="ak-nomor" min="1" max="60" value="30"></label><button class="btn o s" data-x>Tutup ✕</button></div>
    <div class="tabs" role="tablist"><button class="chip" role="tab" data-ak="undian">🎲 Undian</button><button class="chip" role="tab" data-ak="regu">Regu</button><button class="chip" role="tab" data-ak="waktu">⏱ Waktu</button></div>
    <textarea id="ak-tempel" rows="5" placeholder="Satu nama per baris" hidden></textarea>
    <section data-pk="undian"><p class="soft">Semua menyiapkan jawaban dulu. Nama baru diundi sesudahnya.</p><p id="ak-nama" aria-live="polite">Siap?</p><div class="aksi" style="justify-content:center"><button class="btn" id="ak-undi">Undi</button><button class="btn o" id="ak-absen" disabled>Tidak hadir, undi lagi</button><button class="btn o" id="ak-ulang">Mulai putaran baru</button></div><p class="soft" id="ak-sisa" style="text-align:center"></p></section>
    <section data-pk="regu" hidden><div class="aksi"><label>Banyak regu <select id="ak-n">${[2, 3, 4, 5, 6, 7, 8].map(n => `<option${n === 5 ? ' selected' : ''}>${n}</option>`).join('')}</select></label><button class="btn" id="ak-bagi">Bagi acak</button><label><input type="checkbox" id="ak-tampil"> Tampilkan poin di bawah slide</label><button class="btn o s" id="ak-nol">Poin kembali 0</button></div><p class="soft">Poin regu untuk alasan yang jelas dan untuk membantu teman, bukan untuk jawaban tercepat.</p><div id="ak-regu"></div></section>
    <section data-pk="waktu" hidden><p id="ak-jam" role="timer">01:00</p><div class="aksi" style="justify-content:center">${[[30, '30 detik'], [60, '1 menit'], [120, '2 menit'], [180, '3 menit'], [300, '5 menit'], [600, '10 menit']].map(([d, t]) => `<button class="chip" data-dt="${d}">${t}</button>`).join('')}</div><div class="aksi" style="justify-content:center;margin-top:.8em"><button class="btn" id="ak-jalan">Mulai</button><button class="btn o" id="ak-setel">↺ Ulang</button></div></section></dialog>
    <button type="button" id="ak-apung" hidden aria-label="Buka alat waktu"></button>`);
  $('#b-menu').insertAdjacentHTML('beforebegin', '<button class="btn s" id="b-alat" aria-label="Alat kelas: undian, regu, waktu">🎲<span class="lbl"> Alat</span></button>');
  $('#b-prev').insertAdjacentHTML('afterend', '<div id="ak-bar" hidden role="group" aria-label="Poin regu"></div>');
  const da = $('#da'), kunciU = () => 'papan-undian:' + kunciAlat(), kunciR = () => 'papan-regu:' + kunciAlat();
  let terakhir = null, acakId = null;

  /* sumber nama */
  const isiSumber = () => { daftarNama(); $('#ak-sumber').innerHTML = Sheet.daftarKelas().map(k => `<option value="${esc(k.nama)}">Kelas ${esc(k.nama)} (${k.n} murid)</option>`).join('') + '<option value="nomor">Nomor absen</option><option value="tempel">Tempel nama</option>'; $('#ak-sumber').value = AK.sumber; segar(); };
  const segar = () => { $('#ak-nomor-w').hidden = AK.sumber !== 'nomor'; $('#ak-tempel').hidden = AK.sumber !== 'tempel'; terakhir = null; $('#ak-nama').textContent = 'Siap?'; $('#ak-absen').disabled = true; sisa(); regu(); };
  $('#ak-sumber').onchange = e => { AK.sumber = e.target.value; AK.absen.clear(); segar(); };
  $('#ak-nomor').oninput = e => { AK.nomor = Math.max(1, Math.min(60, parseInt(e.target.value, 10) || 1)); sisa(); };
  $('#ak-tempel').oninput = e => { AK.tempel = e.target.value; sisa(); };

  /* undian: satu putaran tidak mengulang nama, dan putarannya dilanjutkan pada pertemuan berikutnya */
  const sudah = () => new Set(bacaLokal(kunciU()) || []);
  const sisa = () => { const h = hadir(), s = sudah(), n = h.filter(x => !s.has(x)).length; $('#ak-sisa').textContent = h.length ? `Belum terpanggil: ${n} dari ${h.length} murid.` + (AK.absen.size ? ` Tidak hadir: ${AK.absen.size}.` : '') : 'Belum ada nama.'; $('#ak-undi').disabled = !h.length; };
  const undi = () => { if (acakId) return; let s = sudah(); const h = hadir(); if (!h.length) return; let c = h.filter(x => !s.has(x));
    if (!c.length) { s = new Set(); c = h.filter(x => x !== terakhir); if (!c.length) c = h; toast('Semua sudah terpanggil. Putaran baru dimulai.'); }
    const p = P(c), o = $('#ak-nama'); s.add(p); simpanLokal(kunciU(), [...s]); let k = DIAM.matches ? 9 : 0; o.classList.add('putar');
    acakId = setInterval(() => { if (++k < 10) { o.textContent = P(h); return; } clearInterval(acakId); acakId = null; o.textContent = p; o.classList.remove('putar'); terakhir = p; $('#ak-absen').disabled = AK.sumber === 'tempel' && h.length < 2; say('Terpilih: ' + p); sisa(); }, 80); };
  $('#ak-undi').onclick = undi;
  $('#ak-absen').onclick = () => { if (!terakhir || acakId) return; const s = sudah(); s.delete(terakhir); simpanLokal(kunciU(), [...s]); AK.absen.add(terakhir); $('#ak-absen').disabled = true; if (hadir().length) undi(); else { $('#ak-nama').textContent = 'Tidak ada yang hadir'; sisa(); } };
  $('#ak-ulang').onclick = () => { simpanLokal(kunciU(), []); AK.absen.clear(); segar(); };

  /* regu */
  const bacaR = () => { const r = bacaLokal(kunciR()); return r && Array.isArray(r.regu) ? r : { regu: [], tampil: false }; };
  const ubahPoin = (i, d) => { const r = bacaR(); if (!r.regu[i]) return; r.regu[i].poin = Math.max(0, r.regu[i].poin + d); simpanLokal(kunciR(), r); regu(); };
  function regu() {
    const r = bacaR(), w = $('#ak-regu'), bar = $('#ak-bar'); $('#ak-tampil').checked = r.tampil; if (r.regu.length) $('#ak-n').value = r.regu.length;
    const kartu = (x, i) => `<div class="kartu"><div class="aksi"><h3 style="flex:1">${ILMUWAN[i]}</h3><span class="hitung"><button class="btn o s" data-i="${i}" data-d="-1" aria-label="Kurangi poin ${ILMUWAN[i]}">−</button><output>${x.poin}</output><button class="btn o s" data-i="${i}" data-d="1" aria-label="Tambah poin ${ILMUWAN[i]}">+</button></span></div><p>${x.nama.map(esc).join('<br>')}</p></div>`;
    w.style.gridTemplateColumns = innerWidth > 900 && r.regu.length ? `repeat(${r.regu.length > 6 ? 4 : r.regu.length},minmax(0,1fr))` : '';
    w.innerHTML = r.regu.length ? r.regu.map(kartu).join('') : '<p class="soft">Belum ada regu. Tekan Bagi acak.</p>';
    bar.hidden = !(r.tampil && r.regu.length); bar.innerHTML = r.regu.map((x, i) => `<button type="button" data-i="${i}" data-d="1" title="Tambah 1 poin">${ILMUWAN[i]} <b>${x.poin}</b></button>`).join('');
    [w, bar].forEach(p => $$('[data-i]', p).forEach(b => b.onclick = () => ubahPoin(+b.dataset.i, +b.dataset.d))); jadwalPas();
  }
  let yakin = false;
  $('#ak-bagi').onclick = () => { const h = acak(hadir()), n = Math.min(+$('#ak-n').value, h.length), r = bacaR(), b = $('#ak-bagi'); if (!n) return;
    if (r.regu.some(x => x.poin) && !yakin) { yakin = true; b.textContent = 'Poin akan hilang. Tekan lagi'; setTimeout(() => { yakin = false; b.textContent = 'Bagi acak'; }, 3500); return; } yakin = false; b.textContent = 'Bagi acak';
    simpanLokal(kunciR(), { tampil: r.tampil, regu: Array.from({ length: n }, (_, i) => ({ poin: 0, nama: h.filter((_, j) => j % n === i) })) }); regu(); };
  $('#ak-tampil').onchange = e => { const r = bacaR(); r.tampil = e.target.checked; simpanLokal(kunciR(), r); regu(); };
  $('#ak-nol').onclick = () => { const r = bacaR(); r.regu.forEach(x => { x.poin = 0; }); simpanLokal(kunciR(), r); regu(); };

  /* waktu: tetap berjalan saat dialog ditutup, sisa waktunya mengapung di pojok */
  let total = 60, habis = 0, tersisa = 60, id = null;
  const bunyi = () => { try { const c = new (window.AudioContext || window.webkitAudioContext)(); [0, .25, .5].forEach(t => { const o = c.createOscillator(), g = c.createGain(); o.frequency.value = 880; g.gain.setValueAtTime(.25, c.currentTime + t); g.gain.exponentialRampToValueAtTime(.001, c.currentTime + t + .2); o.connect(g).connect(c.destination); o.start(c.currentTime + t); o.stop(c.currentTime + t + .22); }); } catch (e) { /* tanpa suara */ } };
  const tampilW = () => { const t = mmss(tersisa); $('#ak-jam').textContent = t; $('#ak-jam').classList.toggle('habis', tersisa <= 0); const a = $('#ak-apung'); a.hidden = da.open || !id && tersisa > 0; if (!id && tersisa === total) a.hidden = true; a.textContent = tersisa > 0 ? '⏱ ' + t : 'Waktu habis'; $('#ak-jalan').textContent = id ? 'Jeda' : tersisa <= 0 ? 'Mulai lagi' : tersisa < total ? 'Lanjutkan' : 'Mulai'; $$('[data-dt]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.dt === total)); };
  const stopW = () => { clearInterval(id); id = null; };
  const setel = d => { stopW(); total = tersisa = d; tampilW(); };
  $$('[data-dt]').forEach(b => b.onclick = () => setel(+b.dataset.dt)); $('#ak-setel').onclick = () => setel(total);
  $('#ak-jalan').onclick = () => { if (id) { tersisa = Math.max(0, Math.ceil((habis - Date.now()) / 1000)); stopW(); tampilW(); return; } if (tersisa <= 0) tersisa = total; habis = Date.now() + tersisa * 1000;
    id = setInterval(() => { tersisa = Math.max(0, Math.ceil((habis - Date.now()) / 1000)); if (tersisa <= 0) { stopW(); bunyi(); say('Waktu habis.'); } tampilW(); }, 250); tampilW(); };
  $('#ak-apung').onclick = () => { if (tersisa <= 0) { setel(total); return; } bukaAlat('waktu'); };

  const tab = n => { AK.tab = n; $$('[data-ak]').forEach(b => b.setAttribute('aria-selected', b.dataset.ak === n)); $$('[data-pk]').forEach(p => p.hidden = p.dataset.pk !== n); };
  $$('[data-ak]').forEach(b => b.onclick = () => tab(b.dataset.ak));
  window.bukaAlat = (n = AK.tab) => { isiSumber(); tab(n); if (!da.open) da.showModal(); tampilW(); if (n === 'undian') $('#ak-undi').focus(); };
  da.addEventListener('click', e => { if (e.target === da || e.target.closest('[data-x]')) da.close(); }); da.addEventListener('close', tampilW);
  $('#b-alat').onclick = () => bukaAlat(); daftarNama(); regu(); tampilW();
}
