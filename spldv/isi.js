/* @file: spldv/isi.js. Seluruh isi materi ini. Mesinnya ada di folder mesin/. */
"use strict";
/* =====================================================================
   ===================  EDIT KONTEN DI SINI  ============================
   Isi: Sistem Persamaan Linear Dua Variabel (Matematika, Kelas IX). Mengikuti Bab 1 Buku Siswa Matematika Kelas IX (Kristanto dkk., 2022).
   WAKTU: tiap pertemuan 2 JP x 35 menit = 70 menit, seluruhnya 4 pertemuan = 280 menit.
   Buku guru mengalokasikan 26 JP untuk bab ini; versi ringkas 4 pertemuan dipilih guru. Cocokkan dengan Promes dan ATP madrasah.
   Pertemuan 1: persamaan linear dua variabel dan grafiknya. Pertemuan 2: SPLDV dan metode grafik.
   Pertemuan 3: substitusi dan eliminasi. Pertemuan 4: soal cerita.
   Persamaan ditulis [a, b, c] artinya ax + by = c.
   ===================================================================== */
const CONFIG = {
  judul: 'Sistem Persamaan Linear Dua Variabel', mapel: 'Matematika', kelas: 'IX', fase: 'D',
  guru: 'Pak Hazz', sekolah: 'MTs An-Nawawi 01 Berjan', jenjang: 'mts', model: 'discovery',
  id: 'spldv', singkat: 'SPLDV', pertemuan: 4, jp: 2, menitJP: 35,
  tp: { TP1: 'Menentukan penyelesaian persamaan linear dua variabel dan menggambar grafiknya.', TP2: 'Menyelesaikan sistem persamaan linear dua variabel dengan metode grafik, substitusi, dan eliminasi.', TP3: 'Memodelkan masalah sehari-hari dengan sistem persamaan linear dua variabel dan menyelesaikannya.' },
  kbc: { cinta: ['Cinta Ilmu', 'Cinta Diri dan Sesama Manusia'], dpl: ['Penalaran kritis', 'Kemandirian'],
    integrasi: 'Jual beli di koperasi santri memakai nota sebagai bukti yang jujur. Al-Qur\'an mengecam orang yang curang dalam takaran dan timbangan (QS. Al-Mutaffifin: 1–3). Dengan SPLDV, santri dapat memeriksa apakah harga di nota masuk akal dan menjaga amanah saat bertugas di koperasi.',
    nilai: { t: 'Kamu bertugas di koperasi dan menemukan harga di dua nota tidak cocok satu sama lain. Apa yang kamu lakukan?', contoh: 'Menghitung ulang dengan SPLDV, memberi tahu pengurus, dan mengembalikan kelebihan uang kepada pembeli.' } }
};

const PENENTU_CAT = 'Pertanyaan penentu. 1 menit berpikir sendiri, angkat kartu bersama, hitung, buka jawaban. 80% ke atas: lanjut. 50 sampai 79%: murid saling menjelaskan alasan 2 menit, lalu soal lain. Di bawah 50%: tekan tombol Ulang. Yang dibahas adalah alasannya, bukan siapa yang salah. Tanpa kartu: jari 1 sampai 4.';
const TIKET_CAT = 'Tiga menit mengerjakan, dua menit mencocokkan. Minta murid yang benar 2 atau 3 soal mengangkat tangan, lalu ketik jumlahnya. Bila di bawah 80%, tujuan ini ditandai "perlu diulang" saat pertemuan diakhiri lewat Ruang guru.';
const JALUR_CAT = 'Diferensiasi proses: tujuan sama, titik mulai dan bantuannya berbeda. Dampingi dulu kelompok Mengisi. Tombol Petunjuk dan Jawaban bekerja per tingkat. Soal baru mengganti semua soal dengan angka lain.';
const JALUR_TUGAS = ['Boleh memakai petunjuk dan menulis langkahnya dulu. Dua benar tanpa petunjuk? Pindah ke Menambah.', 'Tulis langkah runtut ke bawah, lalu cek jawabanmu ke kedua persamaan. Dua benar berturut-turut? Pindah ke Berbagi.', 'Selesaikan, lalu dampingi satu teman di tingkat Mengisi. Beri pertanyaan, bukan jawaban.'];
const AJAK_TIKET = 'Kerjakan sendiri di selembar kertas. Hasilnya dipakai untuk menyiapkan pertemuan berikutnya.';
/* Gambar bidang dengan garis dan titik, untuk slide contoh. */
const papan = (R, garis, titik, aria) => bidangSL(R, { garis, titik, aria });
/* Langkah bertingkat tanpa perataan tanda sama dengan (untuk baris yang campur kalimat dan persamaan). */
const baris = t => t.split(' | ').join('<br>');

const SLIDES = [
  /* ===== PERTEMUAN 1: PERSAMAAN LINEAR DUA VARIABEL ===== */
  { tipe: 'judul', waktu: 3, n: 'Buka', p: 1, judul: 'Sistem Persamaan Linear Dua Variabel',
    pasang: w => { adeganKoperasi(w).tampil(2); w.querySelector('svg').setAttribute('preserveAspectRatio', 'xMidYMid meet'); }, sub: 'Uang Rp12.000 untuk buku dan pulpen, nota tanpa label harga, dan kandang berisi ayam dan kambing. Dua hal yang belum diketahui, dua petunjuk.',
    catatan: 'Materi ini empat pertemuan: persamaan linear dua variabel; SPLDV dan metode grafik; substitusi dan eliminasi; soal cerita. Tekan Mulai jam saat pelajaran dimulai.' },

  { tipe: 'materi', id: 'tujuan', waktu: 2, n: 'Buka', p: 1, label: 'Tujuan', judul: 'Apa yang akan kamu capai di materi ini?', penanda: 'TP', poin: [CONFIG.tp.TP1, CONFIG.tp.TP2, CONFIG.tp.TP3],
    catatan: 'Tujuan pembelajaran ini rumusan kerja; cocokkan dengan CP dan ATP resmi madrasah.' },

  { tipe: 'cek', id: 'cek', waktu: 7, n: 'Buka', p: 1, label: 'Cek awal', judul: 'Seberapa isi gelasmu hari ini?', gelas: 'Gelas setiap orang tidak sama penuh, dan itu wajar. Kita lihat dulu isinya, lalu kita isi bersama.',
    soal: 'Kerjakan tiga soal ini di buku, sendiri, 3 menit. Tidak dinilai.',
    butir: [{ t: 'Nilai 3x + 2 bila x = 4?', j: '14' }, { t: 'Selesaikan 2x + 5 = 17.', j: 'x = 6' }, { t: 'Nilai 2a − b bila a = 3 dan b = −2?', j: '8' }],
    jalur: ['Substitusi satu variabel, dengan petunjuk', 'Persamaan linear satu variabel', 'Substitusi dua variabel, lalu membantu teman'],
    catatan: 'Ketiganya prasyarat: substitusi dan PLSV dari kelas VII dan VIII. Nomor 3 paling mirip dengan memeriksa penyelesaian PLDV. Masukkan jumlah murid tiap tingkat.' },

  { tipe: 'cerita', id: 'cerita1', waktu: 6, n: 'Niteni', p: 1, label: 'Dunia nyata', judul: 'Belanja pas di koperasi', adegan: adeganKoperasi, detik: 60,
    kisah: ['Ahmad membawa uang Rp12.000 ke koperasi santri.', 'Buku tulis harganya Rp3.000 dan pulpen Rp2.000.', 'Ahmad ingin uangnya habis tepat, tanpa kembalian.'],
    tanya: '<b>Berapa buku dan berapa pulpen yang bisa ia beli?</b> Adakah lebih dari satu pilihan?',
    catatan: 'Biarkan murid menebak dulu. Tulis jawabannya sebagai pasangan (buku, pulpen): (0, 6), (2, 3), (4, 0). Bila x banyak buku dan y banyak pulpen (dalam ribu rupiah), ceritanya menjadi 3x + 2y = 12.' },

  { tipe: 'pldv', id: 'eks1', waktu: 13, n: 'Niteni', p: 1, label: 'Eksplorasi', judul: 'Mencari pasangan yang memenuhi',
    soal: [{ n: 'Uang Rp12.000', g: [3, 2, 12], R: [0, 7, 0, 7], cacah: true, minimal: 3, tanya: 'x = banyak buku, y = banyak pulpen. Ketuk titik (x, y) yang membuat uang Rp12.000 habis tepat. Titik yang dicoba langsung diperiksa.', a: 'Hanya ada tiga pilihan: (0, 6), (2, 3), dan (4, 0). Titik-titik itu segaris, tetapi di antaranya tidak ada pilihan lain karena banyak barang harus bilangan cacah.' },
           { n: 'x + y = 5', g: [1, 1, 5], R: [-3, 7, -3, 7], minimal: 4, tanya: 'Sekarang x dan y boleh bilangan bulat negatif. Temukan paling sedikit 4 titik yang memenuhi x + y = 5.', a: 'Penyelesaiannya tak hingga banyak dan semuanya terletak pada satu garis lurus. Pecahan seperti (2½, 2½) juga penyelesaian.' },
           { n: '2x − y = 1', g: [2, -1, 1], R: [-3, 5, -5, 7], minimal: 3, tanya: 'Tebak dulu satu titik di buku, baru ketuk. Petunjuk: pilih x, lalu hitung y.', a: 'Garis memotong sumbu y di (0, −1). Setiap x bertambah 1, y bertambah 2.' }],
    catatan: 'Titik hijau penyelesaian, merah bukan, kuning memenuhi persamaan tetapi negatif (tidak masuk akal dalam cerita). Tanyakan: mengapa titik-titiknya segaris? Mengapa pada soal 1 garisnya putus-putus?' },

  { tipe: 'konsep', id: 'konsep1', waktu: 8, n: 'Niteni', p: 1, label: 'Konsep', judul: 'Persamaan linear dua variabel',
    tab: [{ n: 'Bentuk', h: '<p class="formula">ax + by = c</p><p>a, b, c bilangan real, a dan b tidak nol. Dua variabel, masing-masing berpangkat satu.</p><p>Contoh: 3x + 2y = 12, x − y = 4. Bukan PLDV: x² + y = 5, xy = 6.</p>' },
          { n: 'Penyelesaian', h: '<p>Penyelesaian adalah pasangan berurutan (x, y) yang membuat persamaan bernilai benar.</p><p class="formula">' + runtut('(2, 3) pada 3x + 2y = 12 | 3 × 2 + 2 × 3 = 12 ✓') + '</p><p>Untuk bilangan real, banyaknya tak hingga.</p>' },
          { n: 'Grafik', h: '<p>Semua penyelesaian membentuk garis lurus. Cara cepat menggambarnya: cari titik potong sumbu.</p><ul><li>x = 0, cari y: titik potong sumbu y.</li><li>y = 0, cari x: titik potong sumbu x.</li><li>Hubungkan kedua titik.</li></ul>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Urutan tertukar.</b> (2, 3) berarti x = 2 dan y = 3.</li><li><b>Hanya satu penyelesaian.</b> PLDV punya banyak penyelesaian, kecuali dibatasi cerita.</li><li><b>Tanda saat memindahkan.</b> 3x + 2y = 12 menjadi 2y = 12 − 3x.</li></ul>' }],
    catatan: 'Kaitkan dengan cerita koperasi: cerita membatasi penyelesaian menjadi bilangan cacah.' },

  { tipe: 'langkah', id: 'contoh1', waktu: 8, n: 'Nirokke', p: 1, label: 'Contoh', judul: 'Menggambar grafik 2x + 3y = 12',
    soal: 'Gambarlah grafik 2x + 3y = 12 untuk x dan y bilangan real.',
    langkah: [['Titik potong sumbu y', baris('x = 0: 3y = 12 | y = 4, titik (0, 4)')], ['Titik potong sumbu x', baris('y = 0: 2x = 12 | x = 6, titik (6, 0)')], ['Hubungkan', baris('Tarik garis melalui (0, 4) dan (6, 0) | Cek titik lain: (3, 2) → 6 + 6 = 12 ✓')]],
    gambar: k => papan([-1, 7, -1, 5], k >= 3 ? [[2, 3, 12]] : [], [k >= 1 && [0, 4, 'var(--acc)', '(0, 4)'], k >= 2 && [6, 0, 'var(--acc)', '(6, 0)'], k >= 3 && [3, 2, 'var(--gold)', '(3, 2)']].filter(Boolean), 'Grafik 2x + 3y = 12'),
    catatan: 'Tekankan: dua titik cukup untuk menggambar garis, titik ketiga untuk memeriksa.' },

  { tipe: 'benar-salah', id: 'bs1', waktu: 4, n: 'Nirokke', p: 1, label: 'Kuis cepat', judul: 'Benar atau salah?',
    pernyataan: [{ t: 'x + 2y = 7 adalah persamaan linear dua variabel.', j: true, a: 'Dua variabel, masing-masing berpangkat satu.' }, { t: 'Persamaan 2x + 3y = 12 hanya mempunyai satu penyelesaian.', j: false, a: 'Untuk bilangan real, penyelesaiannya tak hingga banyak.' }, { t: '(1, 3) adalah penyelesaian x + 2y = 7.', j: true, a: '1 + 6 = 7.' }, { t: 'x² + y = 5 adalah persamaan linear dua variabel.', j: false, a: 'x berpangkat dua, jadi bukan persamaan linear.' }],
    catatan: 'Murid menjawab dulu di buku, baru ketuk jawaban.' },

  { tipe: 'penentu', id: 'penentu1', waktu: 5, n: 'Nirokke', p: 1, label: 'Penentu', judul: 'Penyelesaian dan grafik PLDV', tp: ['TP1'], ulang: 'eks1',
    soal: [{ id: 'P-01', tp: 'TP1', soal: 'Manakah penyelesaian 2x + 3y = 12?', kunci: 0, alasan: '2 × 3 + 3 × 2 = 12.',
             opsi: [{ t: '(3, 2)' }, { t: '(2, 3)', s: '2 × 2 + 3 × 3 = 13. Urutan x dan y tertukar.' }, { t: '(4, 1)', s: '2 × 4 + 3 × 1 = 11.' }, { t: '(0, 6)', s: '3 × 6 = 18. Titik potong sumbu y adalah (0, 4).' }] },
           { id: 'P-02', tp: 'TP1', soal: 'Titik potong garis 3x − 2y = 6 dengan sumbu y adalah …', kunci: 0, alasan: 'x = 0: −2y = 6, y = −3.',
             opsi: [{ t: '(0, −3)' }, { t: '(2, 0)', s: 'Itu titik potong dengan sumbu x.' }, { t: '(0, 3)', s: '−2y = 6 berarti y = 6 : (−2) = −3.' }, { t: '(0, −2)', s: 'Itu koefisien y, bukan nilai y.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur1', waktu: 9, n: 'Nirokke', p: 1, label: 'Latihan bertingkat', judul: 'Isi gelasmu dari tempatmu sekarang', durasi: 420, banyak: [2, 2, 1], tag: 'pldv', soal: 'Kerjakan soal di tingkatmu. <b>Substitusi, lalu cek.</b>', tugas: JALUR_TUGAS, catatan: '7 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket1', waktu: 5, n: 'Tiket', p: 1, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP1', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'Tuliskan 3 penyelesaian bilangan cacah dari x + y = 7.', j: 'Misalnya (0, 7), (3, 4), (7, 0)' }, { t: 'Titik potong 4x + 3y = 12 dengan sumbu x dan sumbu y?', j: '(3, 0) dan (0, 4)' }, { t: 'Apakah (2, −1) penyelesaian 3x + 2y = 4?', j: 'Ya, 6 − 2 = 4' }], catatan: TIKET_CAT },

  /* ===== PERTEMUAN 2: SPLDV DAN METODE GRAFIK ===== */
  { tipe: 'ingat', id: 'ingat2', waktu: 5, n: 'Ingat', p: 2, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP1'],
    soal: [{ t: 'Berapa banyak penyelesaian bilangan cacah x + y = 3?', j: '4: (0, 3), (1, 2), (2, 1), (3, 0)' }, { t: 'Titik potong x + 2y = 8 dengan sumbu x?', j: '(8, 0)' }, { t: 'Apakah (1, 2) penyelesaian 3x − y = 1?', j: 'Ya, 3 − 2 = 1' }, { t: 'Soal lama: volume tabung r = 7, t = 2 (π = 22/7)?', j: '308' }],
    catatan: 'Nomor 2 menyiapkan cara cepat menggambar garis.' },

  { tipe: 'cerita', id: 'cerita2', waktu: 6, n: 'Niteni', p: 2, label: 'Dunia nyata', judul: 'Nota tanpa label harga', adegan: adeganNota, detik: 60,
    kisah: ['Label harga di koperasi terlepas semua.', 'Ali membeli 1 buku dan 1 pulpen seharga Rp5.000.', 'Budi membeli 2 buku dan 1 pulpen seharga Rp8.000.'],
    tanya: '<b>Berapa harga satu buku dan satu pulpen?</b> Satu nota saja cukup atau tidak?',
    catatan: 'Arahkan: nota Ali memberi x + y = 5, nota Budi 2x + y = 8 (ribu rupiah). Satu nota punya banyak penyelesaian; dua nota bersama hanya satu. Selisih kedua nota adalah satu buku: Rp3.000.' },

  { tipe: 'potong', id: 'eks2', waktu: 13, n: 'Niteni', p: 2, label: 'Eksplorasi', judul: 'Di mana kedua garis bertemu?',
    soal: [{ n: 'Nota Ali dan Budi', g1: [1, 1, 5], g2: [2, 1, 8], R: [-1, 6, -1, 9], tanya: 'Garis hijau dari nota Ali, garis kuning dari nota Budi. Ketuk titik yang memenuhi <b>keduanya</b>.', a: 'Satu buku Rp3.000 dan satu pulpen Rp2.000.' },
           { n: 'Dua garis lain', g1: [1, 1, 5], g2: [2, -1, 1], R: [-2, 6, -3, 7], tanya: 'Tebak titik potongnya dari gambar, lalu ketuk. Bacaan dari gambar harus dicek dengan substitusi.', a: '' },
           { n: 'Geser garis 2', g1: [1, 1, 2], g2: [1, 1, 5], geser: true, R: [-2, 7, -3, 7], tanya: 'Adakah titik potongnya? Lalu geser garis 2 dengan tombol − sampai persamaannya x + y = 2. Apa yang terjadi?', a: '' },
           { n: 'Kelipatan', g1: [1, 2, 4], g2: [2, 4, 8], R: [-2, 6, -2, 5], tanya: 'Persamaan kedua adalah persamaan pertama dikali 2. Berapa banyak penyelesaiannya?', a: '' }],
    catatan: 'Tiga kemungkinan yang ditemukan: berpotongan (satu penyelesaian), sejajar (tidak ada), berimpit (tak hingga). Pada soal 3, saat garis 2 menjadi x + y = 2, kedua garis berimpit.' },

  { tipe: 'konsep', id: 'konsep2', waktu: 8, n: 'Niteni', p: 2, label: 'Konsep', judul: 'SPLDV dan metode grafik',
    tab: [{ n: 'SPLDV', h: '<p>Dua persamaan linear dengan dua variabel yang sama, diselesaikan bersama-sama.</p><p class="formula">' + runtut('x + y = 5 | 2x + y = 8') + '</p>' },
          { n: 'Penyelesaian', h: '<p>Penyelesaiannya pasangan (x, y) yang memenuhi <b>kedua</b> persamaan. Pada grafik, itulah titik potong kedua garis.</p><p>Selalu cek ke kedua persamaan.</p>' },
          { n: 'Tiga kemungkinan', h: '<ul><li><b>Berpotongan:</b> tepat satu penyelesaian.</li><li><b>Sejajar:</b> tidak ada penyelesaian. Koefisien sebanding, konstanta tidak.</li><li><b>Berimpit:</b> tak hingga banyak. Seluruh persamaan sebanding.</li></ul>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Cek ke satu persamaan saja.</b> Titik pada satu garis belum tentu pada garis lain.</li><li><b>Percaya penuh pada gambar.</b> Grafik bisa meleset bila titik potongnya pecahan; metode lain lebih tepat.</li></ul>' }],
    catatan: 'Tekankan keterbatasan metode grafik sebagai alasan belajar substitusi dan eliminasi di pertemuan 3.' },

  { tipe: 'langkah', id: 'contoh2', waktu: 8, n: 'Nirokke', p: 2, label: 'Contoh', judul: 'Menyelesaikan SPLDV dengan grafik',
    soal: 'Selesaikan dengan grafik: x + y = 5 dan 2x + y = 8.',
    langkah: [['Garis 1', baris('x + y = 5 | titik (0, 5) dan (5, 0)')], ['Garis 2', baris('2x + y = 8 | titik (0, 8) dan (4, 0)')], ['Titik potong dan cek', baris('Kedua garis bertemu di (3, 2) | 3 + 2 = 5 ✓ dan 6 + 2 = 8 ✓')]],
    gambar: k => papan([-1, 6, -1, 9], [k >= 1 && [1, 1, 5], k >= 2 && [2, 1, 8, 'var(--gold)']].filter(Boolean), [k >= 3 && [3, 2, 'var(--bad, #c2410c)', '(3, 2)']].filter(Boolean), 'Grafik x + y = 5 dan 2x + y = 8'),
    catatan: 'Ini jawaban cerita nota: buku Rp3.000, pulpen Rp2.000.' },

  { tipe: 'pasangkan', id: 'pasang2', waktu: 4, n: 'Nirokke', p: 2, label: 'Aktivitas', judul: 'Pasangkan sistem dengan penyelesaiannya', instruksi: 'Ketuk satu sistem di kiri, lalu penyelesaiannya di kanan.',
    pasangan: [{ k: 'x + y = 4 dan x − y = 2', r: 'satu penyelesaian: (3, 1)' }, { k: 'x + y = 4 dan x + y = 6', r: 'tidak ada penyelesaian' }, { k: 'x + y = 4 dan 2x + 2y = 8', r: 'tak hingga banyak' }, { k: 'x + y = 4 dan 2x + y = 5', r: 'satu penyelesaian: (1, 3)' }],
    catatan: 'Minta murid menyebut bentuk grafiknya: berpotongan, sejajar, atau berimpit.' },

  { tipe: 'benar-salah', id: 'bs2', waktu: 4, n: 'Nirokke', p: 2, label: 'Kuis cepat', judul: 'Benar atau salah?',
    pernyataan: [{ t: 'Penyelesaian SPLDV adalah titik potong kedua garisnya.', j: true, a: 'Titik itu terletak pada kedua garis.' }, { t: 'Dua garis sejajar mempunyai tepat satu titik potong.', j: false, a: 'Garis sejajar tidak pernah berpotongan.' }, { t: '(2, 1) penyelesaian x + y = 3 dan x − y = 1.', j: true, a: '2 + 1 = 3 dan 2 − 1 = 1.' }, { t: 'x + 2y = 4 dan 2x + 4y = 8 tidak mempunyai penyelesaian.', j: false, a: 'Persamaan kedua kelipatan pertama: garisnya berimpit, penyelesaiannya tak hingga.' }],
    catatan: 'Murid menjawab dulu di buku, baru ketuk jawaban.' },

  { tipe: 'penentu', id: 'penentu2', waktu: 5, n: 'Nirokke', p: 2, label: 'Penentu', judul: 'SPLDV dan grafik', tp: ['TP2'], ulang: 'eks2',
    soal: [{ id: 'P-03', tp: 'TP2', soal: 'Penyelesaian x + y = 6 dan x − y = 2 adalah …', kunci: 0, alasan: '4 + 2 = 6 dan 4 − 2 = 2.',
             opsi: [{ t: '(4, 2)' }, { t: '(2, 4)', s: 'x dan y tertukar: 2 − 4 = −2.' }, { t: '(3, 3)', s: '3 − 3 = 0, bukan 2. Cek ke kedua persamaan.' }, { t: '(6, 2)', s: '6 + 2 = 8, bukan 6.' }] },
           { id: 'P-04', tp: 'TP2', soal: 'Sistem 2x + y = 3 dan 4x + 2y = 10 mempunyai …', kunci: 0, alasan: 'Koefisien sebanding (×2), tetapi 2 × 3 = 6, bukan 10. Garisnya sejajar.',
             opsi: [{ t: 'tidak ada penyelesaian' }, { t: 'tepat satu penyelesaian', s: 'Koefisiennya sebanding, jadi garisnya tidak berpotongan.' }, { t: 'tak hingga banyak penyelesaian', s: 'Konstantanya tidak ikut sebanding: 2 × 3 = 6, bukan 10.' }, { t: 'tepat dua penyelesaian', s: 'Dua garis lurus tidak mungkin berpotongan di dua titik.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur2', waktu: 12, n: 'Nirokke', p: 2, label: 'Latihan bertingkat', judul: 'Lanjutkan isi gelasmu', durasi: 600, banyak: [2, 2, 1], tag: 'grafik', soal: 'Kerjakan soal di tingkatmu. <b>Cek jawabanmu ke kedua persamaan.</b>', tugas: JALUR_TUGAS, catatan: '10 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket2', waktu: 5, n: 'Tiket', p: 2, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP2', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'Apakah (1, 4) penyelesaian x + y = 5 dan 3x − y = −1?', j: 'Ya: 1 + 4 = 5 dan 3 − 4 = −1' }, { t: 'Berapa banyak penyelesaian x − y = 1 dan 2x − 2y = 5?', j: 'Tidak ada (garisnya sejajar)' }, { t: 'Titik potong garis y = x + 1 dan y = 5 − x?', j: '(2, 3)' }], catatan: TIKET_CAT },

  /* ===== PERTEMUAN 3: SUBSTITUSI DAN ELIMINASI ===== */
  { tipe: 'ingat', id: 'ingat3', waktu: 5, n: 'Ingat', p: 3, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP2'],
    soal: [{ t: 'Penyelesaian x + y = 7 dan x − y = 1?', j: '(4, 3)' }, { t: 'Nyatakan y dari 2x + y = 9.', j: 'y = 9 − 2x' }, { t: 'Hasil (3x + 2y) − (3x − y)?', j: '3y' }, { t: 'Soal lama: luas permukaan bola r = 7 (π = 22/7)?', j: '616' }],
    catatan: 'Nomor 2 menyiapkan substitusi, nomor 3 menyiapkan eliminasi.' },

  { tipe: 'eliminasi', id: 'eks3', waktu: 13, n: 'Niteni', p: 3, label: 'Eksplorasi', judul: 'Menghilangkan satu variabel',
    soal: [{ n: 'Nota Ali dan Budi', p1: [1, 1, 5], p2: [2, 1, 8], tanya: 'Koefisien y pada kedua persamaan sudah sama. Pilih <b>dijumlahkan</b> atau <b>dikurangkan</b> agar y hilang.', a: 'Hasilnya sama dengan metode grafik: buku Rp3.000, pulpen Rp2.000.' },
           { n: 'Tanda berlawanan', p1: [3, 2, 16], p2: [5, -2, 16], tanya: 'Koefisien y berlawanan tanda. Mana yang menghilangkan y?', a: 'Koefisien berlawanan tanda: dijumlahkan.' },
           { n: 'Perlu dikalikan', p1: [2, 3, 13], p2: [1, 2, 8], tanya: 'Belum ada koefisien yang sama. Kalikan salah satu persamaan dulu dengan tombol × agar koefisien x sama.', a: 'Kalikan (2) dengan 2, lalu kurangkan.' },
           { n: 'Keduanya dikalikan', p1: [2, 3, 12], p2: [3, -2, 5], tanya: 'Kalikan kedua persamaan agar koefisien y sama besar. Cari dua cara berbeda.', a: 'Misalnya (1) × 2 dan (2) × 3 lalu dijumlahkan: 13x = 39.' }],
    catatan: 'Biarkan murid mencoba tombol yang salah dulu; layar menunjukkan bahwa tidak ada variabel yang hilang. Tanyakan: kapan dijumlahkan, kapan dikurangkan?' },

  { tipe: 'konsep', id: 'konsep3', waktu: 8, n: 'Niteni', p: 3, label: 'Konsep', judul: 'Substitusi dan eliminasi',
    tab: [{ n: 'Substitusi', h: '<ol><li>Nyatakan satu variabel dari salah satu persamaan, misalnya y = 9 − 2x.</li><li>Ganti variabel itu di persamaan lain.</li><li>Selesaikan PLSV-nya.</li><li>Substitusikan kembali untuk variabel kedua.</li></ol>' },
          { n: 'Eliminasi', h: '<ol><li>Samakan koefisien salah satu variabel dengan mengalikan persamaan.</li><li>Koefisien bertanda sama: kurangkan. Berlawanan: jumlahkan.</li><li>Selesaikan PLSV-nya.</li><li>Substitusi atau eliminasi lagi untuk variabel kedua.</li></ol>' },
          { n: 'Memilih cara', h: '<ul><li>Ada bentuk y = … atau x = …: substitusi.</li><li>Ada koefisien yang sama atau kelipatan: eliminasi.</li><li>Gabungan: eliminasi untuk variabel pertama, substitusi untuk variabel kedua.</li></ul>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Konstanta tidak ikut dikalikan.</b> Semua suku, termasuk ruas kanan, dikalikan.</li><li><b>Tanda saat mengurangkan.</b> 2y − (−3y) = 5y.</li><li><b>Berhenti di satu variabel.</b> Penyelesaian berupa pasangan (x, y).</li></ul>' }],
    catatan: 'Kedua metode menghasilkan jawaban yang sama dengan grafik, tetapi tetap tepat bila jawabannya pecahan.' },

  { tipe: 'langkah', id: 'contoh3', waktu: 8, n: 'Nirokke', p: 3, label: 'Contoh', judul: 'Metode substitusi',
    soal: 'Selesaikan: y = 2x − 1 dan 3x + y = 9.',
    langkah: [['Substitusi y', baris('3x + (2x − 1) = 9 | 5x − 1 = 9 | x = 2')], ['Nilai y', baris('y = 2 × 2 − 1 | y = 3')], ['Cek', baris('3 × 2 + 3 = 9 ✓ | Penyelesaian (2, 3)')]],
    gambar: k => papan([-2, 5, -3, 10], [[2, -1, 1], [3, 1, 9, 'var(--gold)']], [k >= 2 && [2, 3, 'var(--bad, #c2410c)', '(2, 3)']].filter(Boolean), 'Garis y = 2x − 1 dan 3x + y = 9'),
    catatan: 'Persamaan y = 2x − 1 ditulis di gambar sebagai 2x − y = 1. Kurung pada langkah 1 penting saat yang disubstitusikan punya tanda minus.' },

  { tipe: 'langkah', id: 'contoh3b', waktu: 7, n: 'Nirokke', p: 3, label: 'Contoh', judul: 'Metode eliminasi',
    soal: 'Selesaikan: 2x + 3y = 13 dan 3x + 2y = 12.',
    langkah: [['Samakan koefisien x', baris('(1) × 3: 6x + 9y = 39 | (2) × 2: 6x + 4y = 24')], ['Kurangkan', baris('5y = 15 | y = 3')], ['Nilai x dan cek', baris('2x + 9 = 13, x = 2 | 3 × 2 + 2 × 3 = 12 ✓')]],
    gambar: k => papan([-1, 7, -1, 7], [[2, 3, 13], [3, 2, 12, 'var(--gold)']], [k >= 3 && [2, 3, 'var(--bad, #c2410c)', '(2, 3)']].filter(Boolean), 'Garis 2x + 3y = 13 dan 3x + 2y = 12'),
    catatan: 'Tanyakan cara lain: samakan koefisien y dengan (1) × 2 dan (2) × 3.' },

  { tipe: 'lengkapi', id: 'lengkapi3', waktu: 8, n: 'Nirokke', p: 3, label: 'Lengkapi langkah', judul: 'Bantuannya makin sedikit. Langkahmu makin banyak.',
    tahap: [{ n: 'Tinggal satu', kosong: 1, soal: 'Selesaikan dengan eliminasi: x + y = 9 dan x − y = 3.', baris: [['(1) + (2): 2x = 12', 'koefisien y berlawanan'], ['x = 6', 'bagi 2'], ['6 + y = 9, y = 3', 'substitusi ke (1)']], tanya: 'bagaimana bila (1) − (2)?' },
            { n: 'Tinggal dua', kosong: 2, soal: 'Selesaikan dengan substitusi: y = x + 2 dan 2x + y = 11.', baris: [['2x + (x + 2) = 11', 'ganti y'], ['3x = 9, x = 3', 'sederhanakan'], ['y = 3 + 2 = 5', 'substitusi ke (1)']], tanya: 'apa yang dicek di akhir?' },
            { n: 'Sendiri', kosong: 3, soal: 'Selesaikan: 2x + y = 7 dan x + 3y = 11.', baris: [['(1) × 3: 6x + 3y = 21', 'samakan koefisien y'], ['6x + 3y − (x + 3y) = 21 − 11, 5x = 10, x = 2', 'kurangkan (2)'], ['2 × 2 + y = 7, y = 3', 'substitusi ke (1)']], tanya: 'bagaimana bila memakai substitusi y = 7 − 2x?' }],
    catatan: 'Jawaban tahap 1: (1) − (2) memberi 2y = 6, y = 3. Tahap 3 dengan substitusi: x + 3(7 − 2x) = 11, −5x = −10, x = 2.' },

  { tipe: 'benar-salah', id: 'bs3', waktu: 4, n: 'Nirokke', p: 3, label: 'Kuis cepat', judul: 'Benar atau salah?',
    pernyataan: [{ t: 'Pada eliminasi, persamaan boleh dikalikan dengan bilangan bukan nol.', j: true, a: 'Persamaannya tetap setara.' }, { t: 'Mengalikan persamaan cukup pada ruas kiri saja.', j: false, a: 'Kedua ruas, termasuk konstanta, harus dikalikan.' }, { t: 'x + y = 5 dan x − y = 1 dijumlahkan menghasilkan 2x = 6.', j: true, a: 'y dan −y saling menghilangkan.' }, { t: 'Setelah nilai x ditemukan, pekerjaan sudah selesai.', j: false, a: 'Penyelesaian berupa pasangan (x, y), jadi y juga dicari.' }],
    catatan: 'Murid menjawab dulu di buku, baru ketuk jawaban.' },

  { tipe: 'penentu', id: 'penentu3', waktu: 5, n: 'Nirokke', p: 3, label: 'Penentu', judul: 'Substitusi dan eliminasi', tp: ['TP2'], ulang: 'eks3',
    soal: [{ id: 'P-05', tp: 'TP2', soal: 'Penyelesaian 3x + y = 10 dan x − y = 2 adalah …', kunci: 0, alasan: 'Dijumlahkan: 4x = 12, x = 3, lalu y = 1.',
             opsi: [{ t: '(3, 1)' }, { t: '(1, 3)', s: 'x dan y tertukar.' }, { t: '(2, 4)', s: '2 − 4 = −2, bukan 2.' }, { t: '(4, 2)', s: '3 × 4 + 2 = 14, bukan 10.' }] },
           { id: 'P-06', tp: 'TP2', soal: 'Agar koefisien x sama pada 2x + 3y = 8 dan 5x + 2y = 9, persamaan dikalikan …', kunci: 0, alasan: '(1) × 5 dan (2) × 2 menghasilkan 10x pada keduanya.',
             opsi: [{ t: '(1) × 5 dan (2) × 2' }, { t: '(1) × 2 dan (2) × 5', s: 'Hasilnya 4x dan 25x, belum sama.' }, { t: '(1) × 2 dan (2) × 3', s: 'Itu menyamakan koefisien y (6y), bukan x.' }, { t: '(1) × 5 saja', s: '10x dan 5x belum sama.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur3', waktu: 7, n: 'Nirokke', p: 3, label: 'Latihan bertingkat', judul: 'Isi gelasmu dari tempatmu sekarang', durasi: 300, banyak: [2, 2, 1], tag: 'eliminasi', soal: 'Kerjakan soal di tingkatmu. <b>Kalikan semua suku, termasuk konstanta.</b>', tugas: JALUR_TUGAS, catatan: '5 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket3', waktu: 5, n: 'Tiket', p: 3, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP2', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'Selesaikan x + y = 8 dan x − y = 2.', j: '(5, 3)' }, { t: 'Selesaikan y = 3x dan x + y = 12.', j: '(3, 9)' }, { t: 'Selesaikan 2x + y = 8 dan x + 2y = 7.', j: '(3, 2)' }], catatan: TIKET_CAT },

  /* ===== PERTEMUAN 4: SOAL CERITA ===== */
  { tipe: 'ingat', id: 'ingat4', waktu: 5, n: 'Ingat', p: 4, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP2'],
    soal: [{ t: 'Selesaikan x + y = 10 dan x − y = 4.', j: '(7, 3)' }, { t: 'Substitusikan y = x + 1 ke 2x + y = 7. Nilai x?', j: '2' }, { t: 'Kalikan 2x − 3y = 5 dengan 3.', j: '6x − 9y = 15' }, { t: 'Titik potong x + y = 6 dan y = 2?', j: '(4, 2)' }],
    catatan: 'Nomor 3 mengingatkan bahwa konstanta ikut dikalikan.' },

  { tipe: 'cerita', id: 'cerita4', waktu: 5, n: 'Niteni', p: 4, label: 'Dunia nyata', judul: 'Kandang ternak pondok', adegan: adeganKandang, detik: 60,
    kisah: ['Pondok memelihara ayam dan kambing dalam satu kandang.', 'Santri piket menghitung ada 20 kepala.', 'Kakinya ada 56.'],
    tanya: '<b>Berapa ekor ayam dan berapa ekor kambing?</b> Tuliskan dua persamaannya dulu.',
    catatan: 'Arahkan: x = ayam, y = kambing. Kepala: x + y = 20. Kaki: 2x + 4y = 56. Jawaban: 12 ayam dan 8 kambing, dibahas di slide Contoh.' },

  { tipe: 'potong', id: 'eks4', waktu: 9, n: 'Niteni', p: 4, label: 'Eksplorasi', judul: 'Cerita menjadi dua garis',
    soal: [{ n: 'Ayam dan kambing', g1: [1, 1, 20], g2: [2, 4, 56], R: [0, 20, 0, 20], tanya: 'x = ayam, y = kambing. Garis hijau: banyak kepala. Garis kuning: banyak kaki. Ketuk titik potongnya.', a: '12 ayam dan 8 kambing: 12 + 8 = 20 kepala, 24 + 32 = 56 kaki.' },
           { n: 'Kitab dan pulpen', g1: [2, 3, 31], g2: [1, 2, 18], R: [0, 16, 0, 12], tanya: 'x = harga kitab, y = harga pulpen (ribu rupiah). 2 kitab dan 3 pulpen Rp31.000; 1 kitab dan 2 pulpen Rp18.000.', a: 'Kitab Rp8.000 dan pulpen Rp5.000.' },
           { n: 'Persegi panjang', g1: [2, 2, 34], g2: [1, -1, 5], R: [0, 18, 0, 12], tanya: 'x = panjang, y = lebar (cm). Kelilingnya 34 cm dan panjangnya 5 cm lebih dari lebarnya.', a: 'Panjang 11 cm dan lebar 6 cm.' }],
    catatan: 'Minta murid menuliskan dulu kedua persamaan dari cerita sebelum melihat garisnya. Tanyakan arti titik potong dalam cerita.' },

  { tipe: 'konsep', id: 'konsep4', waktu: 6, n: 'Niteni', p: 4, label: 'Konsep', judul: 'Dari cerita ke SPLDV',
    tab: [{ n: 'Langkah', h: '<ol><li>Tentukan variabel beserta artinya dan satuannya.</li><li>Ubah dua keterangan menjadi dua persamaan.</li><li>Selesaikan dengan cara yang paling mudah.</li><li>Cek ke cerita, lalu jawab dengan kalimat.</li></ol>' },
          { n: 'Kata kunci', h: '<ul><li><b>Jumlah</b>: x + y.</li><li><b>Selisih</b>, <b>lebih dari</b>: x − y = …, x = y + ….</li><li><b>Dua kali</b>: x = 2y.</li><li><b>Harga total</b>: banyak × harga satuan.</li></ul>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Arti variabel tidak ditulis.</b> Akibatnya x dan y tertukar saat menjawab.</li><li><b>Kaki dihitung seperti kepala.</b> Ayam 2 kaki, kambing 4 kaki: 2x + 4y.</li><li><b>Menjawab hanya x.</b> Pertanyaan biasanya meminta keduanya.</li></ul>' }],
    catatan: 'Minta murid menyusun satu cerita sendiri dari kehidupan pondok yang menghasilkan SPLDV.' },

  { tipe: 'langkah', id: 'contoh4', waktu: 7, n: 'Nirokke', p: 4, label: 'Contoh', judul: 'Harga kitab dan pulpen',
    soal: 'Harga 2 kitab dan 3 pulpen Rp31.000. Harga 1 kitab dan 2 pulpen Rp18.000. Tentukan harga 1 kitab dan 1 pulpen.',
    langkah: [['Model', baris('x = harga kitab, y = harga pulpen (ribu) | 2x + 3y = 31 | x + 2y = 18')], ['Eliminasi x', baris('(2) × 2: 2x + 4y = 36 | (2) × 2 − (1): y = 5')], ['Jawab', baris('x + 2 × 5 = 18, x = 8 | Kitab Rp8.000, pulpen Rp5.000')]],
    gambar: k => papan([0, 16, 0, 12], [[2, 3, 31], [1, 2, 18, 'var(--gold)']], [k >= 3 && [8, 5, 'var(--bad, #c2410c)', '(8, 5)']].filter(Boolean), 'Garis 2x + 3y = 31 dan x + 2y = 18'),
    catatan: 'Cek ke cerita: 2 × 8 + 3 × 5 = 31 dan 8 + 2 × 5 = 18.' },

  { tipe: 'langkah', id: 'contoh5', waktu: 7, n: 'Nirokke', p: 4, label: 'Contoh', judul: 'Ayam dan kambing dengan substitusi',
    soal: 'Kandang berisi ayam dan kambing. Ada 20 kepala dan 56 kaki. Berapa ekor ayam dan kambing?',
    langkah: [['Model', baris('x = ayam, y = kambing | x + y = 20 → x = 20 − y | 2x + 4y = 56')], ['Substitusi', baris('2(20 − y) + 4y = 56 | 40 + 2y = 56 | y = 8')], ['Jawab', baris('x = 20 − 8 = 12 | 12 ayam dan 8 kambing')]],
    gambar: k => papan([0, 20, 0, 20], [[1, 1, 20], [2, 4, 56, 'var(--gold)']], [k >= 3 && [12, 8, 'var(--bad, #c2410c)', '(12, 8)']].filter(Boolean), 'Garis x + y = 20 dan 2x + 4y = 56'),
    catatan: 'Cara cepat yang bisa dibahas: bila semua 20 hewan ayam, kakinya 40. Kelebihan 16 kaki berasal dari kambing, masing-masing 2 kaki lebih: 8 kambing.' },

  { tipe: 'penentu', id: 'penentu4', waktu: 5, n: 'Nirokke', p: 4, label: 'Penentu', judul: 'Soal cerita SPLDV', tp: ['TP3'], ulang: 'eks4',
    soal: [{ id: 'P-07', tp: 'TP3', soal: 'Jumlah dua bilangan 25 dan selisihnya 7. Bilangan yang lebih besar adalah …', kunci: 0, alasan: 'x + y = 25, x − y = 7. Dijumlahkan: 2x = 32, x = 16.',
             opsi: [{ t: '16' }, { t: '9', s: 'Itu bilangan yang lebih kecil.' }, { t: '18', s: '25 − 7 = 18 itu dua kali bilangan kecil, belum dibagi 2.' }, { t: '32', s: '25 + 7 = 32 belum dibagi 2.' }] },
           { id: 'P-08', tp: 'TP3', soal: 'Harga 3 kg beras dan 2 kg gula Rp62.000. Harga 1 kg beras dan 1 kg gula Rp24.000. Dengan x harga beras dan y harga gula (ribu), modelnya …', kunci: 0, alasan: 'Kalimat pertama 3x + 2y = 62, kalimat kedua x + y = 24.',
             opsi: [{ t: '3x + 2y = 62 dan x + y = 24' }, { t: '3x + 2y = 24 dan x + y = 62', s: 'Harga totalnya tertukar.' }, { t: '2x + 3y = 62 dan x + y = 24', s: 'Koefisien beras dan gula tertukar.' }, { t: '3x + 2y = 62 dan x − y = 24', s: 'Kalimat kedua jumlah harga, bukan selisih.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur4', waktu: 6, n: 'Nirokke', p: 4, label: 'Latihan bertingkat', judul: 'Lanjutkan isi gelasmu', durasi: 240, banyak: [2, 2, 1], tag: 'cerita', soal: 'Kerjakan soal di tingkatmu. <b>Tulis arti x dan y dulu.</b>', tugas: JALUR_TUGAS, catatan: '4 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'juara', id: 'juara', waktu: 6, n: 'Nambahi', p: 4, label: 'Soal juara', judul: 'Pilih satu soal, pikirkan sampai tuntas', durasi: 300,
    aturan: 'Lima menit. Tiga menit pertama tanpa petunjuk. Tulis yang sudah dicoba, termasuk yang gagal.',
    soal: [{ id: 'J-01', tp: 'TP3', judul: 'Tiket ziarah', t: 'Rombongan pertama membayar Rp95.000 untuk 3 tiket dewasa dan 5 tiket anak. Rombongan kedua membayar Rp60.000 untuk 2 tiket dewasa dan 3 tiket anak.<br><br><b>a.</b> Tentukan harga satu tiket dewasa dan satu tiket anak.<br><b>b.</b> Berapa biaya untuk 4 ustaz dan 30 santri (tiket anak)?', petunjuk: ['x = tiket dewasa, y = tiket anak (ribu): 3x + 5y = 95 dan 2x + 3y = 60.', 'Kalikan (1) dengan 2 dan (2) dengan 3, lalu kurangkan.'],
             jawab: '<b>a.</b> 6x + 10y = 190 dan 6x + 9y = 180, jadi y = 10 dan x = 15. Dewasa Rp15.000, anak Rp10.000. <b>b.</b> 4 × 15 + 30 × 10 = 360, jadi Rp360.000.' },
           { id: 'J-02', tp: 'TP2', judul: 'Mencari k', t: 'Diketahui sistem 2x + 3y = 6 dan 4x + ky = 5.<br><br><b>a.</b> Untuk nilai k berapa sistem ini tidak mempunyai penyelesaian?<br><b>b.</b> Dengan k itu, angka 5 diganti berapa agar penyelesaiannya tak hingga banyak?', petunjuk: ['Tidak ada penyelesaian bila garisnya sejajar: koefisien sebanding.', '4 = 2 × 2, jadi k = 2 × 3.'],
             jawab: '<b>a.</b> k = 6: 4x + 6y = 5 sejajar dengan 2x + 3y = 6. <b>b.</b> Ganti 5 dengan 12, karena 2 × 6 = 12; kedua garis berimpit.' },
           { id: 'J-03', tp: 'TP3', judul: 'Bilangan dua angka', t: 'Jumlah angka-angka sebuah bilangan dua angka adalah 9. Bila kedua angkanya ditukar, bilangan baru 27 lebih besar dari bilangan semula.<br><br><b>a.</b> Tuliskan dua persamaannya.<br><b>b.</b> Tentukan bilangan itu.', petunjuk: ['Bilangan dengan angka puluhan x dan satuan y nilainya 10x + y.', '(10y + x) − (10x + y) = 27 menjadi y − x = 3.'],
             jawab: '<b>a.</b> x + y = 9 dan (10y + x) − (10x + y) = 27, atau y − x = 3. <b>b.</b> x = 3, y = 6. Bilangannya 36 (ditukar menjadi 63, selisih 27).' }],
    catatan: 'J-01 bisa dikaitkan dengan rencana ziarah atau rihlah pondok. Soal yang tidak terpakai menjadi tugas asrama.' },

  { tipe: 'karya', id: 'karya', waktu: 7, n: 'Nambahi', p: 4, label: 'Karya', judul: 'Pilih bentuk karyamu', durasi: 300,
    soal: 'Tunjukkan pemahamanmu dengan cara yang paling kamu sukai. Kelompok 3 atau 4 santri, cukup setengah halaman buku.',
    pilihan: [
      { t: '<b>Grafik x + y = 5 dan x − y = 1</b>. Tandai titik potongnya.', c: 'Garis pertama lewat (0, 5) dan (5, 0). Garis kedua lewat (1, 0) dan (4, 3). Berpotongan di (3, 2).' },
      { t: '<b>Soal cerita belanja</b> dua barang, lengkap dengan kuncinya.', c: '2 pena dan 1 buku Rp9.000; 1 pena dan 1 buku Rp7.000. Kunci: pena Rp2.000, buku Rp5.000.' },
      { t: 'Jelaskan <b>kapan memilih substitusi dan kapan eliminasi</b>.', c: 'Substitusi bila satu variabel sudah sendirian, misalnya y = x + 2. Eliminasi bila koefisiennya sama atau mudah disamakan.' }],
    catatan: 'Nambahi dan diferensiasi produk: kelompok memilih menggambar, menulis, atau berbicara. Kriterianya sama untuk ketiganya: benar, jelas, ada alasan. 5 menit bekerja, 2 menit bertukar karya dengan kelompok sebelah; yang memilih berbicara menyampaikannya saat bertukar. Ketuk Contoh hanya bila kelompok buntu. Karya yang belum selesai diteruskan di asrama.' },

  { tipe: 'refleksi', id: 'refleksi', waktu: 3, n: 'Tutup', p: 4, label: 'Refleksi', judul: 'Sekarang, seberapa penuh gelasmu?',
    tujuan: [{ t: 'Aku bisa menentukan penyelesaian PLDV dan menggambar grafiknya.', ulang: 'eks1' }, { t: 'Aku bisa menyelesaikan SPLDV dengan grafik, substitusi, dan eliminasi.', ulang: 'eks3' }, { t: 'Aku bisa mengubah cerita menjadi SPLDV dan menyelesaikannya.', ulang: 'eks4' }],
    tiket: 'Jelaskan kepada temanmu: <b>mengapa penyelesaian SPLDV adalah titik potong kedua garisnya?</b>',
    contoh: 'Titik pada garis pertama memenuhi persamaan pertama, titik pada garis kedua memenuhi persamaan kedua. Hanya titik potong yang terletak pada keduanya.',
    catatan: 'Penilaian diri 1 menit, penjelasan berpasangan 2 menit.' },

  { tipe: 'ingat', id: 'tiket4', waktu: 3, n: 'Tutup', p: 4, label: 'Tiket keluar', judul: 'Tiga soal penutup', hitung: true, tp: 'TP3', durasi: 150, ajakan: 'Kerjakan sendiri di selembar kertas. Hasilnya menentukan bagian yang diulang sebelum materi berikutnya.',
    soal: [{ t: 'Harga 2 buku dan 1 pulpen Rp11.000; 1 buku dan 1 pulpen Rp7.000. Harga 1 buku?', j: 'Rp4.000' }, { t: 'Kandang berisi ayam dan kambing: 15 kepala, 40 kaki. Banyak kambing?', j: '5 ekor' }, { t: 'Jumlah dua bilangan 20 dan selisihnya 6. Kedua bilangan itu?', j: '13 dan 7' }],
    catatan: TIKET_CAT },

  { tipe: 'rekap', waktu: 1, n: 'Tutup', p: 4, label: 'Rekap', judul: 'Hasil belajarmu di materi ini', catatan: 'Tutup dengan rekap. Tandai "Materi ini sudah selesai" saat mengakhiri pertemuan.' },

  /* ===== TAMBAHAN ===== */
  { tipe: 'kuis', id: 'kuis', waktu: 0, n: 'Tambahan', p: 0, label: 'Kuis', judul: 'Cek pemahamanmu', jumlah: { 1: 2, 2: 2, 3: 1 }, catatan: 'Lima soal acak dari seluruh materi, jadi dipakai sesudah pertemuan 4.' },
  { tipe: 'latihan', id: 'latihan', waktu: 0, n: 'Tambahan', p: 0, label: 'Latihan tambahan', judul: 'Soal selalu baru', levelNama: ['Satu langkah', 'Dua langkah', 'Bernalar'], catatan: 'Soal dibuat acak dengan angka berbeda dari seluruh materi.' }
];

/* BANK SOAL. tag: pldv, grafik, eliminasi, cerita. Jawaban berupa bilangan bulat. Bentuk butirnya dijelaskan di plsv/isi.js. */
/* Membuat ulang soal bila jawaban dan pengecohnya ada yang sama. */
const beda = (o, ulang) => new Set([o.jawab, ...o.salah.map(s => s[0])]).size === o.salah.length + 1 && o.salah.every(s => Number.isInteger(s[0])) ? o : ulang();
const lin = (m, c) => `y = ${m === 1 ? '' : m === -1 ? '−' : tanda(m)}x${c ? (c < 0 ? ' − ' + -c : ' + ' + c) : ''}`;
const BANK = [
  { id: 'L1-G1', tag: 'pldv', level: 1, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan nilai y pada penyelesaian PLDV bila x diketahui', gen() { const a = R(2, 5), b = R(2, 4), p = R(0, 5), y = R(1, 6), c = a * p + b * y;
    return beda({ soal: `(${p}, y) adalah penyelesaian ${pers(a, b, c)}. Nilai y adalah …`, jawab: y, label: 'y', salah: [[c - a * p, 'Belum dibagi koefisien y.'], [Number.isInteger((c + a * p) / b) ? (c + a * p) / b : c + a * p, 'Saat ' + a + 'x dipindah ke ruas kanan, tandanya menjadi minus.'], [p, 'Itu nilai x, bukan y.']], petunjuk: [`Ganti x dengan ${p}: ${a} × ${p} + ${b}y = ${c}.`, `${b}y = ${c} − ${a * p} = ${c - a * p}.`], langkah: [`${a * p} + ${b}y = ${c}`, `${b}y = ${c - a * p}`, `y = ${y}`] }, () => this.gen()); } },
  { id: 'L2-G1', tag: 'pldv', level: 2, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan titik potong grafik PLDV dengan sumbu y', gen() { const a = R(1, 6), b = P([2, 3, 4, 5, -2, -3, -4, -5]), k = P([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]), c = b * k;
    return beda({ soal: `Titik potong garis ${pers(a, b, c)} dengan sumbu y adalah (0, …).`, jawab: k, label: 'ordinat', salah: [[Number.isInteger(c / a) ? c / a : c, 'Itu cara mencari titik potong sumbu x. Untuk sumbu y, x = 0.'], [-k, 'Perhatikan tanda koefisien y saat membagi.'], [c, 'Belum dibagi koefisien y.']], petunjuk: ['Titik pada sumbu y mempunyai x = 0.', `${b < 0 ? '(' + tanda(b) + ')' : b}y = ${tanda(c)}, jadi y = ${tanda(c)} : ${b < 0 ? '(' + tanda(b) + ')' : b}.`], langkah: [`x = 0: ${tanda(b)}y = ${tanda(c)}`, `y = ${tanda(k)}`] }, () => this.gen()); } },
  { id: 'L3-G1', tag: 'pldv', level: 3, tp: 'TP1', kognitif: 'C4', tipe: 'gen', indikator: 'Menentukan banyak penyelesaian bilangan cacah PLDV', gen() { const a = R(1, 5), b = R(2, 5), c = R(10, 30); if (a === b) return this.gen();
    const sol = []; for (let x = 0; a * x <= c; x++) if ((c - a * x) % b === 0) sol.push([x, (c - a * x) / b]); const n = sol.length; if (n < 2) return this.gen();
    return beda({ soal: `Banyak pasangan (x, y) bilangan cacah yang memenuhi ${pers(a, b, c)} adalah …`, jawab: n, label: 'banyak pasangan', salah: [[n + 1, 'Ada pasangan yang tidak memenuhi ikut terhitung. Cek setiap pasangan.'], [n - 1, 'Pasangan dengan x = 0 atau y = 0 juga bilangan cacah.'], [Math.floor(c / a) + 1, 'Tidak semua nilai x menghasilkan y bilangan cacah.']], petunjuk: [`Coba x = 0, 1, 2, … sampai ${a}x lebih dari ${c}.`, `Pilih x yang membuat ${c} − ${a}x habis dibagi ${b}.`], langkah: [`Pasangannya: ${sol.map(p => `(${p[0]}, ${p[1]})`).join(', ')}`, `Banyaknya ${n}`] }, () => this.gen()); } },

  { id: 'L1-G2', tag: 'grafik', level: 1, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan penyelesaian SPLDV sederhana', gen() { const x = R(2, 9), y = R(1, 8), s = x + y, d = x - y; if (!d) return this.gen();
    return beda({ soal: `Titik potong garis x + y = ${s} dan ${pers(1, -1, d)} adalah (x, y). Nilai x adalah …`, jawab: x, label: 'x', salah: [[y, 'Itu nilai y.'], [s + d, '2x = ' + (s + d) + ', masih harus dibagi 2.'], [s, 'Itu jumlah x dan y.']], petunjuk: ['Jumlahkan kedua persamaan: y hilang.', `2x = ${s} + ${tanda(d)} = ${s + d}.`], langkah: [`2x = ${s + d}`, `x = ${x}`, `Cek: y = ${s} − ${x} = ${y}`] }, () => this.gen()); } },
  { id: 'L2-G2', tag: 'grafik', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan titik potong dua garis bentuk y = mx + c', gen() { const x = R(-3, 4), m1 = R(1, 3), m2 = R(-3, -1), c1 = R(-4, 4), y = m1 * x + c1, c2 = y - m2 * x;
    return beda({ soal: `Garis ${lin(m1, c1)} dan ${lin(m2, c2)} berpotongan di titik (p, q). Nilai q adalah …`, jawab: y, label: 'q', salah: [[x, 'Itu nilai x (p).'], [c1, 'Itu titik potong garis pertama dengan sumbu y.'], [m1 * x - c1, 'Periksa tanda saat substitusi.']], petunjuk: [`Samakan: ${m1 === 1 ? '' : m1}x ${c1 < 0 ? '− ' + -c1 : '+ ' + c1} = ${tanda(m2)}x ${c2 < 0 ? '− ' + -c2 : '+ ' + c2}.`, `Setelah x ketemu, substitusikan ke ${lin(m1, c1)}.`], langkah: [`${m1 - m2}x = ${c2 - c1}, x = ${tanda(x)}`, `q = ${m1} × ${x < 0 ? '(' + tanda(x) + ')' : x} ${c1 < 0 ? '− ' + -c1 : '+ ' + c1} = ${tanda(y)}`] }, () => this.gen()); } },
  { id: 'L3-G2', tag: 'grafik', level: 3, tp: 'TP2', kognitif: 'C4', tipe: 'gen', indikator: 'Menentukan koefisien agar dua garis sejajar', gen() { const a = R(1, 4), b = R(2, 6), m = R(2, 4), c1 = R(3, 12), c2 = R(3, 30); if (c2 === m * c1 || a === b) return this.gen();
    return beda({ soal: `Agar sistem ${a === 1 ? '' : a}x + ky = ${c1} dan ${pers(m * a, m * b, c2)} tidak mempunyai penyelesaian, nilai k adalah …`, jawab: b, label: 'k', salah: [[m * b, 'Itu koefisien y persamaan kedua. Bagi dengan ' + m + '.'], [b + m, 'Koefisien harus sebanding (dikali), bukan ditambah.'], [-b, 'Sejajar berarti perbandingan koefisien sama, termasuk tandanya.']], petunjuk: ['Tidak ada penyelesaian berarti kedua garis sejajar: koefisien x dan y sebanding.', `Koefisien x: ${m * a} = ${m} × ${a}, jadi ${m * b} = ${m} × k.`], langkah: [`Perbandingan: ${m * a} : ${a} = ${m}`, `k = ${m * b} : ${m} = ${b}`, `Konstanta ${c2} ≠ ${m} × ${c1}, jadi sejajar (bukan berimpit)`] }, () => this.gen()); } },

  { id: 'L1-G3', tag: 'eliminasi', level: 1, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan nilai y dengan eliminasi', gen() { const x = R(3, 12), y = R(1, 8), s = x + y, d = x - y; if (!d) return this.gen();
    return beda({ soal: `Diketahui x + y = ${s} dan ${pers(1, -1, d)}. Nilai y adalah …`, jawab: y, label: 'y', salah: [[x, 'Itu nilai x.'], [s - d, '2y = ' + (s - d) + ', masih harus dibagi 2.'], [Math.abs(d), 'Itu selisih x dan y.']], petunjuk: ['Kurangkan kedua persamaan: x hilang.', `2y = ${s} − ${d < 0 ? '(' + tanda(d) + ')' : d} = ${s - d}.`], langkah: [`(1) − (2): 2y = ${s - d}`, `y = ${y}`] }, () => this.gen()); } },
  { id: 'L2-G3', tag: 'eliminasi', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan nilai x dengan eliminasi (koefisien y sama)', gen() { const x = R(1, 6), y = R(1, 6), b = R(1, 4), a1 = R(2, 6), a2 = R(1, 5); if (a1 === a2) return this.gen(); const c1 = a1 * x + b * y, c2 = a2 * x + b * y;
    return beda({ soal: `Diketahui ${pers(a1, b, c1)} dan ${pers(a2, b, c2)}. Nilai x adalah …`, jawab: x, label: 'x', salah: [[y, 'Itu nilai y.'], [c1 - c2, 'Belum dibagi selisih koefisien x.'], [Number.isInteger((c1 + c2) / (a1 + a2)) ? (c1 + c2) / (a1 + a2) : c1 + c2, 'Koefisien y bertanda sama, jadi dikurangkan, bukan dijumlahkan.']], petunjuk: [`Koefisien y sama (${b}y). Kurangkan kedua persamaan.`, `${a1 - a2}x = ${c1 - c2}.`], langkah: [`(1) − (2): ${tanda(a1 - a2)}x = ${tanda(c1 - c2)}`, `x = ${x}`] }, () => this.gen()); } },
  { id: 'L3-G3', tag: 'eliminasi', level: 3, tp: 'TP2', kognitif: 'C4', tipe: 'gen', indikator: 'Menyelesaikan SPLDV dengan mengalikan kedua persamaan', gen() { const x = R(1, 6), y = R(1, 6), a1 = R(2, 5), b1 = R(2, 5), a2 = R(2, 5), b2 = P([-4, -3, -2, 2, 3, 4]); if (a1 * b2 - a2 * b1 === 0 || a1 === a2) return this.gen(); const c1 = a1 * x + b1 * y, c2 = a2 * x + b2 * y;
    return beda({ soal: `Diketahui ${pers(a1, b1, c1)} dan ${pers(a2, b2, c2)}. Nilai x adalah …`, jawab: x, label: 'x', salah: [[y, 'Itu nilai y.'], [x + y, 'Itu x + y.'], [x + 1, 'Periksa: konstanta juga harus ikut dikalikan.']], petunjuk: [`Samakan koefisien y: (1) × ${Math.abs(b2)} dan (2) × ${b1}.`, `${b2 > 0 ? 'Kurangkan' : 'Jumlahkan'} hasilnya, lalu bagi.`], langkah: [`(1) × ${Math.abs(b2)}: ${pers(a1 * Math.abs(b2), b1 * Math.abs(b2), c1 * Math.abs(b2))}`, `(2) × ${b1}: ${pers(a2 * b1, b2 * b1, c2 * b1)}`, `${tanda(a1 * Math.abs(b2) + (b2 > 0 ? -1 : 1) * a2 * b1)}x = ${tanda(c1 * Math.abs(b2) + (b2 > 0 ? -1 : 1) * c2 * b1)}, x = ${x}`] }, () => this.gen()); } },

  { id: 'L1-G4', tag: 'cerita', level: 1, tp: 'TP3', kognitif: 'C3', tipe: 'gen', indikator: 'Menyelesaikan masalah jumlah dan selisih harga', gen() { const p = R(2, 8), d = R(1, 6), b = p + d, s = b + p;
    return beda({ soal: `Harga 1 buku dan 1 pulpen Rp${s}.000. Harga buku Rp${d}.000 lebih mahal daripada pulpen. Harga 1 buku Rp… ribu.`, jawab: b, label: 'ribu rupiah', salah: [[p, 'Itu harga pulpen.'], [s + d, 'Belum dibagi 2.'], [s - d, 'Itu dua kali harga pulpen.']], petunjuk: [`x = buku, y = pulpen: x + y = ${s} dan x − y = ${d}.`, `Jumlahkan: 2x = ${s + d}.`], langkah: [`x + y = ${s}`, `x − y = ${d}`, `2x = ${s + d}, x = ${b}`] }, () => this.gen()); } },
  { id: 'L2-G4', tag: 'cerita', level: 2, tp: 'TP3', kognitif: 'C4', tipe: 'gen', indikator: 'Menyelesaikan masalah kepala dan kaki', gen() { const a = R(3, 20), g = R(2, 15), n = a + g, k = 2 * a + 4 * g;
    return beda({ soal: `Kandang berisi ayam dan kambing. Ada ${n} kepala dan ${k} kaki. Banyak kambing adalah … ekor.`, jawab: g, label: 'ekor', salah: [[a, 'Itu banyak ayam.'], [k - 2 * n, 'Itu kelebihan kakinya. Setiap kambing punya 2 kaki lebih, jadi dibagi 2.'], [Number.isInteger(k / 4) ? k / 4 : Math.round(k / 4) + 1, 'Tidak semua hewan berkaki empat.']], petunjuk: [`x = ayam, y = kambing: x + y = ${n} dan 2x + 4y = ${k}.`, `Kalikan persamaan pertama dengan 2: 2x + 2y = ${2 * n}, lalu kurangkan.`], langkah: [`2x + 4y = ${k}`, `2x + 2y = ${2 * n}`, `2y = ${k - 2 * n}, y = ${g}`] }, () => this.gen()); } },
  { id: 'L3-G4', tag: 'cerita', level: 3, tp: 'TP3', kognitif: 'C4', tipe: 'gen', indikator: 'Menentukan luas persegi panjang dari keliling dan selisih sisi', gen() { const l = R(3, 12), d = R(1, 8), p = l + d, K = 2 * (p + l);
    return beda({ soal: `Keliling persegi panjang ${K} cm dan panjangnya ${d} cm lebih dari lebarnya. Luasnya adalah … cm².`, jawab: p * l, label: 'luas', salah: [[K, 'Itu keliling, bukan luas.'], [p + l, 'Itu jumlah panjang dan lebar.'], [p * d, 'Lebar bukan selisihnya. Cari lebar dari kedua persamaan.']], petunjuk: [`p + l = ${K / 2} dan p − l = ${d}.`, `Jumlahkan: 2p = ${K / 2 + d}.`], langkah: [`2p + 2l = ${K} → p + l = ${K / 2}`, `p − l = ${d}: p = ${p}, l = ${l}`, `Luas = ${p} × ${l} = ${p * l} cm²`] }, () => this.gen()); } },

  { id: 'L1-01', level: 1, tp: 'TP1', kognitif: 'C1', tipe: 'pg', indikator: 'Mengenali persamaan linear dua variabel', soal: 'Manakah persamaan linear dua variabel?', opsi: ['2x + 3y = 7', 'x² + y = 4', '2x + 5 = 9', 'xy = 6'], kunci: 0, pembahasan: 'Dua variabel, masing-masing berpangkat satu, dan tidak dikalikan satu sama lain.' },
  { id: 'L1-02', level: 1, tp: 'TP1', kognitif: 'C2', tipe: 'bs', indikator: 'Memahami banyak penyelesaian PLDV', soal: 'Persamaan x + y = 6 mempunyai tak hingga banyak penyelesaian bilangan real.', kunci: true, pembahasan: 'Setiap titik pada garis x + y = 6 adalah penyelesaian.' },
  { id: 'L1-03', level: 1, tp: 'TP1', kognitif: 'C3', tipe: 'pg', indikator: 'Menentukan titik potong grafik dengan sumbu x', soal: 'Titik potong garis 3x + 4y = 12 dengan sumbu x adalah …', opsi: ['(4, 0)', '(0, 3)', '(3, 0)', '(12, 0)'], kunci: 0, pembahasan: 'y = 0: 3x = 12, x = 4.' },
  { id: 'L2-01', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'pg', indikator: 'Menentukan penyelesaian SPLDV', soal: 'Penyelesaian x + y = 7 dan x − y = 3 adalah …', opsi: ['(5, 2)', '(2, 5)', '(4, 3)', '(10, 4)'], kunci: 0, pembahasan: 'Dijumlahkan: 2x = 10, x = 5, y = 2.' },
  { id: 'L2-02', level: 2, tp: 'TP2', kognitif: 'C2', tipe: 'bs', indikator: 'Menentukan banyak penyelesaian SPLDV', soal: 'Sistem x + y = 3 dan 2x + 2y = 7 mempunyai tepat satu penyelesaian.', kunci: false, pembahasan: '2x + 2y = 7 sama dengan x + y = 3,5. Garisnya sejajar, jadi tidak ada penyelesaian.' },
  { id: 'L2-03', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'pg', indikator: 'Menyelesaikan SPLDV dengan substitusi', soal: 'Dari y = 2x dan x + y = 9, nilai y adalah …', opsi: ['6', '3', '9', '18'], kunci: 0, pembahasan: 'x + 2x = 9, x = 3, y = 6.' },
  { id: 'L3-01', level: 3, tp: 'TP3', kognitif: 'C4', tipe: 'pg', indikator: 'Menyelesaikan masalah harga barang', soal: 'Harga 2 pensil dan 1 penghapus Rp7.000. Harga 1 pensil dan 1 penghapus Rp4.500. Harga 1 pensil adalah …', opsi: ['Rp2.500', 'Rp2.000', 'Rp3.500', 'Rp4.500'], kunci: 0, pembahasan: 'Dikurangkan: x = 7.000 − 4.500 = 2.500.' },
  { id: 'L3-02', level: 3, tp: 'TP3', kognitif: 'C4', tipe: 'pg', indikator: 'Menyelesaikan masalah kepala dan kaki', soal: 'Kandang berisi 10 ekor ayam dan kambing dengan 28 kaki. Banyak kambing adalah …', opsi: ['4 ekor', '6 ekor', '7 ekor', '14 ekor'], kunci: 0, pembahasan: 'x + y = 10, 2x + 4y = 28. 2y = 28 − 20 = 8, y = 4.' }
];
