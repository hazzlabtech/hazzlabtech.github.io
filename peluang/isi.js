/* @file: peluang/isi.js. Seluruh isi materi ini. Mesinnya ada di folder mesin/. */
"use strict";
/* =====================================================================
   ===================  EDIT KONTEN DI SINI  ============================
   Isi: Peluang dan Pemilihan Sampel (Matematika, Kelas IX). Mengikuti Bab 4 Buku Siswa Matematika Kelas IX (Kristanto dkk., 2022).
   WAKTU: tiap pertemuan 2 JP x 35 menit = 70 menit, seluruhnya 4 pertemuan = 280 menit.
   Pertemuan 1: ruang sampel dan peluang teoretis. Pertemuan 2: peluang empiris (frekuensi relatif).
   Pertemuan 3: frekuensi harapan. Pertemuan 4: populasi, sampel representatif, dan sampel acak.
   Slide ruangsampel, percobaan, harapan, dan sampel dijelaskan di mesin/peluang.js.
   ===================================================================== */
const CONFIG = {
  judul: 'Peluang dan Pemilihan Sampel', mapel: 'Matematika', kelas: 'IX', fase: 'D',
  guru: 'Pak Hazz', sekolah: 'MTs An-Nawawi 01 Berjan', jenjang: 'mts', model: 'discovery',
  id: 'peluang', singkat: 'Peluang', pertemuan: 4, jp: 2, menitJP: 35,
  tp: { TP1: 'Menentukan ruang sampel dan peluang teoretis suatu kejadian, termasuk rentang nilai peluang.', TP2: 'Menentukan frekuensi relatif (peluang empiris) dan menjelaskan hubungannya dengan peluang teoretis.', TP3: 'Menentukan frekuensi harapan suatu kejadian dan memakainya dalam masalah.', TP4: 'Membedakan populasi dan sampel, serta menilai apakah cara memilih sampel menghasilkan sampel yang acak dan representatif.' },
  kbc: { cinta: ['Cinta Ilmu', 'Cinta Diri dan Sesama Manusia'], dpl: ['Penalaran kritis', 'Kewargaan'],
    integrasi: 'Islam mengharamkan judi (maisir), seperti disebut dalam QS. Al-Ma\'idah: 90. Ilmu peluang menunjukkan bahwa permainan untung-untungan berbayar dirancang agar pemain rugi dalam jangka panjang. Ilmu sampel melatih santri jujur dan kritis saat membaca atau membuat survei.',
    nilai: { t: 'Seorang teman mengajakmu ikut undian berbayar dengan hadiah besar. Apa yang kamu pikirkan dengan ilmu peluang?', contoh: 'Peluang menangnya sangat kecil, sedangkan uangnya pasti keluar. Itu untung-untungan (maisir) yang dilarang, jadi aku menolak.' } }
};

const PENENTU_CAT = 'Pertanyaan penentu. 1 menit berpikir sendiri, angkat kartu bersama, hitung, buka jawaban. 80% ke atas: lanjut. 50 sampai 79%: murid saling menjelaskan alasan 2 menit, lalu soal lain. Di bawah 50%: tekan tombol Ulang. Yang dibahas adalah alasannya, bukan siapa yang salah. Tanpa kartu: jari 1 sampai 4.';
const TIKET_CAT = 'Tiga menit mengerjakan, dua menit mencocokkan. Minta murid yang benar 2 atau 3 soal mengangkat tangan, lalu ketik jumlahnya. Bila di bawah 80%, tujuan ini ditandai "perlu diulang" saat pertemuan diakhiri lewat Ruang guru.';
const JALUR_CAT = 'Diferensiasi proses: tujuan sama, titik mulai dan bantuannya berbeda. Dampingi dulu kelompok Mengisi. Tombol Petunjuk dan Jawaban bekerja per tingkat. Soal baru mengganti semua soal dengan angka lain.';
const JALUR_TUGAS = ['Boleh memakai petunjuk dan mendaftar semua kemungkinannya dulu. Dua benar tanpa petunjuk? Pindah ke Menambah.', 'Tulis rumus, substitusi, lalu hitung, runtut ke bawah. Dua benar berturut-turut? Pindah ke Berbagi.', 'Selesaikan, lalu dampingi satu teman di tingkat Mengisi. Beri pertanyaan, bukan jawaban.'];
const AJAK_TIKET = 'Kerjakan sendiri di selembar kertas. Hasilnya dipakai untuk menyiapkan pertemuan berikutnya.';
const baris = t => t.split(' | ').join('<br>');
/* Data populasi tetap (sama setiap dibuka): 40 santri, diurutkan dari yang terkecil. */
const acakTetap = seed => () => (seed = seed * 16807 % 2147483647) / 2147483647;
const TINGGI = (r => Array.from({ length: 40 }, () => Math.round(143 + 14 * (r() + r()))).sort((a, b) => a - b))(acakTetap(2026));
const JARAK = (r => Array.from({ length: 40 }, () => Math.round(5 + 60 * r() * r())).sort((a, b) => a - b))(acakTetap(45));
const CARA = [{ n: '5 terdepan', pilih: 'depan' }, { n: '5 terbelakang', pilih: 'belakang' }, { n: 'Acak', pilih: 'acak' }, { n: 'Tiap ke-8', pilih: 'kelipatan' }];

const SLIDES = [
  /* ===== PERTEMUAN 1: RUANG SAMPEL DAN PELUANG TEORETIS ===== */
  { tipe: 'judul', waktu: 3, n: 'Buka', p: 1, judul: 'Peluang dan Pemilihan Sampel',
    pasang: w => { adeganRoda(w).tampil(1); w.querySelector('svg').setAttribute('preserveAspectRatio', 'xMidYMid meet'); }, sub: 'Aturan lomba dadu di asrama, kelereng rahasia, roda kuis koperasi, dan survei santri. Seberapa mungkin sesuatu terjadi, dan bagaimana menebaknya dengan jujur?',
    catatan: 'Materi ini empat pertemuan: peluang teoretis; peluang empiris; frekuensi harapan; pemilihan sampel. Bawa koin, dadu, dan kantong berisi kelereng atau kancing berwarna bila ada. Tekan Mulai jam saat pelajaran dimulai.' },
  { tipe: 'materi', id: 'tujuan', waktu: 2, n: 'Buka', p: 1, label: 'Tujuan', judul: 'Apa yang akan kamu capai di materi ini?', penanda: 'TP', poin: [CONFIG.tp.TP1, CONFIG.tp.TP2, CONFIG.tp.TP3, CONFIG.tp.TP4],
    catatan: 'Tujuan pembelajaran ini rumusan kerja; cocokkan dengan CP dan ATP resmi madrasah.' },

  { tipe: 'cek', id: 'cek', waktu: 7, n: 'Buka', p: 1, label: 'Cek awal', judul: 'Seberapa isi gelasmu hari ini?', gelas: 'Gelas setiap orang tidak sama penuh, dan itu wajar. Kita lihat dulu isinya, lalu kita isi bersama.',
    soal: 'Kerjakan tiga soal ini di buku, sendiri, 3 menit. Tidak dinilai.',
    butir: [{ t: 'Sederhanakan 6/36.', j: '1/6' }, { t: 'Ubah 3/4 menjadi desimal.', j: '0,75' }, { t: 'Sebutkan bilangan prima dari 1 sampai 6.', j: '2, 3, 5' }],
    jalur: ['Menyederhanakan pecahan, dengan petunjuk', 'Pecahan ke desimal', 'Bilangan prima, lalu membantu teman'],
    catatan: 'Ketiganya langsung dipakai: peluang ditulis sebagai pecahan sederhana atau desimal, dan "mata dadu prima" sering menjadi kejadian.' },

  { tipe: 'cerita', id: 'cerita1', waktu: 6, n: 'Niteni', p: 1, label: 'Dunia nyata', judul: 'Memilih aturan lomba dadu', adegan: adeganDadu, detik: 60,
    kisah: ['Saat lomba di asrama (tanpa taruhan), setiap regu boleh memilih satu aturan menang.', 'Aturannya: menang bila dadu menunjukkan mata 2, mata genap, atau mata 1 atau 5.', 'Sondang memilih "mata 1 atau 5" karena ada dua angka yang membuatnya menang.'],
    tanya: '<b>Aturan mana yang paling menguntungkan?</b> Setujukah kamu dengan alasan Sondang?',
    catatan: 'Biarkan murid berdebat dulu (Eksplorasi 4.2 dan 4.4 buku). Arahkan: yang dihitung bukan hanya banyak cara menang, tetapi juga banyak seluruh kemungkinan.' },

  { tipe: 'ruangsampel', id: 'eks1', waktu: 12, n: 'Niteni', p: 1, label: 'Eksplorasi', judul: 'Ruang sampel dan kejadian',
    soal: [{ n: '1. Satu dadu', jenis: 'dadu1', tanya: 'Lempar satu dadu. Ketuk setiap kejadian: titik sampel mana yang termasuk?', kejadian: [{ n: 'mata 2', f: v => v[0] === 2 }, { n: 'mata genap', f: v => v[0] % 2 === 0 }, { n: 'mata 1 atau 5', f: v => v[0] === 1 || v[0] === 5 }, { n: 'mata 7', f: v => v[0] === 7 }, { n: 'mata lebih dari 0', f: v => v[0] > 0 }],
             a: 'P(A) = n(A) : n(S). "Mata genap" paling menguntungkan (3/6). Mata 7 mustahil, P = 0; mata lebih dari 0 pasti, P = 1. Jadi <b>0 ≤ P(A) ≤ 1</b>.' },
           { n: '2. Dua koin', jenis: 'koin2', tanya: 'Lempar dua koin (A = angka, G = gambar). Mana yang lebih mungkin: satu angka satu gambar, atau dua gambar?', kejadian: [{ n: 'satu A satu G', f: v => v[0] !== v[1] }, { n: 'dua gambar', f: v => v[0] === 'G' && v[1] === 'G' }, { n: 'paling sedikit satu A', f: v => v.includes('A') }],
             a: 'n(S) = 4: AA, AG, GA, GG. AG dan GA berbeda, jadi P(satu A satu G) = 2/4 = 1/2, lebih besar dari P(GG) = 1/4.' },
           { n: '3. Dua dadu', jenis: 'dadu2', tanya: 'Lempar dua dadu. Jumlah mata dadu berapa yang paling mungkin?', kejadian: [{ n: 'jumlah 7', f: v => v[0] + v[1] === 7 }, { n: 'jumlah 2', f: v => v[0] + v[1] === 2 }, { n: 'mata kembar', f: v => v[0] === v[1] }, { n: 'jumlah lebih dari 9', f: v => v[0] + v[1] > 9 }],
             a: 'n(S) = 36. Jumlah 7 punya titik sampel terbanyak (6): P = 6/36 = 1/6. Jumlah 2 hanya (1, 1): P = 1/36.' }],
    catatan: 'Minta murid menulis ruang sampel di buku sebelum mengetuk. Untuk dua dadu, tekankan bahwa (2, 5) dan (5, 2) adalah dua titik sampel berbeda.' },

  { tipe: 'konsep', id: 'konsep1', waktu: 8, n: 'Niteni', p: 1, label: 'Konsep', judul: 'Ruang sampel dan peluang teoretis',
    tab: [{ n: 'Istilah', h: '<p><b>Percobaan</b>: kegiatan yang menghasilkan satu atau lebih hasil. <b>Ruang sampel (S)</b>: himpunan semua hasil yang mungkin; anggotanya <b>titik sampel</b>. <b>Kejadian</b>: himpunan hasil dengan kriteria tertentu.</p>' },
          { n: 'Peluang', h: '<p class="formula">P(A) = n(A) : n(S)</p><p>Berlaku bila setiap titik sampel sama mungkin terjadi.</p>' },
          { n: 'Rentang', h: '<p class="formula">0 ≤ P(A) ≤ 1</p><p>P = 0: mustahil (mata dadu 7). P = 1: pasti (mata dadu kurang dari 7).</p>' },
          { n: 'Komplemen', h: '<p class="formula">P(bukan A) = 1 − P(A)</p><p>Contoh: P(bukan mata 6) = 1 − 1/6 = 5/6.</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Hanya menghitung cara menang.</b> Bandingkan dengan seluruh kemungkinan.</li><li><b>AG dan GA dianggap sama.</b> Pada dua koin keduanya berbeda.</li><li><b>Peluang lebih dari 1.</b> Peluang selalu dari 0 sampai 1.</li></ul>' }],
    catatan: 'Kembali ke alasan Sondang: P(mata 1 atau 5) = 2/6 = 1/3, sedangkan P(gambar pada satu koin) = 1/2. Gim kedua lebih menguntungkan walaupun cara menangnya hanya satu.' },

  { tipe: 'langkah', id: 'contoh1', waktu: 8, n: 'Nirokke', p: 1, label: 'Contoh', judul: 'Dua koin dilempar bersamaan',
    soal: 'Dua koin dilempar bersamaan. Tentukan ruang sampelnya dan peluang muncul paling sedikit satu angka.',
    langkah: [['Ruang sampel', baris('S = {AA, AG, GA, GG} | n(S) = 4')], ['Kejadian', baris('A = paling sedikit satu angka | A = {AA, AG, GA}, n(A) = 3')], ['Peluang', baris('P(A) = n(A) : n(S) | = 3/4')]],
    gambar: k => titikSVG('koin2', k >= 1 ? (v => v.includes('A')) : null, 'Ruang sampel dua koin'),
    catatan: 'Cara lain dengan komplemen: bukan A = {GG}, jadi P(A) = 1 − 1/4 = 3/4. Tantang: tiga koin, P(paling sedikit satu angka) = 7/8.' },

  { tipe: 'benar-salah', id: 'bs1', waktu: 4, n: 'Nirokke', p: 1, label: 'Kuis cepat', judul: 'Benar atau salah?',
    pernyataan: [{ t: 'Ruang sampel pelemparan satu dadu mempunyai 6 titik sampel.', j: true, a: 'S = {1, 2, 3, 4, 5, 6}.' }, { t: 'Peluang suatu kejadian bisa bernilai 1,5.', j: false, a: 'Peluang selalu dari 0 sampai 1.' }, { t: 'Pada dua koin, peluang dua angka sama dengan peluang satu angka satu gambar.', j: false, a: 'P(AA) = 1/4, P(satu A satu G) = 2/4.' }, { t: 'Peluang muncul mata dadu bilangan prima adalah 1/2.', j: true, a: 'Mata prima: 2, 3, 5. P = 3/6 = 1/2.' }],
    catatan: 'Murid menjawab dulu di buku, baru ketuk jawaban.' },

  { tipe: 'penentu', id: 'penentu1', waktu: 5, n: 'Nirokke', p: 1, label: 'Penentu', judul: 'Peluang teoretis', tp: ['TP1'], ulang: 'eks1',
    soal: [{ id: 'P-01', tp: 'TP1', soal: 'Dua koin dilempar bersamaan. Peluang muncul satu angka dan satu gambar adalah …', kunci: 0, alasan: 'S = {AA, AG, GA, GG}; kejadiannya AG dan GA: 2/4 = 1/2.',
             opsi: [{ t: '1/2' }, { t: '1/3', s: 'n(S) = 4, bukan 3; AG dan GA berbeda.' }, { t: '1/4', s: 'Ada dua titik sampel: AG dan GA.' }, { t: '2/3', s: 'Ruang sampelnya 4 titik.' }] },
           { id: 'P-02', tp: 'TP1', soal: 'Peluang muncul mata dadu 7 pada pelemparan satu dadu adalah …', kunci: 0, alasan: 'Tidak ada mata 7, jadi n(A) = 0 dan P = 0 (mustahil).',
             opsi: [{ t: '0' }, { t: '1/7', s: 'Mata 7 tidak ada pada dadu, jadi n(A) = 0.' }, { t: '1/6', s: 'Tidak ada sisi bermata 7.' }, { t: '7/6', s: 'Peluang tidak pernah lebih dari 1.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur1', waktu: 10, n: 'Nirokke', p: 1, label: 'Latihan bertingkat', judul: 'Isi gelasmu dari tempatmu sekarang', durasi: 480, banyak: [2, 2, 1], tag: 'teoretis', soal: 'Kerjakan soal di tingkatmu. <b>Tulis ruang sampelnya dulu.</b>', tugas: JALUR_TUGAS, catatan: '8 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket1', waktu: 5, n: 'Tiket', p: 1, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP1', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'Peluang muncul mata dadu prima?', j: '3/6 = 1/2' }, { t: 'Banyak titik sampel pelemparan tiga koin?', j: '8' }, { t: 'Peluang jumlah mata dua dadu sama dengan 7?', j: '6/36 = 1/6' }], catatan: TIKET_CAT },

  /* ===== PERTEMUAN 2: PELUANG EMPIRIS ===== */
  { tipe: 'ingat', id: 'ingat2', waktu: 5, n: 'Ingat', p: 2, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP1'],
    soal: [{ t: 'Peluang mata dadu genap?', j: '1/2' }, { t: 'Banyak titik sampel dua koin?', j: '4' }, { t: 'Tulis 28/40 sebagai desimal.', j: '0,7' }, { t: 'Soal lama: keliling lingkaran berjari-jari 7 cm?', j: '44 cm' }],
    catatan: 'Nomor 3 dipakai untuk frekuensi relatif hari ini.' },

  { tipe: 'cerita', id: 'cerita2', waktu: 6, n: 'Niteni', p: 2, label: 'Dunia nyata', judul: 'Kantong kelereng rahasia', adegan: adeganKantong, detik: 60,
    kisah: ['Pak Hazz membawa kantong kain berisi kelereng. Banyak dan warnanya dirahasiakan.', 'Seorang santri mengambil satu kelereng tanpa melihat, mencatat warnanya, lalu mengembalikannya.', 'Setelah 10 kali, catatannya: biru 6, merah 3, kuning 1.'],
    tanya: '<b>Warna apa yang paling banyak di dalam kantong?</b> Apa yang harus dilakukan agar dugaanmu makin tepat?',
    catatan: 'Seperti Eksplorasi 4.7 buku. Ruang sampelnya tidak diketahui, jadi peluang teoretis tidak bisa dihitung. Arahkan jawaban: ulangi pengambilan lebih banyak kali.' },

  { tipe: 'percobaan', id: 'eks2', waktu: 13, n: 'Niteni', p: 2, label: 'Eksplorasi', judul: 'Makin banyak percobaan, makin dekat',
    soal: [{ n: '1. Koin', sisi: ['A', 'G'], bobot: [1, 1], target: 'A', namaTarget: 'angka', tanya: 'Lempar 10 kali dulu, lalu sampai ratusan kali. Amati grafiknya.', a: 'Mula-mula naik turun, lalu makin dekat ke 0,5. <b>Makin banyak percobaan, frekuensi relatif makin dekat ke peluang teoretis.</b>' },
           { n: '2. Dadu', sisi: ['1', '2', '3', '4', '5', '6'], bobot: [1, 1, 1, 1, 1, 1], target: h => h === '6', namaTarget: 'mata 6', tanya: 'Lempar ratusan kali. Ke berapa frekuensi relatif mata 6 mendekat?', a: 'Frekuensi relatif mata 6 mendekati 1/6 ≈ 0,167.' },
           { n: '3. Roda rahasia', sisi: ['H', 'J'], bobot: [2, 3], target: 'H', namaTarget: 'hijau', rahasia: true, tebak: ['1', '2', '3', '4'], kunci: 1, tanya: 'Roda 5 juring hijau (H) atau jingga (J) tersembunyi. Berapa juring yang hijau?', a: 'Frekuensi relatif hijau mendekati 0,4 = 2/5, jadi 2 juring hijau.' }],
    catatan: 'Bila ada koin, minta setiap meja melempar 20 kali dan menjumlahkan hasil seluruh kelas di papan. Bandingkan dengan simulasi.' },

  { tipe: 'konsep', id: 'konsep2', waktu: 8, n: 'Niteni', p: 2, label: 'Konsep', judul: 'Frekuensi relatif (peluang empiris)',
    tab: [{ n: 'Arti', h: '<p class="formula">frekuensi relatif = banyak kejadian muncul : banyak percobaan</p><p>Disebut juga peluang empiris karena diperoleh dari percobaan.</p>' },
          { n: 'Hubungan', h: '<p>Bila percobaan acak dilakukan makin banyak, frekuensi relatif suatu kejadian mendekati peluang teoretisnya.</p>' },
          { n: 'Kapan dipakai', h: '<p>Saat ruang sampel tidak diketahui atau hasilnya tidak sama mungkin: paku payung, tembakan bola basket, roda rahasia, kantong tertutup.</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Sepuluh percobaan sudah pasti.</b> Percobaan sedikit hasilnya masih naik turun.</li><li><b>Hasil berikutnya "harus" menyeimbangkan.</b> Setiap lemparan tidak dipengaruhi lemparan sebelumnya.</li><li><b>Frekuensi tertukar dengan frekuensi relatif.</b> Frekuensi relatif dibagi banyak percobaan.</li></ul>' }],
    catatan: 'Tanyakan: setelah 5 gambar berturut-turut, apakah lemparan berikutnya lebih mungkin angka? (Tidak, tetap 1/2.)' },

  { tipe: 'langkah', id: 'contoh2', waktu: 8, n: 'Nirokke', p: 2, label: 'Contoh', judul: 'Latihan tembakan bola basket',
    soal: 'Seorang santri berlatih menembak bola basket 40 kali dan masuk 28 kali. Tentukan frekuensi relatif bola masuk dan tidak masuk.',
    langkah: [['Masuk', baris('28 : 40 | = 0,7')], ['Tidak masuk', baris('40 − 28 = 12 | 12 : 40 = 0,3')], ['Periksa', baris('0,7 + 0,3 = 1 | Bila latihannya diperbanyak, nilai ini makin dapat dipercaya.')]],
    gambar: () => batangSVG([['masuk', 28], ['tidak masuk', 12]], '40 tembakan'),
    catatan: 'Peluang teoretis tembakan masuk tidak bisa dihitung dengan n(A) : n(S), karena masuk dan tidak masuk tidak sama mungkin. Di sini frekuensi relatif adalah satu-satunya pegangan.' },

  { tipe: 'pasangkan', id: 'pasang2', waktu: 4, n: 'Nirokke', p: 2, label: 'Aktivitas', judul: 'Pasangkan hasil percobaan dengan frekuensi relatifnya', instruksi: 'Ketuk satu percobaan di kiri, lalu frekuensi relatifnya di kanan.',
    pasangan: [{ k: 'Koin 20 kali, angka 9 kali', r: '0,45' }, { k: 'Dadu 30 kali, mata 6 muncul 6 kali', r: '0,2' }, { k: 'Paku payung 50 kali, terlentang 30 kali', r: '0,6' }, { k: 'Bola basket 40 tembakan, masuk 25', r: '0,625' }],
    catatan: 'Minta murid menuliskan pecahannya dulu, lalu mengubah ke desimal.' },

  { tipe: 'benar-salah', id: 'bs2', waktu: 4, n: 'Nirokke', p: 2, label: 'Kuis cepat', judul: 'Benar atau salah?',
    pernyataan: [{ t: 'Bila koin dilempar 10 kali, angka pasti muncul 5 kali.', j: false, a: 'Hasilnya bisa 3, 6, atau lainnya. 5 hanya perkiraan.' }, { t: 'Makin banyak percobaan, frekuensi relatif makin dekat ke peluang teoretis.', j: true, a: 'Itu Sifat 4.2 di buku.' }, { t: 'Setelah 4 kali gambar berturut-turut, lemparan berikutnya lebih mungkin angka.', j: false, a: 'Koin tidak "ingat". Peluangnya tetap 1/2.' }, { t: 'Frekuensi relatif angka 12 kali dari 30 lemparan adalah 0,4.', j: true, a: '12 : 30 = 0,4.' }],
    catatan: 'Murid menjawab dulu di buku, baru ketuk jawaban.' },

  { tipe: 'penentu', id: 'penentu2', waktu: 5, n: 'Nirokke', p: 2, label: 'Penentu', judul: 'Frekuensi relatif', tp: ['TP2'], ulang: 'eks2',
    soal: [{ id: 'P-03', tp: 'TP2', soal: 'Paku payung dilempar 50 kali dan mendarat terlentang 32 kali. Frekuensi relatif terlentang adalah …', kunci: 0, alasan: '32 : 50 = 0,64.',
             opsi: [{ t: '0,64' }, { t: '0,32', s: 'Itu 32 : 100; percobaannya 50 kali.' }, { t: '0,5', s: 'Paku payung tidak simetris; jangan memakai peluang ½.' }, { t: '0,36', s: 'Itu frekuensi relatif telungkup: 18 : 50.' }] },
           { id: 'P-04', tp: 'TP2', soal: 'Koin dilempar 10 kali dan angka muncul 7 kali. Pernyataan yang benar adalah …', kunci: 0, alasan: 'Frekuensi relatif dari 10 lemparan masih naik turun; makin banyak lemparan, makin dekat ke 0,5.',
             opsi: [{ t: 'Bila lemparannya diperbanyak, frekuensi relatif angka makin dekat ke 0,5' }, { t: 'Peluang teoretis angka adalah 0,7', s: '0,7 adalah frekuensi relatif dari 10 lemparan saja.' }, { t: 'Koin itu pasti tidak seimbang', s: 'Hasil 7 dari 10 masih wajar pada koin seimbang.' }, { t: 'Lemparan ke-11 pasti menghasilkan gambar', s: 'Setiap lemparan tidak dipengaruhi lemparan sebelumnya.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur2', waktu: 12, n: 'Nirokke', p: 2, label: 'Latihan bertingkat', judul: 'Lanjutkan isi gelasmu', durasi: 600, banyak: [2, 2, 1], tag: 'empiris', soal: 'Kerjakan soal di tingkatmu. <b>Frekuensi relatif = banyak muncul : banyak percobaan.</b>', tugas: JALUR_TUGAS, catatan: '10 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket2', waktu: 5, n: 'Tiket', p: 2, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP2', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'Koin dilempar 40 kali, angka 26 kali. Frekuensi relatif angka?', j: '0,65' }, { t: 'Apa yang terjadi pada frekuensi relatif bila percobaan diperbanyak?', j: 'Makin dekat ke peluang teoretis' }, { t: 'Roda 4 juring sama besar diputar 400 kali, merah 98 kali. Dugaan banyak juring merah?', j: '1 juring (98/400 ≈ 1/4)' }], catatan: TIKET_CAT },

  /* ===== PERTEMUAN 3: FREKUENSI HARAPAN ===== */
  { tipe: 'ingat', id: 'ingat3', waktu: 5, n: 'Ingat', p: 3, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP2'],
    soal: [{ t: 'Frekuensi relatif 12 kali dari 50 percobaan?', j: '0,24' }, { t: 'Peluang mata dadu 3?', j: '1/6' }, { t: 'Hitung 1/4 × 120.', j: '30' }, { t: 'Soal lama: luas lingkaran berjari-jari 14 cm?', j: '616 cm²' }],
    catatan: 'Nomor 3 adalah bentuk hitungan frekuensi harapan hari ini.' },

  { tipe: 'cerita', id: 'cerita3', waktu: 6, n: 'Niteni', p: 3, label: 'Dunia nyata', judul: 'Roda kuis koperasi santri', adegan: adeganRoda, detik: 60,
    kisah: ['Koperasi santri mengadakan kuis gratis. Santri yang menjawab benar boleh memutar roda sekali.', 'Roda dibagi 8 juring sama besar; 2 juring bertuliskan HADIAH.', 'Diperkirakan 120 santri akan memutar roda.'],
    tanya: '<b>Berapa hadiah yang sebaiknya disiapkan koperasi?</b>',
    catatan: 'Tekankan: kuis ini tanpa taruhan dan tanpa membayar, jadi bukan judi. Jawaban di slide Contoh: sekitar 30 hadiah.' },

  { tipe: 'harapan', id: 'eks3', waktu: 13, n: 'Niteni', p: 3, label: 'Eksplorasi', judul: 'Berapa kali kira-kira terjadi?',
    soal: [{ n: '1. Koin 10 kali', sisi: ['A', 'G'], bobot: [1, 1], target: 'A', namaTarget: 'angka', lempar: 10, ulang: 20, tanya: 'Koin dilempar 10 kali. Berapa kali angka muncul? Ulangi 20 eksperimen.', a: 'Hasil terbanyak di sekitar 5: frekuensi harapan = ½ × 10 = 5.' },
           { n: '2. Roda 8 putaran', sisi: ['hadiah', 'coba lagi'], bobot: [2, 6], target: 'hadiah', namaTarget: 'hadiah', lempar: 8, ulang: 20, tanya: 'Roda 8 juring (2 juring hadiah) diputar 8 kali. Berapa kali hadiah keluar?', a: 'P(hadiah) = 2/8 = 1/4, jadi frekuensi harapan = ¼ × 8 = 2.' },
           { n: '3. Dadu 12 kali', sisi: ['1', '2', '3', '4', '5', '6'], bobot: [1, 1, 1, 1, 1, 1], target: h => h === '6', namaTarget: 'mata 6', lempar: 12, ulang: 20, tanya: 'Dadu dilempar 12 kali. Berapa kali mata 6 muncul?', a: 'Frekuensi harapan = 1/6 × 12 = 2.' }],
    catatan: 'Bila ada koin, setiap pasangan melakukan satu eksperimen 10 lemparan dan melaporkan hasilnya; kumpulkan 20 hasil di papan seperti Tabel 4.7 buku.' },

  { tipe: 'konsep', id: 'konsep3', waktu: 8, n: 'Niteni', p: 3, label: 'Konsep', judul: 'Frekuensi harapan',
    tab: [{ n: 'Arti', h: '<p>Frekuensi harapan adalah perkiraan berapa kali suatu kejadian terjadi dalam beberapa kali percobaan.</p>' },
          { n: 'Rumus', h: '<p class="formula">Fh(A) = P(A) × n</p><p>n adalah banyak percobaan.</p>' },
          { n: 'Dari data', h: '<p>Bila peluang teoretis tidak diketahui, pakai frekuensi relatif sebagai P(A). Contoh: tembakan masuk 0,7, maka dari 50 tembakan diharapkan 35 masuk.</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Frekuensi harapan pasti terjadi.</b> Itu perkiraan; hasil nyata bisa berbeda sedikit.</li><li><b>Frekuensi harapan lebih dari n.</b> Karena P ≤ 1, Fh ≤ n.</li><li><b>Fh tertukar dengan peluang.</b> Peluang 0 sampai 1, Fh berupa banyak kali.</li></ul>' }],
    catatan: 'Hubungkan dengan eksperimen: rata-rata hasil 20 eksperimen dekat dengan P × n.' },

  { tipe: 'langkah', id: 'contoh3', waktu: 10, n: 'Nirokke', p: 3, label: 'Contoh', judul: 'Hadiah untuk roda kuis',
    soal: 'Roda kuis dibagi 8 juring sama besar; 2 juring bertuliskan HADIAH. Diperkirakan 120 santri memutar roda masing-masing sekali. Berapa hadiah yang perlu disiapkan?',
    langkah: [['Peluang', baris('P(hadiah) = 2/8 | = 1/4')], ['Frekuensi harapan', baris('Fh = P × n | = 1/4 × 120 | = 30')], ['Keputusan', baris('Siapkan sekitar 30 hadiah. | Tambahkan beberapa cadangan, karena hasil nyata bisa sedikit lebih banyak.')]],
    gambar: () => rodaSVG([['HADIAH', '#e07b39'], ['coba', '#3c8dbc'], ['coba', '#4c9a2a'], ['coba', '#3c8dbc'], ['HADIAH', '#e07b39'], ['coba', '#3c8dbc'], ['coba', '#4c9a2a'], ['coba', '#3c8dbc']], 'Roda kuis 8 juring'),
    catatan: 'Tantang: bila hanya ada 20 hadiah, berapa juring hadiah yang sebaiknya dipakai? (20 : 120 = 1/6; dengan 8 juring tidak pas, jadi pilih 1 juring: Fh = 15.)' },

  { tipe: 'benar-salah', id: 'bs3', waktu: 4, n: 'Nirokke', p: 3, label: 'Kuis cepat', judul: 'Benar atau salah?',
    pernyataan: [{ t: 'Frekuensi harapan muncul angka pada 60 lemparan koin adalah 30.', j: true, a: '½ × 60 = 30.' }, { t: 'Frekuensi harapan menjamin kejadian terjadi tepat sebanyak itu.', j: false, a: 'Frekuensi harapan hanya perkiraan.' }, { t: 'Frekuensi harapan mata dadu 5 pada 30 lemparan adalah 6.', j: false, a: '1/6 × 30 = 5.' }, { t: 'Bila P(A) = 0, frekuensi harapan A berapa pun banyak percobaannya adalah 0.', j: true, a: '0 × n = 0.' }],
    catatan: 'Murid menjawab dulu di buku, baru ketuk jawaban.' },

  { tipe: 'penentu', id: 'penentu3', waktu: 5, n: 'Nirokke', p: 3, label: 'Penentu', judul: 'Frekuensi harapan', tp: ['TP3'], ulang: 'eks3',
    soal: [{ id: 'P-05', tp: 'TP3', soal: 'Dadu dilempar 120 kali. Frekuensi harapan muncul mata dadu kelipatan 3 adalah …', kunci: 0, alasan: 'Mata kelipatan 3: 3 dan 6, P = 2/6 = 1/3. Fh = 1/3 × 120 = 40.',
             opsi: [{ t: '40' }, { t: '20', s: 'Mata kelipatan 3 ada dua: 3 dan 6.' }, { t: '60', s: 'P = 2/6 = 1/3, bukan 1/2.' }, { t: '360', s: 'Banyak percobaan dikali peluang, bukan dikali 3.' }] },
           { id: 'P-06', tp: 'TP3', soal: 'Frekuensi harapan muncul angka pada 50 lemparan koin adalah 25. Artinya …', kunci: 0, alasan: 'Frekuensi harapan adalah perkiraan banyak kali kejadian terjadi.',
             opsi: [{ t: 'angka diperkirakan muncul sekitar 25 kali' }, { t: 'angka pasti muncul tepat 25 kali', s: 'Frekuensi harapan bukan kepastian.' }, { t: 'peluang muncul angka adalah 25', s: 'Peluang bernilai 0 sampai 1; 25 adalah banyak kali.' }, { t: 'gambar tidak mungkin muncul lebih dari 25 kali', s: 'Gambar bisa saja muncul lebih dari 25 kali.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur3', waktu: 14, n: 'Nirokke', p: 3, label: 'Latihan bertingkat', judul: 'Lanjutkan isi gelasmu', durasi: 720, banyak: [2, 2, 1], tag: 'harapan', soal: 'Kerjakan soal di tingkatmu. <b>Cari peluangnya dulu, lalu kalikan dengan banyak percobaan.</b>', tugas: JALUR_TUGAS, catatan: '12 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket3', waktu: 5, n: 'Tiket', p: 3, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP3', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'Frekuensi harapan mata dadu 4 pada 90 lemparan?', j: '15' }, { t: 'Dua koin dilempar 80 kali. Frekuensi harapan dua gambar?', j: '1/4 × 80 = 20' }, { t: 'Roda 4 juring diputar 100 kali; frekuensi harapan juring merah 25. Banyak juring merah?', j: '1 juring' }], catatan: TIKET_CAT },

  /* ===== PERTEMUAN 4: PEMILIHAN SAMPEL ===== */
  { tipe: 'ingat', id: 'ingat4', waktu: 5, n: 'Ingat', p: 4, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP3'],
    soal: [{ t: 'Frekuensi harapan mata 6 pada 60 lemparan dadu?', j: '10' }, { t: 'Peluang paling sedikit satu angka pada dua koin?', j: '3/4' }, { t: 'Rata-rata 4, 6, dan 8?', j: '6' }, { t: 'Soal lama: volume balok 2 × 3 × 4?', j: '24' }],
    catatan: 'Nomor 3 dipakai untuk membandingkan rata-rata sampel dengan rata-rata populasi.' },

  { tipe: 'cerita', id: 'cerita4', waktu: 5, n: 'Niteni', p: 4, label: 'Dunia nyata', judul: 'Survei 600 santri', adegan: adeganSurvei, detik: 60,
    kisah: ['Pengurus OSIM ingin tahu jarak rumah 600 santri ke pondok.', 'Menanyai semua santri terlalu lama, jadi mereka hanya menanyai sebagian.', 'Agar cepat, mereka hanya bertanya kepada santri di kamar A, yang semuanya dari desa sekitar pondok.'],
    tanya: '<b>Apakah jawaban kamar A mewakili seluruh santri?</b> Bagaimana cara memilih yang lebih baik?',
    catatan: 'Seperti Eksplorasi 4.13 buku. Kenalkan istilah populasi (600 santri) dan sampel (santri kamar A).' },

  { tipe: 'sampel', id: 'eks4', waktu: 13, n: 'Niteni', p: 4, label: 'Eksplorasi', judul: 'Cara memilih sampel menentukan hasilnya',
    soal: [{ n: '1. Tinggi badan', pop: TINGGI, namaNilai: 'tinggi', k: 5, cara: CARA, tanya: '40 santri berbaris dari yang terpendek. Ambil 5 santri dengan tiap cara. Cara mana yang rata-ratanya dekat dengan populasi?', a: 'Terdepan terlalu pendek, terbelakang terlalu tinggi. Sampel acak berkisar di sekitar rata-rata populasi: <b>representatif</b>.' },
           { n: '2. Jarak rumah (km)', pop: JARAK, namaNilai: 'jarak', k: 5, cara: CARA, tanya: 'Berbaris dari rumah terdekat. Mengapa bertanya hanya kepada yang rumahnya dekat menyesatkan?', a: 'Sampel dari yang rumahnya dekat selalu terlalu kecil. Sampel acak memberi setiap santri peluang terpilih yang sama.' }],
    catatan: 'Tekan "Acak" beberapa kali: rata-ratanya berbeda setiap kali, tetapi tidak berat sebelah. Diskusikan cara "tiap nomor ke-8": mulainya diundi, jadi setiap santri tetap punya peluang terpilih.' },

  { tipe: 'konsep', id: 'konsep4', waktu: 7, n: 'Niteni', p: 4, label: 'Konsep', judul: 'Populasi, sampel, dan cara memilihnya',
    tab: [{ n: 'Istilah', h: '<p><b>Populasi</b>: semua orang atau objek yang diteliti. <b>Sampel</b>: bagian dari populasi yang diambil datanya. <b>Ukuran</b>: banyak anggotanya.</p>' },
          { n: 'Representatif', h: '<p>Sampel representatif bila sebarannya mirip populasi dalam bentuk, pusat, dan sebarannya.</p>' },
          { n: 'Acak', h: '<p>Sampel acak: setiap kemungkinan sampel berukuran sama mempunyai peluang terpilih yang sama. Contoh: mengundi nomor induk santri.</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Sampel besar pasti baik.</b> 300 santri dari satu kelompok tetap berat sebelah.</li><li><b>Memilih yang mudah ditemui.</b> Teman dekat atau satu kamar bukan sampel acak.</li><li><b>Sampel tertukar dengan populasi.</b></li></ul>' }],
    catatan: 'Tanyakan: bila ingin tahu menu favorit santri putra dan putri, apa yang harus diperhatikan saat mengundi? (Kedua kelompok ikut terwakili.)' },

  { tipe: 'langkah', id: 'contoh4', waktu: 7, n: 'Nirokke', p: 4, label: 'Contoh', judul: 'Membaca berita survei dengan kritis',
    soal: 'Buletin pondok menulis: "90% santri ingin jam olahraga ditambah." Ternyata yang ditanya adalah 20 anggota klub sepak bola, dan 18 menjawab ya. Apakah kesimpulan itu dapat dipercaya?',
    langkah: [['Populasi dan sampel', baris('Populasi: seluruh santri | Sampel: 20 anggota klub sepak bola')], ['Cara memilih', baris('Sampel tidak acak, hanya satu kelompok yang suka olahraga. | Sampelnya tidak representatif.')], ['Kesimpulan', baris('90% hanya berlaku untuk klub sepak bola. | Untuk seluruh santri, undi nomor santri dari semua kamar.')]],
    gambar: () => batangSVG([['ya', 18], ['tidak', 2]], '20 anggota klub sepak bola'),
    catatan: 'Mirip Contoh 4.10 buku (membaca kritis). Kaitkan dengan KBC: jujur saat menyampaikan hasil survei.' },

  { tipe: 'penentu', id: 'penentu4', waktu: 5, n: 'Nirokke', p: 4, label: 'Penentu', judul: 'Memilih sampel', tp: ['TP4'], ulang: 'eks4',
    soal: [{ id: 'P-07', tp: 'TP4', soal: 'Pengurus ingin tahu menu sarapan favorit 600 santri. Cara memilih sampel yang paling baik adalah …', kunci: 0, alasan: 'Undian dari seluruh asrama memberi setiap santri peluang terpilih yang sama, dan 60 santri cukup banyak.',
             opsi: [{ t: 'mengundi 60 nomor induk dari seluruh asrama' }, { t: 'bertanya kepada 60 santri dari satu kamar', s: 'Satu kamar belum tentu mewakili seluruh asrama.' }, { t: 'bertanya kepada 60 santri yang antre paling depan', s: 'Yang paling cepat antre mungkin punya kebiasaan tertentu.' }, { t: 'mengundi 5 nomor induk dari seluruh asrama', s: 'Acak sudah baik, tetapi 5 dari 600 terlalu sedikit.' }] },
           { id: 'P-08', tp: 'TP4', soal: 'Dari 600 santri, 60 santri dipilih secara acak untuk ditanya jam tidurnya. Sampelnya adalah …', kunci: 0, alasan: 'Sampel adalah bagian populasi yang diambil datanya.',
             opsi: [{ t: '60 santri yang ditanya' }, { t: '600 santri', s: 'Itu populasinya.' }, { t: 'jam tidur santri', s: 'Itu data yang diteliti.' }, { t: '540 santri yang tidak ditanya', s: 'Sampel adalah yang diambil datanya.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur4', waktu: 8, n: 'Nirokke', p: 4, label: 'Latihan bertingkat', judul: 'Lanjutkan isi gelasmu', durasi: 360, banyak: [2, 2, 1], tag: 'sampel', soal: 'Kerjakan soal di tingkatmu. <b>Sebutkan dulu populasi dan sampelnya.</b>', tugas: JALUR_TUGAS, catatan: '6 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'juara', id: 'juara', waktu: 6, n: 'Nambahi', p: 4, label: 'Soal juara', judul: 'Pilih satu soal, pikirkan sampai tuntas', durasi: 300,
    aturan: 'Lima menit. Tiga menit pertama tanpa petunjuk. Tulis yang sudah dicoba, termasuk yang gagal.',
    soal: [{ id: 'J-01', tp: 'TP1', judul: 'Aturan dua dadu', t: 'Dalam lomba asrama, dua dadu dilempar bersamaan.<br><br><b>a.</b> Berapa banyak titik sampelnya?<br><b>b.</b> Jumlah mata dadu berapa yang paling mungkin muncul? Berapa peluangnya?<br><b>c.</b> Ali memilih aturan "jumlah 2 atau 12", Budi memilih "jumlah 7". Siapa yang lebih untung?', petunjuk: ['Buat tabel 6 × 6.', 'Hitung titik sampel pada setiap diagonal jumlah.'],
             jawab: '<b>a.</b> 36. <b>b.</b> Jumlah 7: 6 titik, P = 6/36 = 1/6. <b>c.</b> Budi: P(jumlah 7) = 6/36, sedangkan P(jumlah 2 atau 12) = 2/36.' },
           { id: 'J-02', tp: 'TP3', judul: 'Hadiah kuis koperasi', t: 'Roda kuis dibagi 8 juring sama besar: 1 juring KITAB, 2 juring PULPEN, sisanya COBA LAGI. Roda diputar 160 kali.<br><br><b>a.</b> Berapa frekuensi harapan KITAB?<br><b>b.</b> Berapa frekuensi harapan PULPEN?<br><b>c.</b> Koperasi hanya punya 30 pulpen. Cukupkah? Jelaskan.', petunjuk: ['P(KITAB) = 1/8, P(PULPEN) = 2/8.', 'Bandingkan frekuensi harapan dengan persediaan.'],
             jawab: '<b>a.</b> 1/8 × 160 = 20. <b>b.</b> 2/8 × 160 = 40. <b>c.</b> Tidak cukup; pulpen diperkirakan keluar sekitar 40 kali, jadi perlu sekitar 10 lagi atau juring pulpen dikurangi.' },
           { id: 'J-03', tp: 'TP4', judul: 'Survei olahraga sore', t: 'OSIM bertanya kepada 40 anggota klub sepak bola, 38 menjawab suka olahraga sore. Lalu OSIM menulis "95% santri suka olahraga sore."<br><br><b>a.</b> Apa populasi dan sampelnya?<br><b>b.</b> Apakah kesimpulan itu dapat dipercaya? Jelaskan.<br><b>c.</b> Usulkan cara memilih sampel yang lebih baik.', petunjuk: ['Siapa yang ingin diketahui pendapatnya, dan siapa yang benar-benar ditanya?', 'Apakah setiap santri punya peluang yang sama untuk ditanya?'],
             jawab: '<b>a.</b> Populasi: seluruh santri. Sampel: 40 anggota klub sepak bola. <b>b.</b> Tidak; sampelnya tidak acak dan hanya dari kelompok yang suka olahraga. <b>c.</b> Misalnya mengundi 40 nomor induk dari seluruh kamar.' }],
    catatan: 'J-03 mengaitkan dengan KBC: jujur saat menyampaikan hasil survei. Soal yang tidak terpakai menjadi tugas asrama.' },

  { tipe: 'karya', id: 'karya', waktu: 7, n: 'Nambahi', p: 4, label: 'Karya', judul: 'Pilih bentuk karyamu', durasi: 300,
    soal: 'Tunjukkan pemahamanmu dengan cara yang paling kamu sukai. Kelompok 3 atau 4 santri, cukup setengah halaman buku.',
    pilihan: [
      { t: '<b>Diagram pohon</b> atau tabel ruang sampel dua keping uang logam.', c: 'AA, AG, GA, GG: ada 4 hasil. Peluang muncul dua angka adalah ¼.' },
      { t: '<b>Satu soal</b> frekuensi harapan yang jawabannya 20, lengkap dengan kuncinya.', c: 'Dadu dilempar 120 kali. Berapa kali mata 5 diharapkan muncul? Kunci: 1/6 × 120 = 20 kali.' },
      { t: 'Jelaskan <b>mengapa bertanya hanya kepada teman sekamar</b> belum mewakili seluruh santri.', c: 'Kebiasaan teman sekamar sering mirip, dan santri lain tidak terwakili. Pilih acak dari semua kelas dan kamar.' }],
    catatan: 'Nambahi dan diferensiasi produk: kelompok memilih menggambar, menulis, atau berbicara. Kriterianya sama untuk ketiganya: benar, jelas, ada alasan. 5 menit bekerja, 2 menit bertukar karya dengan kelompok sebelah; yang memilih berbicara menyampaikannya saat bertukar. Ketuk Contoh hanya bila kelompok buntu. Karya yang belum selesai diteruskan di asrama.' },

  { tipe: 'refleksi', id: 'refleksi', waktu: 3, n: 'Tutup', p: 4, label: 'Refleksi', judul: 'Sekarang, seberapa penuh gelasmu?',
    tujuan: [{ t: 'Aku bisa menentukan ruang sampel dan peluang teoretis suatu kejadian.', ulang: 'eks1' }, { t: 'Aku bisa menghitung frekuensi relatif dan menjelaskan hubungannya dengan peluang teoretis.', ulang: 'eks2' }, { t: 'Aku bisa menghitung frekuensi harapan.', ulang: 'eks3' }, { t: 'Aku bisa menilai apakah sebuah sampel acak dan representatif.', ulang: 'eks4' }],
    tiket: 'Jelaskan kepada temanmu: <b>mengapa bertanya hanya kepada teman sekamar tidak cukup untuk mengetahui pendapat seluruh santri?</b>',
    contoh: 'Teman sekamar belum tentu mirip dengan santri lain, dan santri lain tidak punya peluang untuk terpilih. Sampelnya tidak acak, jadi tidak representatif.',
    catatan: 'Penilaian diri 1 menit, penjelasan berpasangan 2 menit.' },

  { tipe: 'ingat', id: 'tiket4', waktu: 3, n: 'Tutup', p: 4, label: 'Tiket keluar', judul: 'Tiga soal penutup', hitung: true, tp: 'TP4', durasi: 150, ajakan: 'Kerjakan sendiri di selembar kertas. Hasilnya menentukan bagian yang diulang sebelum materi berikutnya.',
    soal: [{ t: '50 dari 500 santri ditanya. Sebutkan populasi dan sampelnya.', j: 'Populasi 500 santri, sampel 50 santri' }, { t: 'Satu cara memilih 10 santri secara acak dari 40?', j: 'Undian nomor dari kotak yang dikocok' }, { t: 'Mengapa bertanya ke satu kamar saja kurang baik?', j: 'Tidak acak dan belum tentu mewakili semua santri' }],
    catatan: TIKET_CAT },

  { tipe: 'rekap', waktu: 1, n: 'Tutup', p: 4, label: 'Rekap', judul: 'Hasil belajarmu di materi ini', catatan: 'Tutup dengan rekap. Tandai "Materi ini sudah selesai" saat mengakhiri pertemuan.' },

  /* ===== TAMBAHAN ===== */
  { tipe: 'benar-salah', id: 'bs4', waktu: 0, n: 'Tambahan', p: 0, label: 'Kuis cepat', judul: 'Benar atau salah?',
    pernyataan: [{ t: 'Sampel adalah bagian dari populasi.', j: true, a: 'Sampel himpunan bagian dari populasi.' }, { t: 'Bertanya kepada teman sebangku adalah cara memilih sampel acak.', j: false, a: 'Santri lain tidak punya peluang terpilih yang sama.' }, { t: 'Mengundi nomor induk dari kotak yang dikocok menghasilkan sampel acak.', j: true, a: 'Setiap santri punya peluang terpilih yang sama.' }, { t: 'Sampel yang besar pasti representatif.', j: false, a: 'Sampel besar dari satu kelompok tetap berat sebelah.' }],
    catatan: 'Murid menjawab dulu di buku, baru ketuk jawaban.' },

  { tipe: 'kuis', id: 'kuis', waktu: 0, n: 'Tambahan', p: 0, label: 'Kuis', judul: 'Cek pemahamanmu', jumlah: { 1: 2, 2: 2, 3: 1 }, catatan: 'Lima soal acak dari seluruh materi, jadi dipakai sesudah pertemuan 4.' },
  { tipe: 'latihan', id: 'latihan', waktu: 0, n: 'Tambahan', p: 0, label: 'Latihan tambahan', judul: 'Soal selalu baru', levelNama: ['Satu langkah', 'Dua langkah', 'Bernalar'], catatan: 'Soal dibuat acak dengan angka berbeda dari seluruh materi.' }
];

/* BANK SOAL. tag: teoretis, empiris, harapan, sampel. Jawaban berupa bilangan bulat. Bentuk butirnya dijelaskan di plsv/isi.js. */
const beda = (o, ulang) => new Set([o.jawab, ...o.salah.map(s => s[0])]).size === o.salah.length + 1 && o.salah.every(s => Number.isInteger(s[0]) && s[0] > 0) ? o : ulang();
const KEJADIAN_DADU = [{ n: 'bilangan genap', A: [2, 4, 6] }, { n: 'bilangan prima', A: [2, 3, 5] }, { n: 'lebih dari 4', A: [5, 6] }, { n: 'kurang dari 3', A: [1, 2] }, { n: 'faktor dari 6', A: [1, 2, 3, 6] }, { n: 'kelipatan 3', A: [3, 6] }, { n: 'bilangan ganjil', A: [1, 3, 5] }, { n: 'lebih dari 2', A: [3, 4, 5, 6] }, { n: 'faktor dari 4', A: [1, 2, 4] }];
const lainSatuSampaiEmpat = k => [1, 2, 3, 4].filter(x => x !== k);
const BANK = [
  { id: 'L1-G1', tag: 'teoretis', level: 1, tp: 'TP1', kognitif: 'C2', tipe: 'gen', indikator: 'Menentukan banyak titik sampel suatu kejadian', gen() { const e = P(KEJADIAN_DADU), a = e.A.length;
    return beda({ soal: `Pada pelemparan satu dadu, banyak titik sampel kejadian muncul mata dadu ${e.n} adalah …`, jawab: a, label: 'titik sampel', salah: [[6, 'Itu n(S), banyak seluruh titik sampel.'], [a + 1, `Daftar lagi anggotanya: {${e.A.join(', ')}}.`], [a > 1 ? a - 1 : a + 2, `Daftar lagi anggotanya: {${e.A.join(', ')}}.`]], petunjuk: ['Tulis ruang sampelnya: {1, 2, 3, 4, 5, 6}.', `Pilih mata dadu yang ${e.n}.`], langkah: [`A = {${e.A.join(', ')}}`, `n(A) = ${a}`] }, () => this.gen()); } },
  { id: 'L2-G1', tag: 'teoretis', level: 2, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan peluang terambil kelereng dalam persen', gen() { const T = P([20, 25, 50]), m = R(2, T - 4), b = R(1, T - m - 1), k = T - m - b, j = m * 100 / T, lain = m * 100 / (T - m);
    return beda({ soal: `Kantong berisi ${m} kelereng merah, ${b} biru, dan ${k} kuning. Satu kelereng diambil secara acak. Peluang terambil kelereng merah adalah …%.`, jawab: j, label: '%', salah: [[m, 'Itu banyak kelereng merah, bukan peluangnya.'], [Number.isInteger(lain) ? lain : 0, 'Pembaginya seluruh kelereng, bukan kelereng selain merah.'], [100 - j, 'Itu peluang tidak terambil merah.']], petunjuk: [`n(S) = ${m} + ${b} + ${k} = ${T}.`, `P = ${m}/${T}, lalu ubah ke persen.`], langkah: [`P(merah) = ${m}/${T}`, `= ${j}%`] }, () => this.gen()); } },
  { id: 'L3-G1', tag: 'teoretis', level: 3, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan banyak titik sampel jumlah mata dua dadu', gen() { const k = R(2, 12), n = 6 - Math.abs(7 - k);
    return beda({ soal: `Dua dadu dilempar bersamaan. Banyak titik sampel dengan jumlah mata dadu ${k} adalah …`, jawab: n, label: 'titik sampel', salah: [[36, 'Itu n(S).'], [2 * n, 'Setiap pasangan, misalnya (2, 5) dan (5, 2), cukup dihitung satu kali masing-masing.'], [n + 1, 'Daftar semua pasangan dengan tabel 6 × 6.']], petunjuk: ['Buat tabel 6 × 6.', `Cari pasangan (a, b) dengan a + b = ${k}, a dan b dari 1 sampai 6.`], langkah: [`pasangan dengan jumlah ${k}: ${Array.from({ length: 6 }, (_, i) => i + 1).filter(a => k - a >= 1 && k - a <= 6).map(a => `(${a}, ${k - a})`).join(', ')}`, `banyaknya ${n}`] }, () => this.gen()); } },

  { id: 'L1-G2', tag: 'empiris', level: 1, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan frekuensi relatif dalam persen', gen() { const n = P([20, 25, 50]), k = R(2, n - 2), j = k * 100 / n;
    return beda({ soal: `Sebuah koin dilempar ${n} kali dan sisi angka muncul ${k} kali. Frekuensi relatif muncul angka adalah …%.`, jawab: j, label: '%', salah: [[k, 'Itu frekuensinya; bagi dengan banyak percobaan.'], [100 - j, 'Itu frekuensi relatif muncul gambar.'], [50, 'Frekuensi relatif dihitung dari hasil percobaan, bukan dari peluang teoretis.']], petunjuk: ['Frekuensi relatif = banyak muncul : banyak percobaan.', `${k}/${n}, lalu ubah ke persen.`], langkah: [`${k}/${n}`, `= ${j}%`] }, () => this.gen()); } },
  { id: 'L2-G2', tag: 'empiris', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan banyak kejadian dari frekuensi relatif', gen() { const n = P([20, 30, 40, 50, 60, 80, 100, 200]), d = R(1, 9), j = d * n / 10;
    return beda({ soal: `Dalam ${n} kali percobaan, frekuensi relatif suatu kejadian adalah 0,${d}. Kejadian itu muncul … kali.`, jawab: j, label: 'kali', salah: [[n - j, 'Itu banyak kali kejadian itu tidak muncul.'], [d, 'Frekuensi relatif dikali banyak percobaan.'], [d * n, `0,${d} = ${d}/10, jadi hasilnya dibagi 10.`]], petunjuk: ['Banyak muncul = frekuensi relatif × banyak percobaan.', `0,${d} × ${n}.`], langkah: [`0,${d} × ${n}`, `= ${j} kali`] }, () => this.gen()); } },
  { id: 'L3-G2', tag: 'empiris', level: 3, tp: 'TP2', kognitif: 'C4', tipe: 'gen', indikator: 'Menduga isi roda putar dari hasil percobaan', gen() { const h = R(1, 4), n = P([100, 200, 500]), f = Math.round(n * h / 5) + R(-n / 50, n / 50), fr = Math.round(f / n * 100) / 100;
    return beda({ soal: `Roda putar dibagi 5 juring sama besar, masing-masing hijau atau jingga. Roda diputar ${n} kali dan jarum menunjuk hijau ${f} kali. Dugaan banyak juring hijau adalah …`, jawab: h, label: 'juring', salah: lainSatuSampaiEmpat(h).map(x => [x, `Frekuensi relatif hijau ${f}/${n} ≈ ${String(fr).replace('.', ',')}; kalikan dengan 5 juring.`]), petunjuk: ['Hitung frekuensi relatif hijau.', 'Frekuensi relatif ≈ banyak juring hijau : 5.'], langkah: [`${f}/${n} ≈ ${String(fr).replace('.', ',')}`, `${String(fr).replace('.', ',')} × 5 ≈ ${h} juring`] }, () => this.gen()); } },

  { id: 'L1-G3', tag: 'harapan', level: 1, tp: 'TP3', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan frekuensi harapan satu mata dadu', gen() { const n = 6 * R(5, 40), m = R(1, 6);
    return beda({ soal: `Sebuah dadu dilempar ${n} kali. Frekuensi harapan muncul mata dadu ${m} adalah …`, jawab: n / 6, label: 'kali', salah: [[n / 2, 'Peluang satu mata dadu 1/6, bukan 1/2.'], [n, 'Itu banyak percobaan; kalikan dengan peluangnya.'], [6, 'Fh = P × n, bukan n(S).']], petunjuk: [`P(mata ${m}) = 1/6.`, `Fh = 1/6 × ${n}.`], langkah: [`Fh = 1/6 × ${n}`, `= ${n / 6}`] }, () => this.gen()); } },
  { id: 'L2-G3', tag: 'harapan', level: 2, tp: 'TP3', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan frekuensi harapan pada dua koin', gen() { const n = 4 * R(5, 50);
    return beda({ soal: `Dua koin dilempar bersamaan sebanyak ${n} kali. Frekuensi harapan muncul dua gambar adalah …`, jawab: n / 4, label: 'kali', salah: [[n / 2, 'Ruang sampel dua koin 4 titik; GG hanya satu: P = 1/4.'], [3 * n / 4, 'Itu frekuensi harapan bukan dua gambar.'], [n, 'Kalikan dengan peluangnya.']], petunjuk: ['S = {AA, AG, GA, GG}.', `P(GG) = 1/4, Fh = 1/4 × ${n}.`], langkah: [`P(GG) = 1/4`, `Fh = 1/4 × ${n} = ${n / 4}`] }, () => this.gen()); } },
  { id: 'L3-G3', tag: 'harapan', level: 3, tp: 'TP3', kognitif: 'C4', tipe: 'gen', indikator: 'Menentukan banyak juring dari frekuensi harapan', gen() { const k = R(1, 3), n = 8 * R(5, 25), F = k * n / 8;
    return beda({ soal: `Roda dibagi 8 juring sama besar dan diputar ${n} kali. Frekuensi harapan jarum menunjuk juring hadiah adalah ${F}. Banyak juring hadiah adalah …`, jawab: k, label: 'juring', salah: lainSatuSampaiEmpat(k).map(x => [x, `P(hadiah) = Fh : n = ${F}/${n}; kalikan dengan 8 juring.`]), petunjuk: ['P(hadiah) = Fh : n.', 'P(hadiah) = banyak juring hadiah : 8.'], langkah: [`P = ${F}/${n} = ${k}/8`, `banyak juring hadiah = ${k}`] }, () => this.gen()); } },

  { id: 'L1-G4', tag: 'sampel', level: 1, tp: 'TP4', kognitif: 'C2', tipe: 'gen', indikator: 'Menentukan ukuran sampel', gen() { const N = R(3, 9) * 100, n = R(2, 12) * 10;
    return beda({ soal: `Untuk mengetahui menu favorit, pengurus bertanya kepada ${n} santri yang dipilih acak dari ${N} santri. Ukuran sampelnya adalah …`, jawab: n, label: 'santri', salah: [[N, 'Itu ukuran populasi.'], [N - n, 'Itu banyak santri yang tidak ditanya.'], [N + n, 'Ukuran sampel adalah banyak anggota sampel saja.']], petunjuk: ['Populasi: semua yang ingin diketahui. Sampel: yang benar-benar ditanya.', 'Ukuran = banyak anggota.'], langkah: [`sampel = santri yang ditanya`, `ukuran sampel = ${n}`] }, () => this.gen()); } },
  { id: 'L2-G4', tag: 'sampel', level: 2, tp: 'TP4', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan rata-rata sampel', gen() { const v = Array.from({ length: 4 }, () => R(30, 90)); let t = R(30, 90); while ((v.reduce((a, b) => a + b, 0) + t) % 5) t++; v.push(t); const S = v.reduce((a, b) => a + b, 0), r = S / 5;
    return beda({ soal: `Lima santri dipilih acak dan ditanya lama belajar malamnya (menit): ${v.join(', ')}. Rata-rata sampel itu adalah … menit.`, jawab: r, label: 'menit', salah: [[S, 'Itu jumlahnya; bagi dengan banyak data.'], [Math.max(...v), 'Itu nilai terbesar.'], [Math.round(S / 4), 'Banyak datanya 5, bukan 4.']], petunjuk: ['Rata-rata = jumlah data : banyak data.', `Jumlahnya ${S}.`], langkah: [`jumlah = ${S}`, `rata-rata = ${S} : 5 = ${r} menit`] }, () => this.gen()); } },
  { id: 'L3-G4', tag: 'sampel', level: 3, tp: 'TP4', kognitif: 'C4', tipe: 'gen', indikator: 'Menduga banyak anggota populasi dari sampel acak', gen() { const n = R(2, 8) * 10, m = R(5, 15), N = n * m, k = R(1, n - 1);
    return beda({ soal: `Dari ${N} santri, ${n} santri dipilih secara acak; ${k} di antaranya suka kegiatan kaligrafi. Dugaan banyak santri di seluruh pondok yang suka kaligrafi adalah …`, jawab: k * m, label: 'santri', salah: [[k, 'Itu banyak dalam sampel; perkirakan untuk seluruh populasi.'], [N - k * m, 'Itu dugaan yang tidak suka.'], [Math.round(N * k / 100), `Bagi dengan ukuran sampel ${n}, bukan 100.`]], petunjuk: [`Bagian yang suka dalam sampel: ${k}/${n}.`, `Dugaan = ${k}/${n} × ${N}.`], langkah: [`${k}/${n} × ${N}`, `= ${k * m} santri`] }, () => this.gen()); } },

  { id: 'L1-01', level: 1, tp: 'TP1', kognitif: 'C1', tipe: 'pg', indikator: 'Mengenali ruang sampel', soal: 'Himpunan semua hasil yang mungkin dari suatu percobaan disebut …', opsi: ['ruang sampel', 'kejadian', 'populasi', 'frekuensi'], kunci: 0, pembahasan: 'Ruang sampel memuat semua hasil yang mungkin; anggotanya titik sampel.' },
  { id: 'L1-02', level: 1, tp: 'TP1', kognitif: 'C2', tipe: 'bs', indikator: 'Memahami rentang nilai peluang', soal: 'Peluang suatu kejadian tidak mungkin lebih dari 1.', kunci: true, pembahasan: 'n(A) tidak pernah lebih dari n(S), jadi 0 ≤ P(A) ≤ 1.' },
  { id: 'L1-03', level: 1, tp: 'TP1', kognitif: 'C3', tipe: 'pg', indikator: 'Menentukan peluang teoretis', soal: 'Peluang muncul mata dadu genap pada pelemparan satu dadu adalah …', opsi: ['1/2', '1/3', '1/6', '2/3'], kunci: 0, pembahasan: 'Mata genap: 2, 4, 6. P = 3/6 = 1/2.' },
  { id: 'L2-01', level: 2, tp: 'TP1', kognitif: 'C2', tipe: 'pg', indikator: 'Menentukan ruang sampel dua koin', soal: 'Banyak titik sampel pada pelemparan dua koin bersamaan adalah …', opsi: ['4', '2', '3', '6'], kunci: 0, pembahasan: 'S = {AA, AG, GA, GG}.' },
  { id: 'L2-02', level: 2, tp: 'TP2', kognitif: 'C2', tipe: 'bs', indikator: 'Memahami hubungan frekuensi relatif dan peluang teoretis', soal: 'Makin banyak percobaan acak, frekuensi relatif suatu kejadian makin dekat ke peluang teoretisnya.', kunci: true, pembahasan: 'Itu Sifat 4.2 di buku.' },
  { id: 'L2-03', level: 2, tp: 'TP3', kognitif: 'C3', tipe: 'pg', indikator: 'Menentukan frekuensi harapan', soal: 'Dadu dilempar 120 kali. Frekuensi harapan muncul mata dadu 3 adalah …', opsi: ['20', '40', '60', '30'], kunci: 0, pembahasan: '1/6 × 120 = 20.' },
  { id: 'L3-01', level: 3, tp: 'TP4', kognitif: 'C4', tipe: 'pg', indikator: 'Memilih cara pengambilan sampel acak', soal: 'Cara memilih 30 santri dari 300 santri berikut yang menghasilkan sampel acak adalah …', opsi: ['mengundi 30 nomor induk dari kotak yang dikocok', 'memilih 30 santri yang datang paling awal ke masjid', 'memilih 30 santri dari kamar terdekat', 'memilih 30 santri yang mau mengisi angket'], kunci: 0, pembahasan: 'Undian memberi setiap santri peluang terpilih yang sama.' },
  { id: 'L3-02', level: 3, tp: 'TP4', kognitif: 'C4', tipe: 'pg', indikator: 'Menilai kesimpulan survei', soal: 'Survei jam tidur santri hanya bertanya kepada santri kelas IX yang sedang persiapan ujian. Kesimpulan yang paling tepat adalah …', opsi: ['hasilnya belum tentu mewakili seluruh santri', 'hasilnya pasti mewakili seluruh santri', 'hasilnya tepat karena sampelnya besar', 'survei tidak memerlukan sampel'], kunci: 0, pembahasan: 'Sampel hanya dari satu kelompok dengan kebiasaan khusus, jadi tidak representatif.' }
];
