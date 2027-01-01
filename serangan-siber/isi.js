/* @file: serangan-siber/isi.js. Seluruh isi materi ini. Mesinnya ada di folder mesin/. */
"use strict";
/* =====================================================================
   ===================  EDIT KONTEN DI SINI  ============================
   Isi: Serangan Siber (Informatika, Kelas IX). Mengikuti Bab IV bagian B Buku Siswa Informatika Kelas IX Edisi Revisi
   (Kemendikdasmen 2025): malware (virus, worm, ransomware, backdoor, trojan horse, spyware), phishing, DDoS,
   man in the middle, serangan kata sandi, dampak pada IoT, KA, dan cloud, penanganan (antivirus, firewall, backup),
   dan aktivitas IX-KD-B01-K (bermain peran). Draf sebelum ada kesepakatan MGMP.
   WAKTU: tiap pertemuan 2 JP x 35 menit = 70 menit, seluruhnya 2 pertemuan = 140 menit, di kelas dengan proyektor.
   Bermain peran memakai kartu skenario siap pakai. Peran penyerang hanya menceritakan cara serangan menipu korban,
   tanpa langkah teknis meretas.
   ===================================================================== */
const CONFIG = {
  judul: 'Serangan Siber', mapel: 'Informatika', kelas: 'IX', fase: 'D',
  guru: 'Pak Hazz', sekolah: 'MTs An-Nawawi 01 Berjan', jenjang: 'mts', model: 'pbl',
  id: 'serangan-siber', singkat: 'Serangan Siber', pertemuan: 2, jp: 2, menitJP: 35,
  tp: { TP1: 'Menjelaskan jenis malware (virus, worm, ransomware, trojan horse, backdoor, spyware) dan dampaknya, serta cara mencegah dan menanganinya dengan antivirus, firewall, dan backup.',
        TP2: 'Mengenali serangan phishing, DDoS, man in the middle, dan serangan kata sandi, lalu menentukan cara menghadapinya.' },
  kbc: { cinta: ['Cinta Diri dan Sesama Manusia', 'Cinta Ilmu'], dpl: ['Penalaran kritis', 'Kewargaan'],
    integrasi: 'Allah memerintahkan agar setiap berita dari orang yang tidak jelas diperiksa dulu kebenarannya (QS. Al-Hujurat: 6). Sikap tabayun ini juga melindungi kita dari pesan phishing: jangan langsung percaya, periksa dulu.',
    nilai: { t: 'Kamu tahu cara menebak kata sandi teman sekamar. Apa yang kamu lakukan?', contoh: 'Aku tidak mencobanya, karena masuk ke akun orang lain tanpa izin sama dengan masuk rumah tanpa izin. Aku justru mengingatkannya untuk mengganti kata sandi yang lebih kuat.' } }
};

const PENENTU_CAT = 'Pertanyaan penentu. 1 menit berpikir sendiri, angkat kartu bersama, hitung, buka jawaban. 80% ke atas: lanjut. 50 sampai 79%: murid saling menjelaskan alasan 2 menit, lalu soal lain. Di bawah 50%: tekan tombol Ulang. Yang dibahas adalah alasannya, bukan siapa yang salah. Tanpa kartu: jari 1 sampai 4.';
const TIKET_CAT = 'Tiga menit mengerjakan, dua menit mencocokkan. Minta murid yang benar 2 atau 3 soal mengangkat tangan, lalu ketik jumlahnya. Bila di bawah 80%, tujuan ini ditandai "perlu diulang" saat pertemuan diakhiri lewat Ruang guru.';
const JALUR_CAT = 'Diferensiasi proses: tujuan sama, titik mulai dan bantuannya berbeda. Dampingi dulu kelompok Mengisi. Tombol Petunjuk dan Jawaban bekerja per tingkat. Soal baru mengganti semua soal dengan angka lain.';
const JALUR_TUGAS = ['Tulis yang diketahui, lalu hitung pelan-pelan. Dua benar tanpa petunjuk? Pindah ke Menambah.', 'Tulis langkahnya satu per satu. Dua benar berturut-turut? Pindah ke Berbagi.', 'Selesaikan, lalu dampingi satu teman di tingkat Mengisi. Beri pertanyaan, bukan jawaban.'];
const AJAK_TIKET = 'Kerjakan sendiri di selembar kertas. Hasilnya dipakai untuk menyiapkan pertemuan berikutnya.';

/* Kartu skenario bermain peran (pertemuan 2). Ganti isinya di sini bila perlu. */
const SKENARIO = [
  ['1. Flashdisk di lab', 'Flashdisk dari luar berisi worm dicolokkan ke komputer lab.'],
  ['2. Hadiah pulsa', 'Pesan "Kamu menang pulsa" meminta kode OTP yang baru masuk.'],
  ['3. File rapor terkunci', 'Ransomware mengunci file rapor di komputer tata usaha dan meminta tebusan.'],
  ['4. Wi-Fi gratis', 'Wi-Fi "Gratis_Stasiun" ternyata buatan penyerang yang menyadap data.']
];
const kartuSkenario = w => { w.innerHTML = `<div style="display:grid;grid-template-columns:1fr 1fr;gap:.6em;height:100%">${SKENARIO.map(([j, t]) => `<div class="kartu" style="margin:0"><b>${j}</b><p style="margin:.3em 0 0">${t}</p></div>`).join('')}</div>`; };

const SLIDES = [
  /* ===== PERTEMUAN 1 (KELAS): MALWARE DAN PENANGANANNYA ===== */
  { tipe: 'judul', waktu: 3, n: 'Buka', p: 1, judul: 'Serangan Siber',
    pasang: w => { adeganBenteng(w).tampil(2); w.querySelector('svg').setAttribute('preserveAspectRatio', 'xMidYMid meet'); }, sub: 'Data kita ibarat barang berharga di dalam rumah. Ada penyusup yang ingin masuk, mencuri, atau merusaknya. Siapa saja penyusup itu, dan bagaimana menjaga pintu rumah digital kita?',
    catatan: 'Materi ini dua pertemuan di kelas. Pertemuan 1: malware dan penanganannya. Pertemuan 2: phishing, DDoS, man in the middle, serangan kata sandi, lalu bermain peran.' },
  { tipe: 'materi', id: 'tujuan', waktu: 2, n: 'Buka', p: 1, label: 'Tujuan', judul: 'Apa yang akan kamu capai di materi ini?', penanda: 'TP', poin: [CONFIG.tp.TP1, CONFIG.tp.TP2],
    catatan: 'Tujuan pembelajaran ini rumusan kerja dari buku; cocokkan dengan CP dan ATP resmi madrasah.' },

  { tipe: 'cek', id: 'cek', waktu: 6, n: 'Buka', p: 1, label: 'Cek awal', judul: 'Seberapa isi gelasmu hari ini?', gelas: 'Gelas setiap orang tidak sama penuh, dan itu wajar. Kita lihat dulu isinya, lalu kita isi bersama.',
    soal: 'Kerjakan tiga soal ini di buku, sendiri, 3 menit. Tidak dinilai.',
    butir: [{ t: 'Sebutkan satu contoh informasi privat.', j: 'Contoh: kata sandi, alamat rumah, nomor HP wali' }, { t: 'Ada yang mengaku pihak pondok dan meminta transfer. Apa yang dilakukan?', j: 'Kroscek lewat nomor resmi pondok' }, { t: 'Hitung 2 × 2 × 2 × 2 × 2.', j: '32' }],
    jalur: ['Informasi privat, dengan petunjuk', 'Menghadapi penipuan dari materi Jenis Informasi', 'Perkalian berulang, lalu membantu teman'],
    catatan: 'Nomor 1 dan 2 mengulang Jenis Informasi. Nomor 3 menyiapkan hitungan worm yang menggandakan diri.' },

  { tipe: 'cerita', id: 'cerita1', waktu: 7, n: 'Niteni', p: 1, label: 'Dunia nyata', judul: 'Flashdisk dari luar', adegan: adeganFlashdisk, detik: 60,
    kisah: ['Seorang santri membawa flashdisk dari rental komputer di luar pondok, lalu mencolokkannya ke komputer lab.', 'Esoknya, file aneh berlipat-lipat dan komputer lab menjadi sangat lambat. Tugas teman-teman sulit dibuka.', 'Petugas lab memindai dengan antivirus, mengkarantina file berbahaya, dan memulihkan tugas dari cadangan.'],
    tanya: '<b>Penyusup apa yang masuk lewat flashdisk itu?</b> Apa yang bisa mencegahnya?',
    catatan: 'Kisah rekaan. Arahkan ke istilah malware, lalu ke jenisnya. Jangan menyalahkan santri tertentu bila kejadian serupa pernah terjadi di lab.' },

  { tipe: 'konsep', id: 'konsep1', waktu: 12, n: 'Niteni', p: 1, label: 'Konsep', judul: 'Malware: perangkat lunak jahat',
    tab: [{ n: 'Apa itu malware?', h: '<p><b>Malware</b> (malicious software) adalah program yang dibuat untuk merusak, mengubah, atau mencuri data.</p><ul><li><b>Tidak merusak</b>: mengganggu atau mencuri informasi, misalnya <b>adware</b> (iklan tak diinginkan) dan spyware.</li><li><b>Merusak</b>: menghapus atau mengunci file, bahkan mengambil alih perangkat. Masuk lewat unduhan, phishing, atau celah keamanan.</li></ul>' },
          { n: 'Virus dan worm', h: '<ul><li><b>Virus</b>: menempel pada file atau program lain dan menggandakan diri. Biasanya butuh tindakan pengguna, misalnya membuka file yang terinfeksi.</li><li><b>Worm</b>: menggandakan diri dan menyebar <b>sendiri</b> lewat jaringan, tanpa perlu dibuka pengguna. Membuat banyak file tak berguna sehingga komputer melambat.</li></ul>' },
          { n: 'Ransomware dan spyware', h: '<ul><li><b>Ransomware</b>: mengunci atau mengenkripsi data, lalu meminta tebusan. Seperti brankas yang dikunci orang lain lalu kuncinya dijual kembali kepadamu.</li><li><b>Spyware</b>: memata-matai pengguna dan mencuri informasi seperti nama pengguna dan kata sandi.</li></ul>' },
          { n: 'Trojan dan backdoor', h: '<ul><li><b>Trojan horse</b> (kuda troya): menyamar sebagai file yang tampak berguna, padahal menyimpan fungsi jahat. Namanya dari kisah patung kuda berisi prajurit.</li><li><b>Backdoor</b> (pintu belakang): jalan masuk tersembunyi agar penyerang bisa mengendalikan sistem dari jarak jauh tanpa sepengetahuan pemiliknya.</li></ul>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Komputer yang masih jalan berarti aman.</b> Spyware justru bekerja diam-diam tanpa terlihat.</li><li><b>Membayar tebusan pasti mengembalikan data.</b> Tidak ada jaminan; cadangan jauh lebih bisa diandalkan.</li><li><b>File dari teman pasti aman.</b> Perangkat teman bisa sudah terinfeksi tanpa ia sadari.</li></ul>' }],
    catatan: 'Sesuai buku bagian B.1 huruf a (Gambar 4.10 sampai 4.15). Pernyataan buku bahwa virus tidak berbahaya saat luring dan persentase sistem operasi sasaran virus tidak dipakai di slide karena sulit diverifikasi; fokus pada ciri tiap jenis.' },

  { tipe: 'pilah', id: 'eks1', waktu: 7, n: 'Nirokke', p: 1, label: 'Aktivitas', judul: 'Malware apa ini?',
    soal: [{ n: 'Delapan kejadian', salah: 'Perhatikan cara masuk dan akibatnya: menempel, menyebar sendiri, mengunci, atau menyamar?', tanya: 'Ketuk kartu, lalu pilih <b>jenis malware</b> yang paling cocok.', a: 'Kenali dari cirinya: virus menempel pada file, worm menyebar sendiri, ransomware mengunci dan meminta tebusan, trojan menyamar sebagai file berguna.',
             pilihan: [['virus', 'Virus'], ['worm', 'Worm'], ['ransom', 'Ransomware'], ['trojan', 'Trojan']],
             kartu: [{ t: 'Setelah file "tugas.exe" dibuka, program lain di komputer ikut rusak.', jawab: 'virus', alasan: 'Virus menempel pada program lain setelah file terinfeksi dijalankan.' },
                     { t: 'Tanpa dibuka siapa pun, file aneh menyebar ke semua komputer lab yang terhubung.', jawab: 'worm', alasan: 'Worm menyebar sendiri lewat jaringan.' },
                     { t: 'Semua foto tidak bisa dibuka, muncul pesan "Bayar untuk membuka file".', jawab: 'ransom', alasan: 'Ransomware mengunci data dan meminta tebusan.' },
                     { t: 'Aplikasi "Kalkulator Ajaib" gratis ternyata diam-diam memasang program jahat.', jawab: 'trojan', alasan: 'Trojan menyamar sebagai aplikasi yang tampak berguna.' },
                     { t: 'Ruang penyimpanan penuh oleh ribuan salinan file yang sama dan komputer melambat.', jawab: 'worm', alasan: 'Worm menggandakan diri dengan sangat cepat.', salah: 'Menggandakan diri secepat itu dan memenuhi penyimpanan adalah ciri worm.' },
                     { t: 'Dokumen Word yang dibuka teman membuat dokumen lain di flashdisknya ikut terinfeksi.', jawab: 'virus', alasan: 'Virus menyisipkan diri ke file lain saat file terinfeksi dibuka.' },
                     { t: 'Gim bajakan yang diunduh berisi program tersembunyi pencuri data.', jawab: 'trojan', alasan: 'Program jahat disembunyikan di dalam file yang tampak menarik.', salah: 'Program jahat yang bersembunyi di file menarik adalah trojan.' },
                     { t: 'Data penting dienkripsi pelaku; kuncinya hanya diberikan bila korban membayar.', jawab: 'ransom', alasan: 'Ini cara kerja ransomware.' }] }],
    catatan: 'Murid menjawab dulu di buku. Spyware dan backdoor dibahas di kuis benar-salah berikutnya.' },

  { tipe: 'benar-salah', id: 'bs1', waktu: 4, n: 'Nirokke', p: 1, label: 'Kuis cepat', judul: 'Malware: benar atau salah?',
    pernyataan: [{ t: 'Spyware bisa mencuri nama pengguna dan kata sandi tanpa terlihat.', j: true, a: 'Spyware memata-matai pengguna secara diam-diam.' },
                 { t: 'Backdoor memberi jalan masuk tersembunyi bagi penyerang dari jarak jauh.', j: true, a: 'Karena itu disebut pintu belakang.' },
                 { t: 'Adware tidak termasuk malware karena hanya menampilkan iklan.', j: false, a: 'Adware termasuk malware yang tidak merusak tetapi mengganggu.' },
                 { t: 'Membayar tebusan ransomware pasti mengembalikan semua data.', j: false, a: 'Tidak ada jaminan. Cadangan (backup) adalah perlindungan terbaik.' }],
    catatan: 'Murid menjawab dulu di buku, baru ketuk jawaban.' },

  { tipe: 'konsep', id: 'konsep2', waktu: 9, n: 'Niteni', p: 1, label: 'Konsep', judul: 'Mencegah lebih baik daripada mengobati',
    tab: [{ n: 'Kontrol diri', h: '<ul><li>Jangan membuka file atau tautan dari sumber yang tidak jelas.</li><li>Pindai flashdisk sebelum dibuka.</li><li>Unduh aplikasi hanya dari sumber resmi; hindari aplikasi bajakan.</li><li>Perbarui sistem operasi dan aplikasi agar celah keamanan tertutup.</li></ul>' },
          { n: 'Antivirus', h: '<p>Ibarat <b>perisai</b>: mendeteksi malware dengan mencari pola kode yang dikenalnya, lalu menghapus atau <b>mengkarantina</b> file berbahaya. Banyak antivirus juga memeriksa situs dan file unduhan. Antivirus perlu diperbarui agar mengenali malware baru.</p>' },
          { n: 'Firewall', h: '<p>Ibarat <b>benteng dengan gerbang yang dijaga</b>: menyaring lalu lintas data yang boleh keluar masuk jaringan. Firewall biasanya sudah ada di sistem operasi, misalnya Windows Defender Firewall, dan sebaiknya tetap aktif.</p>' },
          { n: 'Backup', h: '<p>Membuat <b>salinan data</b> sebelum rusak atau hilang, seperti memotokopi buku catatan penting. Simpan di media lain (flashdisk, hard disk, SSD) atau penyimpanan cloud (Google Drive, OneDrive, iCloud).</p>' },
          { n: 'Teknologi modern', h: '<ul><li><b>IoT</b>: CCTV yang diretas bisa memperlihatkan isi rumah kepada orang asing.</li><li><b>KA</b>: data palsu membuat rekomendasi KA keliru, dan bisa dipakai membuat gambar atau video palsu.</li><li><b>Cloud</b>: ransomware bisa mengunci file yang tersimpan di cloud.</li></ul>' }],
    catatan: 'Sesuai buku bagian B.2 dan B.3. Bila memungkinkan, tunjukkan ikon Windows Security di laptop guru lewat proyektor.' },

  { tipe: 'penentu', id: 'penentu1', waktu: 5, n: 'Nirokke', p: 1, label: 'Penentu', judul: 'Jenis malware dan penanganannya', tp: ['TP1'], ulang: 'konsep1',
    soal: [{ id: 'P-01', tp: 'TP1', soal: 'Malware yang menggandakan diri dan menyebar sendiri lewat jaringan tanpa perlu dibuka pengguna adalah …', kunci: 0, alasan: 'Worm menyebar sendiri, berbeda dengan virus yang biasanya perlu dijalankan pengguna.',
             opsi: [{ t: 'worm' }, { t: 'virus', s: 'Virus biasanya butuh tindakan pengguna, misalnya membuka file.' }, { t: 'adware', s: 'Adware menampilkan iklan, tidak menyebar sendiri.' }, { t: 'firewall', s: 'Firewall adalah pelindung, bukan malware.' }] },
           { id: 'P-02', tp: 'TP1', soal: 'File tugas di laptop terkunci oleh ransomware. Persiapan yang paling membantu memulihkannya tanpa membayar tebusan adalah …', kunci: 0, alasan: 'Salinan cadangan memungkinkan data dipulihkan tanpa bergantung pada pelaku.',
             opsi: [{ t: 'backup data secara rutin' }, { t: 'mematikan firewall', s: 'Mematikan firewall justru membuka jalan serangan.' }, { t: 'mengunduh aplikasi bajakan', s: 'Aplikasi bajakan sering membawa malware.' }, { t: 'membagikan kata sandi kepada teman', s: 'Kata sandi harus dirahasiakan.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur1', waktu: 10, n: 'Nirokke', p: 1, label: 'Latihan bertingkat', judul: 'Isi gelasmu dari tempatmu sekarang', durasi: 480, banyak: [2, 2, 1], tag: 'malware', soal: 'Kerjakan soal di tingkatmu. <b>Tulis yang diketahui dulu.</b>', tugas: JALUR_TUGAS, catatan: '8 menit kerja, 2 menit mencocokkan. Soal tentang worm yang berlipat ganda dan data yang hilang bila backup tidak rutin. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket1', waktu: 5, n: 'Tiket', p: 1, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP1', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'Apa beda virus dan worm?', j: 'Virus menempel pada file dan biasanya perlu dibuka; worm menyebar sendiri lewat jaringan' }, { t: 'Malware apa yang mengunci data dan meminta tebusan?', j: 'Ransomware' }, { t: 'Sebutkan tiga cara menangani malware.', j: 'Antivirus, firewall, backup' }], catatan: TIKET_CAT + ' Pertemuan berikutnya ada bermain peran berkelompok tiga orang; siapkan pembagian kelompok.' },

  /* ===== PERTEMUAN 2 (KELAS): PHISHING, DDOS, MITM, SERANGAN KATA SANDI, BERMAIN PERAN ===== */
  { tipe: 'ingat', id: 'ingat2', waktu: 6, n: 'Ingat', p: 2, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP1'],
    soal: [{ t: 'Malware yang menyamar sebagai file berguna disebut?', j: 'Trojan horse' }, { t: 'Malware yang memata-matai dan mencuri kata sandi?', j: 'Spyware' }, { t: 'Apa fungsi firewall?', j: 'Menyaring lalu lintas data yang keluar masuk jaringan' }, { t: 'Soal lama: sidik jari termasuk data pribadi apa?', j: 'Spesifik (biometrik)' }],
    catatan: 'Nomor 1 sampai 3 mengulang pertemuan 1. Nomor 4 mengulang Jenis Informasi.' },

  { tipe: 'konsep', id: 'konsep3', waktu: 11, n: 'Niteni', p: 2, label: 'Konsep', judul: 'Serangan lain di dunia digital',
    tab: [{ n: 'Phishing', h: '<p>Memancing korban lewat pesan, email, telepon, atau situs palsu agar menyerahkan data, kata sandi, atau kode OTP. Ciri-cirinya:</p><ul><li>mengaku dari pihak tepercaya (bank, sekolah, keluarga),</li><li>mendesak ("dalam 1 jam"), menjanjikan hadiah,</li><li>tautan atau alamat yang <b>hampir mirip</b> aslinya.</li></ul>' },
          { n: 'DDoS', h: '<p><b>Distributed Denial of Service</b>: server dibanjiri permintaan palsu dari banyak perangkat sampai melebihi kemampuannya. Seperti toko yang dipenuhi ribuan orang palsu, sehingga pembeli asli tidak bisa masuk. Akibatnya situs lumpuh.</p>' },
          { n: 'Man in the middle', h: '<p>Pihak ketiga menyadap komunikasi di tengah jalan, terutama di <b>Wi-Fi publik</b>. Data bisa dibaca atau diubah sebelum sampai. Kadang muncul halaman login tiruan saat menyambung Wi-Fi. Perlindungan: hindari login akun penting di Wi-Fi publik, atau pakai VPN yang mengenkripsi koneksi.</p>' },
          { n: 'Serangan kata sandi', h: '<ul><li><b>Brute force</b>: mencoba semua kombinasi.</li><li><b>Dictionary</b>: mencoba kata umum dan kata yang identik dengan korban, seperti hobi atau klub favorit.</li><li><b>Credential stuffing</b>: memakai sandi yang bocor dari akun lain.</li><li><b>Keylogger</b>: merekam setiap tombol yang diketik.</li></ul>' },
          { n: 'Sandi yang kuat', h: '<ul><li>Panjang, campuran huruf besar, huruf kecil, angka, dan simbol.</li><li>Tidak memakai nama, tanggal lahir, atau kata umum.</li><li>Berbeda untuk setiap akun.</li><li>Aktifkan verifikasi dua langkah bila tersedia, dan jangan pernah memberikan kode OTP kepada siapa pun.</li></ul>' }],
    catatan: 'Sesuai buku bagian B.1 huruf b sampai e. Buku menyebut contoh serangan DDoS pada layanan DeepSeek setelah peluncuran model penalarannya pada 20 Januari 2025; boleh diceritakan sebagai contoh nyata [VERIFIKASI SUMBER].' },

  { tipe: 'pilah', id: 'eks2', waktu: 6, n: 'Nirokke', p: 2, label: 'Aktivitas', judul: 'Aman atau waspada phishing?',
    soal: [{ n: 'Enam pesan', salah: 'Cek ciri phishing: mendesak, menjanjikan hadiah, meminta data atau kode, tautan yang mirip asli.', tanya: 'Baca pesannya. <b>Aman</b>, atau <b>waspada phishing</b>?', a: 'Tabayun: periksa dulu lewat jalur resmi. Pihak resmi tidak pernah meminta kata sandi atau kode OTP lewat pesan.',
             pilihan: [['aman', 'Aman'], ['phishing', 'Waspada phishing']],
             kartu: [{ t: 'Nomor baru: "Ini Ustaz Ahmad, ganti nomor. Tolong transfer dulu, nanti saya ganti."', jawab: 'phishing', alasan: 'Mengaku orang dikenal dari nomor baru dan meminta uang: kroscek ke nomor lama atau langsung.' },
                     { t: 'Pengumuman di mading madrasah: "Ujian dimulai Senin pukul 08.00."', jawab: 'aman', alasan: 'Informasi umum dari sumber resmi tanpa meminta data.' },
                     { t: 'Email: "Akunmu diblokir! Masukkan kata sandi di akun-beIajar.com dalam 1 jam."', jawab: 'phishing', alasan: 'Mendesak, meminta kata sandi, dan alamatnya memakai huruf I besar sebagai pengganti l.' },
                     { t: '"Kamu menang HP! Kirim kode OTP yang baru masuk untuk klaim hadiah."', jawab: 'phishing', alasan: 'Kode OTP tidak boleh diberikan kepada siapa pun.' },
                     { t: 'Surat edaran berkop madrasah diterima langsung dari wali kelas.', jawab: 'aman', alasan: 'Diterima langsung dari pihak resmi.' },
                     { t: 'Pesan: "Klik bit.ly/beasiswa-santri, isi NIK dan nama ibu kandung."', jawab: 'phishing', alasan: 'Tautan pendek yang tidak jelas dan meminta data rahasia.', salah: 'Beasiswa resmi tidak meminta data rahasia lewat tautan pendek yang tidak jelas.' }] }],
    catatan: 'Kartu ketiga sengaja memakai huruf I besar pada "beIajar"; minta murid mencari bedanya.' },

  { tipe: 'diskusi', id: 'peran', waktu: 20, n: 'Nambahi', p: 2, label: 'Bermain peran', judul: 'Penyerang lawan tim IT', durasi: 900,
    soal: 'Kelompok tiga orang: <b>1 penyerang, 2 tim IT</b>. Ambil satu kartu skenario.',
    langkah: ['Siapkan 5 menit: penyerang menyusun cara menipu korban, tim IT menyusun pencegahan dan penanganan.', 'Peragakan di depan kelas paling lama 3 menit.', 'Kelompok lain menilai: perannya sesuai? tindakannya tepat?', 'Diskusikan bersama apa yang dipelajari.'],
    jawab: '1) Worm: pindai flashdisk, putuskan jaringan, karantina, pulihkan dari backup. 2) Phishing: jangan berikan OTP, abaikan dan laporkan. 3) Ransomware: jangan bayar, laporkan, pulihkan dari backup. 4) MitM: jangan login akun penting di Wi-Fi publik, pakai VPN atau data seluler.',
    pasang: kartuSkenario,
    catatan: 'Sesuai Aktivitas IX-KD-B01-K dengan kartu skenario siap pakai. 5 menit persiapan, 3 atau 4 kelompok tampil masing-masing 3 menit, sisanya diskusi. Penyerang cukup menceritakan bujukan atau jalan masuknya, tanpa langkah teknis. Buku juga meminta analisis kasus berita (Aktivitas 2); bisa dijadikan tugas bila waktu kurang.' },

  { tipe: 'penentu', id: 'penentu2', waktu: 4, n: 'Nirokke', p: 2, label: 'Penentu', judul: 'Phishing dan kata sandi', tp: ['TP2'], ulang: 'konsep3',
    soal: [{ id: 'P-03', tp: 'TP2', soal: 'Pesan masuk: "Akunmu akan diblokir. Klik tautan ini dan masukkan kata sandi dalam 1 jam." Tindakan yang paling tepat adalah …', kunci: 0, alasan: 'Ini ciri phishing; periksa langsung lewat aplikasi atau situs resmi, jangan lewat tautan di pesan.',
             opsi: [{ t: 'tidak mengeklik, lalu memeriksa lewat aplikasi atau situs resmi' }, { t: 'segera mengeklik agar akun tidak diblokir', s: 'Desakan waktu adalah ciri phishing.' }, { t: 'membalas pesan dengan kata sandi', s: 'Kata sandi tidak boleh dikirim lewat pesan.' }, { t: 'meneruskan pesan ke semua teman', s: 'Itu ikut menyebarkan jebakan.' }] },
           { id: 'P-04', tp: 'TP2', soal: 'Kata sandi berikut yang paling sulit ditebak adalah …', kunci: 0, alasan: 'Panjang, campuran huruf, angka, dan simbol, serta tidak memakai data pribadi.',
             opsi: [{ t: 'Rak!Buku-Ijo9#Sore' }, { t: 'santri2012', s: 'Kata umum dan tahun lahir mudah ditebak dengan dictionary attack.' }, { t: '123456', s: 'Termasuk sandi paling umum dan paling cepat ditebak.' }, { t: 'Fulan12032012', s: 'Nama dan tanggal lahir mudah ditebak dari data pribadi.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur2', waktu: 8, n: 'Nirokke', p: 2, label: 'Latihan bertingkat', judul: 'Isi gelasmu dari tempatmu sekarang', durasi: 420, banyak: [2, 2, 1], tag: 'sandi', soal: 'Kerjakan soal di tingkatmu. Soal ini tentang <b>brute force</b>: mencoba semua kombinasi.', tugas: JALUR_TUGAS, catatan: '7 menit kerja, 1 menit mencocokkan. Pesannya: sandi yang lebih panjang membuat kombinasi berlipat sangat banyak. ' + JALUR_CAT },

  { tipe: 'karya', id: 'karya', waktu: 7, n: 'Nambahi', p: 2, label: 'Karya', judul: 'Pilih bentuk karyamu', durasi: 300,
    soal: 'Tunjukkan pemahamanmu dengan cara yang paling kamu sukai. Kelompok 3 atau 4 santri, cukup setengah halaman buku.',
    pilihan: [
      { t: '<b>Poster "Kenali phishing"</b> berisi tiga ciri.', c: 'Pengirimnya tidak jelas, isinya mendesak, dan meminta kata sandi atau OTP lewat tautan.' },
      { t: '<b>Kartu kejadian</b>: tulis gejalanya, teman menebak serangan dan penanganannya.', c: '"File terkunci dan muncul permintaan uang." Ransomware. Putuskan jaringan, lapor, lalu pulihkan dari backup.' },
      { t: 'Jelaskan <b>pentingnya backup</b> kepada adik kelas dengan perumpamaan.', c: 'Seperti fotokopi buku catatan. Bila bukunya hilang, catatannya masih ada, asal disimpan di tempat lain.' }],
    catatan: 'Nambahi dan diferensiasi produk: kelompok memilih menggambar, menulis, atau berbicara. Kriterianya sama untuk ketiganya: benar, jelas, ada alasan. 5 menit bekerja, 2 menit bertukar karya dengan kelompok sebelah; yang memilih berbicara menyampaikannya saat bertukar. Ketuk Contoh hanya bila kelompok buntu. Karya yang belum selesai diteruskan di asrama.' },

  { tipe: 'refleksi', id: 'refleksi', waktu: 3, n: 'Tutup', p: 2, label: 'Refleksi', judul: 'Sekarang, seberapa penuh gelasmu?',
    tujuan: [{ t: 'Aku bisa membedakan jenis-jenis malware.', ulang: 'eks1' }, { t: 'Aku bisa mengenali pesan phishing.', ulang: 'eks2' }, { t: 'Aku bisa menentukan cara menghadapi serangan siber.', ulang: 'peran' }],
    tiket: 'Ceritakan kepada temanmu: <b>2 sampai 3 langkah nyata yang akan kamu lakukan untuk mencegah serangan siber.</b>',
    contoh: 'Aku akan memindai flashdisk sebelum dibuka di lab, dan tidak akan pernah memberikan kode OTP kepada siapa pun.',
    catatan: 'Pertanyaan ini mengikuti Ayo, Refleksi! nomor 6 di buku. Penilaian diri 1 menit, berbagi berpasangan 2 menit.' },

  { tipe: 'ingat', id: 'tiket2', waktu: 4, n: 'Tutup', p: 2, label: 'Tiket keluar', judul: 'Tiga soal penutup', hitung: true, tp: 'TP2', durasi: 180, ajakan: 'Kerjakan sendiri di selembar kertas. Hasilnya menentukan bagian yang diulang sebelum materi berikutnya.',
    soal: [{ t: 'Sebutkan dua ciri pesan phishing.', j: 'Mendesak, menjanjikan hadiah, meminta data atau OTP, tautan mirip asli' }, { t: 'Mengapa sebaiknya tidak login akun penting di Wi-Fi publik?', j: 'Bisa disadap lewat serangan man in the middle' }, { t: 'Gembok koper 3 roda angka 0 sampai 9. Berapa kombinasinya?', j: '1.000 kombinasi' }],
    catatan: TIKET_CAT },

  { tipe: 'rekap', waktu: 1, n: 'Tutup', p: 2, label: 'Rekap', judul: 'Hasil belajarmu di materi ini', catatan: 'Tutup dengan rekap. Tandai "Materi ini sudah selesai" saat mengakhiri pertemuan. Materi berikutnya: Bab IV bagian C, Keamanan Jaringan Nirkabel di Ruang Publik.' },

  /* ===== TAMBAHAN ===== */
  { tipe: 'pilah', id: 'eks3', waktu: 0, n: 'Tambahan', p: 0, label: 'Aktivitas', judul: 'Serangan apa ini?',
    soal: [{ n: 'Delapan kejadian', salah: 'Perhatikan sasarannya: korban ditipu, server dibanjiri, jalur disadap, atau kata sandi ditebak?', tanya: 'Ketuk kartu, lalu pilih <b>jenis serangannya</b>.', a: 'Phishing menipu korban, DDoS membanjiri server, MitM menyadap di tengah jalan, serangan kata sandi menebak atau mencuri sandi.',
             pilihan: [['phishing', 'Phishing'], ['ddos', 'DDoS'], ['mitm', 'Man in the middle'], ['sandi', 'Kata sandi']],
             kartu: [{ t: 'Situs pendaftaran lumpuh karena dibanjiri jutaan permintaan palsu.', jawab: 'ddos', alasan: 'Server kewalahan oleh permintaan palsu.' },
                     { t: 'Pesan palsu mengaku dari bank meminta kode OTP.', jawab: 'phishing', alasan: 'Korban dipancing menyerahkan data.' },
                     { t: 'Program mencoba semua PIN dari 0000 sampai 9999.', jawab: 'sandi', alasan: 'Ini brute force attack.' },
                     { t: 'Sandi akun gim yang bocor dicoba untuk masuk ke email korban.', jawab: 'sandi', alasan: 'Ini credential stuffing.', salah: 'Memakai sandi bocor di akun lain adalah credential stuffing.' },
                     { t: 'Wi-Fi gratis palsu di kafe merekam data yang dikirim pengunjung.', jawab: 'mitm', alasan: 'Penyerang berada di tengah jalur komunikasi.' },
                     { t: 'Email berisi tautan ke situs yang tampilannya mirip situs madrasah.', jawab: 'phishing', alasan: 'Situs tiruan untuk memancing korban.' },
                     { t: 'Program tersembunyi merekam semua tombol yang diketik.', jawab: 'sandi', alasan: 'Keylogger termasuk serangan kata sandi.', salah: 'Buku menggolongkan keylogger sebagai serangan kata sandi.' },
                     { t: 'Pesan antara dua orang diubah di tengah jalan sebelum diterima.', jawab: 'mitm', alasan: 'Data disadap dan diubah sebelum sampai.' }] }],
    catatan: 'Sebagian kejadian bisa tumpang tindih; terima alasan murid yang masuk akal.' },

  { tipe: 'kuis', id: 'kuis', waktu: 0, n: 'Tambahan', p: 0, label: 'Kuis', judul: 'Cek pemahamanmu', jumlah: { 1: 2, 2: 2, 3: 1 }, catatan: 'Lima soal acak dari seluruh materi, jadi dipakai sesudah pertemuan 2.' },
  { tipe: 'latihan', id: 'latihan', waktu: 0, n: 'Tambahan', p: 0, label: 'Latihan tambahan', judul: 'Soal selalu baru', levelNama: ['Satu langkah', 'Dua langkah', 'Bernalar'], catatan: 'Soal dibuat acak dengan angka berbeda dari seluruh materi.' }
];

/* BANK SOAL. tag: malware, sandi. Jawaban berupa bilangan bulat positif. */
const rb = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const beda = (o, ulang) => new Set([o.jawab, ...o.salah.map(s => s[0])]).size === o.salah.length + 1 && o.salah.every(s => Number.isInteger(s[0]) && s[0] > 0) && Number.isInteger(o.jawab) && o.jawab > 0 ? o : ulang();
const BANK = [
  { id: 'L1-M1', tag: 'malware', level: 1, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menghitung banyak file worm yang berlipat ganda', gen() { const t = R(3, 9), jw = 2 ** t;
    return beda({ soal: `Sebuah worm mula-mula membuat 1 file. Setiap menit, setiap file menggandakan diri menjadi 2. Berapa file setelah ${t} menit?`, jawab: jw, label: 'file', salah: [[2 * t, 'Jumlahnya berlipat dua setiap menit, bukan bertambah 2.'], [2 ** (t - 1), `Hitung sampai menit ke-${t}.`], [t + 1, 'Jumlahnya berlipat dua, bukan bertambah satu.']], petunjuk: ['Menit 1: 2 file, menit 2: 4 file, menit 3: 8 file.', `Kalikan 2 sebanyak ${t} kali.`], langkah: [`2 pangkat ${t}`, `= ${rb(jw)} file`] }, () => this.gen()); } },
  { id: 'L2-M1', tag: 'malware', level: 2, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menghitung banyak file worm dari jumlah awal tertentu', gen() { const k = R(2, 6), t = R(3, 6), jw = k * 2 ** t;
    return beda({ soal: `Komputer lab terinfeksi ${k} file worm. Setiap menit, jumlah file worm berlipat dua. Berapa file worm setelah ${t} menit?`, jawab: jw, label: 'file', salah: [[2 ** t, `Mula-mula ada ${k} file, bukan 1.`], [k + 2 * t, 'Jumlahnya berlipat dua, bukan bertambah 2 tiap menit.'], [k * 2 * t, 'Berlipat dua tiap menit berarti dikali 2 berulang kali.']], petunjuk: ['Berlipat dua = dikali 2 setiap menit.', `${k} × 2 × 2 × … sebanyak ${t} kali.`], langkah: [`2 pangkat ${t} = ${2 ** t}`, `${k} × ${2 ** t} = ${rb(jw)} file`] }, () => this.gen()); } },
  { id: 'L3-M1', tag: 'malware', level: 3, tp: 'TP1', kognitif: 'C4', tipe: 'gen', indikator: 'Menentukan data yang hilang bila backup tidak rutin', gen() { const n = R(3, 7), d = R(n + 1, 3 * n), p = R(2, 6); if (d % n === 0) return this.gen(); const sisa = d % n, jw = sisa * p;
    return beda({ soal: `Setiap hari Rina menulis ${p} halaman tugas di laptop. Ia mem-backup setiap ${n} hari sekali (hari ke-${n}, ${2 * n}, dan seterusnya). Pada akhir hari ke-${d}, laptop terkena ransomware. Berapa halaman yang tidak punya cadangan?`, jawab: jw, label: 'halaman', salah: [[d * p, 'Itu semua halaman; yang sudah di-backup masih aman.'], [(d - sisa) * p, 'Itu halaman yang aman di cadangan.'], [sisa, 'Itu banyak hari; kalikan dengan halaman per hari.']], petunjuk: [`Backup terakhir pada hari ke-${d - sisa}.`, `Hari tanpa cadangan: ${d} − ${d - sisa} = ${sisa} hari.`], langkah: [`backup terakhir hari ke-${d - sisa}`, `${sisa} hari × ${p} halaman = ${jw} halaman`] }, () => this.gen()); } },

  { id: 'L1-S1', tag: 'sandi', level: 1, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menghitung banyak kombinasi gembok', gen() { const k = P([6, 8, 10]), n = R(2, k === 10 ? 4 : 3), jw = k ** n;
    return beda({ soal: `Gembok koper punya ${n} roda. Setiap roda berisi ${k} pilihan angka. Berapa banyak kombinasi yang mungkin?`, jawab: jw, label: 'kombinasi', salah: [[k * n, `Kalikan ${k} sebanyak ${n} kali, bukan ${k} × ${n}.`], [(k - 1) ** n, `Setiap roda punya ${k} pilihan, bukan ${k - 1}.`], [k ** (n - 1), `Hitung semua ${n} roda.`]], petunjuk: ['Setiap roda punya pilihan sendiri, jadi pilihannya dikalikan.', `${Array(n).fill(k).join(' × ')}`], langkah: [`${Array(n).fill(k).join(' × ')} = ${rb(jw)}`] }, () => this.gen()); } },
  { id: 'L2-S1', tag: 'sandi', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menghitung waktu maksimal brute force pada PIN', gen() { const n = P([3, 4]), v = P([10, 20, 25, 50, 100]), kb = 10 ** n, jw = kb / v;
    return beda({ soal: `Program brute force mencoba ${v} PIN per detik. PIN terdiri atas ${n} digit (0 sampai 9). Paling lama berapa detik sampai semua kombinasi dicoba?`, jawab: jw, label: 'detik', salah: [[kb, 'Itu banyak kombinasi; bagi dengan kecepatan mencoba.'], [10 ** (n - 1) / v, `Banyak kombinasi = 10 pangkat ${n}.`], [kb * v, 'Banyak kombinasi dibagi kecepatan, bukan dikali.']], petunjuk: [`Kombinasi PIN ${n} digit = 10 pangkat ${n}.`, `Waktu = ${rb(kb)} : ${v}.`], langkah: [`kombinasi = ${rb(kb)}`, `${rb(kb)} : ${v} = ${rb(jw)} detik`] }, () => this.gen()); } },
  { id: 'L3-S1', tag: 'sandi', level: 3, tp: 'TP2', kognitif: 'C4', tipe: 'gen', indikator: 'Membandingkan kekuatan PIN berdasarkan panjangnya', gen() { const a = P([3, 4]), d = P([2, 3]), b = a + d, jw = 10 ** d;
    return beda({ soal: `PIN ${a} digit diganti menjadi PIN ${b} digit. Banyak kombinasi yang harus dicoba brute force menjadi berapa kali lipat?`, jawab: jw, label: 'kali lipat', salah: [[d, 'Itu selisih banyak digit; setiap digit tambahan mengalikan kombinasi dengan 10.'], [10 * d, 'Setiap digit tambahan mengalikan 10, jadi 10 pangkat selisih digit.'], [10 ** b - 10 ** a, 'Itu selisih banyak kombinasi, bukan kelipatannya.']], petunjuk: [`${a} digit: 10 pangkat ${a}; ${b} digit: 10 pangkat ${b}.`, `Bagi kombinasi ${b} digit dengan kombinasi ${a} digit.`], langkah: [`${rb(10 ** b)} : ${rb(10 ** a)}`, `= ${rb(jw)} kali lipat`] }, () => this.gen()); } },

  { id: 'L1-01', level: 1, tp: 'TP1', kognitif: 'C1', tipe: 'pg', indikator: 'Mengenali kepanjangan malware', soal: 'Malware adalah singkatan dari …', opsi: ['malicious software', 'main software', 'mail software', 'multi hardware'], kunci: 0, pembahasan: 'Malicious software berarti perangkat lunak jahat.' },
  { id: 'L1-02', level: 1, tp: 'TP1', kognitif: 'C1', tipe: 'bs', indikator: 'Mengenali fungsi antivirus', soal: 'Antivirus berfungsi mendeteksi dan mengkarantina file berbahaya.', kunci: true, pembahasan: 'Antivirus mencari pola kode malware, lalu menghapus atau mengkarantinanya.' },
  { id: 'L1-03', level: 1, tp: 'TP2', kognitif: 'C1', tipe: 'pg', indikator: 'Mengenali serangan DDoS', soal: 'Serangan yang membanjiri server dengan permintaan palsu sehingga situs lumpuh disebut …', opsi: ['DDoS', 'phishing', 'spyware', 'backup'], kunci: 0, pembahasan: 'DDoS membuat server kewalahan sehingga pengguna asli tidak bisa masuk.' },
  { id: 'L2-01', level: 2, tp: 'TP1', kognitif: 'C2', tipe: 'pg', indikator: 'Membedakan worm dan virus', soal: 'Perbedaan worm dan virus yang tepat adalah …', opsi: ['worm menyebar sendiri tanpa perlu dibuka pengguna', 'worm hanya menyerang HP', 'virus tidak bisa menggandakan diri', 'keduanya sama sekali tidak berbeda'], kunci: 0, pembahasan: 'Virus biasanya perlu tindakan pengguna, sedangkan worm menyebar sendiri lewat jaringan.' },
  { id: 'L2-02', level: 2, tp: 'TP2', kognitif: 'C2', tipe: 'bs', indikator: 'Memahami risiko satu kata sandi untuk banyak akun', soal: 'Memakai satu kata sandi yang sama untuk semua akun aman asalkan sandinya panjang.', kunci: false, pembahasan: 'Bila satu akun bocor, akun lain ikut terancam lewat credential stuffing.' },
  { id: 'L2-03', level: 2, tp: 'TP2', kognitif: 'C2', tipe: 'pg', indikator: 'Mengenali risiko Wi-Fi publik', soal: 'Login akun penting memakai Wi-Fi gratis di tempat umum paling berisiko terkena serangan …', opsi: ['man in the middle', 'DDoS', 'adware', 'backup'], kunci: 0, pembahasan: 'Di Wi-Fi publik, penyerang bisa menyadap data di tengah jalur komunikasi.' },
  { id: 'L3-01', level: 3, tp: 'TP1', kognitif: 'C4', tipe: 'pg', indikator: 'Menentukan penanganan ransomware yang tepat', soal: 'Ransomware mengunci file di komputer tata usaha. Langkah yang paling tepat adalah …', opsi: ['memutus komputer dari jaringan, melapor ke petugas, lalu memulihkan dari backup', 'segera membayar tebusan', 'menyalin file yang terkunci ke komputer lain', 'mematikan antivirus agar file terbuka'], kunci: 0, pembahasan: 'Memutus jaringan mencegah penyebaran, dan backup memulihkan data tanpa bergantung pada pelaku.' },
  { id: 'L3-02', level: 3, tp: 'TP2', kognitif: 'C4', tipe: 'pg', indikator: 'Menganalisis ciri utama pesan phishing', soal: 'Pesan: "Selamat! Kamu dapat beasiswa. Isi data dan kata sandi di bit.ly/xyz sebelum pukul 12.00." Ciri phishing yang paling kuat adalah …', opsi: ['meminta kata sandi lewat tautan dan mendesak waktu', 'memakai kata "selamat"', 'dikirim pada siang hari', 'menyebut jam 12.00'], kunci: 0, pembahasan: 'Pihak resmi tidak meminta kata sandi lewat tautan, dan desakan waktu dibuat agar korban tidak sempat berpikir.' }
];
