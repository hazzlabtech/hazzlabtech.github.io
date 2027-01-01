/* @file: fungsi/isi.js. Seluruh isi materi ini. Mesinnya ada di folder mesin/. */
"use strict";
/* =====================================================================
   ===================  EDIT KONTEN DI SINI  ============================
   Isi: Fungsi (Matematika, Kelas VIII, Bab 4B bagian 1 sampai 3). Urutannya mengikuti buku siswa halaman 162 sampai 180.
   Nilai fungsi dan grafiknya ada di materi berikutnya.
   WAKTU: tiap pertemuan 2 JP x 35 menit = 70 menit, seluruhnya 4 pertemuan = 280 menit.
   Rumusan tujuan pembelajaran masih rumusan kerja: cocokkan dengan CP/ATP resmi. Nama santri dan tarif adalah ilustrasi.
   ===================================================================== */
const CONFIG = {
  judul: 'Fungsi', mapel: 'Matematika', kelas: 'VIII', fase: 'D',
  guru: 'Pak Hazz', sekolah: 'MTs An-Nawawi 01 Berjan', jenjang: 'mts', model: 'discovery',
  id: 'fungsi', singkat: 'Fungsi', pertemuan: 4, jp: 2, menitJP: 35, positif: true,
  tp: { TP1: 'Menjelaskan fungsi sebagai relasi khusus dan membedakan fungsi dengan bukan fungsi.', TP2: 'Menentukan domain, kodomain, range, dan banyak fungsi yang mungkin dari dua himpunan.', TP3: 'Menyajikan fungsi dengan diagram panah, himpunan pasangan, rumus, tabel, dan grafik.' },
  kbc: { cinta: ['Cinta Ilmu', 'Cinta Tanah Air'], dpl: ['Penalaran kritis', 'Kewargaan'],
    integrasi: 'Kunci sandi yang hanya punya satu arti seperti aturan yang jelas: setiap orang tahu tugas dan haknya. Menaati aturan bersama di asrama, madrasah, dan negara adalah bagian dari cinta tanah air.',
    nilai: { t: 'Aturan asrama mana yang sudah jelas seperti fungsi, dan mana yang masih membingungkan? Bagaimana menyampaikan usul perbaikannya dengan sopan?', contoh: 'Jadwal mandi per kamar sudah jelas. Aturan memakai jemuran masih membingungkan, jadi aku akan mengusulkan pembagian tempat kepada pengurus dengan sopan.' } }
};

const SANTRI = ['Aisya', 'Dina', 'Fitri', 'Hana', 'Laila'], KAMAR = ['Kamar 1', 'Kamar 2', 'Kamar 3'], TINGGAL = [[0, 0], [1, 1], [2, 0], [3, 2], [4, 1]];
const PENENTU_CAT = 'Pertanyaan penentu. 1 menit berpikir sendiri, angkat kartu bersama, hitung, buka jawaban. 80% ke atas: lanjut. 50 sampai 79%: murid saling menjelaskan alasan 2 menit, lalu soal lain. Di bawah 50%: tekan tombol Ulang. Yang dibahas adalah alasannya, bukan siapa yang salah. Tanpa kartu: jari 1 sampai 4.';
const TIKET_CAT = 'Tiga menit mengerjakan, dua menit mencocokkan. Minta murid yang benar 2 atau 3 soal mengangkat tangan, lalu ketik jumlahnya. Bila di bawah 80%, tujuan ini ditandai "perlu diulang" saat pertemuan diakhiri lewat Ruang guru.';
const JALUR_CAT = 'Diferensiasi proses: tujuan sama, titik mulai dan bantuannya berbeda. Dampingi dulu kelompok Mengisi. Tombol Petunjuk dan Jawaban bekerja per tingkat. Soal baru mengganti semua soal dengan angka lain.';
const JALUR_TUGAS = ['Boleh memakai petunjuk dan menggambar. Dua benar tanpa petunjuk? Pindah ke Menambah.', 'Tulis alasannya. Dua benar berturut-turut? Pindah ke Berbagi.', 'Selesaikan, lalu dampingi satu teman di tingkat Mengisi. Beri pertanyaan, bukan jawaban.'];
const AJAK_TIKET = 'Kerjakan sendiri di selembar kertas. Hasilnya dipakai untuk menyiapkan pertemuan berikutnya.';
const tabelF = (x, y, n) => `<table class="tb-m" style="font-size:1.6em;margin:auto"><tbody style="max-height:none"><tr><th scope="row">x</th>${x.map((v, i) => `<td>${i < n ? v : ''}</td>`).join('')}</tr><tr><th scope="row">f(x)</th>${y.map((v, i) => `<td><b>${i < n ? v : ''}</b></td>`).join('')}</tr></tbody></table>`;

const SLIDES = [
  /* ===== PERTEMUAN 1: KARAKTERISTIK FUNGSI ===== */
  { tipe: 'judul', waktu: 3, n: 'Buka', p: 1, judul: 'Fungsi',
    pasang: w => { adeganSandi(w).tampil(1); w.querySelector('svg').setAttribute('preserveAspectRatio', 'xMidYMid meet'); }, sub: 'Setiap santri tinggal di tepat satu kamar. Setiap huruf punya tepat satu sandi. Relasi seperti itu punya nama sendiri.',
    catatan: 'Tekan Mulai jam saat pelajaran dimulai. Materi ini empat pertemuan: ciri fungsi, mengenali fungsi dari tiga sajian, banyak fungsi yang mungkin, lalu lima cara menyajikan fungsi.' },

  { tipe: 'materi', id: 'tujuan', waktu: 2, n: 'Buka', p: 1, label: 'Tujuan', judul: 'Apa yang akan kamu capai di materi ini?', penanda: 'TP', poin: [CONFIG.tp.TP1, CONFIG.tp.TP2, CONFIG.tp.TP3],
    catatan: 'Tujuan pembelajaran ini rumusan kerja; cocokkan dengan CP dan ATP resmi madrasah.' },

  { tipe: 'cek', id: 'cek', waktu: 7, n: 'Buka', p: 1, label: 'Cek awal', judul: 'Seberapa isi gelasmu hari ini?', gelas: 'Gelas setiap orang tidak sama penuh, dan itu wajar. Kita lihat dulu isinya, lalu kita isi bersama.',
    soal: 'Kerjakan tiga soal ini di buku, sendiri, 3 menit. Tidak dinilai.',
    butir: [{ t: 'A = {1, 2}, B = {2, 4}. Relasi "setengah dari". Tulis pasangannya.', j: '{(1, 2), (2, 4)}' }, { t: 'R = {(1, 3), (2, 3), (2, 5)}. Sebutkan range-nya.', j: '{3, 5}' }, { t: 'Pada diagram Cartesius, apa arti dua titik berjajar tegak?', j: 'Satu anggota A punya dua pasangan' }],
    jalur: ['Memeriksa satu relasi, dengan petunjuk', 'Fungsi dari tiga sajian', 'Soal cerita, lalu membantu teman'],
    catatan: 'Ketiga soal ini dari materi Relasi. Bila banyak yang salah di nomor 2, ulas dulu arti range. Masukkan jumlah murid tiap tingkat; angkanya muncul lagi di slide Latihan bertingkat.' },

  { tipe: 'cerita', id: 'cerita1', waktu: 6, n: 'Niteni', p: 1, label: 'Dunia nyata', judul: 'Pesan sandi antarkamar', adegan: adeganSandi, detik: 60,
    kisah: ['Menjelang lomba, kamar sebelah menerima secarik pesan rahasia.', 'Kuncinya ikut dikirim: setiap huruf diganti huruf ketiga sesudahnya. Pesannya langsung terbaca.', 'Esoknya datang kunci lain: huruf A boleh ditulis D, boleh juga X.'],
    tanya: '<b>Mengapa kunci kedua membuat pesan susah dibaca dan mudah salah paham?</b> Tulis alasanmu, lalu tulis syarat supaya sebuah kunci sandi bisa dipercaya.',
    catatan: 'Sesuai buku siswa halaman 162: kata sandi. Arahkan murid ke syarat "setiap huruf punya tepat satu sandi". Belum perlu istilah fungsi.' },

  { tipe: 'relasi', id: 'eks1', waktu: 12, n: 'Niteni', p: 1, label: 'Eksplorasi', judul: 'Relasi mana yang mirip kunci sandi yang baik?', wajah: ['panah'], fungsi: true,
    soal: [{ n: 'Santri dan kamar', A: SANTRI, B: KAMAR, rel: 'tinggal di', P: TINGGAL, t: 'Aisya dan Fitri di Kamar 1, Dina dan Laila di Kamar 2, Hana di Kamar 3. Buat panahnya, lalu baca kotak di bawah.', a: 'Fungsi. Kamar 1 dan Kamar 2 mendapat dua panah, dan itu boleh.' },
           { n: 'Kamar dan santri', A: KAMAR, B: SANTRI, rel: 'dihuni oleh', P: [[0, 0], [0, 2], [1, 1], [1, 4], [2, 3]], t: 'Datanya sama, arahnya dibalik: dari kamar ke santri.', a: 'Bukan fungsi. Kamar 1 dan Kamar 2 punya dua pasangan. Arah relasi menentukan.' },
           { n: 'Ekskul', A: ['Aisya', 'Dina', 'Fitri', 'Hana'], B: ['Hadrah', 'Kaligrafi', 'Pramuka'], rel: 'mengikuti', P: [[0, 0], [0, 2], [1, 1], [3, 0], [3, 1]], t: 'Aisya ikut hadrah dan pramuka. Dina ikut kaligrafi. Hana ikut hadrah dan kaligrafi. Fitri belum memilih.', a: 'Bukan fungsi. Aisya dan Hana punya dua pasangan, Fitri belum punya.' },
           { n: 'Dua kali dari', A: [2, 4, 6, 8], B: [1, 2, 3, 5], rel: 'dua kali dari', P: (a, b) => a === 2 * b, t: 'Panah dibuat bila anggota A dua kali anggota B.', a: 'Bukan fungsi, karena 8 tidak punya pasangan. Angka 5 di B tidak mendapat panah, dan itu boleh.' }],
    catatan: 'Kotak "Fungsi atau bukan" menilai panah yang dibuat murid secara langsung, dan anggota A yang bermasalah bergaris merah. Setelah keempat relasi selesai, tanyakan: apa yang sama dari relasi yang disebut fungsi? Biarkan murid merumuskan syaratnya sebelum slide Konsep.' },

  { tipe: 'konsep', id: 'konsep1', waktu: 7, n: 'Niteni', p: 1, label: 'Konsep', judul: 'Apa itu fungsi?',
    tab: [{ n: 'Definisi', h: '<p class="lead"><b>Fungsi</b> (pemetaan) dari himpunan A ke himpunan B adalah relasi yang memasangkan <b>setiap</b> anggota A dengan <b>tepat satu</b> anggota B.</p><p class="formula">f : A → B</p><p>Dibaca: f memetakan A ke B.</p>' },
          { n: 'Boleh dan tidak', h: '<p><b>Boleh:</b> dua anggota A menuju anggota B yang sama. Boleh juga ada anggota B yang tidak mendapat panah.</p><p><b>Tidak boleh:</b> anggota A yang tidak punya panah, atau anggota A yang punya dua panah atau lebih.</p><p class="soft">Yang diperiksa selalu anggota A.</p>' },
          { n: 'Fungsi dan relasi', h: '<p class="lead">Setiap fungsi adalah relasi. Tidak setiap relasi adalah fungsi.</p><p>Fungsi adalah relasi yang memenuhi syarat tambahan. Seperti setiap santri kelas VIII adalah santri, tetapi tidak setiap santri adalah santri kelas VIII.</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Memeriksa anggota B.</b> Anggota B boleh mendapat banyak panah.</li><li><b>Mengabaikan anggota A tanpa panah.</b> Satu anggota tanpa pasangan sudah membuatnya bukan fungsi.</li><li><b>Mengira arah tidak penting.</b> Santri ke kamar fungsi; kamar ke santri bukan.</li></ul>' }],
    catatan: 'Tab Fungsi dan relasi menjawab pertanyaan "Ayo Berpikir Kritis" Tasya dan Rosi di buku siswa halaman 166.' },

  { tipe: 'kelompokkan', id: 'kelompok1', waktu: 6, n: 'Nirokke', p: 1, label: 'Fungsi atau bukan?', judul: 'Fungsi atau bukan fungsi?', wadah: ['Fungsi', 'Bukan fungsi'],
    soal: 'Untuk setiap kartu, periksa anggota daerah asalnya: apakah <b>setiap</b> anggota punya <b>tepat satu</b> pasangan?',
    kartu: [{ t: 'Setiap santri → nomor induk santrinya', w: 0, a: 'Setiap santri punya tepat satu nomor induk.' }, { t: 'Setiap kamar → santri penghuninya', w: 1, a: 'Satu kamar dihuni beberapa santri.' }, { t: 'Setiap bilangan asli → kuadratnya', w: 0, a: 'Setiap bilangan punya tepat satu kuadrat.' }, { t: 'Setiap santri → saudara kandungnya', w: 1, a: 'Ada yang punya banyak saudara, ada yang tidak punya.' }, { t: 'Setiap santri → tanggal lahirnya', w: 0, a: 'Dua santri boleh lahir di tanggal yang sama. Itu tetap fungsi.' }, { t: 'Setiap guru → mapel yang diajarkannya', w: 1, a: 'Ada guru yang mengajar lebih dari satu mapel.' }, { t: 'Setiap hari → hari sesudahnya', w: 0, a: 'Senin ke Selasa, Selasa ke Rabu, dan seterusnya: tepat satu.' }, { t: 'Setiap bilangan asli → faktornya', w: 1, a: 'Kebanyakan bilangan punya lebih dari satu faktor.' }],
    catatan: 'Tangan kanan untuk fungsi, tangan kiri untuk bukan. Kartu guru dan mapel bisa diperagakan: Pak Hazz mengajar Matematika dan Informatika.' },

  { tipe: 'langkah', id: 'contoh1', waktu: 8, n: 'Nirokke', p: 1, label: 'Contoh', judul: 'Apakah relasi "satu lebihnya dari" ini fungsi?',
    soal: 'P = {3, 4, 5, 6, 7}, Q = {4, 5, 7, 9}. Relasi dari P ke Q <b>"satu lebihnya dari"</b>. Fungsi atau bukan?',
    langkah: [['Uji 3 dan 4', '3 satu lebihnya dari 2, dan 4 satu lebihnya dari 3. Angka 2 dan 3 tidak ada di Q.'], ['Uji 5 dan 6', '5 → 4 dan 6 → 5.'], ['Uji 7', '7 satu lebihnya dari 6, dan 6 tidak ada di Q.'], ['Simpulkan', 'Angka 3, 4, dan 7 tidak punya pasangan, jadi relasi ini bukan fungsi.']],
    gambar: k => gambarPanah({ A: [3, 4, 5, 6, 7], B: [4, 5, 7, 9], rel: 'satu lebihnya dari' }, k >= 2 ? [[2, 0], [3, 1]] : [], { masalah: new Set([k >= 1 && 0, k >= 1 && 1, k >= 3 && 4].filter(x => x !== false)) }),
    catatan: 'Contoh 4.5 di buku siswa halaman 166. Anggota yang tidak punya pasangan bergaris merah satu per satu.' },

  { tipe: 'penentu', id: 'penentu1', waktu: 5, n: 'Nirokke', p: 1, label: 'Penentu', judul: 'Yang mana fungsi?', tp: ['TP1'], ulang: 'eks1',
    soal: [{ id: 'P-01', tp: 'TP1', soal: 'A = {1, 2, 3}, B = {a, b}. Relasi mana yang merupakan fungsi dari A ke B?', kunci: 0, alasan: 'Setiap anggota 1, 2, 3 punya tepat satu pasangan. 1 dan 2 sama-sama ke a, dan itu boleh.',
             opsi: [{ t: '{(1, a), (2, a), (3, b)}' }, { t: '{(1, a), (1, b), (2, a), (3, b)}', s: '1 punya dua pasangan. Setiap anggota A hanya boleh tepat satu.' }, { t: '{(1, a), (2, b)}', s: '3 belum punya pasangan. Setiap anggota A harus punya pasangan.' }, { t: '{(a, 1), (b, 2), (a, 3)}', s: 'Pasangannya dimulai dari anggota B. Pasangan dari A ke B dimulai dari anggota A.' }] },
           { id: 'P-02', tp: 'TP1', soal: 'Pada diagram panah sebuah relasi dari A ke B, satu anggota B mendapat tiga panah. Relasi itu …', kunci: 0, alasan: 'Anggota B boleh mendapat banyak panah. Yang menentukan adalah anggota A.',
             opsi: [{ t: 'bisa saja fungsi' }, { t: 'pasti bukan fungsi', s: 'Yang diperiksa anggota A. Anggota B boleh mendapat banyak panah.' }, { t: 'pasti fungsi', s: 'Masih harus diperiksa: apakah setiap anggota A punya tepat satu panah.' }, { t: 'bukan relasi', s: 'Tetap relasi. Pertanyaannya fungsi atau bukan.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur1', waktu: 9, n: 'Nirokke', p: 1, label: 'Latihan bertingkat', judul: 'Isi gelasmu dari tempatmu sekarang', durasi: 420, banyak: [2, 2, 1], tag: 'fs', soal: 'Kerjakan soal di tingkatmu. <b>Gambar panahnya</b> bila perlu.', tugas: JALUR_TUGAS, catatan: '7 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket1', waktu: 5, n: 'Tiket', p: 1, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP1', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: '{(1, a), (2, b), (2, c)} dari A = {1, 2} ke B = {a, b, c}. Fungsi atau bukan? Beri alasan.', j: 'Bukan, karena 2 punya dua pasangan.' }, { t: 'Buat satu fungsi dari A = {1, 2, 3} ke B = {x, y}.', j: 'Contoh: {(1, x), (2, x), (3, y)}' }, { t: 'Apakah "setiap santri → kamarnya" fungsi? Bagaimana dengan "setiap kamar → penghuninya"?', j: 'Yang pertama fungsi, yang kedua bukan.' }], catatan: TIKET_CAT },

  /* ===== PERTEMUAN 2: MENGENALI FUNGSI DARI TIGA SAJIAN ===== */
  { tipe: 'ingat', id: 'ingat2', waktu: 5, n: 'Ingat', p: 2, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: [],
    soal: [{ t: 'Apa syarat sebuah relasi disebut fungsi?', j: 'Setiap anggota daerah asal punya tepat satu pasangan.' }, { t: 'Bolehkah dua anggota A menuju anggota B yang sama?', j: 'Boleh.' }, { t: '{(1, 4), (2, 4), (3, 5)} dari {1, 2, 3}. Fungsi atau bukan?', j: 'Fungsi.' }, { t: 'Soal lama: A = {2, 3}, B = {4, 6, 9}. Tulis pasangan relasi "faktor dari".', j: '{(2, 4), (2, 6), (3, 6), (3, 9)}' }],
    catatan: 'Buku ditutup, 3 menit menulis, 2 menit mencocokkan.' },

  { tipe: 'relasi', id: 'eks2', waktu: 12, n: 'Niteni', p: 2, label: 'Eksplorasi', judul: 'Perbaiki supaya menjadi fungsi', wajah: ['panah', 'titik'], fungsi: true,
    soal: [{ n: 'Ekskul', A: ['Aisya', 'Dina', 'Fitri', 'Hana'], B: ['Hadrah', 'Kaligrafi', 'Pramuka'], rel: 'mengikuti', tujuan: 'fungsi', awal: [[0, 0], [0, 2], [1, 1], [3, 0], [3, 1]], P: [[0, 0], [1, 1], [2, 2], [3, 1]], t: 'Setiap santri cukup memilih <b>satu</b> ekskul. Ubah panahnya sesedikit mungkin.', a: 'Jawaban bisa berbeda: setiap santri cukup punya satu panah.' },
           { n: 'Garis tegak', A: [1, 2, 3, 4], B: [1, 2, 3, 4, 5, 6], rel: 'dipasangkan dengan', tujuan: 'fungsi', awal: [[0, 1], [0, 3], [1, 2], [3, 5]], P: [[0, 1], [1, 2], [2, 3], [3, 5]], t: 'Pakai titik atau panah. Garis tegak merah menandai anggota yang bermasalah.', a: 'Setiap garis tegak berisi tepat satu titik.' },
           { n: 'Tetap ikut aturan', A: [2, 3, 5], B: [4, 6, 9, 10, 15], rel: 'faktor dari', P: (a, b) => b % a === 0, tujuan: 'fungsi', taat: true, awal: [[0, 0], [0, 1], [0, 3], [1, 1], [1, 2], [1, 4], [2, 3], [2, 4]], contoh: [[0, 0], [1, 2], [2, 3]], t: 'Sisakan satu panah untuk tiap anggota A, tetap menurut aturan "faktor dari".', a: 'Contoh: 2 → 4, 3 → 9, 5 → 10. Ada pilihan lain yang juga benar.' }],
    catatan: 'Jawabannya tidak tunggal: tombol Periksa hanya memeriksa syarat fungsi (dan aturan relasi pada soal 3). Pancing: berapa paling sedikit panah yang harus diubah? Pada soal 2, minta murid menutup diagram panah dan memakai diagram Cartesius saja.' },

  { tipe: 'konsep', id: 'konsep2', waktu: 7, n: 'Niteni', p: 2, label: 'Konsep', judul: 'Mengenali fungsi dari tiga sajian',
    tab: [{ n: 'Diagram panah', h: '<p class="lead">Setiap anggota A tepat <b>satu panah keluar</b>.</p><p>Hitung panah yang berangkat dari tiap anggota A. Panah yang datang ke B tidak dihitung.</p>' },
          { n: 'Himpunan pasangan', h: '<p class="lead">Setiap anggota A muncul <b>tepat sekali</b> sebagai angka pertama.</p><p class="formula">{(1, a), (2, a), (3, b)} &nbsp;fungsi</p><p class="formula">{(1, a), (1, b), (3, b)} &nbsp;bukan</p><p class="soft">Pada contoh kedua, 1 muncul dua kali dan 2 tidak muncul.</p>' },
          { n: 'Diagram Cartesius', h: '<p class="lead">Di atas setiap anggota A ada <b>tepat satu titik</b>.</p><p>Bayangkan garis tegak di atas tiap anggota A. Garis yang memuat dua titik, atau tidak memuat titik sama sekali, berarti bukan fungsi.</p>' },
          { n: 'Domain, kodomain, range', h: '<p>Pada f : A → B, <b>domain</b> = A dan <b>kodomain</b> = B.</p><p><b>Range</b> adalah anggota B yang mendapat pasangan. Range selalu bagian dari kodomain, dan boleh lebih kecil.</p>' }],
    catatan: 'Tiga cara memeriksa, satu syarat yang sama. Minta murid menyebutkan cara mana yang paling cepat untuk tiap sajian.' },

  { tipe: 'langkah', id: 'contoh2', waktu: 8, n: 'Nirokke', p: 2, label: 'Contoh', judul: 'Fungsi, lalu tentukan domain, kodomain, range',
    soal: 'R = {3, 6, 9, 12}, S = {1, 2, 3, 4, 5, 6}. Relasi dari R ke S <b>"tiga kali dari"</b>. Fungsi atau bukan? Bila fungsi, tentukan domain, kodomain, dan range.',
    langkah: [['Cari pasangan tiap anggota R', '3 → 1, 6 → 2, 9 → 3, 12 → 4.'], ['Periksa syaratnya', 'Setiap anggota R punya tepat satu pasangan, jadi relasi ini fungsi.'], ['Domain dan kodomain', 'Domain = {3, 6, 9, 12}, kodomain = {1, 2, 3, 4, 5, 6}.'], ['Range', 'Range = {1, 2, 3, 4}. Angka 5 dan 6 tidak mendapat pasangan, dan itu boleh.']],
    gambar: k => gambarTitik({ A: [3, 6, 9, 12], B: [1, 2, 3, 4, 5, 6], rel: 'tiga kali dari' }, k >= 1 ? [[0, 0], [1, 1], [2, 2], [3, 3]] : []),
    catatan: 'Contoh 4.6 di buku siswa halaman 167, disajikan dengan diagram Cartesius supaya cara "satu titik di atas tiap anggota" terlatih.' },

  { tipe: 'variasi', id: 'variasi2', waktu: 7, n: 'Nirokke', p: 2, label: 'Satu soal diubah-ubah', judul: 'Relasinya berubah sedikit. Masih fungsi?',
    soal: 'Relasi dari A = {1, 2, 3} ke B = {a, b}. Setiap kali hanya <b>satu bagian</b> yang diubah. Tebak dulu, baru periksa.',
    butir: [{ q: '{(1, a), (2, a), (3, b)}', u: 'Soal awal', j: 'Fungsi' }, { q: '{(1, a), (2, a), (3, b), <mark>(3, a)</mark>}', u: 'Satu pasangan ditambah', j: 'Bukan: 3 punya dua pasangan' }, { q: '{(1, a), (2, a)}', u: '(3, b) dihapus', j: 'Bukan: 3 tidak punya pasangan' }, { q: '{(1, a), (2, a)} dari A = <mark>{1, 2}</mark>', u: 'Anggota 3 dibuang dari A', j: 'Fungsi lagi' }, { q: '<mark>{(a, 1), (a, 2), (b, 3)}</mark>', u: 'Semua pasangan dibalik, dari B ke A', j: 'Bukan: a punya dua pasangan' }],
    tetap: 'cara memeriksanya: lihat setiap anggota daerah asal, lalu hitung pasangannya. Harus tepat satu.',
    catatan: 'Baris 3 dan 4 menunjukkan bahwa fungsi atau bukan bergantung juga pada daerah asalnya.' },

  { tipe: 'tinjau', id: 'tinjau2', waktu: 6, n: 'Nirokke', p: 2, label: 'Buku salah', judul: 'Di baris mana jawabannya mulai salah?',
    kasus: { soal: 'Seorang murid memeriksa R = {(1, a), (2, b), (3, a)} dari A = {1, 2, 3} ke B = {a, b, c}.', s: 'R = {(1, a), (2, b), (3, a)}', baris: ['Anggota 1, 2, dan 3 masing-masing punya satu pasangan.', 'Anggota a di B mendapat dua panah, dari 1 dan dari 3.', 'Karena a mendapat dua panah, R bukan fungsi.'], salah: 2, sebab: 'Yang diperiksa hanya anggota daerah asal A. Anggota B boleh mendapat lebih dari satu panah, jadi R <b>adalah fungsi</b>.', singkat: 'yang diperiksa anggota B', benar: 'R fungsi, range {a, b}' },
    catatan: 'Baris 1 dan 2 benar; kesalahannya baru muncul pada kesimpulan. Minta murid menulis satu kesalahannya sendiri dengan empat baris yang sama.' },

  { tipe: 'benar-salah', id: 'bs2', waktu: 4, n: 'Nirokke', p: 2, label: 'Kuis cepat', judul: 'Benar atau salah?',
    pernyataan: [{ t: 'Setiap fungsi adalah relasi.', j: true, a: 'Fungsi adalah relasi dengan syarat tambahan.' }, { t: 'Setiap relasi adalah fungsi.', j: false, a: 'Relasi santri ke ekskul bukan fungsi.' }, { t: 'Pada fungsi, anggota kodomain boleh tidak punya pasangan.', j: true, a: 'Yang wajib punya tepat satu pasangan hanya anggota domain.' }, { t: 'Range sebuah fungsi selalu sama dengan kodomainnya.', j: false, a: 'Range hanya anggota kodomain yang mendapat pasangan.' }],
    catatan: 'Murid menjawab dulu di buku, baru ketuk jawaban.' },

  { tipe: 'penentu', id: 'penentu2', waktu: 6, n: 'Nirokke', p: 2, label: 'Penentu', judul: 'Dari titik dan pasangan', tp: ['TP1', 'TP2'], ulang: 'eks2',
    soal: [{ id: 'P-03', tp: 'TP1', soal: 'Diagram Cartesius relasi dari A = {1, 2, 3} memuat titik (1, 2), (2, 2), (2, 4), dan (3, 1). Relasi itu …', kunci: 0, alasan: 'Di atas angka 2 ada dua titik, jadi 2 punya dua pasangan.',
             opsi: [{ t: 'bukan fungsi, karena di atas angka 2 ada dua titik' }, { t: 'fungsi, karena semua anggota A punya titik', s: 'Semua memang punya titik, tetapi angka 2 punya dua.' }, { t: 'bukan fungsi, karena angka 2 di B dipakai dua kali', s: 'Anggota B boleh dipakai berkali-kali.' }, { t: 'fungsi, karena banyak titiknya empat', s: 'Banyak titik tidak menentukan. Lihat setiap anggota A.' }] },
           { id: 'P-04', tp: 'TP2', soal: 'f = {(1, 5), (2, 7), (3, 5)} adalah fungsi dari A = {1, 2, 3} ke B = {5, 6, 7, 8}. Range f adalah …', kunci: 0, alasan: 'Range adalah anggota B yang mendapat pasangan, ditulis sekali saja.',
             opsi: [{ t: '{5, 7}' }, { t: '{5, 6, 7, 8}', s: 'Itu kodomain.' }, { t: '{1, 2, 3}', s: 'Itu domain.' }, { t: '{5, 7, 5}', s: 'Anggota yang sama cukup ditulis sekali.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur2', waktu: 10, n: 'Nirokke', p: 2, label: 'Latihan bertingkat', judul: 'Lanjutkan isi gelasmu', durasi: 480, banyak: [2, 2, 1], tag: 'drr', soal: 'Kerjakan soal di tingkatmu. <b>Tulis pasangannya dulu</b>, baru tentukan range-nya.', tugas: JALUR_TUGAS, catatan: '8 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket2', waktu: 5, n: 'Tiket', p: 2, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP2', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: '{(2, 1), (3, 1), (4, 2)} dari A = {2, 3, 4} ke B = {1, 2, 3}. Fungsi atau bukan? Tentukan range-nya.', j: 'Fungsi, range {1, 2}' }, { t: 'Diagram Cartesius memuat (1, 3), (2, 3), (3, 1), dan (3, 2). Fungsi atau bukan?', j: 'Bukan, di atas angka 3 ada dua titik.' }, { t: 'Mengapa range bisa lebih kecil daripada kodomain?', j: 'Karena anggota kodomain boleh tidak mendapat pasangan.' }], catatan: TIKET_CAT },

  /* ===== PERTEMUAN 3: BANYAK FUNGSI YANG MUNGKIN ===== */
  { tipe: 'ingat', id: 'ingat3', waktu: 5, n: 'Ingat', p: 3, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP1'],
    soal: [{ t: '{(p, 1), (q, 2), (r, 2)} dari {p, q, r}. Fungsi atau bukan? Sebutkan range-nya.', j: 'Fungsi, range {1, 2}' }, { t: 'Pada diagram Cartesius, bagaimana mengenali relasi yang bukan fungsi?', j: 'Ada anggota A yang di atasnya terdapat dua titik atau lebih, atau tidak ada titik.' }, { t: 'Apa beda domain dan kodomain?', j: 'Domain: himpunan asal. Kodomain: himpunan kawan.' }, { t: 'Soal lama: selesaikan 5x − 7 = 2x + 8.', j: 'x = 5' }],
    catatan: 'Buku ditutup, 3 menit menulis, 2 menit mencocokkan.' },

  { tipe: 'relasi', id: 'eks3', waktu: 14, n: 'Niteni', p: 3, label: 'Eksplorasi', judul: 'Ada berapa fungsi yang mungkin?', wajah: ['panah'], fungsi: true,
    soal: [{ n: '{p, q} ke {1, 2}', A: ['p', 'q'], B: [1, 2], rel: 'f', P: [], koleksi: true, t: 'Buat satu fungsi, tekan Periksa untuk menyimpannya, lalu cari fungsi lain yang berbeda. Berapa banyak semuanya?', a: 'Ada 4 fungsi: setiap anggota A punya 2 pilihan, jadi 2 × 2 = 4.' },
           { n: '{p, q} ke {1, 2, 3}', A: ['p', 'q'], B: [1, 2, 3], rel: 'f', P: [], koleksi: true, t: 'Anggota B ditambah satu. Tebak dulu banyaknya, baru cari.', a: 'Ada 9 fungsi: 3 × 3 = 9.' },
           { n: '{p, q, r} ke {1, 2}', A: ['p', 'q', 'r'], B: [1, 2], rel: 'f', P: [], koleksi: true, t: 'Sekarang A yang bertambah. Apakah banyaknya sama dengan soal 2?', a: 'Ada 8 fungsi: 2 × 2 × 2 = 8. Tidak sama dengan 9, jadi n(A) dan n(B) tidak boleh ditukar.' }],
    catatan: 'Fungsi yang sama tidak tersimpan dua kali. Bagi kelas dalam kelompok; tiap kelompok mencari di buku, lalu satu wakil maju memasukkan fungsi yang belum ada. Jangan beri rumusnya dulu: biarkan murid menebak pola dari 4, 9, dan 8. Bila waktu mepet, soal 2 boleh dibuka jawabannya.' },

  { tipe: 'konsep', id: 'konsep3', waktu: 7, n: 'Niteni', p: 3, label: 'Konsep', judul: 'Menghitung banyak fungsi',
    tab: [{ n: 'Aturan', h: '<p class="lead">Banyak fungsi dari A ke B:</p><p class="formula">n(B)<sup>n(A)</sup></p><p>Contoh: n(A) = 3 dan n(B) = 2, jadi ada 2<sup>3</sup> = 8 fungsi.</p>' },
          { n: 'Mengapa', h: '<p class="lead">Setiap anggota A memilih tepat satu pasangan dari n(B) pilihan.</p><p>Pilihan anggota pertama tidak memengaruhi anggota lain, jadi banyak pilihan dikalikan: n(B) × n(B) × … sebanyak n(A) kali.</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Pangkatnya tertukar.</b> Dari A ke B: n(B) pangkat n(A). Dari B ke A: n(A) pangkat n(B).</li><li><b>Mengalikan n(A) × n(B).</b> Itu banyak pasangan yang mungkin, bukan banyak fungsi.</li><li><b>Melupakan fungsi yang semua panahnya ke satu anggota.</b> Itu tetap fungsi.</li></ul>' }],
    catatan: 'Hubungkan dengan hasil eksplorasi: 4 = 2², 9 = 3², 8 = 2³. Sesuai Tabel 4.5 di buku siswa halaman 170.' },

  { tipe: 'langkah', id: 'contoh3', waktu: 7, n: 'Nirokke', p: 3, label: 'Contoh', judul: 'Menghitung banyak fungsi',
    soal: 'A = {a, b, c}, B = {1, 2, 3, 4}. Ada berapa fungsi dari A ke B? Dari B ke A?',
    langkah: [['Hitung anggotanya', 'n(A) = 3, n(B) = 4.'], ['Dari A ke B', 'Anggota a, b, c masing-masing punya 4 pilihan: 4 × 4 × 4 = 4³ = 64.'], ['Dari B ke A', 'Anggota 1, 2, 3, 4 masing-masing punya 3 pilihan: 3 × 3 × 3 × 3 = 3⁴ = 81.'], ['Bandingkan', '64 tidak sama dengan 81. Arah fungsi menentukan banyaknya.']],
    gambar: k => `<div style="display:grid;gap:.6em;align-content:center;height:100%;font:800 1.9em/1.3 var(--fd);text-align:center">${k >= 1 ? '<p>n(A) = 3 &nbsp; n(B) = 4</p>' : '<p class="soft">A = {a, b, c} &nbsp; B = {1, 2, 3, 4}</p>'}${k >= 2 ? '<p style="color:var(--acc)">A → B: 4 × 4 × 4 = 64</p>' : ''}${k >= 3 ? '<p style="color:var(--acc)">B → A: 3 × 3 × 3 × 3 = 81</p>' : ''}${k >= 4 ? '<p style="color:var(--ok)">64 ≠ 81</p>' : ''}</div>`,
    catatan: 'Sebelum langkah 2 dibuka, minta murid menebak dengan kartu: lebih banyak dari A ke B, atau dari B ke A?' },

  { tipe: 'lengkapi', id: 'lengkapi3', waktu: 9, n: 'Nirokke', p: 3, label: 'Lengkapi langkah', judul: 'Bantuannya makin sedikit. Langkahmu makin banyak.',
    tahap: [{ n: 'Tinggal satu', kosong: 1, soal: 'A = {a, b, c}, B = {1, 2}. Berapa banyak fungsi dari A ke B?', baris: [['a punya 2 pilihan', 'boleh 1 atau 2'], ['b punya 2 pilihan', 'tidak bergantung pada a'], ['c punya 2 pilihan', 'tidak bergantung pada a dan b'], ['2 × 2 × 2 = 8', 'dikalikan']], tanya: 'mengapa dikalikan, bukan dijumlahkan?' },
            { n: 'Tinggal dua', kosong: 2, soal: 'A = {p, q}, B = {1, 2, 3, 4, 5}. Berapa banyak fungsi dari A ke B?', baris: [['n(A) = 2, n(B) = 5', 'hitung anggotanya'], ['p: 5 pilihan, q: 5 pilihan', 'setiap anggota A memilih satu'], ['5 × 5 = 25', 'dikalikan'], ['5² = 25', 'n(B) pangkat n(A)']], tanya: 'berapa banyaknya kalau arahnya dari B ke A?' },
            { n: 'Sendiri', kosong: 4, soal: 'A = himpunan huruf pada kata "ADA", B = {1, 2, 3}. Berapa banyak fungsi dari A ke B?', baris: [['A = {A, D}, jadi n(A) = 2', 'huruf yang sama ditulis sekali'], ['n(B) = 3', 'hitung anggota B'], ['setiap huruf memilih satu dari 3', 'pilihannya tidak saling bergantung'], ['3² = 9', 'n(B) pangkat n(A)']], tanya: 'mengapa huruf A hanya dihitung sekali?' }],
    catatan: 'Murid menulis dulu di buku, baru baris dibuka. Tahap 3 memadukan materi himpunan.' },

  { tipe: 'pasangkan', id: 'pasang3', waktu: 4, n: 'Nirokke', p: 3, label: 'Aktivitas', judul: 'Pasangkan dengan banyak fungsinya', instruksi: 'Ketuk satu kartu di kiri, lalu banyak fungsi dari A ke B di kanan.',
    pasangan: [{ k: 'n(A) = 2, n(B) = 3', r: '9' }, { k: 'n(A) = 3, n(B) = 2', r: '8' }, { k: 'n(A) = 1, n(B) = 5', r: '5' }, { k: 'n(A) = 4, n(B) = 1', r: '1' }],
    catatan: 'Kartu terakhir: bila B hanya punya satu anggota, semua panah menuju anggota itu, jadi hanya ada satu fungsi.' },

  { tipe: 'benar-salah', id: 'bs3', waktu: 4, n: 'Nirokke', p: 3, label: 'Kuis cepat', judul: 'Benar atau salah?',
    pernyataan: [{ t: 'Banyak fungsi dari A ke B selalu sama dengan banyak fungsi dari B ke A.', j: false, a: 'n(A) = 3, n(B) = 2: 2³ = 8, sedangkan 3² = 9.' }, { t: 'Bila n(B) = 1, hanya ada satu fungsi dari A ke B.', j: true, a: '1 pangkat berapa pun hasilnya 1.' }, { t: 'n(A) = 2 dan n(B) = 4: ada 8 fungsi dari A ke B.', j: false, a: '4² = 16. Angka 8 muncul bila n(A) dan n(B) dikalikan.' }, { t: 'Fungsi yang semua anggota A-nya menuju anggota B yang sama tetap dihitung.', j: true, a: 'Setiap anggota A punya tepat satu pasangan, jadi tetap fungsi.' }],
    catatan: 'Murid menjawab dulu di buku, baru ketuk jawaban.' },

  { tipe: 'penentu', id: 'penentu3', waktu: 5, n: 'Nirokke', p: 3, label: 'Penentu', judul: 'Berapa banyak fungsinya?', tp: ['TP2'], ulang: 'eks3',
    soal: [{ id: 'P-05', tp: 'TP2', soal: 'n(A) = 3 dan n(B) = 2. Banyak fungsi dari A ke B adalah …', kunci: 0, alasan: 'Setiap anggota A memilih satu dari 2 pilihan: 2 × 2 × 2 = 8.',
             opsi: [{ t: '8' }, { t: '9', s: 'Pangkatnya tertukar: 3² adalah banyak fungsi dari B ke A.' }, { t: '6', s: 'n(A) dan n(B) dikalikan. Banyak pilihan tiap anggota A yang dikalikan.' }, { t: '5', s: 'n(A) dan n(B) dijumlahkan.' }] },
           { id: 'P-06', tp: 'TP2', soal: 'A = {p, q}, B = {1, 2, 3}. Banyak fungsi dari B ke A adalah …', kunci: 0, alasan: 'Arahnya dari B ke A: setiap anggota B memilih satu dari 2 pilihan, 2³ = 8.',
             opsi: [{ t: '8' }, { t: '9', s: 'Itu dari A ke B. Arah fungsinya dari B ke A.' }, { t: '6', s: 'n(A) dan n(B) dikalikan.' }, { t: '5', s: 'n(A) dan n(B) dijumlahkan.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur3', waktu: 10, n: 'Nirokke', p: 3, label: 'Latihan bertingkat', judul: 'Lanjutkan isi gelasmu', durasi: 480, banyak: [3, 2, 2], tag: 'banyak', soal: 'Kerjakan soal di tingkatmu. <b>Tulis n(A) dan n(B)</b> lebih dulu.', tugas: JALUR_TUGAS, catatan: '8 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket3', waktu: 5, n: 'Tiket', p: 3, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP2', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'n(A) = 2 dan n(B) = 6. Berapa banyak fungsi dari A ke B?', j: '6² = 36' }, { t: 'A = {1, 2, 3}, B = {x}. Ada berapa fungsi dari A ke B? Tuliskan.', j: 'Satu, yaitu {(1, x), (2, x), (3, x)}' }, { t: 'Banyak fungsi dari A ke B adalah 27 dan n(A) = 3. Berapa n(B)?', j: '3, karena 3³ = 27' }], catatan: TIKET_CAT },

  /* ===== PERTEMUAN 4: LIMA CARA MENYAJIKAN FUNGSI ===== */
  { tipe: 'ingat', id: 'ingat4', waktu: 5, n: 'Ingat', p: 4, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP1', 'TP2'],
    soal: [{ t: 'n(A) = 2 dan n(B) = 3. Ada berapa fungsi dari A ke B?', j: '9' }, { t: 'Tulis satu fungsi dari {1, 2} ke {a, b} yang range-nya hanya satu anggota.', j: '{(1, a), (2, a)} atau {(1, b), (2, b)}' }, { t: '{(1, 2), (2, 4), (3, 6)}. Apa aturan pasangannya?', j: 'Angka kedua dua kali angka pertama.' }, { t: 'Soal lama: titik (3, 5). Ke kanan berapa, ke atas berapa?', j: '3 ke kanan, 5 ke atas' }],
    catatan: 'Nomor 3 menyiapkan rumus fungsi.' },

  { tipe: 'mesin', id: 'mesin', waktu: 12, n: 'Niteni', p: 4, label: 'Eksplorasi', judul: 'Mesin fungsi: tebak aturannya',
    soal: 'Aturan mesin disembunyikan. Masukkan beberapa nilai x, amati hasilnya di tabel, lalu <b>tulis tebakan aturannya</b> di buku.',
    tingkat: [['Mudah: x + b', () => ({ a: 1, b: R(1, 9) })], ['Sedang: a·x', () => ({ a: R(2, 6), b: 0 })], ['Menantang: a·x + b', () => ({ a: R(2, 5), b: P([-3, -2, -1, 1, 2, 3, 4, 5, 6, 7]) })]],
    catatan: 'Mulai dari tingkat Mudah. Masukkan x secara urut (1, 2, 3) dulu, lalu acak. Setiap regu menulis tebakan rumus di buku sebelum aturan dibuka; regu yang benar dan bisa menjelaskan caranya mendapat poin. Pancing: bila x naik satu, f(x) naik berapa?' },

  { tipe: 'konsep', id: 'konsep4', waktu: 7, n: 'Niteni', p: 4, label: 'Konsep', judul: 'Lima cara menyajikan fungsi',
    tab: [{ n: 'Lima cara', h: '<p>Fungsi "dua kali" dari P = {1, 2, 3, 4, 5}:</p><ol><li><b>Diagram panah:</b> 1 → 2, 2 → 4, dan seterusnya.</li><li><b>Himpunan pasangan:</b> {(1, 2), (2, 4), (3, 6), (4, 8), (5, 10)}.</li><li><b>Rumus:</b> f(x) = 2x.</li><li><b>Tabel:</b> baris x dan baris f(x).</li><li><b>Grafik:</b> titik-titik pada bidang Cartesius.</li></ol>' },
          { n: 'Notasi', h: '<p class="formula">f : x → 2x &nbsp; atau &nbsp; f(x) = 2x</p><p>Dibaca: f memetakan x ke 2x. <b>f(3) = 6</b> artinya pasangan dari 3 adalah 6, jadi titiknya (3, 6).</p><p class="soft">x disebut variabel bebas, f(x) disebut variabel terikat.</p>' },
          { n: 'Rumus dari tabel', h: '<ol><li>Lihat naiknya f(x) setiap x naik satu. Misalnya naik 3.</li><li>Bandingkan f(x) dengan 3x. Misalnya selalu lebih 1.</li><li>Tulis rumusnya: f(x) = 3x + 1.</li><li>Periksa dengan satu pasangan lain.</li></ol>' },
          { n: 'Salah kaprah', h: '<ul><li><b>f(x) dibaca f dikali x.</b> f adalah nama fungsinya.</li><li><b>3x dibaca angka berdampingan.</b> Untuk x = 4, 3x = 12, bukan 34.</li><li><b>Titik grafik disambung.</b> Bila daerah asalnya hanya bilangan tertentu, grafiknya berupa titik.</li><li><b>Setiap fungsi pasti punya rumus.</b> Fungsi santri ke kamar tidak punya rumus.</li></ul>' }],
    catatan: 'Sesuai buku siswa halaman 176 sampai 180. Tab Salah kaprah poin terakhir menjawab pertanyaan Herman dan Ida di buku.' },

  { tipe: 'langkah', id: 'contoh4', waktu: 8, n: 'Nirokke', p: 4, label: 'Contoh', judul: 'Dari tarif ke rumus fungsi',
    soal: 'Tarif ojek ke terminal: <b>Rp5.000</b> sekali naik, ditambah <b>Rp2.000</b> tiap kilometer. Tentukan rumus fungsinya, lalu tarif untuk 8 km.',
    langkah: [['Hitung beberapa jarak', '1 km: Rp7.000. 2 km: Rp9.000. 3 km: Rp11.000.'], ['Cari polanya', 'Setiap tambah 1 km, tarif naik Rp2.000. Rp5.000 selalu ada.'], ['Tulis rumusnya', 'f(x) = 2.000x + 5.000, dengan x jarak dalam kilometer.'], ['Pakai rumusnya', runtut('f(8) = 2.000 × 8 + 5.000 = 16.000 + 5.000 = 21.000') + '<br>Tarifnya Rp21.000.'], ['Periksa', runtut('f(3) = 2.000 × 3 + 5.000 = 6.000 + 5.000 = 11.000') + '<br>Sama dengan langkah pertama.']],
    gambar: k => `<div style="display:grid;gap:.8em;align-content:center;height:100%;text-align:center">${tabelF([1, 2, 3, 8], ['7.000', '9.000', '11.000', '21.000'], k >= 4 ? 4 : k >= 1 ? 3 : 0)}<p style="font:800 1.7em/1.3 var(--fd);color:var(--acc);min-height:1.3em">${k >= 2 ? '+2.000 setiap 1 km' : ''}</p><p class="formula" style="min-height:1.4em">${k >= 3 ? 'f(x) = 2.000x + 5.000' : ''}</p></div>`,
    catatan: 'Tarif hanya ilustrasi; buku siswa memakai tarif taksi (halaman 175). Minta murid menghitung 1 km dan 2 km sendiri sebelum langkah 1 dibuka.' },

  { tipe: 'penentu', id: 'penentu4', waktu: 5, n: 'Nirokke', p: 4, label: 'Penentu', judul: 'Rumus dan nilainya', tp: ['TP3'], ulang: 'mesin',
    soal: [{ id: 'P-07', tp: 'TP3', soal: 'f(x) = 3x − 2. Nilai f(4) adalah …', kunci: 0, alasan: runtut('f(4) = 3 × 4 − 2 = 12 − 2 = 10'),
             opsi: [{ t: '10' }, { t: '14', s: 'Tanda − dibaca +.' }, { t: '6', s: 'Dihitung 3 × (4 − 2). Kalikan dulu, baru kurangi.' }, { t: '32', s: '3x dibaca 34. Artinya 3 kali x.' }] },
           { id: 'P-08', tp: 'TP3', soal: 'Tabel: x = 1, 2, 3, 4 dan f(x) = 4, 7, 10, 13. Rumus fungsinya adalah …', kunci: 0, alasan: 'Naik 3 setiap x naik 1, dan selalu 1 lebihnya dari 3x.',
             opsi: [{ t: 'f(x) = 3x + 1' }, { t: 'f(x) = x + 3', s: 'Hanya cocok untuk x = 1. Periksa pasangan lain.' }, { t: 'f(x) = 3x', s: 'Naiknya 3 sudah benar, tetapi masih ada tambahan 1.' }, { t: 'f(x) = 4x', s: 'Hanya cocok untuk x = 1.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur4', waktu: 8, n: 'Nirokke', p: 4, label: 'Latihan bertingkat', judul: 'Lanjutkan isi gelasmu', durasi: 360, banyak: [3, 2, 2], tag: 'rumus', soal: 'Kerjakan soal di tingkatmu. <b>Ganti x dengan angkanya</b>, lalu hitung.', tugas: JALUR_TUGAS, catatan: '6 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'juara', id: 'juara', waktu: 8, n: 'Nambahi', p: 4, label: 'Soal juara', judul: 'Pilih satu soal, pikirkan sampai tuntas', durasi: 360,
    aturan: 'Enam menit. Empat menit pertama tanpa petunjuk. Tulis yang sudah dicoba, termasuk yang gagal.',
    soal: [{ id: 'J-01', tp: 'TP3', judul: 'Dua tempat cuci', t: 'Tempat cuci A menarik biaya f(x) = 4.000x + 2.000 dan tempat B g(x) = 5.000x, dengan x berat cucian dalam kg.<br><br><b>a.</b> Untuk berapa kg biayanya sama?<br><b>b.</b> Untuk 5 kg, mana yang lebih murah, dan berapa selisihnya?<br><b>c.</b> Kapan sebaiknya memilih B?', petunjuk: ['Biaya sama berarti f(x) = g(x).', 'Untuk bagian c, coba x = 1 dan bandingkan.'],
             jawab: '<b>a.</b> 4.000x + 2.000 = 5.000x, jadi x = 2 kg. <b>b.</b> A: Rp22.000, B: Rp25.000. A lebih murah Rp3.000. <b>c.</b> B lebih murah bila cucian kurang dari 2 kg.' },
           { id: 'J-02', tp: 'TP3', judul: 'Apakah selalu ada rumus?', t: 'Herman berkata setiap fungsi pasti bisa ditulis rumusnya. Ida berkata tidak semua fungsi punya rumus.<br><br><b>a.</b> Siapa yang benar? Beri satu contoh fungsi yang mendukung jawabanmu.<br><b>b.</b> Buat satu fungsi dari A = {1, 2, 3} ke B = {2, 4, 6} yang punya rumus, dan satu lagi yang tidak.', petunjuk: ['Ingat fungsi santri ke kamar.', 'Fungsi tanpa rumus cukup ditulis sebagai himpunan pasangan yang acak.'],
             jawab: '<b>a.</b> Ida. Fungsi santri ke kamar tidak punya rumus. <b>b.</b> Dengan rumus: f(x) = 2x, yaitu {(1, 2), (2, 4), (3, 6)}. Tanpa rumus sederhana: {(1, 6), (2, 2), (3, 6)}.' },
           { id: 'J-03', tp: 'TP2', judul: 'Range satu anggota', t: 'A = {1, 2, 3, 4} dan B = {1, 2, 3, …, 10}.<br><br><b>a.</b> Tentukan range fungsi f(x) = 2x + 1 dari A ke B.<br><b>b.</b> Berapa banyak fungsi dari A ke B yang range-nya hanya satu anggota?<br><b>c.</b> Berapa banyak fungsi dari A ke B seluruhnya?', petunjuk: ['Range satu anggota berarti semua panah menuju anggota yang sama.', 'Untuk bagian c, pakai n(B) pangkat n(A).'],
             jawab: '<b>a.</b> {3, 5, 7, 9}. <b>b.</b> 10, satu untuk tiap anggota B. <b>c.</b> 10<sup>4</sup> = 10.000.' }],
    catatan: 'Soal bernalar setingkat seleksi. Tarif hanya ilustrasi. Semua murid mencoba; yang belum selesai menuliskan langkah pertama yang masuk akal. Soal yang tidak terpakai menjadi tugas asrama.' },

  { tipe: 'karya', id: 'karya', waktu: 8, n: 'Nambahi', p: 4, label: 'Karya', judul: 'Pilih bentuk karyamu', durasi: 360,
    soal: 'Tunjukkan pemahamanmu dengan cara yang paling kamu sukai. Kelompok 3 atau 4 santri, cukup setengah halaman buku.',
    pilihan: [
      { t: 'Dua <b>diagram panah</b>: satu fungsi dan satu bukan fungsi.', c: 'Fungsi: 1→a, 2→a, 3→b. Bukan fungsi: 1→a dan 1→b, karena 1 mempunyai dua panah.' },
      { t: '<b>Teka-teki mesin fungsi</b>: tulis tiga pasang masukan dan keluaran, teman menebak rumusnya.', c: '1 menjadi 5, 2 menjadi 7, 3 menjadi 9. Rumusnya f(x) = 2x + 3.' },
      { t: 'Jelaskan <b>mengapa "santri ke nomor kamarnya" termasuk fungsi</b>.', c: 'Setiap santri menempati tepat satu kamar. Dua santri boleh sekamar, tetapi satu santri tidak mempunyai dua kamar.' }],
    catatan: 'Nambahi dan diferensiasi produk: kelompok memilih menggambar, menulis, atau berbicara. Kriterianya sama untuk ketiganya: benar, jelas, ada alasan. 6 menit bekerja, 2 menit bertukar karya dengan kelompok sebelah; yang memilih berbicara menyampaikannya saat bertukar. Ketuk Contoh hanya bila kelompok buntu. Karya yang belum selesai diteruskan di asrama.' },

  { tipe: 'refleksi', id: 'refleksi', waktu: 4, n: 'Tutup', p: 4, label: 'Refleksi', judul: 'Sekarang, seberapa penuh gelasmu?',
    tujuan: [{ t: 'Aku bisa membedakan fungsi dan bukan fungsi.', ulang: 'eks1' }, { t: 'Aku bisa menentukan range dan banyak fungsi yang mungkin.', ulang: 'eks3' }, { t: 'Aku bisa menyajikan fungsi dengan rumus, tabel, dan grafik.', ulang: 'lengkapi4' }],
    tiket: 'Jelaskan kepada temanmu: <b>mengapa relasi kamar ke santri bukan fungsi, padahal santri ke kamar fungsi?</b>',
    contoh: 'Pada santri ke kamar, setiap santri punya tepat satu kamar. Pada kamar ke santri, satu kamar punya beberapa penghuni, jadi ada anggota daerah asal yang punya lebih dari satu pasangan.',
    catatan: 'Penilaian diri 2 menit, penjelasan berpasangan 2 menit.' },

  { tipe: 'ingat', id: 'tiket4', waktu: 4, n: 'Tutup', p: 4, label: 'Tiket keluar', judul: 'Tiga soal penutup materi', hitung: true, tp: 'TP3', durasi: 180, ajakan: 'Kerjakan sendiri di selembar kertas. Hasilnya menentukan apakah kita lanjut ke nilai fungsi.',
    soal: [{ t: 'f(x) = 2x + 3 dengan x ∈ {1, 2, 3}. Tulis himpunan pasangannya.', j: '{(1, 5), (2, 7), (3, 9)}' }, { t: 'Tabel: x = 1, 2, 3 dan f(x) = 6, 11, 16. Tentukan rumusnya.', j: 'f(x) = 5x + 1' }, { t: 'Gambar grafik untuk nomor 1. Seperti apa letak titik-titiknya?', j: 'Tiga titik yang segaris' }],
    catatan: TIKET_CAT + ' Bila 80% ke atas, materi berikutnya adalah nilai fungsi dan grafiknya.' },

  { tipe: 'rekap', waktu: 1, n: 'Tutup', p: 4, label: 'Rekap', judul: 'Hasil belajarmu di materi ini', catatan: 'Tutup dengan rekap. Tandai "Materi ini sudah selesai" saat mengakhiri pertemuan.' },

  /* ===== TAMBAHAN ===== */
  { tipe: 'lengkapi', id: 'lengkapi4', waktu: 0, n: 'Tambahan', p: 0, label: 'Lengkapi langkah', judul: 'Satu fungsi, beberapa cara',
    tahap: [{ n: 'Tinggal satu', kosong: 1, soal: 'f(x) = 3x + 1 dengan x ∈ {1, 2, 3}. Sajikan sebagai himpunan pasangan.', baris: [['f(1) = 3 × 1 + 1 = 4', 'ganti x dengan 1'], ['f(2) = 7', '3 × 2 + 1'], ['f(3) = 10', '3 × 3 + 1'], ['{(1, 4), (2, 7), (3, 10)}', 'pasangan (x, f(x))']], tanya: 'bagaimana grafik dari pasangan-pasangan ini?' },
            { n: 'Tinggal dua', kosong: 2, soal: 'Tabel: x = 1, 2, 3, 4 dan f(x) = 5, 7, 9, 11. Tentukan rumusnya.', baris: [['naik 2 setiap x naik 1', 'jadi ada 2x'], ['2x: 2, 4, 6, 8', 'bandingkan dengan f(x)'], ['f(x) selalu 3 lebihnya', '5 − 2 = 3'], ['f(x) = 2x + 3', 'periksa: f(4) = 11']], tanya: 'apa yang terjadi kalau tabelnya tidak naik dengan jumlah yang sama?' },
            { n: 'Sendiri', kosong: 3, soal: 'f = {(1, 3), (2, 6), (3, 9), (4, 12)}. Tentukan rumusnya, lalu f(10).', baris: [['angka kedua tiga kali angka pertama', 'cek semua pasangan'], ['f(x) = 3x', 'rumus fungsinya'], ['f(10) = 30', 'ganti x dengan 10']], tanya: 'apakah (5, 14) pasangan fungsi ini?' }],
    catatan: 'Murid menulis dulu di buku, baru baris dibuka. Tahap 2 sama dengan langkah "Rumus dari tabel" di slide Konsep.' },

  { tipe: 'kuis', id: 'kuis', waktu: 0, n: 'Tambahan', p: 0, label: 'Kuis', judul: 'Cek pemahamanmu', jumlah: { 1: 2, 2: 2, 3: 1 }, catatan: 'Lima soal acak dari seluruh materi, jadi dipakai sesudah pertemuan 3.' },
  { tipe: 'latihan', id: 'latihan', waktu: 0, n: 'Tambahan', p: 0, label: 'Latihan tambahan', judul: 'Soal selalu baru', levelNama: ['Satu langkah', 'Dua langkah', 'Bernalar'], catatan: 'Soal dibuat acak dengan angka berbeda dari seluruh materi.' }
];

/* BANK SOAL. tag: fs (fungsi atau bukan), drr (domain dan range), banyak (banyak fungsi), rumus. Bentuk butirnya dijelaskan di plsv/isi.js. */
const HRF = ['a', 'b', 'c', 'd'], tulisPr = (P, A, B) => `{${P.map(([i, j]) => `(${A[i]}, ${B[j]})`).join(', ')}}`, rn = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
/* Relasi acak dari A = {1, ..., n} ke B = {a, b, c}. cocok(hit) memeriksa banyak pasangan tiap anggota A. */
function relasiAcak(n, cocok) { let P_, hit, k = 0; do { P_ = []; rn(0, n - 1).forEach(i => { const m = P([0, 1, 1, 1, 2, 2]); acak([0, 1, 2]).slice(0, m).forEach(j => P_.push([i, j])); }); hit = rn(0, n - 1).map(i => P_.filter(p => p[0] === i).length); } while (!cocok(hit) && ++k < 300); P_.sort((p, q) => p[0] - q[0] || p[1] - q[1]); return { P: P_, hit, A: rn(1, n), B: HRF.slice(0, 3) }; }
const fungsiAcak = (n, m) => rn(1, n).map(a => [a, R(1, m)]);
const ATURAN = [['kurang dari', (a, b) => a < b], ['faktor dari', (a, b) => b % a === 0], ['kelipatan dari', (a, b) => a % b === 0], ['satu lebihnya dari', (a, b) => a === b + 1]];
const BANK = [
  { id: 'L1-G1', tag: 'fs', level: 1, tp: 'TP1', kognitif: 'C2', tipe: 'gen', indikator: 'Menemukan anggota domain tanpa pasangan', gen() { const n = R(4, 5), r = relasiAcak(n, h => h.includes(0) && h.filter(x => x === 0).length < n), j = r.hit.filter(x => !x).length;
    return { soal: `R = ${tulisPr(r.P, r.A, r.B)} dari A = {${r.A.join(', ')}} ke B = {a, b, c}. Banyak anggota A yang <b>tidak punya</b> pasangan adalah …`, jawab: j, satuan: '', label: 'banyaknya', salah: [[n - j, 'Itu anggota yang punya pasangan.'], [r.hit.filter(x => x > 1).length, 'Itu anggota yang punya lebih dari satu pasangan.']], petunjuk: ['Lihat angka pertama setiap pasangan.', `Cari angka dari 1 sampai ${n} yang tidak muncul.`], langkah: [`Angka pertama yang muncul: ${[...new Set(r.P.map(p => r.A[p[0]]))].join(', ')}`, `Tidak muncul: ${r.A.filter((_, i) => !r.hit[i]).join(', ')}`, `Banyaknya ${j}, jadi R bukan fungsi`] }; } },
  { id: 'L1-G2', tag: 'fs', level: 1, tp: 'TP1', kognitif: 'C2', tipe: 'gen', indikator: 'Menemukan anggota domain dengan dua pasangan', gen() { const n = R(4, 5), r = relasiAcak(n, h => h.some(x => x > 1)), j = r.hit.filter(x => x > 1).length;
    return { soal: `R = ${tulisPr(r.P, r.A, r.B)} dari A = {${r.A.join(', ')}} ke B = {a, b, c}. Banyak anggota A yang punya <b>lebih dari satu</b> pasangan adalah …`, jawab: j, satuan: '', label: 'banyaknya', salah: [[r.P.length, 'Itu banyak semua pasangan.'], [r.hit.filter(x => x === 1).length, 'Itu anggota yang punya tepat satu pasangan.']], petunjuk: ['Hitung berapa kali tiap angka muncul di depan.', 'Yang muncul dua kali atau lebih yang dihitung.'], langkah: [...r.A.map((a, i) => `${a}: ${r.hit[i]} pasangan`), `Banyaknya ${j}`] }; } },
  { id: 'L2-G1', tag: 'fs', level: 2, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Mengubah relasi menjadi fungsi', gen() { const n = R(4, 5), r = relasiAcak(n, h => h.every(x => x > 0) && h.some(x => x > 1)), j = r.hit.reduce((s, x) => s + x - 1, 0);
    return { soal: `R = ${tulisPr(r.P, r.A, r.B)} dari A = {${r.A.join(', ')}} ke B = {a, b, c}. Paling sedikit berapa pasangan harus <b>dihapus</b> supaya R menjadi fungsi?`, jawab: j, satuan: '', label: 'banyak pasangan', salah: [[r.hit.filter(x => x > 1).length, 'Itu banyak anggota yang bermasalah. Hitung pasangan yang harus dibuang.'], [r.P.length - n + 1, 'Kelebihan satu. Setiap anggota A tetap menyisakan satu pasangan.']], petunjuk: ['Setiap anggota A cukup menyisakan satu pasangan.', 'Anggota dengan 2 pasangan membuang 1.'], langkah: [...r.A.map((a, i) => `${a}: ${r.hit[i]} pasangan, buang ${r.hit[i] - 1}`), `Jumlahnya ${j}`] }; } },
  { id: 'L2-G2', tag: 'fs', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan banyak anggota range', gen() { let f, h; do { f = fungsiAcak(R(4, 6), 6); h = new Set(f.map(p => p[1])).size; } while (h === f.length || h < 2);
    return { soal: `f = {${f.map(p => `(${p[0]}, ${p[1]})`).join(', ')}} adalah fungsi dari A = {1, …, ${f.length}} ke B = {1, 2, 3, 4, 5, 6}. Banyak anggota range f adalah …`, jawab: h, satuan: '', label: 'n(range)', salah: [[f.length, 'Itu banyak anggota domain. Angka kedua yang sama cukup dihitung sekali.'], [6, 'Itu banyak anggota kodomain.']], petunjuk: ['Range adalah kumpulan angka kedua.', 'Angka yang sama ditulis sekali.'], langkah: [`Angka kedua: ${f.map(p => p[1]).join(', ')}`, `Range = {${[...new Set(f.map(p => p[1]))].sort((a, b) => a - b).join(', ')}}`, `Banyaknya ${h}`] }; } },
  { id: 'L3-G1', tag: 'fs', level: 3, tp: 'TP1', kognitif: 'C4', tipe: 'gen', indikator: 'Memeriksa syarat fungsi dari aturan relasi', gen() { let A, B, at, hit, k = 0; do { at = P(ATURAN); A = acak(rn(2, 9)).slice(0, 4).sort((a, b) => a - b); B = acak(rn(1, 12)).slice(0, 4).sort((a, b) => a - b); hit = A.map(a => B.filter(b => at[1](a, b)).length); } while ((hit.every(x => x === 1) || hit.every(x => x !== 1)) && ++k < 300); const j = hit.filter(x => x !== 1).length;
    return { soal: `A = {${A.join(', ')}}, B = {${B.join(', ')}}. Relasi dari A ke B <b>"${at[0]}"</b>. Banyak anggota A yang membuat relasi ini <b>bukan</b> fungsi (tidak punya pasangan atau punya lebih dari satu) adalah …`, jawab: j, satuan: '', label: 'banyaknya', salah: [[4 - j, 'Itu anggota yang memenuhi syarat.'], [hit.filter(x => !x).length || 5, 'Anggota dengan lebih dari satu pasangan juga dihitung.']], petunjuk: ['Cari pasangan tiap anggota A satu per satu.', 'Yang memenuhi syarat hanya yang punya tepat satu pasangan.'], langkah: [...A.map((a, i) => `${a} → ${B.filter(b => at[1](a, b)).join(', ') || 'tidak ada'}`), `Tidak tepat satu: ${j}`] }; } },

  { id: 'L1-G3', tag: 'drr', level: 1, tp: 'TP2', kognitif: 'C2', tipe: 'gen', indikator: 'Membedakan kodomain dan range', gen() { let f, h; do { f = fungsiAcak(R(3, 5), 6); h = new Set(f.map(p => p[1])).size; } while (h > 5);
    return { soal: `f = {${f.map(p => `(${p[0]}, ${p[1]})`).join(', ')}} adalah fungsi ke B = {1, 2, 3, 4, 5, 6}. Banyak anggota B yang <b>tidak</b> masuk range adalah …`, jawab: 6 - h, satuan: '', label: 'banyaknya', salah: [[h, 'Itu banyak anggota range.'], [6 - f.length, 'Angka kedua yang sama hanya dihitung sekali.']], petunjuk: ['Tulis range-nya dulu.', 'Coret anggota B yang ada di range.'], langkah: [`Range = {${[...new Set(f.map(p => p[1]))].sort((a, b) => a - b).join(', ')}}`, `6 − ${h} = ${6 - h}`] }; } },
  { id: 'L1-G4', tag: 'drr', level: 1, tp: 'TP2', kognitif: 'C2', tipe: 'gen', indikator: 'Menentukan anggota range dari aturan', gen() { const k = R(2, 9), A = acak(rn(1, 9)).slice(0, 4).sort((a, b) => a - b), m = Math.max(...A);
    return { soal: `Fungsi f memetakan setiap x ke x + ${k}. Domainnya {${A.join(', ')}}. Anggota terbesar range adalah …`, jawab: m + k, satuan: '', label: 'anggota terbesar', salah: [[m, 'Itu anggota terbesar domain.'], [A[0] + k, 'Itu pasangan dari anggota terkecil.']], petunjuk: ['Pasangan anggota terbesar domain adalah anggota terbesar range.', `Tambahkan ${k} pada ${m}.`], langkah: [`${m} + ${k} = ${m + k}`] }; } },
  { id: 'L2-G3', tag: 'drr', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menjumlahkan anggota range', gen() { const a = R(2, 4), b = R(1, 5), A = acak(rn(1, 6)).slice(0, 3).sort((x, y) => x - y), r = A.map(x => a * x + b), s = r.reduce((x, y) => x + y, 0);
    return { soal: `f : x → ${a}x + ${b} dengan domain {${A.join(', ')}}. Jumlah semua anggota range adalah …`, jawab: s, satuan: '', label: 'jumlah', salah: [[A.reduce((x, y) => x + y, 0), 'Itu jumlah anggota domain.'], [s - 3 * b, `Tambahan ${b} belum dihitung pada setiap anggota.`]], petunjuk: ['Hitung pasangan tiap anggota domain.', 'Jumlahkan hasilnya.'], langkah: [...A.map((x, i) => `f(${x}) = ${r[i]}`), `Jumlah = ${s}`] }; } },
  { id: 'L2-G4', tag: 'drr', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan domain dari range', gen() { const a = R(2, 5), A = acak(rn(1, 8)).slice(0, 3).sort((x, y) => x - y), r = A.map(x => a * x), s = A.reduce((x, y) => x + y, 0);
    return { soal: `Fungsi f : x → ${a}x mempunyai range {${r.join(', ')}}. Jumlah semua anggota domainnya adalah …`, jawab: s, satuan: '', label: 'jumlah', salah: [[r.reduce((x, y) => x + y, 0), 'Itu jumlah anggota range.'], [s * a * a, `Range dikalikan ${a} lagi. Yang benar dibagi ${a}.`]], petunjuk: [`Setiap anggota range adalah ${a} kali anggota domain.`, `Bagi tiap anggota range dengan ${a}.`], langkah: [`Domain = {${A.join(', ')}}`, `Jumlah = ${s}`] }; } },
  { id: 'L3-G2', tag: 'drr', level: 3, tp: 'TP2', kognitif: 'C4', tipe: 'gen', indikator: 'Menentukan domain dari rumus dan range', gen() { const a = R(2, 4), b = P([-3, -1, 1, 2, 3, 5]), A = acak(rn(2, 9)).slice(0, 4).sort((x, y) => x - y), r = A.map(x => a * x + b), s = A.reduce((x, y) => x + y, 0);
    return { soal: `Fungsi f(x) = ${a}x ${b < 0 ? '− ' + -b : '+ ' + b} mempunyai range {${r.join(', ')}}. Jumlah semua anggota domainnya adalah …`, jawab: s, satuan: '', label: 'jumlah', salah: [[r.reduce((x, y) => x + y, 0), 'Itu jumlah anggota range.'], [Math.round(r.reduce((x, y) => x + y, 0) / a), `${b < 0 ? 'Angka ' + -b + ' belum ditambahkan' : 'Angka ' + b + ' belum dikurangkan'} sebelum dibagi.`]], petunjuk: [`Untuk tiap anggota range y, selesaikan ${a}x ${b < 0 ? '− ' + -b : '+ ' + b} = y.`, `Contoh: ${a}x ${b < 0 ? '− ' + -b : '+ ' + b} = ${r[0]}.`], langkah: [...r.map((y, i) => `${a}x ${b < 0 ? '− ' + -b : '+ ' + b} = ${y}, jadi x = ${A[i]}`), `Jumlah = ${s}`] }; } },

  { id: 'L1-G5', tag: 'banyak', level: 1, tp: 'TP2', kognitif: 'C2', tipe: 'gen', indikator: 'Menghitung banyak fungsi dari A ke B', gen() { let a, b; do { a = R(1, 3); b = R(2, 4); } while (b ** a > 64 || a === b);
    return { soal: `n(A) = ${a} dan n(B) = ${b}. Banyak fungsi dari A ke B adalah …`, jawab: b ** a, satuan: '', label: 'banyak fungsi', salah: [[a ** b, 'Pangkatnya tertukar. Dari A ke B: n(B) pangkat n(A).'], [a * b, 'Itu n(A) × n(B).'], [a + b, 'Itu n(A) + n(B).']], petunjuk: [`Setiap anggota A memilih satu dari ${b} pilihan.`, `Kalikan ${b} sebanyak ${a} kali.`], langkah: [`${Array(a).fill(b).join(' × ')} = ${b ** a}`] }; } },
  { id: 'L1-G6', tag: 'banyak', level: 1, tp: 'TP2', kognitif: 'C2', tipe: 'gen', indikator: 'Menghitung banyak fungsi dari B ke A', gen() { let a, b; do { a = R(2, 4); b = R(1, 3); } while (a ** b > 64 || a === b);
    return { soal: `n(A) = ${a} dan n(B) = ${b}. Banyak fungsi dari <b>B ke A</b> adalah …`, jawab: a ** b, satuan: '', label: 'banyak fungsi', salah: [[b ** a, 'Itu dari A ke B. Arahnya dari B ke A.'], [a * b, 'Itu n(A) × n(B).']], petunjuk: [`Setiap anggota B memilih satu dari ${a} pilihan.`, `Kalikan ${a} sebanyak ${b} kali.`], langkah: [`${Array(b).fill(a).join(' × ')} = ${a ** b}`] }; } },
  { id: 'L2-G5', tag: 'banyak', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menghitung banyak fungsi dari himpunan yang ditulis dengan notasi', gen() { const p = R(1, 5), a = R(2, 3), B = P([['{huruf vokal}', 5], ['{a, b, c}', 3], ['{bilangan prima kurang dari 8}', 4], ['{faktor dari 4}', 3]]);
    return { soal: `A = {x | ${p} &lt; x &lt; ${p + a + 1}, x bilangan asli} dan B = ${B[0]}. Banyak fungsi dari A ke B adalah …`, jawab: B[1] ** a, satuan: '', label: 'banyak fungsi', salah: [[a ** B[1], 'Pangkatnya tertukar.'], [B[1] ** (a + 2), `Batas ${p} dan ${p + a + 1} ikut dihitung.`], [a * B[1], 'Itu n(A) × n(B).']], petunjuk: ['Daftar dulu anggota A dan B.', 'Pakai n(B) pangkat n(A).'], langkah: [`A = {${rn(p + 1, p + a).join(', ')}}, n(A) = ${a}`, `n(B) = ${B[1]}`, `${B[1]}^${a} = ${B[1] ** a}`] }; } },
  { id: 'L2-G6', tag: 'banyak', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Membandingkan banyak fungsi dua arah', gen() { const a = 2, b = R(3, 5);
    return { soal: `n(A) = ${a} dan n(B) = ${b}. Banyak fungsi dari A ke B <b>ditambah</b> banyak fungsi dari B ke A adalah …`, jawab: b ** a + a ** b, satuan: '', label: 'jumlah', salah: [[2 * b ** a, 'Kedua arah dianggap sama. Hitung masing-masing.'], [2 * a ** b, 'Kedua arah dianggap sama. Hitung masing-masing.']], petunjuk: [`Dari A ke B: ${b} pangkat ${a}.`, `Dari B ke A: ${a} pangkat ${b}.`], langkah: [`${b}^${a} = ${b ** a}`, `${a}^${b} = ${a ** b}`, `Jumlah = ${b ** a + a ** b}`] }; } },
  { id: 'L3-G3', tag: 'banyak', level: 3, tp: 'TP2', kognitif: 'C4', tipe: 'gen', indikator: 'Menentukan banyak anggota dari banyak fungsi', gen() { let a, b; do { a = R(2, 4); b = R(2, 5); } while (b ** a > 256);
    return { soal: `Banyak fungsi dari A ke B adalah ${b ** a} dan n(B) = ${b}. Nilai n(A) adalah …`, jawab: a, satuan: '', label: 'n(A)', salah: [[b ** a / b, `Dibagi ${b} sekali. Cari berapa kali ${b} dikalikan.`], [b, 'Itu n(B).']], petunjuk: [`${b} pangkat berapa hasilnya ${b ** a}?`, `Kalikan ${b} terus sampai ${b ** a}.`], langkah: [`${Array(a).fill(b).join(' × ')} = ${b ** a}`, `n(A) = ${a}`] }; } },

  { id: 'L1-G7', tag: 'rumus', level: 1, tp: 'TP3', kognitif: 'C2', tipe: 'gen', indikator: 'Menghitung nilai fungsi', gen() { const a = R(2, 6), b = R(1, 9), k = R(2, 8);
    return { soal: `f(x) = ${a}x + ${b}. Nilai f(${k}) adalah …`, jawab: a * k + b, satuan: '', label: `f(${k})`, salah: [[a * k - b, 'Tanda + dibaca −.'], [a * (k + b), 'Dijumlahkan dulu, baru dikalikan. Kalikan dulu.'], [Number(`${a}${k}`) + b, `${a}x dibaca ${a}${k}. Artinya ${a} kali ${k}.`]], petunjuk: [`Ganti x dengan ${k}.`, `Hitung ${a} × ${k} dulu.`], langkah: [`f(${k}) = ${a} × ${k} + ${b}`, `= ${a * k} + ${b} = ${a * k + b}`] }; } },
  { id: 'L1-G8', tag: 'rumus', level: 1, tp: 'TP3', kognitif: 'C2', tipe: 'gen', indikator: 'Melanjutkan pola himpunan pasangan', gen() { const a = R(2, 9), k = R(5, 12);
    return { soal: `f = {(1, ${a}), (2, ${2 * a}), (3, ${3 * a}), …}. Pasangan dari ${k} adalah …`, jawab: a * k, satuan: '', label: `f(${k})`, salah: [[3 * a + a, 'Itu pasangan dari 4.'], [a + k, `Dijumlahkan. Polanya ${a} kali x.`]], petunjuk: ['Bandingkan angka kedua dengan angka pertama.', `Angka kedua selalu ${a} kali angka pertama.`], langkah: [`f(x) = ${a}x`, `f(${k}) = ${a * k}`] }; } },
  { id: 'L2-G7', tag: 'rumus', level: 2, tp: 'TP3', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan nilai fungsi dari tabel', gen() { const a = R(2, 5), b = R(1, 6), k = R(6, 10), y = x => a * x + b;
    return { soal: `Tabel: x = 1, 2, 3, 4 dan f(x) = ${[1, 2, 3, 4].map(y).join(', ')}. Nilai f(${k}) adalah …`, jawab: y(k), satuan: '', label: `f(${k})`, salah: [[a * k, `Pola naik ${a} sudah benar, tetapi masih ada tambahan ${b}.`], [y(4) + a, 'Itu nilai untuk x = 5.']], petunjuk: [`f(x) naik ${a} setiap x naik 1.`, `Bandingkan f(x) dengan ${a}x.`], langkah: [`f(x) = ${a}x + ${b}`, `f(${k}) = ${a * k} + ${b} = ${y(k)}`] }; } },
  { id: 'L2-G8', tag: 'rumus', level: 2, tp: 'TP3', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan x dari nilai fungsi', gen() { const a = R(2, 6), b = R(1, 9), c = R(2, 9), v = a * c + b;
    return { soal: `f(x) = ${a}x + ${b} dan f(c) = ${v}. Nilai c adalah …`, jawab: c, satuan: '', label: 'c', salah: [[a * v + b, `${v} dimasukkan sebagai x. ${v} adalah hasilnya.`], [v - b, `Belum dibagi ${a}.`]], petunjuk: [`Tulis ${a}c + ${b} = ${v}.`, `Kurangi ${b}, lalu bagi ${a}.`], langkah: [`${a}c + ${b} = ${v}`, `${a}c = ${v - b}`, `c = ${c}`] }; } },
  { id: 'L3-G4', tag: 'rumus', level: 3, tp: 'TP3', kognitif: 'C4', tipe: 'gen', indikator: 'Menyelesaikan masalah tarif dengan rumus fungsi', gen() { const p = R(2, 4), t = R(3, 8), U = R(25, 60), j = Math.floor((U - t) / p);
    return { soal: `Tarif ojek (ribu rupiah) dengan jarak x km: f(x) = ${p}x + ${t}. Dengan uang Rp${U}.000, paling jauh berapa kilometer (bilangan bulat) yang bisa ditempuh?`, jawab: j, satuan: 'km', salah: [[Math.floor(U / p), `Tarif awal ${t} ribu belum dikurangkan.`], [j + 1, 'Uangnya tidak cukup untuk jarak itu. Periksa lagi.']], petunjuk: [`Uang dikurangi tarif awal: ${U} − ${t}.`, `Bagi dengan ${p}, lalu bulatkan ke bawah.`], langkah: [`${U} − ${t} = ${U - t}`, `${U - t} : ${p} = ${(U - t) / p}`, `Paling jauh ${j} km`] }; } },

  { id: 'L1-01', level: 1, tp: 'TP1', kognitif: 'C1', tipe: 'pg', indikator: 'Mengenali pengertian fungsi', soal: 'Fungsi dari A ke B adalah relasi yang …', opsi: ['memasangkan setiap anggota A dengan tepat satu anggota B', 'memasangkan setiap anggota B dengan tepat satu anggota A', 'memasangkan sebagian anggota A dengan anggota B', 'memasangkan setiap anggota A dengan semua anggota B'], kunci: 0, pembahasan: 'Syaratnya pada anggota A: setiap anggota, tepat satu pasangan.' },
  { id: 'L1-02', level: 1, tp: 'TP1', kognitif: 'C2', tipe: 'bs', indikator: 'Menjelaskan sifat fungsi', soal: 'Pada fungsi, satu anggota kodomain boleh menjadi pasangan dari dua anggota domain.', kunci: true, pembahasan: 'Yang tidak boleh adalah satu anggota domain punya dua pasangan.' },
  { id: 'L1-03', level: 1, tp: 'TP3', kognitif: 'C2', tipe: 'pg', indikator: 'Membaca notasi fungsi', soal: 'f(3) = 7 artinya …', opsi: ['pasangan dari 3 adalah 7', 'pasangan dari 7 adalah 3', 'f dikali 3 sama dengan 7', '3 dan 7 tidak berpasangan'], kunci: 0, pembahasan: 'f(3) adalah pasangan dari 3, jadi titiknya (3, 7).' },
  { id: 'L2-01', level: 2, tp: 'TP1', kognitif: 'C3', tipe: 'pg', indikator: 'Mengenali fungsi dari titik', soal: 'Titik-titik mana yang menyatakan fungsi dari {1, 2, 3}?', opsi: ['(1, 2), (2, 2), (3, 2)', '(1, 1), (1, 2), (3, 3)', '(1, 3), (2, 1)', '(2, 1), (2, 3), (3, 2)'], kunci: 0, pembahasan: 'Setiap anggota 1, 2, 3 punya tepat satu titik. Semua titik sama tinggi, dan itu boleh.' },
  { id: 'L2-02', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'pg', indikator: 'Menghitung banyak fungsi', soal: 'n(A) = 3 dan n(B) = 3. Banyak fungsi dari A ke B adalah …', opsi: ['27', '9', '6', '3'], kunci: 0, pembahasan: '3 × 3 × 3 = 27. Angka 9 adalah n(A) × n(B).' },
  { id: 'L2-03', level: 2, tp: 'TP2', kognitif: 'C2', tipe: 'bs', indikator: 'Menjelaskan hubungan range dan kodomain', soal: 'Range sebuah fungsi selalu merupakan himpunan bagian dari kodomainnya.', kunci: true, pembahasan: 'Range berisi anggota kodomain yang mendapat pasangan.' },
  { id: 'L3-01', level: 3, tp: 'TP2', kognitif: 'C4', tipe: 'pg', indikator: 'Menghitung fungsi dengan syarat range', soal: 'n(A) = 4 dan n(B) = 5. Banyak fungsi dari A ke B yang range-nya hanya satu anggota adalah …', opsi: ['5', '4', '20', '625'], kunci: 0, pembahasan: 'Semua panah menuju anggota yang sama. Ada 5 pilihan anggota B.' },
  { id: 'L3-02', level: 3, tp: 'TP3', kognitif: 'C5', tipe: 'pg', indikator: 'Mengevaluasi pernyataan tentang rumus fungsi', soal: 'Pernyataan yang benar tentang rumus fungsi adalah …', opsi: ['Ada fungsi yang tidak bisa ditulis rumusnya', 'Setiap fungsi pasti punya rumus', 'Relasi tanpa rumus bukan fungsi', 'Rumus hanya untuk relasi yang bukan fungsi'], kunci: 0, pembahasan: 'Fungsi santri ke kamar adalah fungsi, tetapi tidak punya rumus.' }
];
