/* @file: ruang-datar/isi.js. Seluruh isi materi ini. Mesinnya ada di folder mesin/. */
"use strict";
/* =====================================================================
   ===================  EDIT KONTEN DI SINI  ============================
   Isi: Bangun Ruang Sisi Datar (Matematika, Kelas IX). Mengikuti Bab 2 subbab A–C Buku Siswa Matematika Kelas IX (Kristanto dkk., 2022).
   WAKTU: tiap pertemuan 2 JP x 35 menit = 70 menit, seluruhnya 4 pertemuan = 280 menit.
   Pertemuan 1: jenis bangun ruang, unsur, jaring-jaring. Pertemuan 2: luas permukaan kubus, balok, prisma.
   Pertemuan 3: luas permukaan limas dan volume kubus, balok, prisma. Pertemuan 4: volume limas dan perubahan skala.
   Ukuran bangun dijelaskan di mesin/datar.js.
   ===================================================================== */
const CONFIG = {
  judul: 'Bangun Ruang Sisi Datar', mapel: 'Matematika', kelas: 'IX', fase: 'D',
  guru: 'Pak Hazz', sekolah: 'MTs An-Nawawi 01 Berjan', jenjang: 'mts', model: 'discovery',
  id: 'ruang-datar', singkat: 'Ruang datar', pertemuan: 4, jp: 2, menitJP: 35,
  tp: { TP1: 'Mengidentifikasi jenis bangun ruang sisi datar beserta unsur dan jaring-jaringnya.', TP2: 'Menentukan luas permukaan kubus, balok, prisma, dan limas serta memakainya dalam masalah.', TP3: 'Menentukan volume kubus, balok, prisma, dan limas, termasuk pengaruh perubahan skala, serta memakainya dalam masalah.' },
  kbc: { cinta: ['Cinta Lingkungan', 'Cinta Ilmu'], dpl: ['Penalaran kritis', 'Kreativitas'],
    integrasi: 'Islam melarang sikap berlebih-lebihan (isrāf), misalnya dalam QS. Al-A\'raf: 31. Dengan menghitung luas permukaan dan volume, santri dapat memilih kemasan yang memuat isi sama dengan bahan lebih sedikit, sehingga sampah kemasan berkurang.',
    nilai: { t: 'Dua kemasan memuat isi yang sama, tetapi yang satu memakai karton lebih sedikit. Mana yang kamu pilih, dan mengapa?', contoh: 'Kemasan yang hemat karton, karena bahannya lebih sedikit dan sampahnya juga lebih sedikit.' } }
};

const PENENTU_CAT = 'Pertanyaan penentu. 1 menit berpikir sendiri, angkat kartu bersama, hitung, buka jawaban. 80% ke atas: lanjut. 50 sampai 79%: murid saling menjelaskan alasan 2 menit, lalu soal lain. Di bawah 50%: tekan tombol Ulang. Yang dibahas adalah alasannya, bukan siapa yang salah. Tanpa kartu: jari 1 sampai 4.';
const TIKET_CAT = 'Tiga menit mengerjakan, dua menit mencocokkan. Minta murid yang benar 2 atau 3 soal mengangkat tangan, lalu ketik jumlahnya. Bila di bawah 80%, tujuan ini ditandai "perlu diulang" saat pertemuan diakhiri lewat Ruang guru.';
const JALUR_CAT = 'Diferensiasi proses: tujuan sama, titik mulai dan bantuannya berbeda. Dampingi dulu kelompok Mengisi. Tombol Petunjuk dan Jawaban bekerja per tingkat. Soal baru mengganti semua soal dengan angka lain.';
const JALUR_TUGAS = ['Boleh memakai petunjuk dan menggambar jaring-jaringnya dulu. Dua benar tanpa petunjuk? Pindah ke Menambah.', 'Tulis rumus, substitusi, lalu hitung, runtut ke bawah. Dua benar berturut-turut? Pindah ke Berbagi.', 'Selesaikan, lalu dampingi satu teman di tingkat Mengisi. Beri pertanyaan, bukan jawaban.'];
const AJAK_TIKET = 'Kerjakan sendiri di selembar kertas. Hasilnya dipakai untuk menyiapkan pertemuan berikutnya.';
const baris = t => t.split(' | ').join('<br>');
const RUMUS = `<table class="tb-m"><tbody><tr><th scope="col">Bangun</th><th scope="col">Luas permukaan</th><th scope="col">Volume</th></tr><tr><td>Kubus</td><td>6s²</td><td>s³</td></tr><tr><td>Balok</td><td>2(pl + pt + lt)</td><td>p × l × t</td></tr><tr><td>Prisma</td><td>2 × luas alas + keliling alas × t</td><td>luas alas × t</td></tr><tr><td>Limas</td><td>luas alas + jumlah luas sisi tegak</td><td>⅓ × luas alas × t</td></tr></tbody></table>`;

const SLIDES = [
  /* ===== PERTEMUAN 1: JENIS, UNSUR, JARING-JARING ===== */
  { tipe: 'judul', waktu: 3, n: 'Buka', p: 1, judul: 'Bangun Ruang Sisi Datar',
    pasang: w => { adeganKemasan(w).tampil(1); w.querySelector('svg').setAttribute('preserveAspectRatio', 'xMidYMid meet'); }, sub: 'Kemasan di koperasi, kotak amal masjid, kolam ikan pondok, dan kotak kurma. Berapa bahan untuk membuatnya, dan berapa isinya?',
    catatan: 'Materi ini empat pertemuan: jenis dan jaring-jaring; luas permukaan kubus, balok, prisma; luas limas dan volume prisma; volume limas dan perubahan skala. Bawa kardus bekas bila ada. Tekan Mulai jam saat pelajaran dimulai.' },

  { tipe: 'materi', id: 'tujuan', waktu: 2, n: 'Buka', p: 1, label: 'Tujuan', judul: 'Apa yang akan kamu capai di materi ini?', penanda: 'TP', poin: [CONFIG.tp.TP1, CONFIG.tp.TP2, CONFIG.tp.TP3],
    catatan: 'Tujuan pembelajaran ini rumusan kerja; cocokkan dengan CP dan ATP resmi madrasah.' },

  { tipe: 'cek', id: 'cek', waktu: 7, n: 'Buka', p: 1, label: 'Cek awal', judul: 'Seberapa isi gelasmu hari ini?', gelas: 'Gelas setiap orang tidak sama penuh, dan itu wajar. Kita lihat dulu isinya, lalu kita isi bersama.',
    soal: 'Kerjakan tiga soal ini di buku, sendiri, 3 menit. Tidak dinilai.',
    butir: [{ t: 'Luas persegi panjang 6 cm × 4 cm?', j: '24 cm²' }, { t: 'Luas segitiga dengan alas 6 cm dan tinggi 5 cm?', j: '15 cm²' }, { t: 'Keliling segitiga dengan sisi 3, 4, dan 5 cm?', j: '12 cm' }],
    jalur: ['Luas persegi panjang, dengan petunjuk', 'Luas segitiga', 'Keliling segitiga, lalu membantu teman'],
    catatan: 'Ketiganya dipakai untuk luas permukaan: sisi balok berupa persegi panjang, alas prisma dan sisi tegak limas berupa segitiga, dan keliling alas dipakai pada rumus prisma.' },

  { tipe: 'cerita', id: 'cerita1', waktu: 6, n: 'Niteni', p: 1, label: 'Dunia nyata', judul: 'Kemasan di koperasi santri', adegan: adeganKemasan, detik: 60,
    kisah: ['Rak koperasi santri penuh kemasan dengan bentuk berbeda.', 'Ada kotak sabun, dadu, kemasan cokelat, dan hiasan meja.', 'Bila sebuah kardus dibuka dan diratakan, terbentuk pola dari beberapa bangun datar.'],
    tanya: '<b>Bagaimana cara mengelompokkan kemasan ini?</b> Apa yang sama dan apa yang berbeda?',
    catatan: 'Arahkan ke ciri: banyak alas, bentuk alas, bentuk sisi tegak. Bila ada kardus bekas, buka di depan kelas untuk memperkenalkan jaring-jaring.' },

  { tipe: 'pilihjaring', id: 'eks1a', waktu: 12, n: 'Niteni', p: 1, label: 'Eksplorasi', judul: 'Mana yang bisa dilipat menjadi kubus?',
    soal: 'Setiap pola terdiri atas 6 persegi. Ketuk pola yang <b>bisa dilipat menjadi kubus</b>, lalu tekan Periksa. Bayangkan satu persegi sebagai alas.',
    pola: [{ sel: [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]], jaring: true, a: 'bentuk salib: empat persegi melingkar, satu tutup, satu alas.' },
           { sel: [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]], jaring: false, a: 'ada empat persegi yang membentuk persegi besar 2 × 2. Saat dilipat, dua sisi bertumpuk.' },
           { sel: [[0, 0], [1, 0], [2, 0], [2, 1], [3, 1], [4, 1]], jaring: true, a: 'dua baris tiga persegi yang bergeser: bisa dilipat menjadi kubus.' },
           { sel: [[0, 0], [3, 0], [0, 1], [1, 1], [2, 1], [3, 1]], jaring: false, a: 'kedua persegi di ujung berada di sisi yang sama, jadi keduanya menjadi tutup dan bertumpuk.' },
           { sel: [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]], jaring: true, a: 'bentuk tangga: setiap persegi menutup satu sisi yang berbeda.' },
           { sel: [[0, 0], [0, 1], [1, 1], [2, 1], [3, 1], [3, 2]], jaring: true, a: 'empat persegi melingkar, satu di atas ujung kiri dan satu di bawah ujung kanan.' }],
    catatan: 'Bila ada kertas, minta murid menggunting dan melipat satu pola yang diperdebatkan. Ada 11 jaring-jaring kubus yang berbeda; tantang murid mencari yang lain sebagai tugas.' },

  { tipe: 'konsep', id: 'konsep1', waktu: 8, n: 'Niteni', p: 1, label: 'Konsep', judul: 'Jenis dan unsur bangun ruang sisi datar',
    tab: [{ n: 'Prisma', h: '<p>Dua alas sejajar dan kongruen, sisi tegaknya persegi panjang. Namanya mengikuti bentuk alas: prisma segitiga, prisma segi lima.</p><p>Kubus termasuk balok, dan balok termasuk prisma segi empat.</p>' },
          { n: 'Limas', h: '<p>Satu alas segi-n, sisi tegaknya segitiga yang bertemu di satu titik puncak. Namanya mengikuti alas: limas segi empat, limas segi enam.</p>' },
          { n: 'Unsur', h: '<table class="tb-m"><tbody><tr><th scope="col"></th><th scope="col">Sisi</th><th scope="col">Rusuk</th><th scope="col">Titik sudut</th></tr><tr><td>Prisma segi-n</td><td>n + 2</td><td>3n</td><td>2n</td></tr><tr><td>Limas segi-n</td><td>n + 1</td><td>2n</td><td>n + 1</td></tr></tbody></table>' },
          { n: 'Euler', h: '<p class="formula">S + T − R = 2</p><p>Berlaku untuk semua bangun ruang sisi datar. Contoh kubus: 6 + 8 − 12 = 2.</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Semua susunan 6 persegi jaring-jaring kubus.</b> Susunan yang memuat blok 2 × 2 tidak bisa.</li><li><b>Limas sama dengan prisma.</b> Limas hanya punya satu alas.</li><li><b>Rusuk dan sisi tertukar.</b> Sisi adalah bidang, rusuk adalah garis.</li></ul>' }],
    catatan: 'Minta murid mengisi tabel unsur sendiri dulu untuk prisma segitiga dan limas segi empat sebelum membuka tab Unsur.' },

  { tipe: 'jaringdatar', id: 'eks1b', waktu: 9, n: 'Niteni', p: 1, label: 'Eksplorasi', judul: 'Membuka bangun menjadi jaring-jaring',
    soal: [{ n: 'Kubus', bangun: 'kubus', s: 3, rumus: false, tanya: 'Hitung sisi, rusuk, dan titik sudut kubus. Lalu buka jaring-jaringnya: bangun datar apa yang terbentuk?', a: 'Kubus: 6 sisi persegi, 12 rusuk, 8 titik sudut. Warna sama menandai sisi yang berhadapan.' },
           { n: 'Balok', bangun: 'balok', p: 4, l: 3, t: 2, rumus: false, tanya: 'Balok juga punya 6 sisi. Mana saja yang ukurannya sama?', a: '6 sisi persegi panjang yang berpasangan, 12 rusuk, 8 titik sudut.' },
           { n: 'Prisma segitiga', bangun: 'prisma', sa: 4, sb: 3, sc: 5, t: 6, rumus: false, tanya: 'Hitung unsurnya sebelum membuka. Ada berapa segitiga pada jaring-jaringnya?', a: '5 sisi (2 segitiga, 3 persegi panjang), 9 rusuk, 6 titik sudut.' },
           { n: 'Limas segi empat', bangun: 'limas', s: 6, tl: 4, ts: 5, rumus: false, tanya: 'Limas hanya punya satu alas. Berapa sisi tegaknya?', a: '5 sisi (1 persegi, 4 segitiga), 8 rusuk, 5 titik sudut.' }],
    catatan: 'Cek rumus Euler pada setiap bangun: kubus 6 + 8 − 12 = 2, prisma segitiga 5 + 6 − 9 = 2, limas 5 + 5 − 8 = 2.' },

  { tipe: 'benar-salah', id: 'bs1', waktu: 4, n: 'Nirokke', p: 1, label: 'Kuis cepat', judul: 'Benar atau salah?',
    pernyataan: [{ t: 'Kubus termasuk balok.', j: true, a: 'Kubus adalah balok yang semua rusuknya sama panjang.' }, { t: 'Setiap susunan enam persegi adalah jaring-jaring kubus.', j: false, a: 'Susunan yang memuat blok 2 × 2, misalnya, tidak bisa dilipat menjadi kubus.' }, { t: 'Limas segi empat mempunyai 5 titik sudut.', j: true, a: '4 titik pada alas dan 1 titik puncak.' }, { t: 'Prisma segitiga mempunyai 6 rusuk.', j: false, a: 'Prisma segitiga mempunyai 9 rusuk: 3 + 3 pada alas dan 3 rusuk tegak.' }],
    catatan: 'Murid menjawab dulu di buku, baru ketuk jawaban.' },

  { tipe: 'penentu', id: 'penentu1', waktu: 5, n: 'Nirokke', p: 1, label: 'Penentu', judul: 'Jenis dan unsur bangun ruang', tp: ['TP1'], ulang: 'eks1b',
    soal: [{ id: 'P-01', tp: 'TP1', soal: 'Banyak rusuk prisma segi enam adalah …', kunci: 0, alasan: '6 + 6 rusuk pada kedua alas dan 6 rusuk tegak: 18.',
             opsi: [{ t: '18' }, { t: '12', s: 'Itu banyak titik sudut.' }, { t: '8', s: 'Itu banyak sisi.' }, { t: '6', s: 'Itu banyak rusuk satu alas saja.' }] },
           { id: 'P-02', tp: 'TP1', soal: 'Sebuah bangun mempunyai satu alas segi lima, dan sisi tegaknya segitiga yang bertemu di satu titik. Bangun itu adalah …', kunci: 0, alasan: 'Satu alas dan sisi tegak segitiga: limas. Alasnya segi lima.',
             opsi: [{ t: 'limas segi lima' }, { t: 'prisma segi lima', s: 'Prisma punya dua alas dan sisi tegak persegi panjang.' }, { t: 'kerucut', s: 'Kerucut beralas lingkaran dan bersisi lengkung.' }, { t: 'limas segi enam', s: 'Nama limas mengikuti bentuk alas, yaitu segi lima.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur1', waktu: 9, n: 'Nirokke', p: 1, label: 'Latihan bertingkat', judul: 'Isi gelasmu dari tempatmu sekarang', durasi: 420, banyak: [2, 2, 1], tag: 'unsur', soal: 'Kerjakan soal di tingkatmu. <b>Gambar bangunnya dulu bila perlu.</b>', tugas: JALUR_TUGAS, catatan: '7 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket1', waktu: 5, n: 'Tiket', p: 1, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP1', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'Banyak sisi, rusuk, dan titik sudut prisma segi lima?', j: '7 sisi, 15 rusuk, 10 titik sudut' }, { t: 'Gambar dua jaring-jaring kubus yang berbeda.', j: 'Misalnya bentuk salib dan bentuk tangga' }, { t: 'Cek rumus Euler pada limas segi empat.', j: '5 + 5 − 8 = 2' }], catatan: TIKET_CAT },

  /* ===== PERTEMUAN 2: LUAS PERMUKAAN KUBUS, BALOK, PRISMA ===== */
  { tipe: 'ingat', id: 'ingat2', waktu: 5, n: 'Ingat', p: 2, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP1'],
    soal: [{ t: 'Luas persegi panjang 8 × 5?', j: '40' }, { t: 'Luas segitiga dengan alas 8 dan tinggi 6?', j: '24' }, { t: 'Banyak sisi balok?', j: '6' }, { t: 'Soal lama: penyelesaian x + y = 9 dan x − y = 3?', j: '(6, 3)' }],
    catatan: 'Nomor 1 dan 2 dipakai untuk luas sisi balok dan alas prisma.' },

  { tipe: 'cerita', id: 'cerita2', waktu: 6, n: 'Niteni', p: 2, label: 'Dunia nyata', judul: 'Menyampul kotak amal masjid', adegan: adeganKotakAmal, detik: 60,
    kisah: ['Kotak amal masjid sudah kusam dan akan disampul kertas baru.', 'Ukurannya 30 cm × 20 cm × 40 cm.', 'Pengurus ingin membeli kertas secukupnya, tidak kurang dan tidak berlebihan.'],
    tanya: '<b>Berapa cm² kertas untuk menutup semua sisinya?</b> Sisi mana saja yang ukurannya sama?',
    catatan: 'Arahkan ke pasangan sisi: alas dan tutup, depan dan belakang, kiri dan kanan. Lubang kotak diabaikan dulu. Jawaban dibahas di slide Contoh: 5.200 cm².' },

  { tipe: 'jaringdatar', id: 'eks2', waktu: 13, n: 'Niteni', p: 2, label: 'Eksplorasi', judul: 'Luas permukaan adalah luas jaring-jaringnya',
    soal: [{ n: 'Balok 4 × 3 × 2', bangun: 'balok', p: 4, l: 3, t: 2, tanya: 'Perkirakan dulu luas permukaannya di buku. Lalu buka jaring-jaringnya dan cocokkan.', a: 'Tiga pasang sisi yang sama: L = 2(pl + pt + lt) = 2(12 + 8 + 6) = 52.' },
           { n: 'Kubus 5', bangun: 'kubus', s: 5, tanya: 'Semua sisi kubus sama. Tuliskan rumus cepatnya sebelum membuka.', a: 'Enam persegi yang sama: L = 6s² = 6 × 25 = 150.' },
           { n: 'Prisma segitiga', bangun: 'prisma', sa: 4, sb: 3, sc: 5, t: 10, tanya: 'Alas prisma segitiga siku-siku 3, 4, 5 dan tinggi prisma 10. Perhatikan: ketiga sisi tegak bisa digabung menjadi satu persegi panjang.', a: 'Sisi tegak bergabung menjadi persegi panjang (keliling alas) × t: 12 × 10 = 120. Ditambah 2 segitiga: 12. L = 132.' }],
    catatan: 'Tekankan temuan prisma: luas sisi tegak = keliling alas × tinggi prisma. Rumus ini berlaku untuk semua prisma, termasuk balok dan kubus.' },

  { tipe: 'konsep', id: 'konsep2', waktu: 8, n: 'Niteni', p: 2, label: 'Konsep', judul: 'Luas permukaan kubus, balok, dan prisma',
    tab: [{ n: 'Arti', h: '<p>Luas permukaan adalah jumlah luas semua sisi bangun ruang, sama dengan luas jaring-jaringnya. Satuannya satuan persegi, misalnya cm².</p>' },
          { n: 'Kubus dan balok', h: '<p class="formula">' + baris('Kubus: L = 6s² | Balok: L = 2(pl + pt + lt)') + '</p>' },
          { n: 'Prisma', h: '<p class="formula">L = 2 × luas alas + keliling alas × t</p><p>t adalah tinggi prisma (jarak kedua alas), bukan tinggi segitiga alas.</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Sisi berpasangan dihitung sekali.</b> Balok punya tiga pasang sisi.</li><li><b>Tinggi prisma tertukar dengan tinggi segitiga.</b></li><li><b>Satuan cm³.</b> Luas memakai cm², volume memakai cm³.</li></ul>' }],
    catatan: 'Minta murid menurunkan rumus balok dari rumus prisma: alas p × l, keliling 2(p + l).' },

  { tipe: 'langkah', id: 'contoh2', waktu: 8, n: 'Nirokke', p: 2, label: 'Contoh', judul: 'Kertas sampul kotak amal',
    soal: 'Kotak amal berbentuk balok berukuran p = 30 cm, l = 20 cm, t = 40 cm. Berapa cm² kertas untuk menutup seluruh permukaannya?',
    langkah: [['Pasangan sisi', baris('alas dan tutup: 2 × 30 × 20 = 1.200 | depan dan belakang: 2 × 30 × 40 = 2.400 | kiri dan kanan: 2 × 20 × 40 = 1.600')], ['Jumlah', baris('L = 1.200 + 2.400 + 1.600 | L = 5.200 cm²')], ['Dengan rumus', baris('L = 2(pl + pt + lt) | = 2(600 + 1.200 + 800) | = 5.200 cm²')]],
    gambar: k => k >= 1 ? jaringDatar({ bangun: 'balok', p: 30, l: 20, t: 40 }).svg : datarSVG([{ bangun: 'balok', p: 30, l: 20, t: 40 }], 560, 420, 'Kotak amal 30 × 20 × 40'),
    catatan: 'Tanyakan: perlukah kertas tambahan untuk lipatan? Dalam kehidupan nyata, kertas dibeli sedikit lebih banyak dari luas permukaan.' },

  { tipe: 'pasangkan', id: 'pasang2', waktu: 4, n: 'Nirokke', p: 2, label: 'Aktivitas', judul: 'Pasangkan bangun dengan rumus luasnya', instruksi: 'Ketuk satu bangun di kiri, lalu rumusnya di kanan.',
    pasangan: [{ k: 'Kubus', r: '6s²' }, { k: 'Balok', r: '2(pl + pt + lt)' }, { k: 'Prisma', r: '2 × luas alas + keliling alas × t' }, { k: 'Limas', r: 'luas alas + jumlah luas sisi tegak' }],
    catatan: 'Rumus limas dibahas pertemuan 3; biarkan murid menebak dari jaring-jaring limas di pertemuan 1.' },

  { tipe: 'benar-salah', id: 'bs2', waktu: 4, n: 'Nirokke', p: 2, label: 'Kuis cepat', judul: 'Benar atau salah?',
    pernyataan: [{ t: 'Luas permukaan bangun ruang sama dengan luas jaring-jaringnya.', j: true, a: 'Jaring-jaring memuat semua sisi bangun.' }, { t: 'Luas permukaan kubus dengan rusuk 4 cm adalah 64 cm².', j: false, a: '6 × 16 = 96 cm². 64 adalah volumenya.' }, { t: 'Luas permukaan balok 5 × 2 × 1 adalah 34.', j: true, a: '2(10 + 5 + 2) = 34.' }, { t: 'Luas permukaan prisma = luas alas × tinggi.', j: false, a: 'Itu rumus volume. Luas: 2 × luas alas + keliling alas × t.' }],
    catatan: 'Murid menjawab dulu di buku, baru ketuk jawaban.' },

  { tipe: 'penentu', id: 'penentu2', waktu: 5, n: 'Nirokke', p: 2, label: 'Penentu', judul: 'Luas permukaan prisma', tp: ['TP2'], ulang: 'eks2',
    soal: [{ id: 'P-03', tp: 'TP2', soal: 'Luas permukaan balok 6 cm × 4 cm × 3 cm adalah …', kunci: 0, alasan: '2(24 + 18 + 12) = 108 cm².',
             opsi: [{ t: '108 cm²' }, { t: '54 cm²', s: 'Belum dikali 2; setiap sisi punya pasangan.' }, { t: '72 cm²', s: 'Itu volume.' }, { t: '26 cm²', s: 'Itu 2 × (6 + 4 + 3): panjang rusuk dijumlah, bukan luas sisi.' }] },
           { id: 'P-04', tp: 'TP2', soal: 'Prisma beralas segitiga siku-siku dengan sisi 6, 8, 10 cm dan tinggi prisma 5 cm. Luas permukaannya …', kunci: 0, alasan: '2 × 24 + 24 × 5 = 48 + 120 = 168 cm².',
             opsi: [{ t: '168 cm²' }, { t: '120 cm²', s: 'Itu luas sisi tegak saja; alas dan tutup belum.' }, { t: '144 cm²', s: 'Segitiga baru dihitung satu.' }, { t: '216 cm²', s: 'Luas segitiga belum dibagi 2: ½ × 6 × 8 = 24.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur2', waktu: 12, n: 'Nirokke', p: 2, label: 'Latihan bertingkat', judul: 'Lanjutkan isi gelasmu', durasi: 600, banyak: [2, 2, 1], tag: 'luas', soal: 'Kerjakan soal di tingkatmu. <b>Sebutkan sisi-sisinya dulu.</b>', tugas: JALUR_TUGAS, catatan: '10 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket2', waktu: 5, n: 'Tiket', p: 2, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP2', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'Luas permukaan kubus rusuk 7 cm?', j: '294 cm²' }, { t: 'Luas permukaan balok 10 × 5 × 4 cm?', j: '220 cm²' }, { t: 'Rubik 4 × 4 akan ditempeli stiker persegi di semua sisinya. Berapa stiker?', j: '96 stiker' }], catatan: TIKET_CAT },

  /* ===== PERTEMUAN 3: LUAS LIMAS DAN VOLUME PRISMA ===== */
  { tipe: 'ingat', id: 'ingat3', waktu: 5, n: 'Ingat', p: 3, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP2'],
    soal: [{ t: 'Luas permukaan kubus rusuk 3?', j: '54' }, { t: 'Luas permukaan balok 3 × 2 × 1?', j: '22' }, { t: 'Sisi miring segitiga siku-siku 3 dan 4?', j: '5' }, { t: 'Soal lama: titik potong 2x + 5y = 10 dengan sumbu y?', j: '(0, 2)' }],
    catatan: 'Nomor 3 menyiapkan hubungan tinggi limas dan tinggi sisi tegak.' },

  { tipe: 'jaringdatar', id: 'eks3a', waktu: 8, n: 'Niteni', p: 3, label: 'Eksplorasi', judul: 'Luas permukaan limas',
    soal: [{ n: 'Alas 6, sisi tegak 5', bangun: 'limas', s: 6, tl: 4, ts: 5, tanya: 'Limas beralas persegi 6 dengan tinggi sisi tegak 5. Hitung luasnya di buku, lalu buka jaring-jaringnya.', a: 'L = luas alas + 4 segitiga = 36 + 4 × ½ × 6 × 5 = 36 + 60 = 96.' },
           { n: 'Alas 8, sisi tegak 5', bangun: 'limas', s: 8, tl: 3, ts: 5, tanya: 'Tinggi limas 3 dan tinggi sisi tegak 5. Mana yang dipakai untuk menghitung luas?', a: 'Luas memakai tinggi sisi tegak: 64 + 4 × ½ × 8 × 5 = 64 + 80 = 144.' },
           { n: 'Alas 10, tinggi 12', bangun: 'limas', s: 10, tl: 12, ts: 13, tanya: 'Kali ini yang diketahui tinggi limas 12. Cari dulu tinggi sisi tegaknya dengan Teorema Pythagoras.', a: 'ts² = 12² + 5² = 169, ts = 13. L = 100 + 4 × ½ × 10 × 13 = 100 + 260 = 360.' }],
    catatan: 'Gambar segitiga siku-siku di dalam limas: tinggi limas, setengah sisi alas, dan tinggi sisi tegak sebagai sisi miring.' },

  { tipe: 'konsep', id: 'konsep3a', waktu: 6, n: 'Niteni', p: 3, label: 'Konsep', judul: 'Luas permukaan limas',
    tab: [{ n: 'Rumus', h: '<p class="formula">L = luas alas + jumlah luas sisi tegak</p><p>Limas persegi: L = s² + 4 × ½ × s × ts.</p>' },
          { n: 'Dua tinggi', h: '<ul><li><b>Tinggi limas</b> t: dari puncak tegak lurus ke alas, dipakai untuk volume.</li><li><b>Tinggi sisi tegak</b> ts: tinggi segitiga sisi tegak, dipakai untuk luas.</li></ul><p class="formula">ts² = t² + (½s)²</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Memakai tinggi limas untuk luas segitiga.</b></li><li><b>Lupa ½</b> pada luas segitiga.</li><li><b>Alas tidak dihitung.</b></li></ul>' }],
    catatan: 'Untuk limas segi-n beraturan, rumus di buku memakai apotema; cukup dikenalkan bila waktu tersisa.' },

  { tipe: 'cerita', id: 'cerita3', waktu: 5, n: 'Niteni', p: 3, label: 'Dunia nyata', judul: 'Kolam ikan pondok', adegan: adeganKolam, detik: 60,
    kisah: ['Santri membersihkan kolam ikan di belakang asrama.', 'Kolam berbentuk balok dengan panjang 3 m, lebar 2 m, dan dalam 1 m.', 'Air diisi kembali dengan ember dari sumur.'],
    tanya: '<b>Berapa liter air untuk mengisi kolam sampai penuh?</b> Berapa ember bila satu ember berisi 15 liter?',
    catatan: 'Volume adalah banyak kubus satuan yang mengisi ruang. Jawaban dibahas di slide Contoh: 6.000 liter, 400 ember.' },

  { tipe: 'susun', id: 'eks3b', waktu: 10, n: 'Niteni', p: 3, label: 'Eksplorasi', judul: 'Menyusun kubus satuan',
    soal: [{ n: 'Balok 4 × 3 × 2', p: 4, l: 3, t: 2, opsi: ['9', '24', '52'], kunci: 1, tanya: 'Berapa kubus satuan untuk mengisi balok 4 × 3 × 2? Pilih tebakan, lalu susun per lapis.', a: 'Satu lapis 4 × 3 = 12 kubus, 2 lapis: 24. Volume balok = p × l × t.' },
           { n: 'Balok 5 × 3 × 4', p: 5, l: 3, t: 4, opsi: ['12', '60', '94'], kunci: 1, tanya: 'Hitung dulu isi satu lapis, lalu banyak lapisnya.', a: '15 kubus per lapis, 4 lapis: 60. Angka 94 adalah luas permukaannya, bukan volume.' },
           { n: 'Berlubang', p: 4, l: 4, t: 3, lubang: [2, 2], opsi: ['36', '48', '12'], kunci: 0, tanya: 'Balok 4 × 4 × 3 berlubang 2 × 2 di tengahnya, tembus dari atas ke bawah. Berapa kubusnya?', a: 'Satu lapis 16 − 4 = 12 kubus, 3 lapis: 36. Bisa juga 48 − 12.' }],
    catatan: 'Soal 3 mengikuti Contoh 2.7 di buku (balok berlubang). Ajak murid mencari dua strategi berbeda.' },

  { tipe: 'konsep', id: 'konsep3b', waktu: 7, n: 'Niteni', p: 3, label: 'Konsep', judul: 'Volume kubus, balok, dan prisma',
    tab: [{ n: 'Arti', h: '<p>Volume adalah banyak kubus satuan yang mengisi ruang di dalam bangun. Satuannya satuan kubik, misalnya cm³.</p>' },
          { n: 'Rumus', h: '<p class="formula">' + baris('Prisma: V = luas alas × t | Balok: V = p × l × t | Kubus: V = s³') + '</p>' },
          { n: 'Satuan', h: '<ul><li>1 liter = 1 dm³ = 1.000 cm³</li><li>1 m³ = 1.000 dm³ = 1.000 liter</li></ul>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Volume tertukar dengan luas permukaan.</b></li><li><b>Alas prisma segitiga tidak dibagi 2.</b></li><li><b>1 m³ = 100 liter.</b> Yang benar 1.000 liter.</li></ul>' }],
    catatan: 'Kaitkan: setiap lapis kubus satuan = luas alas, banyak lapis = tinggi. Karena itu volume prisma = luas alas × tinggi.' },

  { tipe: 'langkah', id: 'contoh3', waktu: 8, n: 'Nirokke', p: 3, label: 'Contoh', judul: 'Air kolam ikan',
    soal: 'Kolam berbentuk balok dengan panjang 3 m, lebar 2 m, dan dalam 1 m. Berapa liter air untuk mengisinya sampai penuh? Berapa ember bila satu ember berisi 15 liter?',
    langkah: [['Volume', baris('V = p × l × t | = 3 × 2 × 1 = 6 m³')], ['Liter', baris('1 m³ = 1.000 liter | 6 m³ = 6.000 liter')], ['Ember', baris('6.000 : 15 = 400 ember')]],
    gambar: () => datarSVG([{ bangun: 'balok', p: 3, l: 2, t: 1, gaya: { isi: 1 } }], 560, 420, 'Kolam 3 × 2 × 1 m'),
    catatan: 'Hubungkan dengan KBC: air yang dipakai ulang untuk kolam ikan tidak terbuang percuma.' },

  { tipe: 'benar-salah', id: 'bs3', waktu: 4, n: 'Nirokke', p: 3, label: 'Kuis cepat', judul: 'Benar atau salah?',
    pernyataan: [{ t: 'Volume balok 5 × 4 × 3 adalah 60.', j: true, a: '5 × 4 × 3 = 60.' }, { t: 'Volume prisma sama dengan luas alas dikali tinggi prisma.', j: true, a: 'Setiap lapis berisi sebanyak luas alas.' }, { t: '1 m³ sama dengan 100 liter.', j: false, a: '1 m³ = 1.000 liter.' }, { t: 'Tinggi sisi tegak limas sama dengan tinggi limas.', j: false, a: 'Tinggi sisi tegak adalah sisi miring segitiga siku-siku yang memuat tinggi limas, jadi lebih panjang.' }],
    catatan: 'Murid menjawab dulu di buku, baru ketuk jawaban.' },

  { tipe: 'penentu', id: 'penentu3', waktu: 5, n: 'Nirokke', p: 3, label: 'Penentu', judul: 'Luas limas dan volume prisma', tp: ['TP2', 'TP3'], ulang: 'eks3b',
    soal: [{ id: 'P-05', tp: 'TP2', soal: 'Luas permukaan limas beralas persegi dengan sisi 8 cm dan tinggi sisi tegak 5 cm adalah …', kunci: 0, alasan: '64 + 4 × ½ × 8 × 5 = 64 + 80 = 144 cm².',
             opsi: [{ t: '144 cm²' }, { t: '224 cm²', s: 'Luas segitiga belum dibagi 2.' }, { t: '80 cm²', s: 'Itu luas sisi tegak saja; alas belum.' }, { t: '84 cm²', s: 'Sisi tegak baru dihitung satu; ada empat.' }] },
           { id: 'P-06', tp: 'TP3', soal: 'Volume prisma beralas segitiga siku-siku dengan sisi siku 6 cm dan 8 cm, serta tinggi prisma 10 cm adalah …', kunci: 0, alasan: 'Luas alas ½ × 6 × 8 = 24, V = 24 × 10 = 240 cm³.',
             opsi: [{ t: '240 cm³' }, { t: '480 cm³', s: 'Luas segitiga belum dibagi 2.' }, { t: '24 cm³', s: 'Itu luas alas; kalikan dengan tinggi prisma.' }, { t: '288 cm³', s: 'Itu luas permukaan, bukan volume.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur3', waktu: 7, n: 'Nirokke', p: 3, label: 'Latihan bertingkat', judul: 'Isi gelasmu dari tempatmu sekarang', durasi: 300, banyak: [2, 2, 1], tag: 'volume', soal: 'Kerjakan soal di tingkatmu. <b>Luas memakai cm², volume memakai cm³.</b>', tugas: JALUR_TUGAS, catatan: '5 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket3', waktu: 5, n: 'Tiket', p: 3, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP3', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'Luas permukaan limas persegi dengan sisi 10 dan tinggi sisi tegak 12?', j: '340' }, { t: 'Volume balok 6 × 5 × 4 cm?', j: '120 cm³' }, { t: 'Akuarium 50 × 30 × 40 cm berisi penuh. Berapa liter airnya?', j: '60 liter' }], catatan: TIKET_CAT },

  /* ===== PERTEMUAN 4: VOLUME LIMAS DAN PERUBAHAN SKALA ===== */
  { tipe: 'ingat', id: 'ingat4', waktu: 5, n: 'Ingat', p: 4, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP3'],
    soal: [{ t: 'Volume kubus rusuk 4?', j: '64' }, { t: 'Volume prisma dengan luas alas 12 dan tinggi 5?', j: '60' }, { t: '1 liter = … cm³?', j: '1.000' }, { t: 'Luas permukaan kubus rusuk 2?', j: '24' }],
    catatan: 'Nomor 1 dan 4 dipakai lagi pada contoh perubahan skala.' },

  { tipe: 'cerita', id: 'cerita4', waktu: 5, n: 'Niteni', p: 4, label: 'Dunia nyata', judul: 'Dua kotak kurma', adegan: adeganKurma, detik: 60,
    kisah: ['Menjelang Ramadan, koperasi menjual kurma dalam dua jenis kotak.', 'Kotak balok dan kotak limas mempunyai alas dan tinggi yang sama.', 'Kotak balok Rp90.000, kotak limas Rp45.000.'],
    tanya: '<b>Kotak limas separuh harga. Apakah isinya juga separuh?</b> Mana yang lebih hemat?',
    catatan: 'Biarkan murid menebak. Jawaban ditemukan di eksplorasi berikutnya: isi limas hanya ⅓ balok, jadi kotak balok lebih hemat.' },

  { tipe: 'tuangdatar', id: 'eks4', waktu: 9, n: 'Niteni', p: 4, label: 'Eksplorasi', judul: 'Berapa kali limas mengisi balok?',
    soal: [{ n: 'Limas ke balok', dari: { bangun: 'limas', s: 4, tl: 6 }, ke: { bangun: 'balok', p: 4, l: 4, t: 6 }, tuang: 3, opsi: ['2 kali', '3 kali', '4 kali'], kunci: 1, tanya: 'Limas berisi beras dituang ke balok yang alas dan tingginya sama. <b>Berapa kali menuang sampai balok penuh?</b>', a: 'Tiga kali. Volume limas = ⅓ × volume prisma (balok) yang alas dan tingginya sama.' },
           { n: 'Limas pendek', dari: { bangun: 'limas', s: 6, tl: 3 }, ke: { bangun: 'balok', p: 6, l: 6, t: 3 }, tuang: 3, opsi: ['2 kali', '3 kali', '6 kali'], kunci: 1, tanya: 'Ukurannya berbeda: alas 6 dan tinggi 3. Apakah hasilnya tetap sama?', a: 'Tetap tiga kali, berapa pun ukurannya, asal alas dan tingginya sama.' }],
    catatan: 'Bila ada karton, buat limas dan prisma tanpa tutup dengan alas dan tinggi sama, lalu tuangkan beras seperti Eksplorasi 2.8 di buku. Kembali ke cerita kurma: kotak limas berisi ⅓ tetapi berharga ½, jadi lebih mahal.' },

  { tipe: 'konsep', id: 'konsep4', waktu: 6, n: 'Niteni', p: 4, label: 'Konsep', judul: 'Volume limas dan perubahan skala',
    tab: [{ n: 'Volume limas', h: '<p class="formula">V = ⅓ × luas alas × t</p><p>t adalah tinggi limas, bukan tinggi sisi tegak (ts).</p>' },
          { n: 'Ringkasan', h: RUMUS },
          { n: 'Perubahan skala', h: '<p>Bila semua ukuran bangun dikali k:</p><ul><li>luas permukaan menjadi k² kali,</li><li>volume menjadi k³ kali.</li></ul>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Lupa ⅓.</b> Tanpa ⅓, yang terhitung volume prisma.</li><li><b>Memakai tinggi sisi tegak untuk volume.</b></li><li><b>Rusuk 2 kali, volume 2 kali.</b> Yang benar 2³ = 8 kali.</li></ul>' }],
    catatan: 'Minta murid menjelaskan k³ dengan kubus satuan: rusuk 2 kali berarti panjang, lebar, dan tinggi masing-masing 2 kali.' },

  { tipe: 'langkah', id: 'contoh4', waktu: 7, n: 'Nirokke', p: 4, label: 'Contoh', judul: 'Volume dan luas limas',
    soal: 'Limas beralas persegi dengan sisi 6 cm dan tinggi 4 cm. Tentukan volume dan luas permukaannya.',
    langkah: [['Volume', baris('V = ⅓ × luas alas × t | = ⅓ × 36 × 4 = 48 cm³')], ['Tinggi sisi tegak', baris('ts² = 4² + 3² = 25 | ts = 5 cm')], ['Luas permukaan', baris('L = 36 + 4 × ½ × 6 × 5 | = 36 + 60 = 96 cm²')]],
    gambar: k => datarSVG([{ bangun: 'limas', s: 6, tl: 4, ts: k >= 2 ? 5 : 0 }], 560, 420, 'Limas alas 6 tinggi 4'),
    catatan: 'Tekankan: volume memakai tinggi limas (4), luas memakai tinggi sisi tegak (5).' },

  { tipe: 'langkah', id: 'contoh5', waktu: 7, n: 'Nirokke', p: 4, label: 'Contoh', judul: 'Kubus diperbesar dua kali',
    soal: 'Kubus dengan rusuk 2 cm diperbesar sehingga rusuknya 4 cm. Berapa kali luas permukaan dan volumenya bertambah?',
    langkah: [['Luas permukaan', baris('6 × 2² = 24 menjadi 6 × 4² = 96 | 96 : 24 = 4 = 2²')], ['Volume', baris('2³ = 8 menjadi 4³ = 64 | 64 : 8 = 8 = 2³')], ['Kesimpulan', baris('Rusuk × 2: luas × 4, volume × 8')]],
    gambar: () => datarSVG([{ bangun: 'kubus', s: 2 }, { bangun: 'kubus', s: 4 }], 560, 420, 'Kubus rusuk 2 dan 4'),
    catatan: 'Mengikuti Contoh 2.6 dan Ayo Berpikir Kritis 2.2 di buku. Tanyakan: bila rusuk dijadikan setengahnya, volume menjadi berapa bagian? (⅛)' },

  { tipe: 'penentu', id: 'penentu4', waktu: 5, n: 'Nirokke', p: 4, label: 'Penentu', judul: 'Volume limas dan skala', tp: ['TP3'], ulang: 'eks4',
    soal: [{ id: 'P-07', tp: 'TP3', soal: 'Volume limas beralas persegi dengan sisi 9 cm dan tinggi 10 cm adalah …', kunci: 0, alasan: '⅓ × 81 × 10 = 270 cm³.',
             opsi: [{ t: '270 cm³' }, { t: '810 cm³', s: 'Belum dikali ⅓.' }, { t: '405 cm³', s: 'Dibagi 2, seharusnya dibagi 3.' }, { t: '30 cm³', s: 'Luas alas 9 × 9 = 81, bukan 9.' }] },
           { id: 'P-08', tp: 'TP3', soal: 'Semua rusuk sebuah balok dijadikan 3 kali. Volumenya menjadi …', kunci: 0, alasan: 'p, l, dan t masing-masing dikali 3: 3 × 3 × 3 = 27.',
             opsi: [{ t: '27 kali semula' }, { t: '3 kali semula', s: 'Setiap ukuran ikut dikali 3: 3 × 3 × 3.' }, { t: '9 kali semula', s: 'Itu perubahan luas permukaan.' }, { t: '6 kali semula', s: 'Perubahannya dikali, bukan ditambah.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur4', waktu: 6, n: 'Nirokke', p: 4, label: 'Latihan bertingkat', judul: 'Lanjutkan isi gelasmu', durasi: 240, banyak: [2, 2, 1], tag: 'limas-skala', soal: 'Kerjakan soal di tingkatmu. <b>Volume limas memakai ⅓ dan tinggi limas.</b>', tugas: JALUR_TUGAS, catatan: '4 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'juara', id: 'juara', waktu: 6, n: 'Nambahi', p: 4, label: 'Soal juara', judul: 'Pilih satu soal, pikirkan sampai tuntas', durasi: 300,
    aturan: 'Lima menit. Tiga menit pertama tanpa petunjuk. Tulis yang sudah dicoba, termasuk yang gagal.',
    soal: [{ id: 'J-01', tp: 'TP3', judul: 'Kotak tanpa tutup', t: 'Selembar karton berukuran 30 cm × 20 cm. Di setiap pojoknya dipotong persegi 5 cm × 5 cm, lalu sisinya dilipat ke atas menjadi kotak tanpa tutup.<br><br><b>a.</b> Tentukan ukuran dan volume kotak itu.<br><b>b.</b> Berapa luas karton yang terpakai?', petunjuk: ['Panjang kotak 30 − 2 × 5, lebarnya 20 − 2 × 5, tingginya 5.', 'Karton terpakai = luas karton − 4 potongan pojok.'],
             jawab: '<b>a.</b> 20 × 10 × 5 cm, volume 1.000 cm³. <b>b.</b> 600 − 4 × 25 = 500 cm² (sama dengan luas permukaan kotak tanpa tutup: 200 + 2 × 100 + 2 × 50).' },
           { id: 'J-02', tp: 'TP2', judul: 'Stiker rubik', t: 'Rubik n × n × n ditempeli stiker persegi kecil di semua sisinya, satu stiker per kotak.<br><br><b>a.</b> Berapa stiker untuk rubik 5 × 5 × 5?<br><b>b.</b> Tersedia tepat 294 stiker. Rubik berukuran berapa yang bisa ditempeli semuanya?', petunjuk: ['Setiap sisi berisi n × n stiker, dan ada 6 sisi.', '6n² = 294, jadi n² = 49.'],
             jawab: '<b>a.</b> 6 × 25 = 150 stiker. <b>b.</b> 6n² = 294, n² = 49, n = 7. Rubik 7 × 7 × 7.' },
           { id: 'J-03', tp: 'TP3', judul: 'Dua kubus', t: 'Perbandingan rusuk dua kubus adalah 2 : 3.<br><br><b>a.</b> Tentukan perbandingan luas permukaannya.<br><b>b.</b> Tentukan perbandingan volumenya.<br><b>c.</b> Bila volume kubus kecil 16 cm³, berapa volume kubus besar?', petunjuk: ['Luas berbanding sebagai kuadrat rusuk.', 'Volume berbanding sebagai pangkat tiga rusuk: 8 : 27.'],
             jawab: '<b>a.</b> 4 : 9. <b>b.</b> 8 : 27. <b>c.</b> 16 : V = 8 : 27, jadi V = 54 cm³.' }],
    catatan: 'J-01 mengaitkan dengan KBC: merancang kemasan dari karton bekas tanpa sisa yang terbuang. Soal yang tidak terpakai menjadi tugas asrama.' },

  { tipe: 'karya', id: 'karya', waktu: 7, n: 'Nambahi', p: 4, label: 'Karya', judul: 'Pilih bentuk karyamu', durasi: 300,
    soal: 'Tunjukkan pemahamanmu dengan cara yang paling kamu sukai. Kelompok 3 atau 4 santri, cukup setengah halaman buku.',
    pilihan: [
      { t: '<b>Jaring-jaring kubus</b> yang bentuknya bukan salib.', c: 'Empat persegi berjajar, satu persegi di atas yang pertama, dan satu di bawah yang keempat.' },
      { t: '<b>Satu soal</b> balok yang volumenya 60 cm³, lengkap dengan kuncinya.', c: 'Balok 5 cm × 4 cm × 3 cm. Volumenya 60 cm³, luas permukaannya 2 × (20 + 15 + 12) = 94 cm².' },
      { t: 'Jelaskan <b>mengapa volumenya menjadi 8 kali</b> bila semua rusuk menjadi 2 kali.', c: 'Panjang, lebar, dan tinggi masing-masing menjadi 2 kali, jadi 2 × 2 × 2 = 8 kali.' }],
    catatan: 'Nambahi dan diferensiasi produk: kelompok memilih menggambar, menulis, atau berbicara. Kriterianya sama untuk ketiganya: benar, jelas, ada alasan. 5 menit bekerja, 2 menit bertukar karya dengan kelompok sebelah; yang memilih berbicara menyampaikannya saat bertukar. Ketuk Contoh hanya bila kelompok buntu. Karya yang belum selesai diteruskan di asrama.' },

  { tipe: 'refleksi', id: 'refleksi', waktu: 3, n: 'Tutup', p: 4, label: 'Refleksi', judul: 'Sekarang, seberapa penuh gelasmu?',
    tujuan: [{ t: 'Aku bisa mengenali jenis bangun ruang, unsurnya, dan jaring-jaringnya.', ulang: 'eks1a' }, { t: 'Aku bisa menghitung luas permukaan kubus, balok, prisma, dan limas.', ulang: 'eks2' }, { t: 'Aku bisa menghitung volume prisma dan limas, termasuk bila ukurannya diperbesar.', ulang: 'eks4' }],
    tiket: 'Jelaskan kepada temanmu: <b>mengapa volume limas sepertiga volume prisma yang alas dan tingginya sama?</b>',
    contoh: 'Limas yang diisi penuh harus dituang tiga kali agar prisma dengan alas dan tinggi sama menjadi penuh.',
    catatan: 'Penilaian diri 1 menit, penjelasan berpasangan 2 menit.' },

  { tipe: 'ingat', id: 'tiket4', waktu: 3, n: 'Tutup', p: 4, label: 'Tiket keluar', judul: 'Tiga soal penutup', hitung: true, tp: 'TP3', durasi: 150, ajakan: 'Kerjakan sendiri di selembar kertas. Hasilnya menentukan bagian yang diulang sebelum materi berikutnya.',
    soal: [{ t: 'Volume limas beralas persegi dengan sisi 6 dan tinggi 5?', j: '60' }, { t: 'Rusuk kubus dijadikan 2 kali. Volumenya menjadi berapa kali?', j: '8 kali' }, { t: 'Kotak kurma berbentuk limas dengan alas 12 × 12 cm dan tinggi 15 cm. Volumenya?', j: '720 cm³' }],
    catatan: TIKET_CAT },

  { tipe: 'rekap', waktu: 1, n: 'Tutup', p: 4, label: 'Rekap', judul: 'Hasil belajarmu di materi ini', catatan: 'Tutup dengan rekap. Tandai "Materi ini sudah selesai" saat mengakhiri pertemuan.' },

  /* ===== TAMBAHAN ===== */
  { tipe: 'kuis', id: 'kuis', waktu: 0, n: 'Tambahan', p: 0, label: 'Kuis', judul: 'Cek pemahamanmu', jumlah: { 1: 2, 2: 2, 3: 1 }, catatan: 'Lima soal acak dari seluruh materi, jadi dipakai sesudah pertemuan 4.' },
  { tipe: 'latihan', id: 'latihan', waktu: 0, n: 'Tambahan', p: 0, label: 'Latihan tambahan', judul: 'Soal selalu baru', levelNama: ['Satu langkah', 'Dua langkah', 'Bernalar'], catatan: 'Soal dibuat acak dengan angka berbeda dari seluruh materi.' }
];

/* BANK SOAL. tag: unsur, luas, volume, limas-skala. Jawaban berupa bilangan bulat. Bentuk butirnya dijelaskan di plsv/isi.js. */
const beda = (o, ulang) => new Set([o.jawab, ...o.salah.map(s => s[0])]).size === o.salah.length + 1 && o.salah.every(s => Number.isInteger(s[0]) && s[0] > 0) ? o : ulang();
const SEGI = { 3: 'segitiga', 4: 'segi empat', 5: 'segi lima', 6: 'segi enam', 7: 'segi tujuh', 8: 'segi delapan', 9: 'segi sembilan', 10: 'segi sepuluh' };
const BANK = [
  { id: 'L1-G1', tag: 'unsur', level: 1, tp: 'TP1', kognitif: 'C2', tipe: 'gen', indikator: 'Menentukan banyak rusuk prisma segi-n', gen() { const n = R(3, 10);
    return beda({ soal: `Banyak rusuk prisma ${SEGI[n]} adalah …`, jawab: 3 * n, label: 'rusuk', salah: [[2 * n, 'Itu banyak titik sudut.'], [n + 2, 'Itu banyak sisi.'], [n, 'Itu banyak rusuk satu alas saja.']], petunjuk: [`Setiap alas punya ${n} rusuk, dan ada dua alas.`, `Ditambah ${n} rusuk tegak.`], langkah: [`${n} + ${n} + ${n}`, `= ${3 * n} rusuk`] }, () => this.gen()); } },
  { id: 'L2-G1', tag: 'unsur', level: 2, tp: 'TP1', kognitif: 'C2', tipe: 'gen', indikator: 'Menentukan banyak rusuk limas segi-n', gen() { const n = R(4, 10);
    return beda({ soal: `Banyak rusuk limas ${SEGI[n]} adalah …`, jawab: 2 * n, label: 'rusuk', salah: [[n + 1, 'Itu banyak sisi (atau titik sudut).'], [3 * n, 'Itu banyak rusuk prisma; limas hanya punya satu alas.'], [n, 'Itu banyak rusuk alas saja.']], petunjuk: [`Alas punya ${n} rusuk.`, `Dari puncak ada ${n} rusuk tegak ke setiap titik sudut alas.`], langkah: [`${n} + ${n}`, `= ${2 * n} rusuk`] }, () => this.gen()); } },
  { id: 'L3-G1', tag: 'unsur', level: 3, tp: 'TP1', kognitif: 'C4', tipe: 'gen', indikator: 'Menentukan banyak titik sudut dengan rumus Euler', gen() { const n = R(4, 10), prisma = Math.random() < .5, S = prisma ? n + 2 : n + 1, Rr = prisma ? 3 * n : 2 * n, T = Rr - S + 2;
    return beda({ soal: `Sebuah bangun ruang sisi datar mempunyai ${S} sisi dan ${Rr} rusuk. Banyak titik sudutnya adalah …`, jawab: T, label: 'titik sudut', salah: [[Rr - S, 'Belum ditambah 2.'], [S + Rr - 2, 'Rumus Euler: S + T − R = 2, jadi T = R − S + 2.'], [Rr - S + 4, 'Periksa lagi: T = R − S + 2.']], petunjuk: ['Rumus Euler: S + T − R = 2.', `${S} + T − ${Rr} = 2.`], langkah: [`T = R − S + 2`, `= ${Rr} − ${S} + 2 = ${T}`, `(bangun itu ${prisma ? 'prisma' : 'limas'} ${SEGI[n]})`] }, () => this.gen()); } },

  { id: 'L1-G2', tag: 'luas', level: 1, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan luas permukaan kubus', gen() { const s = R(2, 12);
    return beda({ soal: `Luas permukaan kubus dengan rusuk ${s} cm adalah … cm².`, jawab: 6 * s * s, label: 'cm²', salah: [[s ** 3, 'Itu volume.'], [4 * s * s, 'Kubus punya 6 sisi, bukan 4.'], [6 * s, 'Luas satu sisi s², bukan s.']], petunjuk: ['Kubus punya 6 sisi persegi yang sama.', `Luas satu sisi ${s} × ${s} = ${s * s}.`], langkah: [`L = 6 × ${s}²`, `= 6 × ${s * s} = ${6 * s * s} cm²`] }, () => this.gen()); } },
  { id: 'L2-G2', tag: 'luas', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan luas permukaan balok', gen() { const p = R(4, 12), l = R(2, 8), t = R(2, 9); if (p === l || l === t || p === t) return this.gen(); const L = 2 * (p * l + p * t + l * t);
    return beda({ soal: `Luas permukaan balok berukuran ${p} cm × ${l} cm × ${t} cm adalah … cm².`, jawab: L, label: 'cm²', salah: [[L / 2, 'Belum dikali 2; setiap sisi punya pasangan.'], [p * l * t, 'Itu volume.'], [2 * (p + l + t), 'Yang dijumlah adalah luas sisi, bukan panjang rusuk.']], petunjuk: ['Ada tiga pasang sisi: p × l, p × t, l × t.', `${p * l} + ${p * t} + ${l * t} = ${L / 2}, lalu kali 2.`], langkah: [`L = 2(${p * l} + ${p * t} + ${l * t})`, `= 2 × ${L / 2} = ${L} cm²`] }, () => this.gen()); } },
  { id: 'L3-G2', tag: 'luas', level: 3, tp: 'TP2', kognitif: 'C4', tipe: 'gen', indikator: 'Menentukan luas permukaan prisma segitiga siku-siku', gen() { const [a, b, c] = P([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17]]), t = R(3, 15), La = a * b / 2, L = 2 * La + (a + b + c) * t;
    return beda({ soal: `Prisma beralas segitiga siku-siku dengan sisi ${a}, ${b}, dan ${c} cm, serta tinggi prisma ${t} cm. Luas permukaannya … cm².`, jawab: L, label: 'cm²', salah: [[La + (a + b + c) * t, 'Alas segitiga ada dua: alas dan tutup.'], [(a + b + c) * t, 'Itu luas sisi tegak saja.'], [2 * a * b + (a + b + c) * t, 'Luas segitiga belum dibagi 2.']], petunjuk: [`Luas alas ½ × ${a} × ${b} = ${La}.`, `Sisi tegak: keliling ${a + b + c} × ${t} = ${(a + b + c) * t}.`], langkah: [`2 × ${La} = ${2 * La}`, `${a + b + c} × ${t} = ${(a + b + c) * t}`, `L = ${L} cm²`] }, () => this.gen()); } },

  { id: 'L1-G3', tag: 'volume', level: 1, tp: 'TP3', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan volume balok', gen() { const p = R(3, 12), l = R(2, 9), t = R(2, 9); if (p === l || l === t || p === t) return this.gen(); const L = 2 * (p * l + p * t + l * t);
    return beda({ soal: `Volume balok berukuran ${p} cm × ${l} cm × ${t} cm adalah … cm³.`, jawab: p * l * t, label: 'cm³', salah: [[L, 'Itu luas permukaan.'], [p + l + t, 'Ukurannya dikali, bukan dijumlah.'], [p * l, 'Itu luas alas; kalikan dengan tinggi.']], petunjuk: ['V = p × l × t.', `Satu lapis ${p} × ${l} = ${p * l} kubus, ada ${t} lapis.`], langkah: [`V = ${p} × ${l} × ${t}`, `= ${p * l * t} cm³`] }, () => this.gen()); } },
  { id: 'L2-G3', tag: 'volume', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan luas permukaan limas persegi', gen() { const s = R(2, 7) * 2, ts = R(3, 14), L = s * s + 2 * s * ts;
    return beda({ soal: `Luas permukaan limas beralas persegi dengan sisi ${s} cm dan tinggi sisi tegak ${ts} cm adalah … cm².`, jawab: L, label: 'cm²', salah: [[s * s + 4 * s * ts, 'Luas segitiga belum dibagi 2.'], [2 * s * ts, 'Alas belum dihitung.'], [s * s + s * ts, 'Sisi tegak ada empat, bukan dua.']], petunjuk: [`Luas alas ${s} × ${s} = ${s * s}.`, `Satu sisi tegak ½ × ${s} × ${ts} = ${s * ts / 2}, ada empat.`], langkah: [`L = ${s * s} + 4 × ${s * ts / 2}`, `= ${s * s} + ${2 * s * ts} = ${L} cm²`] }, () => this.gen()); } },
  { id: 'L3-G3', tag: 'volume', level: 3, tp: 'TP3', kognitif: 'C4', tipe: 'gen', indikator: 'Menentukan volume prisma segitiga dalam masalah', gen() { const [a, b] = P([[3, 4], [6, 8], [4, 6], [2, 5], [6, 5], [4, 3], [10, 6]]), t = R(4, 15), La = a * b / 2;
    return beda({ soal: `Tenda berbentuk prisma. Bagian depannya segitiga siku-siku dengan alas ${a} m dan tinggi ${b} m, dan panjang tenda ${t} m. Volume udara di dalam tenda … m³.`, jawab: La * t, label: 'm³', salah: [[a * b * t, 'Luas segitiga belum dibagi 2.'], [La, 'Itu luas alas; kalikan dengan panjang tenda.'], [La * t / 3 === Math.floor(La * t / 3) ? La * t / 3 : La * t + t, 'Tenda ini prisma, bukan limas; tidak dibagi 3.']], petunjuk: [`Luas alas ½ × ${a} × ${b} = ${La}.`, `V = luas alas × panjang = ${La} × ${t}.`], langkah: [`Luas alas = ${La} m²`, `V = ${La} × ${t} = ${La * t} m³`] }, () => this.gen()); } },

  { id: 'L1-G4', tag: 'limas-skala', level: 1, tp: 'TP3', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan volume limas persegi', gen() { const s = R(2, 12), t = R(2, 15); if ((s * s * t) % 3) return this.gen(); const V = s * s * t / 3;
    return beda({ soal: `Volume limas beralas persegi dengan sisi ${s} cm dan tinggi ${t} cm adalah … cm³.`, jawab: V, label: 'cm³', salah: [[s * s * t, 'Belum dikali ⅓.'], [Number.isInteger(s * s * t / 2) ? s * s * t / 2 : s * s * t + s, 'Dibagi 2, seharusnya dibagi 3.'], [Number.isInteger(s * t / 3) ? s * t / 3 : s * t, 'Luas alas s × s, bukan s.']], petunjuk: [`Luas alas ${s} × ${s} = ${s * s}.`, `V = ⅓ × ${s * s} × ${t}.`], langkah: [`V = ⅓ × ${s * s} × ${t}`, `= ${V} cm³`] }, () => this.gen()); } },
  { id: 'L2-G4', tag: 'limas-skala', level: 2, tp: 'TP3', kognitif: 'C4', tipe: 'gen', indikator: 'Menentukan volume kubus setelah perubahan skala', gen() { const s = R(1, 4), k = R(2, 3), b = k * s;
    return beda({ soal: `Kubus dengan rusuk ${s} cm diperbesar sehingga rusuknya menjadi ${b} cm. Volume kubus yang baru adalah … cm³.`, jawab: b ** 3, label: 'cm³', salah: [[k * s ** 3, 'Volume dikali k³, bukan k.'], [k * k * s ** 3, 'Itu pengali luas, k².'], [6 * b * b, 'Itu luas permukaan.']], petunjuk: [`Faktor skala k = ${b} : ${s} = ${k}.`, `Volume menjadi k³ = ${k ** 3} kali volume semula ${s ** 3}.`], langkah: [`V baru = ${b}³ = ${b ** 3} cm³`, `(= ${k ** 3} × ${s ** 3})`] }, () => this.gen()); } },
  { id: 'L3-G4', tag: 'limas-skala', level: 3, tp: 'TP3', kognitif: 'C4', tipe: 'gen', indikator: 'Menentukan volume limas bila tinggi sisi tegak diketahui', gen() { const [h, t, ts] = P([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 6, 10], [9, 12, 15], [12, 5, 13]]), s = 2 * h, V = s * s * t / 3;
    return beda({ soal: `Limas beralas persegi dengan sisi ${s} cm dan tinggi sisi tegak ${ts} cm. Volumenya … cm³.`, jawab: V, label: 'cm³', salah: [[Number.isInteger(s * s * ts / 3) ? s * s * ts / 3 : s * s * ts, 'Volume memakai tinggi limas, bukan tinggi sisi tegak.'], [s * s * t, 'Belum dikali ⅓.'], [s * s + 2 * s * ts, 'Itu luas permukaan.']], petunjuk: [`Cari tinggi limas: t² = ${ts}² − ${h}².`, `t = ${t}, lalu V = ⅓ × ${s * s} × ${t}.`], langkah: [`t² = ${ts * ts} − ${h * h} = ${t * t}, t = ${t}`, `V = ⅓ × ${s * s} × ${t} = ${V} cm³`] }, () => this.gen()); } },

  { id: 'L1-01', level: 1, tp: 'TP1', kognitif: 'C1', tipe: 'pg', indikator: 'Mengenali prisma', soal: 'Bangun ruang yang mempunyai dua alas sejajar dan kongruen serta sisi tegak berupa persegi panjang adalah …', opsi: ['prisma', 'limas', 'kerucut', 'bola'], kunci: 0, pembahasan: 'Ciri prisma: dua alas sejajar dan kongruen, sisi tegak persegi panjang.' },
  { id: 'L1-02', level: 1, tp: 'TP1', kognitif: 'C2', tipe: 'bs', indikator: 'Memahami hubungan kubus dan balok', soal: 'Kubus adalah balok yang semua rusuknya sama panjang.', kunci: true, pembahasan: 'Karena itu rumus balok juga berlaku untuk kubus.' },
  { id: 'L1-03', level: 1, tp: 'TP2', kognitif: 'C3', tipe: 'pg', indikator: 'Menentukan luas permukaan kubus', soal: 'Luas permukaan kubus dengan rusuk 5 cm adalah …', opsi: ['150 cm²', '125 cm²', '100 cm²', '25 cm²'], kunci: 0, pembahasan: '6 × 25 = 150 cm².' },
  { id: 'L2-01', level: 2, tp: 'TP3', kognitif: 'C3', tipe: 'pg', indikator: 'Menentukan volume balok', soal: 'Volume balok berukuran 8 cm × 5 cm × 3 cm adalah …', opsi: ['120 cm³', '158 cm³', '16 cm³', '40 cm³'], kunci: 0, pembahasan: '8 × 5 × 3 = 120 cm³. 158 adalah luas permukaannya.' },
  { id: 'L2-02', level: 2, tp: 'TP3', kognitif: 'C2', tipe: 'bs', indikator: 'Memahami hubungan volume limas dan prisma', soal: 'Volume limas sepertiga volume prisma yang alas dan tingginya sama.', kunci: true, pembahasan: 'Limas harus dituang tiga kali untuk memenuhi prisma.' },
  { id: 'L2-03', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'pg', indikator: 'Menentukan luas permukaan limas', soal: 'Luas permukaan limas beralas persegi dengan sisi 10 cm dan tinggi sisi tegak 13 cm adalah …', opsi: ['360 cm²', '620 cm²', '260 cm²', '230 cm²'], kunci: 0, pembahasan: '100 + 4 × ½ × 10 × 13 = 100 + 260 = 360 cm².' },
  { id: 'L3-01', level: 3, tp: 'TP3', kognitif: 'C4', tipe: 'pg', indikator: 'Menentukan isi air dalam liter', soal: 'Akuarium berukuran 60 cm × 40 cm × 50 cm diisi air sampai ¾ tingginya. Banyak air di dalamnya …', opsi: ['90 liter', '120 liter', '9 liter', '900 liter'], kunci: 0, pembahasan: '60 × 40 × 37,5 = 90.000 cm³ = 90 liter.' },
  { id: 'L3-02', level: 3, tp: 'TP3', kognitif: 'C4', tipe: 'pg', indikator: 'Menentukan perubahan luas karena perubahan skala', soal: 'Rusuk sebuah kubus dijadikan 2 kali. Luas permukaannya menjadi …', opsi: ['4 kali semula', '2 kali semula', '8 kali semula', '6 kali semula'], kunci: 0, pembahasan: 'Luas berubah k² = 2² = 4 kali.' }
];
