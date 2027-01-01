/* @file: pemrosesan-data/isi.js. Seluruh isi materi ini. Mesinnya ada di folder mesin/. */
"use strict";
/* =====================================================================
   ===================  EDIT KONTEN DI SINI  ============================
   Isi: Pemrosesan Data (Informatika, Kelas IX). Mengikuti Bab III bagian A Buku Siswa Informatika Kelas IX Edisi Revisi
   (Kemendikdasmen 2025): input, proses, output, permasalahan dasar komputer (aktivitas IX-LD-A01-I), dan dampak
   penggunaan perkakas yang baik dan benar (aktivitas IX-LD-A02-K). Draf sebelum ada kesepakatan MGMP.
   WAKTU: tiap pertemuan 2 JP x 35 menit = 70 menit, seluruhnya 2 pertemuan = 140 menit.
   Pertemuan 1 di lab komputer (praktik merawat komputer). Pertemuan 2 di kelas dengan proyektor.
   Murid tidak membawa HP di asrama, jadi contoh gangguan digital diambil dari masa liburan di rumah dan pemakaian lab.
   Slide pilah dan praktik dijelaskan di mesin/blok.js.
   ===================================================================== */
const CONFIG = {
  judul: 'Pemrosesan Data', mapel: 'Informatika', kelas: 'IX', fase: 'D',
  guru: 'Pak Hazz', sekolah: 'MTs An-Nawawi 01 Berjan', jenjang: 'mts', model: 'pbl',
  id: 'pemrosesan-data', singkat: 'Pemrosesan Data', pertemuan: 2, jp: 2, menitJP: 35,
  tp: { TP1: 'Menjelaskan tahapan pemrosesan data pada komputer (input, proses, output, penyimpanan), lalu mengenali permasalahan dasar komputer dan memilih solusi praktisnya.',
        TP2: 'Menganalisis dampak penggunaan teknologi di bidang pendidikan, lingkungan, kesehatan, dan ekonomi, lalu menyusun solusi penggunaan yang bijak.' },
  kbc: { cinta: ['Cinta Diri dan Sesama Manusia', 'Cinta Lingkungan'], dpl: ['Kemandirian', 'Kesehatan'],
    integrasi: 'Allah berfirman: "Makan dan minumlah, dan janganlah berlebih-lebihan" (QS. Al-A\'raf: 31). Sikap tidak berlebihan juga berlaku untuk gawai: waktu layar, listrik, dan uang jajan dipakai secukupnya.',
    nilai: { t: 'Saat libur, temanmu mengajak main gim daring sampai larut malam setiap hari. Apa yang kamu lakukan?', contoh: 'Aku ikut sebentar, lalu pamit karena sudah waktunya tidur. Aku juga mengajaknya main bola sore hari supaya tetap bermain bersama tanpa begadang.' } }
};

const PENENTU_CAT = 'Pertanyaan penentu. 1 menit berpikir sendiri, angkat kartu bersama, hitung, buka jawaban. 80% ke atas: lanjut. 50 sampai 79%: murid saling menjelaskan alasan 2 menit, lalu soal lain. Di bawah 50%: tekan tombol Ulang. Yang dibahas adalah alasannya, bukan siapa yang salah. Tanpa kartu: jari 1 sampai 4.';
const TIKET_CAT = 'Tiga menit mengerjakan, dua menit mencocokkan. Minta murid yang benar 2 atau 3 soal mengangkat tangan, lalu ketik jumlahnya. Bila di bawah 80%, tujuan ini ditandai "perlu diulang" saat pertemuan diakhiri lewat Ruang guru.';
const JALUR_CAT = 'Diferensiasi proses: tujuan sama, titik mulai dan bantuannya berbeda. Dampingi dulu kelompok Mengisi. Tombol Petunjuk dan Jawaban bekerja per tingkat. Soal baru mengganti semua soal dengan angka lain.';
const JALUR_TUGAS = ['Tulis dulu apa yang diketahui dan satuannya, lalu hitung. Dua benar tanpa petunjuk? Pindah ke Menambah.', 'Tulis langkahnya satu per satu, termasuk mengubah satuan. Dua benar berturut-turut? Pindah ke Berbagi.', 'Selesaikan, lalu dampingi satu teman di tingkat Mengisi. Beri pertanyaan, bukan jawaban.'];
const AJAK_TIKET = 'Kerjakan sendiri di selembar kertas. Hasilnya dipakai untuk menyiapkan pertemuan berikutnya.';

const SLIDES = [
  /* ===== PERTEMUAN 1 (LAB): INPUT, PROSES, OUTPUT, DAN MASALAH KOMPUTER ===== */
  { tipe: 'judul', waktu: 3, n: 'Buka', p: 1, judul: 'Pemrosesan Data',
    pasang: w => { adeganJus(w).tampil(2); w.querySelector('svg').setAttribute('preserveAspectRatio', 'xMidYMid meet'); }, sub: 'Buah masuk blender, keluar menjadi jus. Komputer juga mengubah data mentah menjadi informasi. Apa yang terjadi di dalamnya, dan apa yang bisa kita lakukan bila komputer bermasalah?',
    catatan: 'Materi ini dua pertemuan. Pertemuan 1 di lab komputer: konsep di proyektor, lalu praktik merawat komputer. Pertemuan 2 di kelas. Ini awal Bab III Literasi Digital untuk Produktivitas.' },
  { tipe: 'materi', id: 'tujuan', waktu: 2, n: 'Buka', p: 1, label: 'Tujuan', judul: 'Apa yang akan kamu capai di materi ini?', penanda: 'TP', poin: [CONFIG.tp.TP1, CONFIG.tp.TP2],
    catatan: 'Tujuan pembelajaran ini rumusan kerja dari buku; cocokkan dengan CP dan ATP resmi madrasah.' },

  { tipe: 'cek', id: 'cek', waktu: 6, n: 'Buka', p: 1, label: 'Cek awal', judul: 'Seberapa isi gelasmu hari ini?', gelas: 'Gelas setiap orang tidak sama penuh, dan itu wajar. Kita lihat dulu isinya, lalu kita isi bersama.',
    soal: 'Kerjakan tiga soal ini di buku, sendiri, 3 menit. Tidak dinilai. Komputer belum dinyalakan.',
    butir: [{ t: 'Sebutkan dua perangkat yang dipakai untuk memasukkan data ke komputer.', j: 'Contoh: keyboard, mouse, mikrofon, kamera, scanner' }, { t: 'Di flowchart, simbol READ dan PRINT disebut apa?', j: 'Masukan dan keluaran (input/output)' }, { t: 'Flashdisk 16 GB sudah terisi 9 GB. Berapa sisanya?', j: '7 GB' }],
    jalur: ['Perangkat masukan, dengan petunjuk', 'Input dan output dari materi flowchart', 'Hitungan kapasitas penyimpanan, lalu membantu teman'],
    catatan: 'Nomor 2 mengulang materi flowchart. Nomor 3 menyiapkan soal kapasitas penyimpanan di bank soal.' },

  { tipe: 'cerita', id: 'cerita1', waktu: 6, n: 'Niteni', p: 1, label: 'Dunia nyata', judul: 'Membuat jus di dapur pondok', adegan: adeganJus, detik: 60,
    kisah: ['Santri piket dapur menyiapkan buah untuk jus.', 'Buah dimasukkan ke blender, dihancurkan, lalu dituang ke gelas.', 'Komputer bekerja dengan urutan yang sama: data masuk, diolah, lalu hasilnya keluar.'],
    tanya: '<b>Mana input, proses, dan output pada pembuatan jus?</b> Sebutkan pasangannya di komputer.',
    catatan: 'Analogi ini dari buku (bagian A, Pemrosesan Data). Input: buah; proses: blender; output: jus. Di komputer: keyboard, CPU, monitor.' },

  { tipe: 'konsep', id: 'konsep1', waktu: 8, n: 'Niteni', p: 1, label: 'Konsep', judul: 'Tahapan pemrosesan data',
    tab: [{ n: 'Input', h: '<p><b>Input</b> adalah data yang diberikan kepada komputer: angka, huruf, gambar, suara, atau video. Perangkat input: keyboard, mouse, scanner, mikrofon, kamera.</p>' },
          { n: 'Proses', h: '<p>Data diolah oleh <b>CPU</b> (Central Processing Unit), "otak" komputer. <b>ALU</b> menghitung dan membandingkan; <b>CU</b> mengatur alur data. Sebelum diproses, data disimpan sementara di <b>RAM</b> agar CPU bekerja cepat.</p>' },
          { n: 'Output', h: '<p><b>Output</b> adalah hasil pemrosesan: teks, gambar, grafik, atau suara. Perangkat output: monitor, speaker, printer.</p>' },
          { n: 'Penyimpanan', h: '<p>Hasil bisa disimpan permanen di <b>hard disk, SSD, atau flashdisk</b>, sehingga tidak hilang saat komputer dimatikan. Isi RAM hilang saat listrik padam.</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>RAM sama dengan penyimpanan.</b> RAM hanya sementara; hard disk dan SSD menyimpan permanen.</li><li><b>CPU itu kotak besar di bawah meja.</b> Kotak itu casing; CPU adalah cip prosesor di dalamnya.</li><li><b>Data dan informasi sama.</b> Data masih mentah; informasi sudah diolah dan bermakna.</li></ul>' }],
    catatan: 'Sesuai uraian buku bagian A dan Gambar 3.3. Contoh di buku: mengetik 5 + 3 lalu Enter, CPU menghitung, monitor menampilkan 8.' },

  { tipe: 'pilah', id: 'eks1', waktu: 7, n: 'Nirokke', p: 1, label: 'Aktivitas', judul: 'Input, proses, output, atau penyimpanan?',
    soal: [{ n: 'Delapan kartu', tanya: 'Ketuk kartu, lalu pilih tahapannya. Tanyakan: <b>data masuk, diolah, keluar, atau disimpan?</b>', a: 'Perangkat yang memasukkan data termasuk input; CPU, ALU, CU, dan RAM bekerja di tahap proses; monitor, speaker, dan printer menghasilkan output; hard disk dan flashdisk menyimpan permanen.',
             pilihan: [['input', 'Input'], ['proses', 'Proses'], ['output', 'Output'], ['simpan', 'Penyimpanan']],
             kartu: [{ t: 'Mikrofon merekam suara santri yang sedang membaca puisi.', jawab: 'input', alasan: 'Suara masuk ke komputer.' },
                     { t: 'ALU menjumlahkan 5 + 3.', jawab: 'proses', alasan: 'ALU melakukan perhitungan.', salah: 'Menghitung adalah tugas di dalam CPU.' },
                     { t: 'Printer mencetak surat undangan kerja bakti.', jawab: 'output', alasan: 'Hasil keluar dalam bentuk kertas.' },
                     { t: 'Tugas disimpan ke flashdisk agar bisa dibuka di rumah.', jawab: 'simpan', alasan: 'Flashdisk menyimpan data secara permanen.' },
                     { t: 'Scanner memindai foto kegiatan pondok.', jawab: 'input', alasan: 'Gambar dimasukkan ke komputer.' },
                     { t: 'CU mengatur urutan data yang masuk ke ALU.', jawab: 'proses', alasan: 'CU mengatur alur data di dalam CPU.' },
                     { t: 'Speaker memutar bacaan murattal.', jawab: 'output', alasan: 'Hasil keluar dalam bentuk suara.' },
                     { t: 'RAM menampung dokumen yang sedang diketik.', jawab: 'proses', alasan: 'RAM menyimpan sementara selama data diolah, lalu kosong saat komputer mati.', salah: 'RAM bukan penyimpanan permanen; isinya hilang saat komputer mati.' }] }],
    catatan: 'Kartu terakhir menguji salah kaprah RAM sebagai penyimpanan. Murid boleh menjawab di buku dulu, lalu satu murid maju mengetuk.' },

  { tipe: 'konsep', id: 'konsep2', waktu: 6, n: 'Niteni', p: 1, label: 'Konsep', judul: 'Masalah dasar komputer dan solusinya',
    tab: [{ n: 'Lambat', h: '<p><b>Penyebab</b>: terlalu banyak aplikasi terbuka, RAM penuh, penyimpanan hampir habis.<br><b>Solusi</b>: tutup aplikasi yang tidak dipakai, bersihkan file sementara dan Recycle Bin.</p>' },
          { n: 'Layar biru', h: '<p><b>Blue Screen of Death (BSOD)</b>: kesalahan sistem, driver, atau perangkat keras.<br><b>Solusi</b>: jangan panik, restart. Bila sering terjadi, minta guru TIK atau teknisi memeriksa.</p>' },
          { n: 'Internet', h: '<p><b>Penyebab</b>: Wi-Fi belum terhubung atau jaringan terganggu.<br><b>Solusi</b>: periksa Wi-Fi, matikan lalu hidupkan lagi; bila tetap gagal, laporkan ke guru atau orang dewasa.</p>' },
          { n: 'Tidak menyala', h: '<p><b>Penyebab</b>: kabel daya longgar, baterai habis, atau catu daya rusak.<br><b>Solusi</b>: periksa kabel dan pengisi daya. Bila tetap mati, minta bantuan teknisi.</p>' },
          { n: 'Virus', h: '<p><b>Gejala</b>: file rusak, program tidak normal.<br><b>Solusi</b>: pindai dengan antivirus, jangan sembarang membuka flashdisk atau file kiriman, unduh hanya dari situs resmi.</p>' },
          { n: 'Perangkat lain', h: '<p><b>Keyboard, mouse, monitor</b>: periksa kabel dan baterai, coba di port lain.<br><b>Aplikasi menutup sendiri</b>: perbarui atau instal ulang, dan biasakan menyimpan pekerjaan berkala.</p>' }],
    catatan: 'Sesuai buku bagian A.1. Tekankan urutan: cari penyebab, coba langkah dasar, lalu minta bantuan bila tidak berhasil. Buku menyebut aplikasi pembersih seperti CCleaner; di lab cukup memakai fitur bawaan sistem.' },

  { tipe: 'pilah', id: 'eks2', waktu: 7, n: 'Nirokke', p: 1, label: 'Aktivitas', judul: 'Dokter komputer',
    soal: [{ n: 'Enam keluhan', tanya: 'Baca keluhannya, lalu pilih <b>langkah pertama</b> yang paling tepat.', a: 'Cari penyebabnya dulu, coba langkah dasar yang aman, dan minta bantuan bila tidak berhasil. Masalah perangkat keras yang serius bukan tugas murid.',
             pilihan: [['tutup', 'Tutup aplikasi, bersihkan file'], ['kabel', 'Periksa kabel atau baterai'], ['virus', 'Pindai dengan antivirus'], ['lapor', 'Restart, lalu lapor guru']],
             kartu: [{ t: 'Rina membuka presentasi, peramban, dan musik sekaligus. Komputernya menjadi sangat lambat.', jawab: 'tutup', alasan: 'Terlalu banyak aplikasi membuat RAM penuh.' },
                     { t: 'Aldi tidak bisa membuka file tugasnya setelah memasang flashdisk temannya.', jawab: 'virus', alasan: 'File rusak setelah memasang flashdisk orang lain adalah tanda virus.' },
                     { t: 'Mouse di meja 7 tidak bergerak sama sekali.', jawab: 'kabel', alasan: 'Penyebab paling umum: kabel longgar atau baterai habis.' },
                     { t: 'Layar tiba-tiba biru dengan tulisan putih.', jawab: 'lapor', alasan: 'BSOD: restart dulu; bila berulang, guru atau teknisi yang memeriksa.', salah: 'Layar biru berasal dari kesalahan sistem atau perangkat keras.' },
                     { t: 'Komputer dinyalakan, kipas berbunyi, tetapi monitor gelap.', jawab: 'kabel', alasan: 'Periksa kabel monitor dan tombol daya monitor.' },
                     { t: 'Penyimpanan laptop tersisa sedikit dan semua aplikasi terasa berat.', jawab: 'tutup', alasan: 'Kosongkan file sementara dan Recycle Bin, tutup aplikasi yang tidak dipakai.' }] }],
    catatan: 'Kartu 1 dan 2 dari Aktivitas IX-LD-A01-I buku (Rina dan Aldi). Minta murid menjawab pertanyaan buku untuk kedua kasus itu di lembar kerja.' },

  { tipe: 'praktik', id: 'lab1', waktu: 15, n: 'Nirokke', p: 1, label: 'Praktik', judul: 'Merawat komputer lab',
    soal: [{ n: 'Periksa komputermu', tanya: 'Nyalakan komputer di mejamu. Ikuti langkahnya dan catat hasilnya di buku.',
             langkah: [{ t: 'Tekan <b>Ctrl + Shift + Esc</b> untuk membuka Task Manager. Lihat tab Processes atau Performance.', layar: 'Catat di buku:<br>• pemakaian <b>CPU</b> (%)<br>• pemakaian <b>Memory</b> atau RAM (%)<br>• aplikasi yang paling banyak memakai memori' },
               { t: 'Buka peramban dengan banyak tab, lalu lihat lagi angka Memory. Tutup tab dan aplikasi yang tidak dipakai, lalu bandingkan.', layar: '<table><tr><th>Keadaan</th><th>Memory (%)</th></tr><tr><td>Sebelum</td><td>…</td></tr><tr><td>Banyak tab terbuka</td><td>…</td></tr><tr><td>Sesudah ditutup</td><td>…</td></tr></table>' },
               { t: 'Buka <b>File Explorer → This PC</b>. Catat kapasitas dan sisa ruang di drive C.', layar: 'Hitung: <b>terpakai = kapasitas − sisa</b>.<br>Bila sisa ruang tinggal sedikit, komputer bisa melambat.' },
               { t: 'Lihat isi <b>Recycle Bin</b>, tetapi kosongkan hanya bila guru mengizinkan. Komputer lab dipakai bersama.', layar: 'File di Recycle Bin masih memakan ruang penyimpanan sampai dikosongkan.' },
               { t: 'Periksa kabel keyboard, mouse, dan monitor di mejamu. Laporkan ke guru bila ada yang longgar atau rusak.', layar: 'Jangan membuka casing atau mencabut kabel listrik. Itu tugas guru atau teknisi.' }],
             a: 'Membuka banyak aplikasi menaikkan pemakaian RAM; menutupnya menurunkan lagi. Ruang penyimpanan yang hampir penuh juga membuat komputer lambat.' }],
    catatan: 'Sesi lab, satu murid satu komputer. [ASUMSI] Komputer lab memakai Windows; bila memakai sistem lain, sesuaikan nama menunya. Pastikan murid tidak menghapus file orang lain, tidak mengubah pengaturan sistem, dan tidak membuka casing.' },

  { tipe: 'penentu', id: 'penentu1', waktu: 5, n: 'Nirokke', p: 1, label: 'Penentu', judul: 'Pemrosesan data dan masalah komputer', tp: ['TP1'], ulang: 'konsep1',
    soal: [{ id: 'P-01', tp: 'TP1', soal: 'Kamu mengetik 5 + 3 lalu menekan Enter, dan muncul angka 8. Bagian komputer yang melakukan penjumlahan itu adalah …', kunci: 0, alasan: 'ALU di dalam CPU melakukan perhitungan dan perbandingan.',
             opsi: [{ t: 'ALU' }, { t: 'CU', s: 'CU mengatur alur data, bukan menghitung.' }, { t: 'RAM', s: 'RAM menyimpan data sementara.' }, { t: 'monitor', s: 'Monitor hanya menampilkan hasil.' }] },
           { id: 'P-02', tp: 'TP1', soal: 'Komputer Rina menjadi sangat lambat karena ia membuka presentasi, peramban, dan musik bersamaan. Langkah pertama yang paling tepat adalah …', kunci: 0, alasan: 'Penyebabnya RAM penuh oleh banyak aplikasi; menutup yang tidak dipakai adalah langkah dasar.',
             opsi: [{ t: 'menutup aplikasi yang sedang tidak dipakai' }, { t: 'menginstal ulang sistem operasi', s: 'Itu langkah berat, bukan langkah pertama.' }, { t: 'membeli RAM baru', s: 'Coba dulu langkah dasar yang gratis.' }, { t: 'mencabut kabel listrik', s: 'Mematikan paksa bisa merusak file yang belum disimpan.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'ingat', id: 'tiket1', waktu: 5, n: 'Tiket', p: 1, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP1', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'Sebutkan tiga tahapan utama pemrosesan data.', j: 'Input, proses, output' }, { t: 'Apa beda RAM dan hard disk?', j: 'RAM menyimpan sementara (hilang saat mati); hard disk menyimpan permanen' }, { t: 'Apa yang dilakukan bila layar komputer tiba-tiba biru?', j: 'Jangan panik, restart; bila berulang, lapor guru atau teknisi' }], catatan: TIKET_CAT + ' Pastikan semua komputer dimatikan dengan benar sebelum murid keluar lab.' },

  /* ===== PERTEMUAN 2 (KELAS): MENGGUNAKAN TEKNOLOGI DENGAN BIJAK ===== */
  { tipe: 'ingat', id: 'ingat2', waktu: 5, n: 'Ingat', p: 2, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP1'],
    soal: [{ t: 'Bagian CPU yang mengatur alur data?', j: 'CU (Control Unit)' }, { t: 'Contoh perangkat output?', j: 'Monitor, speaker, printer' }, { t: 'Apa tanda komputer terkena virus?', j: 'File rusak atau program tidak berjalan normal' }, { t: 'Soal lama: kode Python untuk menampilkan teks Halo?', j: 'print("Halo")' }],
    catatan: 'Nomor 1 sampai 3 mengulang pertemuan 1. Nomor 4 mengulang materi blok dan tekstual.' },

  { tipe: 'cerita', id: 'cerita2', waktu: 6, n: 'Niteni', p: 2, label: 'Dunia nyata', judul: 'Malam-malam saat liburan', adegan: adeganLibur, detik: 60,
    kisah: ['Saat libur di rumah, Fikri meminjam HP kakaknya untuk mengerjakan tugas.', 'Pesan, video, dan iklan diskon terus berdatangan. Fikri terus menggulir layar.', 'Tanpa terasa sudah pukul 23.00, dan tugas liburannya belum disentuh.'],
    tanya: '<b>Apa yang membuat Fikri lupa tugasnya?</b> Pengalaman serupa pernahkah kamu alami saat libur?',
    catatan: 'Murid tidak membawa HP di asrama, jadi contoh diambil dari masa libur. Biarkan murid bercerita tanpa menghakimi. Pengalaman yang terlalu pribadi tidak perlu diceritakan di depan kelas.' },

  { tipe: 'konsep', id: 'konsep3', waktu: 7, n: 'Niteni', p: 2, label: 'Konsep', judul: 'Memakai teknologi dengan bijak',
    tab: [{ n: 'Pendidikan', h: '<p>Teknologi membantu belajar, tetapi notifikasi mengganggu konsentrasi. AI memudahkan, tetapi menyalin jawaban AI membuat kita malas berpikir.<br><b>Bijak</b>: batasi waktu layar, pakai AI untuk inspirasi, lalu kerjakan sendiri.</p>' },
          { n: 'Lingkungan', h: '<p>Gawai yang dibiarkan menyala memboroskan listrik. Gawai bekas yang dibuang sembarangan menjadi <b>limbah elektronik</b> yang mengandung timbal dan merkuri.<br><b>Bijak</b>: matikan perangkat setelah dipakai, perbaiki atau daur ulang gawai rusak.</p>' },
          { n: 'Kesehatan', h: '<p>Terlalu lama menatap layar bisa membuat mata lelah, punggung pegal, dan tidur terganggu.<br><b>Bijak</b>: istirahatkan mata, jaga postur, berhenti memakai gawai menjelang tidur, dan imbangi dengan gerak badan.</p>' },
          { n: 'Ekonomi', h: '<p>Iklan dan promosi di media sosial bisa membuat boros. Transaksi tanpa pengawasan berisiko penipuan.<br><b>Bijak</b>: tanyakan "butuh atau ingin?", catat pengeluaran, dan bertransaksi bersama orang tua.</p>' },
          { n: 'Mindfulness', h: '<p><b>Mindfulness</b> berarti sadar penuh atas apa yang sedang kita lakukan. Dengan sadar, kita yang mengendalikan teknologi, bukan teknologi yang mengendalikan kita.</p>' }],
    catatan: 'Sesuai buku bagian A.2 tentang penerapan mindfulness di empat bidang. Bila ada murid yang menunjukkan tanda kecanduan atau gangguan tidur yang serius, bicarakan secara pribadi dan libatkan wali kelas atau BK, bukan di depan kelas.' },

  { tipe: 'pilah', id: 'eks3', waktu: 6, n: 'Nirokke', p: 2, label: 'Aktivitas', judul: 'Bidang mana yang terdampak?',
    soal: [{ n: 'Enam kebiasaan', tanya: 'Ketuk kartu, lalu pilih <b>bidang yang paling terdampak</b> oleh kebiasaan itu.', a: 'Satu kebiasaan bisa berdampak ke beberapa bidang, tetapi biasanya ada satu yang paling terasa. Mengenali bidangnya membantu memilih solusi.',
             pilihan: [['didik', 'Pendidikan'], ['ling', 'Lingkungan'], ['sehat', 'Kesehatan'], ['eko', 'Ekonomi']],
             kartu: [{ t: 'Menyalin jawaban AI untuk tugas liburan tanpa membacanya.', jawab: 'didik', alasan: 'Materinya tidak dipahami dan kemampuan berpikir tidak terasah.' },
                     { t: 'Membiarkan komputer lab menyala sampai pagi.', jawab: 'ling', alasan: 'Listrik terbuang percuma.' },
                     { t: 'Bermain gim sampai pukul 01.00 setiap malam saat libur.', jawab: 'sehat', alasan: 'Waktu tidur berkurang dan mata lelah.' },
                     { t: 'Membeli barang karena iklan diskon, padahal tidak dibutuhkan.', jawab: 'eko', alasan: 'Uang habis untuk keinginan, bukan kebutuhan.' },
                     { t: 'Membuang baterai dan HP rusak ke tempat sampah biasa.', jawab: 'ling', alasan: 'Limbah elektronik mencemari tanah dan air.' },
                     { t: 'Belajar sambil terus memeriksa notifikasi.', jawab: 'didik', alasan: 'Konsentrasi terpecah sehingga belajar tidak efektif.', salah: 'Yang paling terdampak di sini adalah hasil belajarnya.' }] }],
    catatan: 'Bila murid berargumen sebuah kartu juga masuk bidang lain, terima alasannya; tujuannya berpikir, bukan menghafal kunci.' },

  { tipe: 'praktik', id: 'kel1', waktu: 15, n: 'Nirokke', p: 2, label: 'Kerja kelompok A02', judul: 'Gangguan digital dan solusinya',
    soal: [{ n: 'Tabel 3.1', tanya: 'Kerja kelompok 4 sampai 5 orang. Isi tabel di buku atau kertas plano.',
             langkah: [{ t: 'Bentuk kelompok. Salin kerangka Tabel 3.1 di kertas.', layar: '<table><tr><th>Gangguan digital</th><th>Dampak buruk</th><th>Solusi bijak</th><th>Dampak baik</th></tr><tr><td>Waktu layar berlebih</td><td>…</td><td>…</td><td>…</td></tr><tr><td>Transaksi daring tanpa pantauan orang tua</td><td>…</td><td>…</td><td>…</td></tr><tr><td>Perangkat tidak dimatikan</td><td>…</td><td>…</td><td>…</td></tr><tr><td>Akun palsu di media sosial</td><td>…</td><td>…</td><td>…</td></tr></table>' },
               { t: 'Isi empat baris itu bersama. Setiap anggota wajib mengusulkan minimal satu isian.', layar: 'Contoh baris 1:<br>Dampak negatif: mata lelah, tugas terbengkalai<br>Solusi: batasi waktu layar, pasang pengingat<br>Dampak positif: tidur cukup, tugas selesai' },
               { t: 'Tambahkan dua gangguan digital lain yang pernah kalian lihat saat libur atau di lab.', layar: 'Contoh: menyalin jawaban AI, mengunduh aplikasi dari situs tidak resmi, membuka flashdisk tanpa dipindai.' },
               { t: 'Dua kelompok membacakan satu baris terbaiknya. Kelompok lain memberi satu tanggapan.', layar: 'Tanggapan yang baik: "Solusinya bagus, tetapi bagaimana kalau …?"' }],
             a: 'Setiap gangguan digital punya solusi yang bisa dimulai dari diri sendiri. Kuncinya sadar (mindfulness): kita yang mengatur teknologi.' }],
    catatan: 'Sesuai Aktivitas IX-LD-A02-K dan Tabel 3.1 buku. Buku meminta lima gangguan tambahan; di sini dua agar sesuai waktu. Sisanya bisa menjadi tugas. Kumpulkan hasil kelompok untuk penilaian proses.' },

  { tipe: 'penentu', id: 'penentu2', waktu: 4, n: 'Nirokke', p: 2, label: 'Penentu', judul: 'Teknologi dengan bijak', tp: ['TP2'], ulang: 'konsep3',
    soal: [{ id: 'P-03', tp: 'TP2', soal: 'HP lama keluargamu sudah rusak dan tidak bisa diperbaiki. Tindakan yang paling bijak untuk lingkungan adalah …', kunci: 0, alasan: 'Limbah elektronik mengandung bahan beracun, jadi harus didaur ulang di tempat yang tepat.',
             opsi: [{ t: 'menyerahkannya ke tempat daur ulang elektronik' }, { t: 'membuangnya ke tempat sampah rumah', s: 'Bahan beracunnya bisa mencemari tanah dan air.' }, { t: 'membakarnya bersama sampah lain', s: 'Asapnya berbahaya bagi pernapasan.' }, { t: 'menguburnya di halaman', s: 'Timbal dan merkuri tetap mencemari tanah.' }] },
           { id: 'P-04', tp: 'TP2', soal: 'Saat libur, Fikri bermain gim 3 jam setiap hari selama 14 hari. Berapa jam total waktu layarnya untuk gim?', kunci: 0, alasan: '3 jam × 14 hari = 42 jam, hampir dua hari penuh.',
             opsi: [{ t: '42 jam' }, { t: '17 jam', s: 'Itu 3 + 14; seharusnya dikalikan.' }, { t: '21 jam', s: 'Itu 3 × 7, baru satu pekan.' }, { t: '14 jam', s: 'Itu banyak hari, belum dikali 3 jam.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur2', waktu: 7, n: 'Nirokke', p: 2, label: 'Latihan bertingkat', judul: 'Isi gelasmu dari tempatmu sekarang', durasi: 300, banyak: [2, 2, 1], tag: 'bijak', soal: 'Kerjakan soal di tingkatmu. <b>Tulis yang diketahui dan satuannya.</b>', tugas: JALUR_TUGAS, catatan: '5 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'juara', id: 'juara', waktu: 5, n: 'Nambahi', p: 2, label: 'Soal juara', judul: 'Pilih satu soal, pikirkan sampai tuntas', durasi: 240,
    aturan: 'Empat menit. Dua menit pertama tanpa petunjuk. Tulis yang sudah dicoba, termasuk yang gagal.',
    soal: [{ id: 'J-01', tp: 'TP2', judul: 'Lampu lab', t: 'Lab memiliki 20 komputer. Setiap komputer memakai daya 100 watt. Suatu hari semua komputer lupa dimatikan selama 12 jam semalam.<br><br><b>a.</b> Berapa kWh listrik yang terbuang?<br><b>b.</b> Bila 1 kWh berharga Rp1.500, berapa rupiah yang terbuang?<br><b>c.</b> Usulkan satu aturan lab agar hal ini tidak terulang.', petunjuk: ['Energi (Wh) = daya × waktu × banyak komputer.', '1 kWh = 1.000 Wh.'],
             jawab: '<b>a.</b> 20 × 100 × 12 = 24.000 Wh = 24 kWh. <b>b.</b> 24 × Rp1.500 = Rp36.000. <b>c.</b> Contoh: petugas piket memeriksa semua komputer sudah mati sebelum lab dikunci.' },
           { id: 'J-02', tp: 'TP1', judul: 'Flashdisk penuh', t: 'Flashdisk 8 GB berisi 5 GB file. Kamu ingin menyimpan video kegiatan berukuran 700 MB per video (1 GB = 1.000 MB).<br><br><b>a.</b> Berapa MB ruang yang tersisa?<br><b>b.</b> Berapa video utuh yang masih muat?<br><b>c.</b> Apa yang terjadi bila kamu memaksa menyimpan satu video lagi?', petunjuk: ['Sisa = kapasitas − terpakai, dalam MB.', 'Video yang muat harus utuh, jadi bulatkan ke bawah.'],
             jawab: '<b>a.</b> 8.000 − 5.000 = 3.000 MB. <b>b.</b> 3.000 : 700 = 4 sisa 200, jadi 4 video. <b>c.</b> Penyimpanan tidak cukup; file gagal disimpan atau harus menghapus file lain dulu.' },
           { id: 'J-03', tp: 'TP2', judul: 'Rencana liburan sehat', t: 'Susun rencana harian pemakaian gawai untuk liburanmu (maksimal 2 jam sehari) yang tetap menyisakan waktu belajar, membantu orang tua, dan bergerak.<br><br><b>a.</b> Tulis jadwalnya.<br><b>b.</b> Hitung total waktu layarmu selama libur 14 hari.<br><b>c.</b> Bidang mana saja yang terbantu oleh rencanamu?', petunjuk: ['Total = jam per hari × 14.'],
             jawab: 'Jawaban beragam. Contoh: 1,5 jam sehari × 14 = 21 jam. Bidang yang terbantu: kesehatan (tidur cukup), pendidikan (tugas selesai), ekonomi (tidak boros kuota).' }],
    catatan: 'J-01 memakai rumus energi listrik dari mata pelajaran IPA. Angka daya komputer di sini contoh untuk latihan, bukan data lab yang sebenarnya.' },

  { tipe: 'karya', id: 'karya', waktu: 7, n: 'Nambahi', p: 2, label: 'Karya', judul: 'Pilih bentuk karyamu', durasi: 300,
    soal: 'Tunjukkan pemahamanmu dengan cara yang paling kamu sukai. Kelompok 3 atau 4 santri, cukup setengah halaman buku.',
    pilihan: [
      { t: '<b>Poster alur</b> input, proses, output, dan penyimpanan dari satu kegiatan.', c: 'Kasir koperasi: ketik harga, jumlahkan, cetak struk, lalu simpan catatannya.' },
      { t: '<b>Kartu keluhan komputer</b>. Teman menebak penyebab dan solusinya.', c: '"Komputer lambat saat banyak tab dibuka." Penyebab: RAM penuh. Solusi: tutup tab yang tidak dipakai.' },
      { t: 'Sampaikan <b>satu dampak baik, satu dampak buruk</b>, dan satu aturan usulanmu.', c: 'Baik: mudah mencari materi. Buruk: kurang tidur saat liburan. Aturan: HP disimpan sebelum pukul 21.00.' }],
    catatan: 'Nambahi dan diferensiasi produk: kelompok memilih menggambar, menulis, atau berbicara. Kriterianya sama untuk ketiganya: benar, jelas, ada alasan. 5 menit bekerja, 2 menit bertukar karya dengan kelompok sebelah; yang memilih berbicara menyampaikannya saat bertukar. Ketuk Contoh hanya bila kelompok buntu. Karya yang belum selesai diteruskan di asrama.' },

  { tipe: 'refleksi', id: 'refleksi', waktu: 3, n: 'Tutup', p: 2, label: 'Refleksi', judul: 'Sekarang, seberapa penuh gelasmu?',
    tujuan: [{ t: 'Aku bisa menjelaskan input, proses, output, dan penyimpanan.', ulang: 'eks1' }, { t: 'Aku bisa memilih solusi untuk masalah dasar komputer.', ulang: 'eks2' }, { t: 'Aku bisa menyusun cara memakai teknologi dengan bijak.', ulang: 'eks3' }],
    tiket: 'Ceritakan kepada temanmu: <b>satu kebiasaan digital yang akan kamu ubah saat libur nanti.</b>',
    contoh: 'Aku akan berhenti memakai HP pukul 21.00 supaya tidurku cukup dan tidak terlambat salat Subuh.',
    catatan: 'Penilaian diri 1 menit, berbagi berpasangan 2 menit.' },

  { tipe: 'ingat', id: 'tiket2', waktu: 4, n: 'Tutup', p: 2, label: 'Tiket keluar', judul: 'Tiga soal penutup', hitung: true, tp: 'TP2', durasi: 180, ajakan: 'Kerjakan sendiri di selembar kertas. Hasilnya menentukan bagian yang diulang sebelum materi berikutnya.',
    soal: [{ t: 'Sebutkan satu dampak negatif waktu layar berlebih.', j: 'Mata lelah, tidur terganggu, atau tugas terbengkalai' }, { t: 'Apa itu limbah elektronik (e-waste)?', j: 'Sampah dari gawai atau perangkat elektronik bekas' }, { t: 'Main gim 2 jam sehari selama 10 hari. Berapa jam totalnya?', j: '20 jam' }],
    catatan: TIKET_CAT },

  { tipe: 'rekap', waktu: 1, n: 'Tutup', p: 2, label: 'Rekap', judul: 'Hasil belajarmu di materi ini', catatan: 'Tutup dengan rekap. Tandai "Materi ini sudah selesai" saat mengakhiri pertemuan. Materi berikutnya di buku: Bab III bagian B, Penyajian Data.' },

  /* ===== TAMBAHAN ===== */
  { tipe: 'kuis', id: 'kuis', waktu: 0, n: 'Tambahan', p: 0, label: 'Kuis', judul: 'Cek pemahamanmu', jumlah: { 1: 2, 2: 2, 3: 1 }, catatan: 'Lima soal acak dari seluruh materi, jadi dipakai sesudah pertemuan 2.' },
  { tipe: 'latihan', id: 'latihan', waktu: 0, n: 'Tambahan', p: 0, label: 'Latihan tambahan', judul: 'Soal selalu baru', levelNama: ['Satu langkah', 'Dua langkah', 'Bernalar'], catatan: 'Soal dibuat acak dengan angka berbeda dari seluruh materi.' }
];

/* BANK SOAL. tag: perangkat, bijak. Jawaban berupa bilangan bulat positif. */
const beda = (o, ulang) => new Set([o.jawab, ...o.salah.map(s => s[0])]).size === o.salah.length + 1 && o.salah.every(s => Number.isInteger(s[0]) && s[0] > 0) && Number.isInteger(o.jawab) && o.jawab > 0 ? o : ulang();
const BANK = [
  { id: 'L1-P1', tag: 'perangkat', level: 1, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menghitung sisa ruang penyimpanan', gen() { const k = P([16, 32, 64, 128]), t = R(3, k - 2), jw = k - t;
    return beda({ soal: `Flashdisk berkapasitas ${k} GB sudah terisi ${t} GB. Berapa GB ruang yang masih tersisa?`, jawab: jw, label: 'GB', salah: [[k + t, 'Sisa dihitung dengan mengurangi, bukan menjumlah.'], [t, 'Itu ruang yang sudah terpakai.'], [k, 'Itu kapasitas seluruhnya.']], petunjuk: ['Sisa = kapasitas − terpakai.', `${k} − ${t} = ?`], langkah: [`${k} − ${t} = ${jw} GB`] }, () => this.gen()); } },
  { id: 'L2-P1', tag: 'perangkat', level: 2, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menghitung persentase pemakaian RAM', gen() { const k = P([4, 8, 16]), pakai = R(1, k * 4 - 1) / 4, jw = pakai / k * 100; if (!Number.isInteger(jw)) return this.gen();
    return beda({ soal: `RAM komputer ${k} GB. Task Manager menunjukkan ${String(pakai).replace('.', ',')} GB sedang dipakai. Berapa persen RAM yang terpakai?`, jawab: jw, label: '%', salah: [[100 - jw, 'Itu persentase yang masih kosong.'], [Math.round(pakai * 10), 'Bagi dulu dengan kapasitas RAM, lalu kalikan 100.'], [Math.round(k - pakai) || 1, 'Itu sisa dalam GB, bukan persen.']], petunjuk: ['Persen = terpakai : kapasitas × 100.', `${String(pakai).replace('.', ',')} : ${k} × 100`], langkah: [`${String(pakai).replace('.', ',')} : ${k} = ${String(pakai / k).replace('.', ',')}`, `× 100 = ${jw}%`] }, () => this.gen()); } },
  { id: 'L3-P1', tag: 'perangkat', level: 3, tp: 'TP1', kognitif: 'C4', tipe: 'gen', indikator: 'Menentukan banyak file yang muat di sisa penyimpanan', gen() { const k = P([4, 8, 16]), t = R(1, k - 1), s = P([300, 400, 600, 700, 800, 900]), sisa = (k - t) * 1000, jw = Math.floor(sisa / s); if (jw < 2 || sisa % s === 0) return this.gen();
    return beda({ soal: `Flashdisk ${k} GB sudah terisi ${t} GB (1 GB = 1.000 MB). Setiap video berukuran ${s} MB. Berapa video utuh yang masih muat?`, jawab: jw, label: 'video', salah: [[jw + 1, 'Video terakhir tidak muat utuh; bulatkan ke bawah.'], [Math.floor(k * 1000 / s), 'Ruang yang sudah terisi belum dikurangi.'], [k - t, 'Itu sisa dalam GB, belum dibagi ukuran video.']], petunjuk: ['Ubah sisa ruang ke MB dulu.', `Sisa = (${k} − ${t}) × 1.000 = ${sisa} MB.`], langkah: [`sisa = ${sisa} MB`, `${sisa} : ${s} = ${jw} sisa ${sisa - jw * s}`, `muat ${jw} video`] }, () => this.gen()); } },

  { id: 'L1-B1', tag: 'bijak', level: 1, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menghitung total waktu layar selama beberapa hari', gen() { const j = R(2, 6), h = R(5, 14), jw = j * h;
    return beda({ soal: `Saat libur, Hasan memakai gawai ${j} jam setiap hari selama ${h} hari. Berapa jam total waktu layarnya?`, jawab: jw, label: 'jam', salah: [[j + h, 'Waktu per hari dikalikan banyak hari, bukan dijumlah.'], [j * 7, 'Itu baru satu pekan.'], [h, 'Itu banyak hari, belum dikali jam per hari.']], petunjuk: ['Total = jam per hari × banyak hari.', `${j} × ${h} = ?`], langkah: [`${j} × ${h} = ${jw} jam`] }, () => this.gen()); } },
  { id: 'L2-B1', tag: 'bijak', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Mengubah waktu layar menit per hari menjadi jam', gen() { const m = P([30, 45, 60, 75, 90, 120, 150]), h = R(4, 14), tot = m * h; if (tot % 60) return this.gen(); const jw = tot / 60;
    return beda({ soal: `Fikri menonton video ${m} menit setiap hari selama ${h} hari. Berapa jam total waktunya?`, jawab: jw, label: 'jam', salah: [[tot, 'Itu masih dalam menit; bagi 60 untuk mendapat jam.'], [Math.round(m / 60 * 7) || 1, 'Hitung untuk semua hari, bukan satu pekan.'], [m + h, 'Kalikan, lalu ubah ke jam.']], petunjuk: [`Total menit = ${m} × ${h}.`, '1 jam = 60 menit.'], langkah: [`${m} × ${h} = ${tot} menit`, `${tot} : 60 = ${jw} jam`] }, () => this.gen()); } },
  { id: 'L3-B1', tag: 'bijak', level: 3, tp: 'TP2', kognitif: 'C4', tipe: 'gen', indikator: 'Menghitung energi listrik yang terbuang dari perangkat yang lupa dimatikan', gen() { const n = R(5, 30), w = P([50, 100, 150, 200]), t = R(4, 12), wh = n * w * t; if (wh % 1000) return this.gen(); const jw = wh / 1000;
    return beda({ soal: `${n} komputer lab (masing-masing ${w} watt) lupa dimatikan selama ${t} jam. Berapa kWh listrik yang terbuang? (1 kWh = 1.000 Wh)`, jawab: jw, label: 'kWh', salah: [[wh, 'Itu masih dalam Wh; bagi 1.000.'], [n * t, 'Kalikan juga dengan daya tiap komputer, lalu ubah ke kWh.'], [Math.round(n * w / 1000) || 1, 'Kalikan juga dengan lama waktu menyala.']], petunjuk: ['Energi (Wh) = banyak × daya × jam.', `${n} × ${w} × ${t} = ${wh} Wh.`], langkah: [`${n} × ${w} × ${t} = ${wh} Wh`, `${wh} : 1.000 = ${jw} kWh`] }, () => this.gen()); } },

  { id: 'L1-01', level: 1, tp: 'TP1', kognitif: 'C1', tipe: 'pg', indikator: 'Mengenali tahapan pemrosesan data', soal: 'Tiga tahapan utama pemrosesan data pada komputer adalah …', opsi: ['input, proses, output', 'mengetik, mencetak, menyimpan', 'CPU, RAM, hard disk', 'keyboard, monitor, printer'], kunci: 0, pembahasan: 'Data masuk (input), diolah (proses), lalu hasilnya keluar (output).' },
  { id: 'L1-02', level: 1, tp: 'TP1', kognitif: 'C1', tipe: 'bs', indikator: 'Mengenali sifat RAM', soal: 'Isi RAM akan hilang saat komputer dimatikan.', kunci: true, pembahasan: 'RAM adalah penyimpanan sementara; hard disk, SSD, dan flashdisk menyimpan permanen.' },
  { id: 'L1-03', level: 1, tp: 'TP1', kognitif: 'C1', tipe: 'pg', indikator: 'Mengenali perangkat output', soal: 'Perangkat berikut yang termasuk perangkat output adalah …', opsi: ['printer', 'scanner', 'mikrofon', 'keyboard'], kunci: 0, pembahasan: 'Printer mengeluarkan hasil dalam bentuk cetakan.' },
  { id: 'L2-01', level: 2, tp: 'TP1', kognitif: 'C2', tipe: 'pg', indikator: 'Membedakan tugas ALU dan CU', soal: 'Bagian CPU yang bertugas membandingkan dua bilangan, misalnya 7 > 5, adalah …', opsi: ['ALU', 'CU', 'RAM', 'SSD'], kunci: 0, pembahasan: 'ALU melakukan perhitungan matematika dan logika, termasuk perbandingan.' },
  { id: 'L2-02', level: 2, tp: 'TP2', kognitif: 'C2', tipe: 'bs', indikator: 'Memahami dampak limbah elektronik', soal: 'Baterai dan HP rusak aman dibuang ke tempat sampah biasa karena ukurannya kecil.', kunci: false, pembahasan: 'Limbah elektronik mengandung bahan beracun seperti timbal dan merkuri yang mencemari tanah dan air.' },
  { id: 'L2-03', level: 2, tp: 'TP1', kognitif: 'C2', tipe: 'pg', indikator: 'Memilih solusi masalah komputer', soal: 'Setelah memasang flashdisk teman, file tugasmu tiba-tiba rusak. Kemungkinan penyebabnya adalah …', opsi: ['virus atau malware', 'RAM terlalu besar', 'monitor mati', 'kabel mouse longgar'], kunci: 0, pembahasan: 'Flashdisk yang tidak dipindai bisa membawa virus yang merusak file.' },
  { id: 'L3-01', level: 3, tp: 'TP2', kognitif: 'C4', tipe: 'pg', indikator: 'Menganalisis penggunaan AI yang bijak', soal: 'Manakah penggunaan AI yang paling bijak untuk tugas menulis karangan?', opsi: ['meminta ide kerangka, lalu menulis sendiri dengan kata-kata sendiri', 'menyalin seluruh jawaban AI agar cepat selesai', 'meminta AI menulis lalu mengganti beberapa kata', 'tidak membaca tugas dan langsung bertanya ke AI'], kunci: 0, pembahasan: 'AI dipakai untuk inspirasi, sementara kemampuan berpikir dan menulis tetap diasah sendiri.' },
  { id: 'L3-02', level: 3, tp: 'TP1', kognitif: 'C4', tipe: 'pg', indikator: 'Menganalisis penyebab komputer lambat', soal: 'Task Manager menunjukkan Memory 95% dengan 12 tab peramban terbuka, sedangkan CPU hanya 10%. Penyebab utama komputer lambat adalah …', opsi: ['RAM hampir penuh oleh banyak tab', 'CPU bekerja terlalu keras', 'monitor terlalu terang', 'flashdisk belum dicabut'], kunci: 0, pembahasan: 'Angka Memory hampir 100% berarti RAM penuh; menutup tab yang tidak dipakai akan membantu.' }
];
