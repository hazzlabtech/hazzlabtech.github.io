/* @file: grafik-garis/isi.js. Seluruh isi materi ini. Mesinnya ada di folder mesin/. */
"use strict";
/* =====================================================================
   ===================  EDIT KONTEN DI SINI  ============================
   Isi: Grafik Persamaan Garis Lurus (Matematika, Kelas VIII, Bab 5A, buku siswa halaman 211 sampai 222).
   WAKTU: tiap pertemuan 2 JP x 35 menit = 70 menit, seluruhnya 3 pertemuan = 210 menit.
   Rumusan tujuan pembelajaran masih rumusan kerja: cocokkan dengan CP/ATP resmi. Harga motor dan tinggi lilin adalah ilustrasi.
   ===================================================================== */
const CONFIG = {
  judul: 'Grafik Persamaan Garis Lurus', mapel: 'Matematika', kelas: 'VIII', fase: 'D',
  guru: 'Pak Hazz', sekolah: 'MTs An-Nawawi 01 Berjan', jenjang: 'mts', model: 'discovery',
  id: 'grafik-garis', singkat: 'Grafik garis lurus', pertemuan: 3, jp: 2, menitJP: 35, positif: false,
  tp: { TP1: 'Mengenali persamaan garis lurus dan menentukan titik-titik yang memenuhinya.', TP2: 'Menggambar grafik persamaan garis lurus dengan titik potong pada sumbu x dan sumbu y.', TP3: 'Menjelaskan pengaruh m dan c pada grafik y = mx + c dan memakainya pada masalah sehari-hari.' },
  kbc: { cinta: ['Cinta Diri dan Sesama Manusia', 'Cinta Ilmu'], dpl: ['Penalaran kritis', 'Kewargaan'],
    integrasi: 'Motor pondok dibeli dari dana bersama. Merawatnya dengan baik adalah amanah dan membuat nilainya tidak cepat habis.',
    nilai: { t: 'Barang milik pondok apa yang sering kamu pakai? Bagaimana cara merawatnya supaya awet?', contoh: 'Sapu dan alat kebersihan kamar: dipakai dengan hati-hati, dibersihkan, dan dikembalikan ke tempatnya.' } }
};

const PENENTU_CAT = 'Pertanyaan penentu. 1 menit berpikir sendiri, angkat kartu bersama, hitung, buka jawaban. 80% ke atas: lanjut. 50 sampai 79%: murid saling menjelaskan alasan 2 menit, lalu soal lain. Di bawah 50%: tekan tombol Ulang. Yang dibahas adalah alasannya, bukan siapa yang salah. Tanpa kartu: jari 1 sampai 4.';
const TIKET_CAT = 'Tiga menit mengerjakan, dua menit mencocokkan. Minta murid yang benar 2 atau 3 soal mengangkat tangan, lalu ketik jumlahnya. Bila di bawah 80%, tujuan ini ditandai "perlu diulang" saat pertemuan diakhiri lewat Ruang guru.';
const JALUR_CAT = 'Diferensiasi proses: tujuan sama, titik mulai dan bantuannya berbeda. Dampingi dulu kelompok Mengisi. Tombol Petunjuk dan Jawaban bekerja per tingkat. Soal baru mengganti semua soal dengan angka lain.';
const JALUR_TUGAS = ['Boleh memakai petunjuk. Dua benar tanpa petunjuk? Pindah ke Menambah.', 'Tulis langkahnya ke bawah. Dua benar berturut-turut? Pindah ke Berbagi.', 'Selesaikan, lalu dampingi satu teman di tingkat Mengisi. Beri pertanyaan, bukan jawaban.'];
const AJAK_TIKET = 'Kerjakan sendiri di selembar kertas. Hasilnya dipakai untuk menyiapkan pertemuan berikutnya.';
/* ps(2, 3, 12) menulis 2x + 3y = 12; rm(3, -5) menulis 3x − 5 */
const kf = (n, v, awal) => n === 0 ? '' : (awal ? (n < 0 ? '−' : '') : (n < 0 ? ' − ' : ' + ')) + (Math.abs(n) === 1 ? '' : Math.abs(n)) + v;
const ps = (a, b, c) => `${kf(a, 'x', true)}${a ? kf(b, 'y', false) : kf(b, 'y', true)} = ${tanda(c)}`;
const rm = (a, b) => (a === 1 ? '' : a === -1 ? '−' : tanda(a)) + 'x' + (b > 0 ? ' + ' + b : b < 0 ? ' − ' + -b : '');
const kr = n => n < 0 ? `(${tanda(n)})` : String(n);

const SLIDES = [
  /* ===== PERTEMUAN 1: PERSAMAAN GARIS LURUS DAN TITIK-TITIKNYA ===== */
  { tipe: 'judul', waktu: 3, n: 'Buka', p: 1, judul: 'Grafik Persamaan Garis Lurus',
    pasang: w => { adeganNilai(w).tampil(1); w.querySelector('svg').setAttribute('preserveAspectRatio', 'xMidYMid meet'); }, sub: 'Nilai motor turun Rp2 juta setiap tahun. Kalau digambar, titik-titiknya membentuk garis lurus.',
    catatan: 'Bab 5 dimulai. Materi ini tiga pertemuan: persamaan garis lurus dan titik-titiknya, menggambar dengan titik potong, lalu pengaruh m dan c. Tekan Mulai jam saat pelajaran dimulai.' },

  { tipe: 'materi', id: 'tujuan', waktu: 2, n: 'Buka', p: 1, label: 'Tujuan', judul: 'Apa yang akan kamu capai di materi ini?', penanda: 'TP', poin: [CONFIG.tp.TP1, CONFIG.tp.TP2, CONFIG.tp.TP3],
    catatan: 'Tujuan pembelajaran ini rumusan kerja; cocokkan dengan CP dan ATP resmi madrasah.' },

  { tipe: 'cek', id: 'cek', waktu: 7, n: 'Buka', p: 1, label: 'Cek awal', judul: 'Seberapa isi gelasmu hari ini?', gelas: 'Gelas setiap orang tidak sama penuh, dan itu wajar. Kita lihat dulu isinya, lalu kita isi bersama.',
    soal: 'Kerjakan tiga soal ini di buku, sendiri, 3 menit. Tidak dinilai.',
    butir: [{ t: 'f(x) = 2x − 1. Tentukan f(−3).', j: '−7' }, { t: 'Selesaikan −y = 9.', j: 'y = −9' }, { t: 'Pada titik (−2, 5), mana koordinat x dan mana koordinat y?', j: 'x = −2, y = 5' }],
    jalur: ['Substitusi satu nilai, dengan petunjuk', 'Persamaan bentuk ax + by = c', 'Titik yang belum lengkap, lalu membantu teman'],
    catatan: 'Ketiga soal ini dari materi Nilai Fungsi dan PLSV. Masukkan jumlah murid tiap tingkat.' },

  { tipe: 'cerita', id: 'cerita1', waktu: 6, n: 'Niteni', p: 1, label: 'Dunia nyata', judul: 'Nilai sepeda motor pondok', adegan: adeganNilai, detik: 60,
    kisah: ['Pondok membeli sepeda motor untuk keperluan dapur seharga Rp12 juta.', 'Setiap tahun nilainya turun Rp2 juta: setelah 1 tahun Rp10 juta, setelah 2 tahun Rp8 juta.', 'Bendahara ingin tahu kapan nilainya habis, dan ingin menggambarnya di papan.'],
    tanya: '<b>Setelah berapa tahun nilai motor habis?</b> Tulis aturannya dengan x untuk umur (tahun) dan y untuk nilai (juta rupiah).',
    catatan: 'Harga motor ilustrasi, diolah dari Ayo Bereksplorasi buku siswa halaman 211 (penyusutan truk). Arahkan ke y = 12 − 2x dan habis setelah 6 tahun. Pertanyaan menggambar dijawab di pertemuan 3.' },

  { tipe: 'grafik', id: 'eks1', waktu: 12, n: 'Niteni', p: 1, label: 'Eksplorasi', judul: 'Titik-titik penyelesaian',
    soal: [{ n: 'y = 2x', y: true, garis: true, f: [2, 0], dom: [-2, -1, 0, 1, 2, 3], R: [-3, 4, -5, 7], t: 'Buka nilai y di tabel, lalu ketuk keenam titiknya. Perhatikan letaknya.', a: 'Keenam titik segaris dan garisnya melalui titik asal O(0, 0).' },
           { n: '4x − y = 5', y: true, garis: true, label: '4x − y = 5, sama dengan y = 4x − 5', f: [4, -5], dom: [-1, 0, 1, 2], R: [-2, 4, -10, 4], t: 'Contoh di buku. Untuk setiap x, cari y yang membuat 4x − y = 5 benar, lalu ketuk titiknya.', a: 'Titik (−1, −9), (0, −5), (1, −1), (2, 3) segaris. Setiap titik pada garis itu memenuhi 4x − y = 5.' },
           { n: 'x + y = 4', y: true, label: 'x + y = 4, sama dengan y = −x + 4', f: [-1, 4], real: [-1, 5], contoh: [0, 2, 4], R: [-2, 6, -2, 6], t: 'x dan y boleh bilangan real. Ketuk beberapa titik yang jumlah koordinatnya 4, lalu tampilkan grafiknya.', a: 'Semua titik yang memenuhi x + y = 4 terletak pada satu garis lurus, termasuk titik seperti (1,5; 2,5).' }],
    catatan: 'Satu murid maju per titik; kelas memeriksa dengan menghitung. Setelah soal 2, tanyakan: apakah titik (3, 7) juga memenuhi 4x − y = 5? Di mana letaknya? Arahkan ke kesimpulan: semua penyelesaian membentuk garis lurus.' },

  { tipe: 'konsep', id: 'konsep1', waktu: 7, n: 'Niteni', p: 1, label: 'Konsep', judul: 'Apa itu persamaan garis lurus?',
    tab: [{ n: 'Bentuknya', h: '<p class="lead">Persamaan dua variabel x dan y yang <b>berpangkat satu</b> disebut persamaan garis lurus, karena grafiknya lurus.</p><p class="formula">y = mx + c &nbsp;&nbsp; atau &nbsp;&nbsp; ax + by = c</p><p>Contoh: y = 2x, y = −x + 4, 4x − y = 5.</p>' },
          { n: 'Titik penyelesaian', h: '<p class="lead">Titik (x, y) terletak pada garis bila nilainya membuat persamaan benar.</p><p class="formula">' + runtut('4(2) − 3 = 5') + '</p><p>Jadi (2, 3) terletak pada garis 4x − y = 5. Titik (3, 4) tidak, karena 4(3) − 4 = 8.</p>' },
          { n: 'Mengubah ke y = …', h: '<p>Supaya mudah membuat tabel, ubah persamaannya menjadi y = …</p><p class="formula">' + runtut('4x − y = 5 | −y = 5 − 4x | y = 4x − 5') + '</p>' },
          { n: 'Bukan garis lurus', h: '<ul><li><b>Ada pangkat dua:</b> x² + 3y = 7, x² + y² = 25.</li><li><b>x dan y dikalikan:</b> xy = 6.</li><li><b>x di penyebut:</b> y = 2/x.</li></ul><p class="soft">Grafiknya melengkung, bukan lurus.</p>' }],
    catatan: 'Tab Bukan garis lurus menyiapkan Soal Latihan 5.1 nomor 1 di buku siswa halaman 220.' },

  { tipe: 'kelompokkan', id: 'kelompok1', waktu: 6, n: 'Nirokke', p: 1, label: 'Garis lurus atau bukan?', judul: 'Persamaan garis lurus atau bukan?', wadah: ['Garis lurus', 'Bukan'],
    soal: 'Periksa: apakah x dan y hanya berpangkat satu, tidak dikalikan, dan tidak di penyebut?',
    kartu: [{ t: 'x + 2y = 0', w: 0, a: 'x dan y berpangkat satu.' }, { t: 'x² + 3y = 7', w: 1, a: 'x berpangkat dua.' }, { t: '2y + 3x = 42', w: 0, a: 'Urutan suku tidak penting.' }, { t: '4y + 2x − 8 = 0', w: 0, a: 'Bisa ditulis 2x + 4y = 8.' }, { t: 'x² + y² = 25', w: 1, a: 'Grafiknya lingkaran.' }, { t: 'xy = 6', w: 1, a: 'x dan y dikalikan.' }, { t: 'y = 5', w: 0, a: 'Garis mendatar: setiap titik punya y = 5.' }, { t: 'y = 2/x', w: 1, a: 'x di penyebut.' }],
    catatan: 'Sebagian dari Soal Latihan 5.1 nomor 1. Kartu y = 5 sering mengejutkan: tanyakan titik-titik mana yang memenuhinya.' },

  { tipe: 'langkah', id: 'contoh1', waktu: 8, n: 'Nirokke', p: 1, label: 'Contoh', judul: 'Melengkapi tabel lalu menggambar',
    soal: 'Lengkapi tabel dan gambar grafik <b>4x − y = 5</b>: x = −1, y = 0, dan x = 2.',
    langkah: [['Untuk x = −1', runtut('4(−1) − y = 5 | −4 − y = 5 | −y = 9 | y = −9')], ['Untuk y = 0', runtut('4x − 0 = 5 | x = 5/4')], ['Untuk x = 2', runtut('8 − y = 5 | y = 3')], ['Gambar', 'Hubungkan ketiga titik menjadi garis lurus.']],
    gambar: k => gambarBidang([-2, 3, -10, 4], { titik: [k >= 1 && [-1, -9, '(−1, −9)'], k >= 2 && [1.25, 0, '(5/4, 0)'], k >= 3 && [2, 3, '(2, 3)']].filter(Boolean), garis: k >= 4 ? [4, -5, -1.25, 2.25] : null }),
    catatan: 'Contoh 5.1 di buku siswa halaman 214. Di buku, baris terakhir untuk x = −1 tertulis 4y = 9; yang benar y = −9. Minta murid menulis setiap langkah ke bawah.' },

  { tipe: 'penentu', id: 'penentu1', waktu: 5, n: 'Nirokke', p: 1, label: 'Penentu', judul: 'Titik dan persamaan', tp: ['TP1'], ulang: 'eks1',
    soal: [{ id: 'P-01', tp: 'TP1', soal: 'Titik mana yang terletak pada garis 2x + y = 7?', kunci: 0, alasan: runtut('2(3) + 1 = 6 + 1 = 7'),
             opsi: [{ t: '(3, 1)' }, { t: '(1, 3)', s: 'x dan y tertukar: 2(1) + 3 = 5.' }, { t: '(7, 0)', s: 'x belum dikali 2: 2(7) + 0 = 14.' }, { t: '(−1, 5)', s: 'Tanda negatif terlewat: 2(−1) + 5 = 3.' }] },
           { id: 'P-02', tp: 'TP1', soal: 'Manakah persamaan garis lurus?', kunci: 0, alasan: 'x dan y berpangkat satu, tidak dikalikan, dan tidak di penyebut.',
             opsi: [{ t: '3x − 2y = 6' }, { t: 'x² + y = 4', s: 'x berpangkat dua, grafiknya melengkung.' }, { t: 'xy = 8', s: 'x dan y dikalikan.' }, { t: 'y = 2/x', s: 'x di penyebut.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur1', waktu: 9, n: 'Nirokke', p: 1, label: 'Latihan bertingkat', judul: 'Isi gelasmu dari tempatmu sekarang', durasi: 420, banyak: [2, 2, 1], tag: 'titik', soal: 'Kerjakan soal di tingkatmu. <b>Tulis langkahnya ke bawah.</b>', tugas: JALUR_TUGAS, catatan: '7 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket1', waktu: 5, n: 'Tiket', p: 1, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP1', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'Apakah titik (2, −1) terletak pada garis 3x + 2y = 4? Tunjukkan.', j: 'Ya: 3(2) + 2(−1) = 6 − 2 = 4' }, { t: 'Titik (a, 3) terletak pada garis y = 2x − 5. Tentukan a.', j: 'a = 4' }, { t: 'Mengapa x² + y = 4 bukan persamaan garis lurus?', j: 'x berpangkat dua.' }], catatan: TIKET_CAT },

  /* ===== PERTEMUAN 2: MENGGAMBAR DENGAN TITIK POTONG ===== */
  { tipe: 'ingat', id: 'ingat2', waktu: 5, n: 'Ingat', p: 2, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP1'],
    soal: [{ t: 'Ubah 2x + y = 6 menjadi bentuk y = …', j: 'y = −2x + 6' }, { t: 'Apakah titik (1, 4) terletak pada garis 2x + y = 6?', j: 'Ya, 2 + 4 = 6' }, { t: 'Titik pada sumbu x selalu punya koordinat y berapa?', j: 'y = 0' }, { t: 'Soal lama: selesaikan 3x = −12.', j: 'x = −4' }],
    catatan: 'Nomor 3 menyiapkan titik potong.' },

  { tipe: 'grafik', id: 'eks2', waktu: 13, n: 'Niteni', p: 2, label: 'Eksplorasi', judul: 'Cukup dua titik: titik potong sumbu',
    soal: [{ n: '2x + 3y = 6', y: true, label: '2x + 3y = 6', f: [-2 / 3, 2], real: [-1.5, 4.5], contoh: [0, 3], R: [-2, 5, -2, 4], t: 'Tabel hanya berisi x = 0 dan x = 3. Buka nilainya, ketuk kedua titik itu, lalu tampilkan grafiknya.', a: 'Titik (0, 2) ada di sumbu y dan (3, 0) di sumbu x. Dua titik itu cukup untuk menggambar garisnya.' },
           { n: 'x − 2y = 4', y: true, label: 'x − 2y = 4', f: [0.5, -2], real: [-1, 6], contoh: [0, 4], R: [-2, 6, -4, 2], t: 'Cari sendiri titik potongnya: untuk sumbu y, x = 0; untuk sumbu x, y = 0.', a: 'Titik potong (0, −2) dan (4, 0).' },
           { n: 'y = −x + 3', y: true, f: [-1, 3], real: [-1, 4], contoh: [0, 3], R: [-2, 5, -2, 5], t: 'Persamaannya sudah berbentuk y = … Di mana titik potongnya?', a: 'Titik potong (0, 3) dan (3, 0).' }],
    catatan: 'Pancing: berapa titik yang paling sedikit diperlukan untuk menggambar garis lurus? Arahkan ke "dua titik", dan dua titik yang paling mudah dihitung adalah titik potong sumbu. Ayo Berkomunikasi di buku siswa halaman 217.' },

  { tipe: 'konsep', id: 'konsep2', waktu: 7, n: 'Niteni', p: 2, label: 'Konsep', judul: 'Menggambar dengan titik potong',
    tab: [{ n: 'Dua titik cukup', h: '<p class="lead">Melalui dua titik hanya ada satu garis lurus. Jadi cukup dua titik untuk menggambar grafik persamaan garis lurus.</p><p class="soft">Titik ketiga boleh dipakai untuk mengecek.</p>' },
          { n: 'Titik potong sumbu x', h: '<p class="lead">Di sumbu x, <b>y = 0</b>.</p><p class="formula">' + runtut('2x + 3(0) = 6 | 2x = 6 | x = 3') + '</p><p>Titik potongnya (3, 0).</p>' },
          { n: 'Titik potong sumbu y', h: '<p class="lead">Di sumbu y, <b>x = 0</b>.</p><p class="formula">' + runtut('2(0) + 3y = 6 | 3y = 6 | y = 2') + '</p><p>Titik potongnya (0, 2).</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Syarat tertukar.</b> Sumbu x: y = 0. Sumbu y: x = 0.</li><li><b>Koordinat tertukar.</b> Titik potong sumbu x ditulis (3, 0), bukan (0, 3).</li><li><b>Garis berhenti di titik potong.</b> Garis diteruskan melewati kedua titik.</li></ul>' }],
    catatan: 'Sesuai Contoh 5.2 di buku siswa halaman 216.' },

  { tipe: 'langkah', id: 'contoh2', waktu: 8, n: 'Nirokke', p: 2, label: 'Contoh', judul: 'Menggambar dengan titik potong',
    soal: 'Gambar grafik <b>y = −½x − 1</b> dengan menentukan titik potong pada sumbu x dan sumbu y.',
    langkah: [['Sumbu x: y = 0', runtut('0 = −½x − 1 | 1 = −½x | x = −2')], ['Titik potong sumbu x', '(−2, 0)'], ['Sumbu y: x = 0', runtut('y = −½(0) − 1 | y = −1')], ['Titik potong sumbu y', '(0, −1)'], ['Gambar', 'Hubungkan (−2, 0) dan (0, −1), lalu teruskan garisnya.']],
    gambar: k => gambarBidang([-5, 4, -4, 3], { titik: [k >= 2 && [-2, 0, '(−2, 0)'], k >= 4 && [0, -1, '(0, −1)']].filter(Boolean), garis: k >= 5 ? [-0.5, -1, -5, 4] : null }),
    catatan: 'Contoh 5.2 di buku siswa halaman 216. Pada langkah ketiga baris pertama, kedua ruas ditambah 1; lalu kedua ruas dikali −2.' },

  { tipe: 'lengkapi', id: 'lengkapi2', waktu: 8, n: 'Nirokke', p: 2, label: 'Lengkapi langkah', judul: 'Bantuannya makin sedikit. Langkahmu makin banyak.',
    tahap: [{ n: 'Tinggal satu', kosong: 1, soal: 'Tentukan titik potong garis 2x + 3y = 12 dengan kedua sumbu.', baris: [['sumbu x: 2x + 3(0) = 12', 'y = 0'], ['2x = 12, jadi x = 6', 'titik (6, 0)'], ['sumbu y: 2(0) + 3y = 12', 'x = 0'], ['3y = 12, jadi y = 4', 'titik (0, 4)']], tanya: 'bagaimana mengecek bahwa kedua titik benar?' },
            { n: 'Tinggal dua', kosong: 2, soal: 'Tentukan titik potong garis 5x − 2y = 10 dengan kedua sumbu.', baris: [['sumbu x: 5x − 2(0) = 10', 'y = 0'], ['5x = 10, jadi x = 2', 'titik (2, 0)'], ['sumbu y: 5(0) − 2y = 10', 'x = 0'], ['−2y = 10, jadi y = −5', 'titik (0, −5)']], tanya: 'mengapa titik potong sumbu y-nya di bawah sumbu x?' },
            { n: 'Sendiri', kosong: 4, soal: 'Air di tandon y = 30 − 5x liter setelah x jam dipakai. Tentukan titik potong grafiknya dan artinya.', baris: [['sumbu y: y = 30 − 5(0) = 30', 'titik (0, 30)'], ['artinya isi awal 30 liter', 'saat x = 0'], ['sumbu x: 0 = 30 − 5x, jadi x = 6', 'titik (6, 0)'], ['artinya air habis setelah 6 jam', 'saat y = 0']], tanya: 'berapa domain x yang masuk akal?' }],
    catatan: 'Murid menulis dulu di buku, baru baris dibuka. Isi tandon pada tahap 3 hanya ilustrasi.' },

  { tipe: 'tinjau', id: 'tinjau2', waktu: 6, n: 'Nirokke', p: 2, label: 'Buku salah', judul: 'Di baris mana jawabannya mulai salah?',
    kasus: { soal: 'Seorang murid mencari titik potong garis 3x + y = 6 dengan sumbu x.', s: '3x + y = 6', baris: ['Titik potong sumbu x berarti x = 0.', '3(0) + y = 6, jadi y = 6.', 'Titik potong sumbu x adalah (0, 6).'], salah: 0, sebab: 'Titik pada sumbu x punya <b>y = 0</b>, bukan x = 0. Yang benar 3x + 0 = 6, x = 2, titiknya (2, 0).', singkat: 'syarat sumbu x dan sumbu y tertukar', benar: '(2, 0)' },
    catatan: 'Kesalahannya sejak baris pertama. Perhitungan di baris kedua benar, tetapi itu titik potong sumbu y.' },

  { tipe: 'benar-salah', id: 'bs2', waktu: 4, n: 'Nirokke', p: 2, label: 'Kuis cepat', judul: 'Benar atau salah?',
    pernyataan: [{ t: 'Garis x + y = 5 memotong sumbu y di (0, 5).', j: true, a: 'x = 0 memberi y = 5.' }, { t: 'Titik potong dengan sumbu x selalu berbentuk (0, b).', j: false, a: 'Titik pada sumbu x berbentuk (a, 0).' }, { t: 'Dua titik sudah cukup untuk menggambar garis lurus.', j: true, a: 'Melalui dua titik hanya ada satu garis lurus.' }, { t: 'Garis y = 2x tidak memotong sumbu mana pun.', j: false, a: 'Garis itu memotong kedua sumbu di titik asal O(0, 0).' }],
    catatan: 'Murid menjawab dulu di buku, baru ketuk jawaban.' },

  { tipe: 'penentu', id: 'penentu2', waktu: 5, n: 'Nirokke', p: 2, label: 'Penentu', judul: 'Titik potong', tp: ['TP2'], ulang: 'eks2',
    soal: [{ id: 'P-03', tp: 'TP2', soal: 'Titik potong garis 2x + 3y = 12 dengan sumbu x adalah …', kunci: 0, alasan: runtut('2x + 3(0) = 12 | 2x = 12 | x = 6') + '<br>Titiknya (6, 0).',
             opsi: [{ t: '(6, 0)' }, { t: '(0, 4)', s: 'Itu titik potong dengan sumbu y.' }, { t: '(4, 0)', s: 'x = 0 yang dipakai, lalu hasilnya ditulis di tempat x. Di sumbu x, y = 0.' }, { t: '(0, 6)', s: 'Koordinatnya tertukar. Titik pada sumbu x berbentuk (a, 0).' }] },
           { id: 'P-04', tp: 'TP2', soal: 'Untuk menggambar garis x − 2y = 4, paling sedikit berapa titik yang diperlukan?', kunci: 0, alasan: 'Melalui dua titik hanya ada satu garis lurus.',
             opsi: [{ t: '2' }, { t: '1', s: 'Melalui satu titik bisa dibuat banyak garis.' }, { t: '3', s: 'Titik ketiga hanya untuk mengecek, tidak wajib.' }, { t: 'tak hingga', s: 'Semua titik pada garis memang penyelesaian, tetapi untuk menggambar cukup dua.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur2', waktu: 9, n: 'Nirokke', p: 2, label: 'Latihan bertingkat', judul: 'Lanjutkan isi gelasmu', durasi: 420, banyak: [2, 2, 1], tag: 'potong', soal: 'Kerjakan soal di tingkatmu. <b>Sumbu x: y = 0. Sumbu y: x = 0.</b>', tugas: JALUR_TUGAS, catatan: '7 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket2', waktu: 5, n: 'Tiket', p: 2, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP2', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'Tentukan titik potong garis 3x + 2y = 12 dengan sumbu x dan sumbu y.', j: '(4, 0) dan (0, 6)' }, { t: 'Gambar grafik garis itu memakai kedua titik potongnya.', j: 'Garis melalui (4, 0) dan (0, 6)' }, { t: 'Mengapa titik potong sumbu y dicari dengan x = 0?', j: 'Semua titik pada sumbu y punya x = 0.' }], catatan: TIKET_CAT },

  /* ===== PERTEMUAN 3: PENGARUH m DAN c ===== */
  { tipe: 'ingat', id: 'ingat3', waktu: 5, n: 'Ingat', p: 3, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP1', 'TP2'],
    soal: [{ t: 'Tentukan titik potong garis x + 2y = 6 dengan sumbu y.', j: '(0, 3)' }, { t: 'Tentukan titik potong garis x + 2y = 6 dengan sumbu x.', j: '(6, 0)' }, { t: 'Apakah titik (0, 0) terletak pada garis y = 3x?', j: 'Ya, 3 × 0 = 0' }, { t: 'Soal lama: f(x) = −2x + 4. Tentukan f(3).', j: '−2' }],
    catatan: 'Nomor 3 menyiapkan garis y = mx.' },

  { tipe: 'grafik', id: 'eks3', waktu: 11, n: 'Niteni', p: 3, label: 'Eksplorasi', judul: 'Apa yang diubah m, apa yang diubah c?',
    soal: [{ n: 'Ubah m saja', y: true, bebas: true, R: [-5, 5, -6, 6], t: 'Biarkan c = 0, lalu ubah m menjadi 1, 2, 4, −1, −3. Apa yang berubah? Apa yang tetap?', a: '' },
           { n: 'Ubah c saja', y: true, bebas: true, R: [-5, 5, -6, 6], t: 'Pakai m = 2, lalu ubah c menjadi 2, 5, −3. Apa yang berubah? Apa yang tetap?', a: '' }],
    catatan: 'Kelas menebak dulu sebelum tombol ditekan. Temuan yang diarahkan: dengan c = 0 garis selalu melalui O(0, 0); m yang lebih besar membuat garis lebih curam; m negatif membuat garis turun; mengubah c menggeser garis naik atau turun tanpa mengubah kemiringannya. Sesuai Ayo Mencoba halaman 217 dan Soal Latihan 5.1 nomor 3.' },

  { tipe: 'konsep', id: 'konsep3', waktu: 7, n: 'Niteni', p: 3, label: 'Konsep', judul: 'Membaca m dan c pada y = mx + c',
    tab: [{ n: 'y = mx', h: '<p class="lead">Garis y = mx selalu melalui titik asal <b>O(0, 0)</b>, karena x = 0 memberi y = 0.</p><p>Contoh: y = 2x dan y = −3x.</p>' },
          { n: 'Peran c', h: '<p class="lead">Garis y = mx + c memotong sumbu y di <b>(0, c)</b>.</p><p>Mengubah c menggeser garis naik atau turun. Kemiringannya tetap.</p>' },
          { n: 'Peran m', h: '<p class="lead">m disebut kemiringan atau koefisien arah.</p><ul><li>m positif: garis naik dari kiri ke kanan.</li><li>m negatif: garis turun.</li><li>|m| makin besar: garis makin curam.</li><li>m = 0: garis mendatar y = c.</li></ul>' },
          { n: 'Sejajar', h: '<p class="lead">Garis dengan m yang sama <b>sejajar</b>, misalnya y = 2x + 2, y = 2x − 3.</p><p class="soft">Kemiringan dibahas lebih dalam di materi berikutnya.</p>' }],
    catatan: 'Tab Sejajar menyiapkan materi Pengertian Kemiringan (gradien).' },

  { tipe: 'grafik', id: 'eks3b', waktu: 9, n: 'Nirokke', p: 3, label: 'Dunia nyata', judul: 'Menjawab cerita dengan grafik',
    soal: [{ n: 'Nilai motor', y: true, batas: true, label: 'y = 12 − 2x', f: [-2, 12], real: [0, 6], contoh: [0, 2, 4, 6], R: [-1, 7, -1, 13], t: 'Nilai motor pondok y = 12 − 2x (juta rupiah), x umur dalam tahun. Ketuk titik-titiknya, lalu tampilkan grafiknya.', a: 'Garis memotong sumbu y di (0, 12): harga baru. Memotong sumbu x di (6, 0): nilainya habis setelah 6 tahun.' },
           { n: 'Lilin', y: true, batas: true, label: 'y = 8 − 2x', f: [-2, 8], real: [0, 4], contoh: [0, 1, 2, 3, 4], R: [-1, 5, -1, 9], t: 'Lilin setinggi 8 cm memendek 2 cm setiap jam: y = 8 − 2x. Gambar grafiknya.', a: 'Titik potong (0, 8) berarti tinggi awal, dan (4, 0) berarti lilin habis setelah 4 jam. Domainnya 0 ≤ x ≤ 4.' }],
    catatan: 'Menjawab cerita di awal pertemuan 1. Tanyakan arti setiap titik potong dalam cerita, dan mengapa garisnya tidak diteruskan ke x negatif.' },

  { tipe: 'langkah', id: 'contoh3', waktu: 7, n: 'Nirokke', p: 3, label: 'Contoh', judul: 'Titik potong dalam cerita',
    soal: 'Harga truk y = 360 − 12x (juta rupiah) setelah x tahun. Tentukan titik potong grafiknya dan artinya.',
    langkah: [['Sumbu x: y = 0', runtut('0 = 360 − 12x | 12x = 360 | x = 30')], ['Artinya', 'Titik (30, 0): nilai truk habis setelah 30 tahun.'], ['Sumbu y: x = 0', runtut('y = 360 − 12(0) | y = 360')], ['Artinya', 'Titik (0, 360): harga truk baru Rp360 juta.']],
    gambar: k => `<div style="display:grid;gap:.6em;align-content:center;height:100%;font:800 1.6em/1.3 var(--fd);text-align:center"><p>y = 360 − 12x</p>${k >= 2 ? '<p style="color:var(--acc)">(30, 0): habis setelah 30 tahun</p>' : ''}${k >= 4 ? '<p style="color:var(--acc)">(0, 360): harga baru Rp360 juta</p>' : ''}</div>`,
    catatan: 'Alternatif pemecahan masalah di buku siswa halaman 218 sampai 219, ditulis dalam juta rupiah supaya angkanya ringkas.' },

  { tipe: 'penentu', id: 'penentu3', waktu: 5, n: 'Nirokke', p: 3, label: 'Penentu', judul: 'Membaca m dan c', tp: ['TP3'], ulang: 'eks3',
    soal: [{ id: 'P-05', tp: 'TP3', soal: 'Garis y = 3x − 2 dan y = 3x + 4 …', kunci: 0, alasan: 'm keduanya 3, jadi kemiringannya sama dan garisnya sejajar. c berbeda, jadi tidak berimpit.',
             opsi: [{ t: 'sejajar' }, { t: 'berimpit', s: 'c berbeda, jadi memotong sumbu y di titik yang berbeda.' }, { t: 'berpotongan di sumbu y', s: 'Sumbu y dipotong di (0, −2) dan (0, 4), dua titik berbeda.' }, { t: 'berpotongan di sumbu x', s: 'Garis dengan m yang sama tidak pernah berpotongan.' }] },
           { id: 'P-06', tp: 'TP3', soal: 'Garis mana yang melalui titik asal O(0, 0)?', kunci: 0, alasan: 'x = 0 memberi y = −2 × 0 = 0.',
             opsi: [{ t: 'y = −2x' }, { t: 'y = x − 2', s: 'Memotong sumbu y di (0, −2).' }, { t: 'y = 2', s: 'Garis mendatar melalui (0, 2).' }, { t: 'x + y = 2', s: 'x = 0 memberi y = 2.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur3', waktu: 7, n: 'Nirokke', p: 3, label: 'Latihan bertingkat', judul: 'Lanjutkan isi gelasmu', durasi: 300, banyak: [2, 2, 1], tag: 'mc', soal: 'Kerjakan soal di tingkatmu. <b>Tulis langkahnya ke bawah.</b>', tugas: JALUR_TUGAS, catatan: '5 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'juara', id: 'juara', waktu: 5, n: 'Nambahi', p: 3, label: 'Soal juara', judul: 'Pilih satu soal, pikirkan sampai tuntas', durasi: 240,
    aturan: 'Empat menit. Dua menit pertama tanpa petunjuk. Tulis yang sudah dicoba, termasuk yang gagal.',
    soal: [{ id: 'J-01', tp: 'TP3', judul: 'Kebun kopi', t: 'Hasil kebun kopi Pak Alex 1.500 kg pada tahun 2020 dan 2.500 kg pada tahun 2025. Anggap kenaikannya tetap setiap tahun.<br><br><b>a.</b> Berapa kenaikan per tahun?<br><b>b.</b> Tulis persamaan garisnya, dengan x tahun sejak 2020.<br><b>c.</b> Perkirakan hasil tahun 2028.', petunjuk: ['Dari 2020 ke 2025 ada 5 tahun.', 'Saat x = 0 hasilnya 1.500 kg.'],
             jawab: '<b>a.</b> (2.500 − 1.500) : 5 = 200 kg per tahun. <b>b.</b> y = 200x + 1.500. <b>c.</b> x = 8, y = 200 × 8 + 1.500 = 3.100 kg.' },
           { id: 'J-02', tp: 'TP1', judul: 'Lima titik segaris', t: 'Titik P(−4, 3), Q(a, 1), R(1, −2), S(b, 2), dan T(4, c) terletak pada satu garis lurus. Tentukan a, b, dan c.', petunjuk: ['Cari dulu persamaan garis melalui P dan R.', 'Dari P ke R, x naik 5 dan y turun 5.'],
             jawab: 'Garis melalui P dan R: y = −x − 1. Q: 1 = −a − 1, jadi a = −2. S: 2 = −b − 1, jadi b = −3. T: c = −4 − 1 = −5.' },
           { id: 'J-03', tp: 'TP2', judul: 'Segitiga dari garis', t: 'Garis 3x + 4y = 24 memotong sumbu x dan sumbu y.<br><br><b>a.</b> Tentukan kedua titik potongnya.<br><b>b.</b> Hitung luas segitiga yang dibentuk garis itu dengan kedua sumbu.<br><b>c.</b> Hitung panjang sisi miringnya.', petunjuk: ['Sumbu x: y = 0. Sumbu y: x = 0.', 'Untuk sisi miring, ingat teorema Pythagoras.'],
             jawab: '<b>a.</b> (8, 0) dan (0, 6). <b>b.</b> ½ × 8 × 6 = 24 satuan luas. <b>c.</b> √(8² + 6²) = √100 = 10 satuan.' }],
    catatan: 'J-01 dari Soal Latihan 5.1 nomor 4, J-02 dari nomor 9. J-03 menghubungkan dengan teorema Pythagoras di Bab 2. Soal yang tidak terpakai menjadi tugas asrama.' },

  { tipe: 'karya', id: 'karya', waktu: 7, n: 'Nambahi', p: 3, label: 'Karya', judul: 'Pilih bentuk karyamu', durasi: 300,
    soal: 'Tunjukkan pemahamanmu dengan cara yang paling kamu sukai. Kelompok 3 atau 4 santri, cukup setengah halaman buku.',
    pilihan: [
      { t: '<b>Grafik y = 2x − 4</b> lengkap dengan kedua titik potongnya.', c: 'Memotong sumbu x di (2, 0) dan sumbu y di (0, −4). Hubungkan kedua titik itu.' },
      { t: '<b>Soal cerita tabungan</b> yang rumusnya y = 2.000x + 5.000, lengkap dengan kuncinya.', c: 'Tabungan awal Rp5.000, lalu ditambah Rp2.000 tiap hari. Berapa sesudah 7 hari? Kunci: Rp19.000.' },
      { t: 'Jelaskan <b>apa yang berubah pada garis</b> bila m diperbesar, lalu bila c diperbesar.', c: 'Untuk m positif, m lebih besar membuat garis lebih curam. Bila c lebih besar, garis bergeser ke atas dan kecuramannya tetap.' }],
    catatan: 'Nambahi dan diferensiasi produk: kelompok memilih menggambar, menulis, atau berbicara. Kriterianya sama untuk ketiganya: benar, jelas, ada alasan. 5 menit bekerja, 2 menit bertukar karya dengan kelompok sebelah; yang memilih berbicara menyampaikannya saat bertukar. Ketuk Contoh hanya bila kelompok buntu. Karya yang belum selesai diteruskan di asrama.' },

  { tipe: 'refleksi', id: 'refleksi', waktu: 3, n: 'Tutup', p: 3, label: 'Refleksi', judul: 'Sekarang, seberapa penuh gelasmu?',
    tujuan: [{ t: 'Aku bisa mengenali persamaan garis lurus dan titik-titiknya.', ulang: 'eks1' }, { t: 'Aku bisa menggambar garis dengan dua titik potong sumbu.', ulang: 'eks2' }, { t: 'Aku tahu pengaruh m dan c pada grafik.', ulang: 'eks3' }],
    tiket: 'Jelaskan kepada temanmu: <b>bagaimana kamu tahu garis y = 2x + 5 dan y = 2x − 1 sejajar, tanpa menggambar?</b>',
    contoh: 'Keduanya punya m = 2, jadi kemiringannya sama. Yang berbeda hanya c, jadi garisnya hanya bergeser naik atau turun.',
    catatan: 'Penilaian diri 1 menit, penjelasan berpasangan 2 menit.' },

  { tipe: 'ingat', id: 'tiket3', waktu: 3, n: 'Tutup', p: 3, label: 'Tiket keluar', judul: 'Tiga soal penutup materi', hitung: true, tp: 'TP3', durasi: 150, ajakan: 'Kerjakan sendiri di selembar kertas. Hasilnya menentukan apakah kita lanjut ke kemiringan.',
    soal: [{ t: 'Di titik mana garis y = −3x + 6 memotong sumbu y?', j: '(0, 6)' }, { t: 'Garis mana yang lebih curam: y = x + 1 atau y = 4x + 1?', j: 'y = 4x + 1' }, { t: 'Tulis satu garis yang sejajar dengan y = 2x + 1 dan melalui O(0, 0).', j: 'y = 2x' }],
    catatan: TIKET_CAT + ' Bila 80% ke atas, materi berikutnya adalah Pengertian Kemiringan.' },

  { tipe: 'rekap', waktu: 1, n: 'Tutup', p: 3, label: 'Rekap', judul: 'Hasil belajarmu di materi ini', catatan: 'Tutup dengan rekap. Tandai "Materi ini sudah selesai" saat mengakhiri pertemuan.' },

  /* ===== TAMBAHAN ===== */
  { tipe: 'variasi', id: 'variasi3', waktu: 0, n: 'Tambahan', p: 0, label: 'Satu soal diubah-ubah', judul: 'Garisnya berubah sedikit. Apa yang terjadi?',
    soal: 'Mulai dari <b>y = 2x + 2</b>. Setiap kali hanya satu bagian yang diubah. Tebak perubahan grafiknya.',
    butir: [{ q: 'y = 2x + 2', u: 'Soal awal', j: 'melalui (0, 2), naik 2 setiap x naik 1' }, { q: 'y = <mark>4</mark>x + 2', u: 'm diperbesar', j: 'lebih curam, tetap melalui (0, 2)' }, { q: 'y = <mark>x</mark> + 2', u: 'm diperkecil', j: 'lebih landai, tetap melalui (0, 2)' }, { q: 'y = 2x <mark>− 3</mark>', u: 'c diubah', j: 'sejajar, bergeser ke bawah, melalui (0, −3)' }, { q: 'y = <mark>−2</mark>x + 2', u: 'tanda m dibalik', j: 'turun dari kiri ke kanan' }],
    tetap: 'titik potong dengan sumbu y selalu (0, c), dan kemiringan garis ditentukan oleh m.',
    catatan: 'Bila perlu, kembali ke slide Eksplorasi untuk memeriksa setiap tebakan.' },

  { tipe: 'kuis', id: 'kuis', waktu: 0, n: 'Tambahan', p: 0, label: 'Kuis', judul: 'Cek pemahamanmu', jumlah: { 1: 2, 2: 2, 3: 1 }, catatan: 'Lima soal acak dari seluruh materi, jadi dipakai sesudah pertemuan 3.' },
  { tipe: 'latihan', id: 'latihan', waktu: 0, n: 'Tambahan', p: 0, label: 'Latihan tambahan', judul: 'Soal selalu baru', levelNama: ['Satu langkah', 'Dua langkah', 'Bernalar'], catatan: 'Soal dibuat acak dengan angka berbeda dari seluruh materi.' }
];

/* BANK SOAL. tag: titik, potong, mc. Bentuk butirnya dijelaskan di plsv/isi.js. */
const nz = (a, b) => { let v; do v = R(a, b); while (!v); return v; };
const BANK = [
  { id: 'L1-G1', tag: 'titik', level: 1, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan ordinat titik pada garis', gen() { const m = P([-4, -3, -2, 2, 3, 4]), c = nz(-6, 6), k = nz(-3, 4), n = m * k + c;
    return { soal: `Titik (${tanda(k)}, n) terletak pada garis y = ${rm(m, c)}. Nilai n adalah …`, jawab: n, satuan: '', label: 'n', salah: [[k, 'Itu koordinat x.'], [m * k - c, 'Tanda c berubah.'], [m + k + c, `${tanda(m)}x artinya ${tanda(m)} kali x.`]], petunjuk: ['Titik pada garis memenuhi persamaannya.', `Ganti x dengan ${tanda(k)}.`], langkah: [`n = ${tanda(m)} × ${kr(k)} ${c > 0 ? '+ ' + c : '− ' + -c} = ${tanda(m * k)} ${c > 0 ? '+ ' + c : '− ' + -c} = ${tanda(n)}`] }; } },
  { id: 'L1-G2', tag: 'titik', level: 1, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan absis titik pada garis', gen() { const m = R(2, 4), c = nz(-7, 7), p = nz(-3, 5), n = m * p + c;
    return { soal: `Titik P terletak pada garis y = ${rm(m, c)} dan koordinat y titik P adalah ${tanda(n)}. Koordinat x titik P adalah …`, jawab: p, satuan: '', label: 'x', salah: [[m * n + c, `Itu nilai y untuk x = ${tanda(n)}.`], [n - c, `${m}x = ${tanda(n - c)} belum dibagi ${m}.`], [(n + c) / m, 'Tanda c terbalik saat dipindah.']], petunjuk: [`Tulis ${tanda(n)} = ${rm(m, c)}.`, `${c > 0 ? 'Kurangi ' + c : 'Tambah ' + -c}, lalu bagi ${m}.`], langkah: [`${tanda(n)} = ${rm(m, c)}`, `${m}x = ${tanda(n - c)}`, `x = ${tanda(p)}`] }; } },
  { id: 'L2-G1', tag: 'titik', level: 2, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan koordinat pada persamaan ax + by = c', gen() { const a = nz(-4, 5), b = P([2, 3, -2]), k = nz(-3, 4), y = nz(-5, 5), c = a * k + b * y;
    return { soal: `Titik (${tanda(k)}, y) terletak pada garis ${ps(a, b, c)}. Nilai y adalah …`, jawab: y, satuan: '', label: 'y', salah: [[c - a * k, `${b}y = ${tanda(c - a * k)} belum dibagi ${b}.`], [-y, 'Tandanya terbalik.'], [(c + a * k) / b, `${tanda(a * k)} ditambahkan. Seharusnya dikurangkan.`]], petunjuk: [`Ganti x dengan ${tanda(k)}.`, `Pindahkan ${tanda(a * k)}, lalu bagi ${b}.`], langkah: [`${tanda(a)}(${tanda(k)}) ${b > 0 ? '+' : '−'} ${Math.abs(b)}y = ${tanda(c)}`, `${tanda(a * k)} ${b > 0 ? '+' : '−'} ${Math.abs(b)}y = ${tanda(c)}`, `${tanda(b)}y = ${tanda(c - a * k)}`, `y = ${tanda(y)}`] }; } },
  { id: 'L2-G2', tag: 'titik', level: 2, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menghitung titik yang memenuhi persamaan', gen() { const a = R(1, 3), b = R(1, 3), c = R(4, 12), T = [], benar = []; let k = 0;
    while (T.length < 5 && k++ < 200) { const x = R(-2, 5), y0 = (c - a * x) / b, ok = Number.isInteger(y0) && Math.random() < .55, y = ok ? y0 : (Number.isInteger(y0) ? y0 + P([-1, 1]) : Math.round(y0)); if (T.some(t => t[0] === x)) continue; T.push([x, y]); if (a * x + b * y === c) benar.push([x, y]); }
    if (!benar.length || benar.length === 5) return this.gen();
    return { soal: `Berapa banyak titik berikut yang terletak pada garis ${ps(a, b, c)}?<br>${T.map(([x, y]) => `(${tanda(x)}, ${tanda(y)})`).join(', ')}`, jawab: benar.length, satuan: '', label: 'banyak titik', salah: [[5 - benar.length, 'Itu titik yang tidak terletak pada garis.'], [5, 'Periksa setiap titik dengan substitusi.']], petunjuk: ['Masukkan x dan y setiap titik ke persamaan.', `Titik terletak pada garis bila hasilnya ${c}.`], langkah: [...T.map(([x, y]) => `(${tanda(x)}, ${tanda(y)}): ${a === 1 ? kr(x) : `${a}(${tanda(x)})`} + ${b === 1 ? kr(y) : `${b}(${tanda(y)})`} = ${tanda(a * x + b * y)}`), `Yang hasilnya ${c}: ${benar.length} titik`] }; } },
  { id: 'L3-G1', tag: 'titik', level: 3, tp: 'TP1', kognitif: 'C4', tipe: 'gen', indikator: 'Menentukan koefisien dari titik pada garis', gen() { const a = nz(-4, 5), k = P([-2, -1, 1, 2, 3]), y = nz(-4, 4), c = a * k + 2 * y;
    return { soal: `Titik (${tanda(k)}, ${tanda(y)}) terletak pada garis ax + 2y = ${tanda(c)}. Nilai a adalah …`, jawab: a, satuan: '', label: 'a', salah: [[(c + 2 * y) / k, `${2 * y} ditambahkan. Seharusnya dikurangkan.`], [c - 2 * y, `${tanda(k)}a belum dibagi ${tanda(k)}.`], [-a, 'Tandanya terbalik.']], petunjuk: [`Ganti x dengan ${tanda(k)} dan y dengan ${tanda(y)}.`, `${tanda(k)}a + ${kr(2 * y)} = ${tanda(c)}.`], langkah: [`${tanda(k)}a + 2${kr(y)} = ${tanda(c)}`, `${tanda(k)}a = ${tanda(c - 2 * y)}`, `a = ${tanda(a)}`] }; } },

  { id: 'L1-G3', tag: 'potong', level: 1, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan titik potong sumbu y', gen() { const a = nz(-5, 5), b = P([2, 3, 4, -2]), q = nz(-6, 6), c = b * q;
    return { soal: `Garis ${ps(a, b, c)} memotong sumbu y di titik (0, n). Nilai n adalah …`, jawab: q, satuan: '', label: 'n', salah: [[c, `Belum dibagi ${b}.`], [-q, 'Tandanya terbalik.'], [a, 'Itu koefisien x.']], petunjuk: ['Di sumbu y, x = 0.', `${tanda(b)}y = ${tanda(c)}.`], langkah: [`${tanda(a)}(0) ${b > 0 ? '+' : '−'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}y = ${tanda(c)}`, `${b === 1 ? '' : tanda(b)}y = ${tanda(c)}`, ...(b === 1 ? [] : [`y = ${tanda(q)}`])] }; } },
  { id: 'L1-G4', tag: 'potong', level: 1, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan titik potong sumbu x', gen() { const r = nz(-5, 5), m = P([1, 2, 3, -1, -2]), c = -m * r;
    if (!c) return this.gen();
    return { soal: `Garis y = ${rm(m, c)} memotong sumbu x di titik (p, 0). Nilai p adalah …`, jawab: r, satuan: '', label: 'p', salah: [[-r, 'Tandanya terbalik.'], [c, 'Itu titik potong sumbu y.'], [m, 'Itu nilai m.']], petunjuk: ['Di sumbu x, y = 0.', `Selesaikan 0 = ${rm(m, c)}.`], langkah: [`0 = ${rm(m, c)}`, `${tanda(-c)} = ${m === 1 ? '' : m === -1 ? '−' : tanda(m)}x`, ...(Math.abs(m) === 1 && m === 1 ? [] : [`x = ${tanda(r)}`])] }; } },
  { id: 'L2-G3', tag: 'potong', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan titik potong sumbu x pada ax + by = c', gen() { const a = P([2, 3, 4, 5, -2, -3]), b = nz(-4, 4), p = nz(-6, 6), c = a * p;
    return { soal: `Garis ${ps(a, b, c)} memotong sumbu x di titik (p, 0). Nilai p adalah …`, jawab: p, satuan: '', label: 'p', salah: [[c / b, 'Itu dari x = 0, yaitu titik potong sumbu y.'], [c, `${tanda(a)}x = ${tanda(c)} belum dibagi ${tanda(a)}.`], [-p, 'Tandanya terbalik.']].filter(z => Number.isInteger(z[0])), petunjuk: ['Di sumbu x, y = 0.', `${tanda(a)}x = ${tanda(c)}.`], langkah: [`${tanda(a)}x ${b > 0 ? '+' : '−'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}(0) = ${tanda(c)}`, `${tanda(a)}x = ${tanda(c)}`, `x = ${tanda(p)}`] }; } },
  { id: 'L2-G4', tag: 'potong', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menafsirkan titik potong pada masalah sehari-hari', gen() { const k = R(2, 6), t = R(3, 9), V = k * t;
    return { soal: `Isi tandon y = ${V} − ${k}x liter setelah x jam dipakai. Grafiknya memotong sumbu x di (t, 0). Setelah berapa jam air habis?`, jawab: t, satuan: 'jam', salah: [[V, 'Itu isi awal, titik potong sumbu y.'], [V - k, 'Itu isi setelah 1 jam.'], [k, 'Itu banyak air yang dipakai tiap jam.']], petunjuk: ['Air habis berarti y = 0.', `${k}x = ${V}.`], langkah: [`0 = ${V} − ${k}x`, `${k}x = ${V}`, `x = ${t}`] }; } },
  { id: 'L3-G2', tag: 'potong', level: 3, tp: 'TP2', kognitif: 'C4', tipe: 'gen', indikator: 'Menghitung luas segitiga dari titik potong', gen() { let a, b, p, q; do { p = R(2, 8); q = R(2, 8); } while ((p * q) % 2); const g = (x, y) => y ? g(y, x % y) : x, L = p * q / (g(p, q) ** 2) * g(p, q); a = q; b = p; const c = p * q;
    return { soal: `Garis ${ps(a, b, c)} memotong sumbu x dan sumbu y. Luas segitiga yang dibentuk garis itu dengan kedua sumbu adalah … satuan luas.`, jawab: p * q / 2, satuan: 'satuan luas', salah: [[p * q, 'Lupa dikali ½.'], [p + q, 'Alas dan tinggi dikalikan, bukan dijumlah.'], [c / 2 + 1, 'Cari dulu kedua titik potongnya.']], petunjuk: ['Cari titik potong sumbu x dan sumbu y.', 'Luas segitiga = ½ × alas × tinggi.'], langkah: [`sumbu x: ${a}x = ${c}, x = ${p}`, `sumbu y: ${b}y = ${c}, y = ${q}`, `luas = ½ × ${p} × ${q} = ${p * q / 2}`] }; } },

  { id: 'L1-G5', tag: 'mc', level: 1, tp: 'TP3', kognitif: 'C2', tipe: 'gen', indikator: 'Membaca titik potong sumbu y dari y = mx + c', gen() { const m = nz(-5, 5), c = nz(-9, 9);
    return { soal: `Garis y = ${rm(m, c)} memotong sumbu y di titik (0, n). Nilai n adalah …`, jawab: c, satuan: '', label: 'n', salah: [[m, 'Itu m, kemiringan garis.'], [-c, 'Tandanya terbalik.'], [m + c, 'Itu nilai y untuk x = 1.']], petunjuk: ['Di sumbu y, x = 0.', 'Pada y = mx + c, nilai y saat x = 0 adalah c.'], langkah: [`y = ${tanda(m)}(0) ${c > 0 ? '+ ' + c : '− ' + -c}`, `y = ${tanda(c)}`] }; } },
  { id: 'L1-G6', tag: 'mc', level: 1, tp: 'TP3', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan m pada garis y = mx', gen() { const m = nz(-5, 5), p = nz(-3, 4), n = m * p;
    return { soal: `Garis y = mx melalui titik (${tanda(p)}, ${tanda(n)}). Nilai m adalah …`, jawab: m, satuan: '', label: 'm', salah: [[n, 'Itu koordinat y.'], [-m, 'Tandanya terbalik.'], [n - p, 'Seharusnya dibagi, bukan dikurangi.']], petunjuk: [`${tanda(n)} = m × ${kr(p)}.`, `Bagi ${tanda(n)} dengan ${tanda(p)}.`], langkah: [`${tanda(n)} = ${tanda(p)}m`, `m = ${tanda(n)} : ${kr(p)} = ${tanda(m)}`] }; } },
  { id: 'L2-G5', tag: 'mc', level: 2, tp: 'TP3', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan m dari titik potong sumbu y dan satu titik', gen() { const m = nz(-4, 4), c = nz(-6, 6), p = P([1, 2, 3, -1, -2]), n = m * p + c;
    return { soal: `Garis y = mx + c melalui (0, ${tanda(c)}) dan (${tanda(p)}, ${tanda(n)}). Nilai m adalah …`, jawab: m, satuan: '', label: 'm', salah: [[n - c, `Belum dibagi ${tanda(p)}.`], [c, 'Itu c.'], [-m, 'Urutan pengurangan tidak sama.']].filter(z => Number.isInteger(z[0])), petunjuk: [`Dari (0, ${tanda(c)}) didapat c = ${tanda(c)}.`, `${tanda(n)} = m × ${kr(p)} + ${kr(c)}.`], langkah: [`c = ${tanda(c)}`, `${tanda(p)}m ${c > 0 ? '+ ' + c : '− ' + -c} = ${tanda(n)}`, `${tanda(p)}m = ${tanda(n - c)}`, `m = ${tanda(m)}`] }; } },
  { id: 'L2-G6', tag: 'mc', level: 2, tp: 'TP3', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan c dari satu titik pada garis', gen() { const m = nz(-4, 5), c = nz(-8, 8), p = nz(-3, 4), n = m * p + c;
    return { soal: `Garis y = ${m === 1 ? '' : m === -1 ? '−' : tanda(m)}x + c melalui titik (${tanda(p)}, ${tanda(n)}). Garis itu memotong sumbu y di (0, n). Nilai n adalah …`, jawab: c, satuan: '', label: 'n', salah: [[n, `Itu koordinat y titik (${tanda(p)}, ${tanda(n)}).`], [n + m * p, `${tanda(m * p)} ditambahkan. Seharusnya dikurangkan.`], [n - m, 'x belum dikalikan.']], petunjuk: ['Cari c dulu dari titik yang diketahui.', `${tanda(n)} = ${tanda(m)} × ${kr(p)} + c.`], langkah: [`${tanda(n)} = ${tanda(m * p)} + c`, `c = ${tanda(n)} − ${kr(m * p)} = ${tanda(c)}`, `memotong sumbu y di (0, ${tanda(c)})`] }; } },
  { id: 'L3-G3', tag: 'mc', level: 3, tp: 'TP3', kognitif: 'C4', tipe: 'gen', indikator: 'Menentukan koordinat titik pada garis melalui dua titik', gen() { const m = P([-3, -2, -1, 1, 2, 3]), c = nz(-4, 4), p = R(-4, -1), r = R(1, 4), yq = nz(-6, 6), a = (yq - c) / m;
    if (!Number.isInteger(a) || a === p || a === r) return this.gen();
    return { soal: `Titik P(${tanda(p)}, ${tanda(m * p + c)}), Q(a, ${tanda(yq)}), dan R(${r}, ${tanda(m * r + c)}) terletak pada satu garis lurus. Nilai a adalah …`, jawab: a, satuan: '', label: 'a', salah: [[-a, 'Tandanya terbalik.'], [yq - c, `Belum dibagi ${tanda(m)}.`], [m, 'Itu kemiringan garisnya.']].filter(z => Number.isInteger(z[0])), petunjuk: [`Dari P ke R, x naik ${r - p} dan y berubah ${tanda(m * (r - p))}.`, `Garisnya y = ${rm(m, c)}.`], langkah: [`m = ${tanda(m * (r - p))} : ${r - p} = ${tanda(m)}`, `garis: y = ${rm(m, c)}`, `${tanda(yq)} = ${tanda(m)}a ${c > 0 ? '+ ' + c : '− ' + -c}`, `a = ${tanda(a)}`] }; } },

  { id: 'L1-01', level: 1, tp: 'TP1', kognitif: 'C2', tipe: 'pg', indikator: 'Mengenali persamaan garis lurus', soal: 'Manakah persamaan garis lurus?', opsi: ['2y + 3x = 42', 'x² + 3y = 7', 'y² + x² = 25', 'xy = 12'], kunci: 0, pembahasan: 'x dan y berpangkat satu dan tidak dikalikan.' },
  { id: 'L1-02', level: 1, tp: 'TP2', kognitif: 'C2', tipe: 'bs', indikator: 'Menjelaskan titik potong sumbu', soal: 'Titik potong suatu garis dengan sumbu y dicari dengan mengganti x = 0.', kunci: true, pembahasan: 'Semua titik pada sumbu y punya x = 0.' },
  { id: 'L1-03', level: 1, tp: 'TP3', kognitif: 'C2', tipe: 'pg', indikator: 'Mengenali garis melalui titik asal', soal: 'Garis yang melalui titik O(0, 0) adalah …', opsi: ['y = 5x', 'y = 5x + 1', 'y = x − 5', 'x + y = 5'], kunci: 0, pembahasan: 'Garis y = mx selalu melalui O(0, 0).' },
  { id: 'L2-01', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'pg', indikator: 'Menentukan kedua titik potong', soal: 'Titik potong garis 4x − 3y = 12 dengan sumbu x dan sumbu y adalah …', opsi: ['(3, 0) dan (0, −4)', '(0, 3) dan (−4, 0)', '(3, 0) dan (0, 4)', '(4, 0) dan (0, −3)'], kunci: 0, pembahasan: 'y = 0 memberi 4x = 12, x = 3. x = 0 memberi −3y = 12, y = −4.' },
  { id: 'L2-02', level: 2, tp: 'TP3', kognitif: 'C3', tipe: 'pg', indikator: 'Membandingkan kecuraman garis', soal: 'Garis yang paling curam adalah …', opsi: ['y = −5x + 1', 'y = 2x + 7', 'y = x − 3', 'y = 3x'], kunci: 0, pembahasan: 'Kecuraman dilihat dari besar m tanpa tanda: 5 paling besar. Tanda negatif hanya membuat garis turun.' },
  { id: 'L2-03', level: 2, tp: 'TP1', kognitif: 'C3', tipe: 'bs', indikator: 'Memeriksa titik pada garis', soal: 'Titik (−1, 2) terletak pada garis 3x + 2y = 1.', kunci: true, pembahasan: '3(−1) + 2(2) = −3 + 4 = 1.' },
  { id: 'L3-01', level: 3, tp: 'TP3', kognitif: 'C4', tipe: 'pg', indikator: 'Menentukan garis sejajar', soal: 'Garis yang sejajar dengan y = −2x + 5 dan melalui titik (0, −1) adalah …', opsi: ['y = −2x − 1', 'y = 2x − 1', 'y = −x − 2', 'y = −2x + 4'], kunci: 0, pembahasan: 'Sejajar berarti m sama, yaitu −2. Melalui (0, −1) berarti c = −1.' },
  { id: 'L3-02', level: 3, tp: 'TP2', kognitif: 'C4', tipe: 'pg', indikator: 'Menafsirkan titik potong dalam konteks', soal: 'Kalori makanan c = 12f + 180, dengan f banyak lemak (gram). Titik potong grafiknya dengan sumbu c berarti …', opsi: ['kalori makanan tanpa lemak, yaitu 180', 'lemak dalam makanan 180 gram', 'kalori naik 12 setiap 180 gram lemak', 'makanan tidak berkalori'], kunci: 0, pembahasan: 'Di sumbu c, f = 0, jadi c = 180: kalori saat lemaknya 0 gram.' }
];
