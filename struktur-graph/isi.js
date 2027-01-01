/* @file: struktur-graph/isi.js. Seluruh isi materi ini. Mesinnya ada di folder mesin/. */
"use strict";
/* =====================================================================
   ===================  EDIT KONTEN DI SINI  ============================
   Isi: Struktur Data Graph (Informatika, Kelas IX). Mengikuti Bab I bagian B Buku Siswa Informatika Kelas IX Edisi Revisi (Kemendikbudristek 2025).
   Draf sebelum ada kesepakatan MGMP; urutan dan cakupannya boleh diubah.
   WAKTU: tiap pertemuan 2 JP x 35 menit = 70 menit, seluruhnya 2 pertemuan = 140 menit. Tanpa komputer murid (unplugged).
   Pertemuan 1: konsep graph (simpul, ruas, berarah, berbobot) dan bedanya dengan tree. Pertemuan 2: menelusuri graph (jangkauan, rute terpendek) dan menyusun graph dari aturan.
   Slide istilahgraph, susungraph, dan rutegraph dijelaskan di mesin/graph.js.
   ===================================================================== */
const CONFIG = {
  judul: 'Struktur Data Graph', mapel: 'Informatika', kelas: 'IX', fase: 'D',
  guru: 'Pak Hazz', sekolah: 'MTs An-Nawawi 01 Berjan', jenjang: 'mts', model: 'discovery',
  id: 'struktur-graph', singkat: 'Struktur Data Graph', pertemuan: 2, jp: 2, menitJP: 35,
  tp: { TP1: 'Menjelaskan struktur data graph (simpul, ruas, graph berarah, graph berbobot) dan membedakannya dengan tree.', TP2: 'Menelusuri dan menyusun graph untuk menyelesaikan masalah rute, jangkauan, dan aturan perubahan.' },
  kbc: { cinta: ['Cinta Diri dan Sesama Manusia', 'Cinta Lingkungan'], dpl: ['Penalaran kritis', 'Kolaborasi'],
    integrasi: 'Rasulullah ﷺ bersabda bahwa siapa yang ingin dilapangkan rezekinya dan dipanjangkan umurnya hendaklah menyambung silaturahmi (HR. Bukhari dan Muslim). Graph pertemanan memperlihatkan jaringan silaturahmi: setiap ruas adalah hubungan yang dijaga. Rute truk sampah yang tepat menghemat bahan bakar dan menjaga lingkungan.',
    nilai: { t: 'Fajar santri baru. Pada graph saling kenal di kamarmu, ia simpul tanpa ruas. Apa yang bisa kamu lakukan?', contoh: 'Aku menyapanya dan mengajaknya ke masjid bersama teman-teman, sehingga muncul ruas baru. Menyambung silaturahmi adalah ajaran Nabi.' } }
};

const PENENTU_CAT = 'Pertanyaan penentu. 1 menit berpikir sendiri, angkat kartu bersama, hitung, buka jawaban. 80% ke atas: lanjut. 50 sampai 79%: murid saling menjelaskan alasan 2 menit, lalu soal lain. Di bawah 50%: tekan tombol Ulang. Yang dibahas adalah alasannya, bukan siapa yang salah. Tanpa kartu: jari 1 sampai 4.';
const TIKET_CAT = 'Tiga menit mengerjakan, dua menit mencocokkan. Minta murid yang benar 2 atau 3 soal mengangkat tangan, lalu ketik jumlahnya. Bila di bawah 80%, tujuan ini ditandai "perlu diulang" saat pertemuan diakhiri lewat Ruang guru.';
const JALUR_CAT = 'Diferensiasi proses: tujuan sama, titik mulai dan bantuannya berbeda. Dampingi dulu kelompok Mengisi. Tombol Petunjuk dan Jawaban bekerja per tingkat. Soal baru mengganti semua soal dengan graph lain.';
const JALUR_TUGAS = ['Gambar dulu graph-nya di kertas dari daftar ruas. Dua benar tanpa petunjuk? Pindah ke Menambah.', 'Gambar graph, lalu tandai rute atau simpul yang ditanya. Dua benar berturut-turut? Pindah ke Berbagi.', 'Selesaikan, lalu dampingi satu teman di tingkat Mengisi. Beri pertanyaan, bukan jawaban.'];
const AJAK_TIKET = 'Kerjakan sendiri di selembar kertas. Hasilnya dipakai untuk menyiapkan pertemuan berikutnya.';

/* Graph untuk slide eksplorasi. Koordinat dalam kotak 600 x 420. */
const G_PONDOK = { simpul: { Asrama: [110, 110], Masjid: [300, 60], Dapur: [110, 320], Kelas: [490, 160], Koperasi: [320, 360], Kantor: [470, 320] },
  ruas: [['Asrama', 'Masjid'], ['Asrama', 'Dapur'], ['Masjid', 'Kelas'], ['Masjid', 'Kantor'], ['Kelas', 'Koperasi'], ['Dapur', 'Koperasi'], ['Kantor', 'Kelas']] };
const G_PINJAM = { arah: true, simpul: { Bima: [100, 120], Hasan: [300, 70], Fikri: [110, 330], Umar: [480, 170], Rizal: [340, 350] },
  ruas: [['Bima', 'Hasan'], ['Fikri', 'Hasan'], ['Hasan', 'Umar'], ['Umar', 'Hasan'], ['Umar', 'Rizal'], ['Rizal', 'Bima']] };
const G_TRUK = { simpul: { TPA: [300, 210], A: [170, 120], B: [430, 110], C: [160, 300], D: [440, 310], E: [50, 205], H: [300, 40], F: [560, 200], G: [300, 385], I: [560, 375] },
  ruas: [['TPA', 'A', 6], ['TPA', 'B', 7], ['TPA', 'C', 5], ['TPA', 'D', 9], ['A', 'E', 8], ['A', 'H', 13], ['B', 'H', 10], ['B', 'F', 13], ['C', 'E', 10], ['C', 'G', 8], ['D', 'G', 6], ['D', 'F', 11], ['G', 'I', 7], ['F', 'I', 4]] };
const G_DESA = { simpul: { Pondok: [70, 210], Pasar: [220, 90], 'Balai Desa': [210, 335], Puskesmas: [390, 210], 'Kantor Pos': [410, 60], Stasiun: [535, 310] },
  ruas: [['Pondok', 'Pasar', 4], ['Pondok', 'Balai Desa', 3], ['Pasar', 'Kantor Pos', 5], ['Pasar', 'Puskesmas', 3], ['Balai Desa', 'Puskesmas', 5], ['Balai Desa', 'Stasiun', 9], ['Puskesmas', 'Stasiun', 4], ['Kantor Pos', 'Stasiun', 6]] };
const kartuRuas = (daftar, pisah = ' – ') => daftar.map(([a, b, w]) => ({ t: `${a}${pisah}${b}${w !== undefined ? ` (${w})` : ''}`, ruas: [[a, b, w]] }));
const KAMAR_AJAIB = [['A', [['kucing', 'ikan'], ['anjing', 'kodok']]], ['B', [['ikan', 'kura-kura'], ['burung', 'semut']]], ['C', [['semut', 'anjing'], ['burung', 'kodok']]], ['D', [['kucing', 'kura-kura'], ['kucing', 'semut']]],
  ['E', [['kucing', 'anjing'], ['burung', 'kelinci']]], ['F', [['burung', 'anjing'], ['semut', 'ikan']]], ['G', [['semut', 'burung'], ['kucing', 'kodok']]], ['H', [['kucing', 'kodok'], ['kura-kura', 'ikan']]]];

const SLIDES = [
  /* ===== PERTEMUAN 1: KONSEP GRAPH ===== */
  { tipe: 'judul', waktu: 3, n: 'Buka', p: 1, judul: 'Struktur Data Graph',
    pasang: w => { adeganPeta(w).tampil(2); w.querySelector('svg').setAttribute('preserveAspectRatio', 'xMidYMid meet'); }, sub: 'Jalan setapak antarbangunan pondok, santri yang saling meminjam kitab, truk sampah yang mencari rute, dan kamar ajaib yang mengubah binatang. Bagaimana data yang saling terhubung disimpan?',
    catatan: 'Materi ini dua pertemuan dan tanpa komputer murid. Pertemuan 1: konsep graph dan bedanya dengan tree. Pertemuan 2: menelusuri dan menyusun graph. Draf ini mengikuti Bab I bagian B buku Informatika IX Edisi Revisi; sesuaikan bila MGMP menyepakati urutan lain.' },
  { tipe: 'materi', id: 'tujuan', waktu: 2, n: 'Buka', p: 1, label: 'Tujuan', judul: 'Apa yang akan kamu capai di materi ini?', penanda: 'TP', poin: [CONFIG.tp.TP1, CONFIG.tp.TP2],
    catatan: 'Tujuan pembelajaran ini rumusan kerja dari buku; cocokkan dengan CP dan ATP resmi madrasah.' },

  { tipe: 'cek', id: 'cek', waktu: 6, n: 'Buka', p: 1, label: 'Cek awal', judul: 'Seberapa isi gelasmu hari ini?', gelas: 'Gelas setiap orang tidak sama penuh, dan itu wajar. Kita lihat dulu isinya, lalu kita isi bersama.',
    soal: 'Kerjakan tiga soal ini di buku, sendiri, 3 menit. Tidak dinilai.',
    butir: [{ t: 'Pada tree, berapa parent yang dimiliki setiap simpul selain akar?', j: 'Tepat satu' }, { t: 'Tree: A → B, C; B → D. Sebutkan semua daunnya.', j: 'C dan D' }, { t: 'Dari asrama ke masjid ada dua jalan yang berbeda. Bisakah peta jalan itu digambar sebagai tree?', j: 'Tidak bisa; ada dua jalur ke tempat yang sama, jadi perlu struktur lain' }],
    jalur: ['Istilah tree, dengan petunjuk', 'Menelusuri tree', 'Data yang tidak bertingkat, lalu membantu teman'],
    catatan: 'Nomor 1 dan 2 mengulang materi tree. Nomor 3 membuka kebutuhan struktur data graph.' },

  { tipe: 'cerita', id: 'cerita1', waktu: 5, n: 'Niteni', p: 1, label: 'Dunia nyata', judul: 'Jalan setapak di pondok', adegan: adeganPeta, detik: 60,
    kisah: ['Bangunan di pondok dihubungkan jalan setapak. Dari dapur ke kelas ada lebih dari satu jalan.', 'Kita ganti setiap bangunan dengan titik (simpul) dan setiap jalan dengan garis (ruas).', 'Setiap jalan punya panjang. Panjang itu ditulis di ruasnya.'],
    tanya: '<b>Rute mana yang paling pendek dari Dapur ke Kelas?</b> Mengapa susunan ini tidak bisa disimpan sebagai tree?',
    catatan: 'Mirip Gambar 1.12 dan 1.13 buku. Jawaban: Dapur → Koperasi → Kelas, 220 m. Bukan tree karena tidak ada akar dan ada putaran, misalnya Masjid–Kelas–Koperasi.' },

  { tipe: 'istilahgraph', id: 'eks1', waktu: 12, n: 'Niteni', p: 1, label: 'Eksplorasi', judul: 'Mengenal simpul dan ruas',
    soal: [{ n: '1. Jalan di pondok', graf: G_PONDOK, tugas: [{ t: 'Ketuk semua simpul yang bertetangga (terhubung langsung) dengan Masjid.', jawab: ['Asrama', 'Kelas', 'Kantor'], salah: 'Tetangga adalah simpul di ujung lain ruas yang menempel pada Masjid.' }, { t: 'Ketuk semua tetangga Koperasi.', jawab: ['Kelas', 'Dapur'] }, { t: 'Ketuk simpul yang ruasnya paling banyak.', jawab: ['Masjid', 'Kelas'], salah: 'Hitung ruas yang menempel di setiap simpul. Ada dua simpul yang sama banyak.' }], tanya: 'Graph tak berarah: ruas bisa dilalui ke dua arah. Kerjakan tugas 1 sampai 3.', a: 'Graph terdiri atas simpul (yang dihubungkan) dan ruas (penghubungnya). Tidak ada akar dan tidak ada atas-bawah; satu simpul boleh terhubung ke banyak simpul.' },
           { n: '2. Pinjam kitab', graf: G_PINJAM, tugas: [{ t: 'Panah X → Y berarti X pernah meminjam kitab kepada Y. Ketuk semua santri yang pernah meminjam kepada Hasan.', jawab: ['Bima', 'Fikri', 'Umar'], salah: 'Cari panah yang ujungnya menuju Hasan.' }, { t: 'Ketuk santri yang saling meminjam dengan Hasan.', jawab: ['Umar'], salah: 'Saling berarti ada panah ke dua arah.' }, { t: 'Ketuk santri yang belum pernah dipinjami siapa pun.', jawab: ['Fikri'], salah: 'Cari simpul yang tidak dituju panah mana pun.' }], tanya: 'Graph berarah: ruasnya berupa panah. Kerjakan tugas 1 sampai 3.', a: 'Pada graph berarah, arah panah punya arti. Bima → Hasan tidak sama dengan Hasan → Bima. Panah dua arah berarti hubungan saling, seperti Hasan dan Umar.' }],
    catatan: 'Pengganti contoh jaringan media sosial di buku (Gambar 1.12): murid tidak membawa HP, jadi dipakai kebiasaan pinjam kitab di pondok. Minta murid menunjuk dulu sebelum mengetuk.' },

  { tipe: 'konsep', id: 'konsep1', waktu: 8, n: 'Niteni', p: 1, label: 'Konsep', judul: 'Struktur data graph',
    tab: [{ n: 'Graph', h: '<p>Struktur data untuk data yang saling terhubung. Terdiri atas <b>simpul</b> (sesuatu yang dihubungkan) dan <b>ruas</b> (penghubung antarsimpul). Simpul yang dihubungkan satu ruas disebut <b>bertetangga</b>.</p>' },
          { n: 'Berarah', h: '<p>Ruasnya berupa panah: hubungan satu arah. Bima → Hasan berarti Bima meminjam kitab kepada Hasan, bukan sebaliknya. Panah dua arah berarti saling.</p>' },
          { n: 'Berbobot', h: '<p>Setiap ruas diberi nilai, misalnya jarak 150 km atau waktu 10 menit (Gambar 1.13 buku).</p>' },
          { n: 'Tree dan graph', h: '<ul><li><b>Tree</b>: punya akar, setiap simpul selain akar tepat satu parent, tidak ada putaran.</li><li><b>Graph</b>: tidak punya akar, simpul boleh terhubung ke banyak simpul, boleh ada putaran.</li><li>Tree adalah graph khusus.</li></ul>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Graph sama dengan grafik batang.</b> Graph di sini berisi simpul dan ruas.</li><li><b>Letak simpul di gambar itu penting.</b> Yang penting hubungannya; gambar boleh digeser.</li><li><b>Panah boleh dibalik.</b> Pada graph berarah, membalik panah mengubah artinya.</li></ul>' }],
    catatan: 'Tanyakan pertanyaan Ayo, Mengamati di buku: apa perbedaan paling jelas antara graph dan tree?' },

  { tipe: 'susungraph', id: 'eks1b', waktu: 10, n: 'Nirokke', p: 1, label: 'Aktivitas', judul: 'Menyusun graph dari data',
    soal: [{ n: '1. Saling kenal', graf: { simpul: { Ali: [110, 100], Budi: [300, 60], Candra: [120, 300], Dani: [330, 230], Eko: [300, 380], Fajar: [510, 110] } }, kartu: kartuRuas([['Ali', 'Budi'], ['Ali', 'Candra'], ['Budi', 'Dani'], ['Candra', 'Dani'], ['Candra', 'Eko']]), tanya: 'Enam santri sekamar. Pasang ruas "saling kenal" dari setiap kartu.', a: 'Fajar santri baru, jadi simpulnya belum punya ruas; graph boleh begitu. Ali–Budi–Dani–Candra membentuk putaran, karena itu data ini bukan tree.' },
           { n: '2. Jalan desa', graf: { simpul: { Pondok: [90, 210], Pasar: [270, 80], Sawah: [250, 340], Sekolah: [440, 220], Sungai: [540, 370] } }, kartu: kartuRuas([['Pondok', 'Pasar', '2 km'], ['Pondok', 'Sawah', '1 km'], ['Pasar', 'Sekolah', '3 km'], ['Sawah', 'Sekolah', '4 km'], ['Sekolah', 'Sungai', '2 km']]), tanya: 'Pasang setiap jalan beserta jaraknya.', a: 'Graph berbobot menyimpan nilai di setiap ruas. Dari Pondok ke Sekolah ada dua rute: lewat Pasar 5 km dan lewat Sawah 5 km.' }],
    catatan: 'Sesudah layar, minta murid menggambar graph saling kenal dari daftar di papan tulis. Kaitkan dengan nilai KBC: siapa yang mau membuat ruas pertama untuk Fajar?' },

  { tipe: 'benar-salah', id: 'bs1', waktu: 4, n: 'Nirokke', p: 1, label: 'Kuis cepat', judul: 'Benar atau salah?',
    pernyataan: [{ t: 'Pada graph, setiap simpul harus punya tepat satu parent.', j: false, a: 'Itu ciri tree. Graph tidak punya akar maupun parent.' }, { t: 'Jalan antardesa beserta jaraknya cocok disimpan sebagai graph berbobot.', j: true, a: 'Desa menjadi simpul, jalan menjadi ruas, jarak menjadi bobot.' }, { t: 'Pada graph berarah, panah dari A ke B sama artinya dengan panah dari B ke A.', j: false, a: 'Arah panah punya arti; membaliknya mengubah hubungan.' }, { t: 'Tree termasuk graph khusus yang tidak punya putaran.', j: true, a: 'Tree adalah graph dengan akar dan tanpa putaran.' }],
    catatan: 'Murid menjawab dulu di buku, baru ketuk jawaban.' },

  { tipe: 'penentu', id: 'penentu1', waktu: 5, n: 'Nirokke', p: 1, label: 'Penentu', judul: 'Konsep graph', tp: ['TP1'], ulang: 'eks1',
    soal: [{ id: 'P-01', tp: 'TP1', soal: 'Graph berarah pinjam kitab: Ali → Budi, Budi → Candra, Candra → Ali, Dani → Budi. Siapa yang paling banyak dipinjami kitab?', kunci: 0, alasan: 'Dua panah menuju Budi (dari Ali dan Dani).',
             opsi: [{ t: 'Budi' }, { t: 'Ali', s: 'Hanya Candra yang meminjam kepada Ali.' }, { t: 'Dani', s: 'Tidak ada panah yang menuju Dani.' }, { t: 'Candra', s: 'Hanya Budi yang meminjam kepada Candra.' }] },
           { id: 'P-02', tp: 'TP1', soal: 'Data yang paling cocok disimpan sebagai graph (bukan tree) adalah …', kunci: 0, alasan: 'Jalan antardesa saling terhubung tanpa tingkat dan bisa membentuk putaran.',
             opsi: [{ t: 'jalan yang menghubungkan desa-desa' }, { t: 'struktur pengurus OSIS', s: 'Bertingkat dengan satu atasan langsung: itu tree.' }, { t: 'tumpukan piring', s: 'Itu stack.' }, { t: 'folder di komputer', s: 'Folder bertingkat: itu tree.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur1', waktu: 10, n: 'Nirokke', p: 1, label: 'Latihan bertingkat', judul: 'Isi gelasmu dari tempatmu sekarang', durasi: 480, banyak: [2, 2, 1], tag: 'istilah', soal: 'Kerjakan soal di tingkatmu. <b>Gambar graph-nya dulu di kertas.</b>', tugas: JALUR_TUGAS, catatan: '8 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket1', waktu: 5, n: 'Tiket', p: 1, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP1', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'Apa nama penghubung antarsimpul pada graph?', j: 'Ruas' }, { t: 'Graph: A–B, A–C, B–C, C–D. Berapa tetangga C?', j: '3 (A, B, D)' }, { t: 'Sebutkan satu perbedaan graph dan tree.', j: 'Misalnya: graph tidak punya akar, atau graph boleh punya putaran' }], catatan: TIKET_CAT },

  /* ===== PERTEMUAN 2: MENELUSURI DAN MENYUSUN GRAPH ===== */
  { tipe: 'ingat', id: 'ingat2', waktu: 5, n: 'Ingat', p: 2, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP1'],
    soal: [{ t: 'Apa arti graph berbobot?', j: 'Graph yang ruasnya diberi nilai, misalnya jarak' }, { t: 'Panah Bima → Hasan pada graph pinjam kitab artinya?', j: 'Bima meminjam kitab kepada Hasan' }, { t: 'Graph: A–B, B–C, C–A. Apakah ini tree?', j: 'Bukan; ada putaran A–B–C' }, { t: 'Soal lama: pohon aliran labirin air setinggi 3 jalur. Berapa jam sampai penuh?', j: '3 jam' }],
    catatan: 'Nomor 1 dan 2 menyiapkan kegiatan menelusuri graph hari ini.' },

  { tipe: 'cerita', id: 'cerita2', waktu: 6, n: 'Niteni', p: 2, label: 'Dunia nyata', judul: 'Truk sampah dan bensinnya', adegan: adeganTruk, detik: 60,
    kisah: ['Truk sampah berangkat dari TPA untuk mengangkut sampah dari tong penampungan P, Q, R, S, dan U.', 'Setiap jalan punya jarak. Bensin truk hanya cukup untuk 12 km dari TPA.', 'Jalan langsung ke S sepanjang 13 km. Apakah S pasti tidak terjangkau?'],
    tanya: '<b>Tong mana yang tidak bisa dijangkau truk lewat jalan mana pun?</b>',
    catatan: 'Versi sederhana Aktivitas IX-BK-AD-B01-I (truk sampah, batas 18 km). Jawaban: hanya U (paling dekat 14 km). S terjangkau lewat R: 5 + 6 = 11 km.' },

  { tipe: 'rutegraph', id: 'eks2', waktu: 11, n: 'Niteni', p: 2, label: 'Eksplorasi', judul: 'Menelusuri graph berbobot',
    soal: [{ n: '1. Truk sampah', graf: G_TRUK, mode: 'jangkau', dari: 'TPA', batas: 18, tanya: 'Truk dari TPA hanya sanggup menempuh 18 km. Ketuk setiap shelter yang <b>tidak terjangkau</b> lewat jalur mana pun, lalu Periksa.', a: 'Yang menentukan adalah rute terpendek dari TPA ke setiap shelter. H tampak jauh lewat A (19 km), tetapi lewat B hanya 17 km. F dan I paling dekat 20 km, jadi tidak terjangkau.' },
           { n: '2. Rute terpendek', graf: G_DESA, mode: 'rute', dari: 'Pondok', ke: 'Stasiun', tanya: 'Susun rute dari Pondok ke Stasiun dengan mengetuk tempat satu per satu. Temukan rute terpendek.', a: 'Rute dengan ruas paling sedikit (Pondok → Balai Desa → Stasiun, 12 km) belum tentu terpendek. Jumlahkan bobotnya: Pondok → Pasar → Puskesmas → Stasiun hanya 11 km.' }],
    catatan: 'Soal 1 mengikuti petunjuk aktivitas buku: telusuri dari TPA ke shelter terdekat, hentikan bila lebih dari 18 km. Tombol Tunjukkan jarak menampilkan jarak terpendek; pakai sesudah murid mencoba.' },

  { tipe: 'konsep', id: 'konsep2', waktu: 6, n: 'Niteni', p: 2, label: 'Konsep', judul: 'Menelusuri graph',
    tab: [{ n: 'Menelusuri', h: '<p>Bergerak dari satu simpul ke tetangganya mengikuti ruas. Pada graph berarah, hanya boleh mengikuti arah panah.</p>' },
          { n: 'Panjang rute', h: '<p>Jumlah bobot semua ruas yang dilewati. Pondok → Pasar → Puskesmas: 4 + 3 = 7 km.</p>' },
          { n: 'Rute terpendek', h: '<p>Rute dengan jumlah bobot paling kecil. Bandingkan semua rute yang mungkin, jangan hanya yang ruasnya paling sedikit.</p>' },
          { n: 'Jangkauan', h: '<p>Simpul terjangkau bila rute terpendek ke simpul itu tidak melebihi batas.</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Ruas paling sedikit pasti terpendek.</b> Jumlahkan bobotnya dulu.</li><li><b>Jalan langsung terlalu jauh, berarti tak terjangkau.</b> Mungkin ada jalan memutar yang lebih pendek.</li><li><b>Panah boleh dilawan.</b> Pada graph berarah, ikuti arah panah.</li></ul>' }],
    catatan: 'Sambungkan dengan Ayo, Berpikir Kritis di buku: apa untungnya menyimpan jalur transportasi sebagai graph?' },

  { tipe: 'susungraph', id: 'eks2b', waktu: 10, n: 'Nirokke', p: 2, label: 'Aktivitas', judul: 'Menyusun graph dari aturan',
    soal: [{ n: '1. Gedung ajaib', otomatis: true, telusur: { dari: 'kucing', ke: 'kelinci' }, graf: { arah: true, simpul: { kucing: [75, 210], kodok: [175, 60], anjing: [360, 50], semut: [300, 215], burung: [490, 165], kelinci: [550, 300], 'kura-kura': [420, 370], ikan: [170, 365] } },
             kartu: KAMAR_AJAIB.map(([k, r]) => ({ t: `Kamar ${k}: ${r.map(([a, b]) => a + ' → ' + b).join(', ')}`, ruas: r.map(([a, b]) => [a, b, k]) })),
             tanya: 'Ketuk kartu kamar untuk memasang panahnya, lalu bantu Amir mengubah kucing menjadi kelinci.', a: 'Binatang menjadi simpul, kamar menjadi ruas berarah. Satu-satunya jalan: kucing → semut (D) → burung (G) → kelinci (E).' },
           { n: '2. Jalan satu arah', telusur: { dari: 'Pasar', ke: 'Masjid' }, graf: { arah: true, simpul: { Pondok: [100, 210], Masjid: [300, 60], Pasar: [500, 210], Sekolah: [300, 365], 'Alun-alun': [300, 210] } },
             kartu: kartuRuas([['Pondok', 'Masjid'], ['Masjid', 'Pasar'], ['Pasar', 'Sekolah'], ['Sekolah', 'Pondok'], ['Pondok', 'Alun-alun'], ['Alun-alun', 'Pasar']], ' → '),
             tanya: 'Semua jalan di kampung ini satu arah. Pasang panahnya: ketuk simpul asal, lalu simpul tujuan. Sesudah itu cari jalan dari Pasar ke Masjid.', a: 'Pasar dan Masjid bersebelahan, tetapi panahnya dari Masjid ke Pasar. Dari Pasar harus memutar: Pasar → Sekolah → Pondok → Masjid.' }],
    catatan: 'Soal 1 adalah Aktivitas IX-BK-AD-B02-I buku. Sebelum menekan kartu, minta murid menggambar graph-nya di kertas. Panah kucing → kodok ada di kamar G dan H.' },

  { tipe: 'penentu', id: 'penentu2', waktu: 5, n: 'Nirokke', p: 2, label: 'Penentu', judul: 'Menelusuri graph', tp: ['TP2'], ulang: 'eks2',
    soal: [{ id: 'P-03', tp: 'TP2', soal: 'Jalan berbobot: A–B 2 km, B–D 6 km, A–C 3 km, C–D 3 km, A–D 7 km. Panjang rute terpendek dari A ke D adalah …', kunci: 0, alasan: 'A → C → D = 3 + 3 = 6 km, lebih pendek dari jalan langsung 7 km.',
             opsi: [{ t: '6 km' }, { t: '7 km', s: 'Itu jalan langsung; jalan memutar lewat C lebih pendek.' }, { t: '8 km', s: 'Itu rute lewat B.' }, { t: '3 km', s: 'Jumlahkan semua ruas pada rute.' }] },
           { id: 'P-04', tp: 'TP2', soal: 'Graph berarah: P → Q, Q → R, R → P, S → R. Mengikuti arah panah dari Q, simpul mana yang tidak bisa dicapai?', kunci: 0, alasan: 'Tidak ada panah yang menuju S.',
             opsi: [{ t: 'S' }, { t: 'P', s: 'Q → R → P bisa.' }, { t: 'R', s: 'Ada panah Q → R.' }, { t: 'semua bisa dicapai', s: 'S hanya punya panah keluar.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur2', waktu: 7, n: 'Nirokke', p: 2, label: 'Latihan bertingkat', judul: 'Lanjutkan isi gelasmu', durasi: 300, banyak: [2, 2, 1], tag: 'telusur', soal: 'Kerjakan soal di tingkatmu. <b>Bandingkan semua rute, jumlahkan bobotnya.</b>', tugas: JALUR_TUGAS, catatan: '5 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'juara', id: 'juara', waktu: 5, n: 'Nambahi', p: 2, label: 'Soal juara', judul: 'Pilih satu soal, pikirkan sampai tuntas', durasi: 240,
    aturan: 'Empat menit. Dua menit pertama tanpa petunjuk. Tulis yang sudah dicoba, termasuk yang gagal.',
    soal: [{ id: 'J-01', tp: 'TP2', judul: 'Kandang ajaib', t: 'Kamar A: kambing → sapi. Kamar B: sapi → kuda atau ayam → bebek. Kamar C: kambing → ayam. Kamar D: bebek → kuda. Kamar E: kuda → kambing.<br><br><b>a.</b> Gambar graph berarahnya.<br><b>b.</b> Kamar mana saja yang dilewati untuk mengubah ayam menjadi kuda?<br><b>c.</b> Bisakah kuda diubah menjadi ayam? Bila bisa, lewat kamar mana?', petunjuk: ['Binatang menjadi simpul, kamar menjadi panah.', 'Ikuti arah panah dari ayam.'],
             jawab: '<b>b.</b> B (ayam → bebek), lalu D (bebek → kuda). <b>c.</b> Bisa: E (kuda → kambing), lalu C (kambing → ayam).' },
           { id: 'J-02', tp: 'TP1', judul: 'Graph silaturahmi', t: 'Ali kenal Budi dan Candra. Budi kenal Dani. Candra kenal Dani dan Eko. Fajar santri baru, belum kenal siapa pun.<br><br><b>a.</b> Gambar graph saling kenalnya.<br><b>b.</b> Siapa yang paling banyak dikenal?<br><b>c.</b> Paling sedikit berapa ruas perlu ditambah agar Fajar tersambung (lewat rute) ke semua santri?', petunjuk: ['Saling kenal berarti graph tak berarah.', 'Lima santri lain sudah saling tersambung lewat rute.'],
             jawab: '<b>b.</b> Candra (3 teman). <b>c.</b> Satu ruas: Fajar cukup berkenalan dengan satu santri, karena lima santri lain sudah tersambung.' },
           { id: 'J-03', tp: 'TP2', judul: 'Jalan ditutup', t: 'Jalan: Pondok–Pasar 4 km, Pondok–Sawah 2 km, Sawah–Pasar 1 km, Pasar–Sekolah 5 km, Sawah–Sekolah 7 km.<br><br><b>a.</b> Tentukan rute terpendek Pondok ke Sekolah dan panjangnya.<br><b>b.</b> Bila jalan Sawah–Pasar ditutup, berapa panjang rute terpendek sekarang?<br><b>c.</b> Adakah satu jalan yang bila ditutup membuat Sekolah tidak bisa dicapai? Jelaskan.', petunjuk: ['Tulis semua rute dari Pondok ke Sekolah, lalu jumlahkan.', 'Ada tiga rute yang tidak mengulang simpul.'],
             jawab: '<b>a.</b> Pondok → Sawah → Pasar → Sekolah, 8 km. <b>b.</b> 9 km (lewat Pasar langsung atau lewat Sawah). <b>c.</b> Tidak ada; setiap jalan yang ditutup masih menyisakan rute lain.' }],
    catatan: 'J-02 menyambung nilai KBC tentang silaturahmi. Nilai cara berpikirnya, bukan kerapian gambar.' },

  { tipe: 'karya', id: 'karya', waktu: 7, n: 'Nambahi', p: 2, label: 'Karya', judul: 'Pilih bentuk karyamu', durasi: 300,
    soal: 'Tunjukkan pemahamanmu dengan cara yang paling kamu sukai. Kelompok 3 atau 4 santri, cukup setengah halaman buku.',
    pilihan: [
      { t: '<b>Graph lima tempat</b> di madrasah, lengkap dengan bobotnya.', c: 'Simpul: asrama, masjid, kelas, kantin, lapangan. Setiap ruas diberi angka menit berjalan kaki.' },
      { t: '<b>Satu soal rute terpendek</b>, lengkap dengan kuncinya.', c: 'A ke B 3, B ke C 4, A ke C 9. Dari A ke C paling pendek lewat B: 3 + 4 = 7.' },
      { t: 'Jelaskan <b>beda graph dan tree</b> dengan contoh di pondok.', c: 'Bagan pengurus adalah tree: ada satu akar dan tidak berputar. Jalan setapak adalah graph: boleh berputar kembali.' }],
    catatan: 'Nambahi dan diferensiasi produk: kelompok memilih menggambar, menulis, atau berbicara. Kriterianya sama untuk ketiganya: benar, jelas, ada alasan. 5 menit bekerja, 2 menit bertukar karya dengan kelompok sebelah; yang memilih berbicara menyampaikannya saat bertukar. Ketuk Contoh hanya bila kelompok buntu. Karya yang belum selesai diteruskan di asrama.' },

  { tipe: 'refleksi', id: 'refleksi', waktu: 3, n: 'Tutup', p: 2, label: 'Refleksi', judul: 'Sekarang, seberapa penuh gelasmu?',
    tujuan: [{ t: 'Aku bisa menyebut simpul, ruas, graph berarah, dan graph berbobot.', ulang: 'eks1' }, { t: 'Aku bisa membedakan graph dan tree.', ulang: 'konsep1' }, { t: 'Aku bisa menelusuri graph untuk mencari rute terpendek dan jangkauan.', ulang: 'eks2' }],
    tiket: 'Jelaskan kepada temanmu: <b>kapan data disimpan sebagai tree, dan kapan sebagai graph?</b>',
    contoh: 'Tree untuk data bertingkat dengan satu atasan langsung, seperti folder atau pengurus. Graph untuk data yang saling terhubung tanpa tingkat, seperti jalan antartempat atau pertemanan.',
    catatan: 'Sesuai Ayo, Refleksi di buku. Penilaian diri 1 menit, penjelasan berpasangan 2 menit.' },

  { tipe: 'ingat', id: 'tiket2', waktu: 4, n: 'Tutup', p: 2, label: 'Tiket keluar', judul: 'Tiga soal penutup', hitung: true, tp: 'TP2', durasi: 180, ajakan: 'Kerjakan sendiri di selembar kertas. Hasilnya menentukan bagian yang diulang sebelum materi berikutnya.',
    soal: [{ t: 'Jalan: A–B 3 km, B–C 4 km, A–C 9 km. Rute terpendek dari A ke C dan panjangnya?', j: 'A → B → C, 7 km' }, { t: 'Pada graph berarah hanya ada panah X → Y. Bisakah dari Y ke X?', j: 'Tidak bisa' }, { t: 'Batas 10 km. Rute terpendek ke T sepanjang 12 km. Apakah T terjangkau?', j: 'Tidak terjangkau' }],
    catatan: TIKET_CAT },

  { tipe: 'rekap', waktu: 1, n: 'Tutup', p: 2, label: 'Rekap', judul: 'Hasil belajarmu di materi ini', catatan: 'Tutup dengan rekap. Tandai "Materi ini sudah selesai" saat mengakhiri pertemuan. Materi berikutnya di buku: analisis data dengan teknik visualisasi (Bab I bagian C).' },

  /* ===== TAMBAHAN ===== */
  { tipe: 'kuis', id: 'kuis', waktu: 0, n: 'Tambahan', p: 0, label: 'Kuis', judul: 'Cek pemahamanmu', jumlah: { 1: 2, 2: 2, 3: 1 }, catatan: 'Lima soal acak dari seluruh materi, jadi dipakai sesudah pertemuan 2.' },
  { tipe: 'latihan', id: 'latihan', waktu: 0, n: 'Tambahan', p: 0, label: 'Latihan tambahan', judul: 'Soal selalu baru', levelNama: ['Satu langkah', 'Dua langkah', 'Bernalar'], catatan: 'Soal dibuat acak dengan graph berbeda dari seluruh materi.' }
];

/* BANK SOAL. tag: istilah, telusur. Graph acak ditulis sebagai daftar ruas. Jawaban berupa bilangan bulat positif. */
const beda = (o, ulang) => new Set([o.jawab, ...o.salah.map(s => s[0])]).size === o.salah.length + 1 && o.salah.every(s => Number.isInteger(s[0]) && s[0] > 0) && Number.isInteger(o.jawab) && o.jawab > 0 ? o : ulang();
/* Graph acak n simpul berlabel A, B, C, … dengan m ruas. Tak berarah selalu tersambung. */
function grafAcak(n, m, o = {}) {
  const L = i => String.fromCharCode(65 + i), ruas = [], ada = new Set(), kunci = (a, b) => o.arah ? a + '>' + b : [a, b].sort().join('-');
  const tambah = (a, b) => { if (a === b || ada.has(kunci(a, b))) return false; ada.add(kunci(a, b)); ruas.push([a, b, o.bobot ? R(1, 9) : 0]); return true; };
  if (!o.arah) for (let i = 1; i < n; i++) tambah(R(0, i - 1), i);
  let jaga = 0; while (ruas.length < m && jaga++ < 500) { const a = R(0, n - 1), b = R(0, n - 1); if (!o.arah || Math.random() < .5) tambah(a, b); else tambah(b, a); }
  const tulis = r => `${L(r[0])}${o.arah ? ' → ' : '–'}${L(r[1])}${o.bobot ? ` ${r[2]} km` : ''}`;
  const tg = i => ruas.filter(r => r[0] === i || (!o.arah && r[1] === i)).map(r => ({ ke: r[0] === i ? r[1] : r[0], w: r[2] }));
  const jarak = s => { const d = Array(n).fill(Infinity), sel = Array(n).fill(false); d[s] = 0; for (;;) { let u = -1; d.forEach((v, i) => { if (!sel[i] && v < Infinity && (u < 0 || v < d[u])) u = i; }); if (u < 0) break; sel[u] = true; tg(u).forEach(t => { if (d[u] + (o.bobot ? t.w : 1) < d[t.ke]) d[t.ke] = d[u] + (o.bobot ? t.w : 1); }); } return d; };
  return { n, ruas, L, tg, jarak, daftar: ruas.map(tulis).join(', ') };
}
const capai = (g, s, tg) => { const lihat = new Set([s]), antre = [s]; while (antre.length) { const u = antre.shift(); tg(u).forEach(t => { if (!lihat.has(t.ke)) { lihat.add(t.ke); antre.push(t.ke); } }); } return lihat.size - 1; };
const BANK = [
  { id: 'L1-G1', tag: 'istilah', level: 1, tp: 'TP1', kognitif: 'C2', tipe: 'gen', indikator: 'Menghitung tetangga suatu simpul', gen() { const g = grafAcak(R(5, 7), R(6, 9)), x = R(0, g.n - 1), d = g.tg(x).length; if (d < 2) return this.gen();
    return beda({ soal: `Graph: ${g.daftar}. Berapa banyak tetangga simpul ${g.L(x)}?`, jawab: d, label: 'simpul', salah: [[g.ruas.length, 'Itu banyak semua ruas.'], [d + 1, 'Simpul itu sendiri tidak dihitung.'], [d - 1, `Cari semua ruas yang memuat ${g.L(x)}, di kiri atau kanan tanda –.`]], petunjuk: ['Tetangga adalah simpul di ujung lain ruas.', `Tandai setiap ruas yang memuat ${g.L(x)}.`], langkah: [`ruas yang memuat ${g.L(x)}: ${g.ruas.filter(r => r[0] === x || r[1] === x).map(r => g.L(r[0]) + '–' + g.L(r[1])).join(', ')}`, `${d} tetangga`] }, () => this.gen()); } },
  { id: 'L2-G1', tag: 'istilah', level: 2, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menghitung ruas dari daftar tetangga', gen() { const g = grafAcak(R(5, 6), R(6, 8)), m = g.ruas.length;
    const daftar = [...Array(g.n).keys()].map(i => `${g.L(i)}: ${g.tg(i).map(t => g.L(t.ke)).sort().join(', ')}`).join('; ');
    return beda({ soal: `Daftar tetangga sebuah graph: ${daftar}. Berapa banyak ruasnya?`, jawab: m, label: 'ruas', salah: [[2 * m, 'Setiap ruas tertulis dua kali, di kedua ujungnya.'], [g.n, 'Itu banyak simpul.'], [m + 1, 'Hitung pasangan simpul yang terhubung, masing-masing sekali.']], petunjuk: ['Ruas A–B muncul di daftar A dan di daftar B.', 'Jumlahkan semua tetangga, lalu bagi dua.'], langkah: [`jumlah semua tetangga = ${2 * m}`, `ruas = ${2 * m} : 2 = ${m}`] }, () => this.gen()); } },
  { id: 'L3-G1', tag: 'istilah', level: 3, tp: 'TP1', kognitif: 'C4', tipe: 'gen', indikator: 'Menentukan simpul yang dapat dicapai pada graph berarah', gen() { const g = grafAcak(R(5, 7), R(6, 9), { arah: true }), x = R(0, g.n - 1), c = capai(g, x, g.tg), luar = g.tg(x).length;
    const tgBebas = i => g.ruas.filter(r => r[0] === i || r[1] === i).map(r => ({ ke: r[0] === i ? r[1] : r[0] })), bebas = capai(g, x, tgBebas); if (c < 2 || bebas === c) return this.gen();
    return beda({ soal: `Graph berarah: ${g.daftar}. Mengikuti arah panah, berapa simpul (selain ${g.L(x)}) yang bisa dicapai dari ${g.L(x)}?`, jawab: c, label: 'simpul', salah: [[bebas, 'Itu bila panah boleh dilawan.'], [luar, 'Itu hanya tujuan panah langsung; teruskan penelusurannya.'], [g.n - 1, 'Tidak semua simpul bisa dicapai.']], petunjuk: [`Mulai dari ${g.L(x)}, ikuti setiap panah yang keluar.`, 'Dari simpul yang tercapai, ikuti lagi panahnya. Jangan hitung simpul dua kali.'], langkah: [`tercapai ${c} simpul`] }, () => this.gen()); } },

  { id: 'L1-G2', tag: 'telusur', level: 1, tp: 'TP2', kognitif: 'C2', tipe: 'gen', indikator: 'Menghitung panjang rute', gen() { const g = grafAcak(R(5, 6), R(6, 8), { bobot: true }), j = [R(0, g.n - 1)];
    while (j.length < 4) { const p = g.tg(j[j.length - 1]).filter(t => !j.includes(t.ke)); if (!p.length) return this.gen(); j.push(P(p).ke); }
    const w = j.slice(1).map((b, k) => g.tg(j[k]).find(t => t.ke === b).w), tot = w.reduce((a, b) => a + b, 0), semua = g.ruas.reduce((a, r) => a + r[2], 0);
    return beda({ soal: `Jalan: ${g.daftar}. Berapa km panjang rute ${j.map(g.L).join(' → ')}?`, jawab: tot, label: 'km', salah: [[w[0] + w[1], 'Ruas terakhir belum dijumlahkan.'], [3, 'Itu banyak ruas, bukan panjangnya.'], [semua, 'Jumlahkan hanya ruas yang dilewati.']], petunjuk: ['Cari bobot setiap ruas pada rute.', `${g.L(j[0])}–${g.L(j[1])} = ${w[0]} km, lalu teruskan.`], langkah: [`${w.join(' + ')} = ${tot} km`] }, () => this.gen()); } },
  { id: 'L2-G2', tag: 'telusur', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan panjang rute terpendek', gen() { const g = grafAcak(R(5, 6), R(7, 9), { bobot: true }), a = 0, b = g.n - 1, d = g.jarak(a)[b];
    const lompat = []; let lv = [a], lihat = new Set([a]), best = {}; best[a] = 0;
    while (lv.length && !(b in best)) { const baru = {}; lv.forEach(u => g.tg(u).forEach(t => { if (lihat.has(t.ke)) return; const v = best[u] + t.w; if (!(t.ke in baru) || v < baru[t.ke]) baru[t.ke] = v; })); Object.keys(baru).forEach(k => { best[k] = baru[k]; lihat.add(+k); }); lv = Object.keys(baru).map(Number); lompat.push(1); }
    const f = best[b]; if (!(f > d)) return this.gen();
    return beda({ soal: `Jalan: ${g.daftar}. Berapa km panjang rute terpendek dari ${g.L(a)} ke ${g.L(b)}?`, jawab: d, label: 'km', salah: [[f, 'Itu rute dengan ruas paling sedikit; masih ada rute yang jumlah bobotnya lebih kecil.'], [lompat.length, 'Itu banyak ruas, bukan panjangnya.'], [d + R(1, 3), 'Bandingkan lagi semua rute.']], petunjuk: ['Tulis beberapa rute dari awal ke tujuan beserta panjangnya.', 'Rute dengan ruas paling sedikit belum tentu terpendek.'], langkah: [`rute ruas paling sedikit: ${f} km`, `rute terpendek: ${d} km`] }, () => this.gen()); } },
  { id: 'L3-G2', tag: 'telusur', level: 3, tp: 'TP2', kognitif: 'C4', tipe: 'gen', indikator: 'Menghitung simpul yang terjangkau dalam batas jarak', gen() { const g = grafAcak(R(6, 7), R(8, 10), { bobot: true }), d = g.jarak(0), urut = d.slice(1).sort((x, y) => x - y), k = urut[R(1, urut.length - 2)];
    const c = d.filter((v, i) => i > 0 && v <= k).length, langsung = g.tg(0).filter(t => t.w <= k).length; if (c === g.n - 1 || c < 2 || langsung === c) return this.gen();
    return beda({ soal: `Truk dari A hanya boleh menempuh paling jauh ${k} km. Jalan: ${g.daftar}. Berapa simpul selain A yang terjangkau?`, jawab: c, label: 'simpul', salah: [[langsung, 'Itu hanya yang punya jalan langsung dari A.'], [g.n - 1, 'Tidak semua simpul terjangkau.'], [c + 1, 'Hitung jarak terpendek ke setiap simpul; yang melebihi batas tidak terjangkau.']], petunjuk: ['Cari jarak terpendek dari A ke setiap simpul.', `Simpul dengan jarak terpendek ${k} km atau kurang terjangkau.`], langkah: [`jarak terpendek: ${d.slice(1).map((v, i) => g.L(i + 1) + ' ' + v).join(', ')}`, `${c} simpul paling jauh ${k} km`] }, () => this.gen()); } },

  { id: 'L1-01', level: 1, tp: 'TP1', kognitif: 'C1', tipe: 'pg', indikator: 'Mengenali istilah simpul', soal: 'Pada struktur data graph, sesuatu yang dihubungkan disebut …', opsi: ['simpul', 'ruas', 'bobot', 'panah'], kunci: 0, pembahasan: 'Simpul adalah yang dihubungkan; ruas adalah penghubungnya.' },
  { id: 'L1-02', level: 1, tp: 'TP1', kognitif: 'C1', tipe: 'bs', indikator: 'Memahami ruas', soal: 'Ruas adalah penghubung antarsimpul pada graph.', kunci: true, pembahasan: 'Ruas menghubungkan dua simpul.' },
  { id: 'L1-03', level: 1, tp: 'TP1', kognitif: 'C2', tipe: 'pg', indikator: 'Mengenali contoh data graph', soal: 'Contoh data yang cocok disimpan sebagai graph adalah …', opsi: ['jalur transportasi antarkota', 'daftar absen kelas', 'struktur folder komputer', 'tumpukan buku'], kunci: 0, pembahasan: 'Kota-kota saling terhubung oleh jalan tanpa tingkat.' },
  { id: 'L2-01', level: 2, tp: 'TP1', kognitif: 'C2', tipe: 'pg', indikator: 'Membaca graph berarah', soal: 'Graph berarah: Bima → Hasan, Hasan → Umar, Umar → Hasan. Siapa yang terhubung dua arah?', opsi: ['Hasan dan Umar', 'Bima dan Hasan', 'Bima dan Umar', 'tidak ada'], kunci: 0, pembahasan: 'Ada panah Hasan → Umar dan Umar → Hasan.' },
  { id: 'L2-02', level: 2, tp: 'TP2', kognitif: 'C2', tipe: 'bs', indikator: 'Memahami rute terpendek', soal: 'Pada graph berbobot, rute dengan ruas paling sedikit selalu merupakan rute terpendek.', kunci: false, pembahasan: 'Yang menentukan adalah jumlah bobotnya; rute memutar bisa lebih pendek.' },
  { id: 'L2-03', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'pg', indikator: 'Menghitung panjang rute', soal: 'Jalan: A–B 4 km, B–C 2 km, A–C 5 km. Panjang rute A → B → C adalah …', opsi: ['6 km', '5 km', '11 km', '2 km'], kunci: 0, pembahasan: '4 + 2 = 6 km.' },
  { id: 'L3-01', level: 3, tp: 'TP2', kognitif: 'C4', tipe: 'pg', indikator: 'Menentukan rute terpendek', soal: 'Jalan: A–B 2 km, A–C 6 km, B–C 3 km, C–D 2 km, B–D 7 km. Rute terpendek dari A ke D adalah …', opsi: ['A → B → C → D (7 km)', 'A → B → D (9 km)', 'A → C → D (8 km)', 'A → C → B → D (16 km)'], kunci: 0, pembahasan: 'A → B → C → D = 2 + 3 + 2 = 7 km, lebih pendek dari rute lain.' },
  { id: 'L3-02', level: 3, tp: 'TP2', kognitif: 'C4', tipe: 'pg', indikator: 'Menentukan simpul yang terjangkau', soal: 'Batas jarak 8 km dari A. Jalan: A–B 3 km, B–C 4 km, A–C 9 km, C–D 2 km. Simpul yang terjangkau adalah …', opsi: ['B dan C', 'B saja', 'B, C, dan D', 'C dan D'], kunci: 0, pembahasan: 'B 3 km, C lewat B 7 km, D 9 km (melebihi batas).' }
];
