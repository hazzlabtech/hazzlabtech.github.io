/* @file: kongruen/isi.js. Seluruh isi materi ini. Mesinnya ada di folder mesin/. */
"use strict";
/* =====================================================================
   ===================  EDIT KONTEN DI SINI  ============================
   Isi: Kekongruenan bangun datar dan segitiga (Matematika, Kelas IX, ATP G.6).
   WAKTU: tiap pertemuan 2 JP x 35 menit = 70 menit, seluruhnya 2 pertemuan = 140 menit.
   Banyak pertemuan dipilih guru (2 pertemuan). Urutan sesudah Transformasi mengikuti ATP Transisi Fase D; cocokkan dengan Promes madrasah.
   Pertemuan 1: bangun kongruen, sisi dan sudut bersesuaian. Pertemuan 2: syarat dua segitiga kongruen.
   Singkatan syarat: s = sisi, sd = sudut. s.s.s, s.sd.s, sd.s.sd, sd.sd.s.
   ===================================================================== */
const CONFIG = {
  judul: 'Kekongruenan', mapel: 'Matematika', kelas: 'IX', fase: 'D',
  guru: 'Pak Hazz', sekolah: 'MTs An-Nawawi 01 Berjan', jenjang: 'mts', model: 'discovery',
  id: 'kongruen', singkat: 'Kongruen', pertemuan: 2, jp: 2, menitJP: 35,
  tp: { TP1: 'Menjelaskan arti dua bangun kongruen dan menentukan panjang sisi serta besar sudut yang bersesuaian.', TP2: 'Menjelaskan dan memakai syarat dua segitiga kongruen (s.s.s, s.sd.s, sd.s.sd, sd.sd.s).', TP3: 'Menyelesaikan masalah sehari-hari yang berkaitan dengan kekongruenan.' },
  kbc: { cinta: ['Cinta Diri dan Sesama Manusia', 'Cinta Allah Swt. dan Rasul-Nya'], dpl: ['Penalaran kritis', 'Kolaborasi'],
    integrasi: 'Santri datang dari berbagai daerah. Seperti dua segitiga kongruen yang tetap sama ukurannya walaupun letak dan arahnya berbeda, setiap santri sama kedudukannya. QS Al-Hujurat ayat 13 mengingatkan bahwa manusia dijadikan bersuku-suku untuk saling mengenal, dan yang paling mulia adalah yang paling bertakwa.',
    nilai: { t: 'Kaca pengganti harus sama persis agar pas di jendela. Sikap apa yang membuat kita mudah diterima teman dari daerah mana pun?', contoh: 'Jujur, ramah, menepati janji, dan tidak membeda-bedakan teman karena asal daerahnya.' } }
};

const PENENTU_CAT = 'Pertanyaan penentu. 1 menit berpikir sendiri, angkat kartu bersama, hitung, buka jawaban. 80% ke atas: lanjut. 50 sampai 79%: murid saling menjelaskan alasan 2 menit, lalu soal lain. Di bawah 50%: tekan tombol Ulang. Yang dibahas adalah alasannya, bukan siapa yang salah. Tanpa kartu: jari 1 sampai 4.';
const TIKET_CAT = 'Tiga menit mengerjakan, dua menit mencocokkan. Minta murid yang benar 2 atau 3 soal mengangkat tangan, lalu ketik jumlahnya. Bila di bawah 80%, tujuan ini ditandai "perlu diulang" saat pertemuan diakhiri lewat Ruang guru.';
const JALUR_CAT = 'Diferensiasi proses: tujuan sama, titik mulai dan bantuannya berbeda. Dampingi dulu kelompok Mengisi. Tombol Petunjuk dan Jawaban bekerja per tingkat. Soal baru mengganti semua soal dengan angka lain.';
const JALUR_TUGAS = ['Boleh memakai petunjuk dan menggambar kedua bangun dengan tanda sisi yang sama. Dua benar tanpa petunjuk? Pindah ke Menambah.', 'Tulis dulu pasangan titik yang bersesuaian, lalu hitung. Dua benar berturut-turut? Pindah ke Berbagi.', 'Selesaikan, lalu dampingi satu teman di tingkat Mengisi. Beri pertanyaan, bukan jawaban.'];
const AJAK_TIKET = 'Kerjakan sendiri di selembar kertas. Hasilnya dipakai untuk menyiapkan pertemuan berikutnya.';
const SEGI = [[1, 1], [3, 1], [1, 2]];
/* Gambar contoh 1: jajargenjang ABCD dan PQRS (diputar 180°). */
const JJ = [[0, 0], [8, 0], [10.5, 4.33], [2.5, 4.33]], JJ2 = JJ.map(([x, y]) => [26 - x, 4.33 - y]);
const gbrJJ = k => bangunSVG({ label: 'Jajargenjang ABCD dan PQRS yang kongruen', bentuk: [
  { titik: JJ, nama: ['A', 'B', 'C', 'D'], sisi: [[0, '8 cm'], [1, '5 cm']], sudut: [[0, '60°']] },
  { titik: JJ2, nama: ['P', 'Q', 'R', 'S'], warna: 'bad', sisi: [...(k >= 2 ? [[0, '8 cm']] : []), ...(k >= 3 ? [[1, '5 cm']] : [])], sudut: k >= 4 ? [[0, '60°'], [1, '120°']] : [] }] });
/* Gambar contoh 2: layang-layang ABCD dengan diagonal AC. */
const LL = [[0, 5], [-3, 2.5], [0, -6], [3, 2.5]];
const gbrLL = k => bangunSVG({ label: 'Layang-layang ABCD dengan diagonal AC', garis: [[LL[0], LL[2]]], bentuk: [
  { titik: LL, nama: ['A', 'B', 'C', 'D'], centang: [[0, 1], [1, 2], [2, 2], [3, 1]], sudut: [[1, '110°'], ...(k >= 5 ? [[3, '110°']] : [])] }] });

const SLIDES = [
  /* ===== PERTEMUAN 1: BANGUN KONGRUEN, SISI DAN SUDUT BERSESUAIAN ===== */
  { tipe: 'judul', waktu: 3, n: 'Buka', p: 1, judul: 'Kekongruenan',
    pasang: w => { adeganJendela(w).tampil(1); w.querySelector('svg').setAttribute('preserveAspectRatio', 'xMidYMid meet'); }, sub: 'Kaca jendela asrama pecah. Kaca pengganti harus sama persis dengan kaca di jendela kembarnya. Apa artinya "sama persis" dalam matematika?',
    catatan: 'Materi ini dua pertemuan: bangun kongruen serta sisi dan sudut bersesuaian; lalu syarat dua segitiga kongruen. Tekan Mulai jam saat pelajaran dimulai.' },

  { tipe: 'materi', id: 'tujuan', waktu: 2, n: 'Buka', p: 1, label: 'Tujuan', judul: 'Apa yang akan kamu capai di materi ini?', penanda: 'TP', poin: [CONFIG.tp.TP1, CONFIG.tp.TP2, CONFIG.tp.TP3],
    catatan: 'Tujuan pembelajaran ini rumusan kerja dari ATP G.6; cocokkan dengan CP dan ATP resmi madrasah.' },

  { tipe: 'cek', id: 'cek', waktu: 7, n: 'Buka', p: 1, label: 'Cek awal', judul: 'Seberapa isi gelasmu hari ini?', gelas: 'Gelas setiap orang tidak sama penuh, dan itu wajar. Kita lihat dulu isinya, lalu kita isi bersama.',
    soal: 'Kerjakan tiga soal ini di buku, sendiri, 3 menit. Tidak dinilai.',
    butir: [{ t: 'Berapa jumlah besar sudut dalam segitiga?', j: '180°' }, { t: 'Segitiga diputar 90°. Apakah panjang sisinya berubah?', j: 'Tidak' }, { t: 'Segitiga didilatasi dengan k = 2. Apakah panjang sisinya berubah?', j: 'Ya, menjadi 2 kali' }],
    jalur: ['Jumlah sudut segitiga, dengan petunjuk', 'Sifat rotasi', 'Sifat dilatasi, lalu membantu teman'],
    catatan: 'Soal 2 dan 3 menghubungkan dengan transformasi: rotasi mempertahankan ukuran, dilatasi mengubahnya. Masukkan jumlah murid tiap tingkat.' },

  { tipe: 'cerita', id: 'cerita1', waktu: 6, n: 'Niteni', p: 1, label: 'Dunia nyata', judul: 'Kaca jendela yang retak', adegan: adeganJendela, detik: 60,
    kisah: ['Satu kaca jendela kamar asrama retak terkena bola.', 'Jendela di sebelahnya kembar: setiap jendela punya empat kaca yang sama.', 'Satu kaca di jendela kiri berukuran 50 cm × 70 cm dan sudut-sudutnya siku-siku.'],
    tanya: '<b>Apa saja yang harus sama agar kaca baru pas?</b> Cukupkah hanya panjang dan lebarnya?',
    catatan: 'Arahkan ke dua syarat: sisi yang bersesuaian sama panjang dan sudut yang bersesuaian sama besar. Contoh penyangkal: jajargenjang bersisi 50 cm dan 70 cm tidak akan pas karena sudutnya tidak siku-siku. Kenalkan istilah kongruen dan lambang ≅.' },

  { tipe: 'cermin', id: 'eks1', waktu: 13, n: 'Niteni', p: 1, label: 'Eksplorasi', judul: 'Apakah bayangannya kongruen dengan bangun asal?',
    soal: [{ n: 'Refleksi', g: 'y', titik: SEGI, nama: ['A', 'B', 'C'], R: [-6, 6, -6, 6], t: 'Segitiga ABC dicerminkan terhadap sumbu y. Sebelum menekan tombol, perkirakan: apakah panjang sisi dan besar sudutnya berubah? Setelah tampil, hitung petaknya.', a: 'AB = A′B′ = 2 dan AC = A′C′ = 1, sudutnya pun sama. Bayangannya <b>kongruen</b> dengan ABC, hanya arahnya berbalik.' },
           { n: 'Rotasi', sudut: 90, titik: SEGI, nama: ['A', 'B', 'C'], R: [-6, 6, -6, 6], t: 'Segitiga ABC diputar 90° berlawanan arah jarum jam dengan pusat O. Perkirakan dulu, lalu hitung petaknya.', a: 'Sisi AB yang mendatar menjadi tegak, tetapi panjangnya tetap 2. Bayangannya <b>kongruen</b> dengan ABC.' },
           { n: 'Dilatasi', k: 2, titik: SEGI, nama: ['A', 'B', 'C'], R: [-6, 6, -6, 6], t: 'Segitiga ABC didilatasi dengan pusat O dan faktor skala 2. Apakah bayangannya kongruen dengan ABC?', a: 'Bentuknya sama, tetapi AB = 2 menjadi A′B′ = 4. Ukurannya berubah, jadi bayangannya <b>tidak kongruen</b> (bayangan ini sebangun dengan ABC).' }],
    catatan: 'Translasi, refleksi, dan rotasi selalu menghasilkan bangun yang kongruen. Dilatasi dengan k selain 1 dan −1 tidak. Minta murid menghitung petak sisi tegak dan mendatar sebelum menyimpulkan.' },

  { tipe: 'konsep', id: 'konsep1', waktu: 8, n: 'Niteni', p: 1, label: 'Konsep', judul: 'Dua bangun yang kongruen',
    tab: [{ n: 'Kongruen', h: '<p class="lead">Dua bangun <b>kongruen</b> (≅) bila bentuk dan ukurannya sama: yang satu dapat tepat menutupi yang lain setelah digeser, dicerminkan, atau diputar.</p>' },
          { n: 'Syarat', h: '<ul><li>Sisi-sisi yang bersesuaian sama panjang.</li><li>Sudut-sudut yang bersesuaian sama besar.</li></ul><p>Keduanya harus dipenuhi. Persegi dan belah ketupat bersisi 5 cm tidak kongruen karena sudutnya berbeda.</p>' },
          { n: 'Urutan huruf', h: '<p class="formula">ABCD ≅ PQRS</p><p>Urutan huruf menunjukkan pasangan: A dengan P, B dengan Q, C dengan R, D dengan S. Jadi AB = PQ, BC = QR, dan ∠B = ∠Q.</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Bentuk sama dikira kongruen.</b> Ukurannya juga harus sama; bangun yang hanya bentuknya sama disebut sebangun.</li><li><b>Urutan huruf diabaikan.</b> Pada ΔABC ≅ ΔRPQ, sisi BC berpasangan dengan PQ.</li><li><b>Letak atau arah dikira penting.</b> Bangun yang terbalik atau miring tetap kongruen.</li></ul>' }],
    catatan: 'Hubungkan dengan eksplorasi: bayangan refleksi dan rotasi tepat menutupi bangun asal bila digeser kembali.' },

  { tipe: 'langkah', id: 'contoh1', waktu: 8, n: 'Nirokke', p: 1, label: 'Contoh', judul: 'Mencari sisi dan sudut yang bersesuaian',
    soal: 'Jajargenjang ABCD ≅ PQRS. Diketahui AB = 8 cm, BC = 5 cm, dan ∠A = 60°. Tentukan PQ, QR, ∠P, dan ∠Q.',
    langkah: [['Pasangan', 'A ↔ P, B ↔ Q, C ↔ R, D ↔ S'], ['PQ', runtut('PQ = AB = 8 cm')], ['QR', runtut('QR = BC = 5 cm')], ['Sudut', runtut('∠P = ∠A = 60° | ∠Q = ∠B = 180° − 60° = 120°')]],
    gambar: gbrJJ,
    catatan: 'Tekankan langkah 1: tulis pasangan titik dari urutan huruf sebelum menghitung. ∠B dicari dari sifat jajargenjang: sudut yang berdekatan berjumlah 180°. PQRS digambar terbalik untuk menunjukkan bahwa letak tidak memengaruhi kekongruenan.' },

  { tipe: 'pasangkan', id: 'pasang1', waktu: 4, n: 'Nirokke', p: 1, label: 'Aktivitas', judul: 'ΔKLM ≅ ΔXYZ. Pasangkan yang bersesuaian.', instruksi: 'Ketuk satu kartu di kiri, lalu pasangannya di kanan. Lihat urutan hurufnya.',
    pasangan: [{ k: 'KL', r: 'XY' }, { k: 'LM', r: 'YZ' }, { k: 'KM', r: 'XZ' }, { k: '∠K', r: '∠X' }, { k: '∠M', r: '∠Z' }],
    catatan: 'Sebelum mulai, minta murid menulis K ↔ X, L ↔ Y, M ↔ Z di buku.' },

  { tipe: 'penentu', id: 'penentu1', waktu: 5, n: 'Nirokke', p: 1, label: 'Penentu', judul: 'Bangun kongruen', tp: ['TP1'], ulang: 'eks1',
    soal: [{ id: 'P-01', tp: 'TP1', soal: 'ΔABC ≅ ΔPQR dengan AB = 7 cm, BC = 5 cm, dan AC = 6 cm. Panjang QR adalah …', kunci: 0, alasan: 'B ↔ Q dan C ↔ R, jadi QR = BC = 5 cm.',
             opsi: [{ t: '5 cm' }, { t: '7 cm', s: 'Itu PQ, pasangan AB.' }, { t: '6 cm', s: 'Itu PR, pasangan AC.' }, { t: '12 cm', s: 'Sisi bersesuaian sama panjang, tidak dijumlahkan.' }] },
           { id: 'P-02', tp: 'TP1', soal: 'Bangun manakah yang pasti kongruen dengan segitiga ABC?', kunci: 0, alasan: 'Rotasi tidak mengubah bentuk dan ukuran.',
             opsi: [{ t: 'bayangan ABC oleh rotasi 90°' }, { t: 'bayangan ABC oleh dilatasi k = 2', s: 'Ukurannya menjadi 2 kali: sebangun, bukan kongruen.' }, { t: 'bayangan ABC oleh dilatasi k = ½', s: 'Ukurannya mengecil.' }, { t: 'segitiga yang ketiga sudutnya sama dengan ABC', s: 'Sudut sama besar belum menjamin ukurannya sama.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur1', waktu: 9, n: 'Nirokke', p: 1, label: 'Latihan bertingkat', judul: 'Isi gelasmu dari tempatmu sekarang', durasi: 420, banyak: [2, 2, 1], tag: 'bangun', soal: 'Kerjakan soal di tingkatmu. <b>Tulis dulu pasangan titiknya.</b>', tugas: JALUR_TUGAS, catatan: '7 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket1', waktu: 5, n: 'Tiket', p: 1, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP1', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'Persegi panjang ABCD ≅ PQRS, AB = 12 cm, BC = 7 cm. Panjang PQ dan QR?', j: 'PQ = 12 cm, QR = 7 cm' }, { t: 'ΔKLM ≅ ΔXYZ, ∠K = 40°, ∠L = 75°. Besar ∠Z?', j: '65°' }, { t: 'Apakah segitiga dan bayangannya oleh dilatasi k = 3 kongruen?', j: 'Tidak, ukurannya berubah' }], catatan: TIKET_CAT },

  /* ===== PERTEMUAN 2: SYARAT DUA SEGITIGA KONGRUEN ===== */
  { tipe: 'ingat', id: 'ingat2', waktu: 5, n: 'Ingat', p: 2, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP1'],
    soal: [{ t: 'ΔABC ≅ ΔDEF, AB = 9 cm. Panjang DE?', j: '9 cm' }, { t: 'ΔABC ≅ ΔDEF, ∠B = 50°, ∠C = 70°. Besar ∠D?', j: '60°' }, { t: 'Apakah bayangan refleksi selalu kongruen dengan bangun asalnya?', j: 'Ya' }, { t: 'Soal lama: bayangan (2, −3) oleh dilatasi pusat O, k = −2?', j: '(−4, 6)' }],
    catatan: 'Nomor 4 mengingatkan bahwa dilatasi mengubah ukuran, jadi tidak menghasilkan bangun kongruen bila k bukan 1 atau −1.' },

  { tipe: 'syarat', id: 'eks2', waktu: 12, n: 'Niteni', p: 2, label: 'Eksplorasi', judul: 'Cukupkah tiga ukuran ini?',
    soal: [{ n: 's.s.s', kode: 'sss', data: { AB: 6, BC: 5, AC: 4 }, pasti: true, t: 'Diketahui <b>tiga sisi</b>: AB = 6 cm, BC = 5 cm, AC = 4 cm. Bila temanmu membuat segitiga dengan ukuran ini, apakah pasti kongruen dengan ABC?', a: 'Tiga sisi hanya bisa disusun menjadi satu bentuk. Segitiga PQR sama persis dengan ABC, hanya dibalik.' },
           { n: 's.sd.s', kode: 'sas', data: { AB: 6, A: 50, AC: 4 }, pasti: true, t: 'Diketahui <b>dua sisi dan sudut yang diapitnya</b>: AB = 6 cm, ∠A = 50°, AC = 4 cm. Pasti kongruen?', a: 'Sudut A mengunci arah kedua sisi, sehingga sisi ketiga hanya punya satu kemungkinan.' },
           { n: 'sd.s.sd', kode: 'asa', data: { A: 50, AB: 6, B: 60 }, pasti: true, t: 'Diketahui <b>dua sudut dan sisi yang diapitnya</b>: ∠A = 50°, AB = 6 cm, ∠B = 60°. Pasti kongruen?', a: 'Kedua sinar dari A dan B hanya berpotongan di satu titik C.' },
           { n: 'sd.sd.s', kode: 'aas', data: { A: 50, B: 60, BC: 5 }, pasti: true, t: 'Diketahui <b>dua sudut dan satu sisi yang tidak diapit</b>: ∠A = 50°, ∠B = 60°, BC = 5 cm. Pasti kongruen?', a: 'Sudut ketiga pasti 70°, jadi sama saja dengan dua sudut dan sisi yang diapitnya (sd.s.sd).' },
           { n: 's.s.sd', kode: 'ssa', data: { A: 40, AB: 6, BC: 4.5 }, pasti: false, t: 'Diketahui <b>dua sisi dan sudut yang tidak diapit</b>: ∠A = 40°, AB = 6 cm, BC = 4,5 cm. Pasti kongruen?', a: 'Sisi BC dapat "jatuh" di dua tempat. Segitiga PQR memenuhi ketiga ukuran itu, tetapi bentuknya berbeda dari ABC.' },
           { n: 'sd.sd.sd', kode: 'aaa', data: { A: 50, B: 60 }, pasti: false, t: 'Diketahui <b>tiga sudut</b>: 50°, 60°, dan 70°. Pasti kongruen?', a: 'Segitiga PQR punya sudut yang sama, tetapi lebih besar. Keduanya sebangun, belum tentu kongruen.' }],
    catatan: 'Urutan yang disarankan: s.s.s, lalu dua kasus "belum tentu" (s.s.sd, sd.sd.sd) agar murid kaget, baru syarat lainnya. Bila ada waktu, minta murid membuktikan s.s.s dengan sedotan atau lidi sepanjang 6, 5, dan 4 satuan.' },

  { tipe: 'konsep', id: 'konsep2', waktu: 6, n: 'Niteni', p: 2, label: 'Konsep', judul: 'Syarat dua segitiga kongruen',
    tab: [{ n: 's.s.s', h: '<p class="formula">sisi, sisi, sisi</p><p>Ketiga pasang sisi yang bersesuaian sama panjang.</p>' },
          { n: 's.sd.s', h: '<p class="formula">sisi, sudut, sisi</p><p>Dua pasang sisi sama panjang dan sudut yang <b>diapit</b> kedua sisi itu sama besar.</p>' },
          { n: 'sd.s.sd', h: '<p class="formula">sudut, sisi, sudut</p><p>Dua pasang sudut sama besar dan sisi yang <b>diapit</b> kedua sudut itu sama panjang.</p>' },
          { n: 'sd.sd.s', h: '<p class="formula">sudut, sudut, sisi</p><p>Dua pasang sudut sama besar dan satu pasang sisi yang tidak diapit sama panjang. Sudut ketiga pasti sama, jadi sama dengan sd.s.sd.</p>' },
          { n: 'Bukan syarat', h: '<ul><li><b>sd.sd.sd</b>: tiga sudut sama besar hanya menjamin sebangun.</li><li><b>s.s.sd</b>: dua sisi dan sudut yang tidak diapit bisa menghasilkan dua segitiga berbeda.</li></ul>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Sudut apit tertukar.</b> Pada s.sd.s, sudutnya harus berada di antara kedua sisi.</li><li><b>Sisi bersama dilupakan.</b> Sisi yang dimiliki dua segitiga sekaligus sama panjang dengan dirinya sendiri.</li></ul>' }],
    catatan: 'Minta murid menyalin empat syarat dan dua bukan syarat ke buku.' },

  { tipe: 'langkah', id: 'contoh2', waktu: 8, n: 'Nirokke', p: 2, label: 'Contoh', judul: 'Membuktikan dua segitiga kongruen',
    soal: 'Layang-layang ABCD mempunyai AB = AD dan BC = DC. Diagonal AC membaginya menjadi ΔABC dan ΔADC. Buktikan keduanya kongruen, lalu tentukan ∠ADC bila ∠ABC = 110°.',
    langkah: [['Sisi 1', 'AB = AD (diketahui)'], ['Sisi 2', 'BC = DC (diketahui)'], ['Sisi 3', 'AC = AC (sisi bersama)'], ['Syarat', 'ΔABC ≅ ΔADC (s.s.s)'], ['Sudut', runtut('B ↔ D, jadi | ∠ADC = ∠ABC = 110°')]],
    gambar: gbrLL,
    catatan: 'Tanda garis kecil pada sisi menunjukkan sisi yang sama panjang. Tekankan sisi bersama AC: sering terlupa padahal menjadi pasangan sisi ketiga.' },

  { tipe: 'lengkapi', id: 'lengkapi2', waktu: 7, n: 'Nirokke', p: 2, label: 'Lengkapi langkah', judul: 'Bantuannya makin sedikit. Langkahmu makin banyak.',
    tahap: [{ n: 'Tinggal satu', kosong: 1, soal: 'Pada ΔABC dan ΔPQR: AB = PQ = 6 cm, ∠B = ∠Q = 50°, BC = QR = 8 cm. Syarat apa yang dipenuhi?', baris: [['AB = PQ = 6 cm', 'sisi'], ['∠B = ∠Q = 50°', 'sudut yang diapit'], ['BC = QR = 8 cm, jadi s.sd.s', 'sisi']], tanya: 'mengapa sudut B disebut sudut yang diapit?' },
            { n: 'Tinggal dua', kosong: 2, soal: 'Pada ΔABC dan ΔKLM: ∠A = ∠K = 40°, AB = KL = 7 cm, ∠B = ∠L = 65°. Tentukan syaratnya dan besar ∠M.', baris: [['∠A = ∠K, AB = KL, ∠B = ∠L', 'data'], ['ΔABC ≅ ΔKLM (sd.s.sd)', 'syarat'], ['∠M = 180° − 40° − 65° = 75°', 'jumlah sudut 180°']], tanya: 'sudut mana di ΔABC yang sama dengan ∠M?' },
            { n: 'Sendiri', kosong: 3, soal: 'Dua kuda-kuda atap berbentuk ΔPQR dan ΔSTU dengan PQ = ST = 5 m, QR = TU = 12 m, PR = SU = 13 m. Bila ∠Q = 90°, tentukan ∠T.', baris: [['PQ = ST, QR = TU, PR = SU', 'tiga pasang sisi'], ['ΔPQR ≅ ΔSTU (s.s.s)', 'syarat'], ['∠T = ∠Q = 90°', 'sudut bersesuaian']], tanya: 'mengapa tukang cukup memakai satu mal (cetakan) untuk semua kuda-kuda?' }],
    catatan: 'Tahap 3 mengaitkan dengan pekerjaan tukang: kuda-kuda yang kongruen dibuat dari satu mal.' },

  { tipe: 'penentu', id: 'penentu2', waktu: 5, n: 'Nirokke', p: 2, label: 'Penentu', judul: 'Syarat dua segitiga kongruen', tp: ['TP2', 'TP3'], ulang: 'eks2',
    soal: [{ id: 'P-03', tp: 'TP2', soal: 'Pada ΔABC dan ΔPQR diketahui AB = PQ, ∠A = ∠P, dan AC = PR. Syarat kongruen yang dipenuhi adalah …', kunci: 0, alasan: 'Sudut A diapit sisi AB dan AC: s.sd.s.',
             opsi: [{ t: 's.sd.s' }, { t: 's.s.s', s: 'Baru dua pasang sisi yang diketahui.' }, { t: 'sd.s.sd', s: 'Baru satu pasang sudut yang diketahui.' }, { t: 'belum dapat ditentukan', s: 'Sudut A diapit sisi AB dan AC, jadi s.sd.s terpenuhi.' }] },
           { id: 'P-04', tp: 'TP3', soal: 'ΔKLM ≅ ΔXYZ dengan ∠K = ∠X = 45°, KL = XY = 10 cm, dan ∠L = ∠Y = 75°. Besar ∠Z adalah …', kunci: 0, alasan: '∠Z = ∠M = 180° − 45° − 75° = 60°.',
             opsi: [{ t: '60°' }, { t: '75°', s: 'Itu ∠Y.' }, { t: '45°', s: 'Itu ∠X.' }, { t: '120°', s: 'Itu ∠K + ∠L. Kurangkan dari 180°.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur2', waktu: 6, n: 'Nirokke', p: 2, label: 'Latihan bertingkat', judul: 'Lanjutkan isi gelasmu', durasi: 300, banyak: [2, 2, 1], tag: 'segitiga', soal: 'Kerjakan soal di tingkatmu. <b>Sebutkan syaratnya, lalu hitung.</b>', tugas: JALUR_TUGAS, catatan: '5 menit kerja, 1 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'juara', id: 'juara', waktu: 6, n: 'Nambahi', p: 2, label: 'Soal juara', judul: 'Pilih satu soal, pikirkan sampai tuntas', durasi: 300,
    aturan: 'Lima menit. Tiga menit pertama tanpa petunjuk. Tulis yang sudah dicoba, termasuk yang gagal.',
    soal: [{ id: 'J-01', tp: 'TP1', judul: 'Bayangan yang kongruen', t: 'Segitiga ABC dengan A(1, 1), B(4, 1), C(1, 3).<br><br><b>a.</b> Tentukan bayangannya oleh refleksi terhadap sumbu y, lalu bandingkan panjang AB dan A′B′.<br><b>b.</b> Sebutkan tiga transformasi yang selalu menghasilkan bangun kongruen dan satu yang tidak.', petunjuk: ['Sumbu y: (x, y) → (−x, y).', 'Ingat transformasi yang mengubah ukuran.'],
             jawab: '<b>a.</b> A′(−1, 1), B′(−4, 1), C′(−1, 3). AB = A′B′ = 3, jadi ukurannya tetap. <b>b.</b> Translasi, refleksi, dan rotasi selalu kongruen; dilatasi dengan k selain 1 dan −1 tidak.' },
           { id: 'J-02', tp: 'TP2', judul: 'Layang-layang', t: 'Layang-layang PQRS mempunyai PQ = PS = 13 cm dan QR = SR = 20 cm, dengan diagonal PR.<br><br><b>a.</b> Buktikan ΔPQR ≅ ΔPSR dan sebutkan syaratnya.<br><b>b.</b> Bila ∠PQR = 100° dan ∠QPS = 70°, tentukan ∠QRS.', petunjuk: ['PR adalah sisi bersama.', 'Jumlah sudut segiempat 360°, dan ∠PSR = ∠PQR.'],
             jawab: '<b>a.</b> PQ = PS, QR = SR, PR = PR, jadi kongruen (s.s.s). <b>b.</b> ∠PSR = ∠PQR = 100°, sehingga ∠QRS = 360° − 100° − 100° − 70° = 90°.' },
           { id: 'J-03', tp: 'TP3', judul: 'Lebar sungai', t: 'Santri ingin mengukur lebar sungai tanpa menyeberang. Pohon P berada di seberang, tepat di depan titik A. Dari A ia berjalan menyusuri tepi sungai 15 m ke B dan menancapkan tongkat, lalu berjalan lagi 15 m ke C. Dari C ia berjalan tegak lurus menjauhi sungai sampai titik D, tempat P, B, dan D tampak segaris. Ternyata CD = 24 m.<br><br><b>a.</b> Segitiga mana yang kongruen? Sebutkan syaratnya.<br><b>b.</b> Berapa lebar sungai?', petunjuk: ['∠PAB dan ∠DCB sama-sama siku-siku.', '∠PBA dan ∠DBC adalah sudut bertolak belakang.'],
             jawab: '<b>a.</b> ΔPAB ≅ ΔDCB (sd.s.sd): ∠A = ∠C = 90°, AB = CB = 15 m, ∠PBA = ∠DBC (bertolak belakang). <b>b.</b> AP = CD = 24 m.' }],
    catatan: 'J-03 memakai sudut bertolak belakang dari kelas VII. Gambarkan situasinya di papan bila murid kesulitan membayangkan. Soal yang tidak terpakai menjadi tugas asrama.' },

  { tipe: 'karya', id: 'karya', waktu: 7, n: 'Nambahi', p: 2, label: 'Karya', judul: 'Pilih bentuk karyamu', durasi: 300,
    soal: 'Tunjukkan pemahamanmu dengan cara yang paling kamu sukai. Kelompok 3 atau 4 santri, cukup setengah halaman buku.',
    pilihan: [
      { t: '<b>Dua segitiga kongruen</b> dengan posisi berbeda. Tandai sisi yang sama panjang.', c: 'Keduanya bersisi 3 cm, 4 cm, dan 5 cm, tetapi yang kedua diputar. Syaratnya s.s.s.' },
      { t: '<b>Satu soal</b> mencari sisi dan sudut dari dua segitiga kongruen, lengkap dengan kuncinya.', c: '△ABC ≅ △PQR, AB = 6 cm, ∠B = 50°. Kunci: PQ = 6 cm dan ∠Q = 50°.' },
      { t: 'Jelaskan <b>mengapa tiga sudut yang sama belum menjamin kongruen</b>.', c: 'Segitiga sama sisi 3 cm dan 6 cm sama-sama bersudut 60°, tetapi ukurannya berbeda.' }],
    catatan: 'Nambahi dan diferensiasi produk: kelompok memilih menggambar, menulis, atau berbicara. Kriterianya sama untuk ketiganya: benar, jelas, ada alasan. 5 menit bekerja, 2 menit bertukar karya dengan kelompok sebelah; yang memilih berbicara menyampaikannya saat bertukar. Ketuk Contoh hanya bila kelompok buntu. Karya yang belum selesai diteruskan di asrama.' },

  { tipe: 'refleksi', id: 'refleksi', waktu: 3, n: 'Tutup', p: 2, label: 'Refleksi', judul: 'Sekarang, seberapa penuh gelasmu?',
    tujuan: [{ t: 'Aku bisa menentukan sisi dan sudut yang bersesuaian pada dua bangun kongruen.', ulang: 'eks1' }, { t: 'Aku bisa menyebut dan memakai syarat dua segitiga kongruen.', ulang: 'eks2' }, { t: 'Aku bisa menyelesaikan masalah sehari-hari dengan kekongruenan.', ulang: 'lengkapi2' }],
    tiket: 'Jelaskan kepada temanmu: <b>mengapa tiga sudut yang sama besar belum cukup untuk menjamin dua segitiga kongruen?</b>',
    contoh: 'Tiga sudut yang sama hanya menjamin bentuknya sama. Ukurannya bisa berbeda, seperti segitiga dan hasil perbesarannya: sebangun, tetapi belum tentu kongruen.',
    catatan: 'Penilaian diri 1 menit, penjelasan berpasangan 2 menit.' },

  { tipe: 'ingat', id: 'tiket2', waktu: 4, n: 'Tutup', p: 2, label: 'Tiket keluar', judul: 'Tiga soal penutup', hitung: true, tp: 'TP2', durasi: 180, ajakan: 'Kerjakan sendiri di selembar kertas. Hasilnya menentukan bagian yang diulang sebelum materi berikutnya.',
    soal: [{ t: 'AB = PQ, BC = QR, dan AC = PR. Syarat apa?', j: 's.s.s' }, { t: 'ΔABC ≅ ΔDEF, ∠A = 50°, ∠B = 60°. Besar ∠F?', j: '70°' }, { t: 'Dua segitiga punya dua sisi 5 cm dan 7 cm serta sudut 40° yang tidak diapit. Pasti kongruen?', j: 'Belum tentu' }],
    catatan: TIKET_CAT },

  { tipe: 'rekap', waktu: 1, n: 'Tutup', p: 2, label: 'Rekap', judul: 'Hasil belajarmu di materi ini', catatan: 'Tutup dengan rekap. Tandai "Materi ini sudah selesai" saat mengakhiri pertemuan.' },

  /* ===== TAMBAHAN ===== */
  { tipe: 'benar-salah', id: 'bs2', waktu: 0, n: 'Tambahan', p: 0, label: 'Kuis cepat', judul: 'Benar atau salah?',
    pernyataan: [{ t: 'Dua segitiga yang ketiga pasang sudutnya sama besar pasti kongruen.', j: false, a: 'Bisa berbeda ukuran: sebangun, belum tentu kongruen.' }, { t: 'Bila ketiga pasang sisi sama panjang, dua segitiga pasti kongruen.', j: true, a: 'Itu syarat s.s.s.' }, { t: 'Pada syarat s.sd.s, sudutnya harus diapit kedua sisi itu.', j: true, a: 'Bila tidak diapit, bisa terjadi dua segitiga berbeda.' }, { t: 'Sisi bersama dua segitiga boleh dihitung sebagai sepasang sisi yang sama panjang.', j: true, a: 'Contohnya diagonal AC pada layang-layang.' }],
    catatan: 'Murid menjawab dulu di buku, baru ketuk jawaban.' },

  { tipe: 'kuis', id: 'kuis', waktu: 0, n: 'Tambahan', p: 0, label: 'Kuis', judul: 'Cek pemahamanmu', jumlah: { 1: 2, 2: 2, 3: 1 }, catatan: 'Lima soal acak dari seluruh materi, jadi dipakai sesudah pertemuan 2.' },
  { tipe: 'latihan', id: 'latihan', waktu: 0, n: 'Tambahan', p: 0, label: 'Latihan tambahan', judul: 'Soal selalu baru', levelNama: ['Satu langkah', 'Dua langkah', 'Bernalar'], catatan: 'Soal dibuat acak dengan angka berbeda dari seluruh materi.' }
];

/* BANK SOAL. tag: bangun (bangun kongruen), segitiga (syarat segitiga kongruen). Bentuk butirnya dijelaskan di plsv/isi.js. */
/* Membuat ulang soal bila jawaban dan pengecohnya ada yang sama. */
const beda = (o, ulang) => new Set([o.jawab, ...o.salah.map(s => s[0])]).size === o.salah.length + 1 ? o : ulang();
const S5 = (a, b) => 5 * R(a / 5, b / 5);
const BANK = [
  { id: 'L1-G1', tag: 'bangun', level: 1, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan panjang sisi yang bersesuaian pada dua segitiga kongruen', gen() { const a = R(4, 15), b = R(4, 15), c = R(4, 15); if (a + b <= c || a + c <= b || b + c <= a) return this.gen(); const t = R(0, 2), nm = ['PQ', 'QR', 'PR'][t], v = [a, b, c];
    return beda({ soal: `ΔABC ≅ ΔPQR dengan AB = ${a} cm, BC = ${b} cm, dan AC = ${c} cm. Panjang ${nm} adalah … cm.`, jawab: v[t], label: nm, salah: [...[0, 1, 2].filter(i => i !== t).map(i => [v[i], `Itu pasangan ${['AB', 'BC', 'AC'][i]}. Lihat urutan hurufnya.`]), [a + b + c, 'Sisi bersesuaian sama panjang, tidak dijumlahkan.']], petunjuk: ['A ↔ P, B ↔ Q, C ↔ R.', `${nm} berpasangan dengan ${['AB', 'BC', 'AC'][t]}.`], langkah: ['A ↔ P, B ↔ Q, C ↔ R', `${nm} = ${['AB', 'BC', 'AC'][t]} = ${v[t]} cm`] }, () => this.gen()); } },
  { id: 'L1-G2', tag: 'bangun', level: 1, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan besar sudut yang bersesuaian pada dua segitiga kongruen', gen() { const p = S5(30, 80), q = S5(30, 80), r = 180 - p - q;
    return beda({ soal: `ΔKLM ≅ ΔXYZ dengan ∠K = ${p}° dan ∠L = ${q}°. Besar ∠Z adalah … derajat.`, jawab: r, label: '∠Z (°)', salah: [[p, 'Itu ∠X, pasangan ∠K.'], [q, 'Itu ∠Y, pasangan ∠L.'], [p + q, 'Itu ∠K + ∠L. Kurangkan dari 180°.']], petunjuk: ['∠Z berpasangan dengan ∠M.', `∠M = 180° − ${p}° − ${q}°.`], langkah: [`∠M = 180° − ${p}° − ${q}° = ${r}°`, `∠Z = ∠M = ${r}°`] }, () => this.gen()); } },
  { id: 'L2-G1', tag: 'bangun', level: 2, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan sudut jajargenjang yang kongruen', gen() { const p = S5(50, 85);
    return beda({ soal: `Jajargenjang ABCD ≅ PQRS dengan ∠A = ${p}°. Besar ∠Q adalah … derajat.`, jawab: 180 - p, label: '∠Q (°)', salah: [[p, 'Itu ∠P. ∠Q berpasangan dengan ∠B.'], [360 - p, 'Sudut yang berdekatan pada jajargenjang berjumlah 180°, bukan 360°.'], [90, 'Jajargenjang ini bukan persegi panjang.']], petunjuk: ['∠Q berpasangan dengan ∠B.', '∠A + ∠B = 180°.'], langkah: [`∠B = 180° − ${p}° = ${180 - p}°`, `∠Q = ∠B = ${180 - p}°`] }, () => this.gen()); } },
  { id: 'L2-G2', tag: 'bangun', level: 2, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan keliling bangun dari bangun yang kongruen dengannya', gen() { const p = R(5, 15), q = R(3, p - 1);
    return beda({ soal: `Persegi panjang ABCD ≅ PQRS dengan PQ = ${p} cm dan QR = ${q} cm. Keliling ABCD adalah … cm.`, jawab: 2 * (p + q), label: 'keliling', salah: [[p + q, 'Itu setengah keliling.'], [p * q, 'Itu luas, bukan keliling.'], [4 * p, 'Persegi panjang bukan persegi.']], petunjuk: ['AB = PQ dan BC = QR.', 'Keliling = 2 × (panjang + lebar).'], langkah: [`AB = ${p} cm, BC = ${q} cm`, `K = 2 × (${p} + ${q}) = ${2 * (p + q)} cm`] }, () => this.gen()); } },
  { id: 'L3-G1', tag: 'bangun', level: 3, tp: 'TP3', kognitif: 'C4', tipe: 'gen', indikator: 'Menentukan luas bayangan segitiga hasil refleksi', gen() { const a = R(2, 6), b = R(2, 6); if ((a * b) % 2) return this.gen(); const L = a * b / 2;
    return beda({ soal: `Segitiga OAB dengan O(0, 0), A(${a}, 0), dan B(0, ${b}) dicerminkan terhadap sumbu y. Luas bayangannya adalah … satuan luas.`, jawab: L, label: 'luas', salah: [[a * b, 'Luas segitiga = ½ × alas × tinggi.'], [4 * L, 'Refleksi tidak mengubah ukuran.'], [a + b, 'Itu jumlah alas dan tinggi.']], petunjuk: ['Bayangan refleksi kongruen dengan bangun asal.', `Luas OAB = ½ × ${a} × ${b}.`], langkah: ['Bayangan kongruen, jadi luasnya sama', `L = ½ × ${a} × ${b} = ${L}`] }, () => this.gen()); } },

  { id: 'L1-G3', tag: 'segitiga', level: 1, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan sudut segitiga kongruen dengan syarat sd.s.sd', gen() { const p = S5(30, 80), q = S5(30, 80), r = 180 - p - q;
    return beda({ soal: `ΔABC ≅ ΔDEF (sd.s.sd) dengan ∠A = ∠D = ${p}° dan ∠B = ∠E = ${q}°. Besar ∠F adalah … derajat.`, jawab: r, label: '∠F (°)', salah: [[p, 'Itu ∠D.'], [q, 'Itu ∠E.'], [p + q, 'Itu ∠D + ∠E. Kurangkan dari 180°.']], petunjuk: ['Jumlah sudut segitiga 180°.', `∠F = 180° − ${p}° − ${q}°.`], langkah: [`∠F = 180° − ${p}° − ${q}°`, `∠F = ${r}°`] }, () => this.gen()); } },
  { id: 'L1-G4', tag: 'segitiga', level: 1, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan sudut layang-layang dengan syarat s.s.s', gen() { const p = S5(95, 130);
    return beda({ soal: `Layang-layang ABCD mempunyai AB = AD dan BC = DC. Diagonal AC membentuk ΔABC ≅ ΔADC. Bila ∠ABC = ${p}°, besar ∠ADC adalah … derajat.`, jawab: p, label: '∠ADC (°)', salah: [[180 - p, 'Sudut bersesuaian sama besar, bukan berpelurus.'], [360 - 2 * p, 'Itu jumlah dua sudut lainnya.'], [90, 'Tidak ada sudut siku-siku yang diketahui.']], petunjuk: ['ΔABC ≅ ΔADC karena s.s.s (AC sisi bersama).', 'B berpasangan dengan D.'], langkah: ['ΔABC ≅ ΔADC (s.s.s)', `∠ADC = ∠ABC = ${p}°`] }, () => this.gen()); } },
  { id: 'L2-G3', tag: 'segitiga', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan sudut segitiga kongruen dengan syarat s.sd.s', gen() { const p = S5(40, 90), r = S5(30, 70), s = 180 - p - r; if (s < 20) return this.gen(); const a = R(4, 9), b = R(4, 9);
    return beda({ soal: `Pada ΔPQR dan ΔSTU: PQ = ST = ${a} cm, ∠Q = ∠T = ${p}°, dan QR = TU = ${b} cm. Bila ∠R = ${r}°, besar ∠S adalah … derajat.`, jawab: s, label: '∠S (°)', salah: [[r, 'Itu ∠U, pasangan ∠R.'], [p, 'Itu ∠T.'], [p + r, 'Kurangkan ∠Q + ∠R dari 180°.']], petunjuk: ['ΔPQR ≅ ΔSTU (s.sd.s), jadi ∠S = ∠P.', `∠P = 180° − ${p}° − ${r}°.`], langkah: ['ΔPQR ≅ ΔSTU (s.sd.s)', `∠P = 180° − ${p}° − ${r}° = ${s}°`, `∠S = ∠P = ${s}°`] }, () => this.gen()); } },
  { id: 'L2-G4', tag: 'segitiga', level: 2, tp: 'TP3', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan lebar sungai dengan segitiga kongruen', gen() { const m = R(8, 20), n = R(15, 40);
    return beda({ soal: `Untuk mengukur lebar sungai AP, santri berjalan dari A sepanjang tepi ${m} m ke B, lalu ${m} m lagi ke C. Dari C ia berjalan tegak lurus menjauhi sungai sampai D, tempat P, B, dan D segaris. Bila CD = ${n} m, lebar sungai adalah … m.`, jawab: n, label: 'lebar (m)', salah: [[m, 'Itu AB, bukan lebar sungai.'], [2 * m, 'Itu AC.'], [m + n, 'Lebar sungai sama dengan CD, tidak dijumlahkan.']], petunjuk: ['ΔPAB ≅ ΔDCB (sd.s.sd).', 'AP berpasangan dengan CD.'], langkah: ['∠A = ∠C = 90°, AB = CB, ∠PBA = ∠DBC', 'ΔPAB ≅ ΔDCB (sd.s.sd)', `AP = CD = ${n} m`] }, () => this.gen()); } },
  { id: 'L3-G2', tag: 'segitiga', level: 3, tp: 'TP3', kognitif: 'C4', tipe: 'gen', indikator: 'Menentukan sudut layang-layang memakai segitiga kongruen dan jumlah sudut segiempat', gen() { const b = S5(90, 120), a = S5(50, 80), c = 360 - 2 * b - a; if (c < 30) return this.gen();
    return beda({ soal: `Layang-layang PQRS mempunyai PQ = PS dan QR = SR. Bila ∠PQR = ${b}° dan ∠QPS = ${a}°, besar ∠QRS adalah … derajat.`, jawab: c, label: '∠QRS (°)', salah: [[360 - b - a, 'Lupa ∠PSR, yang sama besar dengan ∠PQR.'], [b, 'Itu ∠PSR.'], [180 - a, 'Jumlah sudut segiempat 360°, dan ada dua sudut sebesar ∠PQR.']], petunjuk: ['ΔPQR ≅ ΔPSR (s.s.s), jadi ∠PSR = ∠PQR.', 'Jumlah sudut segiempat 360°.'], langkah: [`∠PSR = ∠PQR = ${b}°`, `∠QRS = 360° − ${b}° − ${b}° − ${a}°`, `∠QRS = ${c}°`] }, () => this.gen()); } },

  { id: 'L1-01', level: 1, tp: 'TP1', kognitif: 'C1', tipe: 'pg', indikator: 'Mengenali arti kongruen', soal: 'Dua bangun dikatakan kongruen bila …', opsi: ['bentuk dan ukurannya sama', 'bentuknya sama, ukurannya boleh berbeda', 'luasnya sama', 'kelilingnya sama'], kunci: 0, pembahasan: 'Kongruen berarti sisi bersesuaian sama panjang dan sudut bersesuaian sama besar.' },
  { id: 'L1-02', level: 1, tp: 'TP1', kognitif: 'C2', tipe: 'bs', indikator: 'Menghubungkan transformasi dan kekongruenan', soal: 'Segitiga dan bayangannya oleh rotasi 90° selalu kongruen.', kunci: true, pembahasan: 'Rotasi tidak mengubah bentuk dan ukuran.' },
  { id: 'L1-03', level: 1, tp: 'TP2', kognitif: 'C1', tipe: 'pg', indikator: 'Mengenali arti syarat s.sd.s', soal: 'Syarat s.sd.s berarti …', opsi: ['dua sisi dan sudut yang diapit kedua sisi itu', 'tiga sisi', 'dua sudut dan sisi yang diapitnya', 'dua sisi dan sudut yang tidak diapit'], kunci: 0, pembahasan: 'Sudutnya harus berada di antara kedua sisi.' },
  { id: 'L2-01', level: 2, tp: 'TP1', kognitif: 'C3', tipe: 'pg', indikator: 'Menentukan sisi bersesuaian dari urutan huruf', soal: 'ΔABC ≅ ΔRPQ dengan AB = 8 cm, BC = 6 cm, dan CA = 10 cm. Panjang PQ adalah …', opsi: ['6 cm', '8 cm', '10 cm', '14 cm'], kunci: 0, pembahasan: 'A ↔ R, B ↔ P, C ↔ Q, jadi PQ berpasangan dengan BC = 6 cm.' },
  { id: 'L2-02', level: 2, tp: 'TP2', kognitif: 'C2', tipe: 'bs', indikator: 'Memahami bahwa sd.sd.sd bukan syarat kongruen', soal: 'Dua segitiga yang ketiga pasang sudutnya sama besar pasti kongruen.', kunci: false, pembahasan: 'Ukurannya bisa berbeda: sebangun, belum tentu kongruen.' },
  { id: 'L2-03', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'pg', indikator: 'Menentukan syarat kongruen dari data', soal: 'Pada ΔABC dan ΔPQR diketahui ∠A = ∠P, AB = PQ, dan ∠B = ∠Q. Syarat kongruen yang dipenuhi adalah …', opsi: ['sd.s.sd', 's.sd.s', 's.s.s', 'sd.sd.sd'], kunci: 0, pembahasan: 'Sisi AB diapit sudut A dan sudut B.' },
  { id: 'L3-01', level: 3, tp: 'TP3', kognitif: 'C4', tipe: 'pg', indikator: 'Menentukan lebar sungai dengan segitiga kongruen', soal: 'Untuk mengukur lebar sungai, santri membuat ΔPAB ≅ ΔDCB dengan AB = BC = 12 m dan CD = 30 m. Lebar sungai AP adalah …', opsi: ['30 m', '12 m', '24 m', '42 m'], kunci: 0, pembahasan: 'AP berpasangan dengan CD, jadi AP = 30 m.' },
  { id: 'L3-02', level: 3, tp: 'TP3', kognitif: 'C4', tipe: 'pg', indikator: 'Menentukan sudut layang-layang', soal: 'Layang-layang PQRS mempunyai PQ = PS dan QR = SR. Bila ∠PQR = 95° dan ∠QPS = 60°, besar ∠QRS adalah …', opsi: ['110°', '95°', '205°', '60°'], kunci: 0, pembahasan: '∠PSR = ∠PQR = 95°, jadi ∠QRS = 360° − 95° − 95° − 60° = 110°.' }
];
