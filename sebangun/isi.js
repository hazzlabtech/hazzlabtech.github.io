/* @file: sebangun/isi.js. Seluruh isi materi ini. Mesinnya ada di folder mesin/. */
"use strict";
/* =====================================================================
   ===================  EDIT KONTEN DI SINI  ============================
   Isi: Kesebangunan bangun datar dan segitiga (Matematika, Kelas IX).
   WAKTU: tiap pertemuan 2 JP x 35 menit = 70 menit, seluruhnya 3 pertemuan = 210 menit.
   Banyak pertemuan dipilih guru (3 pertemuan). Urutan sesudah Kekongruenan mengikuti CP Fase D; cocokkan dengan Promes madrasah.
   Pertemuan 1: bangun datar sebangun. Pertemuan 2: segitiga sebangun dan garis sejajar. Pertemuan 3: masalah sehari-hari.
   Lambang sebangun: ∼. Faktor skala k = sisi bayangan : sisi asal.
   ===================================================================== */
const CONFIG = {
  judul: 'Kesebangunan', mapel: 'Matematika', kelas: 'IX', fase: 'D',
  guru: 'Pak Hazz', sekolah: 'MTs An-Nawawi 01 Berjan', jenjang: 'mts', model: 'discovery',
  id: 'sebangun', singkat: 'Sebangun', pertemuan: 3, jp: 2, menitJP: 35,
  tp: { TP1: 'Menjelaskan syarat dua bangun datar sebangun dan menentukan faktor skala serta panjang sisi yang belum diketahui.', TP2: 'Menentukan syarat dua segitiga sebangun dan memakai perbandingan sisi, termasuk segitiga dengan garis sejajar.', TP3: 'Menyelesaikan masalah sehari-hari dengan kesebangunan, seperti tinggi benda dari bayangannya dan jarak yang sulit diukur.' },
  kbc: { cinta: ['Cinta Ilmu', 'Cinta Allah Swt. dan Rasul-Nya'], dpl: ['Penalaran kritis', 'Kemandirian'],
    integrasi: 'Pada saat yang sama, perbandingan tinggi dan panjang bayangan semua benda tegak sama besar: segitiga-segitiganya sebangun. Ulama memakai bayangan untuk menentukan waktu salat; menurut mazhab Syafi\'i, waktu Asar dimulai ketika panjang bayangan benda sama dengan tingginya ditambah panjang bayangan saat matahari di puncak.',
    nilai: { t: 'Ulama teliti mengukur bayangan untuk menentukan waktu salat. Ketelitian apa yang bisa kamu latih saat belajar dan beribadah?', contoh: 'Menghitung dengan cermat, memeriksa ulang jawaban, dan bersiap salat begitu waktunya tiba.' } }
};

const PENENTU_CAT = 'Pertanyaan penentu. 1 menit berpikir sendiri, angkat kartu bersama, hitung, buka jawaban. 80% ke atas: lanjut. 50 sampai 79%: murid saling menjelaskan alasan 2 menit, lalu soal lain. Di bawah 50%: tekan tombol Ulang. Yang dibahas adalah alasannya, bukan siapa yang salah. Tanpa kartu: jari 1 sampai 4.';
const TIKET_CAT = 'Tiga menit mengerjakan, dua menit mencocokkan. Minta murid yang benar 2 atau 3 soal mengangkat tangan, lalu ketik jumlahnya. Bila di bawah 80%, tujuan ini ditandai "perlu diulang" saat pertemuan diakhiri lewat Ruang guru.';
const JALUR_CAT = 'Diferensiasi proses: tujuan sama, titik mulai dan bantuannya berbeda. Dampingi dulu kelompok Mengisi. Tombol Petunjuk dan Jawaban bekerja per tingkat. Soal baru mengganti semua soal dengan angka lain.';
const JALUR_TUGAS = ['Boleh memakai petunjuk dan menggambar kedua bangun berdampingan. Dua benar tanpa petunjuk? Pindah ke Menambah.', 'Tulis dulu pasangan sisi yang bersesuaian dan faktor skalanya. Dua benar berturut-turut? Pindah ke Berbagi.', 'Selesaikan, lalu dampingi satu teman di tingkat Mengisi. Beri pertanyaan, bukan jawaban.'];
const AJAK_TIKET = 'Kerjakan sendiri di selembar kertas. Hasilnya dipakai untuk menyiapkan pertemuan berikutnya.';
/* Gambar contoh 1: trapesium ABCD dan PQRS (faktor skala 1,5). */
const TR = [[0, 0], [8, 0], [8, 4], [3, 4]], TR2 = TR.map(([x, y]) => [x * 1.5 + 11, y * 1.5]);
const gbrTR = k => bangunSVG({ label: 'Trapesium ABCD dan PQRS yang sebangun', bentuk: [
  { titik: TR, nama: ['A', 'B', 'C', 'D'], sisi: [[0, '8 cm'], [1, '4 cm'], [2, '5 cm']], siku: [1, 2] },
  { titik: TR2, nama: ['P', 'Q', 'R', 'S'], warna: 'bad', siku: [1, 2], sisi: [[0, '12 cm'], ...(k >= 3 ? [[1, '6 cm']] : []), ...(k >= 4 ? [[2, '7,5 cm']] : [])] }] });
/* Gambar contoh 2: segitiga ABC dengan DE sejajar BC. */
const SA = [5, 8], SB = [0, 0], SC = [12, 0], tD = 0.4, SD = [SA[0] + (SB[0] - SA[0]) * tD, SA[1] + (SB[1] - SA[1]) * tD], SE = [SA[0] + (SC[0] - SA[0]) * tD, SA[1] + (SC[1] - SA[1]) * tD];
const gbrSJ = k => bangunSVG({ label: 'Segitiga ABC dengan DE sejajar BC', bentuk: [
  { titik: [SD, SB, SC, SE], nama: ['', 'B', 'C', ''], warna: 'gold', sisi: [[0, 'DB = 6 cm'], [1, k >= 4 ? 'BC = 12,5 cm' : 'BC = ?']] },
  { titik: [SA, SD, SE], nama: ['A', 'D', 'E'], warna: 'bad', sisi: [[0, 'AD = 4 cm'], [1, 'DE = 5 cm']] }] });
/* Gambar contoh 3: tongkat (digambar 3 kali lebih besar agar terbaca) dan menara dengan bayangannya. */
const gbrMN = k => bangunSVG({ label: 'Tongkat dan menara beserta bayangannya', bentuk: [
  { titik: [[0, 0], [9, 0], [0, 6]], nama: ['', '', ''], sisi: [[0, 'bayangan 3 m'], [2, 'tongkat 2 m']], siku: [0] },
  { titik: [[13, 0], [40, 0], [13, 18]], nama: ['', '', ''], warna: 'bad', siku: [0], sisi: [[0, 'bayangan 27 m'], [2, k >= 3 ? 'menara 18 m' : 'menara ?']] }] });
/* Gambar contoh 4: lebar sungai dengan segitiga sebangun. */
const gbrSG = k => bangunSVG({ label: 'Segitiga PAB dan DCB untuk mengukur lebar sungai', bentuk: [
  { titik: [[0, 0], [0, 6], [4, 0]], nama: ['A', 'P', 'B'], siku: [0], sisi: [[0, k >= 4 ? 'AP = 30 m' : 'AP = ?'], [2, 'AB = 20 m']] },
  { titik: [[4, 0], [6, 0], [6, -3]], nama: ['', 'C', 'D'], warna: 'bad', siku: [1], sisi: [[0, 'BC = 10 m'], [1, 'CD = 15 m']] }] });

const SLIDES = [
  /* ===== PERTEMUAN 1: BANGUN DATAR SEBANGUN ===== */
  { tipe: 'judul', waktu: 3, n: 'Buka', p: 1, judul: 'Kesebangunan',
    pasang: w => { adeganFoto(w).tampil(1); w.querySelector('svg').setAttribute('preserveAspectRatio', 'xMidYMid meet'); }, sub: 'Foto yang diperbesar dengan benar tetap tampak wajar; yang salah tampak gepeng. Apa rahasianya?',
    catatan: 'Materi ini tiga pertemuan: bangun datar sebangun; segitiga sebangun dan garis sejajar; masalah sehari-hari seperti tinggi menara dari bayangannya. Tekan Mulai jam saat pelajaran dimulai.' },

  { tipe: 'materi', id: 'tujuan', waktu: 2, n: 'Buka', p: 1, label: 'Tujuan', judul: 'Apa yang akan kamu capai di materi ini?', penanda: 'TP', poin: [CONFIG.tp.TP1, CONFIG.tp.TP2, CONFIG.tp.TP3],
    catatan: 'Tujuan pembelajaran ini rumusan kerja dari CP Fase D; cocokkan dengan CP dan ATP resmi madrasah.' },

  { tipe: 'cek', id: 'cek', waktu: 7, n: 'Buka', p: 1, label: 'Cek awal', judul: 'Seberapa isi gelasmu hari ini?', gelas: 'Gelas setiap orang tidak sama penuh, dan itu wajar. Kita lihat dulu isinya, lalu kita isi bersama.',
    soal: 'Kerjakan tiga soal ini di buku, sendiri, 3 menit. Tidak dinilai.',
    butir: [{ t: 'Sederhanakan perbandingan 6 : 9.', j: '2 : 3' }, { t: 'Segitiga didilatasi dengan k = 2. Apakah besar sudutnya berubah?', j: 'Tidak' }, { t: 'Tentukan x jika x : 4 = 6 : 8.', j: 'x = 3' }],
    jalur: ['Perbandingan senilai, dengan petunjuk', 'Sifat dilatasi', 'Persamaan perbandingan, lalu membantu teman'],
    catatan: 'Soal 1 dan 3 menyiapkan perbandingan sisi; soal 2 menghubungkan dengan dilatasi, yang selalu menghasilkan bangun sebangun. Masukkan jumlah murid tiap tingkat.' },

  { tipe: 'cerita', id: 'cerita1', waktu: 6, n: 'Niteni', p: 1, label: 'Dunia nyata', judul: 'Foto untuk mading pondok', adegan: adeganFoto, detik: 60,
    kisah: ['Foto kegiatan pondok berukuran 10 cm × 15 cm akan dicetak besar untuk mading.', 'Cetakan pertama berukuran 20 cm × 30 cm, cetakan kedua 32 cm × 30 cm.', 'Kubah dan menara di cetakan kedua tampak gepeng.'],
    tanya: '<b>Mengapa cetakan kedua tampak gepeng, padahal keduanya lebih besar?</b>',
    catatan: 'Cetakan pertama: lebar dan tinggi sama-sama dikali 2. Cetakan kedua: lebar dikali 3,2 tetapi tinggi dikali 2. Arahkan ke istilah sebangun: sisi bersesuaian sebanding dan sudut tetap. Kenalkan lambang ∼.' },

  { tipe: 'rasio', id: 'eks1', waktu: 13, n: 'Niteni', p: 1, label: 'Eksplorasi', judul: 'Ukuran mana yang sebangun dengan ABCD?', dasar: [6, 4], awal: [8, 5], maks: 12, target: 3,
    t: 'Persegi panjang ABCD berukuran 6 × 4. Ubah panjang dan lebar PQRS. Kapan PQRS <b>sebangun</b> dengan ABCD? Perhatikan garis diagonalnya.',
    catatan: 'Murid menyebut ukuran, satu murid maju menekan tombol. Ukuran sebangun dalam kotak 12 × 12: 3 × 2, 9 × 6, dan 12 × 8. Banyak murid mencoba menambah panjang dan lebar dengan bilangan yang sama (8 × 6); biarkan, lalu tunjukkan diagonalnya tidak berimpit.' },

  { tipe: 'konsep', id: 'konsep1', waktu: 8, n: 'Niteni', p: 1, label: 'Konsep', judul: 'Dua bangun yang sebangun',
    tab: [{ n: 'Sebangun', h: '<p class="lead">Dua bangun <b>sebangun</b> (∼) bila bentuknya sama, ukurannya boleh berbeda.</p><ul><li>Sudut-sudut yang bersesuaian sama besar.</li><li>Sisi-sisi yang bersesuaian <b>sebanding</b>.</li></ul>' },
          { n: 'Faktor skala', h: '<p class="formula">k = sisi bayangan : sisi asal</p><p>Persegi panjang 6 × 4 dan 9 × 6: 9 : 6 = 6 : 4 = 1,5. Faktor skalanya 1,5.</p>' },
          { n: 'Kongruen dan dilatasi', h: '<ul><li>Bangun yang kongruen pasti sebangun (k = 1).</li><li>Bayangan dilatasi selalu sebangun dengan bangun asal.</li><li>Sebangun belum tentu kongruen.</li></ul>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Memakai selisih.</b> 6 × 4 menjadi 8 × 6 (sama-sama ditambah 2) tidak sebangun.</li><li><b>Hanya memeriksa sudut.</b> Semua persegi panjang bersudut siku-siku, tetapi tidak semuanya sebangun.</li><li><b>Hanya memeriksa sisi.</b> Belah ketupat dan persegi bersisi sama belum tentu sebangun.</li></ul>' }],
    catatan: 'Untuk segiempat, kedua syarat harus diperiksa. Untuk segitiga, pertemuan berikutnya menunjukkan bahwa satu syarat sudah cukup.' },

  { tipe: 'langkah', id: 'contoh1', waktu: 8, n: 'Nirokke', p: 1, label: 'Contoh', judul: 'Mencari sisi yang belum diketahui',
    soal: 'Trapesium ABCD ∼ PQRS dengan AB = 8 cm, BC = 4 cm, CD = 5 cm, dan PQ = 12 cm. Tentukan faktor skala, QR, dan RS.',
    langkah: [['Pasangan', 'AB ↔ PQ, BC ↔ QR, CD ↔ RS'], ['Faktor skala', runtut('k = PQ : AB | = 12 : 8 | = 1,5')], ['QR', runtut('QR = 1,5 × 4 | = 6 cm')], ['RS', runtut('RS = 1,5 × 5 | = 7,5 cm')]],
    gambar: gbrTR,
    catatan: 'Tekankan langkah 2: faktor skala dicari dari pasangan sisi yang keduanya diketahui. Sudut-sudutnya tetap sama: dua sudut siku-siku pada kedua trapesium.' },

  { tipe: 'benar-salah', id: 'bs1', waktu: 4, n: 'Nirokke', p: 1, label: 'Kuis cepat', judul: 'Benar atau salah?',
    pernyataan: [{ t: 'Semua persegi sebangun.', j: true, a: 'Sudutnya selalu siku-siku dan keempat sisinya sebanding.' }, { t: 'Semua persegi panjang sebangun.', j: false, a: '6 × 4 dan 8 × 6 tidak sebangun.' }, { t: 'Dua bangun yang kongruen pasti sebangun.', j: true, a: 'Faktor skalanya 1.' }, { t: 'Dua bangun yang sebangun pasti sama besar.', j: false, a: 'Ukurannya boleh berbeda; yang sama adalah bentuknya.' }],
    catatan: 'Murid menjawab dulu di buku, baru ketuk jawaban.' },

  { tipe: 'penentu', id: 'penentu1', waktu: 5, n: 'Nirokke', p: 1, label: 'Penentu', judul: 'Bangun datar sebangun', tp: ['TP1'], ulang: 'eks1',
    soal: [{ id: 'P-01', tp: 'TP1', soal: 'Persegi panjang berukuran 6 cm × 4 cm sebangun dengan persegi panjang …', kunci: 0, alasan: '9 : 6 = 6 : 4 = 1,5.',
             opsi: [{ t: '9 cm × 6 cm' }, { t: '8 cm × 6 cm', s: 'Panjang dan lebar ditambah 2: selisihnya sama, perbandingannya tidak.' }, { t: '12 cm × 6 cm', s: '12 : 6 = 2, tetapi 6 : 4 = 1,5.' }, { t: '7 cm × 5 cm', s: '7 : 6 tidak sama dengan 5 : 4.' }] },
           { id: 'P-02', tp: 'TP1', soal: 'ΔABC ∼ ΔPQR dengan AB = 6 cm, PQ = 9 cm, dan BC = 8 cm. Panjang QR adalah …', kunci: 0, alasan: 'k = 9 : 6 = 1,5, jadi QR = 1,5 × 8 = 12 cm.',
             opsi: [{ t: '12 cm' }, { t: '11 cm', s: 'Itu menambah 3 (selisih), bukan mengali 1,5.' }, { t: '5⅓ cm', s: 'Perbandingannya terbalik.' }, { t: '8 cm', s: 'Sisi bangun sebangun tidak sama panjang, kecuali k = 1.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur1', waktu: 9, n: 'Nirokke', p: 1, label: 'Latihan bertingkat', judul: 'Isi gelasmu dari tempatmu sekarang', durasi: 420, banyak: [2, 2, 1], tag: 'bangun', soal: 'Kerjakan soal di tingkatmu. <b>Cari dulu faktor skalanya.</b>', tugas: JALUR_TUGAS, catatan: '7 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket1', waktu: 5, n: 'Tiket', p: 1, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP1', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'Foto 10 cm × 15 cm diperbesar sebangun dengan lebar 40 cm. Tingginya?', j: '60 cm' }, { t: 'ABCD ∼ PQRS, AB = 5 cm, PQ = 15 cm. Faktor skalanya?', j: '3' }, { t: 'Apakah persegi panjang 3 × 5 dan 6 × 8 sebangun?', j: 'Tidak, 6 : 3 ≠ 8 : 5' }], catatan: TIKET_CAT },

  /* ===== PERTEMUAN 2: SEGITIGA SEBANGUN DAN GARIS SEJAJAR ===== */
  { tipe: 'ingat', id: 'ingat2', waktu: 5, n: 'Ingat', p: 2, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP1'],
    soal: [{ t: 'Faktor skala dari sisi 4 cm ke sisi 10 cm?', j: '2,5' }, { t: 'ABCD ∼ PQRS, AB = 6, PQ = 9, BC = 4. Panjang QR?', j: '6' }, { t: 'Apakah dua bangun kongruen pasti sebangun?', j: 'Ya, k = 1' }, { t: 'Soal lama: tiga pasang sisi sama panjang. Syarat kongruen apa?', j: 's.s.s' }],
    catatan: 'Nomor 4 menyiapkan perbandingan syarat kongruen dan syarat sebangun.' },

  { tipe: 'sejajar', id: 'eks2', waktu: 14, n: 'Niteni', p: 2, label: 'Eksplorasi', judul: 'Garis sejajar di dalam segitiga', sisi: { AB: 10, BC: 12, AC: 8 }, awal: 5,
    t: 'DE sejajar BC. Geser titik D, lalu amati tabel. Perbandingan mana yang selalu sama? Sembunyikan DE dan tebak panjangnya sebelum ditampilkan.',
    catatan: 'Tiga perbandingan pertama selalu sama dengan faktor skala. Baris merah AD : DB berbeda; inilah kesalahan yang paling sering terjadi. Minta murid menebak DE untuk dua posisi D sebelum ditampilkan.' },

  { tipe: 'konsep', id: 'konsep2', waktu: 8, n: 'Niteni', p: 2, label: 'Konsep', judul: 'Syarat dua segitiga sebangun',
    tab: [{ n: 'Dua sudut', h: '<p class="formula">sudut, sudut</p><p>Dua pasang sudut yang bersesuaian sama besar. Sudut ketiga pasti ikut sama, karena jumlahnya 180°.</p>' },
          { n: 's.s.s sebanding', h: '<p class="formula">a′ : a = b′ : b = c′ : c</p><p>Ketiga pasang sisi sebanding. Contoh: 6, 8, 10 dan 9, 12, 15 (k = 1,5).</p>' },
          { n: 's.sd.s sebanding', h: '<p>Dua pasang sisi sebanding dan sudut yang <b>diapit</b> kedua sisi itu sama besar.</p>' },
          { n: 'Garis sejajar', h: '<p class="formula">AD : AB = AE : AC = DE : BC</p><p>Bila DE sejajar BC, maka ΔADE ∼ ΔABC karena ∠A sama dan sudut sehadapnya sama.</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>AD : DB dipakai untuk DE : BC.</b> Bandingkan dengan sisi segitiga besar: AD : <b>AB</b>.</li><li><b>Pasangan sisi tertukar.</b> Sisi terpendek berpasangan dengan sisi terpendek.</li><li><b>Sebangun disamakan dengan kongruen.</b> Sudut sama tidak menjamin ukurannya sama.</li></ul>' }],
    catatan: 'Bandingkan dengan syarat kongruen kemarin: sd.sd.sd bukan syarat kongruen, tetapi sudah cukup untuk sebangun.' },

  { tipe: 'langkah', id: 'contoh2', waktu: 9, n: 'Nirokke', p: 2, label: 'Contoh', judul: 'Menghitung dengan garis sejajar',
    soal: 'Pada ΔABC, DE sejajar BC dengan D pada AB dan E pada AC. AD = 4 cm, DB = 6 cm, dan DE = 5 cm. Tentukan panjang BC.',
    langkah: [['Sisi segitiga besar', runtut('AB = AD + DB | = 4 + 6 = 10 cm')], ['Perbandingan', 'AD : AB = DE : BC'], ['Substitusi', runtut('4 : 10 = 5 : BC')], ['BC', runtut('BC = 5 × 10 : 4 | = 12,5 cm')]],
    gambar: gbrSJ,
    catatan: 'Langkah 1 paling penting: AB adalah sisi segitiga besar, bukan DB. Tunjukkan bahwa 4 : 6 = 5 : BC menghasilkan 7,5 cm, jawaban yang salah.' },

  { tipe: 'lengkapi', id: 'lengkapi2', waktu: 9, n: 'Nirokke', p: 2, label: 'Lengkapi langkah', judul: 'Bantuannya makin sedikit. Langkahmu makin banyak.',
    tahap: [{ n: 'Tinggal satu', kosong: 1, soal: 'Pada ΔABC dan ΔPQR: ∠A = ∠P = 40° dan ∠B = ∠Q = 60°. Apakah keduanya sebangun?', baris: [['∠A = ∠P = 40°', 'sudut pertama'], ['∠B = ∠Q = 60°', 'sudut kedua'], ['sebangun, karena dua pasang sudut sama besar', 'kesimpulan']], tanya: 'berapa besar ∠C dan ∠R?' },
            { n: 'Tinggal dua', kosong: 2, soal: 'Segitiga pertama bersisi 6, 8, 10 cm dan segitiga kedua bersisi 9, 12, 15 cm. Apakah keduanya sebangun?', baris: [['9 : 6 = 1,5', 'sisi terpendek'], ['12 : 8 = 1,5 dan 15 : 10 = 1,5', 'dua sisi lainnya'], ['sebangun (s.s.s sebanding), k = 1,5', 'kesimpulan']], tanya: 'mengapa sisi 9 dipasangkan dengan sisi 6?' },
            { n: 'Sendiri', kosong: 3, soal: 'Pada ΔABC, DE sejajar BC, AD = 3 cm, AB = 9 cm, dan BC = 12 cm. Tentukan DE.', baris: [['AD : AB = DE : BC', 'perbandingan'], ['3 : 9 = DE : 12', 'substitusi'], ['DE = 12 × 3 : 9 = 4 cm', 'hitung']], tanya: 'berapa faktor skala ΔADE terhadap ΔABC?' }],
    catatan: 'Tahap 2: urutkan sisi dari yang terpendek agar pasangannya tidak tertukar. Jawaban tahap 3: faktor skala ⅓.' },

  { tipe: 'benar-salah', id: 'bs2', waktu: 4, n: 'Nirokke', p: 2, label: 'Kuis cepat', judul: 'Benar atau salah?',
    pernyataan: [{ t: 'Dua segitiga dengan dua pasang sudut sama besar pasti sebangun.', j: true, a: 'Sudut ketiga juga sama, karena jumlahnya 180°.' }, { t: 'Segitiga bersisi 3, 4, 5 dan 6, 8, 12 sebangun.', j: false, a: '6 : 3 = 2 dan 8 : 4 = 2, tetapi 12 : 5 ≠ 2.' }, { t: 'Bila DE sejajar BC, maka AD : DB = DE : BC.', j: false, a: 'Yang benar AD : AB = DE : BC.' }, { t: 'Dua segitiga sama sisi pasti sebangun.', j: true, a: 'Ketiga sudutnya selalu 60°.' }],
    catatan: 'Murid menjawab dulu di buku, baru ketuk jawaban.' },

  { tipe: 'penentu', id: 'penentu2', waktu: 5, n: 'Nirokke', p: 2, label: 'Penentu', judul: 'Segitiga sebangun', tp: ['TP2'], ulang: 'eks2',
    soal: [{ id: 'P-03', tp: 'TP2', soal: 'Pada ΔABC, DE sejajar BC, AD = 2 cm, DB = 4 cm, dan DE = 3 cm. Panjang BC adalah …', kunci: 0, alasan: 'AB = 6 cm. AD : AB = DE : BC, jadi 2 : 6 = 3 : BC dan BC = 9 cm.',
             opsi: [{ t: '9 cm' }, { t: '6 cm', s: 'Itu memakai AD : DB. Bandingkan AD dengan AB.' }, { t: '4,5 cm', s: 'Itu memakai DB : AB.' }, { t: '5 cm', s: 'Itu menjumlah AD dan DE.' }] },
           { id: 'P-04', tp: 'TP2', soal: 'Dua segitiga masing-masing mempunyai sudut 35° dan 75°. Pernyataan yang benar adalah …', kunci: 0, alasan: 'Sudut ketiga keduanya 70°, jadi ketiga sudutnya sama: sebangun.',
             opsi: [{ t: 'kedua segitiga pasti sebangun' }, { t: 'kedua segitiga pasti kongruen', s: 'Sudut yang sama hanya menjamin sebangun.' }, { t: 'belum tentu sebangun', s: 'Sudut ketiga pasti 70°, jadi sebangun.' }, { t: 'sebangun hanya bila sisinya sama panjang', s: 'Sisi tidak perlu sama panjang.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur2', waktu: 11, n: 'Nirokke', p: 2, label: 'Latihan bertingkat', judul: 'Lanjutkan isi gelasmu', durasi: 540, banyak: [2, 2, 1], tag: 'segitiga', soal: 'Kerjakan soal di tingkatmu. <b>Bandingkan dengan sisi segitiga besar.</b>', tugas: JALUR_TUGAS, catatan: '9 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket2', waktu: 5, n: 'Tiket', p: 2, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP2', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'DE ∥ BC, AD = 5 cm, AB = 15 cm, BC = 9 cm. Panjang DE?', j: '3 cm' }, { t: 'Segitiga 5, 12, 13 dan 10, 24, 26. Sebangun? Faktor skalanya?', j: 'Ya, k = 2' }, { t: 'Segitiga dengan sudut 50° dan 60° dibandingkan dengan segitiga bersudut 60° dan 70°. Sebangun?', j: 'Ya, keduanya bersudut 50°, 60°, 70°' }], catatan: TIKET_CAT },

  /* ===== PERTEMUAN 3: MASALAH SEHARI-HARI ===== */
  { tipe: 'ingat', id: 'ingat3', waktu: 5, n: 'Ingat', p: 3, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP2'],
    soal: [{ t: 'DE ∥ BC, AD = 3, AB = 12, BC = 8. Panjang DE?', j: '2' }, { t: 'Segitiga bersudut 40° dan 60° dengan segitiga bersudut 40° dan 80°. Sebangun?', j: 'Ya, keduanya 40°, 60°, 80°' }, { t: 'Apakah persegi panjang 2 × 3 dan 4 × 6 sebangun?', j: 'Ya, k = 2' }, { t: 'Soal lama: bayangan dilatasi k = 3 kongruen atau sebangun?', j: 'Sebangun' }],
    catatan: 'Nomor 2 sering terlewat: cari dulu sudut ketiga.' },

  { tipe: 'cerita', id: 'cerita3', waktu: 6, n: 'Niteni', p: 3, label: 'Dunia nyata', judul: 'Tinggi menara masjid', adegan: adeganMenara, detik: 60,
    kisah: ['Pengurus ingin mengetahui tinggi menara masjid tanpa memanjatnya.', 'Pada saat yang sama, tongkat setinggi 2 m mempunyai bayangan 3 m.', 'Bayangan menara di halaman panjangnya 27 m.'],
    tanya: '<b>Berapa tinggi menara masjid?</b> Segitiga mana yang sebangun?',
    catatan: 'Sinar matahari sejajar, sehingga sudut yang dibentuk sinar dengan tanah sama. Tongkat dan menara tegak lurus tanah. Dua pasang sudut sama: kedua segitiga sebangun. Jawaban 18 m.' },

  { tipe: 'langkah', id: 'contoh3', waktu: 9, n: 'Nirokke', p: 3, label: 'Contoh', judul: 'Tinggi benda dari bayangannya',
    soal: 'Pada saat yang sama, tongkat setinggi 2 m mempunyai bayangan 3 m dan bayangan menara 27 m. Tentukan tinggi menara.',
    langkah: [['Sebangun', 'sudut siku-siku sama, sudut sinar matahari sama'], ['Perbandingan', runtut('tinggi menara : tinggi tongkat | = bayangan menara : bayangan tongkat')], ['Hitung', runtut('t : 2 = 27 : 3 | t = 2 × 27 : 3 = 18 m')]],
    gambar: gbrMN,
    catatan: 'Pasangkan tinggi dengan tinggi dan bayangan dengan bayangan. Kesalahan umum: 2 + (27 − 3) = 26 m, yang memakai selisih.' },

  { tipe: 'langkah', id: 'contoh4', waktu: 8, n: 'Nirokke', p: 3, label: 'Contoh', judul: 'Lebar sungai dengan segitiga sebangun',
    soal: 'Pohon P berada di seberang sungai, tepat di depan A. Dari A, santri berjalan 20 m menyusuri tepi ke B, lalu 10 m lagi ke C. Dari C ia berjalan tegak lurus menjauhi sungai sampai D sehingga P, B, D segaris. CD = 15 m. Tentukan lebar sungai AP.',
    langkah: [['Sebangun', 'ΔPAB ∼ ΔDCB: ∠A = ∠C = 90°, ∠PBA = ∠DBC'], ['Perbandingan', 'AP : CD = AB : CB'], ['Substitusi', runtut('AP : 15 = 20 : 10')], ['Hitung', runtut('AP = 15 × 20 : 10 | = 30 m')]],
    gambar: gbrSG,
    catatan: 'Hubungkan dengan materi kekongruenan: bila AB = BC, segitiganya kongruen dan AP = CD. Bila tidak sama, segitiganya sebangun dengan faktor skala AB : CB.' },

  { tipe: 'pasangkan', id: 'pasang3', waktu: 5, n: 'Nirokke', p: 3, label: 'Aktivitas', judul: 'Pasangkan masalah dengan jawabannya', instruksi: 'Ketuk satu masalah di kiri, lalu jawabannya di kanan. Hitung dulu di buku.',
    pasangan: [{ k: 'Tongkat 1 m, bayangan 2 m; bayangan pohon 10 m. Tinggi pohon?', r: '5 m' }, { k: 'Tongkat 2 m, bayangan 1 m; bayangan tiang 4 m. Tinggi tiang?', r: '8 m' }, { k: 'Foto 3 × 4 diperbesar, lebar menjadi 9. Tingginya?', r: '12' }, { k: 'DE ∥ BC, AD = 2, AB = 6, BC = 18. Panjang DE?', r: '6' }],
    catatan: 'Pengecoh paling sering: membalik perbandingan tinggi dan bayangan pada dua soal pertama.' },

  { tipe: 'penentu', id: 'penentu3', waktu: 5, n: 'Nirokke', p: 3, label: 'Penentu', judul: 'Masalah kesebangunan', tp: ['TP3'], ulang: 'contoh3',
    soal: [{ id: 'P-05', tp: 'TP3', soal: 'Tongkat setinggi 1,5 m mempunyai bayangan 2 m. Pada saat yang sama, bayangan pohon 12 m. Tinggi pohon adalah …', kunci: 0, alasan: 't : 1,5 = 12 : 2, jadi t = 9 m.',
             opsi: [{ t: '9 m' }, { t: '16 m', s: 'Perbandingannya terbalik: tinggi dipasangkan dengan bayangan.' }, { t: '11,5 m', s: 'Itu menambah selisih bayangan (10 m).' }, { t: '12 m', s: 'Itu panjang bayangan pohon.' }] },
           { id: 'P-06', tp: 'TP3', soal: 'Untuk mengukur lebar sungai, dibuat ΔPAB ∼ ΔDCB dengan AB = 24 m, CB = 8 m, dan CD = 10 m. Lebar sungai AP adalah …', kunci: 0, alasan: 'AP : CD = AB : CB, jadi AP = 10 × 24 : 8 = 30 m.',
             opsi: [{ t: '30 m' }, { t: '10 m', s: 'AP = CD hanya bila AB = CB (kongruen).' }, { t: '26 m', s: 'Itu menambah selisih 16 m.' }, { t: '3⅓ m', s: 'Perbandingannya terbalik.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur3', waktu: 8, n: 'Nirokke', p: 3, label: 'Latihan bertingkat', judul: 'Isi gelasmu dengan masalah nyata', durasi: 360, banyak: [2, 2, 1], tag: 'masalah', soal: 'Kerjakan soal di tingkatmu. <b>Gambar sketsanya, lalu pasangkan sisi yang bersesuaian.</b>', tugas: JALUR_TUGAS, catatan: '6 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'juara', id: 'juara', waktu: 7, n: 'Nambahi', p: 3, label: 'Soal juara', judul: 'Pilih satu soal, pikirkan sampai tuntas', durasi: 360,
    aturan: 'Enam menit. Empat menit pertama tanpa petunjuk. Tulis yang sudah dicoba, termasuk yang gagal.',
    soal: [{ id: 'J-01', tp: 'TP1', judul: 'Bingkai foto', t: 'Foto berukuran 12 cm × 18 cm diberi bingkai selebar 3 cm di setiap sisi.<br><br><b>a.</b> Tentukan ukuran luar bingkai.<br><b>b.</b> Apakah foto dan bingkai luar sebangun? Jelaskan.', petunjuk: ['Lebar bertambah 3 cm di kiri dan 3 cm di kanan.', 'Bandingkan panjang dengan panjang, lebar dengan lebar.'],
             jawab: '<b>a.</b> 18 cm × 24 cm. <b>b.</b> Tidak sebangun: 18 : 12 = 1,5 tetapi 24 : 18 = 4/3. Menambah ukuran yang sama di setiap sisi tidak menjaga perbandingan.' },
           { id: 'J-02', tp: 'TP2', judul: 'Dua garis sejajar', t: 'Pada ΔABC, D dan F pada AB, E dan G pada AC, dengan DE ∥ FG ∥ BC. AD = DF = FB = 4 cm dan BC = 18 cm.<br><br><b>a.</b> Tentukan DE dan FG.<br><b>b.</b> Berapa perbandingan luas ΔADE dan ΔABC?', petunjuk: ['AD : AB = 4 : 12 dan AF : AB = 8 : 12.', 'Luas berbanding sebagai kuadrat faktor skala.'],
             jawab: '<b>a.</b> DE = 18 × 4 : 12 = 6 cm, FG = 18 × 8 : 12 = 12 cm. <b>b.</b> Faktor skala ⅓, jadi luas berbanding (⅓)² = 1 : 9.' },
           { id: 'J-03', tp: 'TP3', judul: 'Tinggi tiang bendera', t: 'Santri setinggi 150 cm berdiri 4 m dari tiang bendera. Ujung bayangan santri tepat berimpit dengan ujung bayangan tiang, 2 m di belakang santri.<br><br><b>a.</b> Gambarlah sketsanya dan sebutkan dua segitiga yang sebangun.<br><b>b.</b> Tentukan tinggi tiang bendera.', petunjuk: ['Bayangan tiang panjangnya 4 m + 2 m.', 'tinggi tiang : 1,5 = 6 : 2.'],
             jawab: '<b>a.</b> Segitiga santri dan bayangannya sebangun dengan segitiga tiang dan bayangannya (sudut siku-siku dan sudut sinar sama). <b>b.</b> t : 1,5 = 6 : 2, jadi t = 4,5 m.' }],
    catatan: 'J-02 bagian b adalah pengayaan perbandingan luas. Soal yang tidak terpakai menjadi tugas asrama.' },

  { tipe: 'karya', id: 'karya', waktu: 7, n: 'Nambahi', p: 3, label: 'Karya', judul: 'Pilih bentuk karyamu', durasi: 300,
    soal: 'Tunjukkan pemahamanmu dengan cara yang paling kamu sukai. Kelompok 3 atau 4 santri, cukup setengah halaman buku.',
    pilihan: [
      { t: '<b>Dua persegi panjang sebangun</b> di kertas berpetak. Tulis faktor skalanya.', c: '2 × 3 petak dan 4 × 6 petak. Faktor skalanya 2, karena 4 : 2 = 6 : 3 = 2.' },
      { t: '<b>Soal cerita bayangan</b> untuk mencari tinggi benda, lengkap dengan kuncinya.', c: 'Tongkat 1 m berbayangan 2 m, menara berbayangan 30 m. Kunci: tinggi menara 30 : 2 = 15 m.' },
      { t: 'Jelaskan <b>mengapa semua persegi sebangun</b>, tetapi persegi panjang belum tentu.', c: 'Perbandingan sisi persegi selalu 1 : 1. Persegi panjang 2 × 3 dan 2 × 5 perbandingannya berbeda.' }],
    catatan: 'Nambahi dan diferensiasi produk: kelompok memilih menggambar, menulis, atau berbicara. Kriterianya sama untuk ketiganya: benar, jelas, ada alasan. 5 menit bekerja, 2 menit bertukar karya dengan kelompok sebelah; yang memilih berbicara menyampaikannya saat bertukar. Ketuk Contoh hanya bila kelompok buntu. Karya yang belum selesai diteruskan di asrama.' },

  { tipe: 'refleksi', id: 'refleksi', waktu: 4, n: 'Tutup', p: 3, label: 'Refleksi', judul: 'Sekarang, seberapa penuh gelasmu?',
    tujuan: [{ t: 'Aku bisa memeriksa dua bangun sebangun dan mencari faktor skalanya.', ulang: 'eks1' }, { t: 'Aku bisa memakai syarat segitiga sebangun dan perbandingan pada garis sejajar.', ulang: 'eks2' }, { t: 'Aku bisa menghitung tinggi benda dari bayangannya dan jarak yang sulit diukur.', ulang: 'contoh3' }],
    tiket: 'Jelaskan kepada temanmu: <b>apa beda kongruen dan sebangun?</b>',
    contoh: 'Kongruen: bentuk dan ukurannya sama (faktor skala 1). Sebangun: bentuknya sama, sudutnya sama besar, dan sisinya sebanding, tetapi ukurannya boleh berbeda.',
    catatan: 'Penilaian diri 1 menit, penjelasan berpasangan 3 menit.' },

  { tipe: 'ingat', id: 'tiket3', waktu: 5, n: 'Tutup', p: 3, label: 'Tiket keluar', judul: 'Tiga soal penutup', hitung: true, tp: 'TP3', durasi: 180, ajakan: 'Kerjakan sendiri di selembar kertas. Hasilnya menentukan bagian yang diulang sebelum materi berikutnya.',
    soal: [{ t: 'Tongkat 2 m berbayangan 5 m. Bayangan gedung 20 m. Tinggi gedung?', j: '8 m' }, { t: 'ΔPAB ∼ ΔDCB, AB = 30 m, CB = 10 m, CD = 12 m. Lebar sungai AP?', j: '36 m' }, { t: 'Apakah kongruen sama dengan sebangun? Jelaskan singkat.', j: 'Tidak; kongruen adalah sebangun dengan faktor skala 1' }],
    catatan: TIKET_CAT },

  { tipe: 'rekap', waktu: 1, n: 'Tutup', p: 3, label: 'Rekap', judul: 'Hasil belajarmu di materi ini', catatan: 'Tutup dengan rekap. Tandai "Materi ini sudah selesai" saat mengakhiri pertemuan.' },

  /* ===== TAMBAHAN ===== */
  { tipe: 'benar-salah', id: 'bs3', waktu: 0, n: 'Tambahan', p: 0, label: 'Kuis cepat', judul: 'Benar atau salah?',
    pernyataan: [{ t: 'Pada saat yang sama, benda yang lebih tinggi mempunyai bayangan yang lebih panjang.', j: true, a: 'Perbandingan tinggi dan bayangan semua benda sama.' }, { t: 'Tinggi benda dapat dicari dengan menambahkan selisih panjang bayangan.', j: false, a: 'Yang dipakai perbandingan, bukan selisih.' }, { t: 'Pada denah berskala, perbandingan semua jarak sama dengan skalanya.', j: true, a: 'Denah sebangun dengan keadaan sebenarnya.' }, { t: 'Bila keliling dua segitiga sebangun berbanding 1 : 3, sisinya berbanding 1 : 9.', j: false, a: 'Keliling dan sisi berbanding sama, 1 : 3. Luaslah yang berbanding 1 : 9.' }],
    catatan: 'Pernyataan 4 adalah pengayaan tentang perbandingan keliling dan luas.' },

  { tipe: 'kuis', id: 'kuis', waktu: 0, n: 'Tambahan', p: 0, label: 'Kuis', judul: 'Cek pemahamanmu', jumlah: { 1: 2, 2: 2, 3: 1 }, catatan: 'Lima soal acak dari seluruh materi, jadi dipakai sesudah pertemuan 3.' },
  { tipe: 'latihan', id: 'latihan', waktu: 0, n: 'Tambahan', p: 0, label: 'Latihan tambahan', judul: 'Soal selalu baru', levelNama: ['Satu langkah', 'Dua langkah', 'Bernalar'], catatan: 'Soal dibuat acak dengan angka berbeda dari seluruh materi.' }
];

/* BANK SOAL. tag: bangun (bangun datar sebangun), segitiga (segitiga sebangun, garis sejajar), masalah (bayangan, sungai, denah). Bentuk butirnya dijelaskan di plsv/isi.js. */
/* Membuat ulang soal bila jawaban dan pengecohnya ada yang sama. */
const beda = (o, ulang) => new Set([o.jawab, ...o.salah.map(s => s[0])]).size === o.salah.length + 1 ? o : ulang();
const BANK = [
  { id: 'L1-G1', tag: 'bangun', level: 1, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan panjang sisi bangun sebangun dengan faktor skala bulat', gen() { const a = R(3, 9), b = R(2, 9), k = P([2, 3, 4]); if (a === b) return this.gen();
    return beda({ soal: `Persegi panjang ABCD ∼ PQRS dengan AB = ${a} cm, BC = ${b} cm, dan PQ = ${k * a} cm. Panjang QR adalah … cm.`, jawab: k * b, label: 'QR', salah: [[b + (k - 1) * a, 'Itu menambah selisih AB dan PQ, bukan mengali faktor skala.'], [b, 'Sisi bangun sebangun tidak sama panjang, kecuali k = 1.'], [k * a, 'Itu PQ.']], petunjuk: [`k = PQ : AB = ${k * a} : ${a}.`, 'QR = k × BC.'], langkah: [`k = ${k * a} : ${a} = ${k}`, `QR = ${k} × ${b} = ${k * b} cm`] }, () => this.gen()); } },
  { id: 'L2-G1', tag: 'bangun', level: 2, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan ukuran foto yang diperbesar sebangun', gen() { const l = R(2, 6), d = R(1, 5), p = l + d, m = P([2, 3, 4, 5]);
    return beda({ soal: `Foto berukuran ${l} cm × ${p} cm diperbesar sebangun sehingga lebarnya menjadi ${l * m} cm. Tinggi foto setelah diperbesar adalah … cm.`, jawab: p * m, label: 'tinggi', salah: [[p + l * (m - 1), 'Itu menambah selisih lebar. Pembesaran sebangun memakai perkalian.'], [l * m, 'Itu lebar barunya.'], [p * m * m, 'Tinggi dikali faktor skala satu kali saja.']], petunjuk: [`k = ${l * m} : ${l}.`, 'Tinggi baru = k × tinggi lama.'], langkah: [`k = ${l * m} : ${l} = ${m}`, `tinggi = ${m} × ${p} = ${p * m} cm`] }, () => this.gen()); } },
  { id: 'L3-G1', tag: 'bangun', level: 3, tp: 'TP1', kognitif: 'C4', tipe: 'gen', indikator: 'Menentukan panjang dari keliling bangun sebangun', gen() { const l = R(2, 6), p = R(l + 1, 9), k = P([2, 3, 4]), K = 2 * k * (p + l);
    return beda({ soal: `Persegi panjang ABCD berukuran ${p} cm × ${l} cm sebangun dengan PQRS. Keliling PQRS ${K} cm. Panjang PQRS adalah … cm.`, jawab: k * p, label: 'panjang', salah: [[k * l, 'Itu lebar PQRS.'], [K / 2 - l, 'Lebar PQRS juga ikut diperbesar.'], [K / 4, 'Itu sisi persegi dengan keliling yang sama.']], petunjuk: [`Keliling ABCD = 2 × (${p} + ${l}) = ${2 * (p + l)} cm.`, 'Keliling juga berbanding sesuai faktor skala.'], langkah: [`k = ${K} : ${2 * (p + l)} = ${k}`, `panjang PQRS = ${k} × ${p} = ${k * p} cm`] }, () => this.gen()); } },

  { id: 'L1-G2', tag: 'segitiga', level: 1, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan panjang DE pada segitiga dengan garis sejajar', gen() { const a = R(2, 6), m = P([2, 3, 4]), d = R(2, 7), AB = a * m, BC = m * d;
    return beda({ soal: `Pada ΔABC, DE sejajar BC dengan D pada AB dan E pada AC. AD = ${a} cm, AB = ${AB} cm, dan BC = ${BC} cm. Panjang DE adalah … cm.`, jawab: d, label: 'DE', salah: [[BC - (AB - a), 'Kesebangunan memakai perbandingan, bukan selisih.'], [BC, 'DE lebih pendek dari BC.'], [BC * m, 'Perbandingannya terbalik.']], petunjuk: ['AD : AB = DE : BC.', `${a} : ${AB} = DE : ${BC}.`], langkah: [`${a} : ${AB} = DE : ${BC}`, `DE = ${BC} × ${a} : ${AB} = ${d} cm`] }, () => this.gen()); } },
  { id: 'L2-G2', tag: 'segitiga', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan panjang BC dari AD, DB, dan DE', gen() { const a = R(2, 6), m = P([2, 3, 4]), d = R(2, 7), DB = a * (m - 1), BC = m * d;
    return beda({ soal: `Pada ΔABC, DE sejajar BC. AD = ${a} cm, DB = ${DB} cm, dan DE = ${d} cm. Panjang BC adalah … cm.`, jawab: BC, label: 'BC', salah: [[d * (m - 1), 'Itu memakai AD : DB. Bandingkan AD dengan AB = AD + DB.'], [d + DB, 'Itu menjumlah, bukan membandingkan.'], [d * (m + 1), 'Periksa lagi: AB = AD + DB.']], petunjuk: [`AB = ${a} + ${DB} = ${a * m} cm.`, 'AD : AB = DE : BC.'], langkah: [`AB = ${a} + ${DB} = ${a * m}`, `${a} : ${a * m} = ${d} : BC`, `BC = ${d} × ${a * m} : ${a} = ${BC} cm`] }, () => this.gen()); } },
  { id: 'L3-G2', tag: 'segitiga', level: 3, tp: 'TP2', kognitif: 'C4', tipe: 'gen', indikator: 'Menentukan luas segitiga kecil pada segitiga siku-siku dengan garis sejajar', gen() { const a = R(2, 6), m = P([2, 3]), d = R(2, 8); if ((a * d) % 2 || (a * m * m * d) % 2) return this.gen(); const AB = a * m, BC = m * d;
    return beda({ soal: `ΔABC siku-siku di B dengan AB = ${AB} cm dan BC = ${BC} cm. Titik D pada AB dan E pada AC sehingga DE sejajar BC dan AD = ${a} cm. Luas ΔADE adalah … cm².`, jawab: a * d / 2, label: 'luas ADE', salah: [[AB * BC / 2, 'Itu luas ΔABC.'], [a * d, 'Luas segitiga = ½ × alas × tinggi.'], [a * BC / 2, 'Alas ΔADE adalah DE, bukan BC.']], petunjuk: ['ΔADE juga siku-siku di D.', `DE = ${BC} × ${a} : ${AB}.`], langkah: [`DE = ${BC} × ${a} : ${AB} = ${d} cm`, `Luas = ½ × ${a} × ${d} = ${a * d / 2} cm²`] }, () => this.gen()); } },

  { id: 'L1-G3', tag: 'masalah', level: 1, tp: 'TP3', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan tinggi benda dari bayangannya', gen() { const t = R(1, 4), s = R(1, 5), m = R(3, 8); if (t === s) return this.gen(); const S = s * m;
    return beda({ soal: `Pada saat yang sama, tongkat setinggi ${t} m mempunyai bayangan ${s} m dan bayangan sebatang pohon ${S} m. Tinggi pohon adalah … m.`, jawab: t * m, label: 'tinggi (m)', salah: [[t + S - s, 'Itu menambah selisih bayangan. Gunakan perbandingan.'], [S, 'Itu panjang bayangan pohon.'], [s * S / t, 'Perbandingannya terbalik: pasangkan tinggi dengan tinggi.']], petunjuk: ['tinggi pohon : tinggi tongkat = bayangan pohon : bayangan tongkat.', `t : ${t} = ${S} : ${s}.`], langkah: [`t : ${t} = ${S} : ${s}`, `t = ${t} × ${S} : ${s} = ${t * m} m`] }, () => this.gen()); } },
  { id: 'L2-G3', tag: 'masalah', level: 2, tp: 'TP3', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan lebar sungai dengan segitiga sebangun', gen() { const b = R(5, 12), m = P([2, 3]), c = R(6, 15), a = b * m;
    return beda({ soal: `Untuk mengukur lebar sungai AP dibuat ΔPAB ∼ ΔDCB dengan AB = ${a} m, CB = ${b} m, dan CD = ${c} m. Lebar sungai adalah … m.`, jawab: c * m, label: 'lebar (m)', salah: [[c, 'AP = CD hanya bila AB = CB (kongruen).'], [c + a - b, 'Itu memakai selisih.'], [c * b / a, 'Perbandingannya terbalik.']], petunjuk: ['AP : CD = AB : CB.', `AP : ${c} = ${a} : ${b}.`], langkah: [`AP : ${c} = ${a} : ${b}`, `AP = ${c} × ${a} : ${b} = ${c * m} m`] }, () => this.gen()); } },
  { id: 'L3-G3', tag: 'masalah', level: 3, tp: 'TP3', kognitif: 'C4', tipe: 'gen', indikator: 'Menentukan keliling sebenarnya dari denah', gen() { const t = P([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17]]), k = P([2, 3, 4, 5]), K = (t[0] + t[1] + t[2]);
    return beda({ soal: `Pada denah, taman berbentuk segitiga dengan sisi ${t[0]} cm, ${t[1]} cm, dan ${t[2]} cm. Sisi terpanjang sebenarnya ${t[2] * k} m. Keliling taman sebenarnya adalah … m.`, jawab: K * k, label: 'keliling (m)', salah: [[K + t[2] * (k - 1), 'Itu menambah selisih, bukan mengali faktor skala.'], [t[2] * k, 'Itu hanya sisi terpanjang.'], [K * k * k, 'Keliling dikali faktor skala, bukan kuadratnya.']], petunjuk: [`Faktor skala = ${t[2] * k} : ${t[2]} (meter per sentimeter denah).`, `Keliling denah = ${t[0]} + ${t[1]} + ${t[2]}.`], langkah: [`k = ${t[2] * k} : ${t[2]} = ${k}`, `Keliling denah = ${K}`, `Keliling sebenarnya = ${k} × ${K} = ${K * k} m`] }, () => this.gen()); } },

  { id: 'L1-01', level: 1, tp: 'TP1', kognitif: 'C1', tipe: 'pg', indikator: 'Mengenali syarat dua bangun sebangun', soal: 'Dua bangun dikatakan sebangun bila …', opsi: ['sudut bersesuaian sama besar dan sisi bersesuaian sebanding', 'sisi bersesuaian sama panjang', 'luasnya sama', 'kelilingnya sama'], kunci: 0, pembahasan: 'Kedua syarat harus dipenuhi: sudut sama besar dan sisi sebanding.' },
  { id: 'L1-02', level: 1, tp: 'TP1', kognitif: 'C2', tipe: 'bs', indikator: 'Memahami kesebangunan persegi', soal: 'Semua persegi sebangun.', kunci: true, pembahasan: 'Sudutnya selalu siku-siku dan sisinya selalu sebanding.' },
  { id: 'L1-03', level: 1, tp: 'TP1', kognitif: 'C2', tipe: 'bs', indikator: 'Memahami kesebangunan persegi panjang', soal: 'Semua persegi panjang sebangun.', kunci: false, pembahasan: 'Contohnya 6 × 4 dan 8 × 6 tidak sebangun.' },
  { id: 'L2-01', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'pg', indikator: 'Menentukan panjang DE pada garis sejajar', soal: 'Pada ΔABC, DE sejajar BC, AD = 3 cm, AB = 9 cm, dan BC = 12 cm. Panjang DE adalah …', opsi: ['4 cm', '6 cm', '9 cm', '36 cm'], kunci: 0, pembahasan: '3 : 9 = DE : 12, jadi DE = 4 cm.' },
  { id: 'L2-02', level: 2, tp: 'TP2', kognitif: 'C2', tipe: 'pg', indikator: 'Menentukan hubungan segitiga dengan dua pasang sudut sama', soal: 'Pada ΔABC dan ΔPQR, ∠A = ∠P dan ∠B = ∠Q. Hubungan kedua segitiga adalah …', opsi: ['pasti sebangun', 'pasti kongruen', 'tidak sebangun', 'sebangun hanya bila siku-siku'], kunci: 0, pembahasan: 'Sudut ketiga juga sama, jadi kedua segitiga sebangun.' },
  { id: 'L2-03', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'pg', indikator: 'Menentukan faktor skala dua segitiga sebangun', soal: 'Segitiga bersisi 4, 6, 8 cm sebangun dengan segitiga bersisi 6, 9, 12 cm. Faktor skalanya adalah …', opsi: ['1,5', '2', '3', '0,5'], kunci: 0, pembahasan: '6 : 4 = 9 : 6 = 12 : 8 = 1,5.' },
  { id: 'L3-01', level: 3, tp: 'TP3', kognitif: 'C3', tipe: 'pg', indikator: 'Menentukan tinggi pohon dari bayangannya', soal: 'Tongkat setinggi 2 m mempunyai bayangan 3 m. Pada saat yang sama, bayangan pohon 15 m. Tinggi pohon adalah …', opsi: ['10 m', '14 m', '22,5 m', '15 m'], kunci: 0, pembahasan: 't : 2 = 15 : 3, jadi t = 10 m.' },
  { id: 'L3-02', level: 3, tp: 'TP3', kognitif: 'C4', tipe: 'pg', indikator: 'Menentukan keliling sebenarnya dari denah', soal: 'Pada denah, taman segitiga bersisi 3 cm, 4 cm, dan 5 cm. Sisi terpanjang sebenarnya 20 m. Keliling taman sebenarnya adalah …', opsi: ['48 m', '12 m', '27 m', '192 m'], kunci: 0, pembahasan: 'k = 20 : 5 = 4 meter per sentimeter, keliling = 4 × 12 = 48 m.' }
];
