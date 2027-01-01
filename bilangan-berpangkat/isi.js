/* @file: bilangan-berpangkat/isi.js. Seluruh isi materi ini. Mesinnya ada di folder mesin/. */
"use strict";
/* =====================================================================
   ===================  EDIT KONTEN DI SINI  ============================
   Isi: Bilangan Berpangkat (Matematika, Kelas VIII). Mengikuti Bab 1 Buku Siswa Matematika Kelas VIII Kurikulum Merdeka.
   WAKTU: tiap pertemuan 2 JP x 35 menit = 70 menit, seluruhnya 4 pertemuan = 280 menit.
   Pertemuan 1: arti pangkat dan sifat perkalian, pembagian, perpangkatan. Pertemuan 2: pangkat nol, negatif, dan pecahan berpangkat.
   Pertemuan 3: bentuk akar. Pertemuan 4: merasionalkan penyebut dan bentuk baku.
   Slide berantai, sifatpangkat, akar, dan baku dijelaskan di mesin/pangkat.js.
   Pangkat ditulis dengan angka kecil (2³) atau <sup> untuk pangkat pecahan.
   ===================================================================== */
const CONFIG = {
  judul: 'Bilangan Berpangkat', mapel: 'Matematika', kelas: 'VIII', fase: 'D',
  guru: 'Pak Hazz', sekolah: 'MTs An-Nawawi 01 Berjan', jenjang: 'mts', model: 'discovery',
  id: 'bilangan-berpangkat', singkat: 'Bilangan Berpangkat', pertemuan: 4, jp: 2, menitJP: 35,
  tp: { TP1: 'Menjelaskan arti bilangan berpangkat dan memakai sifat perkalian, pembagian, dan perpangkatan bilangan berpangkat.', TP2: 'Menentukan nilai bilangan berpangkat nol, berpangkat negatif, dan pecahan berpangkat.', TP3: 'Mengubah pangkat pecahan ke bentuk akar, menyederhanakan, dan mengoperasikan bentuk akar.', TP4: 'Merasionalkan penyebut bentuk akar dan menuliskan bilangan sangat besar atau sangat kecil dalam bentuk baku.' },
  kbc: { cinta: ['Cinta Allah Swt. dan Rasul-Nya', 'Cinta Ilmu'], dpl: ['Penalaran kritis', 'Komunikasi'],
    integrasi: 'Jarak benda langit yang sangat jauh dan sel tubuh yang sangat kecil ditulis dengan bentuk baku; semuanya tanda kebesaran Allah bagi orang yang berpikir (QS. Ali \'Imran: 190). Kabar berantai menyebar berlipat seperti bilangan berpangkat, sehingga santri perlu memeriksa kebenaran kabar sebelum meneruskannya (tabayyun, QS. Al-Hujurat: 6).',
    nilai: { t: 'Kabar bohong diteruskan setiap orang ke 3 orang baru setiap jam. Berapa orang yang baru menerima pada jam kelima? Apa sikapmu?', contoh: 'Pada jam kelima saja 3⁵ = 243 orang. Karena menyebar berlipat, aku memeriksa kebenaran kabar dulu sebelum meneruskannya.' } }
};

const PENENTU_CAT = 'Pertanyaan penentu. 1 menit berpikir sendiri, angkat kartu bersama, hitung, buka jawaban. 80% ke atas: lanjut. 50 sampai 79%: murid saling menjelaskan alasan 2 menit, lalu soal lain. Di bawah 50%: tekan tombol Ulang. Yang dibahas adalah alasannya, bukan siapa yang salah. Tanpa kartu: jari 1 sampai 4.';
const TIKET_CAT = 'Tiga menit mengerjakan, dua menit mencocokkan. Minta murid yang benar 2 atau 3 soal mengangkat tangan, lalu ketik jumlahnya. Bila di bawah 80%, tujuan ini ditandai "perlu diulang" saat pertemuan diakhiri lewat Ruang guru.';
const JALUR_CAT = 'Diferensiasi proses: tujuan sama, titik mulai dan bantuannya berbeda. Dampingi dulu kelompok Mengisi. Tombol Petunjuk dan Jawaban bekerja per tingkat. Soal baru mengganti semua soal dengan angka lain.';
const JALUR_TUGAS = ['Boleh memakai petunjuk dan menulis perkalian berulangnya dulu. Dua benar tanpa petunjuk? Pindah ke Menambah.', 'Tulis sifat yang dipakai, lalu hitung, runtut ke bawah. Dua benar berturut-turut? Pindah ke Berbagi.', 'Selesaikan, lalu dampingi satu teman di tingkat Mengisi. Beri pertanyaan, bukan jawaban.'];
const AJAK_TIKET = 'Kerjakan sendiri di selembar kertas. Hasilnya dipakai untuk menyiapkan pertemuan berikutnya.';
const baris = t => t.split(' | ').join('<br>');

const SLIDES = [
  /* ===== PERTEMUAN 1: ARTI PANGKAT DAN SIFATNYA ===== */
  { tipe: 'judul', waktu: 3, n: 'Buka', p: 1, judul: 'Bilangan Berpangkat',
    pasang: w => { adeganLangit(w).tampil(2); w.querySelector('svg').setAttribute('preserveAspectRatio', 'xMidYMid meet'); }, sub: 'Kabar berantai di pondok, tali yang dipotong setengah, sajadah persegi, dan jarak Matahari. Bagaimana menulis bilangan yang tumbuh cepat, sangat kecil, atau sangat besar?',
    catatan: 'Materi ini empat pertemuan: sifat pangkat; pangkat nol dan negatif; bentuk akar; merasionalkan dan bentuk baku. Tekan Mulai jam saat pelajaran dimulai.' },
  { tipe: 'materi', id: 'tujuan', waktu: 2, n: 'Buka', p: 1, label: 'Tujuan', judul: 'Apa yang akan kamu capai di materi ini?', penanda: 'TP', poin: [CONFIG.tp.TP1, CONFIG.tp.TP2, CONFIG.tp.TP3, CONFIG.tp.TP4],
    catatan: 'Tujuan pembelajaran ini rumusan kerja; cocokkan dengan CP dan ATP resmi madrasah.' },

  { tipe: 'cek', id: 'cek', waktu: 6, n: 'Buka', p: 1, label: 'Cek awal', judul: 'Seberapa isi gelasmu hari ini?', gelas: 'Gelas setiap orang tidak sama penuh, dan itu wajar. Kita lihat dulu isinya, lalu kita isi bersama.',
    soal: 'Kerjakan tiga soal ini di buku, sendiri, 3 menit. Tidak dinilai.',
    butir: [{ t: 'Hitung 3 × 3 × 3 × 3.', j: '81' }, { t: 'Hitung (−2) × (−2) × (−2).', j: '−8' }, { t: 'Luas persegi bersisi 6 cm?', j: '36 cm²' }],
    jalur: ['Perkalian berulang, dengan petunjuk', 'Perkalian bilangan negatif', 'Luas persegi, lalu membantu teman'],
    catatan: 'Nomor 2 disiapkan untuk salah kaprah (−2)³ dan −2³. Nomor 3 dipakai pertemuan 3: sisi persegi adalah akar dari luasnya.' },

  { tipe: 'cerita', id: 'cerita1', waktu: 5, n: 'Niteni', p: 1, label: 'Dunia nyata', judul: 'Kabar berantai di pondok', adegan: adeganBerantai, detik: 60,
    kisah: ['Ustaz menyampaikan kabar libur maulid kepada 2 santri.', 'Setiap santri yang baru tahu meneruskan kepada 2 santri lain yang belum tahu.', 'Pada putaran ketiga, 8 santri baru mendengar kabar itu.'],
    tanya: '<b>Berapa santri yang baru tahu pada putaran ke-5? Putaran ke-10?</b> Adakah cara singkat menuliskannya?',
    catatan: 'Biarkan murid menghitung dengan menggambar dulu. Putaran ke-10 membuat gambar tidak praktis, sehingga perlu cara menulis 2 × 2 × … × 2.' },

  { tipe: 'berantai', id: 'eks1', waktu: 9, n: 'Niteni', p: 1, label: 'Eksplorasi', judul: 'Perkalian berulang menjadi pangkat',
    soal: [{ n: '1. Diteruskan ke 2', basis: 2, maks: 5, tanya: 'Setiap orang meneruskan kabar ke 2 santri baru. Berapa yang baru tahu pada setiap putaran?', a: 'Pada putaran ke-n, yang baru tahu 2 × 2 × … × 2 (n faktor) = 2<sup>n</sup>. Putaran 5: 2⁵ = 32. Angka 2 disebut <b>basis</b>, 5 disebut <b>pangkat</b> (eksponen).' },
           { n: '2. Diteruskan ke 3', basis: 3, maks: 4, tanya: 'Bagaimana bila setiap orang meneruskan ke 3 santri baru?', a: 'Putaran 4: 3⁴ = 81. Basis yang lebih besar tumbuh jauh lebih cepat.' }],
    catatan: 'Tanyakan putaran ke-10 dengan basis 2 (2¹⁰ = 1.024). Hubungkan dengan KBC: kabar bohong juga menyebar secepat ini.' },

  { tipe: 'sifatpangkat', id: 'eks1b', waktu: 12, n: 'Niteni', p: 1, label: 'Eksplorasi', judul: 'Menemukan sifat bilangan berpangkat',
    soal: [{ n: '1. Perkalian', mode: 'kali', basis: 'a', m: 3, k: 2, tanya: 'Atur kedua pangkat, lalu gabungkan kartunya. Coba paling sedikit dua pasang pangkat.', a: 'a<sup>m</sup> × a<sup>n</sup> = a<sup>m + n</sup>: banyak faktornya dijumlahkan.' },
           { n: '2. Pembagian', mode: 'bagi', basis: 'a', m: 5, k: 2, tanya: 'Pangkat atas lebih besar. Coret pasangan faktor yang sama. Coba dua pasang pangkat.', a: 'a<sup>m</sup> : a<sup>n</sup> = a<sup>m − n</sup>: faktor yang sama saling mencoret.' },
           { n: '3. Pangkat dari pangkat', mode: 'pangkat', basis: 'a', m: 2, k: 3, tanya: 'Ada beberapa kelompok yang isinya sama. Hitung semua faktornya. Coba dua pasang pangkat.', a: '(a<sup>m</sup>)<sup>n</sup> = a<sup>m × n</sup>: ada n kelompok berisi m faktor.' }],
    catatan: 'Minta murid menebak hasilnya sebelum menekan tombol. Di tab Pembagian, biarkan pangkat atas lebih besar dulu; pangkat atas yang sama atau lebih kecil dibahas pertemuan 2.' },

  { tipe: 'konsep', id: 'konsep1', waktu: 8, n: 'Niteni', p: 1, label: 'Konsep', judul: 'Arti dan sifat bilangan berpangkat',
    tab: [{ n: 'Arti', h: '<p class="formula">a<sup>n</sup> = a × a × … × a (n faktor)</p><p>a disebut basis, n disebut pangkat atau eksponen.</p>' },
          { n: 'Perkalian', h: '<p class="formula">a<sup>m</sup> × a<sup>n</sup> = a<sup>m + n</sup></p><p>Basisnya harus sama.</p>' },
          { n: 'Pembagian', h: '<p class="formula">a<sup>m</sup> : a<sup>n</sup> = a<sup>m − n</sup></p><p>a bukan 0.</p>' },
          { n: 'Perpangkatan', h: '<p class="formula">' + baris('(a<sup>m</sup>)<sup>n</sup> = a<sup>m × n</sup> | (ab)<sup>n</sup> = a<sup>n</sup>b<sup>n</sup>') + '</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>2³ = 6.</b> 2³ = 2 × 2 × 2 = 8.</li><li><b>(−2)³ sama dengan −2³.</b> Keduanya −8, tetapi (−2)⁴ = 16 sedangkan −2⁴ = −16.</li><li><b>(2a)⁴ = 2a⁴.</b> Seharusnya 2⁴a⁴ = 16a⁴.</li></ul>' }],
    catatan: 'Bahas Ayo Berpikir Kritis buku: pendapat Anton, Joni, dan Nadiva.' },

  { tipe: 'langkah', id: 'contoh1', waktu: 7, n: 'Nirokke', p: 1, label: 'Contoh', judul: 'Menyederhanakan dengan sifat pangkat',
    soal: 'Sederhanakan (2³ × 2⁵) : 2⁴, lalu hitung nilainya.',
    langkah: [['Perkalian', baris('2³ × 2⁵ = 2³⁺⁵ | = 2⁸')], ['Pembagian', baris('2⁸ : 2⁴ = 2⁸⁻⁴ | = 2⁴')], ['Nilai', baris('2⁴ = 2 × 2 × 2 × 2 | = 16')]],
    gambar: k => faktorSVG(k >= 2 ? [['2⁸', 8, '#3c8dbc', 4, '2'], ['2⁴', 4, '#e07b39', 4, '2']] : [['2³', 3, '#3c8dbc', 0, '2'], ['2⁵', 5, '#3c8dbc', 0, '2']], k >= 2 ? '8 faktor dibagi 4 faktor' : '3 faktor dan 5 faktor'),
    catatan: 'Tantang: (3²)³ × 3 : 3⁵ = 3² = 9.' },

  { tipe: 'penentu', id: 'penentu1', waktu: 5, n: 'Nirokke', p: 1, label: 'Penentu', judul: 'Sifat pangkat', tp: ['TP1'], ulang: 'eks1b',
    soal: [{ id: 'P-01', tp: 'TP1', soal: 'Bentuk sederhana a³ × a⁴ adalah …', kunci: 0, alasan: 'Perkalian dengan basis sama: pangkatnya dijumlahkan, 3 + 4 = 7.',
             opsi: [{ t: 'a⁷' }, { t: 'a¹²', s: 'Pada perkalian pangkatnya dijumlahkan, bukan dikalikan.' }, { t: '2a⁷', s: 'Basisnya tetap a; tidak ada angka 2.' }, { t: 'a¹', s: 'Pangkat dikurangkan pada pembagian.' }] },
           { id: 'P-02', tp: 'TP1', soal: 'Nilai (2³)² adalah …', kunci: 0, alasan: '(2³)² = 2⁶ = 64.',
             opsi: [{ t: '64' }, { t: '32', s: 'Itu 2⁵; pangkat dari pangkat dikalikan: 3 × 2 = 6.' }, { t: '512', s: 'Itu 2⁹; pangkatnya 3 × 2, bukan 3².' }, { t: '12', s: 'Pangkat bukan perkalian basis dengan pangkat.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur1', waktu: 8, n: 'Nirokke', p: 1, label: 'Latihan bertingkat', judul: 'Isi gelasmu dari tempatmu sekarang', durasi: 360, banyak: [2, 2, 1], tag: 'sifat', soal: 'Kerjakan soal di tingkatmu. <b>Sebutkan sifat yang kamu pakai.</b>', tugas: JALUR_TUGAS, catatan: '6 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket1', waktu: 5, n: 'Tiket', p: 1, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP1', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'Tulis 3 × 3 × 3 × 3 sebagai bilangan berpangkat, lalu hitung.', j: '3⁴ = 81' }, { t: 'Sederhanakan 2⁴ × 2³.', j: '2⁷' }, { t: 'Sederhanakan (5²)³.', j: '5⁶' }], catatan: TIKET_CAT },

  /* ===== PERTEMUAN 2: PANGKAT NOL, NEGATIF, DAN PECAHAN BERPANGKAT ===== */
  { tipe: 'ingat', id: 'ingat2', waktu: 5, n: 'Ingat', p: 2, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP1'],
    soal: [{ t: 'Sederhanakan 2³ × 2².', j: '2⁵' }, { t: 'Sederhanakan (3²)³.', j: '3⁶' }, { t: 'Sederhanakan 2⁵ : 2².', j: '2³' }, { t: 'Soal lama: hitung (−3) × (−3).', j: '9' }],
    catatan: 'Nomor 3 dipakai lagi hari ini: bagaimana bila pangkat atas sama atau lebih kecil?' },

  { tipe: 'cerita', id: 'cerita2', waktu: 6, n: 'Niteni', p: 2, label: 'Dunia nyata', judul: 'Tali yang dipotong setengah', adegan: adeganTali, detik: 60,
    kisah: ['Santri piket mendapat tali sepanjang 1 meter untuk mengikat kardus.', 'Tali dipotong menjadi dua sama panjang; satu potong dipotong lagi menjadi dua, begitu seterusnya.', 'Panjangnya menjadi 1/2 m, 1/4 m, 1/8 m, ….'],
    tanya: '<b>Bisakah 1/2, 1/4, dan 1/8 ditulis sebagai pangkat dari 2?</b> Pangkat berapa yang hasilnya 1?',
    catatan: 'Tampung jawaban murid tanpa membetulkannya dulu. Eksplorasi pola berikutnya menjawabnya.' },

  { tipe: 'sifatpangkat', id: 'eks2', waktu: 13, n: 'Niteni', p: 2, label: 'Eksplorasi', judul: 'Pangkat nol dan pangkat negatif',
    soal: [{ n: '1. Pola basis 2', mode: 'pola', basis: 2, m: 3, k: 0, tanya: 'Mulai dari 2³ = 8. Turunkan pangkatnya satu per satu. Apa yang terjadi saat pangkatnya 0 dan negatif?', a: 'Setiap pangkat turun satu, nilainya dibagi 2. Jadi 2⁰ = 1, 2⁻¹ = 1/2, 2⁻² = 1/4: <b>a<sup>0</sup> = 1</b> dan <b>a<sup>−n</sup> = 1/a<sup>n</sup></b>.' },
           { n: '2. Pola basis 3', mode: 'pola', basis: 3, m: 3, k: 0, tanya: 'Apakah polanya sama untuk basis 3?', a: '3⁰ = 1, 3⁻¹ = 1/3, 3⁻² = 1/9. Polanya sama untuk basis lain yang bukan 0.' },
           { n: '3. Pembagian', mode: 'bagi', basis: 'a', m: 3, k: 3, tanya: 'Buat pangkat atas sama dengan bawah, lalu pangkat atas lebih kecil. Coret pasangannya.', a: 'a³ : a³ = 1, dan menurut sifat pembagian a³⁻³ = a⁰. Jadi a⁰ = 1. Begitu juga a² : a⁵ = 1/a³ = a⁻³.' }],
    catatan: 'Sesuai Tabel 1.5 dan 1.6 buku. Tekankan: 2⁻³ bukan bilangan negatif, melainkan 1/8.' },

  { tipe: 'konsep', id: 'konsep2', waktu: 8, n: 'Niteni', p: 2, label: 'Konsep', judul: 'Pangkat nol, negatif, dan pecahan berpangkat',
    tab: [{ n: 'Pangkat nol', h: '<p class="formula">a<sup>0</sup> = 1, a bukan 0</p><p>Dari a<sup>n</sup> : a<sup>n</sup> = 1 = a<sup>n − n</sup>.</p>' },
          { n: 'Pangkat negatif', h: '<p class="formula">a<sup>−n</sup> = 1/a<sup>n</sup></p><p>Contoh: 5⁻² = 1/25.</p>' },
          { n: 'Pecahan berpangkat', h: '<p class="formula">' + baris('(a/b)<sup>n</sup> = a<sup>n</sup>/b<sup>n</sup> | (a/b)<sup>−n</sup> = (b/a)<sup>n</sup>') + '</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>2⁻³ = −8.</b> Pangkat negatif artinya kebalikan: 1/8.</li><li><b>5⁰ = 0.</b> 5⁰ = 1.</li><li><b>(2/3)² = 2/9.</b> Pembilang dan penyebut sama-sama dipangkatkan: 4/9.</li></ul>' }],
    catatan: 'Bila ada yang bertanya 0⁰: nilainya tidak didefinisikan di tingkat ini.' },

  { tipe: 'langkah', id: 'contoh2', waktu: 8, n: 'Nirokke', p: 2, label: 'Contoh', judul: 'Menghitung dengan pangkat negatif',
    soal: 'Hitung 5⁻² × 5³ dan (2/3)⁻².',
    langkah: [['Sifat perkalian', baris('5⁻² × 5³ = 5⁻²⁺³ | = 5¹ = 5')], ['Membalik pecahan', baris('(2/3)⁻² = (3/2)²')], ['Nilai', baris('(3/2)² = 3²/2² | = 9/4')]],
    gambar: () => faktorSVG([['5³', 3, '#3c8dbc', 2, '5'], ['5²', 2, '#e07b39', 2, '5']], '5³ : 5² = 5'),
    catatan: '5⁻² × 5³ sama dengan 5³ : 5². Gambar menunjukkan dua pasang faktor yang saling mencoret.' },

  { tipe: 'pasangkan', id: 'pasang2', waktu: 4, n: 'Nirokke', p: 2, label: 'Aktivitas', judul: 'Pasangkan bilangan dengan nilainya', instruksi: 'Ketuk satu bentuk pangkat di kiri, lalu nilainya di kanan.',
    pasangan: [{ k: '5⁰', r: '1' }, { k: '2⁻²', r: '1/4' }, { k: '(1/3)⁻¹', r: '3' }, { k: '10⁻³', r: '1/1.000' }],
    catatan: 'Minta murid menuliskan langkahnya di buku sebelum mengetuk.' },

  { tipe: 'benar-salah', id: 'bs2', waktu: 4, n: 'Nirokke', p: 2, label: 'Kuis cepat', judul: 'Benar atau salah?',
    pernyataan: [{ t: '5⁰ = 0', j: false, a: 'Bilangan bukan 0 berpangkat nol hasilnya 1.' }, { t: '2⁻³ = 1/8', j: true, a: '2⁻³ = 1/2³ = 1/8.' }, { t: '(−2)⁴ = −16', j: false, a: '(−2)⁴ = 16; pangkat genap dari bilangan negatif hasilnya positif.' }, { t: '(1/2)⁻² = 4', j: true, a: '(1/2)⁻² = 2² = 4.' }],
    catatan: 'Murid menjawab dulu di buku, baru ketuk jawaban.' },

  { tipe: 'penentu', id: 'penentu2', waktu: 5, n: 'Nirokke', p: 2, label: 'Penentu', judul: 'Pangkat nol dan negatif', tp: ['TP2'], ulang: 'eks2',
    soal: [{ id: 'P-03', tp: 'TP2', soal: 'Nilai 2⁻³ adalah …', kunci: 0, alasan: '2⁻³ = 1/2³ = 1/8.',
             opsi: [{ t: '1/8' }, { t: '−8', s: 'Pangkat negatif bukan bilangan negatif; artinya kebalikan.' }, { t: '−6', s: 'Pangkat bukan perkalian 2 × (−3).' }, { t: '1/6', s: '2³ = 8, bukan 6.' }] },
           { id: 'P-04', tp: 'TP2', soal: 'Mengapa a⁰ = 1 untuk a bukan 0?', kunci: 0, alasan: 'a³ : a³ = 1, dan menurut sifat pembagian a³ : a³ = a⁰.',
             opsi: [{ t: 'Karena aⁿ : aⁿ = 1 dan juga aⁿ : aⁿ = a⁰' }, { t: 'Karena nol dikali apa pun hasilnya nol', s: 'a⁰ bukan a × 0.' }, { t: 'Karena a⁰ sama dengan a', s: 'a¹ = a; a⁰ = 1.' }, { t: 'Hanya kesepakatan tanpa alasan', s: 'Alasannya ada, dari sifat pembagian.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur2', waktu: 12, n: 'Nirokke', p: 2, label: 'Latihan bertingkat', judul: 'Lanjutkan isi gelasmu', durasi: 600, banyak: [2, 2, 1], tag: 'nol-negatif', soal: 'Kerjakan soal di tingkatmu. <b>Pangkat negatif artinya kebalikan.</b>', tugas: JALUR_TUGAS, catatan: '10 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket2', waktu: 5, n: 'Tiket', p: 2, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP2', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'Nilai 7⁰?', j: '1' }, { t: 'Nilai 2⁻³?', j: '1/8' }, { t: 'Nilai (2/3)²?', j: '4/9' }], catatan: TIKET_CAT },

  /* ===== PERTEMUAN 3: BENTUK AKAR ===== */
  { tipe: 'ingat', id: 'ingat3', waktu: 5, n: 'Ingat', p: 3, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP2'],
    soal: [{ t: 'Nilai 5⁰?', j: '1' }, { t: 'Nilai 2⁻²?', j: '1/4' }, { t: 'Luas persegi bersisi 7?', j: '49' }, { t: 'Soal lama: sederhanakan 2⁴ × 2⁻¹.', j: '2³ = 8' }],
    catatan: 'Nomor 3 dibalik hari ini: dari luas persegi mencari sisinya.' },

  { tipe: 'cerita', id: 'cerita3', waktu: 6, n: 'Niteni', p: 3, label: 'Dunia nyata', judul: 'Sajadah persegi seluas 2 m²', adegan: adeganSajadah, detik: 60,
    kisah: ['Masjid pondok memesan sajadah besar berbentuk persegi.', 'Luas sajadah itu 2 m².', 'Penjahit perlu tahu panjang sisinya.'],
    tanya: '<b>Berapa panjang sisi sajadah?</b> Bilangan berapa yang bila dikuadratkan hasilnya 2?',
    catatan: 'Seperti saputangan Christina di buku (luas 625 cm², sisi 25 cm). Di sini sisinya √2 m, bilangan yang tidak bisa ditulis sebagai pecahan biasa.' },

  { tipe: 'akar', id: 'eks3', waktu: 13, n: 'Niteni', p: 3, label: 'Eksplorasi', judul: 'Menyederhanakan bentuk akar',
    soal: [{ n: '1. Menyederhanakan', N: [8, 12, 18, 20, 27, 50, 72], tanya: 'Pilih bilangan, lalu susun kotaknya menjadi persegi sama besar. Coba dua bilangan.', a: 'Bila N = k² × m, maka √N = k√m. Contoh: 72 = 36 × 2, jadi √72 = 6√2. Cari faktor kuadrat terbesar.' },
           { n: '2. Kuadrat sempurna', N: [16, 25, 36, 49], tanya: 'Bilangan ini tersusun menjadi satu persegi saja. Apa artinya?', a: 'Bila N kuadrat sempurna, √N bilangan bulat: √49 = 7 karena 7² = 49.' }],
    catatan: 'Tanyakan √2 (sajadah): 2 tidak bisa disusun menjadi persegi yang lebih besar dari 1 × 1, jadi √2 sudah paling sederhana, nilainya sekitar 1,41.' },

  { tipe: 'konsep', id: 'konsep3', waktu: 8, n: 'Niteni', p: 3, label: 'Konsep', judul: 'Bentuk akar',
    tab: [{ n: 'Akar dan pangkat', h: '<p class="formula">' + baris('√a = a<sup>1/2</sup> | ⁿ√a<sup>m</sup> = a<sup>m/n</sup>') + '</p><p>Contoh: 8<sup>2/3</sup> = (∛8)² = 2² = 4.</p>' },
          { n: 'Menyederhanakan', h: '<p class="formula">√(k² × m) = k√m</p><p>Contoh: √50 = √(25 × 2) = 5√2.</p>' },
          { n: 'Penjumlahan', h: '<p class="formula">a√m + b√m = (a + b)√m</p><p>Hanya bila bilangan di dalam akarnya sama.</p>' },
          { n: 'Perkalian', h: '<p class="formula">' + baris('√a × √b = √(a × b) | √m × √m = m') + '</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>√2 + √3 = √5.</b> Akar yang berbeda tidak bisa dijumlahkan langsung.</li><li><b>√(9 + 16) = 3 + 4.</b> √25 = 5, bukan 7.</li><li><b>8<sup>2/3</sup> = 8 × 2/3.</b> Penyebut pangkat adalah akarnya.</li></ul>' }],
    catatan: 'Bahas pangkat pecahan dengan Tabel 1.7 buku sebelum menyederhanakan.' },

  { tipe: 'langkah', id: 'contoh3', waktu: 8, n: 'Nirokke', p: 3, label: 'Contoh', judul: 'Menjumlahkan bentuk akar',
    soal: 'Sederhanakan √72 + √8 − √18.',
    langkah: [['Sederhanakan tiap akar', baris('√72 = √(36 × 2) = 6√2 | √8 = √(4 × 2) = 2√2 | √18 = √(9 × 2) = 3√2')], ['Akarnya sama', baris('6√2 + 2√2 − 3√2')], ['Hasil', baris('= (6 + 2 − 3)√2 | = 5√2')]],
    gambar: () => akarBlokSVG(72, '72 kotak = 2 persegi 6 × 6'),
    catatan: 'Tekankan: akar baru bisa dijumlahkan setelah disederhanakan menjadi akar yang sama.' },

  { tipe: 'pasangkan', id: 'pasang3', waktu: 4, n: 'Nirokke', p: 3, label: 'Aktivitas', judul: 'Pasangkan bentuk akar dengan bentuk sederhananya', instruksi: 'Ketuk satu bentuk di kiri, lalu bentuk sederhananya di kanan.',
    pasangan: [{ k: '√12', r: '2√3' }, { k: '√50', r: '5√2' }, { k: '4<sup>1/2</sup>', r: '2' }, { k: '27<sup>1/3</sup>', r: '3' }],
    catatan: 'Untuk 27<sup>1/3</sup>: bilangan berapa yang dipangkatkan tiga hasilnya 27?' },

  { tipe: 'benar-salah', id: 'bs3', waktu: 4, n: 'Nirokke', p: 3, label: 'Kuis cepat', judul: 'Benar atau salah?',
    pernyataan: [{ t: '√2 + √3 = √5', j: false, a: 'Bentuk akar hanya bisa dijumlahkan bila bilangan di dalam akarnya sama.' }, { t: '√18 = 3√2', j: true, a: '√18 = √(9 × 2) = 3√2.' }, { t: '√5 × √5 = 5', j: true, a: '√m × √m = m.' }, { t: '9<sup>1/2</sup> = 4,5', j: false, a: '9<sup>1/2</sup> = √9 = 3.' }],
    catatan: 'Murid menjawab dulu di buku, baru ketuk jawaban.' },

  { tipe: 'penentu', id: 'penentu3', waktu: 5, n: 'Nirokke', p: 3, label: 'Penentu', judul: 'Bentuk akar', tp: ['TP3'], ulang: 'eks3',
    soal: [{ id: 'P-05', tp: 'TP3', soal: 'Hasil √12 + √27 adalah …', kunci: 0, alasan: '√12 = 2√3 dan √27 = 3√3, jadi 5√3.',
             opsi: [{ t: '5√3' }, { t: '√39', s: 'Akar tidak bisa dijumlahkan langsung; sederhanakan dulu.' }, { t: '6√3', s: 'Koefisiennya dijumlahkan, 2 + 3, bukan dikalikan.' }, { t: '5√6', s: 'Bilangan di dalam akar tetap 3.' }] },
           { id: 'P-06', tp: 'TP3', soal: 'Bentuk pangkat dari ∛(5²) adalah …', kunci: 0, alasan: 'ⁿ√a<sup>m</sup> = a<sup>m/n</sup>, jadi 5<sup>2/3</sup>.',
             opsi: [{ t: '5<sup>2/3</sup>' }, { t: '5<sup>3/2</sup>', s: 'Pangkat di dalam menjadi pembilang, akarnya menjadi penyebut.' }, { t: '5⁶', s: 'Akar bukan perkalian pangkat.' }, { t: '5⁻¹', s: 'Pangkatnya 2 − 3? Akar tidak mengurangkan pangkat.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur3', waktu: 12, n: 'Nirokke', p: 3, label: 'Latihan bertingkat', judul: 'Lanjutkan isi gelasmu', durasi: 600, banyak: [2, 2, 1], tag: 'akar', soal: 'Kerjakan soal di tingkatmu. <b>Cari faktor kuadrat terbesar.</b>', tugas: JALUR_TUGAS, catatan: '10 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket3', waktu: 5, n: 'Tiket', p: 3, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP3', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'Sederhanakan √45.', j: '3√5' }, { t: 'Sederhanakan 2√3 + 5√3.', j: '7√3' }, { t: 'Hitung √6 × √6.', j: '6' }], catatan: TIKET_CAT },

  /* ===== PERTEMUAN 4: MERASIONALKAN PENYEBUT DAN BENTUK BAKU ===== */
  { tipe: 'ingat', id: 'ingat4', waktu: 5, n: 'Ingat', p: 4, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP3'],
    soal: [{ t: 'Sederhanakan √18.', j: '3√2' }, { t: 'Hitung √2 × √8.', j: '√16 = 4' }, { t: 'Sederhanakan 3√5 + 2√5.', j: '5√5' }, { t: 'Soal lama: nilai 10³?', j: '1.000' }],
    catatan: 'Nomor 2 dipakai untuk merasionalkan: √m × √m = m. Nomor 4 dipakai untuk bentuk baku.' },

  { tipe: 'konsep', id: 'konsep4a', waktu: 5, n: 'Niteni', p: 4, label: 'Konsep', judul: 'Merasionalkan penyebut',
    tab: [{ n: 'Arti', h: '<p>Merasionalkan penyebut berarti menjadikan penyebut pecahan bilangan rasional (tanpa tanda akar), tanpa mengubah nilainya.</p>' },
          { n: 'Penyebut √b', h: '<p class="formula">a/√b × √b/√b = a√b/b</p><p>√b/√b = 1, jadi nilainya tidak berubah.</p>' },
          { n: 'Sekawan', h: '<p class="formula">a/(b − √c) × (b + √c)/(b + √c)</p><p>Penyebutnya menjadi b² − c.</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Hanya penyebut yang dikali √b.</b> Pembilang juga harus dikali.</li><li><b>Lupa menyederhanakan.</b> 6√3/3 = 2√3.</li></ul>' }],
    catatan: 'Mulai dari ingatan nomor 2: √m × √m = m adalah kunci merasionalkan.' },

  { tipe: 'langkah', id: 'contoh4a', waktu: 6, n: 'Nirokke', p: 4, label: 'Contoh', judul: 'Merasionalkan dua penyebut',
    soal: 'Rasionalkan 6/√3 dan 4/(3 − √5).',
    langkah: [['Kalikan √3/√3', baris('6/√3 × √3/√3 = 6√3/3 | = 2√3')], ['Kalikan sekawan', baris('4/(3 − √5) × (3 + √5)/(3 + √5) | penyebut: 9 − 5 = 4')], ['Sederhanakan', baris('= 4(3 + √5)/4 | = 3 + √5')]],
    gambar: k => rumusSVG(k >= 2 ? ['4/(3 − √5)', '= 4(3 + √5)/(9 − 5)', '= 3 + √5'] : ['6/√3 × √3/√3', '= 6√3/3', '= 2√3'], 'Merasionalkan penyebut'),
    catatan: 'Penyebut sekawan dibahas singkat; bila waktu terbatas, cukup jenis a/√b.' },

  { tipe: 'cerita', id: 'cerita4', waktu: 4, n: 'Niteni', p: 4, label: 'Dunia nyata', judul: 'Jarak Matahari dari Bumi', adegan: adeganLangit, detik: 45,
    kisah: ['Saat matahari terbenam, santri mengamati Matahari dari halaman pondok.', 'Jarak Bumi ke Matahari sekitar 150.000.000 km.', 'Bilangan sebesar itu panjang ditulis dan mudah salah hitung nolnya.'],
    tanya: '<b>Bagaimana menulis 150.000.000 dengan lebih singkat?</b>',
    catatan: 'Hubungkan dengan KBC: QS. Ali \'Imran: 190, penciptaan langit dan bumi adalah tanda kebesaran Allah bagi orang yang berpikir.' },

  { tipe: 'baku', id: 'eks4', waktu: 10, n: 'Niteni', p: 4, label: 'Eksplorasi', judul: 'Menggeser koma ke bentuk baku',
    soal: [{ n: '1. Jarak Matahari', angka: '150.000.000', satuan: 'km', konteks: 'Jarak Bumi ke Matahari sekitar', tanya: 'Geser koma sampai tinggal satu angka bukan nol di depan koma. Perhatikan pangkat 10-nya.', a: '150.000.000 km = 1,5 × 10⁸ km. Koma bergeser 8 tempat ke kiri, jadi pangkatnya 8.' },
           { n: '2. Berat Bumi', angka: '6.000.000.000.000.000.000.000', satuan: 'ton', konteks: 'Berat Bumi sekitar', tanya: 'Bilangan ini ada di buku. Geser komanya dan hitung pangkatnya.', a: '6 × 10²¹ ton, karena ada 21 angka nol.' },
           { n: '3. Sel darah merah', angka: '0,000007', satuan: 'm', konteks: 'Diameter sel darah merah sekitar', tanya: 'Bilangan sangat kecil. Ke mana koma harus digeser?', a: '0,000007 m = 7 × 10⁻⁶ m. Koma bergeser 6 tempat ke kanan, jadi pangkatnya −6.' },
           { n: '4. Truk tambang', angka: '687.500', satuan: 'kg', konteks: 'Berat operasi truk tambang besar (contoh buku)', tanya: 'Bagaimana bila angkanya tidak bulat?', a: '687.500 kg = 6,875 × 10⁵ kg. Semua angka bukan nol tetap ditulis.' }],
    catatan: 'Perhatian: buku menulis berat Bumi 6 × 10¹⁸ ton, padahal bilangan yang tertulis punya 21 angka nol, jadi 6 × 10²¹ ton. Minta murid menghitung nolnya sendiri.' },

  { tipe: 'konsep', id: 'konsep4b', waktu: 5, n: 'Niteni', p: 4, label: 'Konsep', judul: 'Bentuk baku',
    tab: [{ n: 'Bentuk', h: '<p class="formula">a × 10<sup>n</sup>, dengan 1 ≤ a &lt; 10</p><p>n bilangan bulat.</p>' },
          { n: 'Bilangan besar', h: '<p>Koma digeser ke kiri; n positif. Contoh: 45.000.000 = 4,5 × 10⁷.</p>' },
          { n: 'Bilangan kecil', h: '<p>Koma digeser ke kanan; n negatif. Contoh: 0,0003 = 3 × 10⁻⁴.</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>37,5 × 10⁶ sudah bentuk baku.</b> a harus kurang dari 10: 3,75 × 10⁷.</li><li><b>Menghitung nol saja.</b> Hitung lompatan komanya.</li></ul>' }],
    catatan: 'Minta murid memeriksa jawabannya dengan mengalikan kembali: 1,5 × 10⁸ = 150.000.000.' },

  { tipe: 'langkah', id: 'contoh4b', waktu: 5, n: 'Nirokke', p: 4, label: 'Contoh', judul: 'Kecepatan cahaya',
    soal: 'Kecepatan cahaya sekitar 300.000 km per detik. Tulis dalam bentuk baku, lalu tentukan jarak yang ditempuh cahaya dalam 1 menit.',
    langkah: [['Bentuk baku', baris('300.000 = 3 × 10⁵ km/detik')], ['Satu menit = 60 detik', baris('60 × 3 × 10⁵ = 180 × 10⁵')], ['Rapikan', baris('180 × 10⁵ = 1,8 × 10² × 10⁵ | = 1,8 × 10⁷ km')]],
    gambar: () => rumusSVG(['300.000 km/detik', '= 3 × 10⁵ km/detik', '1 menit: 1,8 × 10⁷ km'], 'Kecepatan cahaya'),
    catatan: 'Tantang: berapa detik cahaya Matahari sampai ke Bumi? 1,5 × 10⁸ : (3 × 10⁵) = 500 detik (soal juara J-03).' },

  { tipe: 'penentu', id: 'penentu4', waktu: 5, n: 'Nirokke', p: 4, label: 'Penentu', judul: 'Merasionalkan dan bentuk baku', tp: ['TP4'], ulang: 'eks4',
    soal: [{ id: 'P-07', tp: 'TP4', soal: 'Bentuk rasional dari 4/√2 adalah …', kunci: 0, alasan: '4/√2 × √2/√2 = 4√2/2 = 2√2.',
             opsi: [{ t: '2√2' }, { t: '4√2', s: 'Penyebutnya menjadi 2, jadi dibagi 2.' }, { t: '√2/4', s: 'Pembilang dan penyebut tertukar.' }, { t: '8√2', s: 'Penyebut 2 membagi, bukan mengalikan.' }] },
           { id: 'P-08', tp: 'TP4', soal: 'Bentuk baku dari 37.500.000 adalah …', kunci: 0, alasan: 'Koma bergeser 7 tempat ke kiri: 3,75 × 10⁷.',
             opsi: [{ t: '3,75 × 10⁷' }, { t: '37,5 × 10⁶', s: 'Angka di depan harus kurang dari 10.' }, { t: '3,75 × 10⁶', s: 'Koma bergeser 7 tempat, bukan 6.' }, { t: '3,75 × 10⁻⁷', s: 'Bilangan besar berpangkat positif.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur4', waktu: 6, n: 'Nirokke', p: 4, label: 'Latihan bertingkat', judul: 'Lanjutkan isi gelasmu', durasi: 240, banyak: [2, 2, 1], tag: 'baku-rasional', soal: 'Kerjakan soal di tingkatmu. <b>Hitung lompatan koma satu per satu.</b>', tugas: JALUR_TUGAS, catatan: '4 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'juara', id: 'juara', waktu: 5, n: 'Nambahi', p: 4, label: 'Soal juara', judul: 'Pilih satu soal, pikirkan sampai tuntas', durasi: 240,
    aturan: 'Empat menit. Dua menit pertama tanpa petunjuk. Tulis yang sudah dicoba, termasuk yang gagal.',
    soal: [{ id: 'J-01', tp: 'TP1', judul: 'Kabar berantai bertiga', t: 'Mulai dari 1 santri, setiap 10 menit setiap orang yang baru tahu memberi tahu 3 santri baru.<br><br><b>a.</b> Berapa santri yang baru tahu pada putaran ke-4?<br><b>b.</b> Setelah berapa menit yang baru tahu sebanyak 729 santri?<br><b>c.</b> Ali menulis 3⁴ × 3² = 9⁶. Benarkah? Jelaskan.', petunjuk: ['Putaran ke-n: 3ⁿ santri.', '729 = 3 × 3 × … ; hitung berapa faktor 3.'],
             jawab: '<b>a.</b> 3⁴ = 81. <b>b.</b> 729 = 3⁶, putaran ke-6, jadi 60 menit. <b>c.</b> Salah; basisnya tetap 3: 3⁴ × 3² = 3⁶ = 729, sedangkan 9⁶ = 531.441.' },
           { id: 'J-02', tp: 'TP3', judul: 'Dua sajadah', t: 'Sajadah kecil berbentuk persegi seluas 2 m², sajadah besar seluas 8 m².<br><br><b>a.</b> Tentukan panjang sisi masing-masing dalam bentuk akar paling sederhana.<br><b>b.</b> Berapa kali sisi sajadah besar dibanding sisi sajadah kecil?<br><b>c.</b> Tentukan keliling sajadah besar.', petunjuk: ['Sisi persegi = √luas.', '√8 = √(4 × 2).'],
             jawab: '<b>a.</b> √2 m dan √8 = 2√2 m. <b>b.</b> 2√2 : √2 = 2 kali. <b>c.</b> 4 × 2√2 = 8√2 m (sekitar 11,3 m).' },
           { id: 'J-03', tp: 'TP4', judul: 'Cahaya Matahari', t: 'Jarak Bumi ke Matahari sekitar 1,5 × 10⁸ km. Kecepatan cahaya sekitar 3 × 10⁵ km per detik.<br><br><b>a.</b> Tulis jarak itu dalam bentuk biasa.<br><b>b.</b> Berapa detik cahaya Matahari sampai ke Bumi?<br><b>c.</b> Nyatakan waktu itu dalam menit dan detik.', petunjuk: ['Waktu = jarak : kecepatan.', '(1,5 : 3) × 10⁸⁻⁵.'],
             jawab: '<b>a.</b> 150.000.000 km. <b>b.</b> 0,5 × 10³ = 500 detik. <b>c.</b> 8 menit 20 detik.' }],
    catatan: 'Soal yang tidak terpakai menjadi tugas asrama.' },

  { tipe: 'karya', id: 'karya', waktu: 7, n: 'Nambahi', p: 4, label: 'Karya', judul: 'Pilih bentuk karyamu', durasi: 300,
    soal: 'Tunjukkan pemahamanmu dengan cara yang paling kamu sukai. Kelompok 3 atau 4 santri, cukup setengah halaman buku.',
    pilihan: [
      { t: 'Poster kecil <b>"Jangan tertukar"</b>: bedakan 2³ × 2² dengan (2³)².', c: '2³ × 2² = 2⁵ = 32, sedangkan (2³)² = 2⁶ = 64. Saat dikali, pangkat dijumlah. Saat dipangkatkan, pangkat dikali.' },
      { t: '<b>Satu soal</b> bentuk akar yang jawabannya 5√2, lengkap dengan kuncinya.', c: 'Sederhanakan √50. Kunci: √50 = √(25 × 2) = 5√2.' },
      { t: 'Jelaskan kepada teman <b>mengapa 5⁰ = 1</b>.', c: '5³ : 5³ = 5⁰. Bilangan yang dibagi dirinya sendiri hasilnya 1, jadi 5⁰ = 1.' }],
    catatan: 'Nambahi dan diferensiasi produk: kelompok memilih menggambar, menulis, atau berbicara. Kriterianya sama untuk ketiganya: benar, jelas, ada alasan. 5 menit bekerja, 2 menit bertukar karya dengan kelompok sebelah; yang memilih berbicara menyampaikannya saat bertukar. Ketuk Contoh hanya bila kelompok buntu. Karya yang belum selesai diteruskan di asrama.' },

  { tipe: 'refleksi', id: 'refleksi', waktu: 3, n: 'Tutup', p: 4, label: 'Refleksi', judul: 'Sekarang, seberapa penuh gelasmu?',
    tujuan: [{ t: 'Aku bisa memakai sifat perkalian, pembagian, dan perpangkatan bilangan berpangkat.', ulang: 'eks1b' }, { t: 'Aku bisa menghitung bilangan berpangkat nol dan negatif.', ulang: 'eks2' }, { t: 'Aku bisa menyederhanakan dan mengoperasikan bentuk akar.', ulang: 'eks3' }, { t: 'Aku bisa merasionalkan penyebut dan menulis bentuk baku.', ulang: 'eks4' }],
    tiket: 'Jelaskan kepada temanmu: <b>mengapa 2⁻³ bukan bilangan negatif?</b>',
    contoh: 'Setiap pangkat turun satu, nilainya dibagi 2: 2⁰ = 1, 2⁻¹ = 1/2, 2⁻² = 1/4, 2⁻³ = 1/8. Hasilnya pecahan positif yang makin kecil.',
    catatan: 'Penilaian diri 1 menit, penjelasan berpasangan 2 menit.' },

  { tipe: 'ingat', id: 'tiket4', waktu: 3, n: 'Tutup', p: 4, label: 'Tiket keluar', judul: 'Tiga soal penutup', hitung: true, tp: 'TP4', durasi: 150, ajakan: 'Kerjakan sendiri di selembar kertas. Hasilnya menentukan bagian yang diulang sebelum materi berikutnya.',
    soal: [{ t: 'Rasionalkan 5/√5.', j: '√5' }, { t: 'Bentuk baku dari 45.000.000?', j: '4,5 × 10⁷' }, { t: 'Bentuk baku dari 0,0003?', j: '3 × 10⁻⁴' }],
    catatan: TIKET_CAT },

  { tipe: 'rekap', waktu: 1, n: 'Tutup', p: 4, label: 'Rekap', judul: 'Hasil belajarmu di materi ini', catatan: 'Tutup dengan rekap. Tandai "Materi ini sudah selesai" saat mengakhiri pertemuan.' },

  /* ===== TAMBAHAN ===== */
  { tipe: 'benar-salah', id: 'bs4', waktu: 0, n: 'Tambahan', p: 0, label: 'Kuis cepat', judul: 'Benar atau salah?',
    pernyataan: [{ t: '3,7 × 10⁶ adalah bentuk baku.', j: true, a: '1 ≤ 3,7 < 10.' }, { t: '0,00052 = 5,2 × 10⁴', j: false, a: 'Bilangan kecil berpangkat negatif: 5,2 × 10⁻⁴.' }, { t: 'Bentuk rasional dari 1/√2 adalah √2/2.', j: true, a: '1/√2 × √2/√2 = √2/2.' }, { t: '42 × 10⁵ adalah bentuk baku.', j: false, a: 'Angka di depan harus kurang dari 10: 4,2 × 10⁶.' }],
    catatan: 'Murid menjawab dulu di buku, baru ketuk jawaban.' },

  { tipe: 'kuis', id: 'kuis', waktu: 0, n: 'Tambahan', p: 0, label: 'Kuis', judul: 'Cek pemahamanmu', jumlah: { 1: 2, 2: 2, 3: 1 }, catatan: 'Lima soal acak dari seluruh materi, jadi dipakai sesudah pertemuan 4.' },
  { tipe: 'latihan', id: 'latihan', waktu: 0, n: 'Tambahan', p: 0, label: 'Latihan tambahan', judul: 'Soal selalu baru', levelNama: ['Satu langkah', 'Dua langkah', 'Bernalar'], catatan: 'Soal dibuat acak dengan angka berbeda dari seluruh materi.' }
];

/* BANK SOAL. tag: sifat, nol-negatif, akar, baku-rasional. Jawaban berupa bilangan bulat positif. Bentuk butirnya dijelaskan di plsv/isi.js. */
const beda = (o, ulang) => new Set([o.jawab, ...o.salah.map(s => s[0])]).size === o.salah.length + 1 && o.salah.every(s => Number.isInteger(s[0]) && s[0] > 0) && Number.isInteger(o.jawab) && o.jawab > 0 ? o : ulang();
const rbK = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const BANK = [
  { id: 'L1-G1', tag: 'sifat', level: 1, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menyederhanakan perkalian bilangan berpangkat', gen() { const a = R(2, 7), b = R(2, 7);
    return beda({ soal: `Bentuk sederhana x${pk(a)} × x${pk(b)} adalah x pangkat … .`, jawab: a + b, label: '', salah: [[a * b, 'Pada perkalian, pangkatnya dijumlahkan, bukan dikalikan.'], [Math.abs(a - b), 'Pangkat dikurangkan pada pembagian.'], [2 * (a + b), 'Basisnya tetap x; pangkatnya cukup dijumlahkan.']], petunjuk: ['aᵐ × aⁿ = aᵐ⁺ⁿ.', `x${pk(a)} × x${pk(b)} = x${pk(a)}⁺${pk(b)}.`], langkah: [`x${pk(a)} × x${pk(b)} = x${pk(a + b)}`] }, () => this.gen()); } },
  { id: 'L2-G1', tag: 'sifat', level: 2, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menyederhanakan perpangkatan dan perkalian', gen() { const a = R(2, 5), b = R(2, 4), c = R(1, 6);
    return beda({ soal: `Bentuk sederhana (y${pk(a)})${pk(b)} × y${pk(c)} adalah y pangkat … .`, jawab: a * b + c, label: '', salah: [[a + b + c, `Pangkat dari pangkat dikalikan: (y${pk(a)})${pk(b)} = y${pk(a * b)}.`], [a * b * c, 'Pada perkalian, pangkatnya dijumlahkan.'], [a * (b + c), 'Kerjakan pangkat dari pangkat dulu, baru perkalian.']], petunjuk: ['(aᵐ)ⁿ = aᵐˣⁿ, lalu aᵐ × aⁿ = aᵐ⁺ⁿ.', `(y${pk(a)})${pk(b)} = y${pk(a * b)}.`], langkah: [`(y${pk(a)})${pk(b)} = y${pk(a * b)}`, `y${pk(a * b)} × y${pk(c)} = y${pk(a * b + c)}`] }, () => this.gen()); } },
  { id: 'L3-G1', tag: 'sifat', level: 3, tp: 'TP1', kognitif: 'C4', tipe: 'gen', indikator: 'Menghitung nilai bentuk pangkat dengan beberapa sifat', gen() { const p = P([2, 3]), e = R(1, p === 2 ? 6 : 4), a = R(2, 6), b = R(2, 6), c = a + b - e; if (c < 1 || a * b - c <= 0 || a * b - c > 14) return this.gen();
    return beda({ soal: `Nilai dari (${p}${pk(a)} × ${p}${pk(b)}) : ${p}${pk(c)} adalah …`, jawab: p ** e, label: '', salah: [[e, 'Itu pangkatnya; hitung nilainya.'], [p * e, 'Pangkat bukan perkalian basis dengan pangkat.'], [p ** (a * b - c), 'Pada perkalian, pangkatnya dijumlahkan, bukan dikalikan.']], petunjuk: ['Jumlahkan pangkat pada perkalian, kurangkan pada pembagian.', `Pangkatnya ${a} + ${b} − ${c}.`], langkah: [`${p}${pk(a)} × ${p}${pk(b)} = ${p}${pk(a + b)}`, `${p}${pk(a + b)} : ${p}${pk(c)} = ${p}${pk(e)}`, `= ${p ** e}`] }, () => this.gen()); } },

  { id: 'L1-G2', tag: 'nol-negatif', level: 1, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan nilai pangkat negatif', gen() { const b = P([2, 3, 4, 5, 10]), k = R(1, 3);
    return beda({ soal: `${b}${pk(-k)} = 1/… . Bilangan yang tepat adalah …`, jawab: b ** k, label: '', salah: [[b * k, 'Pangkat negatif tidak berarti perkalian dengan pangkat.'], [k, `Penyebutnya ${b}${pk(k)}, bukan pangkatnya.`], [b ** (k + 1), `Pangkatnya ${k}, bukan ${k + 1}.`]], petunjuk: ['a⁻ⁿ = 1/aⁿ.', `${b}${pk(-k)} = 1/${b}${pk(k)}.`], langkah: [`${b}${pk(-k)} = 1/${b}${pk(k)}`, `= 1/${rbK(b ** k)}`] }, () => this.gen()); } },
  { id: 'L2-G2', tag: 'nol-negatif', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menghitung perkalian dengan pangkat negatif', gen() { const p = P([2, 3]), m = R(3, 7), n = R(1, m - 1);
    return beda({ soal: `Nilai dari ${p}${pk(m)} × ${p}${pk(-n)} adalah …`, jawab: p ** (m - n), label: '', salah: [[p ** (m + n), `Pangkat negatif tetap dijumlahkan: ${m} + (−${n}).`], [m - n, 'Itu pangkatnya; hitung nilainya.'], [p * (m - n), 'Pangkat bukan perkalian basis dengan pangkat.']], petunjuk: ['aᵐ × aⁿ = aᵐ⁺ⁿ, berlaku juga untuk pangkat negatif.', `${m} + (−${n}) = ${m - n}.`], langkah: [`${p}${pk(m)} × ${p}${pk(-n)} = ${p}${pk(m - n)}`, `= ${p ** (m - n)}`] }, () => this.gen()); } },
  { id: 'L3-G2', tag: 'nol-negatif', level: 3, tp: 'TP2', kognitif: 'C4', tipe: 'gen', indikator: 'Menentukan nilai pecahan berpangkat negatif', gen() { const b = P([2, 3, 4, 5]), k = P([2, 3]);
    return beda({ soal: `Nilai dari (1/${b})${pk(-k)} adalah …`, jawab: b ** k, label: '', salah: [[1, 'Pangkat negatif membalik pecahan, bukan menjadikannya 1.'], [b * k, 'Pangkat bukan perkalian.'], [b ** (k - 1) === 1 ? b ** k + 1 : b ** (k - 1), 'Pangkatnya tetap sama setelah pecahan dibalik.']], petunjuk: ['(a/b)⁻ⁿ = (b/a)ⁿ.', `(1/${b})${pk(-k)} = ${b}${pk(k)}.`], langkah: [`(1/${b})${pk(-k)} = ${b}${pk(k)}`, `= ${b ** k}`] }, () => this.gen()); } },

  { id: 'L1-G3', tag: 'akar', level: 1, tp: 'TP3', kognitif: 'C3', tipe: 'gen', indikator: 'Menyederhanakan bentuk akar', gen() { const m = P([2, 3, 5, 6, 7]), k = R(2, 6), N = k * k * m;
    return beda({ soal: `√${N} = …√${m}. Bilangan yang tepat adalah …`, jawab: k, label: '', salah: [[k * k, `Itu faktor kuadratnya; akar dari ${k * k} adalah ${k}.`], [m, 'Itu bilangan yang tetap di dalam akar.'], [2 * k, `Akar dari ${k}² adalah ${k}, bukan ${2 * k}.`]], petunjuk: ['Cari faktor kuadrat terbesar.', `${N} = ${k * k} × ${m}.`], langkah: [`√${N} = √(${k * k} × ${m})`, `= ${k}√${m}`] }, () => this.gen()); } },
  { id: 'L2-G3', tag: 'akar', level: 2, tp: 'TP3', kognitif: 'C3', tipe: 'gen', indikator: 'Menjumlahkan bentuk akar', gen() { const m = P([2, 3, 5]), p = R(1, 4), q = R(2, 5); if (p === q) return this.gen();
    return beda({ soal: `√${p * p * m} + √${q * q * m} = …√${m}. Bilangan yang tepat adalah …`, jawab: p + q, label: '', salah: [[p * q, 'Pada penjumlahan, angka di depan akar dijumlahkan, bukan dikalikan.'], [p * p + q * q, 'Sederhanakan dulu, lalu jumlahkan angka di depan akar.'], [(p + q) * m, 'Bilangan di dalam akar tetap.']], petunjuk: ['Sederhanakan setiap akar.', `√${p * p * m} = ${akarTeks(p, m)}, √${q * q * m} = ${akarTeks(q, m)}.`], langkah: [`√${p * p * m} = ${akarTeks(p, m)}`, `√${q * q * m} = ${akarTeks(q, m)}`, `jumlah = ${p + q}√${m}`] }, () => this.gen()); } },
  { id: 'L3-G3', tag: 'akar', level: 3, tp: 'TP3', kognitif: 'C4', tipe: 'gen', indikator: 'Mengalikan bentuk akar', gen() { const a = R(2, 6), b = R(2, 6), m = P([2, 3, 5, 7]);
    return beda({ soal: `Hasil ${a}√${m} × ${b}√${m} adalah …`, jawab: a * b * m, label: '', salah: [[a * b, `Ingat √${m} × √${m} = ${m}.`], [a * b * m * m, `√${m} × √${m} = ${m}, bukan ${m}².`], [(a + b) * m, 'Angka di depan akar dikalikan, bukan dijumlahkan.']], petunjuk: ['Kalikan angka di depan akar, lalu akarnya.', `√${m} × √${m} = ${m}.`], langkah: [`${a} × ${b} = ${a * b}`, `√${m} × √${m} = ${m}`, `${a * b} × ${m} = ${a * b * m}`] }, () => this.gen()); } },

  { id: 'L1-G4', tag: 'baku-rasional', level: 1, tp: 'TP4', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan pangkat 10 pada bentuk baku bilangan besar', gen() { const len = P([2, 3]), d = String(R(1, 9)) + Array.from({ length: len - 1 }, () => R(1, 9)).join(''), k = R(5, 11), normal = rbK(d + '0'.repeat(k - len + 1)), mant = d[0] + ',' + d.slice(1);
    return beda({ soal: `Bentuk baku dari ${normal} adalah ${mant} × 10 pangkat … .`, jawab: k, label: '', salah: [[k + 1, 'Hitung lompatan koma sampai tinggal satu angka di depan koma.'], [k - 1, 'Hitung lompatan koma sampai tinggal satu angka di depan koma.'], [k - len + 1, 'Hitung lompatan koma, bukan hanya banyak angka nol.']], petunjuk: ['Geser koma ke kiri sampai tersisa satu angka di depan koma.', 'Banyak lompatan = pangkat 10.'], langkah: [`koma bergeser ${k} tempat ke kiri`, `${normal} = ${mant} × 10${pk(k)}`] }, () => this.gen()); } },
  { id: 'L2-G4', tag: 'baku-rasional', level: 2, tp: 'TP4', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan pangkat 10 pada bentuk baku bilangan kecil', gen() { const len = P([1, 2]), d = String(R(1, 9)) + (len === 2 ? R(1, 9) : ''), k = R(3, 8), normal = '0,' + '0'.repeat(k - 1) + d, mant = len === 2 ? d[0] + ',' + d[1] : d;
    return beda({ soal: `Bentuk baku dari ${normal} adalah ${mant} × 10 pangkat −… . Bilangan yang tepat adalah …`, jawab: k, label: '', salah: [[k - 1, 'Koma digeser sampai angka bukan nol pertama ada di depan koma.'], [k + 1, 'Hitung lompatan koma satu per satu.'], [k + 2, 'Hitung lompatan koma satu per satu.']], petunjuk: ['Geser koma ke kanan sampai angka bukan nol pertama ada di depan koma.', 'Banyak lompatan = pangkat 10 (negatif).'], langkah: [`koma bergeser ${k} tempat ke kanan`, `${normal} = ${mant} × 10${pk(-k)}`] }, () => this.gen()); } },
  { id: 'L3-G4', tag: 'baku-rasional', level: 3, tp: 'TP4', kognitif: 'C4', tipe: 'gen', indikator: 'Merasionalkan penyebut bentuk akar', gen() { const m = P([2, 3, 5, 6, 7]), c = R(1, 5), a = c * m;
    return beda({ soal: `Bentuk rasional dari ${a}/√${m} adalah …√${m}. Bilangan yang tepat adalah …`, jawab: c, label: '', salah: [[a, `Penyebutnya menjadi ${m}, jadi pembilang dibagi ${m}.`], [a * m, `Penyebut ${m} membagi, bukan mengalikan.`], [m, 'Itu bilangan di dalam akar.']], petunjuk: [`Kalikan dengan √${m}/√${m}.`, `${a}√${m}/${m}.`], langkah: [`${a}/√${m} × √${m}/√${m} = ${a}√${m}/${m}`, `= ${akarTeks(c, m)}`] }, () => this.gen()); } },

  { id: 'L1-01', level: 1, tp: 'TP1', kognitif: 'C1', tipe: 'pg', indikator: 'Mengenali basis', soal: 'Pada bilangan 5³, bilangan 5 disebut …', opsi: ['basis', 'pangkat', 'hasil', 'koefisien'], kunci: 0, pembahasan: '5 adalah basis, 3 adalah pangkat atau eksponen.' },
  { id: 'L1-02', level: 1, tp: 'TP1', kognitif: 'C2', tipe: 'bs', indikator: 'Membedakan (−a)ⁿ dan −aⁿ', soal: '(−2)⁴ = −2⁴', kunci: false, pembahasan: '(−2)⁴ = 16, sedangkan −2⁴ = −16.' },
  { id: 'L1-03', level: 1, tp: 'TP1', kognitif: 'C3', tipe: 'pg', indikator: 'Menyederhanakan perkalian bilangan berpangkat', soal: 'Bentuk sederhana 2³ × 2⁴ adalah …', opsi: ['2⁷', '2¹²', '4⁷', '4¹²'], kunci: 0, pembahasan: 'Basis sama, pangkat dijumlahkan: 2³⁺⁴ = 2⁷.' },
  { id: 'L2-01', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'pg', indikator: 'Menentukan nilai pangkat nol', soal: 'Nilai 7⁰ adalah …', opsi: ['1', '0', '7', '70'], kunci: 0, pembahasan: 'Bilangan bukan 0 berpangkat nol hasilnya 1.' },
  { id: 'L2-02', level: 2, tp: 'TP2', kognitif: 'C2', tipe: 'bs', indikator: 'Memahami pangkat negatif', soal: '3⁻² = 1/9', kunci: true, pembahasan: '3⁻² = 1/3² = 1/9.' },
  { id: 'L2-03', level: 2, tp: 'TP3', kognitif: 'C3', tipe: 'pg', indikator: 'Menyederhanakan bentuk akar', soal: 'Bentuk paling sederhana dari √50 adalah …', opsi: ['5√2', '25√2', '2√5', '10√5'], kunci: 0, pembahasan: '√50 = √(25 × 2) = 5√2.' },
  { id: 'L3-01', level: 3, tp: 'TP4', kognitif: 'C4', tipe: 'pg', indikator: 'Menulis bilangan kecil dalam bentuk baku', soal: 'Bentuk baku dari 0,000045 adalah …', opsi: ['4,5 × 10⁻⁵', '45 × 10⁻⁶', '4,5 × 10⁻⁴', '4,5 × 10⁵'], kunci: 0, pembahasan: 'Koma bergeser 5 tempat ke kanan: 4,5 × 10⁻⁵.' },
  { id: 'L3-02', level: 3, tp: 'TP4', kognitif: 'C4', tipe: 'pg', indikator: 'Merasionalkan penyebut', soal: 'Bentuk rasional dari 10/√5 adalah …', opsi: ['2√5', '10√5', '5√2', '√2'], kunci: 0, pembahasan: '10/√5 × √5/√5 = 10√5/5 = 2√5.' }
];
