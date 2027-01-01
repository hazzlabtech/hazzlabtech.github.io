/* @file: teorema-pythagoras/isi.js. Seluruh isi materi ini. Mesinnya ada di folder mesin/. */
"use strict";
/* =====================================================================
   ===================  EDIT KONTEN DI SINI  ============================
   Isi: Teorema Pythagoras (Matematika, Kelas VIII). Mengikuti Bab 2 Buku Siswa Matematika Kelas VIII Kurikulum Merdeka.
   WAKTU: tiap pertemuan 2 JP x 35 menit = 70 menit, seluruhnya 4 pertemuan = 280 menit.
   Pertemuan 1: menemukan konsep Teorema Pythagoras. Pertemuan 2: kebalikan teorema dan tripel Pythagoras.
   Pertemuan 3: segitiga siku-siku istimewa. Pertemuan 4: penerapan Teorema Pythagoras (rumus jarak masuk soal juara).
   Slide persegisisi, ujisegitiga, istimewa, dan tangga dijelaskan di mesin/pythagoras.js.
   ===================================================================== */
const CONFIG = {
  judul: 'Teorema Pythagoras', mapel: 'Matematika', kelas: 'VIII', fase: 'D',
  guru: 'Pak Hazz', sekolah: 'MTs An-Nawawi 01 Berjan', jenjang: 'mts', model: 'discovery',
  id: 'teorema-pythagoras', singkat: 'Pythagoras', pertemuan: 4, jp: 2, menitJP: 35,
  tp: { TP1: 'Menjelaskan Teorema Pythagoras dan memakainya untuk menghitung panjang sisi segitiga siku-siku.', TP2: 'Menentukan jenis segitiga dengan kebalikan Teorema Pythagoras dan mengenali tripel Pythagoras.', TP3: 'Menentukan panjang sisi segitiga siku-siku istimewa (45°-45°-90° dan 30°-60°-90°).', TP4: 'Menyelesaikan masalah sehari-hari dengan Teorema Pythagoras.' },
  kbc: { cinta: ['Cinta Allah Swt. dan Rasul-Nya', 'Cinta Ilmu'], dpl: ['Penalaran kritis', 'Kemandirian'],
    integrasi: 'Allah menciptakan segala sesuatu menurut ukuran (QS. Al-Qamar: 49). Keteraturan 3² + 4² = 5² yang berlaku pada setiap segitiga siku-siku adalah salah satu tanda ukuran itu. Tukang yang membuat sudut siku fondasi musala dengan tali 3, 4, dan 5 meter memakai keteraturan ini, dan mengerjakannya dengan teliti karena untuk tempat ibadah.',
    nilai: { t: 'Tukang membuat sudut fondasi musala dengan tali 60 cm, 80 cm, dan 100 cm. Benarkah sudutnya siku-siku? Apa yang kamu pelajari dari ketelitian tukang itu?', contoh: '60² + 80² = 3.600 + 6.400 = 10.000 = 100², jadi sudutnya siku-siku. Aku juga mau mengukur dengan cermat, karena Allah menciptakan segala sesuatu menurut ukuran.' } }
};

const PENENTU_CAT = 'Pertanyaan penentu. 1 menit berpikir sendiri, angkat kartu bersama, hitung, buka jawaban. 80% ke atas: lanjut. 50 sampai 79%: murid saling menjelaskan alasan 2 menit, lalu soal lain. Di bawah 50%: tekan tombol Ulang. Yang dibahas adalah alasannya, bukan siapa yang salah. Tanpa kartu: jari 1 sampai 4.';
const TIKET_CAT = 'Tiga menit mengerjakan, dua menit mencocokkan. Minta murid yang benar 2 atau 3 soal mengangkat tangan, lalu ketik jumlahnya. Bila di bawah 80%, tujuan ini ditandai "perlu diulang" saat pertemuan diakhiri lewat Ruang guru.';
const JALUR_CAT = 'Diferensiasi proses: tujuan sama, titik mulai dan bantuannya berbeda. Dampingi dulu kelompok Mengisi. Tombol Petunjuk dan Jawaban bekerja per tingkat. Soal baru mengganti semua soal dengan angka lain.';
const JALUR_TUGAS = ['Boleh memakai petunjuk dan menggambar segitiganya dulu. Dua benar tanpa petunjuk? Pindah ke Menambah.', 'Gambar segitiga, tandai sisi miring, lalu hitung runtut ke bawah. Dua benar berturut-turut? Pindah ke Berbagi.', 'Selesaikan, lalu dampingi satu teman di tingkat Mengisi. Beri pertanyaan, bukan jawaban.'];
const AJAK_TIKET = 'Kerjakan sendiri di selembar kertas. Hasilnya dipakai untuk menyiapkan pertemuan berikutnya.';
const baris = t => t.split(' | ').join('<br>');

const SLIDES = [
  /* ===== PERTEMUAN 1: MENEMUKAN KONSEP TEOREMA PYTHAGORAS ===== */
  { tipe: 'judul', waktu: 3, n: 'Buka', p: 1, judul: 'Teorema Pythagoras',
    pasang: w => { adeganTukang(w).tampil(2); w.querySelector('svg').setAttribute('preserveAspectRatio', 'xMidYMid meet'); }, sub: 'Tali tukang di fondasi musala, petak taman, ubin hiasan lantai, dan tangga di dinding asrama. Apa hubungan ketiga sisi segitiga siku-siku?',
    catatan: 'Materi ini empat pertemuan: konsep Teorema Pythagoras; kebalikan teorema dan tripel; segitiga istimewa; penerapan. Tekan Mulai jam saat pelajaran dimulai.' },
  { tipe: 'materi', id: 'tujuan', waktu: 2, n: 'Buka', p: 1, label: 'Tujuan', judul: 'Apa yang akan kamu capai di materi ini?', penanda: 'TP', poin: [CONFIG.tp.TP1, CONFIG.tp.TP2, CONFIG.tp.TP3, CONFIG.tp.TP4],
    catatan: 'Tujuan pembelajaran ini rumusan kerja; cocokkan dengan CP dan ATP resmi madrasah.' },

  { tipe: 'cek', id: 'cek', waktu: 6, n: 'Buka', p: 1, label: 'Cek awal', judul: 'Seberapa isi gelasmu hari ini?', gelas: 'Gelas setiap orang tidak sama penuh, dan itu wajar. Kita lihat dulu isinya, lalu kita isi bersama.',
    soal: 'Kerjakan tiga soal ini di buku, sendiri, 3 menit. Tidak dinilai.',
    butir: [{ t: 'Hitung 13².', j: '169' }, { t: 'Hitung √144.', j: '12' }, { t: 'Segitiga ABC siku-siku di B. Sisi mana yang paling panjang?', j: 'AC, sisi di depan sudut siku-siku' }],
    jalur: ['Kuadrat dan akar, dengan petunjuk', 'Akar kuadrat bilangan', 'Bagian segitiga siku-siku, lalu membantu teman'],
    catatan: 'Nomor 1 dan 2 adalah alat hitung utama hari ini. Nomor 3 menyiapkan istilah sisi miring (hipotenusa).' },

  { tipe: 'cerita', id: 'cerita1', waktu: 5, n: 'Niteni', p: 1, label: 'Dunia nyata', judul: 'Tali tukang di fondasi musala', adegan: adeganTukang, detik: 60,
    kisah: ['Tukang akan membangun musala baru di pondok. Sudut fondasinya harus tepat siku-siku.', 'Ia merentangkan tali 3 m dari patok sudut, lalu tali 4 m ke arah lain.', 'Kedua ujung tali ia atur sampai jaraknya tepat 5 m. Katanya, sudutnya pasti siku-siku.'],
    tanya: '<b>Mengapa 3 m, 4 m, dan 5 m menghasilkan sudut siku-siku?</b> Adakah hubungan di antara ketiga bilangan itu?',
    catatan: 'Tampung tebakan murid. Petunjuk bila macet: coba kuadratkan setiap bilangan. Kegiatan ini sesuai Ayo Bereksplorasi di buku (membuat benang siku pada bouwplank).' },

  { tipe: 'persegisisi', id: 'eks1', waktu: 12, n: 'Niteni', p: 1, label: 'Eksplorasi', judul: 'Persegi pada sisi-sisi segitiga siku-siku',
    soal: [{ n: '1. Sisi 3 dan 4', x: 4, y: 3, tanya: 'Tampilkan luas ketiga persegi, lalu bandingkan. Coba dua pasang sisi.', a: 'Luas persegi pada sisi miring sama dengan jumlah luas dua persegi lain: c² = a² + b². Sisi 3 dan 4: 9 + 16 = 25, sisi miring 5.' },
           { n: '2. Sisi 6 dan 8', x: 8, y: 6, tanya: 'Apakah hubungannya tetap berlaku untuk sisi lain, termasuk yang sisi miringnya tidak bulat?', a: 'Hubungan itu berlaku pada setiap segitiga siku-siku. Sisi 6 dan 8: 36 + 64 = 100, sisi miring 10. Sisi 2 dan 3: 4 + 9 = 13, sisi miring √13 ≈ 3,61.' }],
    catatan: 'Sesuai Ayo Mencoba di buku (persegi 3, 4, 5 dan 6, 8, 10 dari kertas berpetak). Bila ada kertas berpetak, murid boleh menggunting persegi sendiri sebelum memakai alat ini.' },

  { tipe: 'konsep', id: 'konsep1', waktu: 8, n: 'Niteni', p: 1, label: 'Konsep', judul: 'Teorema Pythagoras',
    tab: [{ n: 'Bagian', h: '<p>Pada segitiga siku-siku, sisi di depan sudut siku-siku disebut <b>sisi miring</b> atau hipotenusa, dan selalu paling panjang. Dua sisi lain disebut sisi siku-siku.</p>' },
          { n: 'Teorema', h: '<p class="formula">c² = a² + b²</p><p>c sisi miring, a dan b sisi siku-siku.</p>' },
          { n: 'Mencari sisi', h: '<p class="formula">' + baris('c = √(a² + b²) | a = √(c² − b²)') + '</p><p>Mencari sisi miring: jumlahkan. Mencari sisi siku-siku: kurangkan.</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>c = a + b.</b> Yang dijumlahkan kuadratnya: 3 + 4 bukan 5, tetapi 3² + 4² = 5².</li><li><b>Selalu menjumlahkan.</b> Bila yang dicari sisi siku-siku, kuadratnya dikurangkan.</li><li><b>Berlaku untuk semua segitiga.</b> Hanya segitiga siku-siku.</li></ul>' }],
    catatan: 'Bila waktu cukup, tunjukkan bukti Gambar 2.4 buku: persegi (a + b) yang berisi empat segitiga dan persegi c².' },

  { tipe: 'langkah', id: 'contoh1', waktu: 8, n: 'Nirokke', p: 1, label: 'Contoh', judul: 'Mencari sisi miring dan sisi siku-siku',
    soal: '(1) Sisi siku-siku 5 cm dan 12 cm. Berapa sisi miringnya? (2) Sisi miring 25 cm dan satu sisi siku-siku 7 cm. Berapa sisi lainnya?',
    langkah: [['Sisi miring', baris('c² = 5² + 12² | = 25 + 144 = 169 | c = √169 = 13 cm')], ['Sisi siku-siku', baris('a² = 25² − 7² | = 625 − 49 = 576')], ['Akar', baris('a = √576 | = 24 cm')]],
    gambar: k => k >= 1 ? segitigaSikuSVG({ x: 24, y: 7, lx: 'a = ?', ly: '7', lc: '25', judul: 'Mencari sisi siku-siku', kotak: k >= 2 ? 'a = 24 cm' : '' }) : segitigaSikuSVG({ x: 12, y: 5, lx: '12', ly: '5', lc: 'c = 13', judul: 'Mencari sisi miring' }),
    catatan: 'Tekankan langkah pertama: tandai dulu sisi miring, yaitu sisi di depan sudut siku-siku.' },

  { tipe: 'benar-salah', id: 'bs1', waktu: 4, n: 'Nirokke', p: 1, label: 'Kuis cepat', judul: 'Benar atau salah?',
    pernyataan: [{ t: 'Sisi miring selalu sisi terpanjang segitiga siku-siku.', j: true, a: 'Sisi miring di depan sudut terbesar (90°), jadi paling panjang.' }, { t: 'Sisi siku-siku 3 dan 4 menghasilkan sisi miring 7.', j: false, a: '3² + 4² = 25, sisi miringnya 5.' }, { t: 'Teorema Pythagoras berlaku untuk semua segitiga.', j: false, a: 'Hanya untuk segitiga siku-siku.' }, { t: 'Bila sisi miring 10 dan satu sisi siku-siku 6, sisi lainnya 8.', j: true, a: '10² − 6² = 64, √64 = 8.' }],
    catatan: 'Murid menjawab dulu di buku, baru ketuk jawaban.' },

  { tipe: 'penentu', id: 'penentu1', waktu: 5, n: 'Nirokke', p: 1, label: 'Penentu', judul: 'Teorema Pythagoras', tp: ['TP1'], ulang: 'eks1',
    soal: [{ id: 'P-01', tp: 'TP1', soal: 'Segitiga PQR siku-siku di Q. Rumus yang benar adalah …', kunci: 0, alasan: 'Sisi miring PR di depan sudut siku-siku Q, jadi PR² = PQ² + QR².',
             opsi: [{ t: 'PR² = PQ² + QR²' }, { t: 'PQ² = PR² + QR²', s: 'PQ sisi siku-siku; sisi miring di depan sudut siku-siku Q.' }, { t: 'PR = PQ + QR', s: 'Yang dijumlahkan kuadratnya, bukan panjangnya.' }, { t: 'QR² = PQ² + PR²', s: 'QR sisi siku-siku, bukan sisi miring.' }] },
           { id: 'P-02', tp: 'TP1', soal: 'Sisi miring 17 cm dan satu sisi siku-siku 8 cm. Sisi siku-siku lainnya …', kunci: 0, alasan: '17² − 8² = 289 − 64 = 225, √225 = 15.',
             opsi: [{ t: '15 cm' }, { t: '9 cm', s: 'Bukan 17 − 8; kuadratnya yang dikurangkan.' }, { t: '√353 cm', s: 'Itu 17² + 8²; mencari sisi siku-siku berarti mengurangkan.' }, { t: '25 cm', s: 'Sisi siku-siku tidak mungkin lebih panjang dari sisi miring.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur1', waktu: 12, n: 'Nirokke', p: 1, label: 'Latihan bertingkat', judul: 'Isi gelasmu dari tempatmu sekarang', durasi: 600, banyak: [2, 2, 1], tag: 'konsep', soal: 'Kerjakan soal di tingkatmu. <b>Tandai dulu sisi miringnya.</b>', tugas: JALUR_TUGAS, catatan: '10 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket1', waktu: 5, n: 'Tiket', p: 1, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP1', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'Sisi siku-siku 6 cm dan 8 cm. Sisi miringnya?', j: '10 cm' }, { t: 'Sisi miring 13 cm, satu sisi siku-siku 5 cm. Sisi lainnya?', j: '12 cm' }, { t: 'Sisi siku-siku 1 cm dan 2 cm. Sisi miringnya?', j: '√5 cm' }], catatan: TIKET_CAT },

  /* ===== PERTEMUAN 2: KEBALIKAN TEOREMA DAN TRIPEL PYTHAGORAS ===== */
  { tipe: 'ingat', id: 'ingat2', waktu: 5, n: 'Ingat', p: 2, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP1'],
    soal: [{ t: 'Sisi siku-siku 9 dan 12. Sisi miringnya?', j: '15' }, { t: 'Sisi miring 10, sisi siku-siku 8. Sisi lainnya?', j: '6' }, { t: 'Hitung 7² + 24².', j: '625 = 25²' }, { t: 'Soal lama: sederhanakan √50.', j: '5√2' }],
    catatan: 'Nomor 3 dipakai hari ini: 7, 24, 25 adalah tripel Pythagoras. Nomor 4 dipakai pertemuan 3.' },

  { tipe: 'cerita', id: 'cerita2', waktu: 6, n: 'Niteni', p: 2, label: 'Dunia nyata', judul: 'Dua petak taman pondok', adegan: adeganTaman, detik: 60,
    kisah: ['Pengurus kebersihan ingin membuat taman segitiga siku-siku di pojok halaman.', 'Petak A bersisi 6 m, 8 m, dan 10 m.', 'Petak B bersisi 4 m, 5 m, dan 6 m. Sudut-sudutnya tidak ada yang dibawa busur.'],
    tanya: '<b>Petak mana yang siku-siku?</b> Bisakah kita tahu hanya dari panjang sisinya?',
    catatan: 'Mirip Contoh 2.3 buku (taman Putri, 4 m, 5 m, 6 m). Biarkan murid menebak, lalu eksplorasi berikutnya memeriksanya.' },

  { tipe: 'ujisegitiga', id: 'eks2', waktu: 13, n: 'Niteni', p: 2, label: 'Eksplorasi', judul: 'Siku-siku, lancip, atau tumpul?',
    soal: [{ n: '1. Batang benang', set: [[6, 8, 10], [8, 12, 13], [6, 8, 12]], tanya: 'Pilih tiga batang, lalu rangkai menjadi segitiga. Bandingkan c² dengan a² + b². Coba ketiganya.', a: 'Bila c² = a² + b², segitiganya siku-siku. Bila c² < a² + b², lancip. Bila c² > a² + b², tumpul. c adalah sisi terpanjang.' },
           { n: '2. Petak taman', set: [[6, 8, 10], [4, 5, 6], [5, 12, 13], [4, 5, 8]], tanya: 'Periksa petak A dan petak B, lalu ukuran lain.', a: 'Petak A siku-siku: 10² = 6² + 8². Petak B lancip: 36 < 41. Bilangan seperti 6, 8, 10 dan 5, 12, 13 disebut tripel Pythagoras.' }],
    catatan: 'Sesuai Ayo Mencoba buku (benang 6, 8, 10; 8, 12, 13; 6, 8, 12). Minta murid menebak jenisnya sebelum menekan Rangkai.' },

  { tipe: 'konsep', id: 'konsep2', waktu: 8, n: 'Niteni', p: 2, label: 'Konsep', judul: 'Kebalikan teorema dan tripel Pythagoras',
    tab: [{ n: 'Kebalikan', h: '<p>Bila c sisi terpanjang dan <b>c² = a² + b²</b>, segitiganya siku-siku, dengan sudut siku-siku di depan sisi c.</p>' },
          { n: 'Jenis segitiga', h: '<p class="formula">' + baris('c² = a² + b² → siku-siku | c² < a² + b² → lancip | c² > a² + b² → tumpul') + '</p>' },
          { n: 'Tripel', h: '<p>Tiga bilangan asli a, b, c dengan c² = a² + b², misalnya 3, 4, 5; 5, 12, 13; 8, 15, 17; 7, 24, 25. Kelipatannya juga tripel: 6, 8, 10.</p>' },
          { n: 'Membuat tripel', h: '<p class="formula">p² − q², 2pq, p² + q²</p><p>p dan q bilangan asli, p &gt; q. Contoh p = 2, q = 1: 3, 4, 5.</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Memakai sisi sembarang sebagai c.</b> c harus sisi terpanjang.</li><li><b>2, 3, 4 tripel karena berurutan.</b> 4² = 16, 2² + 3² = 13; bukan tripel.</li></ul>' }],
    catatan: 'Bila waktu cukup, isi beberapa baris tabel Humam di buku dengan rumus p² − q², 2pq, p² + q².' },

  { tipe: 'langkah', id: 'contoh2', waktu: 8, n: 'Nirokke', p: 2, label: 'Contoh', judul: 'Menentukan jenis segitiga',
    soal: 'Tentukan jenis segitiga bersisi (1) 7, 24, 25 dan (2) 6, 7, 10.',
    langkah: [['Segitiga pertama', baris('c = 25: 25² = 625 | 7² + 24² = 49 + 576 = 625 | sama: siku-siku')], ['Segitiga kedua', baris('c = 10: 10² = 100 | 6² + 7² = 36 + 49 = 85')], ['Bandingkan', baris('100 > 85 | segitiga tumpul')]],
    gambar: k => rumusY(k >= 1 ? ['10² = 100', '6² + 7² = 85', '100 > 85: tumpul'] : ['25² = 625', '7² + 24² = 625', 'siku-siku'], k >= 1 ? 'Sisi 6, 7, 10' : 'Sisi 7, 24, 25'),
    catatan: 'Tantang: 7, 24, 25 dari rumus p² − q², 2pq, p² + q² dengan p = 4 dan q = 3.' },

  { tipe: 'pasangkan', id: 'pasang2', waktu: 4, n: 'Nirokke', p: 2, label: 'Aktivitas', judul: 'Lengkapi tripel Pythagoras', instruksi: 'Ketuk satu tripel yang belum lengkap di kiri, lalu bilangan yang hilang di kanan.',
    pasangan: [{ k: '3, 4, …', r: '5' }, { k: '5, 12, …', r: '13' }, { k: '8, …, 17', r: '15' }, { k: '…, 24, 25', r: '7' }],
    catatan: 'Minta murid menuliskan hitungannya di buku sebelum mengetuk.' },

  { tipe: 'benar-salah', id: 'bs2', waktu: 4, n: 'Nirokke', p: 2, label: 'Kuis cepat', judul: 'Benar atau salah?',
    pernyataan: [{ t: '9, 12, 15 adalah tripel Pythagoras.', j: true, a: '9² + 12² = 81 + 144 = 225 = 15².' }, { t: 'Segitiga bersisi 4, 5, 6 adalah segitiga tumpul.', j: false, a: '6² = 36 < 4² + 5² = 41, jadi lancip.' }, { t: '2, 3, 4 adalah tripel Pythagoras.', j: false, a: '2² + 3² = 13, sedangkan 4² = 16.' }, { t: 'Segitiga bersisi 5, 6, 9 adalah segitiga tumpul.', j: true, a: '9² = 81 > 5² + 6² = 61.' }],
    catatan: 'Murid menjawab dulu di buku, baru ketuk jawaban.' },

  { tipe: 'penentu', id: 'penentu2', waktu: 5, n: 'Nirokke', p: 2, label: 'Penentu', judul: 'Kebalikan teorema dan tripel', tp: ['TP2'], ulang: 'eks2',
    soal: [{ id: 'P-03', tp: 'TP2', soal: 'Segitiga bersisi 8 cm, 15 cm, 17 cm adalah segitiga …', kunci: 0, alasan: '17² = 289 dan 8² + 15² = 64 + 225 = 289, jadi siku-siku.',
             opsi: [{ t: 'siku-siku' }, { t: 'lancip', s: 'Hitung lagi: 289 sama dengan 289.' }, { t: 'tumpul', s: 'c² tidak lebih besar dari a² + b²; keduanya sama.' }, { t: 'sama kaki', s: 'Ketiga sisinya berbeda panjang.' }] },
           { id: 'P-04', tp: 'TP2', soal: 'Kelompok bilangan yang merupakan tripel Pythagoras adalah …', kunci: 0, alasan: '9² + 40² = 81 + 1.600 = 1.681 = 41².',
             opsi: [{ t: '9, 40, 41' }, { t: '4, 5, 6', s: '4² + 5² = 41, bukan 36.' }, { t: '6, 8, 12', s: '6² + 8² = 100, bukan 144.' }, { t: '5, 12, 14', s: '5² + 12² = 169 = 13², bukan 14².' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur2', waktu: 12, n: 'Nirokke', p: 2, label: 'Latihan bertingkat', judul: 'Lanjutkan isi gelasmu', durasi: 600, banyak: [2, 2, 1], tag: 'tripel', soal: 'Kerjakan soal di tingkatmu. <b>c selalu sisi terpanjang.</b>', tugas: JALUR_TUGAS, catatan: '10 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket2', waktu: 5, n: 'Tiket', p: 2, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP2', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'Apakah 12, 16, 20 tripel Pythagoras?', j: 'Ya, 144 + 256 = 400 = 20²' }, { t: 'Jenis segitiga bersisi 5, 7, 8?', j: 'Lancip, 64 < 74' }, { t: 'Lengkapi tripel 20, 21, …', j: '29' }], catatan: TIKET_CAT },

  /* ===== PERTEMUAN 3: SEGITIGA SIKU-SIKU ISTIMEWA ===== */
  { tipe: 'ingat', id: 'ingat3', waktu: 5, n: 'Ingat', p: 3, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP2'],
    soal: [{ t: 'Jenis segitiga bersisi 6, 8, 10?', j: 'Siku-siku' }, { t: 'Sederhanakan √18.', j: '3√2' }, { t: 'Sederhanakan √75.', j: '5√3' }, { t: 'Soal lama: sisi siku-siku 1 dan 1. Sisi miringnya?', j: '√2' }],
    catatan: 'Nomor 2 sampai 4 menyiapkan bentuk √2 dan √3 yang muncul di segitiga istimewa.' },

  { tipe: 'cerita', id: 'cerita3', waktu: 6, n: 'Niteni', p: 3, label: 'Dunia nyata', judul: 'Ubin hiasan lantai musala', adegan: adeganUbin, detik: 60,
    kisah: ['Untuk hiasan lantai musala, tukang memotong ubin persegi bersisi 30 cm.', 'Ubin dipotong menurut diagonalnya.', 'Hasilnya dua segitiga siku-siku yang sama persis.'],
    tanya: '<b>Berapa panjang garis potongnya?</b> Besar sudut-sudut segitiga itu berapa?',
    catatan: 'Arahkan murid melihat bahwa kedua sisi siku-sikunya sama, dan sudut lainnya 45°. Jawaban: 30√2 ≈ 42,4 cm.' },

  { tipe: 'istimewa', id: 'eks3', waktu: 13, n: 'Niteni', p: 3, label: 'Eksplorasi', judul: 'Membelah persegi dan segitiga sama sisi',
    soal: [{ n: '1. Persegi', mode: '45', nilai: [2, 3, 4, 5, 30], tanya: 'Pilih sisi persegi, lalu belah menurut diagonal. Coba paling sedikit dua ukuran.', a: 'Segitiga 45°-45°-90° berasal dari setengah persegi. Bila sisi siku-sikunya s, sisi miringnya s√2. Perbandingannya 1 : 1 : √2.' },
           { n: '2. Segitiga sama sisi', mode: '3060', nilai: [4, 6, 8, 10], tanya: 'Pilih sisi, lalu belah menurut garis tinggi. Coba dua ukuran.', a: 'Segitiga 30°-60°-90° adalah setengah segitiga sama sisi. Sisi terpendek s, sisi miring 2s, sisi lain s√3: perbandingan 1 : √3 : 2.' }],
    catatan: 'Ukuran 30 di tab Persegi menjawab cerita ubin: 30√2 cm. Tanyakan mengapa sisi terpendek segitiga 30°-60°-90° tepat setengah sisi miring.' },

  { tipe: 'konsep', id: 'konsep3', waktu: 8, n: 'Niteni', p: 3, label: 'Konsep', judul: 'Segitiga siku-siku istimewa',
    tab: [{ n: '45°-45°-90°', h: '<p class="formula">s : s : s√2</p><p>Setengah persegi. Sisi siku-sikunya sama panjang.</p>' },
          { n: '30°-60°-90°', h: '<p class="formula">s : s√3 : 2s</p><p>Setengah segitiga sama sisi. Sisi terpendek di depan sudut 30°, sisi miring di depan sudut 90°.</p>' },
          { n: 'Dari sisi miring', h: '<p class="formula">' + baris('45°: s = sisi miring / √2 | 30°: sisi terpendek = sisi miring / 2') + '</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Sisi s√3 di depan sudut 30°.</b> Sisi di depan 30° adalah yang terpendek, s.</li><li><b>Diagonal persegi = 2s.</b> Diagonal persegi s√2 ≈ 1,41s.</li></ul>' }],
    catatan: 'Ingatkan: sisi makin panjang bila sudut di depannya makin besar.' },

  { tipe: 'langkah', id: 'contoh3', waktu: 8, n: 'Nirokke', p: 3, label: 'Contoh', judul: 'Menghitung dengan perbandingan istimewa',
    soal: '(1) Persegi bersisi 6 cm. Berapa diagonalnya? (2) Segitiga 30°-60°-90° bersisi miring 10 cm. Berapa kedua sisi lainnya?',
    langkah: [['Diagonal persegi', baris('d = s√2 | = 6√2 cm')], ['Sisi terpendek', baris('sisi miring = 2s = 10 | s = 5 cm')], ['Sisi lainnya', baris('s√3 = 5√3 cm')]],
    gambar: k => k >= 1 ? istimewaSVG('3060', ['5', k >= 2 ? '5√3' : '?', '10'], 'Segitiga 30°-60°-90°') : istimewaSVG('45', ['6', '6', '6√2'], 'Setengah persegi'),
    catatan: 'Periksa dengan Pythagoras: 5² + (5√3)² = 25 + 75 = 100 = 10².' },

  { tipe: 'pasangkan', id: 'pasang3', waktu: 4, n: 'Nirokke', p: 3, label: 'Aktivitas', judul: 'Pasangkan dengan panjang sisi yang ditanya', instruksi: 'Ketuk satu soal di kiri, lalu jawabannya di kanan.',
    pasangan: [{ k: 'Diagonal persegi bersisi 4', r: '4√2' }, { k: 'Sisi siku-siku 45°, sisi miring 5√2', r: '5' }, { k: '30°-60°-90°, sisi terpendek 3: sisi miring', r: '6' }, { k: 'Tinggi segitiga sama sisi bersisi 6', r: '3√3' }],
    catatan: 'Minta murid menggambar segitiganya dulu di buku.' },

  { tipe: 'benar-salah', id: 'bs3', waktu: 4, n: 'Nirokke', p: 3, label: 'Kuis cepat', judul: 'Benar atau salah?',
    pernyataan: [{ t: 'Diagonal persegi bersisi 8 adalah 8√2.', j: true, a: 'd = s√2.' }, { t: 'Pada segitiga 30°-60°-90°, sisi di depan sudut 30° adalah yang terpanjang.', j: false, a: 'Sisi di depan 30° adalah yang terpendek.' }, { t: 'Bila sisi miring segitiga 30°-60°-90° adalah 14, sisi terpendeknya 7.', j: true, a: 'Sisi terpendek setengah sisi miring.' }, { t: 'Diagonal persegi sama dengan dua kali sisinya.', j: false, a: 'Diagonal persegi s√2 ≈ 1,41 kali sisinya.' }],
    catatan: 'Murid menjawab dulu di buku, baru ketuk jawaban.' },

  { tipe: 'penentu', id: 'penentu3', waktu: 5, n: 'Nirokke', p: 3, label: 'Penentu', judul: 'Segitiga istimewa', tp: ['TP3'], ulang: 'eks3',
    soal: [{ id: 'P-05', tp: 'TP3', soal: 'Segitiga siku-siku sama kaki bersisi siku-siku 9 cm. Sisi miringnya …', kunci: 0, alasan: 'Segitiga 45°-45°-90°: sisi miring = s√2 = 9√2 cm.',
             opsi: [{ t: '9√2 cm' }, { t: '18 cm', s: 'Sisi miring bukan dua kali sisi siku-siku; kalikan dengan √2.' }, { t: '9√3 cm', s: '√3 milik segitiga 30°-60°-90°.' }, { t: '81 cm', s: 'Itu 9², belum diakarkan dan belum dijumlahkan.' }] },
           { id: 'P-06', tp: 'TP3', soal: 'Segitiga 30°-60°-90° bersisi miring 16 cm. Sisi di depan sudut 60° adalah …', kunci: 0, alasan: 'Sisi terpendek 16 : 2 = 8; sisi di depan 60° adalah 8√3.',
             opsi: [{ t: '8√3 cm' }, { t: '8 cm', s: 'Itu sisi di depan 30°.' }, { t: '16√3 cm', s: 'Lebih panjang dari sisi miring; tidak mungkin.' }, { t: '8√2 cm', s: '√2 milik segitiga 45°-45°-90°.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur3', waktu: 12, n: 'Nirokke', p: 3, label: 'Latihan bertingkat', judul: 'Lanjutkan isi gelasmu', durasi: 600, banyak: [2, 2, 1], tag: 'istimewa', soal: 'Kerjakan soal di tingkatmu. <b>Ingat 1 : 1 : √2 dan 1 : √3 : 2.</b>', tugas: JALUR_TUGAS, catatan: '10 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket3', waktu: 5, n: 'Tiket', p: 3, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP3', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'Diagonal persegi bersisi 10 cm?', j: '10√2 cm' }, { t: 'Segitiga 30°-60°-90°, sisi terpendek 4. Sisi miringnya?', j: '8' }, { t: 'Tinggi segitiga sama sisi bersisi 8?', j: '4√3' }], catatan: TIKET_CAT },

  /* ===== PERTEMUAN 4: PENERAPAN TEOREMA PYTHAGORAS ===== */
  { tipe: 'ingat', id: 'ingat4', waktu: 5, n: 'Ingat', p: 4, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP3'],
    soal: [{ t: 'Diagonal persegi bersisi 5?', j: '5√2' }, { t: '30°-60°-90°, sisi miring 12. Sisi terpendek?', j: '6' }, { t: 'Sisi miring 5, sisi siku-siku 3. Sisi lainnya?', j: '4' }, { t: 'Soal lama: apakah 20, 21, 29 tripel Pythagoras?', j: 'Ya, 400 + 441 = 841 = 29²' }],
    catatan: 'Nomor 3 langsung dipakai pada cerita tangga hari ini.' },

  { tipe: 'cerita', id: 'cerita4', waktu: 6, n: 'Niteni', p: 4, label: 'Dunia nyata', judul: 'Memasang lampu asrama', adegan: adeganTangga, detik: 60,
    kisah: ['Lampu di dinding luar asrama padam dan harus diganti.', 'Pengurus menyandarkan tangga sepanjang 5 m ke dinding.', 'Kaki tangga diletakkan 3 m dari dinding supaya tidak tergelincir.'],
    tanya: '<b>Setinggi apa ujung atas tangga menyentuh dinding?</b> Apa yang terjadi bila kakinya digeser makin jauh?',
    catatan: 'Tanah dan dinding membentuk sudut siku-siku; tangga adalah sisi miring. Jawaban: 4 m.' },

  { tipe: 'tangga', id: 'eks4', waktu: 13, n: 'Niteni', p: 4, label: 'Eksplorasi', judul: 'Tangga yang bersandar di dinding',
    soal: [{ n: '1. Tangga 5 m', L: 5, jarak: [3, 4, 1, 2], tanya: 'Pilih jarak kaki tangga, lalu hitung tinggi ujung atasnya. Coba paling sedikit dua jarak.', a: 'Tangga adalah sisi miring, jadi tinggi = √(panjang tangga² − jarak kaki²). Makin jauh kakinya, makin rendah ujung atasnya.' },
           { n: '2. Tangga 13 m', L: 13, jarak: [5, 12, 8, 10], tanya: 'Tangga pemadam 13 m. Coba jarak yang menghasilkan tinggi bulat dan yang tidak.', a: 'Jarak 5 m menghasilkan tinggi 12 m dan jarak 12 m menghasilkan tinggi 5 m, karena 5, 12, 13 tripel Pythagoras. Jarak lain menghasilkan tinggi tidak bulat, misalnya √105 ≈ 10,25 m.' }],
    catatan: 'Tanyakan mengapa tangga tidak boleh terlalu tegak atau terlalu landai. Kaitkan dengan keselamatan saat memasang lampu.' },

  { tipe: 'konsep', id: 'konsep4', waktu: 6, n: 'Niteni', p: 4, label: 'Konsep', judul: 'Langkah memecahkan masalah Pythagoras',
    tab: [{ n: 'Langkah', h: '<ol><li>Gambar sketsa dan tandai sudut siku-siku.</li><li>Tentukan sisi miring.</li><li>Tulis c² = a² + b², lalu hitung.</li><li>Periksa: masuk akalkah hasilnya?</li></ol>' },
          { n: 'Contoh situasi', h: '<ul><li>Tangga di dinding</li><li>Diagonal lapangan atau layar</li><li>Jalan pintas memotong lapangan</li><li>Tali layang-layang dan tingginya</li></ul>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Langsung menjumlahkan semua angka.</b> Tentukan dulu mana sisi miring.</li><li><b>Satuan berbeda.</b> Samakan dulu, misalnya cm dan m.</li></ul>' }],
    catatan: 'Minta murid menyebut contoh lain di pondok: tiang bendera dengan tali penahan, atap asrama, dan sebagainya.' },

  { tipe: 'langkah', id: 'contoh4', waktu: 7, n: 'Nirokke', p: 4, label: 'Contoh', judul: 'Jalan pintas memotong lapangan',
    soal: 'Lapangan pondok berbentuk persegi panjang 40 m × 30 m. Ahmad berjalan dari satu pojok ke pojok seberang lewat pinggir, Bilal lewat diagonal. Berapa meter Bilal lebih pendek?',
    langkah: [['Lewat pinggir', baris('40 + 30 = 70 m')], ['Lewat diagonal', baris('d² = 40² + 30² | = 1.600 + 900 = 2.500 | d = 50 m')], ['Selisih', baris('70 − 50 = 20 m')]],
    gambar: k => segitigaSikuSVG({ x: 40, y: 30, lx: '40 m', ly: '30 m', lc: k >= 1 ? 'd = 50 m' : 'd = ?', judul: 'Lapangan 40 m × 30 m', kotak: k >= 2 ? 'Bilal 20 m lebih pendek' : '' }),
    catatan: 'Ingatkan: memotong taman yang ditanami tetap tidak boleh walaupun lebih pendek.' },

  { tipe: 'penentu', id: 'penentu4', waktu: 5, n: 'Nirokke', p: 4, label: 'Penentu', judul: 'Penerapan', tp: ['TP4'], ulang: 'eks4',
    soal: [{ id: 'P-07', tp: 'TP4', soal: 'Tangga 10 m bersandar di dinding, kakinya 6 m dari dinding. Tinggi ujung atasnya …', kunci: 0, alasan: '10² − 6² = 100 − 36 = 64, √64 = 8 m.',
             opsi: [{ t: '8 m' }, { t: '4 m', s: 'Bukan 10 − 6; kuadratnya yang dikurangkan.' }, { t: '√136 m', s: 'Tangga sisi miring; kuadratnya dikurangkan, bukan dijumlahkan.' }, { t: '16 m', s: 'Tinggi tidak mungkin melebihi panjang tangga.' }] },
           { id: 'P-08', tp: 'TP4', soal: 'Layang-layang terbang dengan benang 25 m. Bayangannya di tanah 15 m dari Umar. Tinggi layang-layang dari tangan Umar …', kunci: 0, alasan: 'Benang sisi miring: 25² − 15² = 625 − 225 = 400, √400 = 20 m.',
             opsi: [{ t: '20 m' }, { t: '10 m', s: 'Bukan 25 − 15; kuadratnya yang dikurangkan.' }, { t: '40 m', s: 'Tinggi tidak mungkin melebihi panjang benang.' }, { t: '√850 m', s: 'Benang adalah sisi miring, jadi kuadratnya dikurangkan.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur4', waktu: 8, n: 'Nirokke', p: 4, label: 'Latihan bertingkat', judul: 'Lanjutkan isi gelasmu', durasi: 360, banyak: [2, 2, 1], tag: 'penerapan', soal: 'Kerjakan soal di tingkatmu. <b>Gambar sketsanya dulu.</b>', tugas: JALUR_TUGAS, catatan: '6 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'juara', id: 'juara', waktu: 6, n: 'Nambahi', p: 4, label: 'Soal juara', judul: 'Pilih satu soal, pikirkan sampai tuntas', durasi: 300,
    aturan: 'Lima menit. Dua menit pertama tanpa petunjuk. Tulis yang sudah dicoba, termasuk yang gagal.',
    soal: [{ id: 'J-01', tp: 'TP4', judul: 'Kucing di genting', t: 'Seekor kucing terjebak di atas genting. Aysha mengarahkan galah berkeranjang ke kucing itu. Jarak mendatar Aysha ke dinding 4 m, dan panjang galah dari tangannya sampai kucing 5 m.<br><br><b>a.</b> Berapa tinggi kucing di atas tangan Aysha?<br><b>b.</b> Tangan Aysha 1,5 m di atas tanah. Berapa tinggi kucing dari tanah?<br><b>c.</b> Bila Aysha mundur sehingga jaraknya 6 m, apakah galah 5 m masih cukup? Jelaskan.', petunjuk: ['Galah adalah sisi miring.', 'Pada c, sisi siku-siku 6 m lebih panjang dari galah.'],
             jawab: '<b>a.</b> √(5² − 4²) = 3 m. <b>b.</b> 3 + 1,5 = 4,5 m. <b>c.</b> Tidak; galah (sisi miring) harus lebih panjang dari jarak mendatar 6 m, sedangkan galah hanya 5 m.' },
           { id: 'J-02', tp: 'TP2', judul: 'Kusen jendela', t: 'Kusen jendela asrama tingginya 40,8 cm dan lebarnya 30,6 cm. Diagonalnya diukur 52,5 cm.<br><br><b>a.</b> Hitung 30,6² + 40,8².<br><b>b.</b> Berapa seharusnya diagonal kusen bila sudutnya siku-siku?<br><b>c.</b> Apakah kusen itu benar-benar persegi panjang? Jelaskan.', petunjuk: ['30,6² = 936,36 dan 40,8² = 1.664,64.', 'Bandingkan dengan 52,5² = 2.756,25.'],
             jawab: '<b>a.</b> 936,36 + 1.664,64 = 2.601. <b>b.</b> √2.601 = 51 cm. <b>c.</b> Bukan; diagonalnya 52,5 cm, lebih dari 51 cm, jadi sudut kusen sedikit tumpul, tidak siku-siku.' },
           { id: 'J-03', tp: 'TP4', judul: 'Jarak dua titik', t: 'Pada denah berpetak, asrama ada di titik A(1, 2) dan masjid di titik B(7, 10). Satu satuan petak mewakili 10 m.<br><br><b>a.</b> Berapa selisih mendatar dan selisih tegak kedua titik?<br><b>b.</b> Berapa jarak lurus A ke B dalam satuan petak?<br><b>c.</b> Berapa meter jarak sebenarnya?', petunjuk: ['Selisih mendatar 7 − 1, selisih tegak 10 − 2.', 'Kedua selisih adalah sisi siku-siku.'],
             jawab: '<b>a.</b> 6 dan 8. <b>b.</b> √(6² + 8²) = 10 satuan. <b>c.</b> 10 × 10 = 100 m.' }],
    catatan: 'J-01 dan J-02 diadaptasi dari Soal Latihan 2.2 buku. J-03 adalah pengayaan rumus jarak. Soal yang tidak terpakai menjadi tugas asrama.' },

  { tipe: 'karya', id: 'karya', waktu: 7, n: 'Nambahi', p: 4, label: 'Karya', judul: 'Pilih bentuk karyamu', durasi: 300,
    soal: 'Tunjukkan pemahamanmu dengan cara yang paling kamu sukai. Kelompok 3 atau 4 santri, cukup setengah halaman buku.',
    pilihan: [
      { t: '<b>Segitiga 3, 4, 5</b> dengan persegi pada setiap sisinya.', c: 'Luas perseginya 9, 16, dan 25. Karena 9 + 16 = 25, Teorema Pythagoras terlihat dari gambarnya.' },
      { t: '<b>Soal cerita tangga</b> yang bersandar di tembok, lengkap dengan kuncinya.', c: 'Tangga 5 m, kakinya 3 m dari tembok. Kunci: tingginya √(25 − 9) = √16 = 4 m.' },
      { t: 'Jelaskan <b>cara tukang membuat sudut siku-siku dengan tali</b>.', c: 'Tali dibagi 12 bagian sama panjang, lalu dibentuk segitiga 3, 4, 5. Karena 9 + 16 = 25, sudutnya siku-siku.' }],
    catatan: 'Nambahi dan diferensiasi produk: kelompok memilih menggambar, menulis, atau berbicara. Kriterianya sama untuk ketiganya: benar, jelas, ada alasan. 5 menit bekerja, 2 menit bertukar karya dengan kelompok sebelah; yang memilih berbicara menyampaikannya saat bertukar. Ketuk Contoh hanya bila kelompok buntu. Karya yang belum selesai diteruskan di asrama.' },

  { tipe: 'refleksi', id: 'refleksi', waktu: 3, n: 'Tutup', p: 4, label: 'Refleksi', judul: 'Sekarang, seberapa penuh gelasmu?',
    tujuan: [{ t: 'Aku bisa menghitung sisi segitiga siku-siku dengan Teorema Pythagoras.', ulang: 'eks1' }, { t: 'Aku bisa menentukan jenis segitiga dan mengenali tripel Pythagoras.', ulang: 'eks2' }, { t: 'Aku bisa memakai perbandingan sisi segitiga istimewa.', ulang: 'eks3' }, { t: 'Aku bisa memecahkan masalah sehari-hari dengan Teorema Pythagoras.', ulang: 'eks4' }],
    tiket: 'Jelaskan kepada temanmu: <b>bagaimana tukang tahu sudut fondasi siku-siku hanya dengan tali?</b>',
    contoh: 'Tukang membuat segitiga bersisi 3 m, 4 m, dan 5 m. Karena 3² + 4² = 5², menurut kebalikan Teorema Pythagoras sudut di depan sisi 5 m pasti siku-siku.',
    catatan: 'Penilaian diri 1 menit, penjelasan berpasangan 2 menit.' },

  { tipe: 'ingat', id: 'tiket4', waktu: 3, n: 'Tutup', p: 4, label: 'Tiket keluar', judul: 'Tiga soal penutup', hitung: true, tp: 'TP4', durasi: 150, ajakan: 'Kerjakan sendiri di selembar kertas. Hasilnya menentukan bagian yang diulang sebelum materi berikutnya.',
    soal: [{ t: 'Tangga 13 m, kakinya 5 m dari dinding. Tinggi ujung atasnya?', j: '12 m' }, { t: 'Diagonal layar 60 cm × 80 cm?', j: '100 cm' }, { t: 'Lapangan 24 m × 7 m. Selisih lewat pinggir dan lewat diagonal?', j: '31 − 25 = 6 m' }],
    catatan: TIKET_CAT },

  { tipe: 'rekap', waktu: 1, n: 'Tutup', p: 4, label: 'Rekap', judul: 'Hasil belajarmu di materi ini', catatan: 'Tutup dengan rekap. Tandai "Materi ini sudah selesai" saat mengakhiri pertemuan.' },

  /* ===== TAMBAHAN ===== */
  { tipe: 'benar-salah', id: 'bs4', waktu: 0, n: 'Tambahan', p: 0, label: 'Kuis cepat', judul: 'Benar atau salah?',
    pernyataan: [{ t: 'Pada soal tangga, tangga adalah sisi miring.', j: true, a: 'Tangga berada di depan sudut siku-siku antara dinding dan tanah.' }, { t: 'Diagonal layar 30 cm × 40 cm adalah 70 cm.', j: false, a: '√(900 + 1.600) = 50 cm.' }, { t: 'Makin jauh kaki tangga dari dinding, makin tinggi ujung atasnya.', j: false, a: 'Panjang tangga tetap, jadi ujung atasnya makin rendah.' }],
    catatan: 'Murid menjawab dulu di buku, baru ketuk jawaban.' },

  { tipe: 'kuis', id: 'kuis', waktu: 0, n: 'Tambahan', p: 0, label: 'Kuis', judul: 'Cek pemahamanmu', jumlah: { 1: 2, 2: 2, 3: 1 }, catatan: 'Lima soal acak dari seluruh materi, jadi dipakai sesudah pertemuan 4.' },
  { tipe: 'latihan', id: 'latihan', waktu: 0, n: 'Tambahan', p: 0, label: 'Latihan tambahan', judul: 'Soal selalu baru', levelNama: ['Satu langkah', 'Dua langkah', 'Bernalar'], catatan: 'Soal dibuat acak dengan angka berbeda dari seluruh materi.' }
];

/* BANK SOAL. tag: konsep, tripel, istimewa, penerapan. Jawaban berupa bilangan bulat positif. Bentuk butirnya dijelaskan di plsv/isi.js. */
const beda = (o, ulang) => new Set([o.jawab, ...o.salah.map(s => s[0])]).size === o.salah.length + 1 && o.salah.every(s => Number.isInteger(s[0]) && s[0] > 0) && Number.isInteger(o.jawab) && o.jawab > 0 ? o : ulang();
const TRIPEL = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41]];
const tripelAcak = (maks = 60) => { const pil = []; TRIPEL.forEach(t => { for (let k = 1; k * t[2] <= maks; k++) pil.push(t.map(v => v * k)); }); return P(pil); };
const BANK = [
  { id: 'L1-G1', tag: 'konsep', level: 1, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menghitung sisi miring segitiga siku-siku', gen() { const [a, b, c] = tripelAcak(50);
    return beda({ soal: `Sisi siku-siku sebuah segitiga ${a} cm dan ${b} cm. Panjang sisi miringnya … cm.`, jawab: c, label: 'cm', salah: [[a + b, 'Yang dijumlahkan kuadratnya, bukan panjangnya.'], [a * a + b * b, 'Hasil itu masih c²; akarkan dulu.'], [Math.abs(b - a) || c + 1, 'Untuk sisi miring, kuadrat sisi siku-siku dijumlahkan.']], petunjuk: ['c² = a² + b².', `${a}² + ${b}² = ${a * a + b * b}.`], langkah: [`c² = ${a}² + ${b}² = ${a * a} + ${b * b} = ${c * c}`, `c = √${c * c} = ${c} cm`] }, () => this.gen()); } },
  { id: 'L2-G1', tag: 'konsep', level: 2, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menghitung sisi siku-siku bila sisi miring diketahui', gen() { const [a, b, c] = tripelAcak(50);
    return beda({ soal: `Sisi miring segitiga siku-siku ${c} cm dan satu sisi siku-sikunya ${a} cm. Panjang sisi siku-siku lainnya … cm.`, jawab: b, label: 'cm', salah: [[c - a, 'Bukan selisih panjangnya; kuadratnya yang dikurangkan.'], [c * c - a * a, 'Hasil itu masih kuadrat; akarkan dulu.'], [c + a, 'Mencari sisi siku-siku berarti mengurangkan kuadrat.']], petunjuk: ['a² = c² − b².', `${c}² − ${a}² = ${c * c - a * a}.`], langkah: [`b² = ${c}² − ${a}² = ${c * c} − ${a * a} = ${b * b}`, `b = √${b * b} = ${b} cm`] }, () => this.gen()); } },
  { id: 'L3-G1', tag: 'konsep', level: 3, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menyatakan sisi miring dalam bentuk akar', gen() { const a = R(2, 9), b = R(2, 9), n = a * a + b * b; if (Number.isInteger(Math.sqrt(n))) return this.gen();
    return beda({ soal: `Sisi siku-siku ${a} cm dan ${b} cm. Sisi miringnya √… cm. Bilangan di dalam akar adalah …`, jawab: n, label: '', salah: [[a + b, 'Yang dijumlahkan kuadratnya.'], [(a + b) * (a + b), 'Kuadratkan masing-masing sisi, baru jumlahkan.'], [Math.abs(a * a - b * b) || n + 1, 'Untuk sisi miring, kuadratnya dijumlahkan.']], petunjuk: ['c² = a² + b².', 'Bila hasilnya bukan kuadrat sempurna, sisi miring ditulis √(a² + b²).'], langkah: [`c² = ${a * a} + ${b * b} = ${n}`, `c = √${n} cm`] }, () => this.gen()); } },

  { id: 'L1-G2', tag: 'tripel', level: 1, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Melengkapi tripel Pythagoras', gen() { const [a, b, c] = tripelAcak(60);
    return beda({ soal: `Lengkapi tripel Pythagoras ${a}, ${b}, … .`, jawab: c, label: '', salah: [[a + b, 'Tripel memenuhi c² = a² + b², bukan c = a + b.'], [b + 1, 'Bilangan berurutan belum tentu tripel.'], [c + 1, `Periksa: c² harus sama dengan ${a * a + b * b}.`]], petunjuk: ['Cari c dengan c² = a² + b².', `${a}² + ${b}² = ${a * a + b * b}.`], langkah: [`${a}² + ${b}² = ${a * a + b * b}`, `c = √${a * a + b * b} = ${c}`] }, () => this.gen()); } },
  { id: 'L2-G2', tag: 'tripel', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Membuat tripel dengan rumus p² − q², 2pq, p² + q²', gen() { const p = R(2, 7), q = R(1, p - 1);
    return beda({ soal: `Dengan p = ${p} dan q = ${q}, rumus p² − q², 2pq, p² + q² menghasilkan tripel Pythagoras. Sisi terpanjangnya adalah …`, jawab: p * p + q * q, label: '', salah: [[p * p - q * q, 'Itu p² − q², bukan sisi terpanjang.'], [2 * p * q, 'Itu 2pq, bukan sisi terpanjang.'], [(p + q) * (p + q), 'p² + q² bukan (p + q)².']], petunjuk: ['Sisi terpanjang = p² + q².', `${p}² + ${q}².`], langkah: [`p² − q² = ${p * p - q * q}, 2pq = ${2 * p * q}`, `p² + q² = ${p * p} + ${q * q} = ${p * p + q * q}`] }, () => this.gen()); } },
  { id: 'L3-G2', tag: 'tripel', level: 3, tp: 'TP2', kognitif: 'C4', tipe: 'gen', indikator: 'Menentukan sisi agar segitiga tumpul', gen() { const a = R(3, 9), b = R(a, 12), s = a * a + b * b, x = Math.floor(Math.sqrt(s)) + 1; if (x >= a + b) return this.gen();
    return beda({ soal: `Segitiga bersisi ${a}, ${b}, dan x, dengan x sisi terpanjang dan bilangan bulat. Nilai x terkecil agar segitiga itu tumpul adalah …`, jawab: x, label: '', salah: [[x - 1, `Periksa: ${x - 1}² = ${(x - 1) ** 2} belum lebih dari ${s}.`], [a + b, 'Sisi terpanjang harus kurang dari jumlah dua sisi lain.'], [s, 'Itu a² + b², bukan panjang sisi.']], petunjuk: ['Tumpul berarti x² > a² + b².', `${a}² + ${b}² = ${s}; cari bilangan bulat terkecil yang kuadratnya lebih dari ${s}.`], langkah: [`a² + b² = ${s}`, `${x - 1}² = ${(x - 1) ** 2} ${(x - 1) ** 2 === s ? '=' : '<'} ${s}, ${x}² = ${x * x} > ${s}`, `x = ${x} (dan ${x} < ${a + b})`] }, () => this.gen()); } },

  { id: 'L1-G3', tag: 'istimewa', level: 1, tp: 'TP3', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan diagonal persegi', gen() { const s = R(2, 15);
    return beda({ soal: `Diagonal persegi bersisi ${s} cm adalah …√2 cm. Bilangan yang tepat adalah …`, jawab: s, label: '', salah: [[2 * s, 'Diagonal persegi s√2, bukan 2s√2.'], [s * s, 'Itu luas persegi.'], [s + 2, 'Diagonal persegi bersisi s adalah s√2.']], petunjuk: ['Segitiga 45°-45°-90°: s : s : s√2.', `Diagonal = ${s}√2.`], langkah: [`d² = ${s}² + ${s}² = ${2 * s * s}`, `d = √${2 * s * s} = ${s}√2 cm`] }, () => this.gen()); } },
  { id: 'L2-G3', tag: 'istimewa', level: 2, tp: 'TP3', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan sisi segitiga 30°-60°-90° dari sisi miring', gen() { const s = R(2, 12);
    return beda({ soal: `Segitiga 30°-60°-90° bersisi miring ${2 * s} cm. Sisi di depan sudut 60° adalah …√3 cm. Bilangan yang tepat adalah …`, jawab: s, label: '', salah: [[2 * s, 'Sisi miring 2s; sisi di depan 60° adalah s√3.'], [s * 3, 'Itu bukan s√3.'], [s + 1, `Sisi terpendek ${2 * s} : 2 = ${s}.`]], petunjuk: ['Perbandingan 1 : √3 : 2.', `Sisi terpendek = ${2 * s} : 2.`], langkah: [`sisi terpendek = ${2 * s} : 2 = ${s}`, `sisi di depan 60° = ${s}√3 cm`] }, () => this.gen()); } },
  { id: 'L3-G3', tag: 'istimewa', level: 3, tp: 'TP3', kognitif: 'C4', tipe: 'gen', indikator: 'Menghitung luas segitiga sama sisi', gen() { const s = R(2, 9);
    return beda({ soal: `Luas segitiga sama sisi bersisi ${2 * s} cm adalah …√3 cm². Bilangan yang tepat adalah …`, jawab: s * s, label: '', salah: [[2 * s * s, 'Luas = ½ × alas × tinggi; jangan lupa setengahnya.'], [s, `Tinggi ${s}√3; luas ½ × ${2 * s} × ${s}√3.`], [4 * s * s, 'Itu alas × alas, bukan ½ × alas × tinggi.']], petunjuk: [`Tinggi = ${s}√3 (setengah segitiga 30°-60°-90°).`, 'Luas = ½ × alas × tinggi.'], langkah: [`tinggi = ${s}√3`, `luas = ½ × ${2 * s} × ${s}√3 = ${s * s}√3 cm²`] }, () => this.gen()); } },

  { id: 'L1-G4', tag: 'penerapan', level: 1, tp: 'TP4', kognitif: 'C3', tipe: 'gen', indikator: 'Menghitung tinggi ujung tangga', gen() { const [a, b, c] = tripelAcak(30);
    return beda({ soal: `Tangga ${c} m bersandar di dinding. Kakinya ${a} m dari dinding. Tinggi ujung atas tangga … m.`, jawab: b, label: 'm', salah: [[c - a, 'Bukan selisih panjang; kuadratnya yang dikurangkan.'], [c * c - a * a, 'Hasil itu masih kuadrat; akarkan dulu.'], [c + a, 'Tinggi tidak mungkin melebihi panjang tangga.']], petunjuk: ['Tangga adalah sisi miring.', `t² = ${c}² − ${a}².`], langkah: [`t² = ${c * c} − ${a * a} = ${b * b}`, `t = ${b} m`] }, () => this.gen()); } },
  { id: 'L2-G4', tag: 'penerapan', level: 2, tp: 'TP4', kognitif: 'C3', tipe: 'gen', indikator: 'Menghitung diagonal persegi panjang', gen() { const [a, b, c] = tripelAcak(60);
    return beda({ soal: `Layar berbentuk persegi panjang ${b} cm × ${a} cm. Panjang diagonalnya … cm.`, jawab: c, label: 'cm', salah: [[a + b, 'Yang dijumlahkan kuadratnya, bukan panjangnya.'], [a * a + b * b, 'Hasil itu masih kuadrat; akarkan dulu.'], [2 * (a + b), 'Itu keliling layar.']], petunjuk: ['Diagonal adalah sisi miring segitiga siku-siku.', `d² = ${b}² + ${a}².`], langkah: [`d² = ${b * b} + ${a * a} = ${c * c}`, `d = ${c} cm`] }, () => this.gen()); } },
  { id: 'L3-G4', tag: 'penerapan', level: 3, tp: 'TP4', kognitif: 'C4', tipe: 'gen', indikator: 'Menghitung jarak yang dihemat lewat diagonal', gen() { const [a, b, c] = tripelAcak(80);
    return beda({ soal: `Lapangan berbentuk persegi panjang ${b} m × ${a} m. Berapa meter lebih pendek berjalan lewat diagonal daripada lewat dua sisinya?`, jawab: a + b - c, label: 'm', salah: [[c, 'Itu panjang diagonalnya, belum selisihnya.'], [a + b, 'Itu panjang lewat pinggir.'], [a + b + c, 'Yang ditanya selisih, bukan jumlah.']], petunjuk: ['Hitung diagonal dengan Pythagoras.', `Lewat pinggir ${a} + ${b} = ${a + b} m.`], langkah: [`d = √(${b * b} + ${a * a}) = ${c} m`, `${a + b} − ${c} = ${a + b - c} m`] }, () => this.gen()); } },

  { id: 'L1-01', level: 1, tp: 'TP1', kognitif: 'C1', tipe: 'pg', indikator: 'Mengenali sisi miring', soal: 'Pada segitiga siku-siku, sisi miring adalah sisi …', opsi: ['di depan sudut siku-siku', 'yang mendatar', 'yang paling pendek', 'yang tegak'], kunci: 0, pembahasan: 'Sisi miring (hipotenusa) berada di depan sudut siku-siku dan paling panjang.' },
  { id: 'L1-02', level: 1, tp: 'TP1', kognitif: 'C2', tipe: 'bs', indikator: 'Memahami syarat Teorema Pythagoras', soal: 'Teorema Pythagoras berlaku untuk semua segitiga.', kunci: false, pembahasan: 'Teorema Pythagoras hanya berlaku untuk segitiga siku-siku.' },
  { id: 'L1-03', level: 1, tp: 'TP1', kognitif: 'C3', tipe: 'pg', indikator: 'Menghitung sisi miring', soal: 'Sisi siku-siku 6 cm dan 8 cm. Sisi miringnya …', opsi: ['10 cm', '14 cm', '100 cm', '48 cm'], kunci: 0, pembahasan: '6² + 8² = 100, √100 = 10 cm.' },
  { id: 'L2-01', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'pg', indikator: 'Menentukan jenis segitiga', soal: 'Segitiga bersisi 9 cm, 12 cm, 15 cm adalah segitiga …', opsi: ['siku-siku', 'lancip', 'tumpul', 'sama sisi'], kunci: 0, pembahasan: '15² = 225 = 9² + 12², jadi siku-siku.' },
  { id: 'L2-02', level: 2, tp: 'TP2', kognitif: 'C2', tipe: 'bs', indikator: 'Mengenali tripel Pythagoras', soal: '8, 15, 17 adalah tripel Pythagoras.', kunci: true, pembahasan: '8² + 15² = 64 + 225 = 289 = 17².' },
  { id: 'L2-03', level: 2, tp: 'TP3', kognitif: 'C3', tipe: 'pg', indikator: 'Menghitung diagonal persegi', soal: 'Diagonal persegi bersisi 7 cm adalah …', opsi: ['7√2 cm', '14 cm', '7√3 cm', '49 cm'], kunci: 0, pembahasan: 'Diagonal persegi = s√2 = 7√2 cm.' },
  { id: 'L3-01', level: 3, tp: 'TP3', kognitif: 'C4', tipe: 'pg', indikator: 'Menghitung sisi segitiga 30°-60°-90°', soal: 'Segitiga 30°-60°-90° bersisi miring 12 cm. Sisi di depan sudut 30° adalah …', opsi: ['6 cm', '6√3 cm', '12√2 cm', '24 cm'], kunci: 0, pembahasan: 'Sisi di depan 30° setengah sisi miring: 6 cm.' },
  { id: 'L3-02', level: 3, tp: 'TP4', kognitif: 'C4', tipe: 'pg', indikator: 'Menyelesaikan masalah tangga', soal: 'Tangga 10 m bersandar di dinding dengan ujung atas 8 m dari tanah. Jarak kaki tangga ke dinding …', opsi: ['6 m', '2 m', '18 m', '√164 m'], kunci: 0, pembahasan: '10² − 8² = 36, √36 = 6 m.' }
];
