/* @file: jenis-informasi/isi.js. Seluruh isi materi ini. Mesinnya ada di folder mesin/. */
"use strict";
/* =====================================================================
   ===================  EDIT KONTEN DI SINI  ============================
   Isi: Jenis Informasi (Informatika, Kelas IX). Mengikuti Bab IV bagian A Buku Siswa Informatika Kelas IX Edisi Revisi
   (Kemendikdasmen 2025): data dan informasi, informasi publik dan privat, jenis data pribadi menurut
   UU Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi (Pasal 4), dan aktivitas IX-KD-A01-I. Draf sebelum ada kesepakatan MGMP.
   Catatan isi: buku menulis "data keterangan pribadi" sebagai data spesifik; teks Pasal 4 ayat (2) huruf f menyebut
   "data keuangan pribadi". Materi ini mengikuti teks undang-undang.
   WAKTU: 1 pertemuan, 2 JP x 35 menit = 70 menit, di kelas dengan proyektor.
   Kasus kebocoran data di slide adalah kasus rekaan tanpa nama asli; guru boleh menggantinya dengan berita sungguhan.
   Slide pilah dijelaskan di mesin/blok.js.
   ===================================================================== */
const CONFIG = {
  judul: 'Jenis Informasi', mapel: 'Informatika', kelas: 'IX', fase: 'D',
  guru: 'Pak Hazz', sekolah: 'MTs An-Nawawi 01 Berjan', jenjang: 'mts', model: 'pbl',
  id: 'jenis-informasi', singkat: 'Jenis Informasi', pertemuan: 1, jp: 2, menitJP: 35,
  tp: { TP1: 'Membedakan informasi publik dan informasi privat, serta menggolongkan data pribadi umum dan spesifik menurut UU Nomor 27 Tahun 2022.',
        TP2: 'Menganalisis kasus kebocoran data pribadi: data yang bocor, dampaknya, penanganannya, dan cara mencegahnya.' },
  kbc: { cinta: ['Cinta Diri dan Sesama Manusia', 'Cinta Allah Swt. dan Rasul-Nya'], dpl: ['Kewargaan', 'Penalaran kritis'],
    integrasi: 'Allah melarang memasuki rumah orang lain sebelum meminta izin dan memberi salam (QS. An-Nur: 27). Data pribadi seseorang ibarat rumahnya: tidak dibuka, dilihat, atau disebarkan tanpa izin pemiliknya.',
    nilai: { t: 'Temanmu mengirim foto kartu keluarga milik santri lain ke grup sebagai candaan. Apa yang kamu lakukan?', contoh: 'Aku tidak ikut menyebarkan, meminta temanku menghapusnya, dan memberi tahu ustaz bila perlu. Data orang lain adalah amanah, bukan bahan candaan.' } }
};

const PENENTU_CAT = 'Pertanyaan penentu. 1 menit berpikir sendiri, angkat kartu bersama, hitung, buka jawaban. 80% ke atas: lanjut. 50 sampai 79%: murid saling menjelaskan alasan 2 menit, lalu soal lain. Di bawah 50%: tekan tombol Ulang. Yang dibahas adalah alasannya, bukan siapa yang salah. Tanpa kartu: jari 1 sampai 4.';
const TIKET_CAT = 'Tiga menit mengerjakan, satu menit mencocokkan. Minta murid yang benar 2 atau 3 soal mengangkat tangan, lalu ketik jumlahnya. Bila di bawah 80%, tujuan ini ditandai "perlu diulang" saat pertemuan diakhiri lewat Ruang guru.';
const JALUR_CAT = 'Diferensiasi proses: tujuan sama, titik mulai dan bantuannya berbeda. Dampingi dulu kelompok Mengisi. Tombol Petunjuk dan Jawaban bekerja per tingkat. Soal baru mengganti semua soal dengan daftar lain.';
const JALUR_TUGAS = ['Tandai setiap data, lalu hitung. Dua benar tanpa petunjuk? Pindah ke Menambah.', 'Tulis alasan singkat tiap data. Dua benar berturut-turut? Pindah ke Berbagi.', 'Selesaikan, lalu dampingi satu teman di tingkat Mengisi. Beri pertanyaan, bukan jawaban.'];

const SLIDES = [
  { tipe: 'judul', waktu: 3, n: 'Buka', p: 1, judul: 'Jenis Informasi',
    pasang: w => { adeganAmplop(w).tampil(2); w.querySelector('svg').setAttribute('preserveAspectRatio', 'xMidYMid meet'); }, sub: 'Ada amplop yang boleh dibuka siapa saja, ada amplop yang hanya untuk pemiliknya. Informasi di dunia digital juga begitu. Mana yang boleh dibagikan, dan mana yang harus dijaga?',
    catatan: 'Materi ini satu pertemuan di kelas. Ini Bab IV bagian A, pembuka bab Keamanan Digital.' },
  { tipe: 'materi', id: 'tujuan', waktu: 2, n: 'Buka', p: 1, label: 'Tujuan', judul: 'Apa yang akan kamu capai hari ini?', penanda: 'TP', poin: [CONFIG.tp.TP1, CONFIG.tp.TP2],
    catatan: 'Tujuan pembelajaran ini rumusan kerja dari buku; cocokkan dengan CP dan ATP resmi madrasah.' },

  { tipe: 'cek', id: 'cek', waktu: 4, n: 'Buka', p: 1, label: 'Cek awal', judul: 'Seberapa isi gelasmu hari ini?', gelas: 'Gelas setiap orang tidak sama penuh, dan itu wajar. Kita lihat dulu isinya, lalu kita isi bersama.',
    soal: 'Kerjakan tiga soal ini di buku, sendiri, 2 menit. Tidak dinilai.',
    butir: [{ t: 'Apa beda data dan informasi?', j: 'Data adalah fakta mentah; informasi adalah data yang sudah diolah dan bermakna' }, { t: 'Apa yang tidak boleh dimasukkan ke dalam prompt KA?', j: 'Data pribadi diri sendiri atau orang lain' }, { t: 'Sebutkan dua hal yang biasa ditulis di biodata.', j: 'Contoh: nama lengkap, tanggal lahir, alamat' }],
    jalur: ['Data dan informasi, dengan petunjuk', 'KA yang bijak dari materi Perancangan Konten', 'Isi biodata, lalu membantu teman'],
    catatan: 'Nomor 1 mengulang Pemrosesan Data. Nomor 2 mengulang Perancangan Konten. Nomor 3 menyiapkan contoh data pribadi.' },

  { tipe: 'cerita', id: 'cerita1', waktu: 6, n: 'Niteni', p: 1, label: 'Dunia nyata', judul: 'Foto kartu santri', adegan: adeganKartu, detik: 60,
    kisah: ['Seorang kakak bangga adiknya resmi menjadi santri. Ia memotret kartu santri sang adik.', 'Foto itu diunggah ke status dengan ucapan selamat, dan dilihat ratusan orang.', 'Sepekan kemudian, orang asing menelepon wali santri, mengaku pihak pondok, dan meminta transfer.'],
    tanya: '<b>Data apa saja di foto itu yang dipakai penipu?</b> Apa yang seharusnya dilakukan sebelum mengunggah?',
    catatan: 'Kisah rekaan, sejalan dengan contoh buku tentang biodata dan data keluarga. Bila waktu cukup, pakai lempar bola kertas (Aktivitas 1 buku) untuk 2 atau 3 murid berbagi pengalaman; jangan memaksa murid bercerita tentang kejadian yang memalukan.' },

  { tipe: 'konsep', id: 'konsep1', waktu: 8, n: 'Niteni', p: 1, label: 'Konsep', judul: 'Informasi publik, privat, dan data pribadi',
    tab: [{ n: 'Data dan informasi', h: '<p>Data ibarat <b>potongan puzzle</b>: angka, teks, gambar, atau fakta kecil. <b>Informasi</b> adalah puzzle yang sudah tersusun sehingga bermakna. Potongan yang tampak sepele, bila digabungkan, bisa mengenali seseorang.</p>' },
          { n: 'Publik dan privat', h: '<ul><li><b>Informasi publik</b>: aman dibagikan kepada umum. Contoh: alamat madrasah, jadwal pengajian umum, prestasi lomba.</li><li><b>Informasi privat</b>: rahasia dan berisiko bila diketahui umum. Contoh: alamat rumah, tanggal lahir lengkap, nomor HP, kata sandi, nomor kartu keluarga.</li></ul>' },
          { n: 'Data pribadi umum', h: '<p>Menurut <b>UU Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi</b>, Pasal 4:</p><ul><li>nama lengkap, jenis kelamin, kewarganegaraan, agama, status perkawinan;</li><li>data pribadi yang <b>digabungkan</b> sehingga dapat mengenali seseorang.</li></ul>' },
          { n: 'Data pribadi spesifik', h: '<p>Dampaknya lebih besar bila bocor:</p><ul><li>data dan informasi kesehatan,</li><li>data biometrik (sidik jari, wajah, iris mata),</li><li>data genetika, catatan kejahatan, data anak,</li><li>data keuangan pribadi, dan data lain sesuai peraturan.</li></ul><p class="soft">Biometrik tidak bisa diganti seperti kata sandi.</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Data teman sendiri boleh disebar.</b> Tetap butuh izin pemiliknya.</li><li><b>Satu data saja tidak berbahaya.</b> Gabungan nama, tanggal lahir, dan alamat cukup untuk menipu.</li><li><b>Menjaga data hanya tugas pemiliknya.</b> Sekolah, panitia, dan teman juga wajib menjaga data orang lain. Pemilik data berhak tahu datanya dipakai untuk apa, dan berhak meminta dihapus.</li></ul>' }],
    catatan: 'Sesuai buku bagian A. Buku menulis "data keterangan pribadi" pada daftar data spesifik; teks Pasal 4 ayat (2) huruf f UU 27/2022 menyebut "data keuangan pribadi", jadi slide mengikuti undang-undang. Nama resmi undang-undangnya memakai kata "Pelindungan".' },

  { tipe: 'pilah', id: 'eks1', waktu: 6, n: 'Nirokke', p: 1, label: 'Aktivitas', judul: 'Publik atau privat?',
    soal: [{ n: 'Delapan informasi', salah: 'Bayangkan informasi itu ditempel di mading pondok. Amankah bila dibaca orang asing?', tanya: 'Ketuk kartu, lalu pilih <b>publik</b> atau <b>privat</b>.', a: 'Informasi privat bisa dipakai orang lain untuk menipu, menebak kata sandi, atau mendatangi rumah. Informasi publik memang dibuat untuk diketahui banyak orang.',
             pilihan: [['publik', 'Publik'], ['privat', 'Privat']],
             kartu: [{ t: 'Alamat madrasah', jawab: 'publik', alasan: 'Alamat lembaga memang untuk diketahui umum.' },
                     { t: 'Alamat rumahmu', jawab: 'privat', alasan: 'Alamat rumah bisa dipakai untuk mendatangi atau menipu keluargamu.' },
                     { t: 'Kata sandi akun belajar', jawab: 'privat', alasan: 'Kata sandi hanya untuk pemilik akun.' },
                     { t: 'Jadwal pengajian umum di masjid', jawab: 'publik', alasan: 'Pengumuman memang dibuat agar banyak orang tahu.' },
                     { t: 'Tanggal lahir lengkap', jawab: 'privat', alasan: 'Sering dipakai untuk menebak kata sandi dan pertanyaan pemulihan akun.', salah: 'Tanggal lahir lengkap sering dipakai penipu dan peretas.' },
                     { t: 'Nomor kartu keluarga', jawab: 'privat', alasan: 'Nomor KK bisa disalahgunakan untuk dokumen palsu.' },
                     { t: 'Juara lomba MTQ tingkat kabupaten', jawab: 'publik', alasan: 'Prestasi yang diumumkan resmi boleh dibagikan.', salah: 'Prestasi yang diumumkan resmi termasuk informasi publik.' },
                     { t: 'Nomor HP wali santri', jawab: 'privat', alasan: 'Nomor HP bisa dipakai penipu yang mengaku pihak pondok.' }] }],
    catatan: 'Murid menjawab dulu di buku dengan huruf P atau U, lalu satu murid maju mengetuk.' },

  { tipe: 'pilah', id: 'eks2', waktu: 6, n: 'Nirokke', p: 1, label: 'Aktivitas', judul: 'Data pribadi umum atau spesifik?',
    soal: [{ n: 'Delapan data', salah: 'Ingat daftar di UU 27/2022: umum berisi identitas dasar, spesifik berdampak lebih besar bila bocor.', tanya: 'Ketuk kartu. Termasuk data pribadi <b>umum</b>, <b>spesifik</b>, atau <b>bukan data pribadi</b>?', a: 'Data pribadi spesifik mendapat perlindungan lebih ketat karena kebocorannya bisa menimbulkan diskriminasi atau kerugian besar.',
             pilihan: [['umum', 'Umum'], ['spesifik', 'Spesifik'], ['bukan', 'Bukan data pribadi']],
             kartu: [{ t: 'Nama lengkap', jawab: 'umum', alasan: 'Disebut di Pasal 4 ayat (3) sebagai data pribadi umum.' },
                     { t: 'Sidik jari', jawab: 'spesifik', alasan: 'Data biometrik termasuk data spesifik.' },
                     { t: 'Riwayat penyakit', jawab: 'spesifik', alasan: 'Data kesehatan termasuk data spesifik.' },
                     { t: 'Kewarganegaraan', jawab: 'umum', alasan: 'Disebut sebagai data pribadi umum.' },
                     { t: 'Saldo tabungan', jawab: 'spesifik', alasan: 'Data keuangan pribadi termasuk data spesifik.', salah: 'Data keuangan pribadi termasuk data spesifik.' },
                     { t: 'Jadwal kereta api', jawab: 'bukan', alasan: 'Tidak berkaitan dengan orang tertentu.' },
                     { t: 'Pemindaian wajah untuk membuka HP', jawab: 'spesifik', alasan: 'Data biometrik termasuk data spesifik.' },
                     { t: 'Agama', jawab: 'umum', alasan: 'UU 27/2022 menyebut agama sebagai data pribadi umum.', salah: 'Menurut Pasal 4 ayat (3), agama termasuk data pribadi umum.' }] }],
    catatan: 'Kartu agama dan saldo tabungan sering keliru; tunjukkan lagi tab Data pribadi umum dan spesifik.' },

  { tipe: 'konsep', id: 'kasus', waktu: 8, n: 'Nirokke', p: 1, label: 'Analisis kasus', judul: 'Tiga kasus kebocoran data',
    tab: [{ n: 'Kasus 1', h: '<p><b>Foto kartu santri.</b> Foto kartu diunggah ke status. Terlihat nama lengkap, tanggal lahir, alamat, dan nomor kamar. Sepekan kemudian wali santri ditelepon orang yang mengaku pihak pondok dan meminta transfer.</p>' },
          { n: 'Kasus 2', h: '<p><b>File panitia.</b> Panitia tidak sengaja mengirim file berisi nama santri, nomor HP wali, dan nilai ke grup umum berisi ratusan anggota. File itu sempat diunduh banyak orang.</p>' },
          { n: 'Kasus 3', h: '<p><b>Formulir lomba.</b> Sebuah formulir lomba daring meminta NIK, nama ibu kandung, foto kartu keluarga, dan nomor rekening orang tua, padahal lombanya cerdas cermat.</p>' },
          { n: 'Tabel analisis', h: '<table><tr><th>Kasus</th><th>Data yang bocor atau diminta</th><th>Dampak</th><th>Penanganan dan pencegahan</th></tr><tr><td>1</td><td>…</td><td>…</td><td>…</td></tr><tr><td>2</td><td>…</td><td>…</td><td>…</td></tr><tr><td>3</td><td>…</td><td>…</td><td>…</td></tr></table><p class="soft">Kerjakan berpasangan di buku, 5 menit.</p>' }],
    catatan: 'Pengganti Aktivitas 2 buku (Tabel 4.1) karena murid tidak membawa HP. Kasus rekaan tanpa nama asli; boleh diganti berita sungguhan yang dicetak guru. Kunci singkat: (1) nama, tanggal lahir, alamat, kamar; penipuan; kroscek ke pondok lewat nomor resmi, hapus foto, tutupi data sebelum mengunggah. (2) nama, nomor HP wali, nilai; penipuan dan malu; hapus file, minta anggota menghapus, beri tahu wali, periksa file sebelum mengirim. (3) data spesifik dan rahasia yang tidak diperlukan; risiko pemalsuan dan pembobolan; jangan diisi, tanyakan guru, isi hanya data yang perlu.' },

  { tipe: 'penentu', id: 'penentu1', waktu: 5, n: 'Nirokke', p: 1, label: 'Penentu', judul: 'Jenis informasi dan kebocoran data', tp: ['TP1', 'TP2'], ulang: 'konsep1',
    soal: [{ id: 'P-01', tp: 'TP1', soal: 'Menurut UU Nomor 27 Tahun 2022, data berikut yang termasuk data pribadi spesifik adalah …', kunci: 0, alasan: 'Sidik jari adalah data biometrik, termasuk data pribadi spesifik.',
             opsi: [{ t: 'sidik jari' }, { t: 'nama lengkap', s: 'Nama lengkap termasuk data pribadi umum.' }, { t: 'jenis kelamin', s: 'Jenis kelamin termasuk data pribadi umum.' }, { t: 'alamat madrasah', s: 'Alamat lembaga adalah informasi publik.' }] },
           { id: 'P-02', tp: 'TP2', soal: 'Wali santri ditelepon orang yang mengaku pihak pondok dan meminta transfer segera. Langkah yang paling tepat adalah …', kunci: 0, alasan: 'Kroscek lewat nomor resmi memastikan kebenaran sebelum bertindak.',
             opsi: [{ t: 'menghubungi pondok lewat nomor resmi untuk memastikan' }, { t: 'langsung mentransfer karena mendesak', s: 'Desakan adalah ciri penipuan.' }, { t: 'memberikan kode OTP agar cepat selesai', s: 'Kode OTP tidak boleh diberikan kepada siapa pun.' }, { t: 'membagikan nomor penelepon ke semua grup', s: 'Laporkan ke pihak resmi, jangan menyebar tanpa kepastian.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur1', waktu: 7, n: 'Nirokke', p: 1, label: 'Latihan bertingkat', judul: 'Isi gelasmu dari tempatmu sekarang', durasi: 360, banyak: [2, 2, 1], tag: 'privasi', soal: '<b>Tandai setiap data dulu, baru hitung.</b>', tugas: JALUR_TUGAS, catatan: '6 menit kerja, 1 menit mencocokkan. Soal menghitung banyak informasi privat, data pribadi spesifik, dan data yang tidak perlu diminta formulir. ' + JALUR_CAT },

  { tipe: 'karya', id: 'karya', waktu: 7, n: 'Nambahi', p: 1, label: 'Karya', judul: 'Pilih bentuk karyamu', durasi: 300,
    soal: 'Tunjukkan pemahamanmu dengan cara yang paling kamu sukai. Kelompok 3 atau 4 santri, cukup setengah halaman buku.',
    pilihan: [
      { t: '<b>Poster dua kolom</b>: boleh dibagikan dan harus dijaga.', c: 'Boleh: nama madrasah, jadwal pengajian umum. Dijaga: kata sandi, NIK, alamat rumah.' },
      { t: '<b>Kartu kasus</b> kebocoran data. Teman menyebut data yang bocor dan penanganannya.', c: '"Foto kartu keluarga terkirim ke grup besar." Data: NIK dan tanggal lahir. Penanganan: hapus fotonya dan beri tahu keluarga.' },
      { t: 'Sampaikan dalam satu menit <b>jalan keluar untuk kasus "Foto kartu santri"</b>.', c: 'Hapus unggahannya, minta teman ikut menghapus, beri tahu wali agar waspada penipuan, lalu tutup data sebelum memotret.' }],
    catatan: 'Nambahi dan diferensiasi produk: kelompok memilih menggambar, menulis, atau berbicara. Kriterianya sama untuk ketiganya: benar, jelas, ada alasan. 5 menit bekerja, 2 menit bertukar karya dengan kelompok sebelah; yang memilih berbicara menyampaikannya saat bertukar. Ketuk Contoh hanya bila kelompok buntu. Karya yang belum selesai diteruskan di asrama.' },

  { tipe: 'refleksi', id: 'refleksi', waktu: 3, n: 'Tutup', p: 1, label: 'Refleksi', judul: 'Sekarang, seberapa penuh gelasmu?',
    tujuan: [{ t: 'Aku bisa membedakan informasi publik dan privat.', ulang: 'eks1' }, { t: 'Aku bisa menggolongkan data pribadi umum dan spesifik.', ulang: 'eks2' }, { t: 'Aku bisa menganalisis kasus kebocoran data dan cara mencegahnya.', ulang: 'kasus' }],
    tiket: 'Ceritakan kepada temanmu: <b>satu langkah yang akan kamu lakukan mulai hari ini untuk menjaga data pribadimu dan keluargamu.</b>',
    contoh: 'Aku tidak akan menulis tanggal lahir dan alamat rumah di biodata yang ditempel di kamar.',
    catatan: 'Pertanyaan ini mengikuti Ayo, Refleksi! nomor 4 di buku. Penilaian diri 1 menit, berbagi berpasangan 2 menit.' },

  { tipe: 'ingat', id: 'tiket1', waktu: 4, n: 'Tutup', p: 1, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP1', durasi: 180, ajakan: 'Kerjakan sendiri di selembar kertas. Hasilnya menentukan bagian yang diulang di awal materi Serangan Siber.',
    soal: [{ t: 'Sebutkan dua contoh informasi privat.', j: 'Contoh: alamat rumah, kata sandi, nomor HP, nomor KK' }, { t: 'Sebutkan dua contoh data pribadi spesifik.', j: 'Contoh: data kesehatan, sidik jari, data keuangan pribadi' }, { t: 'Apa yang dilakukan sebelum mengunggah foto kartu identitas?', j: 'Menutupi data pribadinya, atau tidak mengunggahnya sama sekali' }],
    catatan: TIKET_CAT },

  { tipe: 'rekap', waktu: 1, n: 'Tutup', p: 1, label: 'Rekap', judul: 'Hasil belajarmu hari ini', catatan: 'Tutup dengan rekap. Tandai "Materi ini sudah selesai" saat mengakhiri pertemuan. Materi berikutnya: Bab IV bagian B, Serangan Siber.' },

  /* ===== TAMBAHAN ===== */
  { tipe: 'benar-salah', id: 'bs1', waktu: 0, n: 'Tambahan', p: 0, label: 'Kuis cepat', judul: 'Menjaga data: benar atau salah?',
    pernyataan: [{ t: 'Foto kartu keluarga teman boleh dikirim ke grup karena ia teman sendiri.', j: false, a: 'Data orang lain tetap butuh izin pemiliknya, siapa pun dia.' },
                 { t: 'Sidik jari yang bocor bisa diganti seperti kata sandi.', j: false, a: 'Biometrik melekat pada tubuh dan tidak bisa diganti.' },
                 { t: 'Pemilik data berhak meminta datanya dihapus.', j: true, a: 'Setiap orang berhak tahu datanya dipakai untuk apa dan meminta penghapusan.' },
                 { t: 'Menyalahgunakan data pribadi orang lain bisa dikenai sanksi hukum.', j: true, a: 'UU 27/2022 mengatur sanksi denda dan pidana.' }],
    catatan: 'Murid menjawab dulu di buku, baru ketuk jawaban.' },

  { tipe: 'kuis', id: 'kuis', waktu: 0, n: 'Tambahan', p: 0, label: 'Kuis', judul: 'Cek pemahamanmu', jumlah: { 1: 2, 2: 2, 3: 1 }, catatan: 'Lima soal acak dari seluruh materi.' },
  { tipe: 'latihan', id: 'latihan', waktu: 0, n: 'Tambahan', p: 0, label: 'Latihan tambahan', judul: 'Soal selalu baru', levelNama: ['Satu langkah', 'Dua langkah', 'Bernalar'], catatan: 'Soal dibuat acak dengan daftar data yang berbeda.' }
];

/* BANK SOAL. tag: privasi. Jawaban berupa bilangan bulat positif (banyak data). */
const beda = (o, ulang) => new Set([o.jawab, ...o.salah.map(s => s[0])]).size === o.salah.length + 1 && o.salah.every(s => Number.isInteger(s[0]) && s[0] > 0) && Number.isInteger(o.jawab) && o.jawab > 0 ? o : ulang();
const PRIVAT = ['alamat rumah', 'nomor HP wali', 'tanggal lahir lengkap', 'kata sandi akun', 'nomor kartu keluarga', 'NIK', 'nama ibu kandung', 'lokasi saat ini'];
const PUBLIK = ['alamat madrasah', 'jadwal pengajian umum', 'nama pondok', 'prakiraan cuaca', 'prestasi madrasah', 'jadwal perpustakaan', 'poster acara maulid'];
const SPESIFIK = ['riwayat penyakit', 'sidik jari', 'pemindaian wajah', 'data DNA', 'catatan kejahatan', 'hasil laboratorium', 'saldo tabungan', 'data anak'];
const UMUM = ['nama lengkap', 'jenis kelamin', 'kewarganegaraan', 'agama', 'status perkawinan'];
const PERLU = ['nama lengkap', 'kelas', 'nama madrasah', 'nama guru pendamping'];
const TAKPERLU = ['NIK', 'nomor kartu keluarga', 'nama ibu kandung', 'saldo tabungan', 'riwayat penyakit', 'foto KTP ayah', 'alamat rumah'];
const hitungSoal = (ya, tidak, k, n) => { const pilih = acak(ya).slice(0, k), sisa = acak(tidak).slice(0, n - k); return { daftar: acak(pilih.concat(sisa)), pilih }; };
const BANK = [
  { id: 'L1-P1', tag: 'privasi', level: 1, tp: 'TP1', kognitif: 'C2', tipe: 'gen', indikator: 'Menghitung banyak informasi privat dalam sebuah daftar', gen() { const k = R(2, 4), { daftar, pilih } = hitungSoal(PRIVAT, PUBLIK, k, 6);
    return beda({ soal: `Informasi: <b>${daftar.join(', ')}</b>. Berapa yang privat?`, jawab: k, label: 'informasi', salah: [[6 - k, 'Itu banyak informasi publik.'], [k + 1, 'Ada informasi publik yang ikut kamu hitung.'], [k - 1, 'Ada informasi privat yang terlewat.']], petunjuk: ['Privat = rahasia dan berisiko bila diketahui umum.', 'Tandai P atau U pada setiap informasi, lalu hitung P.'], langkah: [`privat: ${pilih.join(', ')}`, `jadi ${k} informasi`] }, () => this.gen()); } },
  { id: 'L2-P1', tag: 'privasi', level: 2, tp: 'TP1', kognitif: 'C2', tipe: 'gen', indikator: 'Menghitung banyak data pribadi spesifik menurut UU 27/2022', gen() { const k = R(2, 4), { daftar, pilih } = hitungSoal(SPESIFIK, UMUM, k, 6);
    return beda({ soal: `Data: <b>${daftar.join(', ')}</b>. Berapa data pribadi spesifik?`, jawab: k, label: 'data', salah: [[6 - k, 'Itu banyak data pribadi umum.'], [k + 1, 'Ada data pribadi umum yang ikut kamu hitung.'], [k - 1, 'Ada data spesifik yang terlewat.']], petunjuk: ['Umum: nama lengkap, jenis kelamin, kewarganegaraan, agama, status perkawinan.', 'Spesifik: kesehatan, biometrik, genetika, catatan kejahatan, data anak, keuangan pribadi.'], langkah: [`spesifik: ${pilih.join(', ')}`, `jadi ${k} data`] }, () => this.gen()); } },
  { id: 'L3-P1', tag: 'privasi', level: 3, tp: 'TP2', kognitif: 'C4', tipe: 'gen', indikator: 'Menentukan data yang tidak perlu diminta formulir berdasarkan tujuannya', gen() { const k = R(3, 5), { daftar, pilih } = hitungSoal(TAKPERLU, PERLU, k, 7);
    return beda({ soal: `Formulir lomba cerdas cermat meminta <b>${daftar.join(', ')}</b>. Berapa yang tidak diperlukan?`, jawab: k, label: 'data', salah: [[7 - k, 'Itu banyak data yang memang diperlukan.'], [k + 1, 'Ada data yang diperlukan ikut kamu hitung.'], [k - 1, 'Ada data yang tidak perlu terlewat.']], petunjuk: ['Lomba cerdas cermat hanya perlu tahu siapa pesertanya dan dari mana.', 'Data rahasia keluarga, keuangan, dan kesehatan tidak diperlukan.'], langkah: [`tidak perlu: ${pilih.join(', ')}`, `jadi ${k} data`] }, () => this.gen()); } },

  { id: 'L1-01', level: 1, tp: 'TP1', kognitif: 'C1', tipe: 'pg', indikator: 'Mengenali istilah informasi publik', soal: 'Informasi yang aman dibagikan kepada khalayak umum disebut …', opsi: ['informasi publik', 'informasi privat', 'data spesifik', 'data biometrik'], kunci: 0, pembahasan: 'Informasi publik memang dibuat untuk diketahui banyak orang.' },
  { id: 'L1-02', level: 1, tp: 'TP1', kognitif: 'C1', tipe: 'bs', indikator: 'Mengenali kata sandi sebagai informasi privat', soal: 'Kata sandi termasuk informasi privat.', kunci: true, pembahasan: 'Kata sandi hanya boleh diketahui pemilik akun.' },
  { id: 'L1-03', level: 1, tp: 'TP1', kognitif: 'C1', tipe: 'pg', indikator: 'Mengenali contoh data biometrik', soal: 'Contoh data biometrik adalah …', opsi: ['sidik jari', 'nama madrasah', 'jadwal pelajaran', 'warna favorit'], kunci: 0, pembahasan: 'Biometrik adalah ciri tubuh yang unik, seperti sidik jari, wajah, dan iris mata.' },
  { id: 'L2-01', level: 2, tp: 'TP1', kognitif: 'C2', tipe: 'pg', indikator: 'Menggolongkan data pribadi umum', soal: 'Menurut UU Nomor 27 Tahun 2022, data berikut yang termasuk data pribadi umum adalah …', opsi: ['nama lengkap', 'riwayat penyakit', 'sidik jari', 'catatan kejahatan'], kunci: 0, pembahasan: 'Nama lengkap termasuk data umum; tiga lainnya data spesifik.' },
  { id: 'L2-02', level: 2, tp: 'TP1', kognitif: 'C2', tipe: 'bs', indikator: 'Memahami sifat data biometrik', soal: 'Data biometrik yang bocor bisa diganti seperti kata sandi.', kunci: false, pembahasan: 'Biometrik melekat pada tubuh, jadi tidak bisa diganti; karena itu harus dijaga ketat.' },
  { id: 'L2-03', level: 2, tp: 'TP2', kognitif: 'C2', tipe: 'pg', indikator: 'Memilih tindakan saat ada yang mengatasnamakan keluarga atau sekolah', soal: 'Seseorang menelepon wali santri, mengaku pihak madrasah, dan meminta transfer segera. Langkah yang tepat adalah …', opsi: ['menghubungi madrasah lewat nomor resmi untuk memastikan', 'langsung mentransfer karena mendesak', 'memberikan kode OTP yang dikirim lewat SMS', 'menyimpan nomor itu sebagai nomor madrasah'], kunci: 0, pembahasan: 'Kroscek ke sumber resmi adalah cara mencegah penipuan yang memakai data pribadi.' },
  { id: 'L3-01', level: 3, tp: 'TP2', kognitif: 'C4', tipe: 'pg', indikator: 'Menganalisis bagian paling berisiko pada foto kartu identitas', soal: 'Kakak mengunggah foto kartu santri adiknya. Bagian foto yang paling berisiko disalahgunakan adalah …', opsi: ['tanggal lahir dan alamat rumah', 'logo pondok', 'warna kartu', 'tulisan "Kartu Santri"'], kunci: 0, pembahasan: 'Tanggal lahir dan alamat bisa dipakai menipu, menebak kata sandi, atau mendatangi rumah.' },
  { id: 'L3-02', level: 3, tp: 'TP2', kognitif: 'C4', tipe: 'pg', indikator: 'Menentukan penanganan kebocoran data yang tepat', soal: 'Panitia tidak sengaja mengirim file berisi nama santri dan nomor HP wali ke grup umum. Penanganan yang paling tepat adalah …', opsi: ['menghapus file, meminta anggota menghapusnya, dan memberi tahu wali yang datanya tersebar', 'mendiamkannya agar tidak ramai', 'mengirim ulang file ke grup lain', 'mengganti nama file saja'], kunci: 0, pembahasan: 'Penanganan cepat mengurangi penyebaran, dan pemilik data berhak tahu agar waspada.' }
];
