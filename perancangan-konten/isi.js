/* @file: perancangan-konten/isi.js. Seluruh isi materi ini. Mesinnya ada di folder mesin/. */
"use strict";
/* =====================================================================
   ===================  EDIT KONTEN DI SINI  ============================
   Isi: Perancangan Konten (Informatika, Kelas IX). Mengikuti Bab III bagian C Buku Siswa Informatika Kelas IX Edisi Revisi
   (Kemendikdasmen 2025): strategi perancangan konten digital (delapan langkah), perancangan konten dengan bantuan
   kecerdasan artifisial (KA), dan aktivitas IX-LD-C01-I. Draf sebelum ada kesepakatan MGMP.
   WAKTU: tiap pertemuan 2 JP x 35 menit = 70 menit, seluruhnya 2 pertemuan = 140 menit.
   Pertemuan 1 di kelas dengan proyektor. Pertemuan 2 di lab komputer: murid membuat poster kampanye di PowerPoint,
   sedangkan alat KA diperagakan guru di proyektor dengan akunnya sendiri. Poster tidak diunggah ke media sosial.
   Slide pilah dan praktik dijelaskan di mesin/blok.js.
   ===================================================================== */
const CONFIG = {
  judul: 'Perancangan Konten', mapel: 'Informatika', kelas: 'IX', fase: 'D',
  guru: 'Pak Hazz', sekolah: 'MTs An-Nawawi 01 Berjan', jenjang: 'mts', model: 'pjbl',
  id: 'perancangan-konten', singkat: 'Perancangan Konten', pertemuan: 2, jp: 2, menitJP: 35,
  tp: { TP1: 'Menjelaskan langkah-langkah perancangan konten digital, dari menentukan tujuan dan audiens sampai evaluasi, serta memakai kecerdasan artifisial (KA) secara bijak dan jujur.',
        TP2: 'Merancang dan membuat konten digital sederhana berupa poster kampanye yang sesuai tujuan dan audiens, lalu memeriksa dan mengevaluasinya.' },
  kbc: { cinta: ['Cinta Lingkungan', 'Cinta Diri dan Sesama Manusia'], dpl: ['Kreativitas', 'Komunikasi'],
    integrasi: 'Rasulullah berwudhu cukup dengan satu mud air (HR. Bukhari dan Muslim). Poster kampanye di pondok mengajak kebaikan seperti ini: pesannya benar, bahasanya santun, dan tidak menyindir siapa pun.',
    nilai: { t: 'Temanmu meminta KA membuat poster, lalu mengaku poster itu seluruhnya buatannya sendiri. Apa yang kamu lakukan?', contoh: 'Aku mengingatkannya secara pribadi supaya jujur: sebutkan bagian yang dibantu KA dan bagian yang ia buat sendiri. Bantuan boleh, mengaku-aku tidak.' } }
};

const PENENTU_CAT = 'Pertanyaan penentu. 1 menit berpikir sendiri, angkat kartu bersama, hitung, buka jawaban. 80% ke atas: lanjut. 50 sampai 79%: murid saling menjelaskan alasan 2 menit, lalu soal lain. Di bawah 50%: tekan tombol Ulang. Yang dibahas adalah alasannya, bukan siapa yang salah. Tanpa kartu: jari 1 sampai 4.';
const TIKET_CAT = 'Tiga menit mengerjakan, dua menit mencocokkan. Minta murid yang benar 2 atau 3 soal mengangkat tangan, lalu ketik jumlahnya. Bila di bawah 80%, tujuan ini ditandai "perlu diulang" saat pertemuan diakhiri lewat Ruang guru.';
const JALUR_CAT = 'Diferensiasi proses: tujuan sama, titik mulai dan bantuannya berbeda. Dampingi dulu kelompok Mengisi. Tombol Petunjuk dan Jawaban bekerja per tingkat. Soal baru mengganti semua soal dengan angka lain.';
const JALUR_TUGAS = ['Tulis dulu apa yang diketahui dan satuannya, lalu hitung. Dua benar tanpa petunjuk? Pindah ke Menambah.', 'Tulis langkahnya satu per satu, termasuk mengubah satuan. Dua benar berturut-turut? Pindah ke Berbagi.', 'Selesaikan, lalu dampingi satu teman di tingkat Mengisi. Beri pertanyaan, bukan jawaban.'];
const AJAK_TIKET = 'Kerjakan sendiri di selembar kertas. Hasilnya dipakai untuk menyiapkan pertemuan berikutnya.';

const SLIDES = [
  /* ===== PERTEMUAN 1 (KELAS): STRATEGI PERANCANGAN KONTEN DAN KA YANG BIJAK ===== */
  { tipe: 'judul', waktu: 3, n: 'Buka', p: 1, judul: 'Perancangan Konten',
    pasang: w => { adeganMading(w).tampil(2); w.querySelector('svg').setAttribute('preserveAspectRatio', 'xMidYMid meet'); }, sub: 'Dua poster ditempel di pondok. Satu dilewati begitu saja, satu dibaca dan diikuti. Apa yang membedakannya, dan bagaimana kecerdasan artifisial bisa membantu tanpa mengambil alih kreativitas kita?',
    catatan: 'Materi ini dua pertemuan. Pertemuan 1 di kelas. Pertemuan 2 di lab komputer: murid membuat poster kampanye di PowerPoint, guru memperagakan alat KA di proyektor. Ini Bab III bagian C, penutup bab Literasi Digital.' },
  { tipe: 'materi', id: 'tujuan', waktu: 2, n: 'Buka', p: 1, label: 'Tujuan', judul: 'Apa yang akan kamu capai di materi ini?', penanda: 'TP', poin: [CONFIG.tp.TP1, CONFIG.tp.TP2],
    catatan: 'Tujuan pembelajaran ini rumusan kerja dari buku; cocokkan dengan CP dan ATP resmi madrasah.' },

  { tipe: 'cek', id: 'cek', waktu: 6, n: 'Buka', p: 1, label: 'Cek awal', judul: 'Seberapa isi gelasmu hari ini?', gelas: 'Gelas setiap orang tidak sama penuh, dan itu wajar. Kita lihat dulu isinya, lalu kita isi bersama.',
    soal: 'Kerjakan tiga soal ini di buku, sendiri, 3 menit. Tidak dinilai.',
    butir: [{ t: 'Sebutkan dua jenis data yang biasa ada dalam sebuah video.', j: 'Gambar (frame) dan audio' }, { t: 'Sebelum membuat dokumen, empat hal apa yang dianalisis?', j: 'Produk akhir, sasaran, tujuan, jenis konten' }, { t: 'Poster dicetak 2 lembar untuk setiap kamar. Ada 12 kamar. Berapa lembar?', j: '24 lembar' }],
    jalur: ['Jenis data dalam video, dengan petunjuk', 'Analisis dokumen dari materi Penyajian Data', 'Hitungan kebutuhan cetak, lalu membantu teman'],
    catatan: 'Nomor 1 dan 2 mengulang Penyajian Data. Nomor 3 menyiapkan soal rencana biaya cetak.' },

  { tipe: 'cerita', id: 'cerita1', waktu: 6, n: 'Niteni', p: 1, label: 'Dunia nyata', judul: 'Dua poster di pondok', adegan: adeganMading, detik: 60,
    kisah: ['Pengurus kebersihan menempel poster di mading. Tulisannya kecil dan penuh, tempatnya di pojok.', 'Sepekan kemudian dibuat poster baru: judulnya besar, pesannya satu, dan ditempel di dekat keran wudhu.', 'Poster kedua dibaca dan diikuti. Bedanya ada pada rancangannya.'],
    tanya: '<b>Apa saja yang membuat poster kedua lebih berhasil?</b> Sebutkan sebanyak mungkin.',
    catatan: 'Kumpulkan jawaban murid di papan, lalu kelompokkan ke delapan langkah di slide berikutnya. Hindari menyebut contoh poster buatan santri tertentu yang kurang baik.' },

  { tipe: 'konsep', id: 'konsep1', waktu: 10, n: 'Niteni', p: 1, label: 'Konsep', judul: 'Delapan langkah merancang konten digital',
    tab: [{ n: 'Tujuan dan audiens', h: '<ol><li><b>Menentukan tujuan</b>: apa yang ingin dicapai? Mengedukasi, mengajak, atau menghibur dengan sopan.</li><li><b>Menentukan audiens</b>: siapa pembaca atau penontonnya? Bahasa untuk teman sebaya berbeda dengan bahasa untuk guru atau wali murid.</li></ol>' },
          { n: 'Ide dan rencana', h: '<ol start="3"><li><b>Mengembangkan ide</b>: unik, menarik, dan dekat dengan kehidupan. Sumbernya masalah di sekitar, hal yang disukai, atau tren.</li><li><b>Membuat rencana</b>: apa yang dibuat, jadwal, dan alatnya (naskah, gambar, aplikasi).</li></ol>' },
          { n: 'Produksi dan cek', h: '<ol start="5"><li><b>Produksi</b>: membuat konten sesuai rencana. Alat boleh membantu, tetapi ide dan gaya khasmu yang terpenting. Jangan meniru karya orang lain.</li><li><b>Pengecekan ulang</b>: sesuai tujuan? Bebas hoaks, ujaran kebencian, kekerasan? Tidak menyinggung? Minta masukan teman atau guru.</li></ol>' },
          { n: 'Sebar dan evaluasi', h: '<ol start="7"><li><b>Penyebaran</b>: waktu dan tempat yang tepat, judul atau keterangan yang menarik.</li><li><b>Evaluasi</b>: berapa orang yang melihat, paham, dan berubah? Hasilnya dipakai untuk konten berikutnya.</li></ol>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Konten bagus berarti viral.</b> Ukurannya tujuan tercapai dan bermanfaat, bukan banyaknya penonton saja.</li><li><b>Makin banyak tulisan makin lengkap.</b> Poster justru perlu satu pesan utama yang singkat.</li><li><b>Pengecekan cukup sekali di akhir.</b> Cek sejak naskah, karena memperbaiki di awal lebih mudah.</li></ul>' }],
    catatan: 'Sesuai buku bagian C.1 (langkah a sampai h). Di madrasah, langkah penyebaran dipraktikkan lewat mading atau papan pengumuman, bukan media sosial.' },

  { tipe: 'urutkan', id: 'urut', waktu: 4, n: 'Nirokke', p: 1, label: 'Aktivitas', judul: 'Susun langkah panitia',
    soal: 'Panitia membuat poster hemat air wudhu. Susun langkahnya. <b>Awas, ada satu pengecoh.</b>',
    langkah: ['Menetapkan tujuan: mengajak hemat air', 'Menetapkan audiens: santri baru kelas VII', 'Merancang ide dan alat: slogan, gambar keran, PowerPoint', 'Membuat poster, lalu meminta teman memeriksanya', 'Menempel di dekat keran, lalu menanyai santri sepekan kemudian'],
    pengecoh: 'Menempel poster dulu, memeriksa ejaannya belakangan', pesanPengecoh: 'Konten yang sudah tersebar sulit ditarik kembali. Pengecekan dilakukan sebelum disebarkan.',
    pola: 'Rancang dulu (tujuan, audiens, ide, rencana), buat dan periksa, baru sebarkan dan evaluasi.',
    catatan: 'Lima kartu ini mewakili delapan langkah buku. Satu murid maju mengetuk, kelas memberi aba-aba. Tanyakan mengapa tujuan ditetapkan sebelum audiens.' },

  { tipe: 'pilah', id: 'eks1', waktu: 7, n: 'Nirokke', p: 1, label: 'Aktivitas', judul: 'Langkah yang mana?',
    soal: [{ n: 'Delapan kegiatan', salah: 'Baca lagi kegiatannya: sedang merancang, membuat, atau sudah menyebarkan?', tanya: 'Panitia membuat poster hemat air wudhu. Ketuk kartu, lalu pilih <b>kelompok langkahnya</b>.', a: 'Tujuan dan audiens menjawab "untuk apa dan untuk siapa". Ide dan rencana menjawab "apa dan bagaimana". Produksi dan cek menghasilkan karya yang benar. Sebar dan evaluasi melihat dampaknya.',
             pilihan: [['awal', 'Tujuan dan audiens'], ['rencana', 'Ide dan rencana'], ['buat', 'Produksi dan cek'], ['sebar', 'Sebar dan evaluasi']],
             kartu: [{ t: 'Memutuskan bahwa poster ini untuk mengajak hemat air.', jawab: 'awal', alasan: 'Ini menentukan tujuan.' },
                     { t: 'Menetapkan pembacanya santri baru kelas VII.', jawab: 'awal', alasan: 'Ini menentukan audiens.' },
                     { t: 'Mengamati banyak keran dibiarkan menetes setelah wudhu.', jawab: 'rencana', alasan: 'Masalah di sekitar menjadi sumber ide.', salah: 'Mengamati masalah sekitar adalah cara mencari ide.' },
                     { t: 'Mencatat alat: PowerPoint, gambar dari folder lab, kertas A4.', jawab: 'rencana', alasan: 'Ini bagian rencana konten.' },
                     { t: 'Menyusun judul, gambar, dan slogan di slide.', jawab: 'buat', alasan: 'Ini tahap produksi.' },
                     { t: 'Meminta teman membaca poster dan memberi masukan sebelum dicetak.', jawab: 'buat', alasan: 'Ini pengecekan ulang sebelum disebarkan.', salah: 'Masukan sebelum dicetak termasuk pengecekan ulang.' },
                     { t: 'Menempel poster di dekat keran saat santri ramai berwudhu.', jawab: 'sebar', alasan: 'Tempat dan waktu yang tepat adalah strategi penyebaran.' },
                     { t: 'Sepekan kemudian, menanyai 20 santri apakah masih ingat pesannya.', jawab: 'sebar', alasan: 'Ini evaluasi dampak konten.' }] }],
    catatan: 'Kartu 3 dan 6 sering keliru. Terima argumen murid yang masuk akal.' },

  { tipe: 'konsep', id: 'konsep2', waktu: 8, n: 'Niteni', p: 1, label: 'Konsep', judul: 'Kecerdasan artifisial sebagai alat bantu',
    tab: [{ n: 'Apa itu KA?', h: '<p><b>Kecerdasan artifisial (KA)</b> adalah teknologi yang bisa membantu menulis, menggambar, membuat video, dan suara otomatis. Contoh alat: ChatGPT untuk teks, Canva AI dan Microsoft Designer untuk desain, DALL·E untuk ilustrasi, Synthesia dan CapCut untuk video.</p>' },
          { n: 'Langkahnya', h: '<ol><li>Tentukan ide, audiens, dan pesan.</li><li>Minta KA membantu naskah, lalu <b>edit dengan gayamu</b>.</li><li>Minta pilihan desain atau ilustrasi, lalu pilih dan sesuaikan.</li><li><b>Periksa</b> ejaan, kebenaran isi, dan kesopanan sebelum dibagikan.</li></ol>' },
          { n: 'Prompt yang baik', h: '<p>Perintah untuk KA disebut <b>prompt</b>. Prompt yang baik menyebut:</p><ul><li>apa yang diminta dan berapa banyak,</li><li>untuk siapa (audiens),</li><li>gaya bahasa dan batas panjangnya.</li></ul><p>Contoh: "Buatkan 3 slogan ajakan hemat air wudhu untuk santri MTs, bahasa santun, paling banyak 7 kata."</p>' },
          { n: 'Batasannya', h: '<ul><li>KA bisa <b>keliru atau mengarang</b>: fakta, ayat, dan hadis harus dicek ke sumber tepercaya.</li><li>Jangan memasukkan <b>data pribadi</b> diri sendiri atau orang lain.</li><li>Sebutkan dengan <b>jujur</b> bagian yang dibantu KA.</li><li>Beberapa layanan KA mensyaratkan usia tertentu atau izin orang tua, jadi di madrasah guru yang memperagakannya.</li></ul>' }],
    catatan: 'Sesuai buku bagian C.2. Buku menyebut murid memakai ChatGPT dan Canva sendiri; di madrasah guru yang memperagakan di proyektor dengan akunnya. Periksa syarat usia layanan yang dipakai sebelum mengizinkan murid membuat akun.' },

  { tipe: 'benar-salah', id: 'bs1', waktu: 4, n: 'Nirokke', p: 1, label: 'Kuis cepat', judul: 'Memakai KA: benar atau salah?',
    pernyataan: [{ t: 'Teks dari KA pasti benar, jadi boleh langsung dicetak.', j: false, a: 'KA bisa keliru atau mengarang. Selalu periksa isi dan ejaannya.' },
                 { t: 'Prompt yang menyebut tujuan, audiens, dan batas panjang memberi saran yang lebih sesuai.', j: true, a: 'Makin jelas perintahnya, makin sesuai hasilnya.' },
                 { t: 'Nama dan nomor kamar teman boleh dimasukkan ke KA agar posternya lebih lucu.', j: false, a: 'Itu data pribadi, dan poster yang menyindir teman melukai perasaan.' },
                 { t: 'Saran dari KA sebaiknya ditulis ulang dengan gaya kita sendiri.', j: true, a: 'KA alat bantu; ide dan gaya khas tetap milik kita.' }],
    catatan: 'Murid menjawab dulu di buku, baru ketuk jawaban.' },

  { tipe: 'penentu', id: 'penentu1', waktu: 5, n: 'Nirokke', p: 1, label: 'Penentu', judul: 'Strategi konten dan KA', tp: ['TP1'], ulang: 'konsep1',
    soal: [{ id: 'P-01', tp: 'TP1', soal: 'Konten tentang jadwal kunjungan ditujukan kepada wali murid. Pilihan bahasa yang paling tepat adalah …', kunci: 0, alasan: 'Audiens orang dewasa membutuhkan bahasa yang sopan dan formal.',
             opsi: [{ t: 'sopan dan formal' }, { t: 'gaul seperti obrolan teman', s: 'Itu cocok untuk teman sebaya, bukan wali murid.' }, { t: 'penuh singkatan agar hemat', s: 'Singkatan membuat pesan sulit dipahami.' }, { t: 'bebas, asal ada gambar lucu', s: 'Gaya ditentukan audiens, bukan selera pembuat.' }] },
           { id: 'P-02', tp: 'TP1', soal: 'Poster selesai dibuat dengan bantuan KA. Langkah berikutnya sebelum poster ditempel adalah …', kunci: 0, alasan: 'Pengecekan ulang dilakukan sebelum konten disebarkan.',
             opsi: [{ t: 'memeriksa isi, ejaan, dan kesopanannya' }, { t: 'langsung mencetak sebanyak-banyaknya', s: 'Kesalahan yang tercetak sulit diperbaiki.' }, { t: 'mengevaluasi berapa yang membaca', s: 'Evaluasi dilakukan setelah disebarkan.' }, { t: 'menghapus file rancangannya', s: 'File perlu disimpan untuk perbaikan.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur1', waktu: 10, n: 'Nirokke', p: 1, label: 'Latihan bertingkat', judul: 'Isi gelasmu dari tempatmu sekarang', durasi: 480, banyak: [2, 2, 1], tag: 'rencana', soal: 'Kerjakan soal di tingkatmu. <b>Tulis yang diketahui dan satuannya.</b>', tugas: JALUR_TUGAS, catatan: '8 menit kerja, 2 menit mencocokkan. Soal tentang rencana konten: biaya cetak, durasi narasi, dan jadwal produksi. Angka harga adalah contoh latihan. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket1', waktu: 5, n: 'Tiket', p: 1, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP1', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'Apa dua langkah pertama merancang konten?', j: 'Menentukan tujuan, lalu menentukan audiens' }, { t: 'Sebutkan satu batasan memakai KA.', j: 'Bisa keliru, jangan masukkan data pribadi, atau harus jujur menyebut bantuannya' }, { t: 'Naskah 240 kata dibaca 120 kata per menit. Berapa menit?', j: '2 menit' }],
    catatan: TIKET_CAT + ' Minta murid memikirkan satu kebiasaan baik di pondok yang ingin dikampanyekan; pertemuan berikutnya di lab.' },

  /* ===== PERTEMUAN 2 (LAB): MEMBUAT POSTER KAMPANYE KEBAIKAN DI PONDOK ===== */
  { tipe: 'ingat', id: 'ingat2', waktu: 5, n: 'Ingat', p: 2, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP1'],
    soal: [{ t: 'Langkah sesudah produksi, sebelum disebarkan?', j: 'Pengecekan ulang' }, { t: 'Perintah yang kita tulis untuk KA disebut?', j: 'Prompt' }, { t: 'Tiga hal yang perlu disebut dalam prompt?', j: 'Apa yang diminta, untuk siapa, gaya atau batas panjang' }, { t: 'Soal lama: format agar tampilan dokumen tetap sama saat dibagikan?', j: 'PDF' }],
    catatan: 'Nomor 1 sampai 3 mengulang pertemuan 1. Nomor 4 mengulang Penyajian Data. Komputer belum dinyalakan.' },

  { tipe: 'konsep', id: 'konsep3', waktu: 6, n: 'Niteni', p: 2, label: 'Konsep', judul: 'Poster kampanye yang mudah dibaca',
    tab: [{ n: 'Satu pesan', h: '<p>Poster dibaca sambil lewat, kira-kira beberapa detik. Pilih <b>satu pesan utama</b> yang singkat, misalnya "Hemat air wudhu" atau "Kamar rapi, hati tenang".</p>' },
          { n: 'Tata letak', h: '<ul><li><b>Judul besar</b> di atas, terbaca dari jauh.</li><li>Satu <b>gambar</b> yang mendukung pesan.</li><li>Satu atau dua kalimat ajakan, lalu nama pembuat.</li><li>Sisakan <b>ruang kosong</b> agar tidak sesak.</li></ul>' },
          { n: 'Warna dan huruf', h: '<ul><li>Paling banyak 3 warna, dengan <b>kontras</b> tinggi: tulisan gelap di latar terang atau sebaliknya.</li><li>Paling banyak 2 jenis huruf. Hindari huruf tipis atau huruf sambung untuk judul.</li></ul>' },
          { n: 'Peragaan KA', h: '<p>Guru memperagakan di proyektor:</p><ol><li>Kelas menyusun prompt bersama.</li><li>Guru menjalankannya dan menampilkan hasilnya.</li><li>Kelas menilai: benar? santun? sesuai audiens?</li><li>Setiap murid memilih satu saran, lalu <b>menulis ulang</b> dengan kata-katanya sendiri.</li></ol>' }],
    catatan: 'Lakukan peragaan KA di sini atau di langkah 2 praktik. [ASUMSI] Guru memakai alat KA teks seperti ChatGPT dan, bila ada, alat desain seperti Canva atau Microsoft Designer dengan akun guru. Simpan gambar hasil KA yang layak ke folder lab agar bisa dipakai murid tanpa membuka internet.' },

  { tipe: 'pilah', id: 'eks2', waktu: 4, n: 'Nirokke', p: 2, label: 'Aktivitas', judul: 'Prompt yang baik atau perlu diperbaiki?',
    soal: [{ n: 'Enam prompt', salah: 'Periksa lagi: jelaskah permintaannya, aman, dan tetap menyisakan kerja untukmu?', tanya: 'Ketuk kartu. Apakah prompt ini <b>sudah baik</b>, atau <b>perlu diperbaiki</b>?', a: 'Prompt yang baik jelas, aman (tanpa data pribadi dan tanpa menyindir orang), dan memakai KA sebagai alat bantu, bukan pengganti berpikir.',
             pilihan: [['baik', 'Sudah baik'], ['perbaiki', 'Perlu diperbaiki']],
             kartu: [{ t: '"Buat poster."', jawab: 'perbaiki', alasan: 'Terlalu umum: tidak ada tema, audiens, maupun gaya.' },
                     { t: '"Buatkan 3 slogan ajakan menjaga kebersihan kamar untuk santri MTs, bahasa santun, paling banyak 7 kata."', jawab: 'baik', alasan: 'Permintaan, audiens, gaya, dan batas panjangnya jelas.' },
                     { t: '"Kerjakan tugas Informatikaku sampai selesai."', jawab: 'perbaiki', alasan: 'KA dipakai sebagai pengganti, bukan alat bantu.' },
                     { t: '"Usulkan 5 ide gambar sederhana untuk poster hemat air wudhu yang mudah digambar ulang."', jawab: 'baik', alasan: 'Meminta ide, sedangkan pembuatannya tetap oleh murid.' },
                     { t: '"Tulis slogan lucu tentang Fulan dari kamar 12 yang sering telat."', jawab: 'perbaiki', alasan: 'Memuat data pribadi dan bisa mempermalukan teman.', salah: 'Lucu bagi kita bisa menyakitkan bagi teman yang disebut.' },
                     { t: '"Periksa ejaan kalimat ini: Jagalah kebersihan kamar kita bersama."', jawab: 'baik', alasan: 'KA membantu memeriksa, tulisannya tetap milik kita.' }] }],
    catatan: 'Untuk setiap prompt yang perlu diperbaiki, minta murid mengusulkan versi perbaikannya secara lisan.' },

  { tipe: 'praktik', id: 'lab2', waktu: 30, n: 'Nirokke', p: 2, label: 'Praktik C01', judul: 'Membuat poster kampanye di PowerPoint',
    soal: [{ n: 'Poster kampanye', tanya: 'Tema: <b>kampanye kebaikan di pondok</b>. Kerjakan rencana di kertas dulu, lalu buat posternya di PowerPoint.',
             langkah: [{ t: 'Isi lembar rencana di buku. Komputer belum dinyalakan.', layar: '<table><tr><th>Rencana</th><th>Isianmu</th></tr><tr><td>Tujuan</td><td>mengajak …</td></tr><tr><td>Audiens</td><td>santri kelas …</td></tr><tr><td>Pesan utama</td><td>paling banyak 7 kata</td></tr><tr><td>Tempat tempel</td><td>dekat …</td></tr></table>Contoh tema: kamar rapi, hemat air wudhu, bank sampah, antre dengan tertib, adab kepada ustaz.' },
               { t: 'Perhatikan peragaan KA guru. Salin satu saran slogan atau ide gambar, lalu <b>tulis ulang dengan gayamu</b>.', layar: '<table><tr><th>Saran KA</th><th>Versiku</th></tr><tr><td>…</td><td>…</td></tr></table>Tulis juga di buku: bagian mana yang dibantu KA.' },
               { t: 'Nyalakan komputer, buka PowerPoint, pilih Blank. Ubah ukuran: <b>Design → Slide Size → Custom Slide Size → A4</b>, orientasi <b>Portrait</b>.', layar: 'Simpan dulu: <b>Poster_NamaKamu.pptx</b><br>Tekan Ctrl + S setiap beberapa menit.' },
               { t: 'Susun poster: latar dengan <b>Shapes</b>, judul besar dengan <b>WordArt</b>, gambar dari folder lab dengan <b>Insert → Pictures</b>, lalu kalimat ajakan dan namamu.', layar: 'Cek cepat:<br>• judul terbaca dari belakang kelas<br>• satu pesan utama<br>• paling banyak 3 warna<br>• ada ruang kosong' },
               { t: 'Tukar tempat dengan teman. Beri masukan <b>dua bintang satu harapan</b>, perbaiki, lalu simpan juga sebagai PDF: <b>File → Save As → PDF</b>.', layar: 'Dua bintang: dua hal yang sudah bagus.<br>Satu harapan: satu hal yang bisa diperbaiki.<br>Tanpa mengejek, tanpa mengubah karya teman.' }],
             a: 'Poster yang baik lahir dari rencana: tujuan dan audiens jelas, satu pesan utama, mudah dibaca dari jauh, diperiksa teman, dan jujur menyebut bantuan KA.' }],
    catatan: 'Sesuai Aktivitas IX-LD-C01-I, disesuaikan: tanpa HP murid, tanpa akun KA murid, dan tanpa unggah ke media sosial. Langkah video dengan CapCut atau Synthesia (opsional di buku) dilewati. Siapkan gambar dan ikon di folder lab sebelum pelajaran. Poster terbaik bisa dicetak dan ditempel di mading setelah diperiksa guru.' },

  { tipe: 'penentu', id: 'penentu2', waktu: 4, n: 'Nirokke', p: 2, label: 'Penentu', judul: 'Merancang dan mengevaluasi poster', tp: ['TP2'], ulang: 'konsep3',
    soal: [{ id: 'P-03', tp: 'TP2', soal: 'Poster "Kamar Rapi" akan ditempel di lorong asrama. Rancangan yang paling mudah dibaca adalah …', kunci: 0, alasan: 'Satu pesan, judul besar, dan warna kontras membuat poster terbaca sambil lewat.',
             opsi: [{ t: 'judul besar, satu gambar, satu kalimat ajakan, warna kontras' }, { t: 'lima paragraf penjelasan dengan huruf kecil', s: 'Tidak ada yang sempat membaca paragraf panjang sambil lewat.' }, { t: 'sepuluh warna dan tiga jenis huruf sambung', s: 'Terlalu ramai dan judul sulit dibaca.' }, { t: 'gambar besar yang menutupi tulisan', s: 'Pesan utamanya justru tidak terbaca.' }] },
           { id: 'P-04', tp: 'TP2', soal: 'Sepekan setelah poster ditempel, 32 dari 40 santri yang ditanya masih ingat pesannya. Berapa persen?', kunci: 0, alasan: '32 : 40 × 100 = 80%.',
             opsi: [{ t: '80%' }, { t: '32%', s: 'Itu banyak santrinya, belum dibagi 40.' }, { t: '20%', s: 'Itu yang sudah lupa.' }, { t: '8%', s: 'Itu 40 − 32 = 8 santri, bukan persen.' }] }],
    catatan: PENENTU_CAT + ' Jalankan setelah poster disimpan dan monitor diredupkan.' },

  { tipe: 'jalur', id: 'jalur2', waktu: 6, n: 'Nirokke', p: 2, label: 'Latihan bertingkat', judul: 'Isi gelasmu dari tempatmu sekarang', durasi: 300, banyak: [2, 2, 1], tag: 'evaluasi', soal: 'Kerjakan soal di tingkatmu. Soal ini tentang <b>evaluasi konten</b>.', tugas: JALUR_TUGAS, catatan: '5 menit kerja, 1 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'karya', id: 'karya', waktu: 7, n: 'Nambahi', p: 2, label: 'Karya', judul: 'Pilih bentuk karyamu', durasi: 300,
    soal: 'Postermu sudah jadi. Sekarang pilih cara memperluas kampanyenya.',
    pilihan: [
      { t: '<b>Sketsa versi kedua</b> postermu untuk audiens lain, misalnya wali murid.', c: 'Pesannya tetap hemat air wudhu, tetapi bahasanya formal dan gambarnya keran yang tertutup rapat.' },
      { t: '<b>Tiga slogan lain</b>, paling banyak 7 kata. Tandai yang terbaik dan tulis alasannya.', c: '"Tutup keran, jaga amanah." Alasannya: singkat, santun, dan menyebut tindakan yang diminta.' },
      { t: '<b>Pengumuman 30 detik</b> untuk kampanyemu.', c: '"Teman-teman, keran tempat wudhu sering menetes. Mari kita tutup rapat setiap selesai dipakai."' }],
    catatan: 'Nambahi dan diferensiasi produk: kelompok memilih menggambar, menulis, atau berbicara. Kriterianya sama untuk ketiganya: benar, jelas, ada alasan. 5 menit bekerja, 2 menit bertukar karya dengan kelompok sebelah; yang memilih berbicara menyampaikannya saat bertukar. Ketuk Contoh hanya bila kelompok buntu. Karya yang belum selesai diteruskan di asrama.' },

  { tipe: 'refleksi', id: 'refleksi', waktu: 3, n: 'Tutup', p: 2, label: 'Refleksi', judul: 'Sekarang, seberapa penuh gelasmu?',
    tujuan: [{ t: 'Aku bisa menjelaskan delapan langkah merancang konten.', ulang: 'eks1' }, { t: 'Aku bisa memakai KA dengan bijak dan jujur.', ulang: 'eks2' }, { t: 'Aku bisa membuat poster kampanye yang mudah dibaca.', ulang: 'lab2' }],
    tiket: 'Ceritakan kepada temanmu: <b>apa tantanganmu hari ini, dan bagian mana dari postermu yang paling kamu banggakan?</b>',
    contoh: 'Tantanganku memilih satu pesan saja. Aku bangga dengan judulnya, karena aku tulis ulang sendiri dari saran KA.',
    catatan: 'Pertanyaan ini mengikuti refleksi diri di akhir Aktivitas C01 buku. Penilaian diri 1 menit, berbagi berpasangan 2 menit.' },

  { tipe: 'ingat', id: 'tiket2', waktu: 4, n: 'Tutup', p: 2, label: 'Tiket keluar', judul: 'Tiga soal penutup', hitung: true, tp: 'TP2', durasi: 180, ajakan: 'Kerjakan sendiri di selembar kertas. Hasilnya menentukan bagian yang diulang sebelum Uji Kompetensi Bab III.',
    soal: [{ t: 'Sebutkan dua ciri poster yang mudah dibaca.', j: 'Judul besar, satu pesan, warna kontras, atau ada ruang kosong' }, { t: 'Apa arti "dua bintang satu harapan"?', j: 'Dua hal yang sudah bagus dan satu saran perbaikan' }, { t: '18 dari 30 santri ingat pesan poster. Berapa persen?', j: '60%' }],
    catatan: TIKET_CAT },

  { tipe: 'rekap', waktu: 1, n: 'Tutup', p: 2, label: 'Rekap', judul: 'Hasil belajarmu di materi ini', catatan: 'Tutup dengan rekap. Tandai "Materi ini sudah selesai" saat mengakhiri pertemuan. Bab III selesai; berikutnya Uji Kompetensi Bab III, lalu Bab IV Keamanan Digital.' },

  /* ===== TAMBAHAN ===== */
  { tipe: 'kuis', id: 'kuis', waktu: 0, n: 'Tambahan', p: 0, label: 'Kuis', judul: 'Cek pemahamanmu', jumlah: { 1: 2, 2: 2, 3: 1 }, catatan: 'Lima soal acak dari seluruh materi, jadi dipakai sesudah pertemuan 2.' },
  { tipe: 'latihan', id: 'latihan', waktu: 0, n: 'Tambahan', p: 0, label: 'Latihan tambahan', judul: 'Soal selalu baru', levelNama: ['Satu langkah', 'Dua langkah', 'Bernalar'], catatan: 'Soal dibuat acak dengan angka berbeda dari seluruh materi.' }
];

/* BANK SOAL. tag: rencana, evaluasi. Jawaban berupa bilangan bulat positif. */
const rb = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const beda = (o, ulang) => new Set([o.jawab, ...o.salah.map(s => s[0])]).size === o.salah.length + 1 && o.salah.every(s => Number.isInteger(s[0]) && s[0] > 0) && Number.isInteger(o.jawab) && o.jawab > 0 ? o : ulang();
const BANK = [
  { id: 'L1-R1', tag: 'rencana', level: 1, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menghitung biaya cetak poster dalam rencana konten', gen() { const n = R(5, 30), h = P([1500, 2000, 2500, 3000, 5000]), jw = n * h;
    return beda({ soal: `Panitia merencanakan mencetak ${n} lembar poster. Biaya cetak Rp${rb(h)} per lembar. Berapa rupiah biaya seluruhnya?`, jawab: jw, label: 'rupiah', salah: [[n + h, 'Banyak lembar dikali harga, bukan dijumlah.'], [h, 'Itu biaya satu lembar saja.'], [(n + 1) * h, `Hitung tepat ${n} lembar.`]], petunjuk: ['Biaya = banyak lembar × harga per lembar.', `${n} × ${rb(h)} = ?`], langkah: [`${n} × ${rb(h)} = ${rb(jw)}`] }, () => this.gen()); } },
  { id: 'L2-R1', tag: 'rencana', level: 2, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menghitung durasi narasi dari panjang naskah dan kecepatan bicara', gen() { const v = P([100, 120, 130, 150]), m = P([1.5, 2, 2.5, 3]), k = v * m, jw = m * 60;
    return beda({ soal: `Naskah video kampanye berisi ${k} kata. Pembaca narasi berbicara ${v} kata per menit. Berapa detik durasi narasinya?`, jawab: jw, label: 'detik', salah: [[k - v, 'Banyak kata dibagi kecepatan bicara, bukan dikurangi.'], [k, 'Itu banyak kata, belum diubah menjadi waktu.'], [m * 100, '1 menit = 60 detik, bukan 100.']], petunjuk: ['Menit = banyak kata : kata per menit.', `${k} : ${v} = ${String(m).replace('.', ',')} menit, lalu × 60.`], langkah: [`${k} : ${v} = ${String(m).replace('.', ',')} menit`, `${String(m).replace('.', ',')} × 60 = ${jw} detik`] }, () => this.gen()); } },
  { id: 'L3-R1', tag: 'rencana', level: 3, tp: 'TP1', kognitif: 'C4', tipe: 'gen', indikator: 'Menentukan banyak sesi yang dibutuhkan dari jadwal produksi', gen() { const a = R(2, 6) * 5, b = R(6, 14) * 5, c = R(2, 4) * 5, t = a + b + c; if (t % 35 === 0) return this.gen(); const jw = Math.ceil(t / 35); if (jw < 2) return this.gen();
    return beda({ soal: `Rencana membuat poster: merancang ${a} menit, produksi ${b} menit, dan cek ulang ${c} menit. Satu sesi lab 35 menit. Paling sedikit berapa sesi yang dibutuhkan?`, jawab: jw, label: 'sesi', salah: [[jw - 1, 'Sisa waktu tetap butuh satu sesi lagi; bulatkan ke atas.'], [t, 'Itu total menit; bagi dengan 35 menit per sesi.'], [Math.ceil(b / 35), 'Merancang dan cek ulang juga butuh waktu.']], petunjuk: [`Total = ${a} + ${b} + ${c} menit.`, 'Bagi 35, lalu bulatkan ke atas.'], langkah: [`total = ${t} menit`, `${t} : 35 = ${Math.floor(t / 35)} sisa ${t % 35}`, `perlu ${jw} sesi`] }, () => this.gen()); } },

  { id: 'L1-E1', tag: 'evaluasi', level: 1, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menghitung persentase audiens yang memahami pesan konten', gen() { const n = P([20, 25, 40, 50]), k = R(3, n - 2), jw = k / n * 100; if (!Number.isInteger(jw)) return this.gen();
    return beda({ soal: `Setelah poster ditempel, ${n} santri ditanya. Sebanyak ${k} santri masih ingat pesannya. Berapa persen yang ingat?`, jawab: jw, label: '%', salah: [[100 - jw, 'Itu persentase yang sudah lupa.'], [k, 'Itu banyak santri, belum diubah ke persen.'], [n - k, 'Itu banyak santri yang lupa.']], petunjuk: ['Persen = ingat : ditanya × 100.', `${k} : ${n} × 100`], langkah: [`${k} : ${n} × 100 = ${jw}%`] }, () => this.gen()); } },
  { id: 'L2-E1', tag: 'evaluasi', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menghitung rata-rata skor penilaian teman terhadap konten', gen() { const s = [R(5, 10), R(5, 10), R(5, 10), R(5, 10)], tot = s.reduce((x, y) => x + y, 0); if (tot % 4) return this.gen(); const jw = tot / 4;
    return beda({ soal: `Empat teman menilai poster Hana dengan skor ${s.join(', ')} (skala 10). Berapa rata-rata skornya?`, jawab: jw, label: 'skor', salah: [[tot, 'Itu jumlahnya; bagi dengan banyak penilai.'], [Math.max(...s), 'Itu skor tertinggi, bukan rata-rata.'], [tot / 2, 'Penilainya 4 orang, jadi bagi 4, bukan 2.']], petunjuk: ['Rata-rata = jumlah skor : banyak penilai.', `(${s.join(' + ')}) : 4`], langkah: [`${s.join(' + ')} = ${tot}`, `${tot} : 4 = ${jw}`] }, () => this.gen()); } },
  { id: 'L3-E1', tag: 'evaluasi', level: 3, tp: 'TP2', kognitif: 'C4', tipe: 'gen', indikator: 'Membandingkan hasil evaluasi poster lama dan poster baru dalam persen', gen() { const n = P([20, 25, 40, 50]), a = R(2, Math.floor(n / 2)), b = R(a + 3, n), pa = a / n * 100, pb = b / n * 100, jw = pb - pa; if (!Number.isInteger(pa) || !Number.isInteger(pb)) return this.gen();
    return beda({ soal: `Dari ${n} santri yang ditanya, ${a} santri ingat pesan poster lama dan ${b} santri ingat pesan poster baru. Berapa poin persen kenaikannya?`, jawab: jw, label: 'poin persen', salah: [[b - a, 'Itu selisih banyak santri; ubah dulu ke persen.'], [pb, 'Itu persentase poster baru saja; kurangi persentase poster lama.'], [pa, 'Itu persentase poster lama.']], petunjuk: ['Ubah masing-masing ke persen: banyak : ' + n + ' × 100.', `Poster lama ${pa}%, poster baru ${pb}%.`], langkah: [`lama: ${a} : ${n} × 100 = ${pa}%`, `baru: ${b} : ${n} × 100 = ${pb}%`, `kenaikan ${pb} − ${pa} = ${jw} poin persen`] }, () => this.gen()); } },

  { id: 'L1-01', level: 1, tp: 'TP1', kognitif: 'C1', tipe: 'pg', indikator: 'Mengenali langkah pertama perancangan konten', soal: 'Langkah pertama dalam merancang konten digital adalah …', opsi: ['menentukan tujuan', 'mengunggah konten', 'memilih musik latar', 'mengevaluasi penonton'], kunci: 0, pembahasan: 'Tujuan yang jelas membuat semua langkah berikutnya terarah.' },
  { id: 'L1-02', level: 1, tp: 'TP1', kognitif: 'C1', tipe: 'bs', indikator: 'Mengenali arti target audiens', soal: 'Target audiens adalah orang yang akan membaca atau menonton konten kita.', kunci: true, pembahasan: 'Audiens menentukan gaya bahasa dan tampilan konten.' },
  { id: 'L1-03', level: 1, tp: 'TP2', kognitif: 'C1', tipe: 'pg', indikator: 'Memilih aplikasi untuk membuat poster tanpa internet', soal: 'Aplikasi di lab yang bisa dipakai membuat poster tanpa internet adalah …', opsi: ['Microsoft PowerPoint', 'YouTube', 'Synthesia', 'mesin pencari'], kunci: 0, pembahasan: 'PowerPoint terpasang di komputer dan bisa diatur ke ukuran A4 untuk poster.' },
  { id: 'L2-01', level: 2, tp: 'TP1', kognitif: 'C2', tipe: 'pg', indikator: 'Memahami tujuan pengecekan ulang', soal: 'Konten selesai dibuat. Sebelum dibagikan, hal yang paling penting dilakukan adalah …', opsi: ['memeriksa isi, ejaan, dan kesopanannya', 'langsung mengunggah tengah malam', 'menambahkan tagar sebanyak-banyaknya', 'menghapus file rancangannya'], kunci: 0, pembahasan: 'Pengecekan ulang mencegah kesalahan, hoaks, dan kata yang menyinggung tersebar.' },
  { id: 'L2-02', level: 2, tp: 'TP1', kognitif: 'C2', tipe: 'bs', indikator: 'Memahami keterbatasan KA', soal: 'Teks buatan KA pasti benar, jadi tidak perlu diperiksa.', kunci: false, pembahasan: 'KA bisa keliru atau mengarang; fakta, ayat, dan hadis harus dicek ke sumber tepercaya.' },
  { id: 'L2-03', level: 2, tp: 'TP2', kognitif: 'C2', tipe: 'pg', indikator: 'Memahami prinsip poster yang mudah dibaca', soal: 'Ciri poster yang mudah dibaca dari jauh adalah …', opsi: ['judul besar, satu pesan utama, dan warna kontras', 'banyak paragraf dengan huruf kecil', 'sepuluh warna berbeda', 'gambar besar yang menutupi tulisan'], kunci: 0, pembahasan: 'Poster dibaca sambil lewat, jadi pesannya harus singkat dan menonjol.' },
  { id: 'L3-01', level: 3, tp: 'TP1', kognitif: 'C4', tipe: 'pg', indikator: 'Menganalisis prompt yang paling efektif dan aman', soal: 'Prompt yang paling tepat untuk membantu membuat poster kampanye adalah …', opsi: ['"Buatkan 3 slogan ajakan hemat air wudhu untuk santri MTs, bahasa santun, paling banyak 7 kata."', '"Buat slogan."', '"Buat slogan tentang Fulan yang boros air di kamar 5."', '"Buatkan poster lengkap dan kerjakan tugasku."'], kunci: 0, pembahasan: 'Prompt itu menyebut permintaan, audiens, gaya, dan batas panjang, tanpa data pribadi dan tanpa menyerahkan seluruh tugas.' },
  { id: 'L3-02', level: 3, tp: 'TP2', kognitif: 'C4', tipe: 'pg', indikator: 'Menyimpulkan hasil evaluasi konten', soal: 'Sebelum poster ditempel, 30 dari 40 santri membiarkan keran terbuka saat wudhu. Sebulan sesudahnya tinggal 10 santri. Kesimpulan yang paling tepat adalah …', opsi: ['kebiasaan sebagian besar santri itu berubah setelah poster ditempel', 'poster tidak berpengaruh sama sekali', 'semua santri sudah berhemat air', 'jumlah santri yang boros bertambah'], kunci: 0, pembahasan: 'Yang boros turun dari 30 menjadi 10 santri: 20 dari 30 santri berubah, tetapi belum semuanya.' }
];
