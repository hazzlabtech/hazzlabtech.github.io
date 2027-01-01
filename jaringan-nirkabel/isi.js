/* @file: jaringan-nirkabel/isi.js. Seluruh isi materi ini. Mesinnya ada di folder mesin/. */
"use strict";
/* =====================================================================
   ===================  EDIT KONTEN DI SINI  ============================
   Isi: Keamanan Jaringan Nirkabel di Ruang Publik (Informatika, Kelas IX). Mengikuti Bab IV bagian C Buku Siswa
   Informatika Kelas IX Edisi Revisi (Kemendikdasmen 2025): jenis jaringan nirkabel (Wi-Fi, Bluetooth, inframerah, NFC),
   dampak pengabaian keamanan jaringan (Tabel 4.2), risiko pengiriman data di jaringan publik, aktivitas IX-KD-C01-I
   dan IX-KD-C02-K. Draf sebelum ada kesepakatan MGMP.
   Catatan isi: buku memasukkan "menyembunyikan SSID" dan "filter alamat MAC" ke Tabel 4.2. Keduanya hanya lapisan
   tambahan, karena jaringan tersembunyi tetap bisa ditemukan dan alamat MAC bisa dipalsukan. Slide menyebut keduanya,
   tetapi menekankan kata sandi kuat dan enkripsi WPA2 atau WPA3 sebagai pelindung utama.
   WAKTU: 1 pertemuan, 2 JP x 35 menit = 70 menit, di kelas dengan proyektor.
   Kasus di slide adalah kasus rekaan tanpa nama asli, pengganti tugas mencari berita (murid tidak membawa HP).
   ===================================================================== */
const CONFIG = {
  judul: 'Keamanan Jaringan Nirkabel', mapel: 'Informatika', kelas: 'IX', fase: 'D',
  guru: 'Pak Hazz', sekolah: 'MTs An-Nawawi 01 Berjan', jenjang: 'mts', model: 'pbl',
  id: 'jaringan-nirkabel', singkat: 'Jaringan Nirkabel', pertemuan: 1, jp: 2, menitJP: 35,
  tp: { TP1: 'Membedakan jenis jaringan nirkabel (Wi-Fi, Bluetooth, inframerah, NFC) dan menjelaskan dampaknya bila keamanan jaringan diabaikan.',
        TP2: 'Menganalisis risiko memakai jaringan nirkabel di ruang publik dan menentukan cara melindungi data saat memakainya.' },
  kbc: { cinta: ['Cinta Diri dan Sesama Manusia', 'Cinta Ilmu'], dpl: ['Penalaran kritis', 'Komunikasi'],
    integrasi: 'Allah melarang tajassus, yaitu memata-matai dan mencari-cari keburukan orang lain (QS. Al-Hujurat: 12). Menyadap data orang lain di Wi-Fi publik termasuk memata-matai. Menjaga data sendiri agar tidak disadap juga bagian dari menjaga amanah.',
    nilai: { t: 'Temanmu tahu kata sandi Wi-Fi sebuah warung, lalu mengajakmu memakainya diam-diam. Apa yang kamu lakukan?', contoh: 'Aku meminta izin pemilik warung dulu. Memakai Wi-Fi orang tanpa izin sama dengan memakai barangnya tanpa izin, dan membuat internet pemiliknya melambat.' } }
};

const PENENTU_CAT = 'Pertanyaan penentu. 1 menit berpikir sendiri, angkat kartu bersama, hitung, buka jawaban. 80% ke atas: lanjut. 50 sampai 79%: murid saling menjelaskan alasan 2 menit, lalu soal lain. Di bawah 50%: tekan tombol Ulang. Yang dibahas adalah alasannya, bukan siapa yang salah. Tanpa kartu: jari 1 sampai 4.';
const TIKET_CAT = 'Dua menit mengerjakan, satu menit mencocokkan. Minta murid yang benar 2 atau 3 soal mengangkat tangan, lalu ketik jumlahnya. Bila di bawah 80%, tujuan ini ditandai "perlu diulang" saat pertemuan diakhiri lewat Ruang guru.';
const JALUR_CAT = 'Diferensiasi proses: tujuan sama, titik mulai dan bantuannya berbeda. Dampingi dulu kelompok Mengisi. Tombol Petunjuk dan Jawaban bekerja per tingkat. Soal baru mengganti semua soal dengan daftar lain.';
const JALUR_TUGAS = ['Tandai, lalu hitung. Dua benar tanpa petunjuk? Pindah ke Menambah.', 'Tulis alasan tiap tanda. Dua benar? Pindah ke Berbagi.', 'Tulis langkahnya ke bawah, lalu dampingi teman di Mengisi.'];

/* Kartu argumen untuk adu argumen (aktivitas IX-KD-C02-K). Ubah atau tambah kalimatnya di sini. */
const ARGUMEN = {
  pro: ['Menghemat kuota dan pulsa saat bepergian jauh.', 'Membantu saat sinyal seluler lemah atau keadaan darurat.', 'Cukup aman untuk kegiatan ringan: membaca berita, melihat peta, jadwal kereta.', 'Bandara, stasiun, dan perpustakaan menyediakan Wi-Fi resmi berkata sandi.'],
  kontra: ['Data bisa dicuri dan aktivitas bisa disadap orang lain.', 'Penyadap bisa memasang Wi-Fi palsu dengan nama mirip.', 'Pengguna lain di jaringan yang sama bisa menyebarkan malware.', 'Data seluler lebih aman untuk login akun penting.']
};
const kartuArgumen = w => { const kolom = (j, warna, isi) => `<div class="kartu" style="margin:0;border-color:${warna};text-align:left;justify-content:flex-start;align-items:stretch"><b style="color:${warna}">${j}</b><ul style="margin:.3em 0 0;padding-left:1.1em">${isi.map(t => `<li>${t}</li>`).join('')}</ul></div>`;
  w.innerHTML = `<div style="display:grid;grid-template-columns:1fr 1fr;gap:.6em;height:100%">${kolom('Tim pro', '#2f7d6d', ARGUMEN.pro)}${kolom('Tim kontra', '#c2410c', ARGUMEN.kontra)}</div>`; };

const SLIDES = [
  { tipe: 'judul', waktu: 3, n: 'Buka', p: 1, judul: 'Keamanan Jaringan Nirkabel',
    pasang: w => { adeganDuaWifi(w).tampil(2); w.querySelector('svg').setAttribute('preserveAspectRatio', 'xMidYMid meet'); }, sub: 'Di ruang tunggu terminal muncul dua Wi-Fi dengan nama hampir sama. Satu milik terminal, satu lagi dipasang orang lain. Kamu pilih yang mana, dan bagaimana tahu bedanya?',
    catatan: 'Materi ini satu pertemuan di kelas. Ini Bab IV bagian C. Banyak santri memakai HP keluarga saat liburan atau bepergian, jadi contohnya diambil dari perjalanan pulang pondok.' },
  { tipe: 'materi', id: 'tujuan', waktu: 1, n: 'Buka', p: 1, label: 'Tujuan', judul: 'Apa yang akan kamu capai hari ini?', penanda: 'TP', poin: [CONFIG.tp.TP1, CONFIG.tp.TP2],
    catatan: 'Tujuan pembelajaran ini rumusan kerja dari buku; cocokkan dengan CP dan ATP resmi madrasah.' },

  { tipe: 'cek', id: 'cek', waktu: 4, n: 'Buka', p: 1, label: 'Cek awal', judul: 'Seberapa isi gelasmu hari ini?', gelas: 'Gelas setiap orang tidak sama penuh, dan itu wajar. Kita lihat dulu isinya, lalu kita isi bersama.',
    soal: 'Kerjakan tiga soal ini di buku, sendiri, 2 menit. Tidak dinilai.',
    butir: [{ t: 'Apa yang dilakukan penyerang man in the middle?', j: 'Menyusup di tengah jalur komunikasi untuk menyadap atau mengubah data' }, { t: 'Sebutkan dua ciri kata sandi yang kuat.', j: 'Contoh: panjang, campuran huruf, angka, dan simbol, bukan nama atau tanggal lahir' }, { t: 'Hitung 60 : 4.', j: '15' }],
    jalur: ['Man in the middle, dengan petunjuk', 'Kata sandi kuat dari materi Serangan Siber', 'Pembagian, lalu membantu teman'],
    catatan: 'Nomor 1 dan 2 mengulang Serangan Siber. Nomor 3 menyiapkan hitungan kecepatan Wi-Fi yang dibagi banyak pengguna.' },

  { tipe: 'cerita', id: 'cerita1', waktu: 5, n: 'Niteni', p: 1, label: 'Dunia nyata', judul: 'Wi-Fi gratis di terminal', adegan: adeganSadap, detik: 60,
    kisah: ['Saat menunggu bus pulang liburan, seorang santri menyambungkan HP kakaknya ke Wi-Fi terbuka bernama "Terminal_Gratis", lalu masuk ke akun media sosial.', 'Wi-Fi itu ternyata dipasang orang lain di laptopnya. Nama pengguna dan kata sandi yang diketik tercatat di sana.', 'Esoknya akun itu mengirim pesan "Kirimi aku pulsa dulu ya" ke semua teman. Pengirimnya bukan sang pemilik akun.'],
    tanya: '<b>Di mana data itu dicuri?</b> Apa yang seharusnya dilakukan sebelum masuk ke akun?',
    catatan: 'Kisah rekaan, sejalan dengan risiko pencurian data pribadi di buku. Hubungkan dengan man in the middle dari materi Serangan Siber.' },

  { tipe: 'konsep', id: 'konsep1', waktu: 8, n: 'Niteni', p: 1, label: 'Konsep', judul: 'Jaringan nirkabel dan keamanannya',
    tab: [{ n: 'Jenis jaringan', h: '<p>Jaringan nirkabel menghubungkan perangkat <b>tanpa kabel</b>, lewat gelombang radio atau cahaya.</p><ul><li><b>Wi-Fi</b>: internet di rumah, madrasah, kantor; juga kirim file di jaringan lokal (misalnya Share-IT).</li><li><b>Bluetooth</b>: jarak dekat, misalnya TWS, speaker, keyboard, dan berbagi internet (tethering).</li><li><b>Inframerah</b>: remote TV, AC, dan kipas angin.</li><li><b>NFC</b>: menempelkan kartu atau HP, misalnya kartu e-toll dan isi ulang saldo.</li></ul>' },
          { n: 'Wi-Fi yang aman', h: '<p>Yang dilakukan pemilik Wi-Fi, dan akibatnya bila diabaikan:</p><ul><li><b>Kata sandi kuat, rutin diganti</b>. Bila tidak: Wi-Fi dipakai orang lain tanpa izin dan melambat.</li><li><b>Enkripsi WPA2 atau WPA3</b>. Bila tidak: data mudah disadap.</li><li><b>Firewall aktif</b>. Bila tidak: perangkat tak terlindungi dari serangan luar.</li><li><b>Jaringan tamu terpisah</b>. Bila sandi tamu bocor, jaringan utama tetap kencang.</li></ul><p class="soft">Menyembunyikan nama Wi-Fi (SSID) dan filter alamat MAC hanya lapisan tambahan.</p>' },
          { n: 'Risiko Wi-Fi publik', h: '<ul><li><b>Pencurian data pribadi</b>: nama pengguna dan kata sandi dicatat, lalu akun dibobol.</li><li><b>Penyadapan</b>: situs yang dibuka dan yang diketik bisa direkam orang lain.</li><li><b>Penyebaran malware</b>: pengguna lain di jaringan yang sama menyebarkan file berbahaya.</li></ul>' },
          { n: 'Cara aman', h: '<ul><li>Tanyakan nama dan kata sandi <b>Wi-Fi resmi</b> ke petugas.</li><li>Jangan masuk akun penting (bank, email) di Wi-Fi publik; pakai <b>data seluler</b>.</li><li>Pastikan alamat situs diawali <b>https</b> dan bergambar gembok.</li><li>Matikan sambung otomatis, Bluetooth, dan berbagi file bila tidak dipakai.</li><li>Jangan mengunduh file atau "pembaruan" yang tiba-tiba muncul.</li><li>Lupakan (forget) jaringan setelah selesai.</li></ul>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Namanya seperti resmi, pasti asli.</b> Nama Wi-Fi mudah ditiru.</li><li><b>Mode penyamaran (incognito) melindungi dari penyadap.</b> Mode itu hanya tidak menyimpan riwayat di perangkatmu sendiri.</li><li><b>Bluetooth aman dibiarkan menyala dan terlihat.</b> Orang asing bisa mengirim file atau mencoba tersambung.</li></ul>' }],
    catatan: 'Tab 1 sampai 3 sesuai buku bagian C (Tabel 4.2 diringkas). Tab Cara aman dan Salah kaprah adalah tambahan. Gembok https melindungi isi data menuju situs, tetapi bukan jaminan situsnya asli; karena itu akun penting tetap lewat data seluler.' },

  { tipe: 'pilah', id: 'eks1', waktu: 5, n: 'Nirokke', p: 1, label: 'Aktivitas', judul: 'Jaringan nirkabel yang mana?',
    soal: [{ n: 'Delapan perangkat', salah: 'Pikirkan jaraknya dan caranya: menempel, diarahkan, jarak dekat, atau internet satu rumah?', tanya: 'Ketuk kartu, lalu pilih <b>jenis jaringannya</b>.', a: 'NFC bekerja saat ditempelkan, inframerah saat remote diarahkan, Bluetooth untuk jarak dekat antar perangkat, Wi-Fi untuk internet dan jaringan lokal yang lebih luas.',
             pilihan: [['wifi', 'Wi-Fi'], ['bt', 'Bluetooth'], ['ir', 'Inframerah'], ['nfc', 'NFC']],
             kartu: [{ t: 'Remote AC di kantor madrasah', jawab: 'ir', alasan: 'Remote AC memancarkan sinar inframerah ke unit AC.' },
                     { t: 'TWS yang tersambung ke HP', jawab: 'bt', alasan: 'Earphone nirkabel memakai Bluetooth jarak dekat.' },
                     { t: 'Kartu e-toll ditempel di gerbang tol', jawab: 'nfc', alasan: 'Kartu ditempelkan ke pembaca, seperti cara kerja NFC.' },
                     { t: 'Internet untuk laptop di perpustakaan', jawab: 'wifi', alasan: 'Wi-Fi menyambungkan banyak perangkat ke internet.' },
                     { t: 'Speaker portabel memutar murotal dari HP', jawab: 'bt', alasan: 'Speaker portabel biasanya memakai Bluetooth.', salah: 'Speaker portabel tersambung ke HP dalam jarak dekat.' },
                     { t: 'Remote TV di ruang tamu', jawab: 'ir', alasan: 'Remote TV umumnya memakai inframerah.' },
                     { t: 'Kirim file antar-HP lewat Share-IT', jawab: 'wifi', alasan: 'Buku menyebut Share-IT sebagai contoh kirim file lewat jaringan Wi-Fi lokal.', salah: 'Lihat lagi tab Jenis jaringan: Share-IT disebut di bagian Wi-Fi.' },
                     { t: 'Isi ulang saldo kartu dengan menempelkannya ke HP', jawab: 'nfc', alasan: 'NFC pada HP bisa membaca dan mengisi kartu yang ditempelkan.' }] }],
    catatan: 'Sebagian remote TV baru memakai Bluetooth; terima jawaban itu bila murid memberi alasan. Murid menjawab dulu di buku dengan huruf W, B, I, atau N.' },

  { tipe: 'konsep', id: 'kasus', waktu: 6, n: 'Nirokke', p: 1, label: 'Analisis kasus', judul: 'Tiga kasus jaringan nirkabel',
    tab: [{ n: 'Kasus 1', h: '<p><b>Akun di terminal.</b> Seorang santri masuk ke akun media sosial lewat Wi-Fi gratis tanpa sandi di terminal. Esoknya akunnya mengirim pesan meminta pulsa ke semua teman.</p>' },
          { n: 'Kasus 2', h: '<p><b>"Pembaruan" di kafe.</b> Saat tersambung Wi-Fi kafe, muncul ajakan mengunduh "pembaruan wajib". Kakak mengunduhnya. Laptop menjadi lambat dan beberapa file tugas tidak bisa dibuka.</p>' },
          { n: 'Kasus 3', h: '<p><b>Wi-Fi rumah 12345678.</b> Kata sandi Wi-Fi rumah tidak pernah diganti sejak dipasang: 12345678. Belakangan banyak perangkat asing tersambung, dan internet keluarga menjadi sangat lambat.</p>' },
          { n: 'Tabel analisis', h: '<table><tr><th>Kasus</th><th>Kejadian singkat</th><th>Korban dan dampak</th><th>Pencegahan dan penanganan</th></tr><tr><td>1</td><td>…</td><td>…</td><td>…</td></tr><tr><td>2</td><td>…</td><td>…</td><td>…</td></tr><tr><td>3</td><td>…</td><td>…</td><td>…</td></tr></table><p class="soft">Kerjakan berpasangan di buku, 4 menit.</p>' }],
    catatan: 'Pengganti Aktivitas IX-KD-C01-I (mencari berita) karena murid tidak membawa HP. Kasus rekaan tanpa nama asli; boleh diganti berita sungguhan yang dicetak guru. Kunci singkat: (1) pencurian data dan penyadapan; korban dan teman-temannya ditipu; pakai data seluler untuk akun, ganti sandi, aktifkan verifikasi dua langkah, kabari teman. (2) malware; laptop dan file rusak; jangan unduh file mendadak, pindai antivirus, pulihkan dari backup. (3) kata sandi lemah; Wi-Fi dipakai tanpa izin dan lambat; ganti sandi kuat, aktifkan WPA2 atau WPA3, buat jaringan tamu. Sticky notes di buku diganti: tiap pasangan menulis satu upaya terbaik di papan, kelas memberi tanda centang.' },

  { tipe: 'diskusi', id: 'debat', waktu: 13, n: 'Nambahi', p: 1, label: 'Adu argumen', judul: 'Wi-Fi publik: pakai atau jangan?', durasi: 600,
    soal: 'Mosi: <b>"Santri yang bepergian sebaiknya memakai Wi-Fi publik."</b> Dua kelompok pro, dua kelompok kontra.',
    langkah: ['Siapkan 4 menit: pilih dua argumen dari kartu, tambah satu argumen sendiri beserta contohnya.', 'Pembukaan: pro lalu kontra, masing-masing 1 menit.', 'Tanggapan: tiap tim menjawab argumen lawan, 1 menit.', 'Kelompok lain menambah setelah diberi izin moderator.', 'Simpulkan bersama: kapan boleh, dan bagaimana caranya.'],
    jawab: 'Contoh kesimpulan: Wi-Fi publik boleh dipakai untuk kegiatan ringan di jaringan resmi yang kata sandinya ditanyakan ke petugas. Untuk masuk akun penting, mengisi data pribadi, atau transaksi, pakai data seluler. Matikan berbagi file dan lupakan jaringan setelah selesai.',
    pasang: kartuArgumen,
    catatan: 'Sesuai Aktivitas IX-KD-C02-K. Guru menjadi moderator, kelompok pro dan kontra diundi dengan tombol R bila perlu. Tekankan bahwa yang dinilai adalah alasan dan bukti, bukan menang atau kalah. Bila waktu kurang, cukup satu putaran tanggapan.' },

  { tipe: 'penentu', id: 'penentu1', waktu: 4, n: 'Nirokke', p: 1, label: 'Penentu', judul: 'Keamanan jaringan nirkabel', tp: ['TP1', 'TP2'], ulang: 'konsep1',
    soal: [{ id: 'P-01', tp: 'TP1', soal: 'Mengaktifkan enkripsi WPA2 atau WPA3 di router Wi-Fi terutama mencegah …', kunci: 0, alasan: 'Enkripsi mengacak data yang lewat sehingga sulit disadap.',
             opsi: [{ t: 'data mudah disadap orang lain' }, { t: 'nama Wi-Fi terlihat orang lain', s: 'Itu urusan menyembunyikan SSID, bukan enkripsi.' }, { t: 'sinyal lemah karena router jauh', s: 'Jarak tidak diatasi enkripsi.' }, { t: 'virus masuk lewat flashdisk', s: 'Flashdisk ditangani antivirus, bukan pengaturan Wi-Fi.' }] },
           { id: 'P-02', tp: 'TP2', soal: 'Di kafe ada Wi-Fi terbuka tanpa kata sandi. Rani ingin memeriksa saldo m-banking. Pilihan paling aman adalah …', kunci: 0, alasan: 'Data seluler tidak lewat jaringan publik yang bisa disusupi penyadap.',
             opsi: [{ t: 'mematikan Wi-Fi dan memakai data seluler' }, { t: 'memakai Wi-Fi itu dengan mode penyamaran', s: 'Mode penyamaran hanya tidak menyimpan riwayat, tidak mencegah penyadapan.' }, { t: 'memakai Wi-Fi itu, lalu mengganti kata sandi besok', s: 'Kata sandi bisa sudah dicuri dan dipakai sebelum diganti.' }, { t: 'memakai Wi-Fi itu karena kafenya ramai', s: 'Ramainya kafe tidak membuat jaringan aman.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur1', waktu: 7, n: 'Nirokke', p: 1, label: 'Latihan bertingkat', judul: 'Isi gelasmu dari tempatmu sekarang', durasi: 360, banyak: [2, 2, 1], tag: 'nirkabel', soal: '<b>Tandai atau tulis langkahnya dulu, baru hitung.</b>', tugas: JALUR_TUGAS, catatan: '6 menit kerja, 1 menit mencocokkan. Mengisi: menghitung perangkat menurut jenis jaringannya. Menambah: menghitung kegiatan berisiko di Wi-Fi publik. Berbagi: menghitung turunnya kecepatan Wi-Fi saat ada pengguna tanpa izin. ' + JALUR_CAT },

  { tipe: 'karya', id: 'karya', waktu: 7, n: 'Nambahi', p: 1, label: 'Karya', judul: 'Pilih bentuk karyamu', durasi: 300,
    soal: 'Tunjukkan pemahamanmu dengan cara yang paling kamu sukai. Kelompok 3 atau 4 santri, cukup setengah halaman buku.',
    pilihan: [
      { t: '<b>Poster "Aman di Wi-Fi publik"</b> berisi tiga aturan.', c: 'Tanyakan nama jaringan resmi ke petugas. Jangan masuk ke akun penting. Lupakan jaringan setelah selesai.' },
      { t: '<b>Kartu kasus</b>: cerita pendek satu risiko Wi-Fi publik. Teman menebak risiko dan pencegahannya.', c: '"Ali masuk ke jaringan KafeGratis2 tanpa bertanya, lalu mengetik kata sandi." Risiko: jaringan palsu. Cegah: tanyakan nama resminya.' },
      { t: 'Jelaskan kepada adik kelas <b>beda Bluetooth dan NFC</b>.', c: 'NFC bekerja saat hampir ditempelkan, misalnya kartu uang elektronik. Bluetooth bisa dari jarak beberapa meter, misalnya ke speaker.' }],
    catatan: 'Nambahi dan diferensiasi produk: kelompok memilih menggambar, menulis, atau berbicara. Kriterianya sama untuk ketiganya: benar, jelas, ada alasan. 5 menit bekerja, 2 menit bertukar karya dengan kelompok sebelah; yang memilih berbicara menyampaikannya saat bertukar. Ketuk Contoh hanya bila kelompok buntu. Karya yang belum selesai diteruskan di asrama.' },

  { tipe: 'refleksi', id: 'refleksi', waktu: 3, n: 'Tutup', p: 1, label: 'Refleksi', judul: 'Sekarang, seberapa penuh gelasmu?',
    tujuan: [{ t: 'Aku bisa membedakan Wi-Fi, Bluetooth, inframerah, dan NFC.', ulang: 'eks1' }, { t: 'Aku bisa menjelaskan akibatnya bila keamanan Wi-Fi diabaikan.', ulang: 'konsep1' }, { t: 'Aku bisa memilih cara aman saat memakai jaringan di tempat umum.', ulang: 'eks2' }],
    tiket: 'Ceritakan kepada temanmu: <b>tiga langkah nyata yang akan kamu lakukan untuk melindungi data saat memakai jaringan di tempat umum.</b>',
    contoh: 'Aku bertanya ke petugas nama Wi-Fi resminya, tidak masuk akun penting di Wi-Fi gratis, dan mematikan Bluetooth saat tidak dipakai.',
    catatan: 'Pertanyaan ini mengikuti Ayo, Refleksi! nomor 4 di buku. Penilaian diri 1 menit, berbagi berpasangan 2 menit.' },

  { tipe: 'ingat', id: 'tiket1', waktu: 3, n: 'Tutup', p: 1, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP2', durasi: 150, ajakan: 'Kerjakan sendiri di selembar kertas. Hasilnya menentukan bagian yang diulang di awal materi berikutnya.',
    soal: [{ t: 'Jaringan apa yang dipakai kartu e-toll?', j: 'NFC' }, { t: 'Sebutkan dua risiko memakai Wi-Fi publik.', j: 'Dua dari: pencurian data pribadi, penyadapan, penyebaran malware' }, { t: 'Mau masuk akun penting di tempat umum. Pakai apa?', j: 'Data seluler, bukan Wi-Fi publik' }],
    catatan: TIKET_CAT },

  { tipe: 'rekap', waktu: 1, n: 'Tutup', p: 1, label: 'Rekap', judul: 'Hasil belajarmu hari ini', catatan: 'Tutup dengan rekap. Tandai "Materi ini sudah selesai" saat mengakhiri pertemuan. Materi berikutnya: Bab IV bagian D, Perlindungan Data Pribadi.' },

  /* ===== TAMBAHAN ===== */
  { tipe: 'pilah', id: 'eks2', waktu: 0, n: 'Tambahan', p: 0, label: 'Aktivitas', judul: 'Di Wi-Fi publik: lebih aman atau berisiko?',
    soal: [{ n: 'Delapan kegiatan', salah: 'Tanyakan: bila kegiatan ini disadap, apa yang bisa dicuri?', tanya: 'Kamu tersambung ke Wi-Fi gratis tanpa kata sandi. Ketuk kartu, lalu pilih <b>lebih aman</b> atau <b>berisiko</b>.', a: 'Kegiatan yang mengirim kata sandi, data pribadi, atau uang berisiko di Wi-Fi publik. Kegiatan ringan tanpa data rahasia lebih aman, apalagi lewat data seluler.',
             pilihan: [['aman', 'Lebih aman'], ['risiko', 'Berisiko']],
             kartu: [{ t: 'Membaca berita di situs berita', jawab: 'aman', alasan: 'Tidak ada data rahasia yang dikirim.' },
                     { t: 'Masuk ke aplikasi m-banking', jawab: 'risiko', alasan: 'Data bank bisa disadap dan disalahgunakan.' },
                     { t: 'Mengetik kata sandi email', jawab: 'risiko', alasan: 'Kata sandi bisa dicatat penyadap.' },
                     { t: 'Melihat peta menuju terminal', jawab: 'aman', alasan: 'Kegiatan ringan tanpa data rahasia.' },
                     { t: 'Mengisi NIK di formulir daring', jawab: 'risiko', alasan: 'NIK adalah data privat yang bisa dicuri.' },
                     { t: 'Mematikan Wi-Fi lalu memakai data seluler untuk masuk akun', jawab: 'aman', alasan: 'Data seluler tidak lewat jaringan publik yang bisa disusupi.', salah: 'Data seluler tidak lewat Wi-Fi publik.' },
                     { t: 'Membuka file kiriman pengguna tak dikenal di jaringan yang sama', jawab: 'risiko', alasan: 'File itu bisa berisi malware.' },
                     { t: 'Tersambung ke Wi-Fi bernama mirip tanpa bertanya ke petugas', jawab: 'risiko', alasan: 'Bisa jadi Wi-Fi palsu milik penyadap.', salah: 'Nama Wi-Fi mudah ditiru. Tanyakan dulu ke petugas.' }] }],
    catatan: 'Kata "lebih aman" dipakai karena tidak ada yang benar-benar tanpa risiko. Tanyakan alasan untuk kartu mematikan Wi-Fi.' },

  { tipe: 'kuis', id: 'kuis', waktu: 0, n: 'Tambahan', p: 0, label: 'Kuis', judul: 'Cek pemahamanmu', jumlah: { 1: 2, 2: 2, 3: 1 }, catatan: 'Lima soal acak dari seluruh materi.' },
  { tipe: 'latihan', id: 'latihan', waktu: 0, n: 'Tambahan', p: 0, label: 'Latihan tambahan', judul: 'Soal selalu baru', levelNama: ['Satu langkah', 'Dua langkah', 'Bernalar'], catatan: 'Soal dibuat acak dengan daftar dan angka yang berbeda.' }
];

/* BANK SOAL. tag: nirkabel. Jawaban berupa bilangan bulat positif. */
const beda = (o, ulang) => new Set([o.jawab, ...o.salah.map(s => s[0])]).size === o.salah.length + 1 && o.salah.every(s => Number.isInteger(s[0]) && s[0] > 0) && Number.isInteger(o.jawab) && o.jawab > 0 ? o : ulang();
const JENIS = {
  Bluetooth: ['TWS', 'speaker portabel', 'keyboard nirkabel', 'mikrofon nirkabel', 'jam tangan pintar'],
  inframerah: ['remote TV', 'remote AC', 'remote kipas angin'],
  NFC: ['kartu e-toll', 'kartu uang elektronik', 'isi saldo kartu lewat HP'],
  'Wi-Fi': ['internet di perpustakaan', 'kirim file lewat Share-IT', 'internet di kantor madrasah', 'internet laptop di rumah']
};
const RISIKO = ['masuk m-banking', 'ketik sandi email', 'isi NIK di formulir', 'buka file orang asing', 'sambung ke Wi-Fi tiruan', 'biarkan berbagi file aktif', 'belanja pakai kartu'];
const RINGAN = ['baca berita', 'lihat cuaca', 'lihat peta', 'baca jadwal kereta', 'baca ensiklopedia'];
const ambil = (ya, tidak, k, n) => { const pilih = acak(ya).slice(0, k), sisa = acak(tidak).slice(0, n - k); return { daftar: acak(pilih.concat(sisa)), pilih }; };
const fpb = (a, b) => b ? fpb(b, a % b) : a;
const BANK = [
  { id: 'L1-N1', tag: 'nirkabel', level: 1, tp: 'TP1', kognitif: 'C2', tipe: 'gen', indikator: 'Menghitung perangkat yang memakai jenis jaringan nirkabel tertentu', gen() {
    const nama = P(Object.keys(JENIS)), ya = JENIS[nama], tidak = Object.keys(JENIS).filter(j => j !== nama).flatMap(j => JENIS[j]), k = R(2, Math.min(4, ya.length)), { daftar, pilih } = ambil(ya, tidak, k, 6);
    return beda({ soal: `Perangkat: <b>${daftar.join(', ')}</b>. Berapa yang memakai <b>${nama}</b>?`, jawab: k, label: 'perangkat', salah: [[6 - k, `Itu banyak perangkat yang tidak memakai ${nama}.`], [k + 1, 'Ada perangkat lain yang ikut kamu hitung.'], [k - 1, 'Ada perangkat yang terlewat.']], petunjuk: ['Wi-Fi: internet dan jaringan lokal. Bluetooth: jarak dekat. Inframerah: remote. NFC: ditempelkan.', `Beri huruf W, B, I, atau N pada setiap perangkat, lalu hitung yang memakai ${nama}.`], langkah: [`memakai ${nama}: ${pilih.join(', ')}`, `jadi ${k} perangkat`] }, () => this.gen()); } },
  { id: 'L2-N1', tag: 'nirkabel', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menghitung kegiatan yang berisiko dilakukan di Wi-Fi publik', gen() {
    const k = R(2, 4), { daftar, pilih } = ambil(RISIKO, RINGAN, k, 6);
    return beda({ soal: `Di Wi-Fi gratis: <b>${daftar.join(', ')}</b>. Berapa yang berisiko?`, jawab: k, label: 'kegiatan', salah: [[6 - k, 'Itu banyak kegiatan ringan yang lebih aman.'], [k + 1, 'Ada kegiatan ringan yang ikut kamu hitung.'], [k - 1, 'Ada kegiatan berisiko yang terlewat.']], petunjuk: ['Berisiko bila mengirim kata sandi, data pribadi, uang, atau membuka file dan jaringan yang meragukan.', 'Tanyakan pada setiap kegiatan: bila disadap, apa yang bisa dicuri?'], langkah: [`berisiko: ${pilih.join(', ')}`, `jadi ${k} kegiatan`] }, () => this.gen()); } },
  { id: 'L3-N1', tag: 'nirkabel', level: 3, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menghitung turunnya kecepatan Wi-Fi per pengguna akibat pengguna tanpa izin', gen() {
    const a = R(2, 5), b = R(1, 4), l = a * (a + b) / fpb(a, a + b), m = R(1, Math.max(1, Math.floor(120 / l))), T = l * m, p = T / a, q = T / (a + b);
    if (T < 20 || T > 120) return this.gen();
    return beda({ soal: `Wi-Fi <b>${T} Mbps</b> dibagi rata oleh <b>${a} anggota keluarga</b>. Sandinya lemah, <b>${b} orang lain</b> ikut tersambung. Kecepatan tiap anggota keluarga turun berapa Mbps?`, jawab: p - q, label: 'Mbps', salah: [[q, 'Itu kecepatan per orang sesudahnya. Yang ditanya turunnya.'], [p, 'Itu kecepatan per orang sebelumnya.'], [q * b, 'Itu kecepatan yang dipakai semua orang lain itu.']], petunjuk: [`Sebelum: ${T} dibagi ${a} orang.`, `Sesudah: ${T} dibagi ${a + b} orang. Kurangkan keduanya.`], langkah: [`sebelum: ${T} : ${a} = ${p} Mbps`, `sesudah: ${T} : ${a + b} = ${q} Mbps`, `turun: ${p} − ${q} = ${p - q} Mbps`] }, () => this.gen()); } },

  { id: 'L1-01', level: 1, tp: 'TP1', kognitif: 'C1', tipe: 'pg', indikator: 'Mengenali NFC dari cara pemakaiannya', soal: 'Jaringan nirkabel yang dipakai dengan menempelkan kartu ke alat pembaca, misalnya kartu e-toll, adalah …', opsi: ['NFC', 'Wi-Fi', 'Bluetooth', 'inframerah'], kunci: 0, pembahasan: 'NFC (Near Field Communication) bekerja pada jarak sangat dekat, saat ditempelkan.' },
  { id: 'L1-02', level: 1, tp: 'TP1', kognitif: 'C1', tipe: 'bs', indikator: 'Mengenali inframerah pada remote', soal: 'Remote AC umumnya memakai sinar inframerah.', kunci: true, pembahasan: 'Remote TV, AC, dan kipas angin umumnya memancarkan inframerah.' },
  { id: 'L1-03', level: 1, tp: 'TP1', kognitif: 'C1', tipe: 'pg', indikator: 'Mengenali enkripsi Wi-Fi yang dianjurkan', soal: 'Enkripsi yang sebaiknya diaktifkan di router Wi-Fi adalah …', opsi: ['WPA2 atau WPA3', 'tanpa kata sandi', 'kata sandi 12345678', 'nama Wi-Fi yang panjang'], kunci: 0, pembahasan: 'WPA2 atau WPA3 mengacak data yang lewat sehingga sulit disadap.' },
  { id: 'L2-01', level: 2, tp: 'TP1', kognitif: 'C2', tipe: 'pg', indikator: 'Menjelaskan dampak kata sandi Wi-Fi yang mudah ditebak', soal: 'Akibat yang paling mungkin bila kata sandi Wi-Fi rumah mudah ditebak adalah …', opsi: ['Wi-Fi dipakai orang lain tanpa izin dan menjadi lambat', 'layar HP menjadi redup', 'baterai router cepat habis', 'nama Wi-Fi berubah sendiri'], kunci: 0, pembahasan: 'Kata sandi lemah membuat orang lain mudah ikut tersambung dan memakai kecepatan internet.' },
  { id: 'L2-02', level: 2, tp: 'TP2', kognitif: 'C2', tipe: 'bs', indikator: 'Menilai anggapan keliru tentang Wi-Fi gratis', soal: 'Wi-Fi gratis tanpa kata sandi di tempat umum pasti aman karena disediakan untuk umum.', kunci: false, pembahasan: 'Siapa pun bisa tersambung, termasuk penyadap, dan nama Wi-Fi mudah ditiru.' },
  { id: 'L2-03', level: 2, tp: 'TP2', kognitif: 'C2', tipe: 'pg', indikator: 'Mengenali risiko penyadapan', soal: 'Situs yang dibuka dan kata yang diketik di Wi-Fi publik direkam orang lain. Risiko ini disebut …', opsi: ['penyadapan', 'penyebaran malware', 'DDoS', 'backup'], kunci: 0, pembahasan: 'Penyadapan adalah merekam aktivitas daring orang lain tanpa sepengetahuannya.' },
  { id: 'L3-01', level: 3, tp: 'TP2', kognitif: 'C4', tipe: 'pg', indikator: 'Menentukan tindakan tepat saat ada dua Wi-Fi bernama mirip', soal: 'Di ruang tunggu ada Wi-Fi "Stasiun_Resmi" berkata sandi dan "Stasiun_Gratis" tanpa sandi. Raka ingin masuk ke akun belajarnya. Tindakan paling tepat adalah …', opsi: ['bertanya ke petugas Wi-Fi mana yang resmi, atau memakai data seluler', 'memilih yang tanpa sandi karena lebih mudah', 'mencoba keduanya bergantian', 'memilih sinyal yang paling kuat'], kunci: 0, pembahasan: 'Nama Wi-Fi mudah ditiru; kepastian datang dari petugas, dan data seluler lebih aman untuk akun.' },
  { id: 'L3-02', level: 3, tp: 'TP1', kognitif: 'C4', tipe: 'pg', indikator: 'Memilih pengaturan Wi-Fi rumah untuk tamu', soal: 'Tamu sering meminjam Wi-Fi rumah, tetapi Ayah ingin internet keluarga tetap kencang dan aman. Pengaturan paling tepat adalah …', opsi: ['membuat jaringan tamu terpisah dengan sandi sendiri', 'memberi tahu sandi utama ke semua tamu', 'mematikan kata sandi agar tamu mudah tersambung', 'mengganti nama Wi-Fi saja'], kunci: 0, pembahasan: 'Jaringan tamu memisahkan pemakaian tamu, sehingga bila sandinya bocor jaringan utama tidak terganggu.' }
];
