/* @file: penyajian-data/isi.js. Seluruh isi materi ini. Mesinnya ada di folder mesin/. */
"use strict";
/* =====================================================================
   ===================  EDIT KONTEN DI SINI  ============================
   Isi: Penyajian Data (Informatika, Kelas IX). Mengikuti Bab III bagian B Buku Siswa Informatika Kelas IX Edisi Revisi
   (Kemendikdasmen 2025): jenis dan format data (teks, gambar, audio, video), perangkat lunak produktivitas
   (pengolah kata, lembar kerja, presentasi, blog, vlog), dan integrasi data konten (aktivitas IX-LD-B01-I,
   IX-LD-B02-I, IX-LD-B03-I). Draf sebelum ada kesepakatan MGMP.
   WAKTU: tiap pertemuan 2 JP x 35 menit = 70 menit, seluruhnya 3 pertemuan = 210 menit.
   Pertemuan 1 di kelas dengan proyektor. Pertemuan 2 dan 3 di lab komputer dengan Microsoft Office (Word, Excel, PowerPoint).
   Hasil kerja murid disimpan di folder lab, tidak diunggah ke blog. Guru yang memutuskan publikasi.
   Slide pilah dan praktik dijelaskan di mesin/blok.js.
   ===================================================================== */
const CONFIG = {
  judul: 'Penyajian Data', mapel: 'Informatika', kelas: 'IX', fase: 'D',
  guru: 'Pak Hazz', sekolah: 'MTs An-Nawawi 01 Berjan', jenjang: 'mts', model: 'pbl',
  id: 'penyajian-data', singkat: 'Penyajian Data', pertemuan: 3, jp: 2, menitJP: 35,
  tp: { TP1: 'Membedakan jenis dan format data (teks, gambar, audio, video) beserta cirinya, lalu memilih perangkat lunak produktivitas yang sesuai dengan kebutuhan.',
        TP2: 'Mengintegrasikan teks, tabel, rumus, dan grafik dengan pengolah kata, lembar kerja, dan presentasi untuk menyusun surat, laporan, dan presentasi kegiatan.' },
  kbc: { cinta: ['Cinta Ilmu', 'Cinta Lingkungan'], dpl: ['Kreativitas', 'Komunikasi'],
    integrasi: 'Allah memerintahkan agar utang-piutang dicatat dengan benar (QS. Al-Baqarah: 282). Bendahara bank sampah juga memegang amanah: setiap setoran dicatat dengan teliti supaya saldo setiap teman benar.',
    nilai: { t: 'Kamu menemukan saldo seorang teman salah tulis di tabel bank sampah, dan hanya kamu yang tahu. Apa yang kamu lakukan?', contoh: 'Aku memberi tahu bendahara dengan sopan, lalu kami memperbaikinya bersama. Catatan uang adalah amanah, jadi harus benar walaupun selisihnya kecil.' } }
};

const PENENTU_CAT = 'Pertanyaan penentu. 1 menit berpikir sendiri, angkat kartu bersama, hitung, buka jawaban. 80% ke atas: lanjut. 50 sampai 79%: murid saling menjelaskan alasan 2 menit, lalu soal lain. Di bawah 50%: tekan tombol Ulang. Yang dibahas adalah alasannya, bukan siapa yang salah. Tanpa kartu: jari 1 sampai 4.';
const TIKET_CAT = 'Tiga menit mengerjakan, dua menit mencocokkan. Minta murid yang benar 2 atau 3 soal mengangkat tangan, lalu ketik jumlahnya. Bila di bawah 80%, tujuan ini ditandai "perlu diulang" saat pertemuan diakhiri lewat Ruang guru.';
const JALUR_CAT = 'Diferensiasi proses: tujuan sama, titik mulai dan bantuannya berbeda. Dampingi dulu kelompok Mengisi. Tombol Petunjuk dan Jawaban bekerja per tingkat. Soal baru mengganti semua soal dengan angka lain.';
const JALUR_TUGAS = ['Tulis dulu apa yang diketahui dan satuannya, lalu hitung. Dua benar tanpa petunjuk? Pindah ke Menambah.', 'Tulis langkahnya satu per satu, termasuk mengubah satuan. Dua benar berturut-turut? Pindah ke Berbagi.', 'Selesaikan, lalu dampingi satu teman di tingkat Mengisi. Beri pertanyaan, bukan jawaban.'];
const AJAK_TIKET = 'Kerjakan sendiri di selembar kertas. Hasilnya dipakai untuk menyiapkan pertemuan berikutnya.';

const SLIDES = [
  /* ===== PERTEMUAN 1 (KELAS): JENIS DAN FORMAT DATA, PERANGKAT LUNAK PRODUKTIVITAS ===== */
  { tipe: 'judul', waktu: 3, n: 'Buka', p: 1, judul: 'Penyajian Data',
    pasang: w => { adeganBerkas(w).tampil(2); w.querySelector('svg').setAttribute('preserveAspectRatio', 'xMidYMid meet'); }, sub: 'Panitia Gelar Karya punya naskah, foto, rekaman, dan video. Setiap jenis data punya format dan aplikasinya sendiri. Bagaimana memilihnya, lalu menggabungkannya menjadi surat, laporan, dan presentasi?',
    catatan: 'Materi ini tiga pertemuan. Pertemuan 1 di kelas. Pertemuan 2 dan 3 di lab komputer dengan Microsoft Office. Ini Bab III bagian B, sesudah Pemrosesan Data.' },
  { tipe: 'materi', id: 'tujuan', waktu: 2, n: 'Buka', p: 1, label: 'Tujuan', judul: 'Apa yang akan kamu capai di materi ini?', penanda: 'TP', poin: [CONFIG.tp.TP1, CONFIG.tp.TP2],
    catatan: 'Tujuan pembelajaran ini rumusan kerja dari buku; cocokkan dengan CP dan ATP resmi madrasah.' },

  { tipe: 'cek', id: 'cek', waktu: 6, n: 'Buka', p: 1, label: 'Cek awal', judul: 'Seberapa isi gelasmu hari ini?', gelas: 'Gelas setiap orang tidak sama penuh, dan itu wajar. Kita lihat dulu isinya, lalu kita isi bersama.',
    soal: 'Kerjakan tiga soal ini di buku, sendiri, 3 menit. Tidak dinilai.',
    butir: [{ t: 'Sebutkan dua aplikasi perkantoran yang pernah kamu pakai di kelas VII atau VIII.', j: 'Contoh: Word, Excel, PowerPoint' }, { t: 'Data yang sudah diolah dan bermakna disebut apa?', j: 'Informasi' }, { t: 'Satu detik video berisi 30 gambar. Berapa gambar dalam 4 detik?', j: '120 gambar' }],
    jalur: ['Nama aplikasi perkantoran, dengan petunjuk', 'Data dan informasi dari materi Pemrosesan Data', 'Hitungan frame video, lalu membantu teman'],
    catatan: 'Nomor 2 mengulang Pemrosesan Data. Nomor 3 menyiapkan istilah frame rate pada data video.' },

  { tipe: 'cerita', id: 'cerita1', waktu: 6, n: 'Niteni', p: 1, label: 'Dunia nyata', judul: 'Folder panitia Gelar Karya', adegan: adeganBerkas, detik: 60,
    kisah: ['Panitia Gelar Karya mengumpulkan semua bahan dalam satu folder.', 'Isinya bermacam-macam: naskah sambutan, foto kegiatan, rekaman hadrah, dan video dokumentasi.', 'Setiap jenis data dibuka dan diolah dengan aplikasi yang berbeda.'],
    tanya: '<b>Mengapa foto tidak bisa diolah dengan aplikasi yang sama seperti naskah sambutan?</b> Sebutkan jenis data lain yang pernah kamu simpan.',
    catatan: 'Gelar karya diambil dari Aktivitas IX-LD-B01-I buku. Tujuannya memunculkan gagasan bahwa jenis data menentukan format dan aplikasinya.' },

  { tipe: 'konsep', id: 'konsep1', waktu: 10, n: 'Niteni', p: 1, label: 'Konsep', judul: 'Jenis dan format data',
    tab: [{ n: 'Teks', h: '<p>Data teks disimpan agar bisa dibaca manusia atau mesin.</p><ul><li><b>.docx, .xlsx, .pptx</b>: dokumen Word, lembar kerja Excel, presentasi PowerPoint.</li><li><b>.odt, .ods, .odp</b>: format terbuka dari LibreOffice.</li><li><b>.pdf</b>: tampilan tetap sama di perangkat apa pun. <b>.rtf</b>: format sederhana.</li><li><b>.csv</b>: data tabel dipisah koma. <b>.txt</b>: teks polos tanpa format.</li></ul>' },
          { n: 'Gambar', h: '<p><b>Raster (bitmap)</b>: kumpulan piksel, pecah bila diperbesar. Contoh JPEG, PNG, GIF, BMP.<br><b>Vektor</b>: rumus garis dan bentuk, tetap tajam berapa pun ukurannya. Contoh SVG, EPS, AI.</p><ul><li><b>JPEG</b>: lossy (sebagian data hilang), cocok untuk foto.</li><li><b>PNG</b>: lossless, mendukung latar transparan.</li><li><b>GIF</b>: maksimal 256 warna, bisa animasi pendek.</li><li><b>BMP</b>: biasanya tanpa kompresi, ukurannya besar.</li></ul>' },
          { n: 'Audio', h: '<p>Gelombang suara diubah mikrofon menjadi sinyal, lalu diambil sampelnya menjadi kode biner.</p><ul><li><b>Sample rate</b>: banyak sampel per detik, misalnya 44,1 kHz.</li><li><b>Bit rate</b>: banyak data per detik (kbps); makin tinggi, makin jernih dan makin besar filenya.</li><li><b>Tak terkompresi</b>: WAV, AIFF. <b>Lossless</b>: FLAC, ALAC. <b>Lossy</b>: MP3, AAC, OGG.</li></ul>' },
          { n: 'Video', h: '<p>Video adalah rangkaian gambar diam (<b>frame</b>) yang ditampilkan cepat.</p><ul><li><b>Frame rate</b>: frame per detik (fps), misalnya 24, 30, 60.</li><li><b>Resolusi</b>: lebar × tinggi piksel, misalnya 1920 × 1080 (Full HD). <b>Aspect ratio</b>: 16:9 atau 4:3.</li><li><b>Kontainer</b>: MP4, MKV, AVI, MOV. <b>Codec</b> (cara memampatkan): H.264, H.265, VP9.</li></ul>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Mengganti ekstensi mengubah isi file.</b> Foto.jpg yang diganti nama menjadi foto.mp3 tetap foto, hanya tidak bisa dibuka.</li><li><b>Lossy sama dengan rusak.</b> Lossy membuang data yang kurang terasa agar file kecil; hasilnya masih bagus, tetapi data yang dibuang tidak bisa kembali.</li><li><b>Memperbesar foto JPEG membuatnya makin tajam.</b> Raster justru tampak kotak-kotak; logo sebaiknya vektor.</li></ul>' }],
    catatan: 'Sesuai buku bagian B.1 (Gambar 3.4 sampai 3.25). Tidak perlu menghafal semua ekstensi; yang penting murid bisa menggolongkan jenisnya dan tahu ciri utama: raster atau vektor, lossy atau lossless.' },

  { tipe: 'pilah', id: 'eks1', waktu: 7, n: 'Nirokke', p: 1, label: 'Aktivitas', judul: 'Teks, gambar, audio, atau video?',
    soal: [{ n: 'Delapan berkas', tanya: 'Ketuk kartu, lalu pilih <b>jenis datanya</b> dari ekstensi file.', a: 'Ekstensi menunjukkan format, dan format menunjukkan jenis data. PDF dan CSV termasuk teks; GIF tetap gambar walaupun bergerak; MKV adalah kontainer video.',
             pilihan: [['teks', 'Teks'], ['gambar', 'Gambar'], ['audio', 'Audio'], ['video', 'Video']],
             kartu: [{ t: '<b>susunan_acara.pdf</b>', jawab: 'teks', alasan: 'PDF menyimpan dokumen teks dan gambar dengan tampilan tetap.', salah: 'PDF termasuk format dokumen teks.' },
                     { t: '<b>logo_madrasah.svg</b>', jawab: 'gambar', alasan: 'SVG adalah gambar vektor.' },
                     { t: '<b>shalawat_hadrah.wav</b>', jawab: 'audio', alasan: 'WAV adalah audio tak terkompresi.' },
                     { t: '<b>dokumentasi_gelar_karya.mp4</b>', jawab: 'video', alasan: 'MP4 adalah format video yang paling umum.' },
                     { t: '<b>data_setoran.csv</b>', jawab: 'teks', alasan: 'CSV adalah teks berisi data tabel yang dipisah koma.', salah: 'CSV memang dibuka di lembar kerja, tetapi isinya teks biasa.' },
                     { t: '<b>stiker_bergerak.gif</b>', jawab: 'gambar', alasan: 'GIF adalah gambar yang bisa berisi animasi pendek.', salah: 'GIF bergerak, tetapi tetap format gambar, tanpa suara.' },
                     { t: '<b>murattal_juz30.mp3</b>', jawab: 'audio', alasan: 'MP3 adalah audio terkompresi lossy.' },
                     { t: '<b>film_dokumenter.mkv</b>', jawab: 'video', alasan: 'MKV adalah kontainer video yang bisa memuat audio dan subtitle.' }] }],
    catatan: 'Kartu PDF, CSV, dan GIF sengaja menguji salah kaprah. Murid boleh menjawab di buku dulu, lalu satu murid maju mengetuk.' },

  { tipe: 'konsep', id: 'konsep2', waktu: 9, n: 'Niteni', p: 1, label: 'Konsep', judul: 'Perangkat lunak produktivitas',
    tab: [{ n: 'Pengolah kata', h: '<p>Untuk membuat, mengedit, dan memformat dokumen teks: surat, laporan, makalah.<br>Contoh: <b>Microsoft Word</b>, Google Docs, LibreOffice Writer, Apple Pages, WPS Writer.</p>' },
          { n: 'Lembar kerja', h: '<p>Untuk mengolah data dalam tabel: menghitung dengan rumus, menganalisis, dan membuat grafik.<br>Contoh: <b>Microsoft Excel</b>, Google Sheets, LibreOffice Calc, Apple Numbers, WPS Spreadsheets.</p>' },
          { n: 'Presentasi', h: '<p>Untuk menyusun slide berisi teks, gambar, grafik, dan video, lalu menampilkannya di depan orang banyak.<br>Contoh: <b>Microsoft PowerPoint</b>, Google Slides, Apple Keynote, LibreOffice Impress, Prezi, WPS Presentation.</p>' },
          { n: 'Blog', h: '<p>Situs berisi tulisan yang diperbarui berkala; tulisan terbaru di paling atas. Layanan populer: Blogger dan WordPress.</p><ul><li>Ciri: postingan, komentar, arsip, kategori dan tag, RSS feed.</li><li>Jenis: pribadi, profesional, perusahaan, niche, mikro, dan video (vlog).</li></ul>' },
          { n: 'Vlog', h: '<p><b>Video blog</b>: blog dalam bentuk video, biasanya diunggah ke platform video seperti YouTube.</p><ul><li>Ciri: vlogger berbicara langsung ke kamera, ada komentar dan interaksi penonton.</li><li>Sebelum diunggah, video diedit dengan pengedit video, misalnya CapCut.</li></ul>' }],
    catatan: 'Sesuai buku bagian B.2. Di kelas VII dan VIII murid sudah mengenal dasar aplikasi perkantoran. Blog dan vlog cukup dikenalkan; madrasah tidak meminta murid mengunggah konten.' },

  { tipe: 'pilah', id: 'eks2', waktu: 7, n: 'Nirokke', p: 1, label: 'Aktivitas', judul: 'Aplikasi mana yang paling tepat?',
    soal: [{ n: 'Delapan pekerjaan', tanya: 'Baca pekerjaannya, lalu pilih <b>perangkat lunak yang paling tepat</b>.', a: 'Seperti memilih gunting atau pisau: semua aplikasi bisa mengetik, tetapi yang tepat membuat pekerjaan lebih cepat dan hasilnya lebih baik.',
             pilihan: [['kata', 'Pengolah kata'], ['kerja', 'Lembar kerja'], ['presentasi', 'Presentasi'], ['video', 'Pengedit video']],
             kartu: [{ t: 'Menulis surat undangan untuk wali murid.', jawab: 'kata', alasan: 'Surat butuh pengaturan paragraf dan format halaman.' },
                     { t: 'Menghitung saldo tabungan sampah 30 murid.', jawab: 'kerja', alasan: 'Rumus lembar kerja menghitung semua baris sekaligus.' },
                     { t: 'Menampilkan hasil kerja kelompok di depan kelas.', jawab: 'presentasi', alasan: 'Slide dibuat untuk ditampilkan kepada banyak orang.' },
                     { t: 'Memotong bagian video kegiatan yang buram.', jawab: 'video', alasan: 'Pengedit video bisa memotong dan menyambung klip.' },
                     { t: 'Membuat grafik nilai rata-rata tiap kelas.', jawab: 'kerja', alasan: 'Lembar kerja menghitung rata-rata dan membuat grafik dari tabel.', salah: 'Grafik bisa ditempel di slide, tetapi dibuat dari data di lembar kerja.' },
                     { t: 'Menyusun laporan kegiatan beberapa halaman dengan foto.', jawab: 'kata', alasan: 'Dokumen panjang dengan teks dan gambar disusun di pengolah kata.' },
                     { t: 'Menyiapkan bahan tampilan untuk sambutan di layar proyektor.', jawab: 'presentasi', alasan: 'Poin-poin singkat untuk ditayangkan disusun dalam slide.' },
                     { t: 'Membuat daftar hadir dengan jumlah hadir terhitung otomatis.', jawab: 'kerja', alasan: 'Fungsi lembar kerja seperti COUNT menghitung otomatis.', salah: 'Tabel di pengolah kata tidak menghitung otomatis seperti lembar kerja.' }] }],
    catatan: 'Kartu grafik dan daftar hadir menguji perbedaan lembar kerja dan pengolah kata. Terima argumen murid bila alasannya masuk akal.' },

  { tipe: 'penentu', id: 'penentu1', waktu: 5, n: 'Nirokke', p: 1, label: 'Penentu', judul: 'Format data dan perangkat lunak', tp: ['TP1'], ulang: 'konsep1',
    soal: [{ id: 'P-01', tp: 'TP1', soal: 'Logo madrasah akan dicetak pada spanduk selebar 3 meter dan harus tetap tajam. Format file yang paling tepat adalah …', kunci: 0, alasan: 'SVG adalah gambar vektor, tetap tajam berapa pun ukurannya.',
             opsi: [{ t: 'SVG' }, { t: 'JPEG', s: 'JPEG adalah raster; diperbesar akan tampak kotak-kotak.' }, { t: 'BMP', s: 'BMP juga raster, hanya tanpa kompresi.' }, { t: 'MP4', s: 'MP4 adalah format video.' }] },
           { id: 'P-02', tp: 'TP1', soal: 'Video dokumentasi direkam dengan 30 fps selama 10 detik. Video itu terdiri atas berapa frame?', kunci: 0, alasan: '30 frame per detik × 10 detik = 300 frame.',
             opsi: [{ t: '300' }, { t: '40', s: 'Itu 30 + 10; frame rate dikalikan dengan lama video.' }, { t: '3', s: 'Itu 30 : 10; seharusnya dikalikan.' }, { t: '30', s: 'Itu banyak frame dalam satu detik saja.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur1', waktu: 10, n: 'Nirokke', p: 1, label: 'Latihan bertingkat', judul: 'Isi gelasmu dari tempatmu sekarang', durasi: 480, banyak: [2, 2, 1], tag: 'format', soal: 'Kerjakan soal di tingkatmu. <b>Tulis yang diketahui dan satuannya.</b>', tugas: JALUR_TUGAS, catatan: '8 menit kerja, 2 menit mencocokkan. Soal tentang frame video, ukuran gambar, dan ukuran file audio. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket1', waktu: 5, n: 'Tiket', p: 1, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP1', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'Apa beda gambar raster dan vektor?', j: 'Raster tersusun dari piksel dan pecah bila diperbesar; vektor dari rumus bentuk dan tetap tajam' }, { t: 'Sebutkan satu format audio lossy.', j: 'MP3, AAC, atau OGG' }, { t: 'Video 24 fps selama 5 detik terdiri atas berapa frame?', j: '120 frame' }], catatan: TIKET_CAT + ' Pertemuan berikutnya di lab komputer. Minta guru memastikan Microsoft Word terpasang di semua komputer.' },

  /* ===== PERTEMUAN 2 (LAB): MERANCANG DOKUMEN DAN SURAT UNDANGAN (B01) ===== */
  { tipe: 'ingat', id: 'ingat2', waktu: 6, n: 'Ingat', p: 2, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP1'],
    soal: [{ t: 'Format gambar yang mendukung latar transparan?', j: 'PNG' }, { t: 'Aplikasi untuk menghitung dengan rumus dan membuat grafik?', j: 'Lembar kerja, misalnya Excel' }, { t: 'Satuan frame rate video?', j: 'fps (frame per detik)' }, { t: 'Soal lama: flashdisk 16 GB terisi 9 GB. Sisanya?', j: '7 GB' }],
    catatan: 'Nomor 1 sampai 3 mengulang pertemuan 1. Nomor 4 mengulang Pemrosesan Data. Komputer belum dinyalakan.' },

  { tipe: 'cerita', id: 'cerita2', waktu: 6, n: 'Niteni', p: 2, label: 'Dunia nyata', judul: 'Gunting atau pisau?', adegan: adeganGunting, detik: 60,
    kisah: ['Kamu ingin membuka bungkus keripik. Di meja ada gunting dan pisau.', 'Keduanya bisa memotong, tetapi gunting lebih pas dan lebih aman untuk plastik.', 'Memilih aplikasi juga begitu: sesuaikan dengan jenis data dan tujuannya.'],
    tanya: '<b>Apa yang harus diketahui dulu sebelum memilih aplikasi untuk membuat dokumen?</b>',
    catatan: 'Analogi gunting dan pisau dari buku (B.3 Integrasi Data Konten). Arahkan jawaban ke analisis: produk akhir, sasaran, tujuan, dan jenis konten.' },

  { tipe: 'konsep', id: 'konsep3', waktu: 8, n: 'Niteni', p: 2, label: 'Konsep', judul: 'Merancang dokumen sebelum membuatnya',
    tab: [{ n: 'Analisis', h: '<p>Jawab empat pertanyaan ini dulu:</p><ul><li><b>Produk akhir</b>: dokumen apa yang diminta?</li><li><b>Sasaran</b>: siapa pembacanya?</li><li><b>Tujuan</b>: untuk apa dokumen itu?</li><li><b>Jenis konten</b>: teks, tabel, gambar, grafik?</li></ul>' },
          { n: 'Solusi', h: '<p>Tulis beberapa <b>alternatif solusi</b>, misalnya surat di Word, tabel acara di Excel, poster di PowerPoint. Lalu <b>pilih</b> yang paling sesuai kebutuhan dan kemampuan komputer yang ada. Tidak masalah aplikasi apa yang dipakai, asal tepat dan bermanfaat.</p>' },
          { n: 'Bagian surat', h: '<ul><li>Kop surat, nomor, lampiran, perihal.</li><li>Tujuan surat dan salam pembuka.</li><li>Isi: hari dan tanggal, waktu, tempat, acara.</li><li>Penutup, salam, tempat dan tanggal surat, tanda tangan.</li><li>Lampiran: susunan panitia dan susunan acara.</li></ul>' },
          { n: 'Integrasi', h: '<p>Satu dokumen bisa berisi data dari beberapa aplikasi:</p><ul><li><b>Tabel</b> disalin dari Excel ke Word.</li><li><b>Gambar</b> poster disisipkan sebagai PNG atau JPEG.</li><li>Hasil akhir disimpan sebagai <b>PDF</b> agar tampilannya sama di perangkat penerima.</li></ul>' },
          { n: 'Kolaborasi', h: '<p>Setiap murid membuat bagiannya, lalu satu orang menjadi <b>integrator</b> yang menggabungkan semuanya, seperti para penulis buku yang menulis bab masing-masing. Pembagian kerja yang jelas membuat pekerjaan lebih cepat.</p>' }],
    catatan: 'Sesuai langkah Aktivitas IX-LD-B01-I: analisis masalah, alternatif solusi, pemilihan solusi dan perangkat lunak. Tab Kolaborasi dari bagian "Ayo, Kita Renungkan!" buku.' },

  { tipe: 'pilah', id: 'eks3', waktu: 6, n: 'Nirokke', p: 2, label: 'Aktivitas', judul: 'Analisis tugas surat undangan',
    soal: [{ n: 'Delapan kartu', tanya: 'Tugas: <b>surat undangan Gelar Karya untuk wali murid</b>. Ketuk kartu, lalu pilih termasuk bagian analisis yang mana.', a: 'Analisis yang lengkap membuat dokumen tepat sasaran. Produk menjawab "apa", sasaran "untuk siapa", tujuan "untuk apa", dan jenis konten "berisi apa".',
             pilihan: [['produk', 'Produk akhir'], ['sasaran', 'Sasaran'], ['tujuan', 'Tujuan'], ['konten', 'Jenis konten']],
             kartu: [{ t: 'Surat undangan beserta lampiran susunan panitia dan acara.', jawab: 'produk', alasan: 'Ini dokumen yang harus dihasilkan.' },
                     { t: 'Orang tua atau wali murid kelas IX.', jawab: 'sasaran', alasan: 'Merekalah pembaca surat.' },
                     { t: 'Mengajak wali murid hadir di pameran karya.', jawab: 'tujuan', alasan: 'Inilah kegunaan surat.' },
                     { t: 'Teks, tabel, dan gambar poster.', jawab: 'konten', alasan: 'Ini jenis data yang perlu disiapkan.' },
                     { t: 'Poster promosi kegiatan.', jawab: 'produk', alasan: 'Poster juga hasil akhir yang diminta tugas.', salah: 'Poster adalah salah satu dokumen yang harus jadi.' },
                     { t: 'Memberi tahu waktu dan tempat acara dengan jelas.', jawab: 'tujuan', alasan: 'Surat dibuat agar informasi acara sampai ke wali murid.' },
                     { t: 'Tabel susunan acara dari pukul 08.00 sampai 12.00.', jawab: 'konten', alasan: 'Tabel adalah jenis konten di dalam surat.', salah: 'Tabel acara adalah isi surat, bukan dokumen terpisah.' },
                     { t: 'Bahasanya sopan dan mudah dipahami orang tua.', jawab: 'sasaran', alasan: 'Gaya bahasa ditentukan oleh siapa pembacanya.' }] }],
    catatan: 'Murid menulis hasil analisis ini di lembar kerja sebagai bagian "Proses Analisis Masalah" Aktivitas B01.' },

  { tipe: 'praktik', id: 'lab2', waktu: 35, n: 'Nirokke', p: 2, label: 'Praktik B01', judul: 'Membuat surat undangan di Word',
    soal: [{ n: 'Surat Gelar Karya', tanya: 'Nyalakan komputer, buka <b>Microsoft Word</b>. Ikuti langkahnya satu per satu.',
             langkah: [{ t: 'Buat dokumen baru. Atur <b>Layout → Size → A4</b> dan <b>Margins → Normal</b>. Langsung simpan: <b>File → Save As</b>.', layar: 'Simpan di folder kelasmu dengan nama:<br><b>Undangan_NamaKamu.docx</b><br>Tekan <b>Ctrl + S</b> setiap beberapa menit agar pekerjaan tidak hilang.' },
               { t: 'Ketik kop surat, nomor, perihal, tujuan, dan isi surat. Data acara dan panitia diberikan guru.', layar: '<table><tr><th>Bagian</th><th>Contoh isi</th></tr><tr><td>Perihal</td><td>Undangan Gelar Karya</td></tr><tr><td>Hari, tanggal</td><td>dari guru</td></tr><tr><td>Waktu</td><td>08.00 sampai selesai</td></tr><tr><td>Tempat</td><td>Aula madrasah</td></tr></table>' },
               { t: 'Buat tabel susunan acara: <b>Insert → Table</b>, pilih 2 kolom. Lakukan hal yang sama untuk susunan panitia di lampiran.', layar: '<table><tr><th>Waktu</th><th>Acara</th></tr><tr><td>08.00</td><td>Pembukaan dan tilawah</td></tr><tr><td>08.15</td><td>Sambutan</td></tr><tr><td>08.30</td><td>Pameran karya murid</td></tr><tr><td>11.30</td><td>Penutup dan doa</td></tr></table>' },
               { t: 'Buat poster sederhana di halaman baru: <b>Insert → Shapes</b> untuk latar, <b>Insert → WordArt</b> untuk judul, dan <b>Insert → Pictures</b> untuk gambar dari folder lab.', layar: 'Poster yang baik:<br>• judul besar dan jelas<br>• hari, tanggal, tempat<br>• paling banyak 3 warna<br>• tulisan terbaca dari jauh' },
               { t: 'Periksa ejaan dan tata letak. Simpan lagi, lalu buat versi PDF: <b>File → Save As → PDF</b>.', layar: 'Kamu sekarang punya dua file:<br><b>.docx</b> untuk diedit lagi<br><b>.pdf</b> untuk dibagikan, tampilannya tidak berubah' }],
             a: 'Surat yang baik lengkap bagiannya, tabelnya rapi, dan disimpan dalam dua format: .docx untuk diedit dan .pdf untuk dibagikan.' }],
    catatan: 'Sesuai Aktivitas IX-LD-B01-I. [ASUMSI] Komputer lab memakai Microsoft Word versi Windows; nama menu bisa sedikit berbeda antarversi. Siapkan data hari, tanggal, dan susunan panitia (boleh panitia rekaan) sebelum pelajaran, serta beberapa gambar di folder lab karena murid tidak mengunduh dari internet. Buku meminta surat diunggah ke blog sekolah; di madrasah cukup disimpan di folder kelas, dan guru yang memutuskan publikasi. Murid yang selesai lebih cepat menjadi integrator: menggabungkan poster terbaik teman ke dokumennya.' },

  { tipe: 'penentu', id: 'penentu2', waktu: 4, n: 'Nirokke', p: 2, label: 'Penentu', judul: 'Merancang dan menyimpan dokumen', tp: ['TP2'], ulang: 'konsep3',
    soal: [{ id: 'P-03', tp: 'TP2', soal: 'Surat undangan akan dikirim kepada wali murid dan tampilannya harus sama di perangkat apa pun. Surat itu sebaiknya disimpan dalam format …', kunci: 0, alasan: 'PDF menjaga tata letak, huruf, dan gambar tetap sama di perangkat mana pun.',
             opsi: [{ t: '.pdf' }, { t: '.docx', s: 'Tata letak .docx bisa bergeser bila dibuka aplikasi lain.' }, { t: '.txt', s: 'Teks polos membuang tabel, gambar, dan format.' }, { t: '.csv', s: 'CSV untuk data tabel, bukan surat.' }] },
           { id: 'P-04', tp: 'TP2', soal: 'Sebelum mulai mengetik dokumen, langkah yang paling tepat adalah …', kunci: 0, alasan: 'Analisis menentukan isi dan aplikasi yang dipakai, sehingga dokumen tepat sasaran.',
             opsi: [{ t: 'menganalisis produk akhir, sasaran, tujuan, dan jenis kontennya' }, { t: 'memilih jenis huruf yang paling menarik', s: 'Jenis huruf diatur belakangan, setelah isi jelas.' }, { t: 'langsung mencetak contoh surat', s: 'Mencetak dilakukan di akhir, setelah diperiksa.' }, { t: 'mencari gambar sebanyak-banyaknya', s: 'Gambar dipilih sesuai jenis konten yang dibutuhkan.' }] }],
    catatan: PENENTU_CAT + ' Jalankan setelah komputer dimatikan atau monitor diredupkan agar perhatian ke layar proyektor.' },

  { tipe: 'ingat', id: 'tiket2', waktu: 5, n: 'Tiket', p: 2, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP2', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'Sebutkan empat hal yang dianalisis sebelum membuat dokumen.', j: 'Produk akhir, sasaran, tujuan, jenis konten' }, { t: 'Menu Word untuk membuat tabel?', j: 'Insert → Table' }, { t: 'Undangan 2 halaman dicetak untuk 30 wali murid. Berapa halaman yang dicetak?', j: '60 halaman' }], catatan: TIKET_CAT + ' Pastikan semua murid sudah menyimpan .docx dan .pdf di folder kelas sebelum komputer dimatikan.' },

  /* ===== PERTEMUAN 3 (LAB): LAPORAN BANK SAMPAH DI LEMBAR KERJA DAN GRAFIK DI PRESENTASI (B02, B03) ===== */
  { tipe: 'ingat', id: 'ingat3', waktu: 4, n: 'Ingat', p: 3, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP2'],
    soal: [{ t: 'Format agar tampilan surat tidak berubah saat dibagikan?', j: 'PDF' }, { t: 'Siapa yang dimaksud sasaran dokumen?', j: 'Pembaca dokumen itu' }, { t: 'Rumus di lembar kerja selalu diawali tanda apa?', j: 'Sama dengan (=)' }, { t: 'Soal lama: tiga tahapan pemrosesan data?', j: 'Input, proses, output' }],
    catatan: 'Nomor 3 sudah dipelajari di kelas VIII; bila banyak yang lupa, jelaskan singkat di slide konsep berikutnya.' },

  { tipe: 'cerita', id: 'cerita3', waktu: 4, n: 'Niteni', p: 3, label: 'Dunia nyata', judul: 'Bank sampah asrama', adegan: adeganSampah, detik: 45,
    kisah: ['Setiap Sabtu, santri menyetor koran dan botol bekas dari kamar ke bank sampah.', 'Bendahara mencatat berat setiap setoran, lalu menghitung saldonya.', 'Di akhir bulan, saldo setiap santri disajikan sebagai grafik di depan pembina.'],
    tanya: '<b>Bila setorannya ada 300 baris, bagaimana bendahara menghitung saldo dengan cepat dan tanpa salah?</b>',
    catatan: 'Kasus bank sampah dari Aktivitas IX-LD-B02-I dan B03-I buku, dipindah ke asrama. Harga koran Rp3.000/kg dan botol Rp2.000/kg mengikuti buku, bukan harga pasar setempat.' },

  { tipe: 'konsep', id: 'konsep4', waktu: 7, n: 'Niteni', p: 3, label: 'Konsep', judul: 'Rumus, fungsi, dan grafik',
    tab: [{ n: 'Rumus', h: '<p>Rumus diawali <b>=</b> dan memakai <b>alamat sel</b>, bukan angkanya.<br><b>=F2*G2</b> artinya berat di F2 dikali harga di G2.<br>Tarik kotak kecil di pojok sel (<b>fill handle</b>) ke bawah: rumus ikut berubah menjadi =F3*G3, =F4*G4, dan seterusnya.</p>' },
          { n: 'Fungsi', h: '<ul><li><b>=SUM(H2:H11)</b>: jumlah saldo semua baris.</li><li><b>=AVERAGE(F2:F11)</b>: rata-rata berat.</li><li><b>=AVERAGEIF(E2:E11;"Koran Bekas";F2:F11)</b>: rata-rata berat koran saja.</li><li><b>=SUMIF(C2:C11;"Anto";H2:H11)</b>: jumlah saldo Anto saja.</li></ul><p class="soft">Pemisah argumen di komputer berbahasa Indonesia biasanya titik koma (;), di bahasa Inggris koma (,).</p>' },
          { n: 'Grafik', h: '<p>Blok tabel ringkasan, lalu <b>Insert → Chart → Column</b>. Beri judul grafik dan label sumbu.<br>Grafik batang cocok untuk <b>membandingkan</b> jumlah antarkelompok, misalnya saldo setiap santri.</p>' },
          { n: 'Ke presentasi', h: '<p>Klik grafik di Excel, tekan <b>Ctrl + C</b>. Buka PowerPoint, pilih slide, tekan <b>Ctrl + V</b>.<br>Tambahkan judul slide yang menjelaskan isi grafik. Sekarang data dari lembar kerja tampil di presentasi.</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Mengetik hasil hitungan sendiri.</b> Bila data berubah, hasilnya tidak ikut berubah. Pakai rumus.</li><li><b>Rumus =5*3000.</b> Benar hasilnya, tetapi tidak bisa disalin ke baris lain. Pakai alamat sel.</li><li><b>Data di buku cetak pasti benar.</b> Tetap periksa: hitung ulang satu atau dua baris.</li></ul>' }],
    catatan: 'Sesuai Aktivitas IX-LD-B02-I dan B03-I. Fungsi SUMIF dan AVERAGEIF tidak disebut di buku; dipakai di sini untuk menghasilkan dua informasi yang diminta buku (rata-rata tiap jenis sampah dan saldo tiap siswa). Periksa pemisah argumen di komputer lab.' },

  { tipe: 'praktik', id: 'lab3', waktu: 29, n: 'Nirokke', p: 3, label: 'Praktik B02 dan B03', judul: 'Laporan bank sampah dan presentasinya',
    soal: [{ n: 'Bank sampah', tanya: 'Nyalakan komputer, buka <b>Microsoft Excel</b>. Simpan sebagai <b>BankSampah_NamaKamu.xlsx</b>.',
             langkah: [{ t: 'Buat judul kolom di baris 1, lalu ketik 10 data setoran dari buku. Kolom G adalah <b>tambahan</b>: harga per kg.', layar: '<table><tr><th></th><th>C</th><th>E</th><th>F</th><th>G</th><th>H</th></tr><tr><th>1</th><td>Nama</td><td>Jenis</td><td>Berat (kg)</td><td>Harga/kg</td><td>Saldo</td></tr><tr><th>2</th><td>Anto</td><td>Koran Bekas</td><td>5</td><td>3000</td><td></td></tr><tr><th>3</th><td>Budi</td><td>Botol Plastik</td><td>3</td><td>2000</td><td></td></tr></table>Kolom A: No, B: Tanggal, D: Kelas.' },
               { t: 'Klik H2, ketik <b>=F2*G2</b>, tekan Enter. Tarik fill handle H2 sampai H11.', layar: '<table><tr><th></th><th>F</th><th>G</th><th>H</th></tr><tr><th>2</th><td>5</td><td>3000</td><td><b>15000</b></td></tr><tr><th>3</th><td>3</td><td>2000</td><td><b>6000</b></td></tr><tr><th>8</th><td>3</td><td>3000</td><td><b>9000</b></td></tr></table>Cocokkan baris 8 dengan buku. Mana yang benar?' },
               { t: 'Buat ringkasan di kolom J dan K: rata-rata tiap jenis dan saldo tiap santri.', layar: '<table><tr><th>J</th><th>K</th></tr><tr><td>Rata-rata koran</td><td>=AVERAGEIF(E2:E11;"Koran Bekas";F2:F11)</td></tr><tr><td>Saldo Anto</td><td>=SUMIF(C2:C11;"Anto";H2:H11)</td></tr><tr><td>Total saldo</td><td>=SUM(H2:H11)</td></tr></table>' },
               { t: 'Blok tabel saldo lima santri, lalu <b>Insert → Chart → Column</b>. Beri judul "Saldo Tabungan Bank Sampah".', layar: 'Grafik yang baik:<br>• judul menjelaskan isi<br>• sumbu tegak diberi satuan rupiah<br>• satu warna untuk satu jenis data' },
               { t: 'Salin grafik (Ctrl + C), buka <b>PowerPoint</b>, tempel (Ctrl + V) di slide, lalu beri judul slide. Simpan sebagai <b>BankSampah_NamaKamu.pptx</b>.', layar: 'Isi presentasi minimal 2 slide:<br>1. judul dan nama penyusun<br>2. grafik saldo tiap santri<br>Bonus: grafik rata-rata berat tiap jenis sampah.' }],
             a: 'Rumus menghitung semua baris sekaligus dan mencegah salah hitung. Rata-rata koran 5 kg, rata-rata botol 5,75 kg, dan saldo terbesar milik Diva Rp50.000.' }],
    catatan: 'Sesuai Aktivitas IX-LD-B02-I dan B03-I (Tabel 3.2, Tabel 3.3, Gambar 3.32 sampai 3.34). Kunci dari data buku dengan saldo yang benar: rata-rata koran 30 : 6 = 5 kg; botol 23 : 4 = 5,75 kg; saldo Anto 25.000, Budi 15.000, Cintia 21.000, Diva 50.000, Eko 25.000; total 136.000. Bila waktu habis, slide PowerPoint boleh diselesaikan di pertemuan lab berikutnya.' },

  { tipe: 'penentu', id: 'penentu3', waktu: 4, n: 'Nirokke', p: 3, label: 'Penentu', judul: 'Mengolah data di lembar kerja', tp: ['TP2'], ulang: 'konsep4',
    soal: [{ id: 'P-05', tp: 'TP2', soal: 'Setoran koran bekas tercatat 5, 4, 10, 3, 3, dan 5 kg. Rata-rata berat setoran koran adalah …', kunci: 0, alasan: '(5 + 4 + 10 + 3 + 3 + 5) : 6 = 30 : 6 = 5 kg.',
             opsi: [{ t: '5 kg' }, { t: '30 kg', s: 'Itu jumlahnya; rata-rata dibagi banyak setoran.' }, { t: '6 kg', s: 'Itu banyak setoran, bukan rata-rata berat.' }, { t: '10 kg', s: 'Itu setoran terbesar.' }] },
           { id: 'P-06', tp: 'TP2', soal: 'Saldo sepuluh setoran ada di sel H2 sampai H11. Rumus untuk menghitung total saldo adalah …', kunci: 0, alasan: 'SUM menjumlahkan semua angka dalam rentang sel.',
             opsi: [{ t: '=SUM(H2:H11)' }, { t: '=AVERAGE(H2:H11)', s: 'AVERAGE menghitung rata-rata, bukan total.' }, { t: '=COUNT(H2:H11)', s: 'COUNT menghitung banyak sel berisi angka.' }, { t: '=MAX(H2:H11)', s: 'MAX mencari saldo terbesar.' }] }],
    catatan: PENENTU_CAT + ' Jalankan setelah komputer dimatikan.' },

  { tipe: 'jalur', id: 'jalur3', waktu: 7, n: 'Nirokke', p: 3, label: 'Latihan bertingkat', judul: 'Isi gelasmu dari tempatmu sekarang', durasi: 360, banyak: [2, 2, 1], tag: 'olah', soal: 'Kerjakan soal di tingkatmu. Koran bekas Rp3.000/kg, botol plastik Rp2.000/kg.', tugas: JALUR_TUGAS, catatan: '6 menit kerja, 1 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'karya', id: 'karya', waktu: 7, n: 'Nambahi', p: 3, label: 'Karya', judul: 'Pilih bentuk karyamu', durasi: 300,
    soal: 'Tunjukkan pemahamanmu dengan cara yang paling kamu sukai. Kelompok 3 atau 4 santri, cukup setengah halaman buku.',
    pilihan: [
      { t: '<b>Sketsa satu slide</b> laporan bank sampah: judul, grafik, dan satu kalimat kesimpulan.', c: 'Judul "Koran paling banyak disetor", grafik batang di tengah, kesimpulan satu kalimat di bawahnya.' },
      { t: '<b>Satu soal lembar kerja</b>: tabel kecil, teman menulis rumusnya.', c: 'B2 berisi 4 (kg) dan C2 berisi 3.000. Kunci untuk D2: =B2*C2, hasilnya 12.000.' },
      { t: 'Jelaskan <b>mengapa laporan akhir dikirim sebagai PDF</b>, bukan Word.', c: 'Tampilan PDF tetap sama di komputer lain. Word dipakai selama dokumennya masih disunting.' }],
    catatan: 'Nambahi dan diferensiasi produk: kelompok memilih menggambar, menulis, atau berbicara. Kriterianya sama untuk ketiganya: benar, jelas, ada alasan. 5 menit bekerja, 2 menit bertukar karya dengan kelompok sebelah; yang memilih berbicara menyampaikannya saat bertukar. Ketuk Contoh hanya bila kelompok buntu. Karya yang belum selesai diteruskan di asrama.' },

  { tipe: 'refleksi', id: 'refleksi', waktu: 3, n: 'Tutup', p: 3, label: 'Refleksi', judul: 'Sekarang, seberapa penuh gelasmu?',
    tujuan: [{ t: 'Aku bisa membedakan jenis dan format data.', ulang: 'eks1' }, { t: 'Aku bisa memilih perangkat lunak yang tepat untuk sebuah pekerjaan.', ulang: 'eks2' }, { t: 'Aku bisa mengolah data dengan rumus, lalu menyajikannya dalam dokumen atau presentasi.', ulang: 'lab3' }],
    tiket: 'Ceritakan kepada temanmu: <b>satu dokumen yang ingin kamu buat untuk kegiatan pondok, dan aplikasi yang akan kamu pakai.</b>',
    contoh: 'Aku ingin membuat jadwal piket kamar di Excel supaya giliran setiap anak terlihat jelas, lalu mencetaknya.',
    catatan: 'Penilaian diri 1 menit, berbagi berpasangan 2 menit.' },

  { tipe: 'ingat', id: 'tiket3', waktu: 4, n: 'Tutup', p: 3, label: 'Tiket keluar', judul: 'Tiga soal penutup', hitung: true, tp: 'TP2', durasi: 180, ajakan: 'Kerjakan sendiri di selembar kertas. Hasilnya menentukan bagian yang diulang sebelum materi berikutnya.',
    soal: [{ t: 'Tulis rumus saldo bila berat ada di F5 dan harga di G5.', j: '=F5*G5' }, { t: 'Grafik apa yang cocok untuk membandingkan saldo lima santri?', j: 'Grafik batang (kolom)' }, { t: 'Botol plastik 6 kg dengan harga Rp2.000/kg. Berapa saldonya?', j: 'Rp12.000' }],
    catatan: TIKET_CAT },

  { tipe: 'rekap', waktu: 1, n: 'Tutup', p: 3, label: 'Rekap', judul: 'Hasil belajarmu di materi ini', catatan: 'Tutup dengan rekap. Tandai "Materi ini sudah selesai" saat mengakhiri pertemuan. Materi berikutnya di buku: Bab III bagian C, Perancangan Konten.' },

  /* ===== TAMBAHAN ===== */
  { tipe: 'benar-salah', id: 'bs3', waktu: 0, n: 'Tambahan', p: 0, label: 'Periksa catatan', judul: 'Catatan bendahara: benar atau salah?',
    pernyataan: [{ t: 'Rumus di lembar kerja diawali tanda =.', j: true, a: 'Tanpa tanda =, isi sel dianggap teks biasa.' },
                 { t: 'Saldo Anto (koran 5 kg) dihitung dengan rumus =F2+G2.', j: false, a: 'Saldo = berat × harga, jadi =F2*G2, bukan dijumlah.' },
                 { t: 'Baris 8 tabel buku: Cintia, koran 3 kg, saldo Rp3.000.', j: false, a: '3 kg × Rp3.000 = Rp9.000. Angka di buku tercetak keliru; inilah gunanya rumus dan pemeriksaan.' },
                 { t: 'Rumus =F2*G2 yang disalin ke baris 3 berubah menjadi =F3*G3.', j: true, a: 'Alamat sel relatif ikut bergeser saat rumus disalin.' }],
    catatan: 'Pernyataan 3 memakai Tabel 3.3 buku, yang mencetak saldo Cintia Rp3.000 untuk koran 3 kg. Ajak murid menyadari bahwa catatan bisa keliru dan rumus membantu mencegahnya.' },

  { tipe: 'kuis', id: 'kuis', waktu: 0, n: 'Tambahan', p: 0, label: 'Kuis', judul: 'Cek pemahamanmu', jumlah: { 1: 2, 2: 2, 3: 1 }, catatan: 'Lima soal acak dari seluruh materi, jadi dipakai sesudah pertemuan 3.' },
  { tipe: 'latihan', id: 'latihan', waktu: 0, n: 'Tambahan', p: 0, label: 'Latihan tambahan', judul: 'Soal selalu baru', levelNama: ['Satu langkah', 'Dua langkah', 'Bernalar'], catatan: 'Soal dibuat acak dengan angka berbeda dari seluruh materi.' }
];

/* BANK SOAL. tag: format, olah. Jawaban berupa bilangan bulat positif. */
const rb = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const beda = (o, ulang) => new Set([o.jawab, ...o.salah.map(s => s[0])]).size === o.salah.length + 1 && o.salah.every(s => Number.isInteger(s[0]) && s[0] > 0) && Number.isInteger(o.jawab) && o.jawab > 0 ? o : ulang();
const HARGA = { koran: 3000, botol: 2000 }, NAMA_J = { koran: 'koran bekas', botol: 'botol plastik' };
const BANK = [
  { id: 'L1-F1', tag: 'format', level: 1, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menghitung banyak frame dari frame rate dan durasi video', gen() { const f = P([24, 25, 30, 60]), d = R(2, 20), jw = f * d;
    return beda({ soal: `Video direkam dengan ${f} fps selama ${d} detik. Video itu terdiri atas berapa frame?`, jawab: jw, label: 'frame', salah: [[f + d, 'Frame rate dikalikan dengan lama video, bukan dijumlah.'], [f, 'Itu banyak frame dalam satu detik saja.'], [d, 'Itu lama video, belum dikali frame rate.']], petunjuk: ['fps = frame per detik.', `Banyak frame = ${f} × ${d}.`], langkah: [`${f} × ${d} = ${jw} frame`] }, () => this.gen()); } },
  { id: 'L2-F1', tag: 'format', level: 2, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menghitung ukuran gambar raster tanpa kompresi', gen() { const a = R(2, 8) * 5, b = R(2, 8) * 5, px = a * b, jw = px * 3;
    return beda({ soal: `Gambar BMP tanpa kompresi berukuran ${a} × ${b} piksel. Setiap piksel disimpan dalam 3 byte. Berapa byte ukuran gambar itu?`, jawab: jw, label: 'byte', salah: [[px, 'Itu banyak piksel; kalikan dengan 3 byte.'], [(a + b) * 3, 'Banyak piksel = lebar × tinggi, bukan dijumlah.'], [px * 24, 'Itu ukuran dalam bit (3 byte = 24 bit).']], petunjuk: ['Banyak piksel = lebar × tinggi.', `${a} × ${b} = ${px} piksel, lalu × 3 byte.`], langkah: [`${a} × ${b} = ${px} piksel`, `${px} × 3 = ${rb(jw)} byte`] }, () => this.gen()); } },
  { id: 'L3-F1', tag: 'format', level: 3, tp: 'TP1', kognitif: 'C4', tipe: 'gen', indikator: 'Menghitung ukuran file audio dari bit rate dan durasi', gen() { const r = P([64, 96, 128, 160, 192, 256, 320]), m = R(1, 4), dt = m * 60, kb = r * dt, jw = kb / 8;
    return beda({ soal: `Rekaman shalawat disimpan sebagai MP3 dengan bit rate ${r} kbps selama ${m} menit. Berapa kilobyte (KB) ukuran filenya? (1 byte = 8 bit)`, jawab: jw, label: 'KB', salah: [[kb, 'Itu masih kilobit; bagi 8 untuk kilobyte.'], [kb * 8, 'Dari bit ke byte dibagi 8, bukan dikali.'], [r * m / 8, 'Ubah menit ke detik dulu (× 60).']], petunjuk: ['Ubah menit ke detik: × 60.', `Kilobit = ${r} × ${dt}, lalu bagi 8.`], langkah: [`${m} menit = ${dt} detik`, `${r} × ${dt} = ${rb(kb)} kilobit`, `${rb(kb)} : 8 = ${rb(jw)} KB`] }, () => this.gen()); } },

  { id: 'L1-O1', tag: 'olah', level: 1, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menghitung saldo satu setoran dengan rumus berat × harga', gen() { const j = P(['koran', 'botol']), k = R(2, 15), h = HARGA[j], lain = HARGA[j === 'koran' ? 'botol' : 'koran'], jw = k * h;
    return beda({ soal: `Hana menyetor ${NAMA_J[j]} ${k} kg. Harga ${NAMA_J[j]} Rp${rb(h)}/kg. Berapa rupiah saldonya?`, jawab: jw, label: 'rupiah', salah: [[k + h, 'Berat dikali harga, bukan dijumlah.'], [k * lain, 'Itu harga untuk jenis sampah yang lain.'], [h, 'Itu harga untuk 1 kg saja.']], petunjuk: ['Saldo = berat × harga per kg.', `${k} × ${rb(h)} = ?`], langkah: [`${k} × ${rb(h)} = ${rb(jw)}`] }, () => this.gen()); } },
  { id: 'L2-O1', tag: 'olah', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menghitung saldo dua jenis setoran', gen() { const a = R(2, 12), b = R(2, 12); if (a === b) return this.gen(); const jw = 3000 * a + 2000 * b;
    return beda({ soal: `Fikri menyetor koran bekas ${a} kg dan botol plastik ${b} kg. Koran Rp3.000/kg, botol Rp2.000/kg. Berapa rupiah saldo Fikri?`, jawab: jw, label: 'rupiah', salah: [[3000 * (a + b), 'Botol harganya Rp2.000/kg, bukan Rp3.000.'], [2000 * (a + b), 'Koran harganya Rp3.000/kg.'], [3000 * b + 2000 * a, 'Harganya tertukar: koran Rp3.000, botol Rp2.000.']], petunjuk: ['Hitung saldo koran dan saldo botol terpisah.', `${a} × 3.000 + ${b} × 2.000`], langkah: [`koran: ${a} × 3.000 = ${rb(3000 * a)}`, `botol: ${b} × 2.000 = ${rb(2000 * b)}`, `jumlah = ${rb(jw)}`] }, () => this.gen()); } },
  { id: 'L3-O1', tag: 'olah', level: 3, tp: 'TP2', kognitif: 'C4', tipe: 'gen', indikator: 'Menghitung bagian rata setiap anggota dari total saldo kelompok', gen() { const n = P([4, 5, 6, 8, 10]), x = R(10, 40), y = R(10, 40), tot = 3000 * x + 2000 * y; if (tot % n) return this.gen(); const jw = tot / n;
    return beda({ soal: `Satu kamar berisi ${n} santri mengumpulkan koran bekas ${x} kg dan botol plastik ${y} kg. Koran Rp3.000/kg, botol Rp2.000/kg. Uangnya dibagi rata. Berapa rupiah bagian setiap santri?`, jawab: jw, label: 'rupiah', salah: [[tot, 'Itu total kamar; bagi dengan banyak santri.'], [3000 * x / n, 'Uang dari botol belum ikut dihitung.'], [3000 * (x + y) / n, 'Botol harganya Rp2.000/kg, bukan Rp3.000.']], petunjuk: ['Hitung dulu total uang kamar.', `Total = ${x} × 3.000 + ${y} × 2.000 = ${rb(tot)}, lalu bagi ${n}.`], langkah: [`total = ${rb(3000 * x)} + ${rb(2000 * y)} = ${rb(tot)}`, `${rb(tot)} : ${n} = ${rb(jw)}`] }, () => this.gen()); } },

  { id: 'L1-01', level: 1, tp: 'TP1', kognitif: 'C1', tipe: 'pg', indikator: 'Mengenali format file presentasi', soal: 'Format file yang dihasilkan Microsoft PowerPoint adalah …', opsi: ['.pptx', '.docx', '.xlsx', '.mp3'], kunci: 0, pembahasan: '.pptx untuk presentasi, .docx untuk dokumen Word, .xlsx untuk lembar kerja Excel.' },
  { id: 'L1-02', level: 1, tp: 'TP1', kognitif: 'C1', tipe: 'bs', indikator: 'Mengenali sifat gambar vektor', soal: 'Gambar vektor tetap tajam walaupun diperbesar.', kunci: true, pembahasan: 'Vektor disimpan sebagai rumus garis dan bentuk, jadi tidak bergantung pada resolusi.' },
  { id: 'L1-03', level: 1, tp: 'TP2', kognitif: 'C1', tipe: 'pg', indikator: 'Memilih perangkat lunak untuk mengolah angka', soal: 'Perangkat lunak yang paling tepat untuk menghitung saldo bank sampah dan membuat grafiknya adalah …', opsi: ['lembar kerja', 'pengolah kata', 'pemutar musik', 'pengedit video'], kunci: 0, pembahasan: 'Lembar kerja seperti Excel menghitung dengan rumus dan membuat grafik dari tabel.' },
  { id: 'L2-01', level: 2, tp: 'TP1', kognitif: 'C2', tipe: 'pg', indikator: 'Membedakan JPEG dan PNG', soal: 'Pernyataan yang tepat tentang JPEG dan PNG adalah …', opsi: ['PNG lossless dan mendukung latar transparan, JPEG lossy', 'JPEG adalah gambar vektor, PNG gambar raster', 'PNG hanya untuk animasi, JPEG untuk foto', 'JPEG lossless, PNG lossy'], kunci: 0, pembahasan: 'Keduanya raster. JPEG membuang sebagian data (lossy), cocok untuk foto; PNG tidak (lossless) dan bisa transparan.' },
  { id: 'L2-02', level: 2, tp: 'TP1', kognitif: 'C2', tipe: 'bs', indikator: 'Memahami hubungan ekstensi dan isi file', soal: 'Mengganti nama foto.jpg menjadi foto.mp3 mengubah foto itu menjadi file audio.', kunci: false, pembahasan: 'Isinya tetap data gambar; ekstensi yang salah hanya membuat file tidak bisa dibuka dengan benar.' },
  { id: 'L2-03', level: 2, tp: 'TP2', kognitif: 'C2', tipe: 'pg', indikator: 'Memahami alamat sel relatif saat rumus disalin', soal: 'Rumus saldo di sel H2 adalah =F2*G2. Bila disalin ke H6, rumusnya menjadi …', opsi: ['=F6*G6', '=F2*G2', '=F6*G2', '=F2*G6'], kunci: 0, pembahasan: 'Alamat sel relatif ikut bergeser sesuai baris tujuan.' },
  { id: 'L3-01', level: 3, tp: 'TP2', kognitif: 'C4', tipe: 'pg', indikator: 'Menyusun urutan kerja dokumen terintegrasi', soal: 'Panitia ingin wali murid menerima undangan berisi tabel acara dan poster, dengan tata letak yang tidak berubah. Urutan kerja yang paling tepat adalah …', opsi: ['menyusun surat di pengolah kata, menyisipkan tabel dan poster, menyimpan sebagai PDF', 'mengetik surat di lembar kerja, lalu mengirim file .xlsx', 'menyimpan surat sebagai .txt agar ukurannya kecil', 'membuat poster saja, lalu mengirimnya sebagai .bmp'], kunci: 0, pembahasan: 'Pengolah kata cocok untuk surat, tabel dan gambar bisa disisipkan, dan PDF menjaga tampilan tetap sama.' },
  { id: 'L3-02', level: 3, tp: 'TP1', kognitif: 'C4', tipe: 'pg', indikator: 'Menganalisis atribut video yang memengaruhi ukuran file', soal: 'Video kegiatan berdurasi 1 menit terlalu besar untuk dikirim. Cara mengecilkan ukurannya tanpa memotong durasi adalah …', opsi: ['menurunkan resolusi atau bit rate', 'menaikkan frame rate menjadi 60 fps', 'mengganti ekstensinya menjadi .txt', 'menaikkan resolusi menjadi 4K'], kunci: 0, pembahasan: 'Resolusi dan bit rate yang lebih rendah berarti data per detik lebih sedikit, jadi file lebih kecil.' }
];
