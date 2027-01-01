/* @file: visualisasi-data/isi.js. Seluruh isi materi ini. Mesinnya ada di folder mesin/. */
"use strict";
/* =====================================================================
   ===================  EDIT KONTEN DI SINI  ============================
   Isi: Analisis Data dengan Teknik Visualisasi (Informatika, Kelas IX). Mengikuti Bab I bagian C Buku Siswa Informatika Kelas IX Edisi Revisi (Kemendikbudristek 2025).
   Draf sebelum ada kesepakatan MGMP; urutan dan cakupannya boleh diubah.
   WAKTU: tiap pertemuan 2 JP x 35 menit = 70 menit, seluruhnya 2 pertemuan = 140 menit. Tanpa komputer murid: murid menggambar di kertas,
   guru memperagakan aplikasi pengolah angka lewat simulasi lembar kerja di layar.
   Pertemuan 1: langkah analisis data, membersihkan data, fungsi COUNT/MIN/MAX/AVERAGE. Pertemuan 2: memilih dan membaca lima jenis diagram, korelasi.
   Slide bersihdata, lembarkerja, pilihdiagram, dan korelasi dijelaskan di mesin/visual.js.
   ===================================================================== */
const CONFIG = {
  judul: 'Analisis Data dengan Visualisasi', mapel: 'Informatika', kelas: 'IX', fase: 'D',
  guru: 'Pak Hazz', sekolah: 'MTs An-Nawawi 01 Berjan', jenjang: 'mts', model: 'pbl',
  id: 'visualisasi-data', singkat: 'Visualisasi Data', pertemuan: 2, jp: 2, menitJP: 35,
  tp: { TP1: 'Menjelaskan langkah analisis data, membersihkan data terstruktur, dan mengeksplorasinya dengan fungsi COUNT, MIN, MAX, dan AVERAGE.', TP2: 'Memilih, membaca, dan menggambar diagram yang sesuai dengan tujuan analisis data (batang, batang grup, garis, lingkaran, pencar).' },
  kbc: { cinta: ['Cinta Ilmu', 'Cinta Lingkungan'], dpl: ['Penalaran kritis', 'Komunikasi'],
    integrasi: 'Allah memerintahkan agar setiap berita diteliti dulu kebenarannya (QS. Al-Hujurat: 6). Membersihkan data dan menanyakan sumbernya adalah bentuk tabayyun dalam analisis data. Data bank sampah dan botol plastik membantu santri menjaga lingkungan pondok.',
    nilai: { t: 'Ada kabar dari mulut ke mulut: "sampah pondok naik dua kali lipat bulan ini." Apa sikapmu?', contoh: 'Aku menanyakan datanya dan sumbernya dulu, lalu memeriksanya sebelum ikut menyebarkan. Itu tabayyun.' } }
};

const PENENTU_CAT = 'Pertanyaan penentu. 1 menit berpikir sendiri, angkat kartu bersama, hitung, buka jawaban. 80% ke atas: lanjut. 50 sampai 79%: murid saling menjelaskan alasan 2 menit, lalu soal lain. Di bawah 50%: tekan tombol Ulang. Yang dibahas adalah alasannya, bukan siapa yang salah. Tanpa kartu: jari 1 sampai 4.';
const TIKET_CAT = 'Tiga menit mengerjakan, dua menit mencocokkan. Minta murid yang benar 2 atau 3 soal mengangkat tangan, lalu ketik jumlahnya. Bila di bawah 80%, tujuan ini ditandai "perlu diulang" saat pertemuan diakhiri lewat Ruang guru.';
const JALUR_CAT = 'Diferensiasi proses: tujuan sama, titik mulai dan bantuannya berbeda. Dampingi dulu kelompok Mengisi. Tombol Petunjuk dan Jawaban bekerja per tingkat. Soal baru mengganti semua soal dengan data lain.';
const JALUR_TUGAS = ['Tulis datanya berurutan dari kecil ke besar dulu. Dua benar tanpa petunjuk? Pindah ke Menambah.', 'Tulis langkahnya: data mana yang dipakai, lalu hitung. Dua benar berturut-turut? Pindah ke Berbagi.', 'Selesaikan, lalu dampingi satu teman di tingkat Mengisi. Beri pertanyaan, bukan jawaban.'];
const AJAK_TIKET = 'Kerjakan sendiri di selembar kertas. Hasilnya dipakai untuk menyiapkan pertemuan berikutnya.';
const BULAN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun'];

const SLIDES = [
  /* ===== PERTEMUAN 1: LANGKAH ANALISIS DATA ===== */
  { tipe: 'judul', waktu: 3, n: 'Buka', p: 1, judul: 'Analisis Data dengan Visualisasi',
    pasang: w => { adeganBank(w).tampil(2); w.querySelector('svg').setAttribute('preserveAspectRatio', 'xMidYMid meet'); }, sub: 'Buku catatan bank sampah pondok, data tinggi badan yang belum lengkap, mading botol plastik, dan jam belajar santri. Bagaimana angka-angka diubah menjadi informasi yang mudah dipahami?',
    catatan: 'Materi ini dua pertemuan dan tanpa komputer murid. Pertemuan 1: langkah analisis data, membersihkan data, dan fungsi pengolah angka (diperagakan guru). Pertemuan 2: jenis diagram dan cara membacanya. Draf ini mengikuti Bab I bagian C buku Informatika IX Edisi Revisi; sesuaikan bila MGMP menyepakati urutan lain.' },
  { tipe: 'materi', id: 'tujuan', waktu: 2, n: 'Buka', p: 1, label: 'Tujuan', judul: 'Apa yang akan kamu capai di materi ini?', penanda: 'TP', poin: [CONFIG.tp.TP1, CONFIG.tp.TP2],
    catatan: 'Tujuan pembelajaran ini rumusan kerja dari buku; cocokkan dengan CP dan ATP resmi madrasah.' },

  { tipe: 'cek', id: 'cek', waktu: 6, n: 'Buka', p: 1, label: 'Cek awal', judul: 'Seberapa isi gelasmu hari ini?', gelas: 'Gelas setiap orang tidak sama penuh, dan itu wajar. Kita lihat dulu isinya, lalu kita isi bersama.',
    soal: 'Kerjakan tiga soal ini di buku, sendiri, 3 menit. Tidak dinilai.',
    butir: [{ t: 'Apa yang dimaksud data terstruktur?', j: 'Data yang tersusun rapi dalam baris dan kolom' }, { t: 'Berapa rata-rata dari 4, 6, dan 8?', j: '6' }, { t: 'Fungsi apa di aplikasi pengolah angka untuk menjumlahkan sekumpulan angka?', j: 'SUM' }],
    jalur: ['Data terstruktur, dengan petunjuk', 'Rata-rata dari Matematika', 'Fungsi pengolah angka dari kelas VIII, lalu membantu teman'],
    catatan: 'Nomor 1 mengulang kelas VIII (data terstruktur). Nomor 2 dan 3 menyiapkan fungsi AVERAGE dan kawan-kawannya.' },

  { tipe: 'cerita', id: 'cerita1', waktu: 5, n: 'Niteni', p: 1, label: 'Dunia nyata', judul: 'Buku catatan bank sampah', adegan: adeganBank, detik: 60,
    kisah: ['Pengurus bank sampah pondok mencatat setoran sampah setiap kamar di buku.', 'Angka-angka itu rapi dalam baris dan kolom: data terstruktur. Lalu angkanya digambar menjadi batang.', 'Dari batang, kamar yang paling rajin langsung terlihat tanpa membaca angka satu per satu.'],
    tanya: '<b>Mana yang lebih cepat dibaca: tabel atau diagram?</b> Pertanyaan apa yang bisa dijawab dari data ini?',
    catatan: 'Jawaban: Usman paling banyak (15 kg), Ali paling sedikit (6 kg). Tampung pertanyaan murid; itu langkah pertama analisis data: menentukan tujuan.' },

  { tipe: 'konsep', id: 'konsep1', waktu: 8, n: 'Niteni', p: 1, label: 'Konsep', judul: 'Langkah analisis data',
    tab: [{ n: 'Lima langkah', h: '<ol><li><b>Menentukan tujuan</b>: rumuskan pertanyaan.</li><li><b>Mengumpulkan data</b>.</li><li><b>Menyiapkan dan membersihkan data</b>.</li><li><b>Mengeksplorasi data</b>: cari pola, nilai terbesar dan terkecil.</li><li><b>Memvisualisasikan dan menyampaikan hasil</b>.</li></ol>' },
          { n: 'Sumber data', h: '<ul><li><b>Primer</b>: dikumpulkan sendiri, misalnya dengan pengamatan, wawancara, atau kuesioner.</li><li><b>Sekunder</b>: dikumpulkan pihak lain, misalnya data BPS atau situs pemerintah.</li></ul>' },
          { n: 'Membersihkan', h: '<p>Pastikan data lengkap, tidak salah, dan tidak ganda. Data kosong <b>dilengkapi</b> bila bisa ditanyakan, atau <b>dihapus</b> bila tidak bisa. Baris ganda dihapus satu.</p>' },
          { n: 'Eksplorasi', h: '<ul><li><b>COUNT</b>: banyak data.</li><li><b>MIN</b>: data terkecil.</li><li><b>MAX</b>: data terbesar.</li><li><b>AVERAGE</b>: rata-rata.</li></ul>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Data kosong diisi 0 saja.</b> Angka 0 membuat rata-rata salah.</li><li><b>Data ganda tidak apa-apa.</b> Satu orang terhitung dua kali.</li><li><b>Langsung menggambar diagram.</b> Tentukan dulu pertanyaannya.</li></ul>' }],
    catatan: 'Sesuai uraian buku sebelum Aktivitas C01. Tunjukkan contoh pertanyaan buku tentang sampah organik dan anorganik.' },

  { tipe: 'bersihdata', id: 'eks1', waktu: 10, n: 'Nirokke', p: 1, label: 'Aktivitas', judul: 'Membersihkan data',
    soal: [{ n: '1. Tinggi badan', kolom: ['Nama', 'Tinggi (cm)'], baris: [['Ahmad', '160'], ['Bilal', '170'], ['Cahyo', '162'], ['Dodi', '-'], ['Fauzan', '158'], ['Bilal', '170']], tanya: 'Data tinggi badan santri ini belum siap dianalisis. Ketuk baris yang bermasalah, lalu Periksa.', a: 'Tinggi Dodi kosong dan tinggi Bilal tertulis dua kali. Data kosong yang diisi 0 menurunkan rata-rata jauh sekali; data ganda membuat satu orang terhitung dua kali. Setelah dibersihkan, rata-ratanya 162,5 cm.' },
           { n: '2. Setoran sampah', kolom: ['Kamar', 'Setoran (kg)'], baris: [['Abu Bakar', '12'], ['Umar', '8'], ['Usman', '-'], ['Ali', '6'], ['Umar', '8'], ['Hamzah', '10']], tanya: 'Catatan setoran pekan lalu. Temukan dan bersihkan masalahnya.', a: 'Bila setoran Usman bisa ditanyakan, lengkapi; bila tidak, hapus. Baris Umar yang kedua dihapus. Rata-rata data bersih 9 kg.' }],
    catatan: 'Sesuai Tabel 1.2 buku (data tinggi badan dengan nilai kosong), ditambah satu baris ganda. Tanyakan: kapan data kosong dilengkapi, kapan dihapus?' },

  { tipe: 'lembarkerja', id: 'eks1b', waktu: 12, n: 'Niteni', p: 1, label: 'Peragaan', judul: 'Mengeksplorasi data di pengolah angka',
    soal: [{ n: '1. Setoran sampah', kolom: ['Kamar', 'Setoran (kg)'], baris: [['Abu Bakar', '12'], ['Umar', '8'], ['Usman', '15'], ['Ali', '6'], ['Hamzah', '10']], grafik: 'batang', judulGrafik: 'Setoran sampah per kamar (kg)', tanya: 'Peragaan guru. Ketuk fungsi; murid menebak hasilnya di buku, lalu ketuk lagi untuk melihat. Terakhir, sisipkan grafik.', a: 'COUNT 5, MIN 6, MAX 15, AVERAGE 10,2. Fungsi menjawab pertanyaan cepat; grafik membuat perbandingan antarkamar langsung terlihat.' },
           { n: '2. Nilai Informatika', kolom: ['Nama', 'Nilai'], baris: [['Budi', '90'], ['Amir', '86'], ['Dani', '87'], ['Sulthon', '100']], grafik: 'batang', judulGrafik: 'Nilai Informatika', tanya: 'Data seperti Tabel 1.1 buku. Tebak setiap hasil sebelum dibuka.', a: 'COUNT 4, MIN 86, MAX 100, AVERAGE 90,75. Rata-rata bisa berupa desimal walaupun semua datanya bilangan bulat.' }],
    catatan: 'Murid tidak memegang komputer. Guru memperagakan, murid menebak dan menulis di buku. Bila ada laptop dan aplikasi pengolah angka, peragakan juga langsung: pilih data, Insert, lalu pilih grafik.' },

  { tipe: 'benar-salah', id: 'bs1', waktu: 4, n: 'Nirokke', p: 1, label: 'Kuis cepat', judul: 'Benar atau salah?',
    pernyataan: [{ t: 'Data hasil wawancara yang kita lakukan sendiri termasuk data primer.', j: true, a: 'Data primer dikumpulkan sendiri.' }, { t: 'Data kosong sebaiknya diisi angka 0 agar lengkap.', j: false, a: 'Angka 0 membuat hasil salah; lengkapi atau hapus.' }, { t: '=MAX(B2:B6) mencari data terbesar pada sel B2 sampai B6.', j: true, a: 'MAX mencari nilai terbesar.' }, { t: 'Data ganda membuat rata-rata lebih tepat.', j: false, a: 'Data ganda membuat satu data terhitung dua kali.' }],
    catatan: 'Murid menjawab dulu di buku, baru ketuk jawaban.' },

  { tipe: 'penentu', id: 'penentu1', waktu: 5, n: 'Nirokke', p: 1, label: 'Penentu', judul: 'Membersihkan dan mengolah data', tp: ['TP1'], ulang: 'eks1',
    soal: [{ id: 'P-01', tp: 'TP1', soal: 'Data tinggi: Ani 160, Amir 170, Citra 162, Dodi (kosong), Vina 158, Amir 170. Langkah membersihkan yang tepat adalah …', kunci: 0, alasan: 'Data kosong dilengkapi bila bisa ditanyakan; baris ganda dihapus satu.',
             opsi: [{ t: 'lengkapi tinggi Dodi bila bisa ditanyakan, lalu hapus satu baris Amir' }, { t: 'hapus semua baris Amir', s: 'Satu baris Amir adalah data asli; hapus duplikatnya saja.' }, { t: 'isi tinggi Dodi dengan 0', s: 'Angka 0 membuat rata-rata salah.' }, { t: 'biarkan apa adanya', s: 'Data kosong dan ganda mengacaukan hasil analisis.' }] },
           { id: 'P-02', tp: 'TP1', soal: 'Hasil =AVERAGE(4, 6, 8, 10) adalah …', kunci: 0, alasan: '(4 + 6 + 8 + 10) : 4 = 28 : 4 = 7.',
             opsi: [{ t: '7' }, { t: '28', s: 'Itu jumlah (SUM).' }, { t: '4', s: 'Itu banyak data (COUNT).' }, { t: '10', s: 'Itu nilai terbesar (MAX).' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur1', waktu: 10, n: 'Nirokke', p: 1, label: 'Latihan bertingkat', judul: 'Isi gelasmu dari tempatmu sekarang', durasi: 480, banyak: [2, 2, 1], tag: 'olah', soal: 'Kerjakan soal di tingkatmu. <b>Bersihkan dulu datanya bila perlu.</b>', tugas: JALUR_TUGAS, catatan: '8 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket1', waktu: 5, n: 'Tiket', p: 1, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP1', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'Sebutkan dua cara membersihkan data yang kosong.', j: 'Melengkapi (bila bisa ditanyakan) atau menghapusnya' }, { t: 'Berapa hasil =AVERAGE(10, 20, 30)?', j: '20' }, { t: 'Data dari BPS termasuk data primer atau sekunder?', j: 'Sekunder' }], catatan: TIKET_CAT },

  /* ===== PERTEMUAN 2: JENIS DIAGRAM ===== */
  { tipe: 'ingat', id: 'ingat2', waktu: 5, n: 'Ingat', p: 2, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP1'],
    soal: [{ t: 'Apa langkah pertama analisis data?', j: 'Menentukan tujuan (merumuskan pertanyaan)' }, { t: 'Berapa hasil =MIN(7, 3, 9)?', j: '3' }, { t: 'Data tinggi: 150, 160, -, 155. Rata-rata sesudah data kosong dibuang?', j: '155' }, { t: 'Soal lama: pada graph berbobot, apa yang dijumlahkan untuk mendapat panjang rute?', j: 'Bobot setiap ruas yang dilewati' }],
    catatan: 'Nomor 1 sampai 3 mengulang pertemuan 1. Nomor 4 mengulang materi graph.' },

  { tipe: 'cerita', id: 'cerita2', waktu: 6, n: 'Niteni', p: 2, label: 'Dunia nyata', judul: 'Mading botol plastik', adegan: adeganMading, detik: 60,
    kisah: ['Pengurus kebersihan menempel jumlah botol plastik bekas setiap bulan di mading.', 'Santri sulit melihat polanya dari angka saja. Tabel itu lalu diubah menjadi diagram garis.', 'Sejak April, pondok mengajak santri membawa botol minum sendiri.'],
    tanya: '<b>Apa yang terjadi pada sampah botol sesudah April?</b> Mengapa diagram garis memudahkan melihatnya?',
    catatan: 'Jawaban: turun dari sekitar 120 menjadi 55 botol. Diagram garis cocok untuk perubahan dari waktu ke waktu.' },

  { tipe: 'konsep', id: 'konsep2', waktu: 7, n: 'Niteni', p: 2, label: 'Konsep', judul: 'Jenis diagram dan tujuannya',
    tab: [{ n: 'Batang', h: '<p><b>Membandingkan</b> data angka, misalnya setoran setiap kamar. Batangnya boleh tegak atau mendatar.</p>' },
          { n: 'Batang grup', h: '<p><b>Membandingkan dalam kelompok</b>, misalnya plastik dan kertas di setiap kamar.</p>' },
          { n: 'Garis', h: '<p>Menunjukkan <b>tren atau perubahan dari waktu ke waktu</b>, misalnya botol plastik setiap bulan.</p>' },
          { n: 'Lingkaran', h: '<p>Menunjukkan <b>proporsi atau bagian dari keseluruhan</b>. Plastik 20 kg dari total 100 kg = 20%.</p>' },
          { n: 'Pencar', h: '<p>Menunjukkan <b>hubungan dua variabel</b>. Korelasi positif: titik naik ke kanan. Korelasi negatif: titik turun ke kanan. Tidak berhubungan: titik acak.</p>' },
          { n: 'Di aplikasi', h: '<ol><li>Pilih data (blok tabelnya).</li><li>Klik <b>Insert</b>.</li><li>Pilih jenis grafik.</li><li>Tambahkan judul, label sumbu, dan label data (Add Chart Element).</li></ol>' }],
    catatan: 'Sesuai Gambar 1.15 sampai 1.19 dan langkah membuat grafik di buku. Tanyakan contoh data untuk setiap jenis dari kehidupan pondok.' },

  { tipe: 'pilihdiagram', id: 'eks2', waktu: 12, n: 'Nirokke', p: 2, label: 'Aktivitas', judul: 'Diagram mana yang cocok?',
    soal: [{ n: '1. Data pondok', tanya: 'Pilih diagram yang cocok dengan tujuannya.', a: 'Jenis diagram ditentukan oleh tujuan: membandingkan (batang), tren waktu (garis), bagian dari keseluruhan (lingkaran).',
             kasus: [{ t: 'Membandingkan setoran sampah lima kamar pekan ini.', judul: 'Setoran sampah (kg)', jawab: 'batang', alasan: 'Batang paling mudah untuk membandingkan besar data antarkamar.', data: { label: ['Abu Bakar', 'Umar', 'Usman', 'Ali', 'Hamzah'], seri: [{ n: 'kg', v: [12, 8, 15, 6, 10] }] }, salah: { garis: 'Kamar bukan urutan waktu, jadi garisnya tidak bermakna.', lingkaran: 'Lingkaran menunjukkan bagian dari total, bukan perbandingan besar tiap kamar.', grup: 'Hanya ada satu kelompok data.' } },
                     { t: 'Melihat naik-turunnya botol plastik bekas dari Januari sampai Juni.', judul: 'Botol plastik bekas', jawab: 'garis', alasan: 'Garis memperlihatkan perubahan dari bulan ke bulan.', data: { label: BULAN, seri: [{ n: 'botol', v: [120, 125, 118, 80, 60, 55] }] }, salah: { batang: 'Batang bisa membandingkan, tetapi tren waktu lebih jelas dengan garis.', lingkaran: 'Bulan bukan bagian dari satu keseluruhan.' } },
                     { t: 'Menunjukkan bagian setiap jenis sampah dari seluruh sampah pondok sepekan.', judul: 'Jenis sampah sepekan (kg)', jawab: 'lingkaran', alasan: 'Lingkaran memperlihatkan proporsi setiap jenis terhadap total.', data: { label: ['Organik', 'Plastik', 'Kertas', 'Lainnya'], seri: [{ n: 'kg', v: [40, 20, 12, 8] }] }, salah: { batang: 'Batang membandingkan besar, tetapi persentase dari total tidak langsung terlihat.', garis: 'Jenis sampah bukan urutan waktu.' } }] },
           { n: '2. Data santri', tanya: 'Perhatikan banyak kelompok dan jenis datanya.', a: 'Dua kelompok: batang grup. Dua data angka berpasangan: pencar. Beberapa tren waktu: beberapa garis.',
             kasus: [{ t: 'Membandingkan banyak santri yang hafal juz 30 dan juz 29 di kelas VII, VIII, dan IX.', judul: 'Hafalan santri', jawab: 'grup', alasan: 'Ada dua kelompok (juz 30 dan juz 29) di setiap kelas.', data: { label: ['VII', 'VIII', 'IX'], seri: [{ n: 'Juz 30', v: [28, 32, 35] }, { n: 'Juz 29', v: [10, 18, 26] }] }, salah: { batang: 'Batang biasa hanya memuat satu kelompok.', garis: 'Kelas bukan urutan waktu yang ingin dilihat trennya.' } },
                     { t: 'Melihat hubungan lama tidur malam dan nilai ulangan delapan santri.', judul: 'Lama tidur dan nilai', jawab: 'pencar', alasan: 'Pencar memperlihatkan hubungan dua variabel angka.', data: { x: [5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5], y: [62, 66, 70, 71, 78, 80, 84, 83], xl: 'lama tidur (jam)', yl: 'nilai' } },
                     { t: 'Melihat perubahan tabungan dua kamar dari pekan ke pekan.', judul: 'Tabungan kamar (ribu rupiah)', jawab: 'garis', alasan: 'Dua garis memperlihatkan tren kedua kamar sekaligus.', data: { label: ['P1', 'P2', 'P3', 'P4', 'P5'], seri: [{ n: 'Kamar Umar', v: [50, 65, 80, 90, 110] }, { n: 'Kamar Ali', v: [60, 62, 70, 75, 78] }] }, salah: { grup: 'Batang grup bisa membandingkan, tetapi trennya lebih jelas dengan garis.', lingkaran: 'Pekan bukan bagian dari satu keseluruhan.' } }] }],
    catatan: 'Sesuai Aktivitas IX-BK-AD-C01-I dan Tabel 1.3 buku. Minta murid memilih dulu dengan mengangkat jari 1 sampai 5 sebelum guru mengetuk.' },

  { tipe: 'korelasi', id: 'eks2b', waktu: 9, n: 'Niteni', p: 2, label: 'Eksplorasi', judul: 'Membaca diagram pencar',
    soal: [{ n: 'Empat pasang data', tanya: 'Ke mana arah titik dari kiri ke kanan?', a: 'Positif: satu data makin besar, data lain ikut makin besar. Negatif: satu makin besar, yang lain makin kecil. Pencar menunjukkan kecenderungan, bukan kepastian.',
             kasus: [{ t: 'Lama belajar dan nilai ulangan.', judul: 'Lama belajar dan nilai', xl: 'lama belajar (jam)', yl: 'nilai', x: [1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5], y: [60, 65, 62, 72, 75, 80, 78, 88], jawab: 'positif', alasan: 'Titik naik dari kiri bawah ke kanan atas.' },
                     { t: 'Berapa kali jajan sepekan dan sisa uang saku.', judul: 'Jajan dan sisa uang saku', xl: 'jajan (kali)', yl: 'sisa (ribu)', x: [1, 2, 3, 4, 5, 6, 7, 8], y: [48, 44, 41, 35, 30, 28, 20, 16], jawab: 'negatif', alasan: 'Titik turun dari kiri atas ke kanan bawah.' },
                     { t: 'Nomor absen dan tinggi badan.', judul: 'Nomor absen dan tinggi', xl: 'nomor absen', yl: 'tinggi (cm)', x: [1, 2, 3, 4, 5, 6, 7, 8], y: [158, 165, 150, 170, 155, 162, 149, 168], jawab: 'tidak', alasan: 'Titik menyebar tanpa arah.' },
                     { t: 'Berat badan dan tinggi badan.', judul: 'Berat dan tinggi badan', xl: 'berat (kg)', yl: 'tinggi (cm)', x: [38, 40, 43, 45, 48, 50, 53, 55], y: [148, 150, 152, 155, 156, 160, 161, 165], jawab: 'positif', alasan: 'Titik naik ke kanan, seperti Gambar 1.40 buku.' }] }],
    catatan: 'Sesuai Gambar 1.40 sampai 1.42 buku. Garis tren merah muncul setelah jawaban benar; di aplikasi namanya Trendline.' },

  { tipe: 'penentu', id: 'penentu2', waktu: 5, n: 'Nirokke', p: 2, label: 'Penentu', judul: 'Memilih dan membaca diagram', tp: ['TP2'], ulang: 'eks2',
    soal: [{ id: 'P-03', tp: 'TP2', soal: 'Pengurus ingin menunjukkan banyak santri baru setiap tahun dari 2020 sampai 2026 dan melihat apakah naik atau turun. Diagram yang paling tepat adalah …', kunci: 0, alasan: 'Perubahan dari waktu ke waktu paling jelas dengan diagram garis.',
             opsi: [{ t: 'diagram garis' }, { t: 'diagram lingkaran', s: 'Lingkaran untuk bagian dari satu keseluruhan.' }, { t: 'diagram pencar', s: 'Pencar untuk hubungan dua variabel.' }, { t: 'diagram batang grup', s: 'Tidak ada dua kelompok yang dibandingkan.' }] },
           { id: 'P-04', tp: 'TP2', soal: 'Diagram pencar jam belajar dan nilai ulangan: titik-titik naik dari kiri bawah ke kanan atas. Kesimpulan yang tepat adalah …', kunci: 0, alasan: 'Titik naik ke kanan berarti korelasi positif, sebuah kecenderungan.',
             opsi: [{ t: 'makin lama belajar, nilai cenderung makin tinggi' }, { t: 'makin lama belajar, nilai makin rendah', s: 'Itu korelasi negatif: titik turun ke kanan.' }, { t: 'jam belajar tidak berhubungan dengan nilai', s: 'Titiknya punya arah yang jelas.' }, { t: 'siapa pun yang belajar lama pasti mendapat nilai 100', s: 'Pencar menunjukkan kecenderungan, bukan kepastian.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur2', waktu: 6, n: 'Nirokke', p: 2, label: 'Latihan bertingkat', judul: 'Lanjutkan isi gelasmu', durasi: 240, banyak: [2, 2, 1], tag: 'diagram', soal: 'Kerjakan soal di tingkatmu. <b>Tulis dulu data yang dipakai.</b>', tugas: JALUR_TUGAS, catatan: '4 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'juara', id: 'juara', waktu: 5, n: 'Nambahi', p: 2, label: 'Soal juara', judul: 'Pilih satu soal, pikirkan sampai tuntas', durasi: 240,
    aturan: 'Empat menit. Dua menit pertama tanpa petunjuk. Tulis yang sudah dicoba, termasuk yang gagal.',
    soal: [{ id: 'J-01', tp: 'TP2', judul: 'Setoran dua jenis', t: 'Setoran bank sampah (kg): Kamar Abu Bakar plastik 12, kertas 8; Kamar Umar plastik 7, kertas 15; Kamar Usman plastik 10, kertas 10.<br><br><b>a.</b> Diagram apa yang tepat untuk membandingkan plastik dan kertas di setiap kamar?<br><b>b.</b> Gambar diagramnya.<br><b>c.</b> Kamar mana yang setoran totalnya paling banyak? Diagram apa yang cocok untuk menyajikan total itu?', petunjuk: ['Ada dua kelompok di setiap kamar.', 'Jumlahkan plastik dan kertas setiap kamar.'],
             jawab: '<b>a.</b> Batang grup. <b>c.</b> Umar (22 kg; Abu Bakar dan Usman masing-masing 20 kg). Total per kamar cocok disajikan dengan diagram batang.' },
           { id: 'J-02', tp: 'TP1', judul: 'Tabungan yang berantakan', t: 'Tabungan santri (ribu rupiah): Ali 20, Bima 35, Candra (kosong), Dani 50, Bima 35, Eko 35. Candra sedang pulang dan tidak bisa ditanya.<br><br><b>a.</b> Sebutkan masalah pada data itu.<br><b>b.</b> Tulis data yang sudah bersih.<br><b>c.</b> Hitung COUNT, MIN, MAX, dan AVERAGE data bersih.', petunjuk: ['Baris ganda harus sama nama dan nilainya.', 'Eko 35 bukan data ganda.'],
             jawab: '<b>a.</b> Candra kosong dan Bima tertulis dua kali. <b>b.</b> Ali 20, Bima 35, Dani 50, Eko 35. <b>c.</b> COUNT 4, MIN 20, MAX 50, AVERAGE 35.' },
           { id: 'J-03', tp: 'TP2', judul: 'Diagram lingkaran sampah', t: 'Diagram lingkaran sampah pondok sepekan: organik 50%, plastik 25%, kertas 15%, lainnya 10%. Totalnya 80 kg.<br><br><b>a.</b> Berapa kg sampah plastik?<br><b>b.</b> Bila ingin melihat perubahan sampah organik dari pekan ke pekan, diagram apa yang dipakai?<br><b>c.</b> Usulkan satu tindakan untuk pondok berdasarkan data ini.', petunjuk: ['25% dari 80 kg.', 'Perubahan dari waktu ke waktu.'],
             jawab: '<b>a.</b> 20 kg. <b>b.</b> Diagram garis. <b>c.</b> Contoh: membuat komposter karena sampah organik paling banyak (40 kg).' }],
    catatan: 'J-02 menguji ketelitian: Eko 35 berbeda orang dengan Bima 35, jadi tidak dihapus.' },

  { tipe: 'karya', id: 'karya', waktu: 7, n: 'Nambahi', p: 2, label: 'Karya', judul: 'Pilih bentuk karyamu', durasi: 300,
    soal: 'Tunjukkan pemahamanmu dengan cara yang paling kamu sukai. Kelompok 3 atau 4 santri, cukup setengah halaman buku.',
    pilihan: [
      { t: '<b>Diagram batang</b> dari data kecil buatanmu, lengkap dengan judul dan nama sumbu.', c: 'Buku yang dibaca: Senin 3, Selasa 5, Rabu 2. Sumbu tegaknya dimulai dari 0.' },
      { t: '<b>Tabel yang belum bersih</b>. Teman mencari dan memperbaiki masalahnya.', c: 'Ali 150, Budi kosong, Ali 150. Hapus baris gandanya. Tanyakan tinggi Budi, jangan dikarang.' },
      { t: 'Jelaskan <b>kapan memakai diagram garis, batang, dan lingkaran</b>.', c: 'Garis untuk perubahan dari waktu ke waktu, batang untuk membandingkan, lingkaran untuk bagian dari keseluruhan.' }],
    catatan: 'Nambahi dan diferensiasi produk: kelompok memilih menggambar, menulis, atau berbicara. Kriterianya sama untuk ketiganya: benar, jelas, ada alasan. 5 menit bekerja, 2 menit bertukar karya dengan kelompok sebelah; yang memilih berbicara menyampaikannya saat bertukar. Ketuk Contoh hanya bila kelompok buntu. Karya yang belum selesai diteruskan di asrama.' },

  { tipe: 'refleksi', id: 'refleksi', waktu: 3, n: 'Tutup', p: 2, label: 'Refleksi', judul: 'Sekarang, seberapa penuh gelasmu?',
    tujuan: [{ t: 'Aku bisa menyebutkan langkah analisis data dan membersihkan data.', ulang: 'eks1' }, { t: 'Aku bisa memakai COUNT, MIN, MAX, dan AVERAGE.', ulang: 'eks1b' }, { t: 'Aku bisa memilih dan membaca diagram sesuai tujuannya.', ulang: 'eks2' }],
    tiket: 'Jelaskan kepada temanmu: <b>mengapa data perlu dibersihkan sebelum digambar menjadi diagram?</b>',
    contoh: 'Data kosong atau ganda membuat hitungan dan diagram salah, sehingga keputusan yang diambil juga bisa salah.',
    catatan: 'Sesuai Ayo, Refleksi di akhir subbab. Penilaian diri 1 menit, penjelasan berpasangan 2 menit.' },

  { tipe: 'ingat', id: 'tiket2', waktu: 4, n: 'Tutup', p: 2, label: 'Tiket keluar', judul: 'Tiga soal penutup', hitung: true, tp: 'TP2', durasi: 180, ajakan: 'Kerjakan sendiri di selembar kertas. Hasilnya menentukan bagian yang diulang sebelum materi berikutnya.',
    soal: [{ t: 'Diagram apa yang tepat untuk tren dari waktu ke waktu?', j: 'Diagram garis' }, { t: 'Sampah plastik 15 kg dari total 60 kg. Berapa persen juring plastik pada diagram lingkaran?', j: '25%' }, { t: 'Titik pencar turun dari kiri atas ke kanan bawah. Apa hubungannya?', j: 'Korelasi negatif' }],
    catatan: TIKET_CAT },

  { tipe: 'rekap', waktu: 1, n: 'Tutup', p: 2, label: 'Rekap', judul: 'Hasil belajarmu di materi ini', catatan: 'Tutup dengan rekap. Tandai "Materi ini sudah selesai" saat mengakhiri pertemuan. Materi berikutnya di buku: Bab II (pemrograman blok dan library).' },

  /* ===== TAMBAHAN ===== */
  { tipe: 'kuis', id: 'kuis', waktu: 0, n: 'Tambahan', p: 0, label: 'Kuis', judul: 'Cek pemahamanmu', jumlah: { 1: 2, 2: 2, 3: 1 }, catatan: 'Lima soal acak dari seluruh materi, jadi dipakai sesudah pertemuan 2.' },
  { tipe: 'latihan', id: 'latihan', waktu: 0, n: 'Tambahan', p: 0, label: 'Latihan tambahan', judul: 'Soal selalu baru', levelNama: ['Satu langkah', 'Dua langkah', 'Bernalar'], catatan: 'Soal dibuat acak dengan data berbeda dari seluruh materi.' }
];

/* BANK SOAL. tag: olah, diagram. Jawaban berupa bilangan bulat positif. */
const beda = (o, ulang) => new Set([o.jawab, ...o.salah.map(s => s[0])]).size === o.salah.length + 1 && o.salah.every(s => Number.isInteger(s[0]) && s[0] > 0) && Number.isInteger(o.jawab) && o.jawab > 0 ? o : ulang();
const NAMA = ['Ali', 'Bima', 'Candra', 'Dani', 'Eko', 'Fajar', 'Gani', 'Hadi', 'Ilham', 'Jafar'];
const acakUrut = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = R(0, i); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const BANK = [
  { id: 'L1-G1', tag: 'olah', level: 1, tp: 'TP1', kognitif: 'C2', tipe: 'gen', indikator: 'Menentukan hasil COUNT, MIN, atau MAX', gen() { const n = R(5, 7), v = Array.from({ length: n }, () => R(3, 25)), fn = P(['MAX', 'MIN', 'COUNT']), mx = Math.max(...v), mn = Math.min(...v), sm = v.reduce((a, b) => a + b, 0);
    const jw = { MAX: mx, MIN: mn, COUNT: n }[fn], salah = { MAX: [[mn, 'Itu data terkecil (MIN).'], [sm, 'Itu jumlah (SUM).'], [n, 'Itu banyak data (COUNT).']], MIN: [[mx, 'Itu data terbesar (MAX).'], [sm, 'Itu jumlah (SUM).'], [n, 'Itu banyak data (COUNT).']], COUNT: [[sm, 'Itu jumlah (SUM).'], [mx, 'Itu data terbesar (MAX).'], [n + 1, 'Hitung lagi banyak angkanya.']] }[fn];
    return beda({ soal: `Data setoran sampah (kg): ${v.join(', ')}. Berapa hasil =${fn}(…) untuk data itu?`, jawab: jw, label: fn === 'COUNT' ? 'data' : 'kg', salah, petunjuk: [{ MAX: 'MAX mencari data terbesar.', MIN: 'MIN mencari data terkecil.', COUNT: 'COUNT menghitung banyak data.' }[fn], 'Urutkan datanya dulu agar mudah.'], langkah: [`urut: ${[...v].sort((a, b) => a - b).join(', ')}`, `${fn} = ${jw}`] }, () => this.gen()); } },
  { id: 'L2-G1', tag: 'olah', level: 2, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menghitung AVERAGE', gen() { const n = R(4, 6), v = Array.from({ length: n - 1 }, () => R(5, 30)), s0 = v.reduce((a, b) => a + b, 0); let t = R(5, 30); while ((s0 + t) % n) t++; v.push(t); const sm = s0 + t, m = sm / n;
    return beda({ soal: `Nilai kuis ${n} santri: ${acakUrut(v).join(', ')}. Berapa hasil =AVERAGE(…)?`, jawab: m, label: '', salah: [[sm, 'Itu jumlahnya; bagi dengan banyak data.'], [Math.max(...v), 'Itu data terbesar.'], [Math.round(sm / (n + 1)) || 1, `Banyak datanya ${n}, bukan ${n + 1}.`]], petunjuk: ['Jumlahkan semua data dulu.', `Lalu bagi dengan banyak data, yaitu ${n}.`], langkah: [`jumlah = ${sm}`, `${sm} : ${n} = ${m}`] }, () => this.gen()); } },
  { id: 'L3-G1', tag: 'olah', level: 3, tp: 'TP1', kognitif: 'C4', tipe: 'gen', indikator: 'Menghitung rata-rata sesudah membersihkan data', gen() { const k = R(4, 5), nm = acakUrut(NAMA).slice(0, k + 1), v = Array.from({ length: k - 1 }, () => R(10, 40)), s0 = v.reduce((a, b) => a + b, 0); let t = R(10, 40); while ((s0 + t) % k) t++; v.push(t);
    const bersih = nm.slice(0, k).map((n, i) => [n, v[i]]), dup = P(bersih), baris = acakUrut([...bersih, [nm[k], '-']]), pos = R(1, baris.length); baris.splice(pos, 0, dup);
    const sm = s0 + t, m = sm / k, gandaIkut = Math.round((sm + dup[1]) / (k + 1)), nol = Math.round((sm + dup[1]) / (k + 2));
    return beda({ soal: `Data tabungan (ribu rupiah): ${baris.map(b => b[0] + ' ' + b[1]).join(', ')}. Sesudah data kosong dibuang dan data ganda dihapus, berapa rata-ratanya?`, jawab: m, label: 'ribu', salah: [[sm, 'Itu jumlahnya; bagi dengan banyak data bersih.'], [gandaIkut === m ? m + 1 : gandaIkut, 'Data ganda ikut terhitung.'], [nol === m || nol === gandaIkut ? m + 2 : nol, 'Data kosong ikut dihitung sebagai 0.']], petunjuk: ['Coret data kosong dan salah satu baris yang persis sama.', `Data bersih ada ${k}.`], langkah: [`data bersih: ${bersih.map(b => b[1]).join(', ')}`, `${sm} : ${k} = ${m}`] }, () => this.gen()); } },

  { id: 'L1-G2', tag: 'diagram', level: 1, tp: 'TP2', kognitif: 'C2', tipe: 'gen', indikator: 'Menentukan persentase juring diagram lingkaran', gen() { const T = P([20, 40, 50, 60, 80, 100, 200]), p = P([10, 20, 25, 30, 40, 50, 60, 75]); if (T * p % 100) return this.gen(); const x = T * p / 100;
    return beda({ soal: `Diagram lingkaran sampah pondok: plastik ${x} kg dari total ${T} kg. Berapa persen juring plastik?`, jawab: p, label: '%', salah: [[x, 'Itu beratnya, bukan persen.'], [100 - p, 'Itu persen bagian lainnya.'], [p + 10, `Hitung ${x} : ${T} × 100%.`]], petunjuk: ['Persen = bagian : total × 100%.', `${x} : ${T} = ?`], langkah: [`${x} : ${T} × 100% = ${p}%`] }, () => this.gen()); } },
  { id: 'L2-G2', tag: 'diagram', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Membaca selisih pada diagram batang', gen() { const n = R(4, 5), nm = ['Abu Bakar', 'Umar', 'Usman', 'Ali', 'Hamzah'].slice(0, n), v = Array.from({ length: n }, () => R(4, 25)), mx = Math.max(...v), mn = Math.min(...v), urut = [...v].sort((a, b) => b - a);
    return beda({ soal: `Diagram batang setoran (kg): ${nm.map((t, i) => t + ' ' + v[i]).join(', ')}. Berapa selisih batang tertinggi dan terendah?`, jawab: mx - mn, label: 'kg', salah: [[mx, 'Itu tinggi batang tertinggi saja.'], [mx + mn, 'Selisih berarti dikurangi, bukan dijumlah.'], [urut[1] - mn, 'Cari batang yang paling tinggi.']], petunjuk: ['Cari batang tertinggi dan terendah.', 'Kurangkan keduanya.'], langkah: [`tertinggi ${mx}, terendah ${mn}`, `${mx} − ${mn} = ${mx - mn}`] }, () => this.gen()); } },
  { id: 'L3-G2', tag: 'diagram', level: 3, tp: 'TP2', kognitif: 'C4', tipe: 'gen', indikator: 'Memperkirakan data berikutnya dari tren diagram garis', gen() { const a = R(20, 60), d = P([-6, -5, -4, -3, 3, 4, 5, 6]), v = [0, 1, 2, 3].map(i => a + i * d), jw = a + 4 * d;
    return beda({ soal: `Diagram garis botol plastik: Jan ${v[0]}, Feb ${v[1]}, Mar ${v[2]}, Apr ${v[3]}. Perubahannya tetap setiap bulan. Bila tren berlanjut, berapa botol pada Mei?`, jawab: jw, label: 'botol', salah: [[v[3], 'Itu data April; tren berlanjut satu bulan lagi.'], [a + 5 * d, 'Itu perkiraan Juni.'], [v[0], 'Itu data Januari.']], petunjuk: ['Hitung perubahan dari bulan ke bulan.', `Perubahannya ${d > 0 ? 'naik ' + d : 'turun ' + -d} setiap bulan.`], langkah: [`${v[3]} ${d > 0 ? '+ ' + d : '− ' + -d} = ${jw}`] }, () => this.gen()); } },

  { id: 'L1-01', level: 1, tp: 'TP2', kognitif: 'C1', tipe: 'pg', indikator: 'Mengenali diagram untuk tren', soal: 'Diagram yang paling tepat untuk menunjukkan perubahan data dari waktu ke waktu adalah …', opsi: ['diagram garis', 'diagram lingkaran', 'diagram pencar', 'diagram batang grup'], kunci: 0, pembahasan: 'Diagram garis menunjukkan tren dari waktu ke waktu.' },
  { id: 'L1-02', level: 1, tp: 'TP1', kognitif: 'C1', tipe: 'bs', indikator: 'Mengenali data primer', soal: 'Data primer adalah data yang kita kumpulkan sendiri, misalnya lewat wawancara.', kunci: true, pembahasan: 'Data primer dikumpulkan sendiri; data sekunder dari pihak lain.' },
  { id: 'L1-03', level: 1, tp: 'TP1', kognitif: 'C1', tipe: 'pg', indikator: 'Mengenali fungsi MAX', soal: 'Fungsi di aplikasi pengolah angka untuk mencari data terbesar adalah …', opsi: ['MAX', 'MIN', 'COUNT', 'AVERAGE'], kunci: 0, pembahasan: 'MAX mencari data terbesar.' },
  { id: 'L2-01', level: 2, tp: 'TP2', kognitif: 'C2', tipe: 'pg', indikator: 'Memilih diagram untuk proporsi', soal: 'Untuk menunjukkan bagian setiap jenis sampah dari seluruh sampah, diagram yang tepat adalah …', opsi: ['diagram lingkaran', 'diagram garis', 'diagram pencar', 'diagram batang grup'], kunci: 0, pembahasan: 'Lingkaran menunjukkan proporsi terhadap total.' },
  { id: 'L2-02', level: 2, tp: 'TP1', kognitif: 'C2', tipe: 'bs', indikator: 'Memahami data kosong', soal: 'Data yang kosong boleh dibiarkan karena tidak memengaruhi hasil analisis.', kunci: false, pembahasan: 'Data kosong harus dilengkapi atau dihapus agar hasil tidak salah.' },
  { id: 'L2-03', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'pg', indikator: 'Membaca diagram pencar', soal: 'Titik-titik diagram pencar naik dari kiri bawah ke kanan atas. Hubungan kedua data adalah …', opsi: ['korelasi positif', 'korelasi negatif', 'tidak berhubungan', 'sama besar'], kunci: 0, pembahasan: 'Makin besar satu data, makin besar data lainnya.' },
  { id: 'L3-01', level: 3, tp: 'TP2', kognitif: 'C4', tipe: 'pg', indikator: 'Memilih diagram untuk data kelompok', soal: 'Bank sampah ingin membandingkan setoran plastik dan kertas dari tiga kamar sekaligus. Diagram yang tepat adalah …', opsi: ['diagram batang grup', 'diagram lingkaran', 'diagram pencar', 'diagram garis tunggal'], kunci: 0, pembahasan: 'Ada dua kelompok (plastik dan kertas) di setiap kamar.' },
  { id: 'L3-02', level: 3, tp: 'TP1', kognitif: 'C4', tipe: 'pg', indikator: 'Menghitung rata-rata data bersih', soal: 'Data tinggi (cm): 160, 170, 162, kosong, 158. Rata-rata yang benar sesudah data kosong dibuang adalah …', opsi: ['162,5', '130', '650', '163'], kunci: 0, pembahasan: '650 : 4 = 162,5. Membagi dengan 5 (130) berarti data kosong dihitung sebagai 0.' }
];
