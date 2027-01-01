/* @file: pemusatan-data/isi.js. Seluruh isi materi ini. Mesinnya ada di folder mesin/. */
"use strict";
/* =====================================================================
   ===================  EDIT KONTEN DI SINI  ============================
   Isi: Pemusatan Data: modus, median, rata-rata (Matematika, Kelas VIII, Bab 6A, buku siswa halaman 258 sampai 277).
   WAKTU: tiap pertemuan 2 JP x 35 menit = 70 menit, seluruhnya 4 pertemuan = 280 menit.
   Rumusan tujuan pembelajaran masih rumusan kerja: cocokkan dengan CP/ATP resmi.
   Catatan buku: di halaman 260 dan 262 "modus" data kasus Covid-19 disebut bulan Juli 2021 (data tertinggi).
   Itu nilai terbesar, bukan modus. Di halaman 268 median ditulis "provinsi Bali"; yang benar mediannya 160.328 (nilainya).
   Kedua bagian itu tidak dipakai di media ini.
   ===================================================================== */
const CONFIG = {
  judul: 'Pemusatan Data', mapel: 'Matematika', kelas: 'VIII', fase: 'D',
  guru: 'Pak Hazz', sekolah: 'MTs An-Nawawi 01 Berjan', jenjang: 'mts', model: 'discovery',
  id: 'pemusatan-data', singkat: 'Pemusatan data', pertemuan: 4, jp: 2, menitJP: 35, positif: true,
  tp: { TP1: 'Menentukan modus data tunggal, tabel frekuensi, dan diagram.', TP2: 'Menentukan median data ganjil, genap, dan tabel frekuensi.', TP3: 'Menentukan rata-rata data tunggal dan tabel frekuensi serta memaknainya sebagai titik seimbang.', TP4: 'Memilih ukuran pemusatan yang tepat dan menyelesaikan masalah sehari-hari yang berkaitan dengan rata-rata.' },
  kbc: { cinta: ['Cinta Lingkungan', 'Cinta Diri dan Sesama Manusia'], dpl: ['Penalaran kritis', 'Kolaborasi'],
    integrasi: 'Rata-rata sampah plastik per kamar mengajak santri peduli bank sampah pondok, dan makna rata-rata sebagai "dibagi sama rata" melatih sikap adil kepada sesama.',
    nilai: { t: 'Rata-rata berarti dibagi sama rata. Di asrama, apa yang perlu dibagi sama rata, dan bagaimana caranya supaya adil?', contoh: 'Makanan kiriman dan giliran piket. Caranya dihitung dulu jumlahnya, dibagi sama banyak, lalu disepakati bersama.' } }
};

const PENENTU_CAT = 'Pertanyaan penentu. 1 menit berpikir sendiri, angkat kartu bersama, hitung, buka jawaban. 80% ke atas: lanjut. 50 sampai 79%: murid saling menjelaskan alasan 2 menit, lalu soal lain. Di bawah 50%: tekan tombol Ulang. Yang dibahas adalah alasannya, bukan siapa yang salah. Tanpa kartu: jari 1 sampai 4.';
const TIKET_CAT = 'Tiga menit mengerjakan, dua menit mencocokkan. Minta murid yang benar 2 atau 3 soal mengangkat tangan, lalu ketik jumlahnya. Bila di bawah 80%, tujuan ini ditandai "perlu diulang" saat pertemuan diakhiri lewat Ruang guru.';
const JALUR_CAT = 'Diferensiasi proses: tujuan sama, titik mulai dan bantuannya berbeda. Dampingi dulu kelompok Mengisi. Tombol Petunjuk dan Jawaban bekerja per tingkat. Soal baru mengganti semua soal dengan angka lain.';
const JALUR_TUGAS = ['Boleh memakai petunjuk dan menggambar diagram titik. Dua benar tanpa petunjuk? Pindah ke Menambah.', 'Tulis langkahnya ke bawah. Dua benar berturut-turut? Pindah ke Berbagi.', 'Selesaikan, lalu dampingi satu teman di tingkat Mengisi. Beri pertanyaan, bukan jawaban.'];
const AJAK_TIKET = 'Kerjakan sendiri di selembar kertas. Hasilnya dipakai untuk menyiapkan pertemuan berikutnya.';
const tabF = (baris, hl = [], kepala = ['data', 'frekuensi'], ekstra) => `<div class="st-w"><table class="tb-m tb-g st-f" style="font-size:${baris.length > 10 ? '.8em' : '1.05em'}"><tbody><tr><th scope="row">${kepala[0]}</th>${baris.map(([v]) => `<td>${v}</td>`).join('')}</tr><tr><th scope="row">${kepala[1]}</th>${baris.map(([v, f]) => `<td${hl.includes(v) ? ' class="hl"' : ''}>${f}</td>`).join('')}</tr>${ekstra ? `<tr><th scope="row">${ekstra[0]}</th>${ekstra[1].map(x => `<td>${x}</td>`).join('')}</tr>` : ''}</tbody></table></div>`;
const kartuTeks = baris => `<div style="display:grid;gap:.5em;align-content:center;height:100%;font:800 1.35em/1.3 var(--fd);text-align:center">${baris.join('')}</div>`;
const SANDAL = [40, 39, 41, 40, 38, 40, 42, 41, 39, 40, 41, 40, 39, 38, 40, 41, 42, 39, 40, 41];

const SLIDES = [
  /* ===== PERTEMUAN 1: MODUS ===== */
  { tipe: 'judul', waktu: 3, n: 'Buka', p: 1, judul: 'Pemusatan Data',
    pasang: w => { adeganSandal(w).tampil(1); w.querySelector('svg').setAttribute('preserveAspectRatio', 'xMidYMid meet'); }, sub: 'Satu bilangan yang mewakili banyak data: modus, median, dan rata-rata.',
    catatan: 'Materi ini empat pertemuan: modus, median, rata-rata, lalu memilih ukuran yang tepat dan soal cerita. Tekan Mulai jam saat pelajaran dimulai.' },

  { tipe: 'materi', id: 'tujuan', waktu: 2, n: 'Buka', p: 1, label: 'Tujuan', judul: 'Apa yang akan kamu capai di materi ini?', penanda: 'TP', poin: [CONFIG.tp.TP1, CONFIG.tp.TP2, CONFIG.tp.TP3, CONFIG.tp.TP4],
    catatan: 'Tujuan pembelajaran ini rumusan kerja; cocokkan dengan CP dan ATP resmi madrasah.' },

  { tipe: 'cek', id: 'cek', waktu: 7, n: 'Buka', p: 1, label: 'Cek awal', judul: 'Seberapa isi gelasmu hari ini?', gelas: 'Gelas setiap orang tidak sama penuh, dan itu wajar. Kita lihat dulu isinya, lalu kita isi bersama.',
    soal: 'Kerjakan tiga soal ini di buku, sendiri, 3 menit. Tidak dinilai.',
    butir: [{ t: 'Urutkan dari yang terkecil: 8, 3, 6, 3, 9, 5.', j: '3, 3, 5, 6, 8, 9' }, { t: 'Berapa kali angka 3 muncul pada data itu?', j: '2 kali' }, { t: 'Hitung (8 + 3 + 6 + 3 + 9 + 5) : 6.', j: '34 : 6 ≈ 5,67' }],
    jalur: ['Mengurutkan dan menghitung kemunculan, dengan petunjuk', 'Membaca tabel frekuensi', 'Membandingkan dua kelompok data, lalu membantu teman'],
    catatan: 'Ketiga soal menyiapkan modus, median, dan rata-rata. Masukkan jumlah murid tiap tingkat.' },

  { tipe: 'cerita', id: 'cerita1', waktu: 6, n: 'Niteni', p: 1, label: 'Dunia nyata', judul: 'Koperasi memesan sandal', adegan: adeganSandal, detik: 60,
    kisah: ['Koperasi pondok akan memesan sandal untuk 20 santri baru.', 'Pengurus mencatat ukuran kaki setiap santri baru.', 'Kalau hanya boleh memesan satu ukuran dalam jumlah terbanyak, ukuran mana yang dipilih?'],
    tanya: '<b>Bagaimana cara cepat menemukan ukuran yang paling banyak?</b> Apakah menjumlah semua ukuran lalu membaginya masuk akal di sini?',
    catatan: 'Arahkan bahwa ukuran 39,95 tidak ada di toko: di sini yang berguna adalah nilai yang paling sering muncul, yaitu modus.' },

  { tipe: 'data', id: 'eks1', waktu: 13, n: 'Niteni', p: 1, label: 'Eksplorasi', judul: 'Nilai yang paling sering muncul',
    soal: [{ n: 'Sandal santri baru', mode: 'modus', data: SANDAL, R: [37, 43], satuan: '', t: 'Setiap titik adalah satu santri. Tumpukan mana yang paling tinggi? Tebak dulu, lalu tampilkan modusnya.', a: 'Koperasi memesan ukuran 40 paling banyak, karena 7 santri memakainya.' },
           { n: 'Dua modus', mode: 'modus', data: [6, 7, 7, 8, 8, 9, 5, 6, 7, 8], R: [4, 10], t: 'Nilai kuis 10 santri. Apa yang berbeda dari soal pertama?', a: 'Nilai 7 dan 8 sama-sama muncul 3 kali. Data ini punya dua modus.' },
           { n: 'Tidak ada modus', mode: 'modus', data: [3, 5, 6, 8, 9], R: [2, 10], satuan: 'kg', t: 'Panen cabai dari 5 bedeng kebun madrasah (kg). Adakah nilai yang paling sering?', a: 'Setiap nilai muncul satu kali, jadi data ini tidak mempunyai modus.' },
           { n: 'Semua sama', mode: 'modus', data: [40, 40, 40, 40, 40, 40], R: [37, 43], t: 'Ukuran sepatu 6 siswa semuanya 40. Berapa modusnya?', a: 'Semua data bernilai 40, jadi modusnya 40.' }],
    catatan: 'Soal 4 dari buku siswa halaman 261. Tekankan: modus adalah nilai datanya, bukan frekuensinya.' },

  { tipe: 'konsep', id: 'konsep1', waktu: 8, n: 'Niteni', p: 1, label: 'Konsep', judul: 'Apa itu modus?',
    tab: [{ n: 'Definisi', h: '<p class="lead"><b>Modus</b> adalah nilai data yang paling sering muncul.</p><p>Ukuran sandal: 40 muncul 7 kali, paling sering. Modusnya 40.</p>' },
          { n: 'Dari tabel frekuensi', h: '<p class="lead">Cari frekuensi terbesar, lalu baca datanya.</p>' + tabF([[38, 2], [39, 4], [40, 7], [41, 5], [42, 2]], [40]) + '<p>Modusnya 40, bukan 7.</p>' },
          { n: 'Satu, dua, atau tidak ada', h: '<ul><li>Satu nilai paling sering: satu modus.</li><li>Dua nilai sama-sama paling sering: dua modus.</li><li>Semua nilai muncul sama sering: tidak ada modus.</li></ul>' },
          { n: 'Kapan berguna?', h: '<p class="lead">Modus cocok untuk data yang tidak bisa dirata-rata: ukuran sandal, warna kesukaan, menu favorit.</p><p class="soft">Rata-rata ukuran 39,95 tidak bisa dibeli di toko.</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Modus dikira frekuensinya.</b> Yang ditulis nilainya (40), bukan berapa kali muncul (7).</li><li><b>Modus dikira nilai terbesar.</b> Nilai terbesar belum tentu paling sering muncul.</li><li><b>Lupa ada modus kedua.</b> Periksa semua nilai dengan frekuensi terbesar.</li></ul>' }],
    catatan: 'Definisi sesuai buku siswa halaman 260. Hindari contoh Covid-19 di halaman 260 sampai 262: yang disebut modus di sana sebenarnya nilai terbesar.' },

  { tipe: 'langkah', id: 'contoh1', waktu: 8, n: 'Nirokke', p: 1, label: 'Contoh', judul: 'Modus nilai ulangan',
    soal: 'Nilai ulangan matematika 12 siswa: <b>74, 58, 69, 74, 86, 82, 90, 74, 86, 97, 90, 86</b>. Tentukan modusnya.',
    langkah: [['Urutkan', '58, 69, 74, 74, 74, 82, 86, 86, 86, 90, 90, 97'], ['Hitung kemunculan', '74 tiga kali, 86 tiga kali, 90 dua kali, lainnya satu kali.'], ['Frekuensi terbesar', '3, dimiliki oleh 74 dan 86.'], ['Kesimpulan', 'Data ini punya dua modus: 74 dan 86.']],
    gambar: k => k >= 2 ? tabF([[58, 1], [69, 1], [74, 3], [82, 1], [86, 3], [90, 2], [97, 1]], k >= 3 ? [74, 86] : []) : kartuTeks(['<p>74, 58, 69, 74, 86, 82,</p><p>90, 74, 86, 97, 90, 86</p>']),
    catatan: 'Data dari Ayo Berkomunikasi di buku siswa halaman 260.' },

  { tipe: 'benar-salah', id: 'bs1', waktu: 4, n: 'Nirokke', p: 1, label: 'Kuis cepat', judul: 'Benar atau salah?',
    pernyataan: [{ t: 'Modus data 5, 7, 7, 9, 7, 5 adalah 7.', j: true, a: '7 muncul 3 kali, paling sering.' }, { t: 'Pada tabel ukuran sandal, modusnya adalah 7 karena frekuensi terbesarnya 7.', j: false, a: 'Modus adalah nilai datanya, yaitu ukuran 40.' }, { t: 'Suatu data bisa mempunyai lebih dari satu modus.', j: true, a: 'Bila dua nilai sama-sama paling sering muncul.' }, { t: 'Modus selalu nilai yang paling besar.', j: false, a: 'Modus adalah nilai yang paling sering, bukan yang paling besar.' }],
    catatan: 'Murid menjawab dulu di buku, baru ketuk jawaban.' },

  { tipe: 'penentu', id: 'penentu1', waktu: 5, n: 'Nirokke', p: 1, label: 'Penentu', judul: 'Modus', tp: ['TP1'], ulang: 'eks1',
    soal: [{ id: 'P-01', tp: 'TP1', soal: 'Tabel menu sarapan pilihan santri: nasi goreng 12, bubur 8, lontong 15, roti 5. Modusnya adalah …', kunci: 0, alasan: 'Frekuensi terbesar 15, dimiliki lontong. Modusnya lontong.',
             opsi: [{ t: 'lontong' }, { t: '15', s: 'Itu frekuensinya. Modus adalah datanya.' }, { t: 'nasi goreng', s: 'Itu yang pertama di tabel, bukan yang paling banyak dipilih.' }, { t: 'tidak ada modus', s: 'Ada satu pilihan yang paling banyak.' }] },
           { id: 'P-02', tp: 'TP1', soal: 'Modus data 4, 6, 5, 6, 8, 4, 9 adalah …', kunci: 0, alasan: '4 dan 6 sama-sama muncul 2 kali, lebih sering dari yang lain.',
             opsi: [{ t: '4 dan 6' }, { t: '6', s: 'Masih ada nilai lain yang juga muncul 2 kali, yaitu 4.' }, { t: '9', s: 'Itu nilai terbesar, bukan yang paling sering.' }, { t: '2', s: 'Itu frekuensinya.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur1', waktu: 9, n: 'Nirokke', p: 1, label: 'Latihan bertingkat', judul: 'Isi gelasmu dari tempatmu sekarang', durasi: 420, banyak: [2, 2, 1], tag: 'modus', soal: 'Kerjakan soal di tingkatmu. <b>Buat turus atau tabel frekuensi dulu.</b>', tugas: JALUR_TUGAS, catatan: '7 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket1', waktu: 5, n: 'Tiket', p: 1, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP1', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'Tentukan modus data 3, 5, 5, 6, 7, 5, 6.', j: '5' }, { t: 'Tentukan modus data 2, 4, 4, 7, 7, 9.', j: '4 dan 7' }, { t: 'Mengapa koperasi memakai modus, bukan rata-rata, untuk memesan sandal?', j: 'Rata-rata ukuran bisa pecahan dan tidak dijual; modus menunjukkan ukuran yang paling banyak dibutuhkan.' }], catatan: TIKET_CAT },

  /* ===== PERTEMUAN 2: MEDIAN ===== */
  { tipe: 'ingat', id: 'ingat2', waktu: 5, n: 'Ingat', p: 2, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP1'],
    soal: [{ t: 'Tentukan modus data 7, 8, 8, 6, 9, 8, 7.', j: '8' }, { t: 'Data 3, 4, 5, 6 punya modus?', j: 'Tidak ada' }, { t: 'Urutkan: 12, 9, 15, 10, 11.', j: '9, 10, 11, 12, 15' }, { t: 'Soal lama: berapa (78 + 80) : 2?', j: '79' }],
    catatan: 'Nomor 3 dan 4 menyiapkan median.' },

  { tipe: 'cerita', id: 'cerita2', waktu: 6, n: 'Niteni', p: 2, label: 'Dunia nyata', judul: 'Siapa yang di tengah barisan?', adegan: adeganBaris, detik: 60,
    kisah: ['Sebelas santri berbaris untuk upacara, tingginya berbeda-beda.', 'Pengurus meminta mereka berbaris urut dari yang terpendek sampai yang tertinggi.', 'Santri yang berdiri tepat di tengah: berapa tingginya, dan berapa santri di kiri dan di kanannya?'],
    tanya: '<b>Bagaimana kalau santrinya 10 orang?</b> Siapa yang berdiri di tengah?',
    catatan: 'Santri ke-6 tingginya 152 cm; di kiri dan kanannya masing-masing 5 santri. Untuk 10 santri, tengahnya berada di antara santri ke-5 dan ke-6.' },

  { tipe: 'data', id: 'eks2', waktu: 13, n: 'Niteni', p: 2, label: 'Eksplorasi', judul: 'Pasangkan dari luar ke dalam',
    soal: [{ n: 'Barisan 11 santri', mode: 'median', data: [150, 147, 155, 152, 149, 158, 151, 153, 148, 156, 154], R: [146, 159], satuan: 'cm', t: 'Tinggi badan 11 santri (cm). Urutkan, lalu pasangkan data terkecil dengan terbesar sampai tersisa satu.', a: 'Median 152 cm: 5 santri lebih pendek dan 5 santri lebih tinggi.' },
           { n: 'Ukuran sepatu', mode: 'median', data: [41, 39, 38, 36, 40, 37, 38, 40, 42, 38, 39], R: [35, 43], t: 'Ukuran sepatu 11 siswa dari buku. Ada nilai yang kembar: apakah tetap ditulis semua?', a: 'Semua data ditulis, termasuk yang kembar. Mediannya 39.' },
           { n: 'Nilai 10 siswa', mode: 'median', data: [67, 89, 78, 96, 80, 77, 68, 90, 72, 88], R: [64, 100], satuan: '', t: 'Nilai UTS 10 siswa. Banyak datanya genap: apa yang tersisa di tengah?', a: 'Tersisa 78 dan 80, jadi median = (78 + 80) : 2 = 79. Median ini tidak ada di dalam data.' }],
    catatan: 'Soal 2 dan 3 dari Ayo Bereksplorasi di buku siswa halaman 263 sampai 264. Angka kecil di pojok kartu menunjukkan urutan pasangan.' },

  { tipe: 'konsep', id: 'konsep2', waktu: 7, n: 'Niteni', p: 2, label: 'Konsep', judul: 'Apa itu median?',
    tab: [{ n: 'Definisi', h: '<p class="lead"><b>Median</b> adalah nilai yang berada di tengah setelah data diurutkan.</p><p>Separuh data kurang dari atau sama dengan median, separuh lagi lebih dari atau sama dengan median.</p>' },
          { n: 'Banyak data ganjil', h: '<p class="lead">Median = data ke-(n + 1) : 2.</p><p>11 data: median adalah data ke-6.</p>' },
          { n: 'Banyak data genap', h: '<p class="lead">Median = rata-rata dua data di tengah: data ke-(n : 2) dan ke-(n : 2 + 1).</p><p>10 data: rata-rata data ke-5 dan ke-6.</p>' },
          { n: 'Dari tabel frekuensi', h: '<p class="lead">Jumlahkan frekuensi berturut-turut (frekuensi kumulatif) sampai melewati letak median.</p><p>30 data: median adalah rata-rata data ke-15 dan ke-16.</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Lupa mengurutkan.</b> Data tengah dari data acak bukan median.</li><li><b>Menulis letaknya.</b> "Data ke-6" adalah letaknya; mediannya adalah nilai data ke-6.</li><li><b>Genap: memilih salah satu.</b> Untuk data genap, rata-ratakan dua data tengah.</li></ul>' }],
    catatan: 'Kesimpulan median ganjil dan genap sesuai buku siswa halaman 265.' },

  { tipe: 'langkah', id: 'contoh2', waktu: 8, n: 'Nirokke', p: 2, label: 'Contoh', judul: 'Median dari tabel frekuensi',
    soal: 'Hasil ulangan 30 siswa disajikan dalam tabel frekuensi. Tentukan mediannya.',
    langkah: [['Letak median', '30 data (genap): median = rata-rata data ke-15 dan ke-16.'], ['Frekuensi kumulatif', '60: 1, 64: 4, 66: 6, 70: 7, 74: 9, 76: 11, 78: 12, 80: 15, 84: 18, …'], ['Baca datanya', 'Data ke-15 bernilai 80. Data ke-16 sampai ke-18 bernilai 84.'], ['Median', runtut('median = (80 + 84) : 2 | = 82')]],
    gambar: k => tabF([[60, 1], [64, 3], [66, 2], [70, 1], [74, 2], [76, 2], [78, 1], [80, 3], [84, 3], [86, 1], [88, 4], [90, 4], [92, 2], [96, 1]], k >= 3 ? [80, 84] : [], ['nilai', 'frekuensi'], k >= 2 ? ['kumulatif', [1, 4, 6, 7, 9, 11, 12, 15, 18, 19, 23, 27, 29, 30]] : null),
    catatan: 'Data dari Ayo Berkomunikasi di buku siswa halaman 265 sampai 267, frekuensinya sudah dihitung dari 30 nilai di buku.' },

  { tipe: 'lengkapi', id: 'lengkapi2', waktu: 8, n: 'Nirokke', p: 2, label: 'Lengkapi langkah', judul: 'Bantuannya makin sedikit. Langkahmu makin banyak.',
    tahap: [{ n: 'Tinggal satu', kosong: 1, soal: 'Tentukan median data 8, 3, 6, 9, 5.', baris: [['3, 5, 6, 8, 9', 'urutkan'], ['n = 5, ganjil', 'banyak data'], ['data ke-(5 + 1) : 2 = data ke-3', 'letak median'], ['median = 6', 'nilai data ke-3']], tanya: 'berapa data yang lebih kecil dari median?' },
            { n: 'Tinggal dua', kosong: 2, soal: 'Tentukan median data 9, 4, 6, 7, 5, 4, 9, 8, 8, 3.', baris: [['3, 4, 4, 5, 6, 7, 8, 8, 9, 9', 'urutkan'], ['n = 10, genap', 'banyak data'], ['data ke-5 = 6 dan data ke-6 = 7', 'dua data tengah'], ['median = (6 + 7) : 2 = 6,5', 'rata-ratakan']], tanya: 'apakah 6,5 ada di dalam data?' },
            { n: 'Sendiri', kosong: 4, soal: 'Ukuran sepatu: 38 (5 siswa), 39 (7 siswa), 40 (6 siswa), 41 (2 siswa). Tentukan mediannya.', baris: [['n = 5 + 7 + 6 + 2 = 20', 'banyak data'], ['median = rata-rata data ke-10 dan ke-11', 'letak median'], ['kumulatif: 38 → 5, 39 → 12', 'data ke-6 sampai ke-12 bernilai 39'], ['median = (39 + 39) : 2 = 39', 'kedua data tengah 39']], tanya: 'berapa modus data ini?' }],
    catatan: 'Tahap 2 dari Ayo Mencoba nomor 1a di buku siswa halaman 273. Murid menulis dulu di buku, baru baris dibuka.' },

  { tipe: 'benar-salah', id: 'bs2', waktu: 4, n: 'Nirokke', p: 2, label: 'Kuis cepat', judul: 'Benar atau salah?',
    pernyataan: [{ t: 'Median data 7, 2, 9 adalah 2 karena berada di tengah.', j: false, a: 'Urutkan dulu: 2, 7, 9. Mediannya 7.' }, { t: 'Median data 2, 4, 6, 10 adalah 5.', j: true, a: '(4 + 6) : 2 = 5.' }, { t: 'Median selalu salah satu nilai dalam data.', j: false, a: 'Untuk data genap, median bisa di luar data, misalnya 79.' }, { t: 'Median data 5, 5, 5, 8, 20 adalah 5.', j: true, a: 'Data tengah setelah diurutkan adalah 5.' }],
    catatan: 'Murid menjawab dulu di buku, baru ketuk jawaban.' },

  { tipe: 'penentu', id: 'penentu2', waktu: 5, n: 'Nirokke', p: 2, label: 'Penentu', judul: 'Median', tp: ['TP2'], ulang: 'eks2',
    soal: [{ id: 'P-03', tp: 'TP2', soal: 'Median data 12, 7, 15, 10, 9 adalah …', kunci: 0, alasan: 'Diurutkan: 7, 9, 10, 12, 15. Data tengahnya 10.',
             opsi: [{ t: '10' }, { t: '15', s: 'Data belum diurutkan; 15 hanya di tengah tulisan awal.' }, { t: '10,6', s: 'Itu rata-rata, bukan median.' }, { t: 'data ke-3', s: 'Itu letaknya. Yang ditanya nilainya.' }] },
           { id: 'P-04', tp: 'TP2', soal: 'Median data 3, 8, 5, 6, 9, 4 adalah …', kunci: 0, alasan: 'Diurutkan: 3, 4, 5, 6, 8, 9. Median = (5 + 6) : 2 = 5,5.',
             opsi: [{ t: '5,5' }, { t: '5', s: 'Untuk data genap, dua data tengah dirata-ratakan.' }, { t: '5 dan 6', s: 'Median hanya satu nilai: rata-rata dua data tengah.' }, { t: '11', s: 'Dua data tengah dijumlah tetapi belum dibagi 2.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur2', waktu: 9, n: 'Nirokke', p: 2, label: 'Latihan bertingkat', judul: 'Lanjutkan isi gelasmu', durasi: 420, banyak: [2, 2, 1], tag: 'median', soal: 'Kerjakan soal di tingkatmu. <b>Urutkan dulu, baru cari tengahnya.</b>', tugas: JALUR_TUGAS, catatan: '7 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket2', waktu: 5, n: 'Tiket', p: 2, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP2', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'Tentukan median data 15, 11, 14, 18, 12.', j: '14' }, { t: 'Tentukan median data 6, 2, 9, 4.', j: '(4 + 6) : 2 = 5' }, { t: 'Mengapa data harus diurutkan sebelum mencari median?', j: 'Median adalah nilai di tengah urutan; tanpa diurutkan, yang di tengah tulisan belum tentu di tengah nilainya.' }], catatan: TIKET_CAT },

  /* ===== PERTEMUAN 3: RATA-RATA ===== */
  { tipe: 'ingat', id: 'ingat3', waktu: 5, n: 'Ingat', p: 3, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP1', 'TP2'],
    soal: [{ t: 'Tentukan median data 4, 9, 7, 5, 6.', j: '6' }, { t: 'Tentukan median data 2, 8, 6, 4.', j: '5' }, { t: 'Tentukan modus data 3, 3, 4, 5, 5, 5.', j: '5' }, { t: 'Soal lama: hitung 4 + 7 + 3 + 8 + 8.', j: '30' }],
    catatan: 'Nomor 4 menyiapkan cerita bank sampah.' },

  { tipe: 'cerita', id: 'cerita3', waktu: 6, n: 'Niteni', p: 3, label: 'Dunia nyata', judul: 'Bank sampah pondok', adegan: adeganSampah, detik: 60,
    kisah: ['Lima kamar mengumpulkan sampah plastik untuk bank sampah pondok.', 'Hasilnya berbeda-beda: 4, 7, 3, 8, dan 8 kg.', 'Kalau isi karung diratakan supaya semua kamar sama banyak, tiap kamar berapa kilogram?'],
    tanya: '<b>Bagaimana meratakan tanpa menimbang ulang?</b> Tulis caramu di buku.',
    catatan: 'Jumlah 30 kg dibagi 5 kamar menjadi 6 kg. Rata-rata adalah hasil membagi sama rata.' },

  { tipe: 'data', id: 'eks3', waktu: 13, n: 'Niteni', p: 3, label: 'Eksplorasi', judul: 'Rata-rata sebagai titik seimbang',
    soal: [{ n: 'Bank sampah', mode: 'rata', data: [4, 7, 3, 8, 8], R: [2, 9], tumpu: 4, satuan: 'kg', t: 'Data diletakkan di atas papan jungkat-jungkit. Geser titik tumpu sampai papan seimbang.', a: 'Papan seimbang di 6, sama dengan (4 + 7 + 3 + 8 + 8) : 5 = 6.' },
           { n: 'Umur dua putra', mode: 'rata', data: [4, 8], R: [2, 10], tumpu: 3, satuan: 'tahun', t: 'Pak Burhan punya dua putra berumur 4 dan 8 tahun. Di mana papan seimbang?', a: 'Seimbang di 6, tepat di tengah 4 dan 8.' },
           { n: 'Ukuran sepatu', mode: 'rata', data: [39, 41, 41, 43], R: [37, 45], tumpu: 38, t: 'Ukuran sepatu 4 siswa. Tebak dulu titik seimbangnya.', a: 'Seimbang di 41: jarak di kiri 2 sama dengan jarak di kanan 2.' },
           { n: 'Penjualan motor', mode: 'rata', data: [12, 15, 9, 18, 16, 20], R: [8, 21], tumpu: 10, t: 'Penjualan motor di sebuah dealer selama enam hari.', a: 'Seimbang di 15: 90 : 6 = 15.' }],
    catatan: 'Data soal 2 sampai 4 dari Ayo Berkomunikasi di buku siswa halaman 269 sampai 270. Temuan yang diarahkan: di titik seimbang, jumlah jarak data di kiri sama dengan di kanan.' },

  { tipe: 'konsep', id: 'konsep3', waktu: 7, n: 'Niteni', p: 3, label: 'Konsep', judul: 'Apa itu rata-rata?',
    tab: [{ n: 'Rumus', h: '<p class="lead"><b>Rata-rata</b> (mean) adalah jumlah semua data dibagi banyak data.</p><p class="formula">x̄ = (x₁ + x₂ + … + xₙ) : n</p>' },
          { n: 'Dua makna', h: '<ul><li><b>Dibagi sama rata:</b> 30 kg sampah dibagi 5 kamar, tiap kamar 6 kg.</li><li><b>Titik seimbang:</b> jumlah jarak data di kiri rata-rata sama dengan di kanan.</li></ul>' },
          { n: 'Tabel frekuensi', h: '<p class="lead">Kalikan setiap data dengan frekuensinya, jumlahkan, lalu bagi dengan jumlah frekuensi.</p><p class="formula">x̄ = (f₁x₁ + f₂x₂ + …) : (f₁ + f₂ + …)</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Membagi dengan banyak baris tabel.</b> Pembaginya jumlah frekuensi.</li><li><b>Lupa mengalikan frekuensi.</b> Nilai 80 yang muncul 5 kali dihitung 5 kali.</li><li><b>Rata-rata harus ada di data.</b> Rata-rata bisa saja tidak sama dengan data mana pun.</li></ul>' }],
    catatan: 'Rumus sesuai buku siswa halaman 271 dan 273.' },

  { tipe: 'langkah', id: 'contoh3', waktu: 8, n: 'Nirokke', p: 3, label: 'Contoh', judul: 'Rata-rata dari tabel frekuensi',
    soal: 'Nilai ulangan 30 siswa: 75 (2 siswa), 80 (5), 85 (8), 90 (10), 95 (4), 100 (1). Tentukan rata-ratanya.',
    langkah: [['Kalikan data dengan frekuensi', '150, 400, 680, 900, 380, 100'], ['Jumlahkan', runtut('Σf·x = 150 + 400 + 680 + 900 + 380 + 100 | = 2.610')], ['Jumlah frekuensi', '2 + 5 + 8 + 10 + 4 + 1 = 30'], ['Rata-rata', runtut('x̄ = 2.610 : 30 | = 87')]],
    gambar: k => tabF([[75, 2], [80, 5], [85, 8], [90, 10], [95, 4], [100, 1]], [], ['nilai', 'frekuensi'], k >= 1 ? ['f × nilai', [150, 400, 680, 900, 380, 100]] : null) + (k >= 4 ? '<p style="text-align:center;font:800 1.4em var(--fd);color:var(--ok)">rata-rata = 87</p>' : ''),
    catatan: 'Data dari Ayo Mencoba di buku siswa halaman 271 sampai 272; frekuensinya sudah dihitung dari 30 nilai di buku.' },

  { tipe: 'lengkapi', id: 'lengkapi3', waktu: 7, n: 'Nirokke', p: 3, label: 'Lengkapi langkah', judul: 'Bantuannya makin sedikit. Langkahmu makin banyak.',
    tahap: [{ n: 'Tinggal satu', kosong: 1, soal: 'Tentukan rata-rata data 6, 7, 7, 8, 9, 9, 10.', baris: [['jumlah = 6 + 7 + 7 + 8 + 9 + 9 + 10 = 56', 'jumlahkan'], ['n = 7', 'banyak data'], ['rata-rata = 56 : 7', 'bagi'], ['rata-rata = 8', 'hasil']], tanya: 'di mana titik seimbang data ini?' },
            { n: 'Tinggal dua', kosong: 2, soal: 'Data 4 (3 kali), 5 (6 kali), 6 (4 kali), 7 (5 kali), 8 (2 kali). Tentukan rata-ratanya.', baris: [['Σf = 3 + 6 + 4 + 5 + 2 = 20', 'jumlah frekuensi'], ['Σf·x = 12 + 30 + 24 + 35 + 16 = 117', 'kalikan lalu jumlahkan'], ['rata-rata = 117 : 20', 'bagi'], ['rata-rata = 5,85', 'hasil']], tanya: 'mengapa pembaginya 20, bukan 5?' },
            { n: 'Sendiri', kosong: 4, soal: 'Nilai 35 siswa: 5 (5 siswa), 6 (8), 7 (10), 8 (8), 9 (3), 10 (1). Tentukan rata-ratanya.', baris: [['Σf = 5 + 8 + 10 + 8 + 3 + 1 = 35', 'jumlah frekuensi'], ['Σf·x = 25 + 48 + 70 + 64 + 27 + 10 = 244', 'kalikan lalu jumlahkan'], ['rata-rata = 244 : 35', 'bagi'], ['rata-rata ≈ 6,97', 'hasil, dibulatkan']], tanya: 'apakah rata-rata ini lebih dekat ke 6 atau ke 7?' }],
    catatan: 'Tahap 1 dari Soal Latihan 6.1 nomor 1a, tahap 2 nomor 2a, tahap 3 nomor 3 di buku siswa halaman 274 sampai 275.' },

  { tipe: 'pasangkan', id: 'pasang3', waktu: 5, n: 'Nirokke', p: 3, label: 'Aktivitas', judul: 'Pasangkan data dengan rata-ratanya', instruksi: 'Ketuk satu data di kiri, lalu rata-ratanya di kanan.',
    pasangan: [{ k: '2, 4, 9', r: '5' }, { k: '6, 6, 6, 6', r: '6' }, { k: '3, 5, 7, 13', r: '7' }, { k: '4, 8, 12, 16', r: '10' }],
    catatan: 'Minta murid menghitung di buku dulu.' },

  { tipe: 'penentu', id: 'penentu3', waktu: 5, n: 'Nirokke', p: 3, label: 'Penentu', judul: 'Rata-rata', tp: ['TP3'], ulang: 'eks3',
    soal: [{ id: 'P-05', tp: 'TP3', soal: 'Rata-rata data 5, 8, 6, 9, 7 adalah …', kunci: 0, alasan: runtut('(5 + 8 + 6 + 9 + 7) : 5 | = 35 : 5 | = 7'),
             opsi: [{ t: '7' }, { t: '6', s: 'Itu nilai yang ada di tengah tulisan, bukan hasil hitung rata-rata.' }, { t: '35', s: 'Baru jumlahnya, belum dibagi 5.' }, { t: '8,75', s: 'Dibagi 4, padahal banyak datanya 5.' }] },
           { id: 'P-06', tp: 'TP3', soal: 'Nilai 60 (2 siswa), 70 (5 siswa), 80 (3 siswa). Rata-ratanya adalah …', kunci: 0, alasan: runtut('Σf·x = 120 + 350 + 240 = 710 | x̄ = 710 : 10 | = 71'),
             opsi: [{ t: '71' }, { t: '70', s: 'Itu rata-rata 60, 70, 80 tanpa memperhitungkan frekuensi.' }, { t: '236,7', s: 'Dibagi 3 (banyak baris), padahal banyak siswanya 10.' }, { t: '70 dan 80', s: 'Rata-rata hanya satu nilai.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur3', waktu: 9, n: 'Nirokke', p: 3, label: 'Latihan bertingkat', judul: 'Lanjutkan isi gelasmu', durasi: 420, banyak: [2, 2, 1], tag: 'rata', soal: 'Kerjakan soal di tingkatmu. <b>Jumlah semua data dibagi banyak data.</b>', tugas: JALUR_TUGAS, catatan: '7 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket3', waktu: 5, n: 'Tiket', p: 3, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP3', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'Tentukan rata-rata data 3, 5, 7, 9.', j: '24 : 4 = 6' }, { t: 'Nilai 6 (3 siswa) dan 9 (2 siswa). Tentukan rata-ratanya.', j: '(18 + 18) : 5 = 7,2' }, { t: 'Rata-rata 4 dan 8 adalah 6. Mengapa 6 disebut titik seimbang?', j: 'Jarak 4 ke 6 sama dengan jarak 8 ke 6, yaitu 2.' }], catatan: TIKET_CAT },

  /* ===== PERTEMUAN 4: MEMILIH UKURAN DAN SOAL CERITA ===== */
  { tipe: 'ingat', id: 'ingat4', waktu: 5, n: 'Ingat', p: 4, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP1', 'TP2', 'TP3'],
    soal: [{ t: 'Data 2, 3, 3, 4, 8: tentukan modus, median, dan rata-ratanya.', j: '3, 3, dan 4' }, { t: 'Rata-rata 5 data adalah 6. Berapa jumlah kelima data itu?', j: '30' }, { t: 'Median data 1, 4, 6, 9?', j: '5' }, { t: 'Nilai 7 (4 siswa), 8 (6 siswa). Rata-ratanya?', j: '7,6' }],
    catatan: 'Nomor 2 menyiapkan soal nilai yang hilang.' },

  { tipe: 'data', id: 'eks4', waktu: 11, n: 'Niteni', p: 4, label: 'Eksplorasi', judul: 'Satu data ekstrem, apa yang berubah?',
    soal: [{ n: 'Uang saku', mode: 'semua', data: [5, 5, 6, 6, 6, 7, 8], R: [4, 20], satuan: '', t: 'Uang saku mingguan 7 santri (puluh ribu rupiah). Seorang santri baru membawa 20 (Rp200 ribu). Ketuk kolom 20. Mana yang berubah banyak: modus, median, atau rata-rata?', a: '' },
           { n: 'Buat sama', mode: 'semua', data: [7, 8, 8, 9], R: [1, 10], t: 'Tambah atau hapus data sampai modus, median, dan rata-ratanya sama-sama 8.', a: '' },
           { n: 'Rata-rata 6, median 7', mode: 'semua', data: [], R: [1, 10], t: 'Mulai dari kosong. Buat 5 data dengan rata-rata 6 tetapi median 7.', a: '' }],
    catatan: 'Soal 1: rata-rata naik dari sekitar 6,14 menjadi 7,88, median tetap 6. Jadi bila ada data ekstrem, median lebih mewakili. Soal 2 dan 3 dari Ayo Berpikir Kreatif di buku siswa halaman 273; contoh jawaban soal 3: 2, 5, 7, 8, 8.' },

  { tipe: 'konsep', id: 'konsep4', waktu: 6, n: 'Niteni', p: 4, label: 'Konsep', judul: 'Memilih ukuran yang tepat',
    tab: [{ n: 'Modus', h: '<p class="lead">Pakai modus untuk data yang tidak bisa dirata-rata atau untuk mencari yang paling banyak.</p><p>Ukuran sandal, menu favorit, warna seragam.</p>' },
          { n: 'Median', h: '<p class="lead">Pakai median bila ada data ekstrem (jauh lebih besar atau lebih kecil).</p><p>Uang saku santri: satu santri membawa jauh lebih banyak, median tetap mewakili kebanyakan santri.</p>' },
          { n: 'Rata-rata', h: '<p class="lead">Pakai rata-rata bila data tidak memiliki nilai ekstrem dan semua nilai penting.</p><p>Rata-rata nilai ulangan kelas, rata-rata sampah per kamar.</p>' },
          { n: 'Jumlah = rata-rata × banyak', h: '<p class="lead">Bila rata-rata dan banyak data diketahui, jumlah datanya dapat dihitung.</p><p class="formula">' + runtut('jumlah = rata-rata × banyak data') + '</p><p>Rata-rata 9 anak 56 kg, jumlahnya 9 × 56 = 504 kg.</p>' }],
    catatan: 'Hubungkan dengan Soal Latihan 6.1 nomor 8 di buku siswa halaman 276: hari yang sangat memengaruhi rata-rata.' },

  { tipe: 'langkah', id: 'contoh4', waktu: 8, n: 'Nirokke', p: 4, label: 'Contoh', judul: 'Data yang hilang',
    soal: 'Rata-rata berat badan 9 anak adalah 56 kg. Setelah berat badan Doni dimasukkan, rata-ratanya menjadi 56,7 kg. Berapa berat badan Doni?',
    langkah: [['Jumlah 9 anak', runtut('9 × 56 = 504 kg')], ['Jumlah 10 anak', runtut('10 × 56,7 = 567 kg')], ['Berat Doni', runtut('567 − 504 = 63 kg')], ['Periksa', 'Doni lebih berat dari rata-rata semula, jadi rata-ratanya naik. Masuk akal.']],
    gambar: k => kartuTeks(['<p>9 anak: rata-rata 56 kg</p><p>10 anak: rata-rata 56,7 kg</p>', k >= 1 ? '<p style="color:var(--acc)">jumlah 9 anak = 504</p>' : '', k >= 2 ? '<p style="color:var(--acc)">jumlah 10 anak = 567</p>' : '', k >= 3 ? '<p style="color:var(--ok)">Doni = 63 kg</p>' : '']),
    catatan: 'Soal Latihan 6.1 nomor 5 di buku siswa halaman 275 (di buku namanya tertulis Domi dan Doni).' },

  { tipe: 'lengkapi', id: 'lengkapi4', waktu: 7, n: 'Nirokke', p: 4, label: 'Lengkapi langkah', judul: 'Bantuannya makin sedikit. Langkahmu makin banyak.',
    tahap: [{ n: 'Tinggal satu', kosong: 1, soal: 'Rata-rata 4 kali kuis Ali adalah 75. Berapa nilai kuis kelima agar rata-ratanya 78?', baris: [['jumlah 4 kuis = 4 × 75 = 300', 'jumlah lama'], ['jumlah 5 kuis = 5 × 78 = 390', 'jumlah baru'], ['kuis kelima = 390 − 300', 'selisih'], ['kuis kelima = 90', 'hasil']], tanya: 'mungkinkah rata-ratanya naik menjadi 98?' },
            { n: 'Tinggal dua', kosong: 2, soal: 'Rata-rata tinggi 12 anak 166 cm. Setelah 6 anak bergabung, rata-ratanya 167 cm. Berapa rata-rata tinggi 6 anak itu?', baris: [['jumlah 12 anak = 12 × 166 = 1.992', 'jumlah lama'], ['jumlah 18 anak = 18 × 167 = 3.006', 'jumlah baru'], ['jumlah 6 anak = 3.006 − 1.992 = 1.014', 'selisih'], ['rata-rata 6 anak = 1.014 : 6 = 169 cm', 'bagi 6']], tanya: 'mengapa rata-ratanya lebih dari 167?' },
            { n: 'Sendiri', kosong: 4, soal: 'Rata-rata nilai 20 siswa kelas A adalah 80 dan 30 siswa kelas B adalah 75. Tentukan rata-rata gabungannya.', baris: [['jumlah A = 20 × 80 = 1.600', 'kelas A'], ['jumlah B = 30 × 75 = 2.250', 'kelas B'], ['jumlah gabungan = 3.850, banyak 50', 'gabungkan'], ['rata-rata = 3.850 : 50 = 77', 'hasil']], tanya: 'mengapa hasilnya bukan (80 + 75) : 2 = 77,5?' }],
    catatan: 'Tahap 2 dari Soal Latihan 6.1 nomor 6 di buku siswa halaman 275.' },

  { tipe: 'penentu', id: 'penentu4', waktu: 5, n: 'Nirokke', p: 4, label: 'Penentu', judul: 'Memilih dan memakai ukuran', tp: ['TP4'], ulang: 'eks4',
    soal: [{ id: 'P-07', tp: 'TP4', soal: 'Uang saku 6 santri (ribu rupiah): 50, 55, 60, 60, 65, 400. Ukuran yang paling mewakili kebanyakan santri adalah …', kunci: 0, alasan: 'Ada data ekstrem 400. Median (60 + 60) : 2 = 60 lebih mewakili daripada rata-rata 115.',
             opsi: [{ t: 'median, yaitu 60' }, { t: 'rata-rata, yaitu 115', s: 'Rata-rata tertarik oleh data ekstrem 400, hanya satu santri yang uang sakunya lebih dari 65.' }, { t: 'nilai terbesar, yaitu 400', s: 'Nilai terbesar bukan ukuran pemusatan.' }, { t: 'tidak ada yang mewakili', s: 'Median tetap mewakili kebanyakan data.' }] },
           { id: 'P-08', tp: 'TP4', soal: 'Rata-rata nilai 5 santri adalah 80. Satu santri lagi bernilai 92. Rata-rata keenam santri adalah …', kunci: 0, alasan: runtut('jumlah = 5 × 80 + 92 = 492 | rata-rata = 492 : 6 | = 82'),
             opsi: [{ t: '82' }, { t: '86', s: '(80 + 92) : 2 memperlakukan 5 santri seperti satu orang.' }, { t: '98,4', s: 'Jumlah 492 dibagi 5, padahal santrinya sekarang 6.' }, { t: '80', s: 'Nilai 92 lebih dari 80, jadi rata-ratanya pasti naik.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur4', waktu: 7, n: 'Nirokke', p: 4, label: 'Latihan bertingkat', judul: 'Lanjutkan isi gelasmu', durasi: 300, banyak: [2, 2, 1], tag: 'pilih', soal: 'Kerjakan soal di tingkatmu. <b>Jumlah = rata-rata × banyak data.</b>', tugas: JALUR_TUGAS, catatan: '5 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'juara', id: 'juara', waktu: 6, n: 'Nambahi', p: 4, label: 'Soal juara', judul: 'Pilih satu soal, pikirkan sampai tuntas', durasi: 300,
    aturan: 'Lima menit. Tiga menit pertama tanpa petunjuk. Tulis yang sudah dicoba, termasuk yang gagal.',
    soal: [{ id: 'J-01', tp: 'TP4', judul: 'Penjualan roti', t: 'Roti terjual di sebuah toko dalam sepekan: Senin 89, Selasa 95, Rabu 74, Kamis 64, Jumat 80, Sabtu 134, Minggu 85.<br><br><b>a.</b> Hitung rata-ratanya.<br><b>b.</b> Hari apa yang paling memengaruhi rata-rata? Mengapa?<br><b>c.</b> Bila hari Minggu libur, apa yang terjadi pada rata-ratanya?', petunjuk: ['Jumlahkan ketujuh data, lalu bagi 7.', 'Bandingkan setiap data dengan rata-ratanya.'],
             jawab: '<b>a.</b> 621 : 7 ≈ 88,7. <b>b.</b> Sabtu (134), karena paling jauh dari data lain. <b>c.</b> Tanpa Minggu: 536 : 6 ≈ 89,3, sedikit naik karena 85 lebih kecil dari rata-rata semula.' },
           { id: 'J-02', tp: 'TP4', judul: 'Penghasilan yang belum diketahui', t: 'Lima pegawai berpenghasilan Rp2.000.000, tiga pegawai Rp1.500.000, satu pegawai Rp2.500.000, dan satu pegawai lagi belum diketahui. Rata-rata penghasilan kesepuluh pegawai Rp2.000.000.<br><br><b>a.</b> Apakah penghasilan pegawai terakhir lebih atau kurang dari Rp2.000.000?<br><b>b.</b> Hitung penghasilannya.', petunjuk: ['Jumlah semua penghasilan = 10 × 2.000.000.', 'Kurangkan penghasilan sembilan pegawai yang sudah diketahui.'],
             jawab: '<b>a.</b> Lebih. Tiga pegawai masing-masing Rp500.000 di bawah rata-rata (seluruhnya Rp1.500.000), sedangkan yang di atas rata-rata baru Rp500.000, jadi pegawai terakhir harus menutup sisanya. <b>b.</b> 20.000.000 − (10.000.000 + 4.500.000 + 2.500.000) = Rp3.000.000.' },
           { id: 'J-03', tp: 'TP3', judul: 'Rata-rata, modus, median sama', t: 'Buat 5 data bilangan bulat dari 1 sampai 10 yang <b>a.</b> modus, median, dan rata-ratanya sama; <b>b.</b> rata-ratanya 6 tetapi mediannya 4.', petunjuk: ['Untuk a, coba data yang simetris di sekitar satu nilai.', 'Untuk b, jumlah datanya 30 dan data ke-3 setelah diurutkan adalah 4.'],
             jawab: 'Contoh <b>a.</b> 3, 5, 5, 5, 7: modus, median, dan rata-ratanya 5. <b>b.</b> 3, 3, 4, 10, 10: jumlahnya 30 sehingga rata-ratanya 6, dan data ke-3 setelah diurutkan adalah 4. Banyak jawaban lain yang juga benar.' }],
    catatan: 'J-01 dan J-02 dari Soal Latihan 6.1 nomor 8 dan 10 di buku siswa halaman 276 sampai 277. Soal yang tidak terpakai menjadi tugas asrama.' },

  { tipe: 'karya', id: 'karya', waktu: 7, n: 'Nambahi', p: 4, label: 'Karya', judul: 'Pilih bentuk karyamu', durasi: 300,
    soal: 'Tunjukkan pemahamanmu dengan cara yang paling kamu sukai. Kelompok 3 atau 4 santri, cukup setengah halaman buku.',
    pilihan: [
      { t: '<b>Diagram batang</b> kecil dari data buatanmu. Tandai modusnya.', c: 'Ukuran sandal 38 ada 2, 39 ada 5, 40 ada 3. Modusnya 39 karena paling sering muncul.' },
      { t: '<b>Lima data</b> yang rata-ratanya 7, lengkap dengan buktinya.', c: '5, 6, 7, 8, 9. Jumlahnya 35, dan 35 : 5 = 7.' },
      { t: 'Jelaskan <b>kapan median lebih tepat</b> daripada rata-rata.', c: 'Saat ada data yang jauh berbeda. Uang saku 5, 5, 6, 6, 50 (ribu): rata-ratanya 14,4, mediannya 6 dan lebih mewakili.' }],
    catatan: 'Nambahi dan diferensiasi produk: kelompok memilih menggambar, menulis, atau berbicara. Kriterianya sama untuk ketiganya: benar, jelas, ada alasan. 5 menit bekerja, 2 menit bertukar karya dengan kelompok sebelah; yang memilih berbicara menyampaikannya saat bertukar. Ketuk Contoh hanya bila kelompok buntu. Karya yang belum selesai diteruskan di asrama.' },

  { tipe: 'refleksi', id: 'refleksi', waktu: 3, n: 'Tutup', p: 4, label: 'Refleksi', judul: 'Sekarang, seberapa penuh gelasmu?',
    tujuan: [{ t: 'Aku bisa menentukan modus.', ulang: 'eks1' }, { t: 'Aku bisa menentukan median, juga untuk data genap.', ulang: 'eks2' }, { t: 'Aku bisa menghitung rata-rata, juga dari tabel frekuensi.', ulang: 'eks3' }, { t: 'Aku bisa memilih ukuran yang tepat dan memakai jumlah = rata-rata × banyak data.', ulang: 'eks4' }],
    tiket: 'Jelaskan kepada temanmu: <b>mengapa uang saku santri lebih baik diwakili median daripada rata-rata bila ada satu santri yang uang sakunya jauh lebih besar?</b>',
    contoh: 'Rata-rata ikut naik banyak karena satu data ekstrem, sehingga lebih besar dari uang saku kebanyakan santri. Median tetap di tengah dan mewakili kebanyakan santri.',
    catatan: 'Penilaian diri 1 menit, penjelasan berpasangan 2 menit.' },

  { tipe: 'ingat', id: 'tiket4', waktu: 4, n: 'Tutup', p: 4, label: 'Tiket keluar', judul: 'Tiga soal penutup materi', hitung: true, tp: 'TP4', durasi: 180, ajakan: 'Kerjakan sendiri di selembar kertas. Hasilnya menentukan bagian yang diulang sebelum materi penyebaran data.',
    soal: [{ t: 'Data 4, 6, 6, 7, 12: tentukan modus, median, dan rata-ratanya.', j: '6, 6, dan 7' }, { t: 'Rata-rata 4 data adalah 10. Satu data ditambah, rata-ratanya menjadi 11. Berapa data tambahan itu?', j: '55 − 40 = 15' }, { t: 'Ukuran apa yang tepat untuk menentukan warna seragam yang paling disukai?', j: 'Modus' }],
    catatan: TIKET_CAT + ' Materi berikutnya sesuai Promes adalah Penyebaran Data.' },

  { tipe: 'rekap', waktu: 1, n: 'Tutup', p: 4, label: 'Rekap', judul: 'Hasil belajarmu di materi ini', catatan: 'Tutup dengan rekap. Tandai "Materi ini sudah selesai" saat mengakhiri pertemuan.' },

  /* ===== TAMBAHAN ===== */
  { tipe: 'tinjau', id: 'tinjau4', waktu: 0, n: 'Tambahan', p: 0, label: 'Buku salah', judul: 'Di baris mana jawabannya mulai salah?',
    kasus: { soal: 'Seorang murid mencari median data 9, 2, 7, 4, 6.', s: '9, 2, 7, 4, 6', baris: ['Banyak data 5, jadi median adalah data ke-3.', 'Data ke-3 adalah 7.', 'Jadi mediannya 7.'], salah: 1, sebab: 'Data belum diurutkan. Setelah diurutkan: 2, 4, 6, 7, 9, data ke-3 adalah <b>6</b>.', singkat: 'lupa mengurutkan data', benar: '6' },
    catatan: 'Baris pertama benar; kesalahan mulai di baris kedua karena data belum diurutkan.' },

  { tipe: 'kuis', id: 'kuis', waktu: 0, n: 'Tambahan', p: 0, label: 'Kuis', judul: 'Cek pemahamanmu', jumlah: { 1: 2, 2: 2, 3: 1 }, catatan: 'Lima soal acak dari seluruh materi, jadi dipakai sesudah pertemuan 4.' },
  { tipe: 'latihan', id: 'latihan', waktu: 0, n: 'Tambahan', p: 0, label: 'Latihan tambahan', judul: 'Soal selalu baru', levelNama: ['Satu langkah', 'Dua langkah', 'Bernalar'], catatan: 'Soal dibuat acak dengan angka berbeda dari seluruh materi.' }
];

/* BANK SOAL. tag: modus, median, rata, pilih. Bentuk butirnya dijelaskan di plsv/isi.js. */
const daftar = d => d.join(', ');
const rb = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');   // 2340 → 2.340
const tabelTeks = (v, f) => v.map((x, i) => `${x} (${f[i]})`).join(', ');
const BANK = [
  { id: 'L1-G1', tag: 'modus', level: 1, tp: 'TP1', kognitif: 'C2', tipe: 'gen', indikator: 'Menentukan modus data tunggal', gen() { const m = R(3, 9), lain = acak([1, 2, 3, 4, 5, 6, 7, 8, 9, 10].filter(x => x !== m)).slice(0, 4), d = acak([m, m, m, ...lain, lain[0], lain[1]]);
    return { soal: `Tentukan modus data ${daftar(d)}.`, jawab: m, satuan: '', label: 'modus', salah: [[3, 'Itu frekuensinya. Modus adalah nilai datanya.'], [Math.max(...d), 'Itu nilai terbesar, bukan yang paling sering.'], [lain[0], `${lain[0]} muncul 2 kali, ${m} muncul 3 kali.`]], petunjuk: ['Hitung berapa kali setiap nilai muncul.', `Ada nilai yang muncul 3 kali.`], langkah: [`Diurutkan: ${daftar(STAT.urut(d))}`, `${m} muncul 3 kali, paling sering.`, `Modus = ${m}`] }; } },
  { id: 'L1-G2', tag: 'modus', level: 1, tp: 'TP1', kognitif: 'C2', tipe: 'gen', indikator: 'Menentukan modus dari tabel frekuensi', gen() { const a = R(34, 38), v = [a, a + 1, a + 2, a + 3, a + 4], f = acak([2, 4, 5, 7, 9]).slice(0, 5); const k = f.indexOf(Math.max(...f));
    return { soal: `Ukuran sepatu santri (ukuran dan frekuensinya): ${tabelTeks(v, f)}. Modusnya adalah ukuran …`, jawab: v[k], satuan: '', label: 'ukuran', salah: [[Math.max(...f), 'Itu frekuensinya. Modus adalah ukurannya.'], [v[4], 'Itu ukuran terbesar.'], [v[f.indexOf([...f].sort((x, y) => y - x)[1])], 'Itu frekuensi terbesar kedua.']], petunjuk: ['Cari frekuensi terbesar.', `Frekuensi terbesar adalah ${Math.max(...f)}.`], langkah: [`Frekuensi terbesar = ${Math.max(...f)}`, `dimiliki ukuran ${v[k]}`, `Modus = ${v[k]}`] }; } },
  { id: 'L2-G1', tag: 'modus', level: 2, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan data tambahan yang membuat dua modus', gen() { const [a, b, c, e] = acak([2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4), d = acak([a, a, a, b, b, c, e]);
    return { soal: `Data: ${daftar(d)}. Setelah ditambah satu data p, data itu mempunyai dua modus. Nilai p adalah …`, jawab: b, satuan: '', label: 'p', salah: [[a, `${a} sudah modus; menambah ${a} tetap satu modus.`], [c, `${c} hanya akan muncul 2 kali, kalah dari ${a}.`], [3, 'Itu frekuensinya.']], petunjuk: [`Modus sekarang ${a}, muncul 3 kali.`, 'Nilai mana yang muncul 2 kali?'], langkah: [`${a} muncul 3 kali, ${b} muncul 2 kali, lainnya 1 kali.`, `Bila ditambah ${b}, ${b} juga muncul 3 kali.`, `p = ${b}`] }; } },
  { id: 'L2-G2', tag: 'modus', level: 2, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan frekuensi minimal agar menjadi modus', gen() { const f = [R(2, 9), R(2, 9), R(2, 9), R(2, 9)], mx = Math.max(...f), u = [38, 39, 41, 42];
    return { soal: `Banyak santri menurut ukuran sandal: ${u.map((x, i) => `${x} (${f[i]})`).join(', ')}, dan ukuran 40 (k santri). Agar ukuran 40 menjadi satu-satunya modus, nilai k paling sedikit adalah …`, jawab: mx + 1, satuan: 'santri', salah: [[mx, `Bila k = ${mx}, ada dua modus.`], [mx + 2, 'Masih ada nilai yang lebih kecil dan sudah cukup.'], [40, 'Itu ukurannya, bukan banyak santri.']], petunjuk: [`Frekuensi terbesar yang lain adalah ${mx}.`, 'Satu-satunya modus berarti frekuensinya harus lebih besar, bukan sama.'], langkah: [`Frekuensi terbesar lainnya ${mx}`, `k harus lebih dari ${mx}`, `k paling sedikit ${mx + 1}`] }; } },
  { id: 'L3-G1', tag: 'modus', level: 3, tp: 'TP1', kognitif: 'C4', tipe: 'gen', indikator: 'Menentukan modus dari tabel dengan frekuensi yang hilang', gen() { const v = [5, 6, 7, 8, 9], f = [R(1, 6), R(1, 6), R(1, 6), R(1, 6), R(1, 6)], j = R(0, 4), x = R(7, 10); f[j] = x; if (f.filter(y => y === Math.max(...f)).length > 1) return this.gen(); const n = f.reduce((t, y) => t + y, 0), lain = n - x;
    return { soal: `Nilai kuis ${n} santri: ${v.map((y, i) => `${y} (${i === j ? 'k' : f[i]})`).join(', ')}. Bila banyak santri seluruhnya ${n}, modusnya adalah …`, jawab: v[j], satuan: '', label: 'modus', salah: [[x, 'Itu nilai k, frekuensinya.'], [v[f.map((y, i) => i === j ? 0 : y).indexOf(Math.max(...f.map((y, i) => i === j ? 0 : y)))], 'k belum dihitung; frekuensi k ternyata paling besar.'], [9, 'Itu nilai terbesar.']], petunjuk: [`k = ${n} − (jumlah frekuensi lainnya).`, `k = ${n} − ${lain}.`], langkah: [`k = ${n} − ${lain} = ${x}`, `Frekuensi terbesar ${x}, dimiliki nilai ${v[j]}`, `Modus = ${v[j]}`] }; } },

  { id: 'L1-G3', tag: 'median', level: 1, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan median data ganjil', gen() { const n = P([5, 7]), d = Array.from({ length: n }, () => R(2, 20)), u = STAT.urut(d), m = u[(n - 1) / 2]; if (d[(n - 1) / 2] === m) return this.gen();
    return { soal: `Tentukan median data ${daftar(d)}.`, jawab: m, satuan: '', label: 'median', salah: [[d[(n - 1) / 2], 'Data belum diurutkan.'], [(n + 1) / 2, 'Itu letaknya, bukan nilainya.'], [Number.isInteger(STAT.rata(d)) ? STAT.rata(d) : u[(n + 1) / 2], 'Itu bukan data tengah setelah diurutkan.']], petunjuk: ['Urutkan dulu dari yang terkecil.', `Banyak data ${n}, jadi median adalah data ke-${(n + 1) / 2}.`], langkah: [`Diurutkan: ${daftar(u)}`, `n = ${n}, median = data ke-${(n + 1) / 2}`, `Median = ${m}`] }; } },
  { id: 'L1-G4', tag: 'median', level: 1, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan median data genap', gen() { const n = P([4, 6]), d = Array.from({ length: n }, () => R(2, 20)), u = STAT.urut(d), a = u[n / 2 - 1], b = u[n / 2]; if ((a + b) % 2 || a === b) return this.gen();
    return { soal: `Tentukan median data ${daftar(d)}.`, jawab: (a + b) / 2, satuan: '', label: 'median', salah: [[a, 'Untuk data genap, dua data tengah dirata-ratakan.'], [a + b, 'Dua data tengah sudah dijumlah, tetapi belum dibagi 2.'], [b, 'Untuk data genap, dua data tengah dirata-ratakan.']], petunjuk: ['Urutkan dulu, lalu cari dua data di tengah.', `Dua data tengahnya ${a} dan ${b}.`], langkah: [`Diurutkan: ${daftar(u)}`, `Dua data tengah: ${a} dan ${b}`, `Median = (${a} + ${b}) : 2 = ${(a + b) / 2}`] }; } },
  { id: 'L2-G3', tag: 'median', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan median dari tabel frekuensi', gen() { const v = [6, 7, 8, 9, 10], f = v.map(() => R(1, 7)), d = v.flatMap((x, i) => Array(f[i]).fill(x)), n = d.length, m = STAT.median(d); if (!Number.isInteger(m)) return this.gen(); const k = f.indexOf(Math.max(...f)), cum = f.map((_, i) => f.slice(0, i + 1).reduce((t, y) => t + y, 0));
    return { soal: `Nilai ulangan (nilai dan frekuensinya): ${tabelTeks(v, f)}. Mediannya adalah …`, jawab: m, satuan: '', label: 'median', salah: [[8, 'Itu nilai di tengah tabel, bukan data tengah.'], [v[k], 'Itu modusnya.'], [Math.round(STAT.rata(d)) === m ? m + 1 : Math.round(STAT.rata(d)), 'Itu mendekati rata-ratanya.']], petunjuk: [`Banyak data ${n}. Tentukan letak median.`, `Frekuensi kumulatif: ${cum.join(', ')}.`], langkah: [`n = ${n}, median = ${n % 2 ? `data ke-${(n + 1) / 2}` : `rata-rata data ke-${n / 2} dan ke-${n / 2 + 1}`}`, `Kumulatif: ${v.map((x, i) => `${x} → ${cum[i]}`).join(', ')}`, `Median = ${m}`] }; } },
  { id: 'L2-G4', tag: 'median', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan data yang belum diketahui dari median', gen() { const a = R(2, 5), b = a + R(2, 3), c = b + 2 * R(2, 3), x = b + R(1, c - b - 1), md = (x + c) / 2; if (!Number.isInteger(md)) return this.gen(); const e = c + R(1, 3), g = e + R(1, 4);
    return { soal: `Data terurut ${a}, ${b}, x, ${c}, ${e}, ${g} mempunyai median ${md}. Nilai x adalah …`, jawab: x, satuan: '', label: 'x', salah: [[md, 'Itu mediannya; median data genap adalah rata-rata dua data tengah.'], [2 * md - b, `Dua data tengahnya x dan ${c}, bukan ${b} dan x.`], [md - c > 0 ? md - c : x + 1, `Median dikali 2 dulu: x + ${c} = ${2 * md}.`]], petunjuk: [`Banyak data 6, dua data tengah: x dan ${c}.`, `(x + ${c}) : 2 = ${md}.`], langkah: [`(x + ${c}) : 2 = ${md}`, `x + ${c} = ${2 * md}`, `x = ${x}`] }; } },
  { id: 'L3-G2', tag: 'median', level: 3, tp: 'TP2', kognitif: 'C4', tipe: 'gen', indikator: 'Menentukan median setelah data ditambah', gen() { const d = Array.from({ length: 7 }, () => R(3, 15)), u = STAT.urut(d), p = Math.max(...d) + R(2, 10), u2 = STAT.urut([...d, p]), m = STAT.median(u2); if (!Number.isInteger(m) || m === u[3]) return this.gen();
    return { soal: `Data: ${daftar(d)}. Satu data baru ${p} ditambahkan. Median data yang baru adalah …`, jawab: m, satuan: '', label: 'median', salah: [[u[3], 'Itu median sebelum data ditambah.'], [u2[4], 'Data sekarang 8, jadi dua data tengah dirata-ratakan.'], [u2[3] + u2[4], 'Dua data tengah sudah dijumlah, tetapi belum dibagi 2.']], petunjuk: ['Data sekarang 8 (genap).', `Urutkan: ${daftar(u2)}.`], langkah: [`Diurutkan: ${daftar(u2)}`, `Dua data tengah: ${u2[3]} dan ${u2[4]}`, `Median = (${u2[3]} + ${u2[4]}) : 2 = ${m}`] }; } },

  { id: 'L1-G5', tag: 'rata', level: 1, tp: 'TP3', kognitif: 'C3', tipe: 'gen', indikator: 'Menghitung rata-rata data tunggal', gen() { const n = P([4, 5, 6]), r = R(5, 15), d = Array.from({ length: n - 1 }, () => r + R(-4, 4)), last = r * n - STAT.jumlah(d); if (last < 1 || last > 25) return this.gen(); const all = acak([...d, last]);
    return { soal: `Tentukan rata-rata data ${daftar(all)}.`, jawab: r, satuan: '', label: 'rata-rata', salah: [[r * n, `Baru jumlahnya, belum dibagi ${n}.`], [STAT.median(all) === r || !Number.isInteger(STAT.median(all)) ? r + 1 : STAT.median(all), 'Itu median, bukan rata-rata.'], [Math.round(r * n / (n - 1)), `Dibagi ${n - 1}, padahal banyak datanya ${n}.`]], petunjuk: ['Jumlahkan semua data.', `Jumlahnya ${r * n}, banyak datanya ${n}.`], langkah: [`Jumlah = ${all.join(' + ')} = ${r * n}`, `Rata-rata = ${r * n} : ${n} = ${r}`] }; } },
  { id: 'L1-G6', tag: 'rata', level: 1, tp: 'TP3', kognitif: 'C2', tipe: 'gen', indikator: 'Menghitung jumlah data dari rata-rata', gen() { const n = R(4, 12), r = R(5, 30);
    return { soal: `Rata-rata ${n} data adalah ${r}. Jumlah semua data itu adalah …`, jawab: n * r, satuan: '', label: 'jumlah', salah: [[n + r, 'Seharusnya dikali, bukan dijumlah.'], [r, 'Itu rata-ratanya.'], [Number.isInteger(r / n) ? r / n : n * r + n, 'Jumlah = rata-rata × banyak data.']], petunjuk: ['Rata-rata = jumlah : banyak data.', `Jumlah = ${r} × ${n}.`], langkah: [`Jumlah = rata-rata × banyak data`, `= ${r} × ${n} = ${n * r}`] }; } },
  { id: 'L2-G5', tag: 'rata', level: 2, tp: 'TP3', kognitif: 'C3', tipe: 'gen', indikator: 'Menghitung rata-rata dari tabel frekuensi', gen() { const v = [5, 6, 7, 8, 9], f = v.map(() => R(1, 6)), n = STAT.jumlah(f), sx = STAT.jumlah(v.map((x, i) => x * f[i])); if (sx % n) return this.gen(); const r = sx / n;
    return { soal: `Nilai kuis (nilai dan frekuensinya): ${tabelTeks(v, f)}. Rata-ratanya adalah …`, jawab: r, satuan: '', label: 'rata-rata', salah: [[7, 'Itu rata-rata 5, 6, 7, 8, 9 tanpa frekuensi.'], [sx, `Baru jumlah f × nilai, belum dibagi ${n}.`], [Math.round(sx / 5), 'Dibagi banyak baris (5), padahal pembaginya jumlah frekuensi.']].filter(z => z[0] !== r), petunjuk: ['Kalikan setiap nilai dengan frekuensinya.', `Jumlah f × nilai = ${sx}, jumlah frekuensi = ${n}.`], langkah: [`Σf·x = ${v.map((x, i) => x * f[i]).join(' + ')} = ${sx}`, `Σf = ${n}`, `Rata-rata = ${sx} : ${n} = ${r}`] }; } },
  { id: 'L2-G6', tag: 'rata', level: 2, tp: 'TP3', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan data yang belum diketahui dari rata-rata', gen() { const n = P([5, 6]), r = R(6, 12), d = Array.from({ length: n - 1 }, () => r + R(-3, 3)), p = r * n - STAT.jumlah(d); if (p < 1 || p > 25) return this.gen();
    return { soal: `Data ${daftar(d)}, p mempunyai rata-rata ${r}. Nilai p adalah …`, jawab: p, satuan: '', label: 'p', salah: [[r, 'p belum tentu sama dengan rata-ratanya.'], [r * (n - 1) - STAT.jumlah(d) + r > 0 && r * (n - 1) - STAT.jumlah(d) + r !== p ? r * (n - 1) - STAT.jumlah(d) + r : p + 2, 'Periksa lagi banyak datanya.'], [r * n, 'Itu jumlah semua data.']], petunjuk: [`Jumlah semua data = ${r} × ${n} = ${r * n}.`, `Jumlah data yang diketahui = ${STAT.jumlah(d)}.`], langkah: [`Jumlah = ${r} × ${n} = ${r * n}`, `Diketahui: ${d.join(' + ')} = ${STAT.jumlah(d)}`, `p = ${r * n} − ${STAT.jumlah(d)} = ${p}`] }; } },
  { id: 'L3-G3', tag: 'rata', level: 3, tp: 'TP3', kognitif: 'C4', tipe: 'gen', indikator: 'Menentukan nilai data baru dari perubahan rata-rata', gen() { const n = R(5, 12), r = R(40, 70), d = P([-2, -1, 1, 2]), x = (n + 1) * (r + d) - n * r; if (x < 30 || x > 85) return this.gen();
    return { soal: `Rata-rata berat badan ${n} santri adalah ${r} kg. Setelah seorang santri baru bergabung, rata-ratanya menjadi ${r + d} kg. Berat santri baru itu adalah … kg.`, jawab: x, satuan: 'kg', salah: [[r + d, 'Itu rata-rata yang baru.'], [r + d * n, 'Jumlah lama belum dihitung dengan benar.'], [n * (r + d) - n * r + r, `Banyak santri sekarang ${n + 1}.`]], petunjuk: [`Jumlah lama = ${n} × ${r}. Jumlah baru = ${n + 1} × ${r + d}.`, 'Berat santri baru = jumlah baru − jumlah lama.'], langkah: [`Jumlah lama = ${n} × ${r} = ${n * r}`, `Jumlah baru = ${n + 1} × ${r + d} = ${(n + 1) * (r + d)}`, `Santri baru = ${(n + 1) * (r + d)} − ${n * r} = ${x}`] }; } },

  { id: 'L1-G7', tag: 'pilih', level: 1, tp: 'TP4', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan median data yang memuat data ekstrem', gen() { const d = Array.from({ length: 6 }, () => 5 * R(8, 14)), big = 5 * R(40, 80), all = acak([...d, big]), u = STAT.urut(all), m = u[3];
    return { soal: `Uang saku 7 santri (ribu rupiah): ${daftar(all)}. Median uang saku itu adalah …`, jawab: m, satuan: 'ribu', salah: [[Math.round(STAT.rata(all)), 'Itu rata-ratanya, yang tertarik oleh data ekstrem.'], [all[3] !== m ? all[3] : u[4], 'Data belum diurutkan.'], [big, 'Itu data ekstremnya.']].filter(z => z[0] !== m), petunjuk: ['Urutkan dulu.', 'Banyak data 7, median adalah data ke-4.'], langkah: [`Diurutkan: ${daftar(u)}`, 'Median = data ke-4', `Median = ${m}`] }; } },
  { id: 'L1-G8', tag: 'pilih', level: 1, tp: 'TP4', kognitif: 'C3', tipe: 'gen', indikator: 'Menghitung rata-rata dalam soal cerita', gen() { const n = 5, r = R(5, 12), d = Array.from({ length: n - 1 }, () => r + R(-3, 3)), last = r * n - STAT.jumlah(d); if (last < 1) return this.gen(); const all = [...d, last];
    return { soal: `Sampah plastik yang dikumpulkan 5 kamar (kg): ${daftar(all)}. Bila dibagi sama rata, setiap kamar mendapat … kg.`, jawab: r, satuan: 'kg', salah: [[r * n, 'Baru jumlahnya, belum dibagi 5.'], [Math.max(...all), 'Itu kamar yang paling banyak.'], [STAT.median(all) !== r ? STAT.median(all) : r + 1, 'Itu median, bukan hasil dibagi sama rata.']], petunjuk: ['Dibagi sama rata berarti rata-rata.', `Jumlahnya ${r * n} kg.`], langkah: [`Jumlah = ${all.join(' + ')} = ${r * n}`, `Rata-rata = ${r * n} : 5 = ${r}`] }; } },
  { id: 'L2-G7', tag: 'pilih', level: 2, tp: 'TP4', kognitif: 'C3', tipe: 'gen', indikator: 'Menghitung rata-rata gabungan dua kelompok', gen() { const n1 = 5 * R(2, 6), n2 = 5 * R(2, 6), r1 = R(70, 85), r2 = R(70, 85), t = n1 * r1 + n2 * r2; if (t % (n1 + n2) || r1 === r2) return this.gen(); const r = t / (n1 + n2);
    return { soal: `Rata-rata nilai ${n1} siswa kelas A adalah ${r1} dan ${n2} siswa kelas B adalah ${r2}. Rata-rata nilai gabungan kedua kelas adalah …`, jawab: r, satuan: '', label: 'rata-rata', salah: [[(r1 + r2) % 2 ? Math.round((r1 + r2) / 2) + (r === Math.round((r1 + r2) / 2) ? 1 : 0) : (r1 + r2) / 2 === r ? r + 1 : (r1 + r2) / 2, 'Itu rata-rata dari dua rata-rata; banyak siswanya berbeda.'], [t, `Baru jumlahnya, belum dibagi ${n1 + n2}.`], [r1 + r2, 'Dua rata-rata dijumlah tanpa memperhatikan banyak siswa.']], petunjuk: [`Jumlah A = ${n1} × ${r1}, jumlah B = ${n2} × ${r2}.`, `Bagi jumlah gabungan dengan ${n1 + n2}.`], langkah: [`Jumlah A = ${rb(n1 * r1)}, jumlah B = ${rb(n2 * r2)}`, `Jumlah gabungan = ${rb(t)}`, `Rata-rata = ${rb(t)} : ${n1 + n2} = ${r}`] }; } },
  { id: 'L2-G8', tag: 'pilih', level: 2, tp: 'TP4', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan nilai yang dibutuhkan untuk mencapai rata-rata', gen() { const n = R(3, 5), r = R(70, 82), t = r + R(1, 4), x = (n + 1) * t - n * r; if (x > 100) return this.gen();
    return { soal: `Rata-rata ${n} nilai kuis Ali adalah ${r}. Agar rata-rata ${n + 1} kuis menjadi ${t}, nilai kuis berikutnya harus …`, jawab: x, satuan: '', label: 'nilai', salah: [[t, 'Itu rata-rata yang diinginkan.'], [t + (t - r), 'Kenaikannya harus menutup semua kuis sebelumnya, bukan hanya satu.'], [n * t - n * r, 'Jumlah baru dihitung dengan banyak kuis yang lama.']], petunjuk: [`Jumlah lama = ${n} × ${r} = ${n * r}.`, `Jumlah baru = ${n + 1} × ${t} = ${(n + 1) * t}.`], langkah: [`Jumlah lama = ${n * r}`, `Jumlah baru = ${(n + 1) * t}`, `Nilai berikutnya = ${(n + 1) * t} − ${n * r} = ${x}`] }; } },
  { id: 'L3-G4', tag: 'pilih', level: 3, tp: 'TP4', kognitif: 'C4', tipe: 'gen', indikator: 'Memperbaiki rata-rata karena data salah tulis', gen() { const n = R(5, 10), r = R(60, 75), k = P([1, 2]), xw = R(50, 70), y = xw + n * k; if (y > 100) return this.gen();
    return { soal: `Rata-rata nilai ${n} santri tercatat ${r}. Ternyata satu nilai tertulis ${xw}, padahal seharusnya ${y}. Rata-rata yang benar adalah …`, jawab: r + k, satuan: '', label: 'rata-rata', salah: [[r + y - xw, `Selisih ${y - xw} belum dibagi ${n}.`], [r, 'Rata-ratanya pasti berubah karena nilainya naik.'], [r - k, 'Nilainya naik, jadi rata-ratanya naik.']], petunjuk: [`Jumlah tercatat = ${n} × ${r} = ${n * r}.`, `Jumlah benar = ${n * r} − ${xw} + ${y}.`], langkah: [`Jumlah tercatat = ${n * r}`, `Jumlah benar = ${n * r} − ${xw} + ${y} = ${n * r - xw + y}`, `Rata-rata benar = ${n * r - xw + y} : ${n} = ${r + k}`] }; } },

  { id: 'L1-01', level: 1, tp: 'TP1', kognitif: 'C2', tipe: 'pg', indikator: 'Menentukan modus data tunggal', soal: 'Modus data 2, 3, 3, 5, 5, 5, 6 adalah …', opsi: ['5', '3', '6', '7'], kunci: 0, pembahasan: '5 muncul 3 kali, paling sering.' },
  { id: 'L1-02', level: 1, tp: 'TP2', kognitif: 'C2', tipe: 'bs', indikator: 'Menentukan median data genap', soal: 'Median data 1, 3, 8, 9 adalah 5,5.', kunci: true, pembahasan: '(3 + 8) : 2 = 5,5.' },
  { id: 'L1-03', level: 1, tp: 'TP3', kognitif: 'C2', tipe: 'pg', indikator: 'Menghitung rata-rata data tunggal', soal: 'Rata-rata data 2, 4, 6, 8 adalah …', opsi: ['5', '4', '6', '20'], kunci: 0, pembahasan: '20 : 4 = 5.' },
  { id: 'L2-01', level: 2, tp: 'TP1', kognitif: 'C3', tipe: 'pg', indikator: 'Menentukan modus dari tabel frekuensi', soal: 'Nilai 6 (4 siswa), 7 (9 siswa), 8 (9 siswa), 9 (3 siswa). Modusnya adalah …', opsi: ['7 dan 8', '8', '7', '9'], kunci: 0, pembahasan: 'Nilai 7 dan 8 sama-sama berfrekuensi 9, paling besar.' },
  { id: 'L2-02', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'pg', indikator: 'Menentukan median dari tabel frekuensi', soal: 'Nilai 5 (3 siswa), 6 (5 siswa), 7 (4 siswa), 8 (2 siswa). Mediannya adalah …', opsi: ['6', '6,5', '7', '5'], kunci: 0, pembahasan: 'n = 14, median = rata-rata data ke-7 dan ke-8. Kumulatif 5 → 3, 6 → 8, jadi keduanya 6.' },
  { id: 'L2-03', level: 2, tp: 'TP3', kognitif: 'C3', tipe: 'bs', indikator: 'Membandingkan rata-rata dan median', soal: 'Rata-rata data 10, 20, 30 lebih besar dari mediannya.', kunci: false, pembahasan: 'Rata-rata 60 : 3 = 20, median juga 20.' },
  { id: 'L3-01', level: 3, tp: 'TP4', kognitif: 'C4', tipe: 'pg', indikator: 'Menentukan rata-rata setelah satu data keluar', soal: 'Rata-rata berat 8 santri adalah 50 kg. Seorang santri yang beratnya 43 kg pindah kamar. Rata-rata berat 7 santri sisanya adalah …', opsi: ['51 kg', '50 kg', '49 kg', '51,5 kg'], kunci: 0, pembahasan: '(8 × 50 − 43) : 7 = 357 : 7 = 51.' },
  { id: 'L3-02', level: 3, tp: 'TP4', kognitif: 'C4', tipe: 'pg', indikator: 'Memilih ukuran pemusatan yang tepat', soal: 'Gaji 9 pegawai sebuah toko hampir sama, tetapi pemiliknya bergaji jauh lebih besar. Ukuran yang paling tepat untuk menggambarkan gaji kebanyakan orang di toko itu adalah …', opsi: ['median', 'rata-rata', 'gaji terbesar', 'jumlah gaji'], kunci: 0, pembahasan: 'Gaji pemilik adalah data ekstrem yang menarik rata-rata ke atas. Median tetap mewakili kebanyakan pegawai.' }
];
