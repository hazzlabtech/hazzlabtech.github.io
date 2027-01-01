/* @file: perlindungan-data/isi.js. Seluruh isi materi ini. Mesinnya ada di folder mesin/. */
"use strict";
/* =====================================================================
   ===================  EDIT KONTEN DI SINI  ============================
   Isi: Perlindungan Data Pribadi (Informatika, Kelas IX). Mengikuti Bab IV bagian D Buku Siswa Informatika Kelas IX
   Edisi Revisi (Kemendikdasmen 2025): kata sandi kuat, autentikasi dua faktor (2FA) dan MFA, enkripsi dan dekripsi
   (tahapan, Enigma, Caesar's Cipher), update software, Aktivitas IX-KD-D01-K. Draf sebelum ada kesepakatan MGMP.
   Catatan isi:
   - Arah geser Caesar ditulis "maju" (A menjadi D bila maju 3) dan "mundur". Contoh buku "selamat" menjadi "rdkzlzs"
     disebut buku "geser sekali ke kanan", padahal hurufnya mundur satu; slide menyebutnya mundur 1.
   - Buku menulis MFA memakai "lebih dari dua faktor" sekaligus "setiap 2FA termasuk MFA". Slide memakai rumusan
     yang konsisten: MFA memakai dua faktor atau lebih; 2FA adalah MFA dengan tepat dua faktor.
   - Situs pengecek kata sandi di buku diganti alat cek offline di slide: tidak ada yang dikirim ke internet.
   WAKTU: 2 pertemuan, masing-masing 2 JP x 35 menit = 70 menit. P1 di kelas dengan proyektor, P2 di lab komputer.
   ===================================================================== */
const CONFIG = {
  judul: 'Perlindungan Data Pribadi', mapel: 'Informatika', kelas: 'IX', fase: 'D',
  guru: 'Pak Hazz', sekolah: 'MTs An-Nawawi 01 Berjan', jenjang: 'mts', model: 'pbl',
  id: 'perlindungan-data', singkat: 'Perlindungan Data', pertemuan: 2, jp: 2, menitJP: 35,
  tp: { TP1: 'Menerapkan cara melindungi data pribadi: membuat kata sandi kuat, memakai autentikasi dua faktor, dan memperbarui perangkat lunak.',
        TP2: 'Menjelaskan proses enkripsi dan dekripsi, lalu memakai Caesar\'s Cipher untuk mengirim dan membuka pesan rahasia.' },
  kbc: { cinta: ['Cinta Diri dan Sesama Manusia', 'Cinta Ilmu'], dpl: ['Penalaran kritis', 'Kolaborasi'],
    integrasi: 'Allah memerintahkan agar amanat disampaikan kepada yang berhak menerimanya (QS. An-Nisa: 58). Data pribadi dan pesan rahasia adalah amanat: dikunci dengan kata sandi atau enkripsi, dan hanya dibuka oleh yang berhak memegang kuncinya.',
    nilai: { t: 'Teman sekamarmu lupa keluar dari akunnya di komputer lab. Apa yang kamu lakukan?', contoh: 'Aku tidak membuka isinya. Aku mengeluarkan (log out) akunnya, lalu memberi tahu dia agar mengganti kata sandi bila perlu.' } }
};

const PENENTU_CAT = 'Pertanyaan penentu. 1 menit berpikir sendiri, angkat kartu bersama, hitung, buka jawaban. 80% ke atas: lanjut. 50 sampai 79%: murid saling menjelaskan alasan 2 menit, lalu soal lain. Di bawah 50%: tekan tombol Ulang. Yang dibahas adalah alasannya, bukan siapa yang salah. Tanpa kartu: jari 1 sampai 4.';
const TIKET_CAT = 'Dua menit mengerjakan, satu menit mencocokkan. Minta murid yang benar 2 atau 3 soal mengangkat tangan, lalu ketik jumlahnya. Bila di bawah 80%, tujuan ini ditandai "perlu diulang" saat pertemuan diakhiri lewat Ruang guru.';
const JALUR_CAT = 'Diferensiasi proses: tujuan sama, titik mulai dan bantuannya berbeda. Dampingi dulu kelompok Mengisi. Tombol Petunjuk dan Jawaban bekerja per tingkat. Soal baru mengganti semua soal dengan angka dan kata lain.';
const JALUR_TUGAS = ['Tulis langkahnya, lalu jawab. Dua benar tanpa petunjuk? Pindah ke Menambah.', 'Tulis alasan tiap langkah. Dua benar? Pindah ke Berbagi.', 'Tulis langkahnya ke bawah, lalu dampingi teman di Mengisi.'];

/* ---------- Alat bantu ---------- */
const ABJAD = 'abcdefghijklmnopqrstuvwxyz';
/* Geser huruf: k positif = maju, negatif = mundur. Huruf kapital tetap kapital; selain huruf tidak diubah. */
const geserHuruf = (teks, k) => [...teks].map(c => { const kecil = c.toLowerCase(), i = ABJAD.indexOf(kecil); if (i < 0) return c; const h = ABJAD[((i + k) % 26 + 26) % 26]; return c === kecil ? h : h.toUpperCase(); }).join('');
const POLA_UMUM = ['password', 'sandi', 'qwerty', 'asdf', 'admin', '12345', 'abcde', 'iloveyou'];
/* Kriteria buku: minimal 12 karakter, huruf kapital, huruf kecil, angka, simbol, tanpa tanggal atau pola mudah ditebak. */
const cekSandi = s => {
  const k = [['Minimal 12 karakter', s.length >= 12], ['Ada huruf kapital (A sampai Z)', /[A-Z]/.test(s)], ['Ada huruf kecil (a sampai z)', /[a-z]/.test(s)], ['Ada angka (0 sampai 9)', /[0-9]/.test(s)], ['Ada simbol (@, #, $, dan lainnya)', /[^A-Za-z0-9\s]/.test(s)],
    ['Tanpa tanggal, tahun, atau pola umum (qwerty, 12345)', !!s && !/\d{4,}/.test(s) && !/(.)\1\1/.test(s) && !POLA_UMUM.some(p => s.toLowerCase().includes(p))]];
  const n = k.filter(x => x[1]).length, tingkat = n === 6 ? 'Kuat' : n === 5 && k[0][1] ? 'Cukup' : 'Lemah';
  const jenis = (/[a-z]/.test(s) ? 26 : 0) + (/[A-Z]/.test(s) ? 26 : 0) + (/[0-9]/.test(s) ? 10 : 0) + (/[^A-Za-z0-9\s]/.test(s) ? 32 : 0);
  return { k, n, tingkat, jenis, digit: jenis && s.length ? Math.floor(s.length * Math.log10(jenis)) + 1 : 0 };
};
function alatSandi(w) {
  w.innerHTML = `<div style="display:grid;gap:.45em;align-content:start;height:100%;width:100%;text-align:left">
    <label for="sandi-uji"><b>Ketik kata sandi contoh</b> <span class="soft">(jangan kata sandi asli)</span></label>
    <input id="sandi-uji" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" value="kucing2010" style="font:inherit;font-family:ui-monospace,monospace;padding:.3em .5em;border:2px solid #2b2118;border-radius:.4em">
    <ul class="ks" style="list-style:none;margin:0;padding:0;display:grid;gap:.15em"></ul>
    <p class="kt" style="margin:0;font-size:1.1em"></p><p class="kj soft" style="margin:0"></p>
    <p class="soft" style="margin:0;font-size:.8em">Alat ini tidak menyimpan dan tidak mengirim apa pun. Nama, nama sekolah, dan tanggal penting tetap harus kamu hindari sendiri.</p></div>`;
  const inp = w.querySelector('input'), warna = { Lemah: '#c2410c', Cukup: '#b7791f', Kuat: '#2f7d6d' };
  const tulis = () => { const s = inp.value, h = cekSandi(s);
    w.querySelector('.ks').innerHTML = h.k.map(([t, ok]) => `<li style="color:${ok ? '#2f7d6d' : '#c2410c'}"><b>${ok ? '✓' : '✗'}</b> ${t}</li>`).join('');
    w.querySelector('.kt').innerHTML = `Kekuatan: <b style="color:${warna[h.tingkat]}">${h.tingkat}</b> (${h.n} dari 6 kriteria)`;
    w.querySelector('.kj').innerHTML = h.jenis ? `${s.length} karakter dari ${h.jenis} pilihan: kombinasi ${h.jenis}<sup>${s.length}</sup>, bilangan ${h.digit} angka.` : ''; };
  inp.oninput = tulis; tulis();
}
function pitaAbjad(k) {
  const sel = (t, c) => `<span style="display:grid;place-items:center;border:1px solid #cbbba2;background:${c};font-family:ui-monospace,monospace;font-weight:700;font-size:.8em;line-height:1.5">${t}</span>`;
  return `<div style="display:grid;grid-template-columns:repeat(26,1fr);gap:1px">${[...ABJAD].map(c => sel(c, '#fff')).join('')}${[...ABJAD].map(c => sel(geserHuruf(c, k), '#fff4ec')).join('')}</div>`;
}
function alatPita(w) {
  w.innerHTML = `<div style="display:grid;gap:.45em;align-content:start;height:100%;width:100%;text-align:left">
    <label for="pita-teks"><b>Pesan</b></label><input id="pita-teks" type="text" autocomplete="off" spellcheck="false" value="rapat jam tujuh" style="font:inherit;font-family:ui-monospace,monospace;padding:.3em .5em;border:2px solid #2b2118;border-radius:.4em">
    <div class="aksi" style="align-items:center;gap:.4em"><button type="button" class="chip" data-a="1" aria-pressed="true">Maju</button><button type="button" class="chip" data-a="-1" aria-pressed="false">Mundur</button>
      <label for="pita-k" style="margin-left:.4em"><b>Kunci:</b> <output>3</output></label><input id="pita-k" type="range" min="1" max="25" value="3" style="flex:1"></div>
    <div class="pt"></div><p class="soft" style="margin:0">Baris atas huruf asli, baris bawah penggantinya.</p>
    <p style="margin:0">Hasil: <b class="hs" style="font-family:ui-monospace,monospace;font-size:1.15em;color:#c2410c"></b></p></div>`;
  let arah = 1; const t = w.querySelector('#pita-teks'), r = w.querySelector('#pita-k');
  const tulis = () => { const k = +r.value * arah; w.querySelector('output').textContent = r.value; w.querySelector('.pt').innerHTML = pitaAbjad(k); w.querySelector('.hs').textContent = geserHuruf(t.value, k); };
  w.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { arah = +b.dataset.a; w.querySelectorAll('[data-a]').forEach(x => x.setAttribute('aria-pressed', x === b)); tulis(); });
  t.oninput = r.oninput = tulis; tulis();
}
function alatLomba(w) {
  w.innerHTML = `<div style="display:grid;gap:.5em;align-content:start;height:100%;width:100%;text-align:left"><p style="margin:0"><b>Kunci undian guru</b></p>
    <p class="ku" style="margin:0;font-size:1.6em;font-weight:800;color:#1f4e79">belum diundi</p><div class="aksi"><button type="button" class="btn" data-u>Undi kunci</button></div>
    <div class="pt"></div><p class="soft" style="margin:0">Pita ini membantu guru memeriksa jawaban. Tutup layar saat kelompok mengenkripsi bila tidak ingin pitanya terlihat.</p></div>`;
  w.querySelector('[data-u]').onclick = () => { const k = R(2, 9); w.querySelector('.ku').textContent = `geser maju ${k}`; w.querySelector('.pt').innerHTML = pitaAbjad(k); };
}

const SLIDES = [
  /* ===== PERTEMUAN 1 (di kelas): kata sandi, 2FA dan MFA, update software ===== */
  { tipe: 'judul', waktu: 3, n: 'Buka', p: 1, judul: 'Perlindungan Data Pribadi',
    pasang: w => { adeganLapis(w).tampil(2); w.querySelector('svg').setAttribute('preserveAspectRatio', 'xMidYMid meet'); }, sub: 'Kata sandi yang sama berhasil ditebak, tetapi hanya satu akun yang terbobol. Apa yang membuat akun email tetap aman?',
    catatan: 'Pertemuan 1 di kelas: kata sandi kuat, autentikasi dua faktor, dan update software. Pertemuan 2 di lab komputer: enkripsi dan Caesar\'s Cipher. Ini Bab IV bagian D.' },
  { tipe: 'materi', id: 'tujuan', waktu: 2, n: 'Buka', p: 1, label: 'Tujuan', judul: 'Apa yang akan kamu capai?', penanda: 'TP', poin: [CONFIG.tp.TP1, CONFIG.tp.TP2],
    catatan: 'TP1 di pertemuan 1, TP2 di pertemuan 2. Rumusan kerja dari buku; cocokkan dengan CP dan ATP resmi madrasah.' },

  { tipe: 'cek', id: 'cek', waktu: 4, n: 'Buka', p: 1, label: 'Cek awal', judul: 'Seberapa isi gelasmu hari ini?', gelas: 'Gelas setiap orang tidak sama penuh, dan itu wajar. Kita lihat dulu isinya, lalu kita isi bersama.',
    soal: 'Kerjakan tiga soal ini di buku, sendiri, 2 menit. Tidak dinilai.',
    butir: [{ t: 'Apa itu serangan brute force?', j: 'Mencoba semua kemungkinan kata sandi satu per satu sampai berhasil' }, { t: 'Mengapa satu kata sandi untuk semua akun berbahaya?', j: 'Bila satu bocor, akun lain ikut terancam' }, { t: 'Hitung 26 × 26.', j: '676' }],
    jalur: ['Brute force, dengan petunjuk', 'Kata sandi dari materi Serangan Siber', 'Perkalian, lalu membantu teman'],
    catatan: 'Nomor 1 dan 2 mengulang Serangan Siber. Nomor 3 menyiapkan hitungan kombinasi kata sandi.' },

  { tipe: 'cerita', id: 'cerita1', waktu: 7, n: 'Niteni', p: 1, label: 'Dunia nyata', judul: 'Satu kata sandi, dua akun', adegan: adeganLapis, detik: 60,
    kisah: ['Kak Rahmat memakai kata sandi 17082008, tanggal lahirnya, untuk email dan media sosial. Tanggal lahir itu tertulis di profil media sosialnya.', 'Seseorang menebak kata sandi itu. Akun media sosial Kak Rahmat langsung terbuka dan dipakai mengirim pesan aneh.', 'Akun emailnya selamat. Setelah kata sandi benar, email meminta kode OTP yang dikirim ke HP Kak Rahmat, dan penyerang tidak memegang HP itu.'],
    tanya: '<b>Apa dua kesalahan Kak Rahmat?</b> Apa yang menyelamatkan emailnya?',
    catatan: 'Kisah rekaan. Arahkan ke dua kesalahan: kata sandi dari tanggal lahir dan kata sandi yang sama untuk dua akun. Yang menyelamatkan email adalah autentikasi dua faktor.' },

  { tipe: 'konsep', id: 'konsep1', waktu: 10, n: 'Niteni', p: 1, label: 'Konsep', judul: 'Tiga cara melindungi akun',
    tab: [{ n: 'Kata sandi kuat', h: '<ul><li><b>Panjang</b>, minimal 12 karakter.</li><li><b>Campuran</b> huruf kapital, huruf kecil, angka, dan simbol. Contoh buku: <b>S3nj4&&m4Lam</b>.</li><li><b>Hindari informasi privat</b>: nama, tanggal lahir, nama sekolah.</li><li><b>Gabungan kata tak berhubungan</b>, misalnya <b>#K3rt45Tr4mpol1n</b>.</li><li><b>Berbeda</b> untuk setiap akun.</li><li><b>Diganti</b> bila diduga bocor.</li><li>Banyak akun? Pakai <b>manajer kata sandi</b> tepercaya.</li></ul>' },
          { n: 'Autentikasi dua faktor', h: '<p><b>2FA</b> meminta dua bukti yang berbeda jenis:</p><ul><li>sesuatu yang kamu <b>tahu</b>: kata sandi atau PIN;</li><li>sesuatu yang kamu <b>punya</b>: HP penerima kode OTP;</li><li>sesuatu pada <b>dirimu</b>: sidik jari.</li></ul><p>Cara kerja: masukkan kata sandi, terima kode verifikasi (SMS, WhatsApp, email, atau aplikasi autentikator), ketik kodenya. Walau kata sandi bocor, akun tetap tertutup.</p>' },
          { n: '2FA dan MFA', h: '<ul><li><b>MFA</b> (multi-factor authentication) memakai <b>dua faktor atau lebih</b>.</li><li><b>2FA</b> memakai <b>tepat dua</b> faktor, jadi setiap 2FA termasuk MFA.</li><li>Contoh MFA di dompet digital: sidik jari, lalu kata sandi, lalu kode OTP saat mengubah pengaturan.</li></ul><p class="soft">Walau 2FA aktif, kata sandi tetap harus kuat dan berbeda.</p>' },
          { n: 'Update software', h: '<ul><li>Pengembang menemukan <b>celah (bug)</b>, lalu menutupnya lewat pembaruan.</li><li>Tanpa update, peretas bisa masuk lewat celah lama: misalnya WhatsApp atau Windows versi lama yang tidak mengenali program jahat baru.</li><li>Update dari <b>toko aplikasi resmi atau menu Pengaturan</b>, bukan dari jendela "pembaruan" yang muncul di situs.</li></ul>' },
          { n: 'Salah kaprah', h: '<ul><li><b>P@ssw0rd kuat karena ada simbol dan angka.</b> Pola mengganti huruf dengan angka sudah dikenal peretas.</li><li><b>Kode OTP boleh diberikan ke petugas yang menelepon.</b> Kode OTP tidak boleh diberikan kepada siapa pun.</li><li><b>Update hanya menambah fitur.</b> Tujuan utamanya menutup celah keamanan.</li></ul>' }],
    catatan: 'Tab 1, 2, dan 4 sesuai buku. Pembagian faktor (tahu, punya, diri) adalah tambahan agar 2FA mudah dipahami. Rumusan MFA disesuaikan agar tidak bertentangan dengan kalimat buku "setiap 2FA termasuk MFA".' },

  { tipe: 'diskusi', id: 'ceksandi', waktu: 10, n: 'Nirokke', p: 1, label: 'Alat cek', judul: 'Cek kekuatan kata sandi', durasi: 420,
    soal: 'Guru mengetik kata sandi contoh. <b>Tebak dulu: lemah, cukup, atau kuat?</b>',
    langkah: ['Tulis tebakanmu di buku sebelum guru menekan tombol.', 'Lihat kriteria yang belum tercentang.', 'Usulkan satu perubahan kecil untuk memperbaikinya.', 'Ulangi dengan contoh lain: 17082008, Ab1!, Kopi&Hujan9Jendela.', 'Bandingkan: apa yang membuat kombinasinya melonjak?'],
    jawab: 'Contoh perbaikan: <b>kucing2010</b> (lemah) menjadi <b>Kuc!ngSapu#Awan7</b> (kuat). Menambah panjang dan jenis karakter membuat banyaknya kombinasi melonjak, sehingga brute force jauh lebih lama.',
    pasang: alatSandi,
    catatan: 'Pengganti situs pengecek di buku. Alat ini berjalan di komputer guru, tidak menyimpan, dan tidak mengirim apa pun. Tegaskan: jangan pernah mengetik kata sandi asli di alat atau situs mana pun. Angka kombinasi ditulis dalam pangkat: 62 pangkat 12 sudah 22 angka.' },

  { tipe: 'pilah', id: 'eks1', waktu: 6, n: 'Nirokke', p: 1, label: 'Aktivitas', judul: 'Kata sandi kuat atau lemah?',
    soal: [{ n: 'Delapan kata sandi', salah: 'Periksa: panjangnya, jenis karakternya, dan adakah nama atau tanggal.', tanya: 'Ketuk kartu, lalu pilih <b>kuat</b> atau <b>lemah</b>. Ukurannya kriteria buku.', a: 'Kuat bila minimal 12 karakter, memakai empat jenis karakter, dan tidak memuat nama, tanggal, atau pola umum.',
             pilihan: [['kuat', 'Kuat'], ['lemah', 'Lemah']],
             kartu: [{ t: '17082008', jawab: 'lemah', alasan: 'Tanggal lahir, hanya angka, dan pendek.' },
                     { t: 'Rahmat2010', jawab: 'lemah', alasan: 'Nama dan tahun, kurang dari 12 karakter, tanpa simbol.' },
                     { t: '#K3rt45Tr4mpol1n', jawab: 'kuat', alasan: 'Panjang, empat jenis karakter, dari kata yang tidak berhubungan.' },
                     { t: 'qwerty123', jawab: 'lemah', alasan: 'Pola papan ketik yang sangat umum.' },
                     { t: 'Sapu!Bulan7Sendok', jawab: 'kuat', alasan: 'Panjang dan campuran, tanpa informasi privat.' },
                     { t: 'Ab1!', jawab: 'lemah', alasan: 'Jenisnya lengkap, tetapi hanya 4 karakter.', salah: 'Lihat panjangnya.' },
                     { t: 'Rahmat17082008', jawab: 'lemah', alasan: 'Panjang, tetapi berisi nama dan tanggal lahir.', salah: 'Panjang saja belum cukup. Ada nama dan tanggal di dalamnya.' },
                     { t: 'Kopi&Hujan9Jendela', jawab: 'kuat', alasan: 'Panjang, empat jenis karakter, kata tidak berhubungan.' }] }],
    catatan: 'Semua kartu sejalan dengan alat cek di slide sebelumnya. Contoh di kartu hanya contoh; jangan dipakai sebagai kata sandi sungguhan.' },

  { tipe: 'urutkan', id: 'urut', waktu: 6, n: 'Nirokke', p: 1, label: 'Aktivitas', judul: 'Cara kerja autentikasi dua faktor',
    soal: 'Kamu masuk ke email dari komputer lab. Susun langkahnya. <b>Awas, ada satu pengecoh.</b>',
    langkah: ['Mengetik nama pengguna dan kata sandi', 'Sistem memeriksa kata sandi', 'Kode OTP dikirim ke HP pemilik akun', 'Mengetik kode OTP di halaman masuk', 'Berhasil masuk, lalu keluar (log out) setelah selesai'],
    pengecoh: 'Mengirim kode OTP ke teman agar dibantu masuk', pesanPengecoh: 'Kode OTP hanya untuk pemilik akun. Siapa pun yang memegangnya bisa masuk.',
    pola: 'Faktor pertama yang kamu tahu, faktor kedua yang kamu punya, dan keduanya tidak dibagikan.',
    catatan: 'Langkah b sampai c sesuai cara kerja 2FA di buku. Langkah keluar (log out) ditambahkan karena komputer lab dipakai bergantian.' },

  { tipe: 'benar-salah', id: 'bs1', waktu: 5, n: 'Nirokke', p: 1, label: 'Kuis cepat', judul: '2FA, MFA, dan update: benar atau salah?',
    pernyataan: [{ t: 'Setiap 2FA termasuk MFA.', j: true, a: 'MFA memakai dua faktor atau lebih; 2FA memakai tepat dua.' },
                 { t: 'Bila 2FA aktif, kata sandi boleh dibuat lemah.', j: false, a: 'Buku menegaskan: kata sandi tetap harus kuat dan unik.' },
                 { t: 'Sidik jari bisa menjadi salah satu faktor autentikasi.', j: true, a: 'Sidik jari adalah data biometrik milik pemilik akun.' },
                 { t: 'Update software terutama untuk menutup celah keamanan.', j: true, a: 'Fitur baru hanya bonus; tujuan utamanya menutup celah.' },
                 { t: 'Kode OTP boleh diberikan kepada orang yang mengaku petugas bank.', j: false, a: 'Petugas resmi tidak pernah meminta kode OTP.' }],
    catatan: 'Lima pernyataan, satu menit per pernyataan. Murid menjawab B atau S di buku dulu.' },

  { tipe: 'penentu', id: 'penentu1', waktu: 4, n: 'Nirokke', p: 1, label: 'Penentu', judul: 'Kata sandi dan 2FA', tp: ['TP1'], ulang: 'konsep1',
    soal: [{ id: 'P-01', tp: 'TP1', soal: 'Kata sandi mana yang paling sulit dibobol dengan brute force?', kunci: 0, alasan: 'Panjang dan memakai empat jenis karakter, sehingga kombinasinya paling banyak.',
             opsi: [{ t: 'Kopi&Hujan9Jendela' }, { t: 'kopihujanjendela', s: 'Panjang, tetapi hanya huruf kecil.' }, { t: 'K0p1!', s: 'Jenisnya lengkap, tetapi terlalu pendek.' }, { t: 'Kopi2010', s: 'Pendek dan memuat tahun.' }] },
           { id: 'P-02', tp: 'TP1', soal: 'Kata sandi email Sinta bocor, tetapi akunnya tetap aman. Penyebab yang paling mungkin adalah …', kunci: 0, alasan: 'Dengan 2FA, penyerang juga butuh kode dari HP Sinta.',
             opsi: [{ t: '2FA aktif, sehingga perlu kode dari HP Sinta' }, { t: 'Sinta rajin memperbarui aplikasi', s: 'Update menutup celah aplikasi, tetapi tidak menolak orang yang tahu kata sandinya.' }, { t: 'kata sandi yang bocor tidak bisa dipakai', s: 'Kata sandi yang bocor bisa langsung dipakai.' }, { t: 'akun email selalu aman', s: 'Akun email juga bisa dibobol.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur1', waktu: 9, n: 'Nirokke', p: 1, label: 'Latihan bertingkat', judul: 'Isi gelasmu dari tempatmu sekarang', durasi: 480, banyak: [2, 2, 1], tag: 'sandi', soal: '<b>Periksa atau tulis langkahnya dulu, baru jawab.</b>', tugas: JALUR_TUGAS, catatan: '8 menit kerja, 1 menit mencocokkan. Mengisi: menghitung jenis karakter. Menambah: menghitung kata sandi yang kuat menurut kriteria buku. Berbagi: menghitung tambahan kombinasi bila jenis karakter bertambah. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket1', waktu: 4, n: 'Tutup', p: 1, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP1', durasi: 180, ajakan: 'Kerjakan sendiri di selembar kertas. Hasilnya menentukan bagian yang diulang di awal pertemuan 2.',
    soal: [{ t: 'Sebutkan tiga ciri kata sandi kuat.', j: 'Tiga dari: minimal 12 karakter, empat jenis karakter, tanpa nama atau tanggal, berbeda tiap akun' }, { t: 'Apa gunanya 2FA?', j: 'Walau kata sandi bocor, akun masih butuh kode atau sidik jari pemilik' }, { t: 'Mengapa perangkat lunak perlu diperbarui?', j: 'Menutup celah keamanan yang bisa dipakai peretas' }],
    catatan: TIKET_CAT + ' Ingatkan: pertemuan 2 di lab komputer.' },

  /* ===== PERTEMUAN 2 (di lab komputer): enkripsi, dekripsi, Caesar's Cipher ===== */
  { tipe: 'ingat', id: 'ingat2', waktu: 4, n: 'Ingat', p: 2, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 3, durasi: 150, lembar: ['TP1'],
    soal: [{ t: 'Kata sandi kuat minimal berapa karakter?', j: '12 karakter' }, { t: 'Apa beda 2FA dan MFA?', j: '2FA tepat dua faktor; MFA dua faktor atau lebih' }, { t: 'Soal lama: apa yang dicegah enkripsi WPA2 atau WPA3 di Wi-Fi?', j: 'Data yang lewat mudah disadap' }],
    catatan: 'Nomor 1 dan 2 mengulang pertemuan 1. Nomor 3 mengulang Keamanan Jaringan Nirkabel dan menjadi jembatan ke enkripsi.' },

  { tipe: 'cerita', id: 'cerita2', waktu: 6, n: 'Niteni', p: 2, label: 'Dunia nyata', judul: 'Pesan Agus untuk Dewi', adegan: adeganKirim, detik: 60,
    kisah: ['Agus ingin mengirim pesan "rapat jam tujuh" kepada Dewi. Sebelum dikirim, setiap huruf digeser maju 3 di abjad.', 'Pesan yang lewat internet menjadi "udsdw mdp wxmxk". Penyadap yang mencegatnya hanya melihat tulisan acak.', 'Dewi tahu kuncinya. Ia menggeser setiap huruf mundur 3, dan pesannya terbaca lagi.'],
    tanya: '<b>Apa yang harus diketahui Dewi</b> supaya bisa membaca pesan itu?',
    catatan: 'Sejalan dengan contoh Agus dan Dewi di buku (Gambar 4.20). Kuncinya adalah "maju 3"; Dewi membukanya dengan arah sebaliknya.' },

  { tipe: 'konsep', id: 'konsep2', waktu: 8, n: 'Niteni', p: 2, label: 'Konsep', judul: 'Enkripsi dan dekripsi',
    tab: [{ n: 'Istilah', h: '<ul><li><b>Plaintext</b>: pesan asli yang bisa dibaca.</li><li><b>Ciphertext</b>: pesan yang sudah diacak.</li><li><b>Cipher</b>: aturan pengacakannya.</li><li><b>Kunci</b>: rahasia untuk mengacak dan membuka, misalnya "maju 3".</li><li><b>Enkripsi</b>: plaintext menjadi ciphertext. <b>Dekripsi</b>: ciphertext kembali menjadi plaintext.</li></ul>' },
          { n: 'Tiga tahap', h: '<ol><li><b>Pengacakan</b>: plaintext diubah menjadi ciphertext, misalnya dengan algoritma AES.</li><li><b>Pengiriman</b>: ciphertext dikirim lewat internet, email, atau radio.</li><li><b>Pengembalian</b>: penerima memakai kunci untuk mengembalikannya menjadi plaintext.</li></ol>' },
          { n: 'Caesar\'s Cipher', h: '<p>Setiap huruf <b>digeser</b> sejumlah langkah di abjad.</p><ul><li><b>Maju 3</b>: a menjadi d, b menjadi e, … x menjadi a (berputar).</li><li><b>Dekripsi</b>: geser ke <b>arah sebaliknya</b> dengan kunci yang sama.</li><li>Contoh buku: "selamat" menjadi "rdkzlzs" adalah geser <b>mundur 1</b>.</li></ul>' },
          { n: 'Kisah Enigma', h: '<p>Pada Perang Dunia II, Jerman mengacak pesan militernya dengan mesin <b>Enigma</b>. Pesan yang tersadap tidak terbaca tanpa mesin dan kuncinya.</p><p>Para ahli kode Inggris, termasuk <b>Alan Turing</b>, bekerja keras hingga berhasil memecahkan Enigma.</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Caesar\'s Cipher cukup untuk data penting.</b> Kuncinya hanya 25 kemungkinan, jadi mudah dicoba satu per satu.</li><li><b>Pesan yang dienkripsi mundur 3 dibuka dengan mundur 3 lagi.</b> Bukan; dibuka dengan maju 3.</li><li><b>Enkripsi sama dengan menyembunyikan file.</b> Enkripsi mengacak isinya, bukan menyembunyikan letaknya.</li></ul>' }],
    catatan: 'Isi tab sesuai buku. Istilah "maju" dan "mundur" dipakai agar tidak bingung dengan kalimat buku "geser sekali ke kanan" yang hasilnya justru mundur satu huruf.' },

  { tipe: 'diskusi', id: 'pita', waktu: 8, n: 'Nirokke', p: 2, label: 'Pita abjad', judul: 'Coba Caesar\'s Cipher', durasi: 420,
    soal: 'Pakai pita abjad. Murid mengerjakan di buku, guru memeriksa dengan alat di sebelah.',
    langkah: ['Enkripsikan "rapat jam tujuh" dengan maju 3. Cocokkan dengan kisah Agus.', 'Enkripsikan namamu dengan maju 4.', 'Buku bertanya: apa teks asli "zjt zczkzg zmzj fdlazkz"? Kuncinya mundur 1, jadi buka dengan maju 1.', 'Buka juga "hmenqlzshjzrlo".'],
    jawab: '"zjt zczkzg zmzj fdlazkz" menjadi <b>aku adalah anak gembala</b>. "hmenqlzshjzrlo" menjadi <b>informatikasmp</b>.',
    pasang: alatPita,
    catatan: 'Teka-teki nomor 3 dan 4 dari buku. Bila murid bingung arah, tunjukkan pita: baris atas huruf asli, baris bawah penggantinya. Murid juga bisa membuat pita kertas sendiri.' },

  { tipe: 'pilah', id: 'eks2', waktu: 5, n: 'Nirokke', p: 2, label: 'Aktivitas', judul: 'Plaintext, ciphertext, atau kunci?',
    soal: [{ n: 'Delapan kartu', salah: 'Plaintext bisa dibaca, ciphertext tampak acak, kunci adalah aturan geser.', tanya: 'Ketuk kartu, lalu pilih jenisnya.', a: 'Plaintext adalah pesan asli, ciphertext adalah pesan teracak, dan kunci adalah rahasia untuk mengacak dan membukanya.',
             pilihan: [['plain', 'Plaintext'], ['cipher', 'Ciphertext'], ['kunci', 'Kunci']],
             kartu: [{ t: 'rapat jam tujuh', jawab: 'plain', alasan: 'Pesan asli yang bisa dibaca.' },
                     { t: 'udsdw mdp wxmxk', jawab: 'cipher', alasan: 'Hasil geser maju 3; tampak acak.' },
                     { t: 'geser maju 3', jawab: 'kunci', alasan: 'Aturan untuk mengacak dan membuka.' },
                     { t: 'rdkzlzs tkzmf szgtm', jawab: 'cipher', alasan: 'Contoh buku, hasil geser mundur 1.' },
                     { t: 'selamat ulang tahun', jawab: 'plain', alasan: 'Pesan asli yang bisa dibaca.' },
                     { t: 'geser mundur 1', jawab: 'kunci', alasan: 'Aturan geser yang dipakai contoh buku.' },
                     { t: 'zjt zczkzg zmzj fdlazkz', jawab: 'cipher', alasan: 'Tulisan acak dari teka-teki buku.' },
                     { t: 'aku adalah anak gembala', jawab: 'plain', alasan: 'Hasil dekripsi teka-teki buku.', salah: 'Kalimat ini bisa dibaca, jadi bukan hasil acakan.' }] }],
    catatan: 'Murid menjawab dulu di buku dengan huruf P, C, atau K.' },

  { tipe: 'diskusi', id: 'lomba', waktu: 14, n: 'Nambahi', p: 2, label: 'Aktivitas D01', judul: 'Lomba pesan rahasia', durasi: 720,
    soal: 'Kelompok 4 sampai 5 orang. Setiap kelompok bergiliran menjadi <b>pembuat kata</b>, <b>pengirim pesan</b>, dan <b>pemecah kode</b>.',
    langkah: ['Tulis kata rahasia yang banyak hurufnya sama dengan banyak anggota.', 'Tukar kertas dengan kelompok sebelah. Enkripsikan kata yang diterima dengan kunci undian guru.', 'Kirim ciphertext ke kelompok ketiga. Mereka berlomba mendekripsinya, lalu menulis hasilnya di papan.', 'Kelompok pembuat kata dan guru memeriksa ketepatannya.'],
    jawab: 'Contoh: guru mengundi maju 4. Kata <b>SALAM</b> menjadi <b>WEPEQ</b>. Pemecah kode menggeser mundur 4, dan kata itu kembali menjadi SALAM.',
    pasang: alatLomba,
    catatan: 'Sesuai Aktivitas IX-KD-D01-K. Kunci diundi 2 sampai 9 supaya hitungan tidak terlalu panjang. Yang dinilai ketepatan, lalu kecepatan. Kata rahasia sebaiknya kata baik; hindari nama teman.' },

  { tipe: 'penentu', id: 'penentu2', waktu: 4, n: 'Nirokke', p: 2, label: 'Penentu', judul: 'Enkripsi dan Caesar\'s Cipher', tp: ['TP2'], ulang: 'konsep2',
    soal: [{ id: 'P-03', tp: 'TP2', soal: 'Urutan proses pengiriman pesan rahasia yang benar adalah …', kunci: 0, alasan: 'Pesan asli diacak, dikirim sebagai ciphertext, lalu dibuka kembali oleh penerima.',
             opsi: [{ t: 'plaintext, enkripsi, ciphertext, dekripsi, plaintext' }, { t: 'ciphertext, enkripsi, plaintext, dekripsi, ciphertext', s: 'Yang diacak adalah pesan asli, bukan ciphertext.' }, { t: 'plaintext, dekripsi, ciphertext, enkripsi, plaintext', s: 'Dekripsi justru membuka, bukan mengacak.' }, { t: 'plaintext, enkripsi, plaintext, dekripsi, ciphertext', s: 'Yang dikirim lewat internet adalah ciphertext.' }] },
           { id: 'P-04', tp: 'TP2', soal: 'Kata RUMAH dienkripsi dengan geser maju 2. Hasilnya …', kunci: 0, alasan: 'R menjadi T, U menjadi W, M menjadi O, A menjadi C, H menjadi J.',
             opsi: [{ t: 'TWOCJ' }, { t: 'PSKYF', s: 'Itu geser mundur 2.' }, { t: 'SVNBI', s: 'Itu geser maju 1.' }, { t: 'TWOCH', s: 'Huruf terakhir lupa digeser.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur2', waktu: 7, n: 'Nirokke', p: 2, label: 'Latihan bertingkat', judul: 'Isi gelasmu dari tempatmu sekarang', durasi: 360, banyak: [2, 2, 1], tag: 'caesar', soal: '<b>Pakai pita abjad atau tulis urutan hurufnya dulu.</b>', tugas: JALUR_TUGAS, catatan: '6 menit kerja, 1 menit mencocokkan. Mengisi: mencari kunci tanpa putaran abjad. Menambah: mencari kunci yang melewati z. Berbagi: dekripsi setelah dua kali enkripsi. ' + JALUR_CAT },

  { tipe: 'karya', id: 'karya', waktu: 7, n: 'Nambahi', p: 2, label: 'Karya', judul: 'Pilih bentuk karyamu', durasi: 300,
    soal: 'Tunjukkan pemahamanmu dengan cara yang paling kamu sukai. Kelompok 3 atau 4 santri, cukup setengah halaman buku.',
    pilihan: [
      { t: '<b>Poster kata sandi kuat</b> berisi tiga ciri.', c: 'Minimal 12 karakter. Campuran huruf besar, huruf kecil, angka, dan simbol. Berbeda di setiap akun.' },
      { t: '<b>Pesan rahasia</b> satu kata dengan Caesar\'s Cipher. Tulis kuncinya, teman membukanya.', c: 'PDVMLG dengan kunci maju 3. Geser mundur 3, terbaca MASJID.' },
      { t: 'Jelaskan <b>autentikasi dua faktor</b> kepada orang tua.', c: 'Seperti pintu dengan dua kunci: kata sandi dan kode yang dikirim ke HP. Kode itu jangan diberikan kepada siapa pun.' }],
    catatan: 'Nambahi dan diferensiasi produk: kelompok memilih menggambar, menulis, atau berbicara. Kriterianya sama untuk ketiganya: benar, jelas, ada alasan. 5 menit bekerja, 2 menit bertukar karya dengan kelompok sebelah; yang memilih berbicara menyampaikannya saat bertukar. Ketuk Contoh hanya bila kelompok buntu. Karya yang belum selesai diteruskan di asrama.' },

  { tipe: 'refleksi', id: 'refleksi', waktu: 3, n: 'Tutup', p: 2, label: 'Refleksi', judul: 'Sekarang, seberapa penuh gelasmu?',
    tujuan: [{ t: 'Aku bisa membuat kata sandi yang kuat dan tahu gunanya 2FA.', ulang: 'eks1' }, { t: 'Aku bisa menjelaskan enkripsi dan dekripsi.', ulang: 'konsep2' }, { t: 'Aku bisa mengenkripsi dan mendekripsi dengan Caesar\'s Cipher.', ulang: 'pita' }],
    tiket: 'Ceritakan kepada temanmu: <b>mengapa enkripsi penting dalam kehidupan sehari-hari, dan bagaimana kamu bisa menerapkannya?</b>',
    contoh: 'Enkripsi menjaga pesan dan data tetap rahasia walau tersadap. Aku memilih aplikasi dan situs yang memakai enkripsi (https), dan tidak membagikan kunci atau kata sandiku.',
    catatan: 'Pertanyaan ini mengikuti Ayo, Refleksi! nomor 1 dan 3 di buku.' },

  { tipe: 'ingat', id: 'tiket2', waktu: 3, n: 'Tutup', p: 2, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP2', durasi: 150, ajakan: 'Kerjakan sendiri di selembar kertas. Hasilnya menentukan bagian yang diulang di awal materi berikutnya.',
    soal: [{ t: 'Enkripsikan KITA dengan geser maju 1.', j: 'LJUB' }, { t: 'FDUL dienkripsi maju 3. Apa pesan aslinya?', j: 'CARI' }, { t: 'Apa nama pesan yang sudah diacak?', j: 'Ciphertext' }],
    catatan: TIKET_CAT },

  { tipe: 'rekap', waktu: 1, n: 'Tutup', p: 2, label: 'Rekap', judul: 'Hasil belajarmu hari ini', catatan: 'Tutup dengan rekap. Tandai "Materi ini sudah selesai" saat mengakhiri pertemuan 2. Materi berikutnya: Bab IV bagian E, Perilaku dan Kesadaran Penuh (Mindfulness) pada Dunia Digital.' },

  /* ===== TAMBAHAN ===== */
  { tipe: 'praktik', id: 'lab2', waktu: 0, n: 'Tambahan', p: 0, label: 'Praktik lab', judul: 'Simulasi enkripsi di komputer',
    soal: [{ n: 'Simulasi Caesar', tanya: 'Nyalakan komputer dan buka Chrome. Ikuti langkahnya.',
             langkah: [{ t: 'Ketik alamat simulasi dari buku yang ditulis guru di papan.', layar: '<b>studio.code.org/s/hoc-encryption/lessons/1/levels/1</b><br>Bila situs tidak terbuka, kerjakan dengan pita abjad di kertas.' },
                       { t: 'Enkripsikan satu kata dengan tiga kunci berbeda. Catat hasilnya di buku.', layar: '<table><tr><th>Kunci</th><th>Ciphertext</th></tr><tr><td>maju …</td><td>…</td></tr><tr><td>maju …</td><td>…</td></tr><tr><td>maju …</td><td>…</td></tr></table>' },
                       { t: 'Tulis satu ciphertext di kertas. Teman sebelah menebak kuncinya dengan mencoba satu per satu.', layar: 'Berapa kali paling banyak ia harus mencoba? Kunci Caesar hanya 25 kemungkinan.' }],
             a: 'Caesar\'s Cipher mudah dipecahkan karena kuncinya hanya 25 kemungkinan. Data penting di internet memakai enkripsi yang jauh lebih kuat, seperti AES.' }],
    catatan: 'Tautan simulasi diambil dari buku; coba buka dulu sebelum pelajaran [VERIFIKASI SUMBER]. Bila internet lab lambat atau situs berubah, lewati langkah 1 dan pakai pita abjad kertas.' },

  { tipe: 'kuis', id: 'kuis', waktu: 0, n: 'Tambahan', p: 0, label: 'Kuis', judul: 'Cek pemahamanmu', jumlah: { 1: 2, 2: 2, 3: 1 }, catatan: 'Lima soal acak dari seluruh materi.' },
  { tipe: 'latihan', id: 'latihan', waktu: 0, n: 'Tambahan', p: 0, label: 'Latihan tambahan', judul: 'Soal selalu baru', levelNama: ['Satu langkah', 'Dua langkah', 'Bernalar'], catatan: 'Soal dibuat acak dengan kata dan angka yang berbeda.' }
];

/* BANK SOAL. tag: sandi, caesar. Jawaban berupa bilangan bulat positif. */
const beda = (o, ulang) => new Set([o.jawab, ...o.salah.map(s => s[0])]).size === o.salah.length + 1 && o.salah.every(s => Number.isInteger(s[0]) && s[0] > 0) && Number.isInteger(o.jawab) && o.jawab > 0 ? o : ulang();
const KATA = ['sapu', 'awan', 'kopi', 'bulan', 'jendela', 'sendok', 'kursi', 'hujan', 'pena', 'rumah', 'gelas', 'batu'];
const SIMBOL = ['!', '#', '&', '@', '$', '%'];
const kap = t => t[0].toUpperCase() + t.slice(1);
const KATA1 = ['buku', 'kaca', 'padi', 'kain', 'bata', 'dadu', 'bola', 'gigi', 'hati', 'jala'];
const KATA2 = ['sayur', 'surat', 'wajan', 'yakin', 'zakat', 'wudhu', 'tawar', 'rusa'];
const idx = c => ABJAD.indexOf(c);
const POOL = { 10: 'angka saja', 26: 'huruf kecil saja', 36: 'huruf kecil dan angka', 52: 'huruf kecil dan kapital', 62: 'huruf kecil, kapital, dan angka' };
const BANK = [
  { id: 'L1-S1', tag: 'sandi', level: 1, tp: 'TP1', kognitif: 'C2', tipe: 'gen', indikator: 'Menghitung jenis karakter dalam kata sandi', gen() {
    const [a, b] = acak(KATA), K = P([0, 1]), A = P([0, 1]), S = P([0, 1]), x = (K ? kap(a) : a) + (S ? P(SIMBOL) : '') + (K ? kap(b) : b) + (A ? R(1, 9) : ''), k = 1 + K + A + S;
    const jenis = ['huruf kecil'].concat(K ? ['huruf kapital'] : [], A ? ['angka'] : [], S ? ['simbol'] : []);
    return beda({ soal: `Kata sandi <b>${x}</b> memakai berapa jenis karakter?`, jawab: k, label: 'jenis', salah: [[x.length, 'Itu banyak karakternya, bukan jenisnya.'], [k + 1, 'Ada jenis yang kamu hitung padahal tidak ada.'], [k - 1, 'Ada jenis yang terlewat.']], petunjuk: ['Ada empat jenis: huruf kapital, huruf kecil, angka, dan simbol.', 'Centang jenis yang muncul, lalu hitung centangnya.'], langkah: [`jenis yang ada: ${jenis.join(', ')}`, `jadi ${k} jenis`] }, () => this.gen()); } },
  { id: 'L2-S1', tag: 'sandi', level: 2, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menghitung kata sandi yang memenuhi kriteria kuat', gen() {
    const kuat = () => { const [a, b, c] = acak(KATA); return kap(a) + P(SIMBOL) + kap(b) + R(1, 9) + kap(c); };
    const lemah = () => { const [a, b, c] = acak(KATA), j = R(1, 3); return j === 1 ? kap(a) + R(1, 9) + P(SIMBOL) : j === 2 ? a + b + c : kap(a) + kap(b) + R(2000, 2015); };
    const k = R(1, 4), daftar = acak(Array.from({ length: 5 }, (_, i) => i < k ? kuat() : lemah())), n = daftar.filter(s => cekSandi(s).n === 6).length;
    if (n !== k) return this.gen();
    return beda({ soal: `Berapa yang kuat? <b>${daftar.join(', ')}</b>`, jawab: k, label: 'kata sandi', salah: [[5 - k, 'Itu banyak kata sandi yang lemah.'], [k + 1, 'Ada kata sandi lemah yang ikut kamu hitung.'], [k - 1, 'Ada kata sandi kuat yang terlewat.']], petunjuk: ['Kuat: minimal 12 karakter, ada kapital, kecil, angka, simbol, dan tanpa tahun.', 'Periksa satu per satu. Satu syarat gagal sudah membuatnya lemah.'], langkah: [`kuat: ${daftar.filter(s => cekSandi(s).n === 6).join(', ')}`, `jadi ${k} kata sandi`] }, () => this.gen()); } },
  { id: 'L3-S1', tag: 'sandi', level: 3, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menghitung tambahan kombinasi kata sandi bila jenis karakter bertambah', gen() {
    const [a, b] = P([[10, 26], [26, 36], [10, 36], [26, 52], [36, 62]]);
    return beda({ soal: `Kata sandi 2 karakter dari <b>${POOL[a]}</b> (${a} pilihan per karakter). Bila boleh dari <b>${POOL[b]}</b> (${b} pilihan), banyaknya kombinasi bertambah berapa?`, jawab: b * b - a * a, label: 'kombinasi', salah: [[b * b, 'Itu kombinasi sesudahnya.'], [a * a, 'Itu kombinasi sebelumnya.'], [(b - a) * 2, 'Kombinasi dihitung dengan perkalian pilihan tiap karakter.']], petunjuk: [`Sebelum: ${a} × ${a}.`, `Sesudah: ${b} × ${b}. Kurangkan keduanya.`], langkah: [`sebelum: ${a} × ${a} = ${a * a}`, `sesudah: ${b} × ${b} = ${b * b}`, `bertambah: ${b * b} − ${a * a} = ${b * b - a * a}`] }, () => this.gen()); } },
  { id: 'L1-C1', tag: 'caesar', level: 1, tp: 'TP2', kognitif: 'C2', tipe: 'gen', indikator: 'Menentukan kunci geser maju tanpa putaran abjad', gen() {
    const w = P(KATA1), m = Math.max(...[...w].map(idx)), k = R(1, Math.min(9, 25 - m)), c = geserHuruf(w, k);
    return beda({ soal: `Kata <b>${w}</b> dienkripsi menjadi <b>${c}</b> dengan geser maju. Berapa kuncinya?`, jawab: k, label: 'langkah', salah: [[26 - k, 'Itu kunci bila digeser mundur.'], [k + 1, 'Hitung langkah dari huruf asal tanpa ikut menghitung huruf asalnya.'], [k - 1, 'Ada langkah yang terlewat.']], petunjuk: [`Ambil huruf pertama: ${w[0]} menjadi ${c[0]}.`, 'Hitung berapa langkah maju di abjad.'], langkah: [`${w[0]} → ${c[0]}: ${k} langkah maju`, `jadi kuncinya maju ${k}`] }, () => this.gen()); } },
  { id: 'L2-C1', tag: 'caesar', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan kunci geser maju yang melewati huruf z', gen() {
    const w = P(KATA2), m = Math.max(...[...w].map(idx)), lo = 26 - m, k = R(lo, Math.min(lo + 7, 20)), c = geserHuruf(w, k), h = [...w].find(x => idx(x) === m);
    return beda({ soal: `Kata <b>${w}</b> dienkripsi menjadi <b>${c}</b> dengan geser maju. Berapa kuncinya?`, jawab: k, label: 'langkah', salah: [[26 - k, 'Itu kunci bila digeser mundur.'], [k + 1, 'Hitung lagi langkahnya saat melewati z.'], [k - 1, 'Sesudah z kembali ke a; a juga dihitung satu langkah.']], petunjuk: ['Abjad berputar: sesudah z kembali ke a.', `Pakai huruf ${h}: hitung sampai z, lalu lanjut dari a.`], langkah: [`${h} → ${geserHuruf(h, k)}: ${25 - m} langkah sampai z, lalu ${k - 25 + m} langkah dari a`, `jadi kuncinya maju ${k}`] }, () => this.gen()); } },
  { id: 'L3-C1', tag: 'caesar', level: 3, tp: 'TP2', kognitif: 'C4', tipe: 'gen', indikator: 'Menentukan geser maju untuk mendekripsi pesan yang dienkripsi dua kali', gen() {
    const a = R(8, 20), b = R(8, 20), t = a + b - 26; if (t <= 0 || t >= 26) return this.gen();
    return beda({ soal: `Pesan dienkripsi maju <b>${a}</b>, lalu dienkripsi lagi maju <b>${b}</b>. Untuk mendekripsinya dengan <b>satu kali geser maju</b>, berapa langkahnya?`, jawab: 26 - t, label: 'langkah', salah: [[t, 'Itu satu geser yang sama dengan dua enkripsi; untuk membuka, arahnya dibalik.'], [a + b, 'Lewat 26 berarti berputar satu kali; kurangi 26.'], [26 - a, 'Itu hanya membuka enkripsi pertama.']], petunjuk: [`Dua enkripsi sama dengan maju ${a} + ${b}. Lewat 26? Kurangi 26.`, 'Membuka maju t sama dengan maju 26 − t.'], langkah: [`maju ${a} + ${b} = ${a + b}, berputar: ${a + b} − 26 = ${t}`, `dibuka dengan maju 26 − ${t} = ${26 - t}`] }, () => this.gen()); } },

  { id: 'L1-01', level: 1, tp: 'TP1', kognitif: 'C1', tipe: 'pg', indikator: 'Mengingat panjang minimal kata sandi yang disarankan', soal: 'Buku menyarankan kata sandi yang kuat memiliki setidaknya …', opsi: ['12 karakter', '4 karakter', '6 karakter', '8 karakter'], kunci: 0, pembahasan: 'Makin panjang kata sandi, makin sulit dipecahkan; minimal 12 karakter.' },
  { id: 'L1-02', level: 1, tp: 'TP2', kognitif: 'C1', tipe: 'bs', indikator: 'Mengenali istilah plaintext', soal: 'Pesan asli sebelum dienkripsi disebut plaintext.', kunci: true, pembahasan: 'Plaintext adalah pesan asli; hasil enkripsinya disebut ciphertext.' },
  { id: 'L1-03', level: 1, tp: 'TP1', kognitif: 'C1', tipe: 'pg', indikator: 'Mengenali kode verifikasi pada 2FA', soal: 'Kode sekali pakai yang dikirim lewat SMS saat masuk akun dengan 2FA disebut …', opsi: ['OTP', 'SSID', 'URL', 'DDoS'], kunci: 0, pembahasan: 'OTP (One-Time Password) adalah kode yang hanya berlaku sekali.' },
  { id: 'L2-01', level: 2, tp: 'TP1', kognitif: 'C2', tipe: 'pg', indikator: 'Memilih kata sandi yang paling kuat', soal: 'Kata sandi yang paling kuat menurut kriteria buku adalah …', opsi: ['Sapu!Bulan7Sendok', '17082010', 'Rahmat2010', 'Ab1!'], kunci: 0, pembahasan: 'Panjang, memakai empat jenis karakter, dan tidak memuat nama atau tanggal.' },
  { id: 'L2-02', level: 2, tp: 'TP1', kognitif: 'C2', tipe: 'bs', indikator: 'Menilai anggapan keliru tentang 2FA', soal: 'Bila autentikasi dua faktor aktif, kata sandi boleh dibuat lemah.', kunci: false, pembahasan: 'Kata sandi tetap harus kuat dan unik walau 2FA aktif.' },
  { id: 'L2-03', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'pg', indikator: 'Mengenkripsi kata dengan Caesar\'s Cipher', soal: 'Dengan Caesar\'s Cipher geser maju 3, kata BUKU menjadi …', opsi: ['EXNX', 'YRHR', 'CVLV', 'BUKU'], kunci: 0, pembahasan: 'B menjadi E, U menjadi X, K menjadi N, U menjadi X.' },
  { id: 'L3-01', level: 3, tp: 'TP2', kognitif: 'C3', tipe: 'pg', indikator: 'Mendekripsi pesan Caesar\'s Cipher', soal: 'Pesan "ndol" dienkripsi dengan geser maju 3. Pesan aslinya adalah …', opsi: ['kali', 'qgro', 'mcnk', 'ndol'], kunci: 0, pembahasan: 'Dekripsi dengan geser mundur 3: n menjadi k, d menjadi a, o menjadi l, l menjadi i.' },
  { id: 'L3-02', level: 3, tp: 'TP1', kognitif: 'C4', tipe: 'pg', indikator: 'Menganalisis penyebab akun dibobol walau 2FA aktif', soal: 'Akun Dina dibobol walau 2FA aktif, karena ia memberikan kode OTP kepada orang yang mengaku admin. Pelajaran yang paling tepat adalah …', opsi: ['jangan memberikan kode OTP kepada siapa pun', 'matikan 2FA karena tidak berguna', 'ganti HP dengan yang baru', 'pakai kata sandi yang lebih pendek'], kunci: 0, pembahasan: '2FA hanya melindungi bila kode verifikasi tetap di tangan pemilik akun.' }
];
