/* @file: struktur-tree/isi.js. Seluruh isi materi ini. Mesinnya ada di folder mesin/. */
"use strict";
/* =====================================================================
   ===================  EDIT KONTEN DI SINI  ============================
   Isi: Struktur Data Tree (Informatika, Kelas IX). Mengikuti Bab I bagian A Buku Siswa Informatika Kelas IX Edisi Revisi (Kemendikbudristek 2025).
   Draf sebelum ada kesepakatan MGMP; urutan dan cakupannya boleh diubah.
   WAKTU: tiap pertemuan 2 JP x 35 menit = 70 menit, seluruhnya 2 pertemuan = 140 menit. Tanpa komputer murid (unplugged).
   Pertemuan 1: konsep tree dan menyusun tree dari data bertingkat. Pertemuan 2: menelusuri tree (labirin air) dan pohon aturan.
   Slide istilahpohon, susunpohon, labirin, dan keputusan dijelaskan di mesin/tree.js.
   ===================================================================== */
const CONFIG = {
  judul: 'Struktur Data Tree', mapel: 'Informatika', kelas: 'IX', fase: 'D',
  guru: 'Pak Hazz', sekolah: 'MTs An-Nawawi 01 Berjan', jenjang: 'mts', model: 'discovery',
  id: 'struktur-tree', singkat: 'Struktur Data Tree', pertemuan: 2, jp: 2, menitJP: 35,
  tp: { TP1: 'Menjelaskan struktur data tree (akar, simpul, parent, child, daun) dan menyusun tree dari data bertingkat.', TP2: 'Menelusuri struktur data tree untuk menyelesaikan masalah dan menentukan keputusan berdasarkan aturan.' },
  kbc: { cinta: ['Cinta Ilmu', 'Cinta Lingkungan'], dpl: ['Penalaran kritis', 'Kreativitas'],
    integrasi: 'Allah membuat perumpamaan kalimat yang baik seperti pohon yang baik: akarnya kuat dan cabangnya menjulang ke langit (QS. Ibrahim: 24). Ilmu juga bercabang dari akar yang kokoh. Pohon aturan memilah sampah membantu santri menjaga lingkungan pondok sebagai amanah dari Allah.',
    nilai: { t: 'Kamu menemukan baterai bekas di asrama. Telusuri pohon aturan pilah sampah: ke mana baterai itu dibuang? Apa sikapmu?', contoh: 'Bukan organik, tidak bisa didaur ulang, tetapi berbahaya, jadi disimpan di wadah khusus limbah B3. Aku memilah sampah karena menjaga lingkungan termasuk amanah.' } }
};

const PENENTU_CAT = 'Pertanyaan penentu. 1 menit berpikir sendiri, angkat kartu bersama, hitung, buka jawaban. 80% ke atas: lanjut. 50 sampai 79%: murid saling menjelaskan alasan 2 menit, lalu soal lain. Di bawah 50%: tekan tombol Ulang. Yang dibahas adalah alasannya, bukan siapa yang salah. Tanpa kartu: jari 1 sampai 4.';
const TIKET_CAT = 'Tiga menit mengerjakan, dua menit mencocokkan. Minta murid yang benar 2 atau 3 soal mengangkat tangan, lalu ketik jumlahnya. Bila di bawah 80%, tujuan ini ditandai "perlu diulang" saat pertemuan diakhiri lewat Ruang guru.';
const JALUR_CAT = 'Diferensiasi proses: tujuan sama, titik mulai dan bantuannya berbeda. Dampingi dulu kelompok Mengisi. Tombol Petunjuk dan Jawaban bekerja per tingkat. Soal baru mengganti semua soal dengan pohon lain.';
const JALUR_TUGAS = ['Gambar dulu pohonnya di kertas dari daftar hubungan parent → child. Dua benar tanpa petunjuk? Pindah ke Menambah.', 'Gambar pohon, lalu tandai simpul yang ditanya. Dua benar berturut-turut? Pindah ke Berbagi.', 'Selesaikan, lalu dampingi satu teman di tingkat Mengisi. Beri pertanyaan, bukan jawaban.'];
const AJAK_TIKET = 'Kerjakan sendiri di selembar kertas. Hasilnya dipakai untuk menyiapkan pertemuan berikutnya.';
const baris = t => t.split(' | ').join('<br>');
const POHON_MAIN = { q: 'Sudah salat Asar berjamaah?', ya: { q: 'Setoran hafalan sudah?', ya: { q: 'Cuaca cerah?', ya: { h: 'Boleh main di lapangan' }, tidak: { h: 'Main di aula saja' } }, tidak: { h: 'Setoran dulu' } }, tidak: { h: 'Belum boleh main' } };
const POHON_SAMPAH = { q: 'Sampah organik?', ya: { q: 'Bisa dijadikan kompos?', ya: { h: 'Komposter' }, tidak: { h: 'Tempat sampah organik' } }, tidak: { q: 'Bisa didaur ulang?', ya: { h: 'Pisahkan untuk daur ulang' }, tidak: { q: 'Berbahaya (B3)?', ya: { h: 'Wadah khusus B3' }, tidak: { h: 'Tempat sampah anorganik' } } } };

const SLIDES = [
  /* ===== PERTEMUAN 1: KONSEP TREE DAN MENYUSUN TREE ===== */
  { tipe: 'judul', waktu: 3, n: 'Buka', p: 1, judul: 'Struktur Data Tree',
    pasang: w => { adeganRak(w).tampil(2); w.querySelector('svg').setAttribute('preserveAspectRatio', 'xMidYMid meet'); }, sub: 'Rak kitab perpustakaan, bagan pengurus pondok, air yang mengalir di petak sawah, dan aturan memilah sampah. Bagaimana data bertingkat disimpan agar mudah dicari?',
    catatan: 'Materi ini dua pertemuan dan tanpa komputer murid. Pertemuan 1: konsep dan menyusun tree. Pertemuan 2: menelusuri tree. Draf ini mengikuti Bab I bagian A buku Informatika IX Edisi Revisi; sesuaikan bila MGMP menyepakati urutan lain.' },
  { tipe: 'materi', id: 'tujuan', waktu: 2, n: 'Buka', p: 1, label: 'Tujuan', judul: 'Apa yang akan kamu capai di materi ini?', penanda: 'TP', poin: [CONFIG.tp.TP1, CONFIG.tp.TP2],
    catatan: 'Tujuan pembelajaran ini rumusan kerja dari buku; cocokkan dengan CP dan ATP resmi madrasah.' },

  { tipe: 'cek', id: 'cek', waktu: 6, n: 'Buka', p: 1, label: 'Cek awal', judul: 'Seberapa isi gelasmu hari ini?', gelas: 'Gelas setiap orang tidak sama penuh, dan itu wajar. Kita lihat dulu isinya, lalu kita isi bersama.',
    soal: 'Kerjakan tiga soal ini di buku, sendiri, 3 menit. Tidak dinilai.',
    butir: [{ t: 'Sebutkan empat pilar berpikir komputasional.', j: 'Abstraksi, dekomposisi, pengenalan pola, algoritma' }, { t: 'Pada tumpukan (stack) piring, piring mana yang diambil pertama?', j: 'Yang terakhir ditaruh (paling atas)' }, { t: 'Silsilah keluarga paling mudah digambar dalam bentuk apa?', j: 'Bagan bercabang dari kakek-nenek ke bawah' }],
    jalur: ['Berpikir komputasional, dengan petunjuk', 'Struktur data stack dari kelas VIII', 'Data bertingkat, lalu membantu teman'],
    catatan: 'Sesuai Ayo, Mengingat Kembali di buku. Nomor 3 langsung membuka konsep tree.' },

  { tipe: 'cerita', id: 'cerita1', waktu: 5, n: 'Niteni', p: 1, label: 'Dunia nyata', judul: 'Rak kitab perpustakaan pondok', adegan: adeganRak, detik: 60,
    kisah: ['Perpustakaan pondok punya ratusan kitab dan buku yang ditaruh campur aduk.', 'Pengurus mengelompokkan: kitab dan buku umum; kitab dibagi lagi menjadi Fikih, Hadis, dan Nahwu.', 'Sekarang santri yang mencari kitab Safinah tinggal mengikuti cabangnya.'],
    tanya: '<b>Mengapa susunan bertingkat membuat kitab lebih cepat ditemukan?</b> Di mana lagi kamu melihat susunan seperti ini?',
    catatan: 'Mirip ilustrasi penyimpanan alat makan di buku. Tampung contoh murid: folder komputer, silsilah, struktur organisasi, daftar isi buku.' },

  { tipe: 'istilahpohon', id: 'eks1', waktu: 12, n: 'Niteni', p: 1, label: 'Eksplorasi', judul: 'Mengenal bagian-bagian tree',
    soal: [{ n: '1. Pohon A sampai F', pohon: 'A(B(E,F),C,D)', tugas: [{ t: 'Ketuk akar (root): simpul paling atas.', jawab: ['A'] }, { t: 'Ketuk parent dari E.', jawab: ['B'], salah: 'Parent adalah simpul tepat di atasnya.' }, { t: 'Ketuk semua child dari A.', jawab: ['B', 'C', 'D'], salah: 'Child A adalah simpul yang langsung tersambung di bawah A.' }, { t: 'Ketuk semua daun (leaf): simpul tanpa child.', jawab: ['C', 'D', 'E', 'F'], salah: 'Daun tidak punya simpul di bawahnya.' }], tanya: 'Kerjakan tugas 1 sampai 4. Ketuk simpul, lalu periksa.', a: 'Tree terdiri atas simpul yang dihubungkan jalur. Akar di paling atas; setiap simpul selain akar punya tepat satu parent; simpul tanpa child disebut daun.' },
           { n: '2. Folder komputer', pohon: 'Dokumen(Tugas(Matematika,Informatika),Foto(Ziarah,Lomba),Surat)', tugas: [{ t: 'Ketuk akar.', jawab: ['Dokumen'] }, { t: 'Ketuk parent dari Lomba.', jawab: ['Foto'] }, { t: 'Ketuk semua simpul yang punya child.', jawab: ['Dokumen', 'Tugas', 'Foto'], salah: 'Simpul yang punya child adalah folder yang berisi folder lain.' }, { t: 'Ketuk semua daun.', jawab: ['Matematika', 'Informatika', 'Ziarah', 'Lomba', 'Surat'] }], tanya: 'Folder di komputer juga tree. Kerjakan keempat tugasnya.', a: 'Folder utama adalah akar, subfolder adalah child, dan folder atau berkas paling ujung adalah daun. Karena itu berkas mudah dicari dengan mengikuti jalurnya.' }],
    catatan: 'Sesuai Gambar 1.5 dan 1.6 buku. Minta murid menebak bersama dengan menunjuk sebelum mengetuk.' },

  { tipe: 'konsep', id: 'konsep1', waktu: 8, n: 'Niteni', p: 1, label: 'Konsep', judul: 'Struktur data tree',
    tab: [{ n: 'Struktur data', h: '<p>Cara mengatur dan menyimpan data agar mudah digunakan. Di kelas VIII kamu sudah mengenal stack (tumpukan).</p>' },
          { n: 'Tree', h: '<p>Struktur data bertingkat (hierarki) seperti pohon terbalik: akar di atas, cabang dan daun ke bawah. Terdiri atas <b>simpul</b> yang dihubungkan <b>jalur</b>.</p>' },
          { n: 'Istilah', h: '<ul><li><b>Akar (root)</b>: simpul paling awal.</li><li><b>Parent</b>: simpul tepat di atas suatu simpul.</li><li><b>Child</b>: simpul tepat di bawah suatu simpul.</li><li><b>Daun (leaf)</b>: simpul tanpa child.</li></ul>' },
          { n: 'Contoh', h: '<ul><li>Folder komputer</li><li>Struktur organisasi OSIS atau pondok</li><li>Silsilah keluarga</li><li>Daftar isi buku: bab, subbab, bagian</li></ul>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Akar di bawah seperti pohon sungguhan.</b> Pada tree, akar di atas.</li><li><b>Satu simpul punya dua parent.</b> Setiap simpul selain akar punya tepat satu parent.</li><li><b>Akar juga daun.</b> Akar punya child, kecuali pohonnya hanya satu simpul.</li></ul>' }],
    catatan: 'Tanyakan karakteristik data yang cocok disimpan sebagai tree: ada hubungan atas-bawah (hierarki) dan setiap data punya satu atasan langsung.' },

  { tipe: 'susunpohon', id: 'eks1b', waktu: 10, n: 'Nirokke', p: 1, label: 'Aktivitas', judul: 'Menyusun tree dari data bertingkat',
    soal: [{ n: '1. Pengurus pondok', akar: 'Pengasuh', kartu: [['Bagian Keamanan', 'Ketua Pondok'], ['Ketua Pondok', 'Pengasuh'], ['Wali Kelas IX', 'Kepala Madrasah'], ['Kepala Madrasah', 'Pengasuh'], ['Bagian Kebersihan', 'Ketua Pondok'], ['Bagian Pendidikan', 'Ketua Pondok']], tanya: 'Pengasuh membawahi Ketua Pondok dan Kepala Madrasah. Ketua Pondok: Keamanan, Kebersihan, Pendidikan. Kepala Madrasah: Wali Kelas IX.', a: 'Setiap kartu dipasang di bawah atasan langsungnya, jadi tree disusun dari akar ke bawah.' },
           { n: '2. Pengurus OSIS', akar: 'Kepala Madrasah', kartu: [['Ketua OSIS', 'Pembina OSIS'], ['Sekretaris', 'Ketua OSIS'], ['Pembina OSIS', 'Kepala Madrasah'], ['Bendahara', 'Ketua OSIS'], ['Seksi Ibadah', 'Ketua OSIS'], ['Seksi Kebersihan', 'Ketua OSIS']], tanya: 'Kepala Madrasah → Pembina OSIS → Ketua OSIS. Ketua OSIS membawahi Sekretaris, Bendahara, dan dua seksi.', a: 'Tree memperlihatkan siapa paling tinggi dan kepada siapa setiap pengurus bertanggung jawab (Gambar 1.7 buku).' }],
    catatan: 'Minta satu murid maju menunjuk di layar. Teman lain menyetujui atau membantah dengan alasan.' },

  { tipe: 'benar-salah', id: 'bs1', waktu: 4, n: 'Nirokke', p: 1, label: 'Kuis cepat', judul: 'Benar atau salah?',
    pernyataan: [{ t: 'Pada struktur data tree, akar berada di paling atas.', j: true, a: 'Tree digambar seperti pohon terbalik.' }, { t: 'Daun adalah simpul yang tidak punya child.', j: true, a: 'Daun berada di ujung paling bawah cabang.' }, { t: 'Satu simpul boleh punya dua parent.', j: false, a: 'Setiap simpul selain akar punya tepat satu parent.' }, { t: 'Antrean di kantin cocok disimpan sebagai tree.', j: false, a: 'Antrean tidak bertingkat; urutannya lurus.' }],
    catatan: 'Murid menjawab dulu di buku, baru ketuk jawaban.' },

  { tipe: 'penentu', id: 'penentu1', waktu: 5, n: 'Nirokke', p: 1, label: 'Penentu', judul: 'Konsep tree', tp: ['TP1'], ulang: 'eks1',
    soal: [{ id: 'P-01', tp: 'TP1', soal: 'Tree: A punya child B dan C; B punya child D dan E; C punya child F. Simpul daunnya adalah …', kunci: 0, alasan: 'D, E, dan F tidak punya child.',
             opsi: [{ t: 'D, E, F' }, { t: 'A', s: 'A adalah akar.' }, { t: 'B, C', s: 'B dan C masih punya child.' }, { t: 'A, D, E, F', s: 'A punya child, jadi bukan daun.' }] },
           { id: 'P-02', tp: 'TP1', soal: 'Data yang paling cocok disimpan dengan struktur data tree adalah …', kunci: 0, alasan: 'Struktur pengurus bertingkat: setiap pengurus punya satu atasan langsung.',
             opsi: [{ t: 'struktur pengurus OSIS' }, { t: 'antrean di kantin', s: 'Antrean berurutan lurus, tidak bertingkat.' }, { t: 'tumpukan piring', s: 'Itu stack: yang terakhir ditaruh diambil pertama.' }, { t: 'daftar hadir urut absen', s: 'Daftar urut tidak punya hubungan atas-bawah.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur1', waktu: 10, n: 'Nirokke', p: 1, label: 'Latihan bertingkat', judul: 'Isi gelasmu dari tempatmu sekarang', durasi: 480, banyak: [2, 2, 1], tag: 'istilah', soal: 'Kerjakan soal di tingkatmu. <b>Gambar pohonnya dulu di kertas.</b>', tugas: JALUR_TUGAS, catatan: '8 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket1', waktu: 5, n: 'Tiket', p: 1, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP1', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'Apa nama simpul paling atas pada tree?', j: 'Akar (root)' }, { t: 'Tree: P → Q, R; Q → S. Sebutkan semua daunnya.', j: 'R dan S' }, { t: 'Sebutkan satu contoh data yang cocok disimpan sebagai tree.', j: 'Misalnya folder komputer atau struktur organisasi' }], catatan: TIKET_CAT },

  /* ===== PERTEMUAN 2: MENELUSURI TREE ===== */
  { tipe: 'ingat', id: 'ingat2', waktu: 5, n: 'Ingat', p: 2, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP1'],
    soal: [{ t: 'Apa arti parent?', j: 'Simpul tepat di atas suatu simpul' }, { t: 'Tree: A → B, C; C → D, E. Child dari C?', j: 'D dan E' }, { t: 'Berapa banyak daun pada tree di soal 2?', j: '3 (B, D, E)' }, { t: 'Soal lama: struktur data apa yang mengambil data terakhir masuk lebih dulu?', j: 'Stack (tumpukan)' }],
    catatan: 'Nomor 2 dan 3 menyiapkan kegiatan menelusuri tree hari ini.' },

  { tipe: 'cerita', id: 'cerita2', waktu: 6, n: 'Niteni', p: 2, label: 'Dunia nyata', judul: 'Air mengisi petak sawah pondok', adegan: adeganSawah, detik: 60,
    kisah: ['Sawah pondok dibagi menjadi petak-petak. Air masuk dari satu petak sumber.', 'Setiap jam, air mengisi petak kosong yang bersebelahan dengan petak berair. Petak batu tidak bisa diisi.', 'Pada jam pertama empat petak terisi, jam kedua empat petak lagi.'],
    tanya: '<b>Setelah berapa jam semua petak terisi?</b> Bagaimana menggambarkan aliran airnya sebagai tree?',
    catatan: 'Ini versi pondok dari aktivitas labirin air di buku (IK-BK-AD-A01-I). Jawaban: 3 jam.' },

  { tipe: 'labirin', id: 'eks2', waktu: 11, n: 'Niteni', p: 2, label: 'Eksplorasi', judul: 'Labirin air dan pohon alirannya',
    soal: [{ n: '1. Sawah pondok', peta: ['...#', '.S..', '#...'], tanya: 'Tekan Jam berikutnya sampai semua petak terisi, lalu lihat pohon alirannya.', a: 'Sumber menjadi akar. Petak yang terisi pada jam ke-k ada di tingkat ke-k di bawah akar. Waktu sampai semua terisi sama dengan banyak jalur dari akar ke daun terjauh.' },
           { n: '2. Labirin besar', peta: ['..#..', '.#...', '..S#.', '#....', '..#..'], tanya: 'Labirin seperti di buku. Tebak dulu ruang mana yang terakhir terisi, lalu periksa.', a: 'Daun terjauh dari akar adalah ruang yang terakhir terisi. Untuk tahu jalur air ke suatu ruang, telusuri tree dari ruang itu naik ke parent sampai akar.' }],
    catatan: 'Bila dua ruang berair sama-sama bersebelahan dengan satu ruang kosong, alat memilih salah satu sebagai parent. Pilihan lain juga benar; yang penting tingkatnya sama.' },

  { tipe: 'konsep', id: 'konsep2', waktu: 6, n: 'Niteni', p: 2, label: 'Konsep', judul: 'Menelusuri tree',
    tab: [{ n: 'Menelusuri', h: '<p>Bergerak dari akar mengikuti jalur ke child, atau dari suatu simpul naik ke parent sampai akar. Penelusuran dipakai untuk mencari data atau jalur.</p>' },
          { n: 'Tingkat', h: '<p>Banyak jalur dari akar ke suatu simpul. Pada labirin air, tingkat sama dengan jam ruang itu terisi.</p>' },
          { n: 'Pohon aturan', h: '<p>Tree juga bisa menyimpan aturan: setiap simpul berisi pertanyaan, setiap cabang berisi jawaban (ya atau tidak), dan setiap daun berisi keputusan.</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Menghitung simpul, bukan jalur.</b> Jam ke-k dihitung dari banyak jalur.</li><li><b>Melompati pertanyaan.</b> Pohon aturan ditelusuri satu per satu dari akar.</li></ul>' }],
    catatan: 'Sambungkan dengan pertanyaan buku: telusuri tree untuk menentukan jalur air menuju suatu ruang.' },

  { tipe: 'keputusan', id: 'eks2b', waktu: 10, n: 'Nirokke', p: 2, label: 'Aktivitas', judul: 'Menelusuri pohon aturan',
    soal: [{ n: '1. Boleh main bola?', pohon: POHON_MAIN, kasus: [{ t: 'Ali sudah salat Asar berjamaah dan sudah setoran, tetapi hujan.', h: 'Main di aula saja' }, { t: 'Budi sudah salat Asar berjamaah, cuaca cerah, tetapi belum setoran.', h: 'Setoran dulu' }, { t: 'Umar belum salat Asar.', h: 'Belum boleh main' }], tanya: 'Telusuri pohon untuk setiap kasus. Jawab Ya atau Tidak di setiap pertanyaan.', a: 'Pohon aturan selalu ditelusuri dari akar. Setiap jawaban memilih satu cabang, sampai tiba di daun yang berisi keputusan.' },
           { n: '2. Pilah sampah', pohon: POHON_SAMPAH, kasus: [{ t: 'Kulit pisang dari dapur pondok.', h: 'Komposter' }, { t: 'Botol plastik bekas air minum.', h: 'Pisahkan untuk daur ulang' }, { t: 'Baterai bekas jam dinding.', h: 'Wadah khusus B3' }, { t: 'Bungkus mi instan berlapis aluminium.', h: 'Tempat sampah anorganik' }], tanya: 'Telusuri pohon pilah sampah untuk keempat sampah.', a: 'Pohon aturan membuat keputusan konsisten: siapa pun yang menelusurinya akan sampai ke keputusan yang sama untuk kasus yang sama.' }],
    catatan: 'Soal 2 diambil dari Ayo, Bereksplorasi buku (penanganan sampah). Bungkus mi berlapis aluminium umumnya tidak diterima pendaur ulang; sesuaikan dengan aturan bank sampah setempat.' },

  { tipe: 'penentu', id: 'penentu2', waktu: 5, n: 'Nirokke', p: 2, label: 'Penentu', judul: 'Menelusuri tree', tp: ['TP2'], ulang: 'eks2',
    soal: [{ id: 'P-03', tp: 'TP2', soal: 'Pohon aliran labirin air: jalur terpanjang dari akar ke daun terdiri atas 4 jalur. Semua ruang terisi setelah …', kunci: 0, alasan: 'Setiap jalur berarti satu jam, jadi 4 jam.',
             opsi: [{ t: '4 jam' }, { t: '5 jam', s: 'Itu banyak simpul pada jalur, termasuk akar; yang dihitung jalurnya.' }, { t: '3 jam', s: 'Hitung lagi jalurnya dari akar sampai daun.' }, { t: 'sebanyak semua ruang', s: 'Beberapa ruang terisi pada jam yang sama.' }] },
           { id: 'P-04', tp: 'TP2', soal: 'Pada pohon "boleh main bola", Salma sudah salat Asar berjamaah, sudah setoran, dan cuaca cerah. Keputusannya …', kunci: 0, alasan: 'Ya, ya, ya menuju daun "Boleh main di lapangan".',
             opsi: [{ t: 'Boleh main di lapangan' }, { t: 'Main di aula saja', s: 'Itu untuk cuaca tidak cerah.' }, { t: 'Setoran dulu', s: 'Salma sudah setoran.' }, { t: 'Belum boleh main', s: 'Salma sudah salat Asar berjamaah.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur2', waktu: 7, n: 'Nirokke', p: 2, label: 'Latihan bertingkat', judul: 'Lanjutkan isi gelasmu', durasi: 300, banyak: [2, 2, 1], tag: 'telusur', soal: 'Kerjakan soal di tingkatmu. <b>Hitung jalurnya, bukan simpulnya.</b>', tugas: JALUR_TUGAS, catatan: '5 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'juara', id: 'juara', waktu: 5, n: 'Nambahi', p: 2, label: 'Soal juara', judul: 'Pilih satu soal, pikirkan sampai tuntas', durasi: 240,
    aturan: 'Empat menit. Dua menit pertama tanpa petunjuk. Tulis yang sudah dicoba, termasuk yang gagal.',
    soal: [{ id: 'J-01', tp: 'TP2', judul: 'Turnamen antarkamar', t: 'Delapan kamar bertanding sepak bola dengan sistem gugur. Bagan pertandingannya berbentuk tree dengan juara sebagai akar.<br><br><b>a.</b> Berapa pertandingan sampai ada juara?<br><b>b.</b> Berapa babak yang dimainkan?<br><b>c.</b> Bila ada 16 kamar, berapa pertandingan dan berapa babak?', petunjuk: ['Setiap pertandingan menggugurkan satu tim.', 'Setiap babak, banyak tim menjadi setengahnya.'],
             jawab: '<b>a.</b> 7 pertandingan (7 tim gugur). <b>b.</b> 3 babak (8 → 4 → 2 → 1). <b>c.</b> 15 pertandingan dan 4 babak.' },
           { id: 'J-02', tp: 'TP1', judul: 'Folder tugas', t: 'Folder Tugas berisi subfolder Matematika, Informatika, dan Fikih. Folder Matematika berisi Bab1 dan Bab2. Folder Informatika berisi Tree. Folder Bab1 berisi 3 berkas.<br><br><b>a.</b> Gambar tree-nya (berkas boleh ditulis satu simpul "3 berkas").<br><b>b.</b> Tulis jalur dari Tugas menuju berkas di Bab1.<br><b>c.</b> Simpul mana saja yang menjadi daun?', petunjuk: ['Tugas adalah akar.', 'Daun adalah folder kosong atau berkas.'],
             jawab: '<b>b.</b> Tugas → Matematika → Bab1 → berkas. <b>c.</b> Berkas di Bab1, Bab2, Tree, dan Fikih (bila Bab2 dan Fikih tidak berisi apa pun).' },
           { id: 'J-03', tp: 'TP2', judul: 'Pohon seragam', t: 'Rancang pohon aturan untuk memilih seragam santri: Senin dan Selasa seragam putih, Rabu dan Kamis batik, Jumat bebas rapi, Sabtu pramuka. Bila ada upacara, selalu seragam putih.<br><br><b>a.</b> Pertanyaan apa yang sebaiknya menjadi akar? Mengapa?<br><b>b.</b> Gambar pohon aturannya.<br><b>c.</b> Telusuri untuk hari Kamis tanpa upacara.', petunjuk: ['Aturan yang mengalahkan aturan lain sebaiknya ditanyakan lebih dulu.', 'Setelah itu tanyakan harinya.'],
             jawab: '<b>a.</b> "Ada upacara?" karena aturan itu berlaku apa pun harinya. <b>c.</b> Upacara? tidak → hari Rabu atau Kamis? ya → batik.' }],
    catatan: 'J-03 jawabannya bisa beragam; nilai susunan pertanyaannya, bukan bentuk gambarnya.' },

  { tipe: 'karya', id: 'karya', waktu: 7, n: 'Nambahi', p: 2, label: 'Karya', judul: 'Pilih bentuk karyamu', durasi: 300,
    soal: 'Tunjukkan pemahamanmu dengan cara yang paling kamu sukai. Kelompok 3 atau 4 santri, cukup setengah halaman buku.',
    pilihan: [
      { t: '<b>Tree pengurus</b> kelas atau kamar. Tandai akar dan daunnya.', c: 'Akar: ketua kamar. Child: seksi kebersihan dan seksi keamanan. Daun: anggota tiap seksi.' },
      { t: '<b>Tree keputusan</b> dengan dua pertanyaan. Teman menelusurinya.', c: 'Hujan? Ya: pakai payung. Tidak: tanya lagi, panas? Ya: pakai topi. Tidak: langsung berangkat.' },
      { t: 'Jelaskan <b>mengapa folder di komputer berbentuk tree</b>.', c: 'Ada satu folder utama, lalu bercabang ke folder di dalamnya. Setiap file ditemukan dengan menelusuri cabangnya.' }],
    catatan: 'Nambahi dan diferensiasi produk: kelompok memilih menggambar, menulis, atau berbicara. Kriterianya sama untuk ketiganya: benar, jelas, ada alasan. 5 menit bekerja, 2 menit bertukar karya dengan kelompok sebelah; yang memilih berbicara menyampaikannya saat bertukar. Ketuk Contoh hanya bila kelompok buntu. Karya yang belum selesai diteruskan di asrama.' },

  { tipe: 'refleksi', id: 'refleksi', waktu: 3, n: 'Tutup', p: 2, label: 'Refleksi', judul: 'Sekarang, seberapa penuh gelasmu?',
    tujuan: [{ t: 'Aku bisa menyebut akar, parent, child, dan daun pada tree.', ulang: 'eks1' }, { t: 'Aku bisa menyusun tree dari data bertingkat.', ulang: 'eks1b' }, { t: 'Aku bisa menelusuri tree untuk mencari jalur dan keputusan.', ulang: 'eks2b' }],
    tiket: 'Jelaskan kepada temanmu: <b>apa untungnya menyimpan data sebagai tree?</b>',
    contoh: 'Data bertingkat jadi mudah dicari dengan mengikuti cabang, hubungan atas-bawahnya terlihat jelas, dan aturan bisa ditelusuri langkah demi langkah sampai keputusan.',
    catatan: 'Sesuai Ayo, Refleksi di buku. Penilaian diri 1 menit, penjelasan berpasangan 2 menit.' },

  { tipe: 'ingat', id: 'tiket2', waktu: 4, n: 'Tutup', p: 2, label: 'Tiket keluar', judul: 'Tiga soal penutup', hitung: true, tp: 'TP2', durasi: 180, ajakan: 'Kerjakan sendiri di selembar kertas. Hasilnya menentukan bagian yang diulang sebelum materi berikutnya.',
    soal: [{ t: 'Tree: A → B, C; B → D; D → E. Berapa jalur dari A ke E?', j: '3' }, { t: 'Telusuri pohon pilah sampah untuk daun kering.', j: 'Organik, bisa dikompos: komposter' }, { t: 'Labirin: pohon alirannya setinggi 5 jalur. Berapa jam sampai penuh?', j: '5 jam' }],
    catatan: TIKET_CAT },

  { tipe: 'rekap', waktu: 1, n: 'Tutup', p: 2, label: 'Rekap', judul: 'Hasil belajarmu di materi ini', catatan: 'Tutup dengan rekap. Tandai "Materi ini sudah selesai" saat mengakhiri pertemuan. Materi berikutnya di buku: Struktur Data Graph.' },

  /* ===== TAMBAHAN ===== */
  { tipe: 'kuis', id: 'kuis', waktu: 0, n: 'Tambahan', p: 0, label: 'Kuis', judul: 'Cek pemahamanmu', jumlah: { 1: 2, 2: 2, 3: 1 }, catatan: 'Lima soal acak dari seluruh materi, jadi dipakai sesudah pertemuan 2.' },
  { tipe: 'latihan', id: 'latihan', waktu: 0, n: 'Tambahan', p: 0, label: 'Latihan tambahan', judul: 'Soal selalu baru', levelNama: ['Satu langkah', 'Dua langkah', 'Bernalar'], catatan: 'Soal dibuat acak dengan pohon berbeda dari seluruh materi.' }
];

/* BANK SOAL. tag: istilah, telusur. Pohon acak ditulis sebagai daftar parent → child. Jawaban berupa bilangan bulat positif. */
const beda = (o, ulang) => new Set([o.jawab, ...o.salah.map(s => s[0])]).size === o.salah.length + 1 && o.salah.every(s => Number.isInteger(s[0]) && s[0] > 0) && Number.isInteger(o.jawab) && o.jawab > 0 ? o : ulang();
/* Pohon acak n simpul berlabel A, B, C, …; setiap simpul paling banyak 3 child. */
function pohonAcak(n) {
  const par = [-1], anak = [[]];
  for (let i = 1; i < n; i++) { let p; do p = R(0, i - 1); while (anak[p].length >= 3); par.push(p); anak.push([]); anak[p].push(i); }
  const L = i => String.fromCharCode(65 + i), dalam = i => par[i] < 0 ? 0 : dalam(par[i]) + 1;
  const daftar = anak.map((c, i) => c.length ? `${L(i)} → ${c.map(L).join(', ')}` : '').filter(Boolean).join('; ');
  return { n, par, anak, L, dalam, daftar, daun: anak.filter(c => !c.length).length, tinggi: Math.max(...anak.map((_, i) => dalam(i))) };
}
const BANK = [
  { id: 'L1-G1', tag: 'istilah', level: 1, tp: 'TP1', kognitif: 'C2', tipe: 'gen', indikator: 'Menghitung banyak daun', gen() { const t = pohonAcak(R(6, 9));
    return beda({ soal: `Tree: ${t.daftar}. Berapa banyak daun?`, jawab: t.daun, label: 'daun', salah: [[t.n, 'Itu banyak semua simpul.'], [t.n - t.daun, 'Itu simpul yang punya child; daun justru tidak punya child.'], [t.daun + 1, 'Akar bukan daun karena punya child.']], petunjuk: ['Gambar pohonnya dari daftar parent → child.', 'Daun adalah simpul yang tidak pernah muncul di sebelah kiri tanda →.'], langkah: [`simpul yang punya child: ${t.n - t.daun}`, `daun = ${t.n} − ${t.n - t.daun} = ${t.daun}`] }, () => this.gen()); } },
  { id: 'L2-G1', tag: 'istilah', level: 2, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menghitung jalur dari akar ke suatu simpul', gen() { const t = pohonAcak(R(7, 10)), i = [...Array(t.n).keys()].filter(j => t.dalam(j) >= 2); if (!i.length) return this.gen(); const x = P(i), d = t.dalam(x);
    const jalan = []; for (let j = x; j >= 0; j = t.par[j]) jalan.unshift(t.L(j));
    return beda({ soal: `Tree: ${t.daftar}. Berapa banyak jalur dari akar A ke simpul ${t.L(x)}?`, jawab: d, label: 'jalur', salah: [[d + 1, 'Itu banyak simpul yang dilewati, termasuk A; hitung jalurnya.'], [d > 1 ? d - 1 : d + 2, 'Telusuri lagi dari A sampai simpul itu.'], [t.n, 'Itu banyak semua simpul.']], petunjuk: ['Telusuri dari simpul itu naik ke parent sampai A.', `Jalurnya: ${jalan.slice(0, 2).join(' → ')} → …`], langkah: [`${jalan.join(' → ')}`, `banyak jalur ${d}`] }, () => this.gen()); } },
  { id: 'L3-G1', tag: 'istilah', level: 3, tp: 'TP1', kognitif: 'C4', tipe: 'gen', indikator: 'Menentukan tinggi tree', gen() { const t = pohonAcak(R(8, 11)); if (t.tinggi < 3) return this.gen();
    return beda({ soal: `Tree: ${t.daftar}. Berapa banyak jalur pada rute terpanjang dari akar ke daun?`, jawab: t.tinggi, label: 'jalur', salah: [[t.tinggi + 1, 'Itu banyak simpul pada rute, bukan jalurnya.'], [t.daun, 'Itu banyak daun.'], [t.tinggi - 1, 'Cari daun yang paling jauh dari akar.']], petunjuk: ['Gambar pohonnya, lalu cari daun paling bawah.', 'Hitung jalur dari A ke daun itu.'], langkah: [`daun terjauh berada ${t.tinggi} jalur dari A`] }, () => this.gen()); } },

  { id: 'L1-G2', tag: 'telusur', level: 1, tp: 'TP2', kognitif: 'C2', tipe: 'gen', indikator: 'Menghitung banyak child suatu simpul', gen() { const t = pohonAcak(R(6, 9)), i = [...Array(t.n).keys()].filter(j => t.anak[j].length >= 2); if (!i.length) return this.gen(); const x = P(i), c = t.anak[x].length;
    const turunan = j => t.anak[j].reduce((s, k) => s + 1 + turunan(k), 0);
    return beda({ soal: `Tree: ${t.daftar}. Berapa banyak child simpul ${t.L(x)}?`, jawab: c, label: 'child', salah: [[turunan(x) === c ? c + 2 : turunan(x), 'Itu semua simpul di bawahnya; child hanya yang langsung tersambung.'], [c + 1, 'Simpul itu sendiri tidak dihitung.'], [c > 1 ? c - 1 : c + 3, `Lihat lagi daftar ${t.L(x)} → … .`]], petunjuk: ['Child adalah simpul tepat di bawahnya.', `Cari "${t.L(x)} →" di daftar.`], langkah: [`${t.L(x)} → ${t.anak[x].map(t.L).join(', ')}`, `${c} child`] }, () => this.gen()); } },
  { id: 'L2-G2', tag: 'telusur', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan jam suatu ruang terisi pada labirin air', gen() { const t = pohonAcak(R(7, 10)), i = [...Array(t.n).keys()].filter(j => t.dalam(j) >= 2); if (!i.length) return this.gen(); const x = P(i), d = t.dalam(x);
    return beda({ soal: `Pohon aliran labirin air dengan sumber A: ${t.daftar}. Setiap ruang terisi penuh dalam 1 jam. Ruang ${t.L(x)} terisi pada jam ke berapa?`, jawab: d, label: '', salah: [[d + 1, 'Sumber A sudah berair di jam 0; hitung jalurnya.'], [t.tinggi === d ? d + 2 : t.tinggi, 'Itu jam semua ruang terisi.'], [t.n, 'Ruang yang setingkat terisi bersamaan.']], petunjuk: ['Jam terisi = banyak jalur dari A.', `Telusuri ${t.L(x)} naik ke parent sampai A.`], langkah: [`${t.L(x)} berada ${d} jalur dari A`, `jam ke-${d}`] }, () => this.gen()); } },
  { id: 'L3-G2', tag: 'telusur', level: 3, tp: 'TP2', kognitif: 'C4', tipe: 'gen', indikator: 'Menghitung ruang yang terisi pada jam tertentu', gen() { const t = pohonAcak(R(8, 11)), k = R(1, Math.max(1, t.tinggi)), m = [...Array(t.n).keys()].filter(j => t.dalam(j) === k).length, sampai = [...Array(t.n).keys()].filter(j => t.dalam(j) <= k && j > 0).length; if (m < 2) return this.gen();
    return beda({ soal: `Pohon aliran labirin air dengan sumber A: ${t.daftar}. Berapa ruang yang terisi tepat pada jam ke-${k}?`, jawab: m, label: 'ruang', salah: [[sampai === m ? m + 1 : sampai, `Itu semua ruang yang terisi sampai jam ke-${k}.`], [k, 'Jam ke berapa bukan banyak ruangnya.'], [m + 2 === sampai ? m + 3 : m + 2, `Hitung simpul yang tepat ${k} jalur dari A.`]], petunjuk: [`Ruang yang terisi jam ke-${k} berada tepat ${k} jalur dari A.`, 'Gambar pohon per tingkat.'], langkah: [`tingkat ${k}: ${[...Array(t.n).keys()].filter(j => t.dalam(j) === k).map(t.L).join(', ')}`, `${m} ruang`] }, () => this.gen()); } },

  { id: 'L1-01', level: 1, tp: 'TP1', kognitif: 'C1', tipe: 'pg', indikator: 'Mengenali letak akar', soal: 'Pada struktur data tree, akar (root) terletak di …', opsi: ['paling atas', 'paling bawah', 'ujung setiap cabang', 'tengah pohon'], kunci: 0, pembahasan: 'Tree digambar seperti pohon terbalik; akar di paling atas.' },
  { id: 'L1-02', level: 1, tp: 'TP1', kognitif: 'C1', tipe: 'bs', indikator: 'Memahami daun', soal: 'Daun (leaf) adalah simpul yang tidak memiliki child.', kunci: true, pembahasan: 'Daun berada di ujung cabang dan tidak punya simpul di bawahnya.' },
  { id: 'L1-03', level: 1, tp: 'TP1', kognitif: 'C2', tipe: 'pg', indikator: 'Mengenali contoh data tree', soal: 'Contoh penyimpanan data berbentuk tree adalah …', opsi: ['folder di komputer', 'antrean pembeli', 'tumpukan buku', 'daftar belanja'], kunci: 0, pembahasan: 'Folder utama berisi subfolder yang berisi folder atau berkas lagi.' },
  { id: 'L2-01', level: 2, tp: 'TP1', kognitif: 'C2', tipe: 'pg', indikator: 'Menentukan parent', soal: 'Tree: A → B, C; B → D, E. Parent dari D adalah …', opsi: ['B', 'A', 'E', 'C'], kunci: 0, pembahasan: 'D tersambung langsung di bawah B.' },
  { id: 'L2-02', level: 2, tp: 'TP1', kognitif: 'C2', tipe: 'bs', indikator: 'Memahami hubungan parent', soal: 'Setiap simpul selain akar memiliki tepat satu parent.', kunci: true, pembahasan: 'Itulah ciri struktur data tree.' },
  { id: 'L2-03', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'pg', indikator: 'Menelusuri pohon aturan', soal: 'Pada pohon pilah sampah, sampah bukan organik, tidak bisa didaur ulang, dan tidak berbahaya dibuang ke …', opsi: ['tempat sampah anorganik', 'komposter', 'wadah khusus B3', 'tempat daur ulang'], kunci: 0, pembahasan: 'Tidak, tidak, tidak menuju daun "Tempat sampah anorganik".' },
  { id: 'L3-01', level: 3, tp: 'TP2', kognitif: 'C4', tipe: 'pg', indikator: 'Menentukan waktu pada labirin air', soal: 'Pohon aliran labirin: A → B, C; B → D; D → E, F; C → G. Semua ruang terisi setelah …', opsi: ['3 jam', '4 jam', '6 jam', '2 jam'], kunci: 0, pembahasan: 'Daun terjauh E dan F berada 3 jalur dari A.' },
  { id: 'L3-02', level: 3, tp: 'TP2', kognitif: 'C4', tipe: 'pg', indikator: 'Menelusuri jalur dari simpul ke akar', soal: 'Tree: A → B, C; C → D, E; E → F. Jalur dari akar ke F adalah …', opsi: ['A → C → E → F', 'A → B → F', 'A → C → D → F', 'A → E → F'], kunci: 0, pembahasan: 'Telusuri F naik: parent F adalah E, parent E adalah C, parent C adalah A.' }
];
