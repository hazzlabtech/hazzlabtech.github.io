/* @file: materi.js
   URUTAN MATERI. Tiap kelas mengikuti daftar ini dari atas ke bawah, sesuai mapel dan tingkatnya.
   id    : sama dengan CONFIG.id di isi.js materi itu, dan jangan diubah lagi setelah dipakai
   url   : alamat slide; kosongkan ('') bila materi belum punya slide
   ringkas : satu kalimat untuk halaman depan
   tp    : tujuan pembelajaran singkat, dipakai untuk menandai "perlu diulang"
   soal  : soal pembuka. t = soal, j = jawaban, tp = nomor tujuan (mulai 0),
           sesudah = soal baru muncul setelah kelas melewati slide nomor ini */
const MATERI = [
  {
    id: 'bilangan-berpangkat', mapel: 'Matematika', tingkat: 'VIII', judul: 'Bilangan Berpangkat', url: 'bilangan-berpangkat/index.html',
    ringkas: 'Kabar berantai di pondok, kartu faktor untuk menemukan sifat pangkat, tali yang dipotong setengah, sajadah persegi, dan jarak Matahari dalam bentuk baku.',
    tp: ['Sifat bilangan berpangkat', 'Pangkat nol dan negatif', 'Bentuk akar', 'Merasionalkan dan bentuk baku'],
    soal: [
      { tp: 0, sesudah: 7, t: 'Sederhanakan a⁵ × a³.', j: 'a⁸' },
      { tp: 0, sesudah: 8, t: 'Nilai (2²)³ : 2⁴?', j: '2² = 4' },
      { tp: 1, sesudah: 15, t: 'Nilai 4⁻²?', j: '1/16' },
      { tp: 2, sesudah: 25, t: 'Sederhanakan √75.', j: '5√3' },
      { tp: 2, sesudah: 26, t: 'Sederhanakan √8 + √32.', j: '6√2' },
      { tp: 3, sesudah: 38, t: 'Bentuk baku dari 2.300.000?', j: '2,3 × 10⁶' }
    ]
  },
  {
    id: 'teorema-pythagoras', mapel: 'Matematika', tingkat: 'VIII', judul: 'Teorema Pythagoras', url: 'teorema-pythagoras/index.html',
    ringkas: 'Tali tukang di fondasi musala, persegi pada sisi segitiga siku-siku, petak taman yang diuji siku-siku, ubin dibelah diagonal, dan tangga di dinding asrama.',
    tp: ['Teorema Pythagoras', 'Kebalikan teorema dan tripel', 'Segitiga istimewa', 'Penerapan'],
    soal: [
      { tp: 0, sesudah: 6, t: 'Sisi siku-siku 9 cm dan 12 cm. Sisi miringnya?', j: '15 cm' },
      { tp: 0, sesudah: 7, t: 'Sisi miring 26 cm, sisi siku-siku 10 cm. Sisi lainnya?', j: '24 cm' },
      { tp: 1, sesudah: 15, t: 'Jenis segitiga bersisi 5, 6, 8?', j: 'Tumpul, 64 > 61' },
      { tp: 2, sesudah: 25, t: 'Diagonal persegi bersisi 12 cm?', j: '12√2 cm' },
      { tp: 2, sesudah: 26, t: '30°-60°-90°, sisi miring 18. Sisi di depan 60°?', j: '9√3' },
      { tp: 3, sesudah: 36, t: 'Tangga 17 m, kakinya 8 m dari dinding. Tinggi ujung atasnya?', j: '15 m' }
    ]
  },
  {
    id: 'plsv', mapel: 'Matematika', tingkat: 'VIII', judul: 'Persamaan Linear Satu Variabel', url: 'plsv/index.html',
    ringkas: 'Mencari isi kardus jeruk yang tertutup dengan timbangan, lalu menemukan cara menyelesaikan persamaan.',
    tp: ['Arti variabel dan penyelesaian', 'Langkah menyelesaikan persamaan', 'Soal cerita'],
    soal: [
      { tp: 0, sesudah: 6, t: 'Dua kardus jeruk yang isinya sama dan 3 jeruk lepas seimbang dengan 13 jeruk. Berapa isi satu kardus?', j: '5 jeruk, karena 2 × 5 + 3 = 13' },
      { tp: 0, sesudah: 7, t: 'Pada 4x + 7, mana koefisien dan mana konstantanya?', j: 'Koefisien 4, konstanta 7' },
      { tp: 0, sesudah: 7, t: 'Apakah x = 3 penyelesaian dari 5x − 4 = 11? Jelaskan.', j: 'Ya, karena 5 × 3 − 4 = 11' },
      { tp: 1, sesudah: 8, t: 'Neraca seimbang. Dua jeruk diambil dari piringan kiri saja. Apa yang terjadi, dan bagaimana membuatnya seimbang lagi?', j: 'Neraca miring ke kanan. Ambil juga dua jeruk dari piringan kanan.' },
      { tp: 1, sesudah: 9, t: 'Selesaikan 3x + 4 = 19.', j: 'x = 5' },
      { tp: 1, sesudah: 10, t: 'Selesaikan 6x − 5 = 2x + 7, lalu periksa jawabannya.', j: 'x = 3. Kiri: 18 − 5 = 13. Kanan: 6 + 7 = 13.' },
      { tp: 1, sesudah: 14, t: 'Selesaikan 3(x + 2) = x + 12.', j: 'x = 3' },
      { tp: 1, sesudah: 14, t: 'Benar atau salah: 4(x + 2) sama dengan 4x + 2?', j: 'Salah. 4(x + 2) = 4x + 8' },
      { tp: 2, sesudah: 20, t: 'Lima bungkus permen yang isinya sama dan 4 permen lepas berjumlah 49. Tulis persamaannya, lalu cari isi satu bungkus.', j: '5x + 4 = 49, jadi x = 9 permen' }
    ]
  },
  {
    id: 'ptlsv', mapel: 'Matematika', tingkat: 'VIII', judul: 'Pertidaksamaan Linear Satu Variabel', url: 'ptlsv/index.html',
    ringkas: 'Rambu kecepatan di jalan tol, garis bilangan dengan bulatan penuh dan kosong, tanda yang berbalik saat dikali negatif, dan belanja di koperasi pondok.',
    tp: ['Model dan garis bilangan', 'Sifat dan menyelesaikan', 'Masalah sehari-hari'],
    soal: [
      { tp: 0, sesudah: 6, t: 'Model "nilai paling sedikit 70"?', j: 'n ≥ 70' },
      { tp: 0, sesudah: 7, t: 'Garis bilangan ● di −2, arah kiri?', j: 'x ≤ −2' },
      { tp: 1, sesudah: 15, t: 'Selesaikan −2x > 8.', j: 'x < −4' },
      { tp: 1, sesudah: 17, t: 'Selesaikan 3x + 2 ≤ x + 10.', j: 'x ≤ 4' },
      { tp: 2, sesudah: 25, t: 'Uang Rp20.000, buku Rp3.000 per buah. Paling banyak?', j: '6 buku' },
      { tp: 2, sesudah: 26, t: 'Lift 400 kg, petugas 60 kg, kardus 25 kg. Kardus paling banyak?', j: '13 kardus' }
    ]
  },
  {
    id: 'relasi', mapel: 'Matematika', tingkat: 'VIII', judul: 'Relasi', url: 'relasi/index.html',
    ringkas: 'Santri dan kamarnya, bilangan dan faktornya: menuliskan hubungan dua himpunan dengan panah, pasangan, dan titik.',
    tp: ['Himpunan dan arti relasi', 'Tiga cara menyajikan relasi', 'Soal cerita'],
    soal: [
      { tp: 0, sesudah: 7, t: 'Apakah "makanan yang enak" sebuah himpunan? Jelaskan.', j: 'Bukan, karena enak tidak punya batas yang jelas.' },
      { tp: 0, sesudah: 8, t: 'Daftarlah anggota {x | 2 ≤ x < 7, x bilangan asli}.', j: '{2, 3, 4, 5, 6}' },
      { tp: 0, sesudah: 10, t: 'Himpunan huruf pada kata "pesantren". Berapa banyak anggotanya?', j: '7, yaitu p, e, s, a, n, t, r' },
      { tp: 0, sesudah: 16, t: 'A = {2, 3}, B = {4, 9}. Relasi dari A ke B "akar kuadrat dari". Sebutkan panahnya.', j: '2 → 4 dan 3 → 9' },
      { tp: 0, sesudah: 16, t: 'Apa beda kodomain dan range?', j: 'Kodomain: seluruh himpunan B. Range: anggota B yang mendapat pasangan.' },
      { tp: 1, sesudah: 25, t: 'A = {1, 3}, B = {2, 4}. Relasi "kurang dari". Tulis himpunan pasangan berurutannya.', j: '{(1, 2), (1, 4), (3, 4)}' },
      { tp: 1, sesudah: 25, t: 'Mengapa (3, 6) tidak sama dengan (6, 3)?', j: 'Yang pertama anggota A dan yang kedua anggota B, jadi urutannya tidak boleh ditukar.' },
      { tp: 1, sesudah: 34, t: 'Titik (2, 1), (2, 4), (3, 4) menyajikan sebuah relasi. Sebutkan range-nya.', j: '{1, 4}' },
      { tp: 1, sesudah: 34, t: 'Pada diagram Cartesius, apa arti tiga titik yang berjajar tegak?', j: 'Satu anggota A punya tiga pasangan.' },
      { tp: 2, sesudah: 43, t: 'Ali piket Senin dan Rabu, Umar piket Rabu. Tulis relasi "piket pada hari" sebagai himpunan pasangan.', j: '{(Ali, Senin), (Ali, Rabu), (Umar, Rabu)}' }
    ]
  },
  {
    id: 'fungsi', mapel: 'Matematika', tingkat: 'VIII', judul: 'Fungsi', url: 'fungsi/index.html',
    ringkas: 'Kunci sandi yang baik, santri dan kamarnya: relasi yang memasangkan setiap anggota dengan tepat satu pasangan.',
    tp: ['Fungsi atau bukan', 'Range dan banyak fungsi', 'Rumus, tabel, dan grafik'],
    soal: [
      { tp: 0, sesudah: 6, t: 'Apa syarat sebuah relasi disebut fungsi?', j: 'Setiap anggota daerah asal punya tepat satu pasangan.' },
      { tp: 0, sesudah: 8, t: '{(1, a), (2, a), (3, b)} dari {1, 2, 3} ke {a, b}. Fungsi atau bukan?', j: 'Fungsi' },
      { tp: 0, sesudah: 8, t: 'Mengapa relasi "setiap kamar → penghuninya" bukan fungsi?', j: 'Satu kamar punya beberapa penghuni.' },
      { tp: 0, sesudah: 15, t: 'Titik (1, 2), (2, 2), (2, 3). Fungsi dari {1, 2}? Jelaskan.', j: 'Bukan, di atas angka 2 ada dua titik.' },
      { tp: 1, sesudah: 15, t: 'f = {(1, 4), (2, 6), (3, 4)} ke B = {4, 5, 6, 7}. Tentukan range-nya.', j: '{4, 6}' },
      { tp: 1, sesudah: 25, t: 'n(A) = 2 dan n(B) = 4. Ada berapa fungsi dari A ke B?', j: '4² = 16' },
      { tp: 1, sesudah: 25, t: 'Mengapa banyak fungsi dari A ke B bisa berbeda dengan dari B ke A?', j: 'Karena yang dipangkatkan dan pangkatnya tertukar, misalnya 2³ = 8 tetapi 3² = 9.' },
      { tp: 2, sesudah: 34, t: 'f(x) = 4x − 1. Tentukan f(3).', j: '11' },
      { tp: 2, sesudah: 36, t: 'Tabel x = 1, 2, 3 dan f(x) = 3, 5, 7. Tentukan rumusnya.', j: 'f(x) = 2x + 1' }
    ]
  },
  {
    id: 'nilai-fungsi', mapel: 'Matematika', tingkat: 'VIII', judul: 'Nilai Fungsi dan Grafik', url: 'nilai-fungsi/index.html',
    ringkas: 'Isi tandon setelah 25 menit tanpa menunggu: menghitung nilai fungsi, menggambar grafiknya, dan menemukan rumusnya.',
    tp: ['Nilai fungsi', 'Grafik fungsi', 'Rumus dari dua nilai'],
    soal: [
      { tp: 0, sesudah: 6, t: 'f(x) = 3x + 5. Tentukan f(10).', j: '35' },
      { tp: 0, sesudah: 7, t: 'f(x) = 4x − 3. Tentukan f(−2).', j: '−11' },
      { tp: 0, sesudah: 8, t: 'f(x) = 2x − 5 dan f(a) = 7. Tentukan a.', j: 'a = 6' },
      { tp: 1, sesudah: 15, t: 'Di titik mana grafik f(x) = 2x − 1 memotong sumbu y?', j: '(0, −1)' },
      { tp: 1, sesudah: 16, t: 'Mengapa grafik fungsi dengan domain {0, 1, 2, 3} tidak dihubungkan?', j: 'Tidak ada anggota domain di antara bilangan-bilangan itu.' },
      { tp: 1, sesudah: 17, t: 'Apakah titik (3, 5) terletak pada grafik f(x) = 2x − 1?', j: 'Ya, f(3) = 5.' },
      { tp: 2, sesudah: 25, t: 'f(1) = 3 dan f(3) = 7 untuk fungsi linear f. Tentukan a.', j: 'a = 2' },
      { tp: 2, sesudah: 26, t: 'f(x) = 3x + b dan f(2) = 5. Tentukan b.', j: 'b = −1' }
    ]
  },
  {
    id: 'korespondensi', mapel: 'Matematika', tingkat: 'VIII', judul: 'Korespondensi Satu-satu', url: 'korespondensi/index.html',
    ringkas: 'Setiap santri satu lemari, setiap lemari satu pemilik: fungsi yang rapi dari dua arah, dan cara menghitung banyaknya.',
    tp: ['Pengertian korespondensi', 'Banyak korespondensi'],
    soal: [
      { tp: 0, sesudah: 6, t: 'Apa dua syarat korespondensi satu-satu dari A ke B?', j: 'Setiap anggota A tepat satu pasangan, dan setiap anggota B tepat satu pasangan.' },
      { tp: 0, sesudah: 7, t: 'Mengapa relasi santri ke kamar bukan korespondensi satu-satu?', j: 'Satu kamar dihuni beberapa santri.' },
      { tp: 0, sesudah: 8, t: '{(1, p), (2, q), (3, p)} dari {1, 2, 3} ke {p, q, r}. Korespondensi satu-satu atau bukan?', j: 'Bukan, p dipakai dua kali.' },
      { tp: 1, sesudah: 14, t: 'Hitung 5!.', j: '120' },
      { tp: 1, sesudah: 15, t: 'n(A) = n(B) = 4. Berapa banyak korespondensi satu-satu dari A ke B?', j: '24' },
      { tp: 1, sesudah: 16, t: 'Mengapa banyak korespondensi satu-satu dari {a, b, c} ke {1, 2} adalah 0?', j: 'Banyak anggotanya tidak sama.' }
    ]
  },
  {
    id: 'grafik-garis', mapel: 'Matematika', tingkat: 'VIII', judul: 'Grafik Persamaan Garis Lurus', url: 'grafik-garis/index.html',
    ringkas: 'Nilai motor pondok turun Rp2 juta setiap tahun: titik-titik penyelesaian, titik potong sumbu, dan peran m dan c.',
    tp: ['Persamaan dan titiknya', 'Titik potong sumbu', 'Peran m dan c'],
    soal: [
      { tp: 0, sesudah: 6, t: 'Apakah titik (2, 3) terletak pada garis 4x − y = 5?', j: 'Ya, 8 − 3 = 5' },
      { tp: 0, sesudah: 7, t: 'Mengapa xy = 6 bukan persamaan garis lurus?', j: 'x dan y dikalikan.' },
      { tp: 1, sesudah: 14, t: 'Tentukan titik potong garis 2x + 3y = 6 dengan sumbu x.', j: '(3, 0)' },
      { tp: 1, sesudah: 15, t: 'Tentukan titik potong garis 2x + 3y = 6 dengan sumbu y.', j: '(0, 2)' },
      { tp: 2, sesudah: 25, t: 'Di titik mana garis y = 3x − 4 memotong sumbu y?', j: '(0, −4)' },
      { tp: 2, sesudah: 26, t: 'Garis mana yang lebih curam: y = 2x atau y = 5x?', j: 'y = 5x' }
    ]
  },
  {
    id: 'kemiringan', mapel: 'Matematika', tingkat: 'VIII', judul: 'Kemiringan Garis (Gradien)', url: 'kemiringan/index.html',
    ringkas: 'Seberapa curam jalur kursi roda ke aula? Kemiringan sebagai naik : mendatar, dari dua titik, dari persamaan, serta garis sejajar dan tegak lurus.',
    tp: ['Naik : mendatar', 'Kemiringan dua titik', 'Sejajar dan tegak lurus'],
    soal: [
      { tp: 0, sesudah: 5, t: 'Tangga naik 120 cm dan mendatar 40 cm. Berapa kemiringannya?', j: '3' },
      { tp: 0, sesudah: 6, t: 'Mana yang lebih curam: naik 1 m mendatar 5 m, atau naik 2 m mendatar 8 m?', j: 'Naik 2 m mendatar 8 m (0,25 lawan 0,2)' },
      { tp: 1, sesudah: 13, t: 'Tentukan kemiringan garis melalui (1, 3) dan (4, 9).', j: '2' },
      { tp: 1, sesudah: 14, t: 'Berapa kemiringan garis melalui (2, 1) dan (2, 5)?', j: 'Tak terdefinisi (garis tegak)' },
      { tp: 2, sesudah: 23, t: 'Tentukan gradien garis 4x + 2y = 10.', j: '−2' },
      { tp: 2, sesudah: 24, t: 'Garis bergradien 3. Berapa gradien garis yang tegak lurus dengannya?', j: '−⅓' }
    ]
  },
  {
    id: 'persamaan-garis', mapel: 'Matematika', tingkat: 'VIII', judul: 'Persamaan Garis Lurus', url: 'persamaan-garis/index.html',
    ringkas: 'Buku tabungan yang sobek: persamaan garis dari satu titik dan gradien, dari dua titik, garis sejajar dan tegak lurus, bentuk lain, dan soal cerita.',
    tp: ['Satu titik dan gradien', 'Dua titik', 'Sejajar, tegak lurus, bentuk lain', 'Soal cerita'],
    soal: [
      { tp: 0, sesudah: 5, t: 'Tentukan persamaan garis melalui (2, 5) dengan gradien 3.', j: 'y = 3x − 1' },
      { tp: 0, sesudah: 6, t: 'Tulis y − 4 = 2(x + 1) dalam bentuk y = mx + c.', j: 'y = 2x + 6' },
      { tp: 1, sesudah: 13, t: 'Tentukan persamaan garis melalui (1, −5) dan (−2, 4).', j: 'y = −3x − 2' },
      { tp: 1, sesudah: 14, t: 'Tentukan persamaan garis melalui (3, 1) dan (3, 6).', j: 'x = 3' },
      { tp: 2, sesudah: 23, t: 'Tentukan persamaan garis melalui (1, 4) yang sejajar y = 2x − 3.', j: 'y = 2x + 2' },
      { tp: 2, sesudah: 24, t: 'Tulis y = −½x + 5 dalam bentuk ax + by = c.', j: 'x + 2y = 10' },
      { tp: 3, sesudah: 33, t: 'Lilin setinggi 9 cm memendek 2 cm tiap jam. Tulis persamaannya.', j: 'y = −2x + 9' },
      { tp: 3, sesudah: 34, t: 'Pada y = 5x + 50 (tabungan, ribu rupiah), apa arti 50?', j: 'Saldo awal Rp50 ribu' }
    ]
  },
  {
    id: 'pemusatan-data', mapel: 'Matematika', tingkat: 'VIII', judul: 'Pemusatan Data', url: 'pemusatan-data/index.html',
    ringkas: 'Sandal koperasi, barisan upacara, dan bank sampah pondok: modus, median, rata-rata sebagai titik seimbang, dan memilih ukuran yang tepat.',
    tp: ['Modus', 'Median', 'Rata-rata', 'Memilih ukuran dan soal cerita'],
    soal: [
      { tp: 0, sesudah: 5, t: 'Tentukan modus data 4, 6, 6, 7, 6, 4.', j: '6' },
      { tp: 0, sesudah: 6, t: 'Mengapa koperasi memakai modus untuk memesan sandal?', j: 'Ukuran rata-rata bisa pecahan dan tidak dijual; modus menunjukkan ukuran yang paling banyak.' },
      { tp: 1, sesudah: 14, t: 'Tentukan median data 9, 3, 7, 5, 11.', j: '7' },
      { tp: 1, sesudah: 15, t: 'Tentukan median data 2, 8, 4, 10.', j: '6' },
      { tp: 2, sesudah: 24, t: 'Tentukan rata-rata data 4, 7, 3, 8, 8.', j: '6' },
      { tp: 2, sesudah: 25, t: 'Nilai 6 (2 siswa) dan 9 (3 siswa). Berapa rata-ratanya?', j: '7,8' },
      { tp: 3, sesudah: 33, t: 'Rata-rata 5 data adalah 8. Berapa jumlah kelima data?', j: '40' },
      { tp: 3, sesudah: 34, t: 'Ada satu data yang sangat besar. Ukuran mana yang lebih mewakili?', j: 'Median' }
    ]
  },
  {
    id: 'penyebaran-data', mapel: 'Matematika', tingkat: 'VIII', judul: 'Penyebaran Data', url: 'penyebaran-data/index.html',
    ringkas: 'Dua penjual gorengan dengan rata-rata sama, empat regu lari, dan produksi beras Indonesia: jangkauan, kuartil, jangkauan kuartil, dan simpangan kuartil.',
    tp: ['Jangkauan', 'Kuartil', 'Jangkauan kuartil dan simpangan kuartil'],
    soal: [
      { tp: 0, sesudah: 5, t: 'Tentukan jangkauan data 14, 9, 21, 17, 12.', j: '12' },
      { tp: 0, sesudah: 6, t: 'Rata-rata dua kelompok sama. Jangkauan A 4, jangkauan B 40. Mana yang lebih seragam?', j: 'Kelompok A' },
      { tp: 1, sesudah: 14, t: 'Tentukan Q1, Q2, Q3 data 1, 2, 3, 4, 5, 6, 7, 8.', j: '2,5; 4,5; 6,5' },
      { tp: 1, sesudah: 15, t: 'Tentukan Q1, Q2, Q3 data 2, 4, 5, 6, 7, 8, 9.', j: '4; 6; 8' },
      { tp: 2, sesudah: 23, t: 'Q1 = 30 dan Q3 = 44. Tentukan jangkauan kuartil dan simpangan kuartil.', j: '14 dan 7' },
      { tp: 2, sesudah: 24, t: 'Mengapa jangkauan kuartil tidak terpengaruh satu data ekstrem?', j: 'Jangkauan kuartil hanya memakai Q1 dan Q3, bukan data terbesar dan terkecil.' }
    ]
  },
  {
    id: 'spldv', mapel: 'Matematika', tingkat: 'IX', judul: 'Sistem Persamaan Linear Dua Variabel', url: 'spldv/index.html',
    ringkas: 'Belanja pas di koperasi santri, nota tanpa label harga, titik potong dua garis, eliminasi dengan menjumlah dan mengurangkan persamaan, dan kandang berisi ayam dan kambing.',
    tp: ['PLDV dan grafiknya', 'Metode grafik, substitusi, eliminasi', 'Soal cerita SPLDV'],
    soal: [
      { tp: 0, sesudah: 5, t: 'Apakah (4, 1) penyelesaian 2x + 3y = 11?', j: 'Ya, 8 + 3 = 11' },
      { tp: 0, sesudah: 6, t: 'Titik potong 5x + 2y = 10 dengan sumbu x dan sumbu y?', j: '(2, 0) dan (0, 5)' },
      { tp: 1, sesudah: 15, t: 'Penyelesaian x + y = 6 dan 2x + y = 10?', j: '(4, 2)' },
      { tp: 1, sesudah: 25, t: 'Selesaikan 3x + 2y = 12 dan x + 2y = 8.', j: '(2, 3)' },
      { tp: 2, sesudah: 35, t: 'Harga 3 buku dan 2 pulpen Rp17.000; 1 buku dan 2 pulpen Rp11.000. Harga 1 buku?', j: 'Rp3.000' },
      { tp: 2, sesudah: 36, t: 'Kandang ayam dan kambing: 30 kepala, 80 kaki. Banyak kambing?', j: '10 ekor' }
    ]
  },
  {
    id: 'ruang-datar', mapel: 'Matematika', tingkat: 'IX', judul: 'Bangun Ruang Sisi Datar', url: 'ruang-datar/index.html',
    ringkas: 'Kemasan di koperasi, pola yang bisa dilipat menjadi kubus, kertas sampul kotak amal masjid, kubus satuan, kolam ikan pondok, dan kotak kurma berbentuk limas.',
    tp: ['Jenis, unsur, dan jaring-jaring', 'Luas permukaan', 'Volume dan perubahan skala'],
    soal: [
      { tp: 0, sesudah: 5, t: 'Banyak sisi, rusuk, dan titik sudut limas segi enam?', j: '7 sisi, 12 rusuk, 7 titik sudut' },
      { tp: 0, sesudah: 6, t: 'Apakah 6 persegi yang tersusun 2 × 3 bisa dilipat menjadi kubus?', j: 'Tidak, ada blok 2 × 2' },
      { tp: 1, sesudah: 14, t: 'Luas permukaan balok 8 × 3 × 2 cm?', j: '92 cm²' },
      { tp: 1, sesudah: 23, t: 'Luas permukaan limas persegi dengan sisi 4 cm dan tinggi sisi tegak 6 cm?', j: '64 cm²' },
      { tp: 2, sesudah: 26, t: 'Volume prisma dengan luas alas 15 cm² dan tinggi 8 cm?', j: '120 cm³' },
      { tp: 2, sesudah: 35, t: 'Volume limas persegi dengan sisi 6 cm dan tinggi 10 cm?', j: '120 cm³' }
    ]
  },
  {
    id: 'lingkaran', mapel: 'Matematika', tingkat: 'IX', judul: 'Lingkaran', url: 'lingkaran/index.html',
    ringkas: 'Roda gerobak piket, menggelindingkan benda untuk menemukan π, taman bundar masjid, juring yang disusun menjadi jajar genjang, dan kue bolu maulid yang dibagi adil.',
    tp: ['Unsur dan keliling', 'Luas lingkaran', 'Panjang busur dan luas juring'],
    soal: [
      { tp: 0, sesudah: 6, t: 'Keliling lingkaran berjari-jari 35 cm (π = 22/7)?', j: '220 cm' },
      { tp: 0, sesudah: 7, t: 'Roda berdiameter 14 cm berputar 25 kali. Berapa cm jaraknya?', j: '1.100 cm' },
      { tp: 1, sesudah: 15, t: 'Luas lingkaran berdiameter 42 cm (π = 22/7)?', j: '1.386 cm²' },
      { tp: 1, sesudah: 16, t: 'Luas lingkaran berjari-jari 20 cm (π = 3,14)?', j: '1.256 cm²' },
      { tp: 2, sesudah: 25, t: 'Panjang busur 120° pada lingkaran berjari-jari 21 cm?', j: '44 cm' },
      { tp: 2, sesudah: 26, t: 'Luas juring 72° pada lingkaran berjari-jari 10 cm (π = 3,14)?', j: '62,8 cm²' }
    ]
  },
  {
    id: 'ruang-lengkung', mapel: 'Matematika', tingkat: 'IX', judul: 'Bangun Ruang Sisi Lengkung', url: 'ruang-lengkung/index.html',
    ringkas: 'Mengecat beduk, membuka kaleng menjadi jaring-jaring, menuang air dari kerucut ke tabung, tumpeng syukuran, tandon asrama, dan kubah masjid.',
    tp: ['Tabung', 'Kerucut', 'Bola dan bangun gabungan'],
    soal: [
      { tp: 0, sesudah: 6, t: 'Luas permukaan tabung r = 7 cm, t = 10 cm (π = 22/7)?', j: '748 cm²' },
      { tp: 0, sesudah: 14, t: 'Volume tabung r = 7 cm, t = 20 cm (π = 22/7)?', j: '3.080 cm³' },
      { tp: 1, sesudah: 25, t: 'Garis pelukis kerucut r = 9 cm, t = 12 cm?', j: '15 cm' },
      { tp: 1, sesudah: 26, t: 'Volume kerucut r = 6 cm, t = 5 cm, dalam π?', j: '60π cm³' },
      { tp: 2, sesudah: 36, t: 'Luas permukaan bola r = 5 cm, dalam π?', j: '100π cm²' },
      { tp: 2, sesudah: 37, t: 'Volume bola r = 3 cm, dalam π?', j: '36π cm³' }
    ]
  },
  {
    id: 'translasi', mapel: 'Matematika', tingkat: 'IX', judul: 'Translasi (Pergeseran)', url: 'translasi/index.html',
    ringkas: 'Memindahkan titik, garis, dan bangun datar pada bidang Kartesius, mulai dari lemari yang digeser di lantai kelas.',
    tp: ['Bayangan titik', 'Bayangan garis dan bangun datar', 'Soal cerita'],
    soal: [
      { tp: 0, sesudah: 6, t: 'Titik A(2, 5) ditranslasi oleh T(3, −1). Tentukan A′.', j: 'A′(5, 4)' },
      { tp: 0, sesudah: 6, t: 'Titik P(−4, 1) ditranslasi oleh T(6, 2). Tentukan P′.', j: 'P′(2, 3)' },
      { tp: 0, sesudah: 6, t: 'T(−2, 5) menggeser titik ke arah mana, dan berapa satuan?', j: '2 satuan ke kiri dan 5 satuan ke atas' },
      { tp: 0, sesudah: 7, t: 'Apa beda objek dan bayangan pada translasi?', j: 'Objek: sebelum digeser. Bayangan: hasil setelah digeser.' },
      { tp: 1, sesudah: 8, t: 'Sebuah segitiga digeser. Apa yang berubah, dan apa yang tetap?', j: 'Letaknya berubah. Bentuk, ukuran, dan arah hadapnya tetap.' },
      { tp: 0, sesudah: 9, t: 'B(1, 4) berpindah ke B′(−2, 6). Tentukan translasinya.', j: 'T(−3, 2)' },
      { tp: 0, sesudah: 9, t: 'C′(5, 0) adalah bayangan titik C oleh T(2, −3). Tentukan C.', j: 'C(3, 3)' },
      { tp: 2, sesudah: 9, t: 'Pada sebuah denah, Ali berjalan dari (−2, 3) ke (4, −1). Tulis perpindahannya sebagai translasi.', j: 'T(6, −4)' },
      { tp: 1, sesudah: 10, t: 'Segitiga K(0, 0), L(4, 0), M(0, 3) ditranslasi oleh T(−1, 2). Tentukan bayangannya.', j: 'K′(−1, 2), L′(3, 2), M′(−1, 5)' },
      { tp: 1, sesudah: 14, t: 'Untuk menggambar bayangan sebuah garis, paling sedikit berapa titik yang perlu digeser?', j: 'Dua titik' }
    ]
  },
  {
    id: 'refleksi', mapel: 'Matematika', tingkat: 'IX', judul: 'Refleksi (Pencerminan)', url: 'refleksi/index.html',
    ringkas: 'Bayangan menara di kolam pondok, lalu cermin sumbu x, sumbu y, titik asal, garis y = x, dan garis y = −x pada bidang Kartesius.',
    tp: ['Sumbu dan titik asal', 'Garis y = x dan y = −x, sifat refleksi', 'Masalah refleksi'],
    soal: [
      { tp: 0, sesudah: 5, t: 'Bayangan (4, −3) terhadap sumbu x?', j: '(4, 3)' },
      { tp: 0, sesudah: 5, t: 'Bayangan (−2, 5) terhadap sumbu y?', j: '(2, 5)' },
      { tp: 0, sesudah: 6, t: 'Bayangan (3, 1) terhadap titik asal?', j: '(−3, −1)' },
      { tp: 1, sesudah: 13, t: 'Bayangan (6, −2) terhadap garis y = x?', j: '(−2, 6)' },
      { tp: 1, sesudah: 14, t: 'Bayangan (1, 4) terhadap garis y = −x?', j: '(−4, −1)' },
      { tp: 2, sesudah: 14, t: 'Titik (5, 2) menjadi (5, −2). Cerminnya?', j: 'sumbu x' }
    ]
  },
  {
    id: 'rotasi', mapel: 'Matematika', tingkat: 'IX', judul: 'Rotasi (Perputaran)', url: 'rotasi/index.html',
    ringkas: 'Jarum jam dinding masjid, lalu rotasi 90°, 180°, dan 270° dengan pusat O, sifat rotasi, dan menentukan sudut putar pada bidang Kartesius.',
    tp: ['Rotasi 90° dan 180° pusat O', 'Rotasi 270° dan sifat rotasi', 'Masalah rotasi'],
    soal: [
      { tp: 0, sesudah: 5, t: 'Bayangan (2, 5) oleh rotasi 90° berlawanan arah jarum jam, pusat O?', j: '(−5, 2)' },
      { tp: 0, sesudah: 5, t: 'Bayangan (4, −3) oleh rotasi 90° searah jarum jam, pusat O?', j: '(−3, −4)' },
      { tp: 0, sesudah: 6, t: 'Bayangan (−1, 6) oleh rotasi 180°, pusat O?', j: '(1, −6)' },
      { tp: 1, sesudah: 13, t: 'Bayangan (3, 4) oleh rotasi 270° berlawanan arah jarum jam, pusat O?', j: '(4, −3)' },
      { tp: 1, sesudah: 14, t: 'Segitiga diputar 180°. Apakah urutan titiknya berbalik arah?', j: 'Tidak. Rotasi menjaga arah urutan titik.' },
      { tp: 2, sesudah: 14, t: 'Titik (1, 5) menjadi (−5, 1). Sudut putarnya?', j: '90° berlawanan arah jarum jam' }
    ]
  },
  {
    id: 'kongruen', mapel: 'Matematika', tingkat: 'IX', judul: 'Kekongruenan', url: 'kongruen/index.html',
    ringkas: 'Kaca jendela asrama yang retak, lalu bangun kongruen, sisi dan sudut bersesuaian, serta syarat dua segitiga kongruen.',
    tp: ['Bangun kongruen', 'Syarat segitiga kongruen', 'Masalah kekongruenan'],
    soal: [
      { tp: 0, sesudah: 5, t: 'ΔABC ≅ ΔPQR, BC = 9 cm. Panjang QR?', j: '9 cm' },
      { tp: 0, sesudah: 6, t: 'ΔKLM ≅ ΔXYZ, ∠K = 50°, ∠L = 60°. Besar ∠Z?', j: '70°' },
      { tp: 0, sesudah: 6, t: 'Apakah bayangan dilatasi k = 2 kongruen dengan bangun asalnya?', j: 'Tidak, ukurannya berubah' },
      { tp: 1, sesudah: 13, t: 'Tiga pasang sisi sama panjang. Syarat apa?', j: 's.s.s' },
      { tp: 1, sesudah: 13, t: 'Apakah tiga pasang sudut yang sama besar menjamin kongruen?', j: 'Tidak, hanya sebangun' },
      { tp: 2, sesudah: 14, t: 'Layang-layang ABCD, AB = AD, BC = DC, ∠ABC = 100°. Besar ∠ADC?', j: '100°' }
    ]
  },
  {
    id: 'dilatasi', mapel: 'Matematika', tingkat: 'IX', judul: 'Dilatasi (Perkalian)', url: 'dilatasi/index.html',
    ringkas: 'Bayangan gunungan wayang di kelir, lalu dilatasi dengan pusat O dan faktor skala positif, pecahan, dan negatif, serta perubahan panjang dan luas.',
    tp: ['Faktor skala positif', 'Faktor skala negatif, panjang, dan luas', 'Masalah dilatasi'],
    soal: [
      { tp: 0, sesudah: 5, t: 'Bayangan (3, −2) oleh dilatasi pusat O, k = 2?', j: '(6, −4)' },
      { tp: 0, sesudah: 5, t: 'Bayangan (8, 6) oleh dilatasi pusat O, k = ½?', j: '(4, 3)' },
      { tp: 0, sesudah: 6, t: 'Dilatasi dengan k = 3 memperbesar atau memperkecil?', j: 'Memperbesar, jarak ke pusat menjadi 3 kali.' },
      { tp: 1, sesudah: 13, t: 'Bayangan (2, −5) oleh dilatasi pusat O, k = −2?', j: '(−4, 10)' },
      { tp: 1, sesudah: 14, t: 'Segitiga dengan luas 3 cm² didilatasi dengan k = 2. Luas bayangannya?', j: '12 cm²' },
      { tp: 2, sesudah: 14, t: '(4, 1) menjadi (12, 3). Faktor skalanya?', j: '3' }
    ]
  },
  {
    id: 'sebangun', mapel: 'Matematika', tingkat: 'IX', judul: 'Kesebangunan', url: 'sebangun/index.html',
    ringkas: 'Foto mading yang tampak gepeng, persegi panjang yang diagonalnya berimpit, garis sejajar dalam segitiga, dan tinggi menara masjid dari bayangannya.',
    tp: ['Bangun datar sebangun', 'Segitiga sebangun', 'Masalah kesebangunan'],
    soal: [
      { tp: 0, sesudah: 5, t: 'Persegi panjang 6 × 4 sebangun dengan 9 × ...?', j: '9 × 6' },
      { tp: 0, sesudah: 6, t: 'ABCD ∼ PQRS, AB = 4, PQ = 10, BC = 6. Panjang QR?', j: '15' },
      { tp: 1, sesudah: 13, t: 'DE ∥ BC, AD = 2, AB = 8, BC = 12. Panjang DE?', j: '3' },
      { tp: 1, sesudah: 14, t: 'DE ∥ BC, AD = 3, DB = 6, DE = 4. Panjang BC?', j: '12' },
      { tp: 2, sesudah: 22, t: 'Tongkat 1 m berbayangan 1,5 m. Bayangan menara 30 m. Tinggi menara?', j: '20 m' },
      { tp: 2, sesudah: 23, t: 'ΔPAB ∼ ΔDCB, AB = 18 m, CB = 6 m, CD = 9 m. Lebar sungai AP?', j: '27 m' }
    ]
  },
  {
    id: 'peluang', mapel: 'Matematika', tingkat: 'IX', judul: 'Peluang dan Pemilihan Sampel', url: 'peluang/index.html',
    ringkas: 'Aturan lomba dadu di asrama, kelereng rahasia, percobaan koin ratusan kali, roda kuis koperasi, dan survei 600 santri yang jujur.',
    tp: ['Peluang teoretis', 'Peluang empiris', 'Frekuensi harapan', 'Pemilihan sampel'],
    soal: [
      { tp: 0, sesudah: 6, t: 'Peluang muncul mata dadu lebih dari 4?', j: '2/6 = 1/3' },
      { tp: 0, sesudah: 7, t: 'Peluang dua gambar pada pelemparan dua koin?', j: '1/4' },
      { tp: 1, sesudah: 15, t: 'Paku payung dilempar 40 kali, terlentang 26 kali. Frekuensi relatif terlentang?', j: '0,65' },
      { tp: 2, sesudah: 25, t: 'Frekuensi harapan mata dadu 2 pada 300 lemparan?', j: '50' },
      { tp: 2, sesudah: 26, t: 'Roda 5 juring, 1 juring hadiah, diputar 150 kali. Frekuensi harapan hadiah?', j: '30' },
      { tp: 3, sesudah: 34, t: 'Sebutkan satu cara memilih sampel acak 20 santri dari 400 santri.', j: 'Undian nomor induk dari kotak yang dikocok' }
    ]
  },
  {
    id: 'struktur-tree', mapel: 'Informatika', tingkat: 'IX', judul: 'Struktur Data Tree', url: 'struktur-tree/index.html',
    ringkas: 'Rak kitab perpustakaan, bagan pengurus pondok, air yang mengalir di petak sawah, dan pohon aturan memilah sampah. Tanpa komputer murid.',
    tp: ['Konsep dan menyusun tree', 'Menelusuri tree'],
    soal: [
      { tp: 0, sesudah: 6, t: 'Tree: K → L, M; L → N. Sebutkan akar dan semua daunnya.', j: 'Akar K; daun M dan N' },
      { tp: 0, sesudah: 7, t: 'Siapa parent dari N pada tree di atas?', j: 'L' },
      { tp: 1, sesudah: 15, t: 'Labirin: A → B, C; C → D. Jam berapa D terisi?', j: 'Jam ke-2' },
      { tp: 1, sesudah: 16, t: 'Telusuri pohon pilah sampah untuk kardus bekas.', j: 'Bukan organik, bisa didaur ulang: pisahkan untuk daur ulang' }
    ]
  },
  {
    id: 'struktur-graph', mapel: 'Informatika', tingkat: 'IX', judul: 'Struktur Data Graph', url: 'struktur-graph/index.html',
    ringkas: 'Jalan setapak antarbangunan pondok, santri yang saling meminjam kitab, truk sampah dengan bensin terbatas, dan gedung ajaib pengubah binatang. Tanpa komputer murid.',
    tp: ['Konsep graph', 'Menelusuri dan menyusun graph'],
    soal: [
      { tp: 0, sesudah: 6, t: 'Graph: A–B, B–C, C–D, D–A, A–C. Berapa tetangga A?', j: '3 (B, C, D)' },
      { tp: 0, sesudah: 7, t: 'Sebutkan satu alasan graph pada soal di atas bukan tree.', j: 'Ada putaran, misalnya A–B–C–A' },
      { tp: 1, sesudah: 15, t: 'Jalan: P–Q 2 km, Q–R 2 km, P–R 5 km. Rute terpendek P ke R?', j: 'P → Q → R, 4 km' },
      { tp: 1, sesudah: 16, t: 'Graph berarah: X → Y, Y → Z. Bisakah dari Z ke X?', j: 'Tidak bisa' }
    ]
  },
  {
    id: 'visualisasi-data', mapel: 'Informatika', tingkat: 'IX', judul: 'Analisis Data dengan Visualisasi', url: 'visualisasi-data/index.html',
    ringkas: 'Buku catatan bank sampah, data tinggi badan yang belum bersih, mading botol plastik, dan jam belajar santri. Murid menggambar di kertas; guru memperagakan pengolah angka.',
    tp: ['Langkah analisis dan membersihkan data', 'Memilih dan membaca diagram'],
    soal: [
      { tp: 0, sesudah: 6, t: 'Data: 8, -, 12, 10, 12 (angka 12 kedua adalah data ganda). Rata-rata sesudah dibersihkan?', j: '10' },
      { tp: 0, sesudah: 7, t: 'Hasil =COUNT untuk data 5, 9, 2, 7?', j: '4' },
      { tp: 1, sesudah: 15, t: 'Diagram apa yang cocok untuk bagian setiap jenis sampah dari total?', j: 'Diagram lingkaran' },
      { tp: 1, sesudah: 16, t: 'Titik pencar menyebar tanpa arah. Apa hubungannya?', j: 'Tidak berhubungan' }
    ]
  },
  {
    id: 'modul-library', mapel: 'Informatika', tingkat: 'IX', judul: 'Modul, Fungsi, dan Library', url: 'modul-library/index.html',
    ringkas: 'Robot blok kayu, Anto yang menjawab pertanyaan ibunya, dan rak modul bangun datar. Pertemuan 1 di kelas dengan simulasi blok; pertemuan 2 sampai 4 di lab dengan Scratch dan Blockly.',
    tp: ['Modul berparameter dan modul utama', 'Function, procedure, dan library'],
    soal: [
      { tp: 0, sesudah: 5, t: 'linear1 menghitung (k3 + k2) : k1. Berapa hasil linear1 (2) (6) (10)?', j: '8' },
      { tp: 0, sesudah: 12, t: 'Modul sudah dibuat, tetapi tidak ada yang tampil. Apa yang kurang?', j: 'Modul utama belum dibuat atau belum dipanggil' },
      { tp: 1, sesudah: 19, t: 'Modul yang punya return statement disebut function atau procedure?', j: 'Function' },
      { tp: 1, sesudah: 26, t: 'luasSegitiga(a, t) = a × t : 2. Nilai yang dikembalikan luasSegitiga(6, 4)?', j: '12' }
    ]
  },
  {
    id: 'blok-tekstual', mapel: 'Informatika', tingkat: 'IX', judul: 'Pemrograman Visual Blok dan Tekstual', url: 'blok-tekstual/index.html',
    ringkas: 'Resep wedang jahe bergambar dan tertulis, blok Scratch yang diterjemahkan ke Python, lalu flowchart dan pseudocode. Pertemuan 1 di kelas; pertemuan 2 dan 3 di lab dengan Blockly.',
    tp: ['Blok dan Python', 'Flowchart, pseudocode, dan translasi'],
    soal: [
      { tp: 0, sesudah: 5, t: 'Tulis kode Python untuk blok say [Halo].', j: 'print("Halo")' },
      { tp: 0, sesudah: 7, t: 'for i in range(4): print("Meong"). Berapa kali Meong tercetak?', j: '4' },
      { tp: 1, sesudah: 12, t: 'Flowchart luas lingkaran dengan r = 10. Apa keluarannya?', j: '314' },
      { tp: 1, sesudah: 19, t: 'Baris pseudocode CETAK luas ditulis dalam Python menjadi?', j: 'print(luas)' }
    ]
  },
  {
    id: 'pemrosesan-data', mapel: 'Informatika', tingkat: 'IX', judul: 'Pemrosesan Data', url: 'pemrosesan-data/index.html',
    ringkas: 'Jus buah dan blender sebagai input, proses, output; dokter komputer untuk masalah sehari-hari; lalu memakai teknologi dengan bijak saat liburan. Pertemuan 1 di lab.',
    tp: ['Input, proses, output, dan masalah komputer', 'Teknologi dengan bijak'],
    soal: [
      { tp: 0, sesudah: 5, t: 'Bagian CPU yang melakukan perhitungan disebut apa?', j: 'ALU' },
      { tp: 0, sesudah: 7, t: 'Komputer lambat karena banyak aplikasi terbuka. Langkah pertamanya?', j: 'Menutup aplikasi yang tidak dipakai' },
      { tp: 1, sesudah: 14, t: 'Membuang HP rusak ke tempat sampah biasa berdampak pada bidang apa?', j: 'Lingkungan' },
      { tp: 1, sesudah: 16, t: 'Gim 3 jam sehari selama 14 hari. Berapa jam totalnya?', j: '42 jam' }
    ]
  },
  {
    id: 'penyajian-data', mapel: 'Informatika', tingkat: 'IX', judul: 'Penyajian Data', url: 'penyajian-data/index.html',
    ringkas: 'Folder panitia Gelar Karya untuk mengenal format teks, gambar, audio, dan video; memilih aplikasi seperti memilih gunting atau pisau; surat undangan di Word dan laporan bank sampah dengan rumus Excel. Pertemuan 2 dan 3 di lab.',
    tp: ['Jenis dan format data, perangkat lunak produktivitas', 'Integrasi teks, tabel, rumus, dan grafik'],
    soal: [
      { tp: 0, sesudah: 5, t: 'Format gambar yang tetap tajam saat diperbesar?', j: 'Vektor, misalnya SVG' },
      { tp: 0, sesudah: 7, t: 'Aplikasi untuk menghitung saldo dan membuat grafik?', j: 'Lembar kerja, misalnya Excel' },
      { tp: 1, sesudah: 15, t: 'Format agar tampilan surat sama di semua perangkat?', j: 'PDF' },
      { tp: 1, sesudah: 22, t: 'Koran 4 kg dengan harga Rp3.000/kg. Berapa saldonya?', j: 'Rp12.000' }
    ]
  },
  {
    id: 'perancangan-konten', mapel: 'Informatika', tingkat: 'IX', judul: 'Perancangan Konten', url: 'perancangan-konten/index.html',
    ringkas: 'Dua poster di mading pondok: satu dilewati, satu diikuti. Delapan langkah merancang konten, kecerdasan artifisial sebagai alat bantu yang jujur, lalu poster kampanye kebaikan di PowerPoint. Pertemuan 2 di lab.',
    tp: ['Langkah perancangan konten dan KA yang bijak', 'Membuat dan mengevaluasi poster kampanye'],
    soal: [
      { tp: 0, sesudah: 6, t: 'Dua langkah pertama merancang konten?', j: 'Menentukan tujuan dan audiens' },
      { tp: 0, sesudah: 8, t: 'Apakah teks dari KA pasti benar?', j: 'Tidak, harus diperiksa' },
      { tp: 1, sesudah: 14, t: 'Sebutkan dua ciri poster yang mudah dibaca.', j: 'Judul besar dan satu pesan utama' },
      { tp: 1, sesudah: 16, t: '32 dari 40 santri ingat pesan poster. Berapa persen?', j: '80%' }
    ]
  },
  {
    id: 'jenis-informasi', mapel: 'Informatika', tingkat: 'IX', judul: 'Jenis Informasi', url: 'jenis-informasi/index.html',
    ringkas: 'Amplop publik dan amplop privat, foto kartu santri yang dipakai penipu, data pribadi umum dan spesifik menurut UU 27/2022, lalu analisis tiga kasus kebocoran data. Satu pertemuan di kelas.',
    tp: ['Informasi publik, privat, dan jenis data pribadi', 'Analisis kasus kebocoran data'],
    soal: [
      { tp: 0, sesudah: 5, t: 'Sebutkan dua contoh informasi privat.', j: 'Alamat rumah dan kata sandi' },
      { tp: 0, sesudah: 6, t: 'Sidik jari termasuk data pribadi apa?', j: 'Spesifik (biometrik)' },
      { tp: 1, sesudah: 7, t: 'Bolehkah foto KK teman dikirim ke grup?', j: 'Tidak, harus seizin pemiliknya' },
      { tp: 1, sesudah: 9, t: 'Ada yang mengaku pihak pondok minta transfer. Apa yang dilakukan?', j: 'Kroscek lewat nomor resmi pondok' }
    ]
  },
  {
    id: 'serangan-siber', mapel: 'Informatika', tingkat: 'IX', judul: 'Serangan Siber', url: 'serangan-siber/index.html',
    ringkas: 'Flashdisk dari luar yang membawa worm ke lab, enam jenis malware dan penangkalnya (antivirus, firewall, backup), lalu phishing, DDoS, man in the middle, dan serangan kata sandi. Ditutup bermain peran penyerang lawan tim IT.',
    tp: ['Jenis malware, dampak, dan penanganannya', 'Phishing, DDoS, MitM, dan serangan kata sandi'],
    soal: [
      { tp: 0, sesudah: 5, t: 'Malware yang menyebar sendiri lewat jaringan?', j: 'Worm' },
      { tp: 0, sesudah: 7, t: 'Sebutkan tiga cara menangani malware.', j: 'Antivirus, firewall, backup' },
      { tp: 1, sesudah: 13, t: 'Bolehkah memberikan kode OTP kepada pengirim hadiah?', j: 'Tidak, kode OTP rahasia' },
      { tp: 1, sesudah: 14, t: 'Serangan yang membanjiri server dengan permintaan palsu?', j: 'DDoS' }
    ]
  },
  {
    id: 'jaringan-nirkabel', mapel: 'Informatika', tingkat: 'IX', judul: 'Keamanan Jaringan Nirkabel', url: 'jaringan-nirkabel/index.html',
    ringkas: 'Dua Wi-Fi bernama mirip di terminal, salah satunya palsu. Wi-Fi, Bluetooth, inframerah, dan NFC, akibat mengabaikan keamanan Wi-Fi, risiko Wi-Fi publik, analisis tiga kasus, lalu adu argumen pro-kontra. Satu pertemuan di kelas.',
    tp: ['Jenis jaringan nirkabel dan dampak mengabaikan keamanannya', 'Risiko dan cara aman memakai jaringan di ruang publik'],
    soal: [
      { tp: 0, sesudah: 5, t: 'Jaringan apa yang dipakai remote TV?', j: 'Inframerah' },
      { tp: 1, sesudah: 6, t: 'Bolehkah masuk m-banking lewat Wi-Fi gratis?', j: 'Sebaiknya tidak, pakai data seluler' },
      { tp: 0, sesudah: 7, t: 'Apa akibat kata sandi Wi-Fi rumah 12345678?', j: 'Dipakai orang lain tanpa izin dan melambat' },
      { tp: 1, sesudah: 8, t: 'Bagaimana tahu Wi-Fi yang resmi di tempat umum?', j: 'Tanyakan ke petugas' }
    ]
  },
  {
    id: 'perlindungan-data', mapel: 'Informatika', tingkat: 'IX', judul: 'Perlindungan Data Pribadi', url: 'perlindungan-data/index.html',
    ringkas: 'Satu kata sandi ditebak, tetapi akun yang memakai 2FA selamat. Kata sandi kuat dengan alat cek offline, 2FA dan MFA, update software, lalu enkripsi, Caesar\'s Cipher dengan pita abjad, dan lomba pesan rahasia. Dua pertemuan: di kelas, lalu di lab.',
    tp: ['Kata sandi kuat, autentikasi dua faktor, dan update software', 'Enkripsi, dekripsi, dan Caesar\'s Cipher'],
    soal: [
      { tp: 0, sesudah: 6, t: 'Mengapa Ab1! termasuk lemah?', j: 'Terlalu pendek, kurang dari 12 karakter' },
      { tp: 0, sesudah: 8, t: 'Bolehkah kode OTP diberikan ke petugas yang menelepon?', j: 'Tidak boleh, kepada siapa pun' },
      { tp: 1, sesudah: 16, t: 'Apa nama pesan yang sudah diacak?', j: 'Ciphertext' },
      { tp: 1, sesudah: 18, t: 'Pesan dienkripsi maju 4. Dibuka dengan apa?', j: 'Geser mundur 4' }
    ]
  },
  {
    id: 'mindfulness-digital', mapel: 'Informatika', tingkat: 'IX', judul: 'Mindfulness Dunia Digital', url: 'mindfulness-digital/index.html',
    ringkas: 'Satu komentar jahat di video hafalan dan profil rekaan yang terlalu terbuka. Konten positif, dampak dan evaluasi perilaku digital, sembilan cara melindungi data, panduan privasi di Word, lalu jeda sadar IAA. Dua pertemuan: di kelas, lalu di lab.',
    tp: ['Konten positif, dampak, dan evaluasi perilaku digital', 'Mindfulness untuk melindungi data privat dan kesehatan mental'],
    soal: [
      { tp: 0, sesudah: 5, t: 'Penggalangan dana untuk korban banjir termasuk konten apa?', j: 'Konten sosial dan empati' },
      { tp: 0, sesudah: 6, t: 'Apa yang dilakukan sebelum membagikan berita?', j: 'Mengecek kebenarannya ke sumber resmi' },
      { tp: 1, sesudah: 14, t: 'Sebutkan satu data yang sebaiknya tidak ditulis di bio.', j: 'Alamat rumah, nomor HP, atau nama sekolah' },
      { tp: 1, sesudah: 17, t: 'Apa kepanjangan IAA?', j: 'Intention, Attention, Attitude' }
    ]
  },
];
