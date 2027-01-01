/* @file: rotasi/isi.js. Seluruh isi materi ini. Mesinnya ada di folder mesin/. */
"use strict";
/* =====================================================================
   ===================  EDIT KONTEN DI SINI  ============================
   Isi: Transformasi Geometri: Rotasi atau perputaran (Matematika, Kelas IX).
   WAKTU: tiap pertemuan 2 JP x 35 menit = 70 menit, seluruhnya 2 pertemuan = 140 menit.
   Banyak pertemuan disamakan dengan Refleksi (2 pertemuan); cocokkan dengan Promes dan ATP madrasah.
   Sudut positif berarti berlawanan arah jarum jam, sudut negatif searah jarum jam. Pusat selain O menjadi pengayaan (slide Tambahan dan soal juara).
   ===================================================================== */
const CONFIG = {
  judul: 'Rotasi (Perputaran)', mapel: 'Matematika', kelas: 'IX', fase: 'D',
  guru: 'Pak Hazz', sekolah: 'MTs An-Nawawi 01 Berjan', jenjang: 'mts', model: 'discovery',
  id: 'rotasi', singkat: 'Rotasi', pertemuan: 2, jp: 2, menitJP: 35,
  tp: { TP1: 'Menentukan koordinat bayangan titik dan bangun datar hasil rotasi 90° dan 180° dengan pusat O(0, 0), searah maupun berlawanan arah jarum jam.', TP2: 'Menentukan bayangan hasil rotasi 270° dan menjelaskan sifat-sifat rotasi, termasuk bedanya dengan refleksi.', TP3: 'Menyelesaikan masalah yang berkaitan dengan rotasi, termasuk menentukan sudut putar dari titik dan bayangannya.' },
  kbc: { cinta: ['Cinta Allah Swt. dan Rasul-Nya', 'Cinta Ilmu'], dpl: ['Penalaran kritis', 'Kemandirian'],
    integrasi: 'Jamaah tawaf mengelilingi Kakbah tujuh putaran, berlawanan arah jarum jam bila dilihat dari atas, sama dengan arah sudut positif pada rotasi. Jarum jam masjid yang terus berputar mengingatkan santri menjaga waktu salat dan waktu belajar.',
    nilai: { t: 'Jarum jam terus berputar dan waktu yang lewat tidak kembali. Satu kebiasaan apa yang ingin kamu perbaiki agar waktumu lebih bermanfaat?', contoh: 'Langsung mengambil wudu saat azan terdengar, tidak menunda sampai iqamah.' } }
};

const PENENTU_CAT = 'Pertanyaan penentu. 1 menit berpikir sendiri, angkat kartu bersama, hitung, buka jawaban. 80% ke atas: lanjut. 50 sampai 79%: murid saling menjelaskan alasan 2 menit, lalu soal lain. Di bawah 50%: tekan tombol Ulang. Yang dibahas adalah alasannya, bukan siapa yang salah. Tanpa kartu: jari 1 sampai 4.';
const TIKET_CAT = 'Tiga menit mengerjakan, dua menit mencocokkan. Minta murid yang benar 2 atau 3 soal mengangkat tangan, lalu ketik jumlahnya. Bila di bawah 80%, tujuan ini ditandai "perlu diulang" saat pertemuan diakhiri lewat Ruang guru.';
const JALUR_CAT = 'Diferensiasi proses: tujuan sama, titik mulai dan bantuannya berbeda. Dampingi dulu kelompok Mengisi. Tombol Petunjuk dan Jawaban bekerja per tingkat. Soal baru mengganti semua soal dengan angka lain.';
const JALUR_TUGAS = ['Boleh memakai petunjuk dan memutar kertas berpetak di buku untuk mengecek. Dua benar tanpa petunjuk? Pindah ke Menambah.', 'Tulis aturannya dulu, lalu ganti x dan y. Dua benar berturut-turut? Pindah ke Berbagi.', 'Selesaikan, lalu dampingi satu teman di tingkat Mengisi. Beri pertanyaan, bukan jawaban.'];
const AJAK_TIKET = 'Kerjakan sendiri di selembar kertas. Hasilnya dipakai untuk menyiapkan pertemuan berikutnya.';
const gbr = (sudut, titik, nama, buka, R = [-6, 6, -6, 6]) => bidangCermin(R, { cermin: putaranDari(sudut), titik, nama, buka });
const RINGKAS = `<table class="tb-m"><tbody><tr><th scope="col">Rotasi pusat O</th><th scope="col">(x, y) menjadi</th></tr><tr><td>90° berlawanan arah jarum jam</td><td>(−y, x)</td></tr><tr><td>90° searah jarum jam<br>= 270° berlawanan arah</td><td>(y, −x)</td></tr><tr><td>180°</td><td>(−x, −y)</td></tr></tbody></table>`;

const SLIDES = [
  /* ===== PERTEMUAN 1: ROTASI 90° DAN 180° DENGAN PUSAT O ===== */
  { tipe: 'judul', waktu: 3, n: 'Buka', p: 1, judul: 'Rotasi (Perputaran)',
    pasang: w => { adeganJam(w).tampil(1); w.querySelector('svg').setAttribute('preserveAspectRatio', 'xMidYMid meet'); }, sub: 'Jarum jam berputar mengelilingi satu titik tetap. Bagaimana aturan perputaran itu pada bidang Kartesius?',
    catatan: 'Materi ini dua pertemuan: rotasi 90° dan 180° dengan pusat O; lalu rotasi 270°, sifat rotasi, dan menentukan sudut putar. Pusat selain O menjadi pengayaan. Tekan Mulai jam saat pelajaran dimulai.' },

  { tipe: 'materi', id: 'tujuan', waktu: 2, n: 'Buka', p: 1, label: 'Tujuan', judul: 'Apa yang akan kamu capai di materi ini?', penanda: 'TP', poin: [CONFIG.tp.TP1, CONFIG.tp.TP2, CONFIG.tp.TP3],
    catatan: 'Tujuan pembelajaran ini rumusan kerja; cocokkan dengan CP dan ATP resmi madrasah.' },

  { tipe: 'cek', id: 'cek', waktu: 7, n: 'Buka', p: 1, label: 'Cek awal', judul: 'Seberapa isi gelasmu hari ini?', gelas: 'Gelas setiap orang tidak sama penuh, dan itu wajar. Kita lihat dulu isinya, lalu kita isi bersama.',
    soal: 'Kerjakan tiga soal ini di buku, sendiri, 3 menit. Tidak dinilai.',
    butir: [{ t: 'Satu putaran penuh besarnya berapa derajat? Seperempat putaran?', j: '360° dan 90°' }, { t: 'Bayangan titik (4, −1) terhadap titik asal?', j: '(−4, 1)' }, { t: 'Bayangan titik (2, 5) terhadap garis y = x?', j: '(5, 2)' }],
    jalur: ['Besar sudut putaran, dengan petunjuk', 'Refleksi terhadap titik asal', 'Refleksi terhadap garis y = x, lalu membantu teman'],
    catatan: 'Soal 1 menyiapkan besar sudut putar. Soal 2 dan 3 menyiapkan aturan tanda dan tukar koordinat yang muncul lagi pada rotasi. Masukkan jumlah murid tiap tingkat.' },

  { tipe: 'cerita', id: 'cerita1', waktu: 6, n: 'Niteni', p: 1, label: 'Dunia nyata', judul: 'Jam dinding masjid', adegan: adeganJam, detik: 60,
    kisah: ['Pukul 12.00, jarum menit jam dinding masjid menunjuk angka 12.', 'Pusat jam kita anggap titik O(0, 0). Ujung jarum menit ada di (0, 4).', 'Lima belas menit kemudian, jarum menit menunjuk angka 3.'],
    tanya: '<b>Di koordinat berapa ujung jarum menit sekarang?</b> Berapa derajat jarum itu berputar, dan ke arah mana?',
    catatan: 'Jawaban: (4, 0); jarum berputar 90° searah jarum jam dengan pusat O. Panjang jarum tidak berubah. Arahkan ke istilah rotasi atau perputaran: ada pusat, besar sudut, dan arah.' },

  { tipe: 'putar', id: 'eks1', waktu: 13, n: 'Niteni', p: 1, label: 'Eksplorasi', judul: 'Di mana bayangan titik P setelah diputar?',
    soal: [{ n: '90° berlawanan', sudut: 90, titik: [[4, 1]], nama: ['P'], R: [-6, 6, -6, 6], gerak: true, tebak: true, rumus: true, t: 'Putar P sejauh 90° <b>berlawanan arah jarum jam</b> dengan pusat O. <b>Ketuk titik tempat bayangan P</b> menurutmu, lalu tekan Cek. Geser P dan ulangi tiga kali.', a: 'Koordinatnya bertukar, lalu absis baru berganti tanda.' },
           { n: '90° searah', sudut: -90, titik: [[2, 3]], nama: ['P'], R: [-6, 6, -6, 6], gerak: true, tebak: true, rumus: true, t: 'Sekarang 90° <b>searah jarum jam</b>, seperti jarum jam di cerita tadi. Tebak dulu, cek, lalu geser P ke kuadran lain.', a: 'Koordinatnya bertukar, lalu ordinat baru berganti tanda.' },
           { n: '180°', sudut: 180, titik: [[3, 2]], nama: ['P'], R: [-6, 6, -6, 6], gerak: true, tebak: true, rumus: true, t: 'Putar setengah putaran, 180°. Apakah arahnya berpengaruh? Tebak dulu.', a: 'Kedua koordinat berganti tanda, tanpa bertukar. Searah atau berlawanan hasilnya sama.' }],
    catatan: 'Satu murid maju mengetuk tebakan, yang lain menulis di buku. Garis putus-putus dari O ke P dan ke P′ selalu sama panjang dan membentuk sudut putar. Minta murid menemukan pola di tabel sebelum aturan ditampilkan. Bila ragu, putar buku berpetak seperempat putaran sambil menahan titik O.' },

  { tipe: 'konsep', id: 'konsep1', waktu: 8, n: 'Niteni', p: 1, label: 'Konsep', judul: 'Rotasi 90° dan 180° dengan pusat O',
    tab: [{ n: 'Rotasi', h: '<p class="lead"><b>Rotasi</b> (perputaran) memutar setiap titik mengelilingi satu titik tetap, yaitu <b>pusat rotasi</b>, sejauh sudut tertentu.</p><ul><li>Jarak titik ke pusat sama dengan jarak bayangannya ke pusat.</li><li>Sudut positif: berlawanan arah jarum jam. Sudut negatif: searah jarum jam.</li></ul>' },
          { n: '90° berlawanan', h: '<p class="formula">(x, y) → (−y, x)</p><p>Tukar tempat, lalu absis baru berganti tanda. Contoh: (4, 1) → (−1, 4).</p>' },
          { n: '90° searah', h: '<p class="formula">(x, y) → (y, −x)</p><p>Tukar tempat, lalu ordinat baru berganti tanda. Contoh: (2, 3) → (3, −2). Ditulis juga rotasi −90°.</p>' },
          { n: '180°', h: '<p class="formula">(x, y) → (−x, −y)</p><p>Keduanya berganti tanda. Contoh: (3, 2) → (−3, −2).</p><p>Hasilnya sama dengan refleksi terhadap titik asal.</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Arah tertukar.</b> Berlawanan arah jarum jam memberi (−y, x); searah memberi (y, −x).</li><li><b>Lupa menukar.</b> Pada 90°, absis dan ordinat selalu bertukar tempat.</li><li><b>Menyangka jaraknya berubah.</b> Bayangan tetap sama jauh dari pusat.</li></ul>' }],
    catatan: 'Hubungkan dengan cerita jam: ujung jarum (0, 4) diputar 90° searah menjadi (4, 0), sesuai aturan (y, −x).' },

  { tipe: 'langkah', id: 'contoh1', waktu: 8, n: 'Nirokke', p: 1, label: 'Contoh', judul: 'Memutar segitiga 90° berlawanan arah jarum jam',
    soal: 'Segitiga ABC dengan A(1, 1), B(4, 1), dan C(1, 3) diputar 90° berlawanan arah jarum jam dengan pusat O. Tentukan koordinat bayangannya.',
    langkah: [['Aturan', '90° berlawanan: (x, y) → (−y, x)'], ['A′', runtut('A(1, 1) → A′(−1, 1)')], ['B′', runtut('B(4, 1) → B′(−1, 4)')], ['C′', runtut('C(1, 3) → C′(−3, 1)')]],
    gambar: k => gbr(90, [[1, 1], [4, 1], [1, 3]], ['A', 'B', 'C'], k >= 4),
    catatan: 'Cukup putar titik-titik sudutnya, lalu hubungkan. Sisi AB yang mendatar menjadi tegak: arah sisi ikut berputar 90°. Bandingkan dengan refleksi kemarin: urutan A, B, C di sini tidak berbalik arah.' },

  { tipe: 'benar-salah', id: 'bs1', waktu: 4, n: 'Nirokke', p: 1, label: 'Kuis cepat', judul: 'Benar atau salah?',
    pernyataan: [{ t: 'Rotasi 90° berlawanan arah jarum jam dengan pusat O mengubah (3, 2) menjadi (−2, 3).', j: true, a: '(x, y) → (−y, x).' }, { t: 'Rotasi 90° searah jarum jam dengan pusat O mengubah (1, 5) menjadi (−5, 1).', j: false, a: 'Itu 90° berlawanan. Searah: (5, −1).' }, { t: 'Rotasi 180° searah dan berlawanan arah jarum jam memberi bayangan yang sama.', j: true, a: 'Setengah putaran ke kiri atau ke kanan berakhir di tempat yang sama.' }, { t: 'Pusat rotasi ikut berpindah setelah diputar.', j: false, a: 'Pusat adalah titik tetap; ia tidak berpindah.' }],
    catatan: 'Murid menjawab dulu di buku, baru ketuk jawaban.' },

  { tipe: 'penentu', id: 'penentu1', waktu: 5, n: 'Nirokke', p: 1, label: 'Penentu', judul: 'Rotasi 90° dan 180° dengan pusat O', tp: ['TP1'], ulang: 'eks1',
    soal: [{ id: 'P-01', tp: 'TP1', soal: 'Bayangan titik (2, −5) oleh rotasi 90° berlawanan arah jarum jam dengan pusat O adalah …', kunci: 0, alasan: '90° berlawanan: (x, y) → (−y, x) = (5, 2).',
             opsi: [{ t: '(5, 2)' }, { t: '(−5, −2)', s: 'Itu rotasi 90° searah jarum jam.' }, { t: '(−2, 5)', s: 'Itu rotasi 180°.' }, { t: '(2, 5)', s: 'Itu refleksi terhadap sumbu x, bukan rotasi.' }] },
           { id: 'P-02', tp: 'TP1', soal: 'Bayangan titik (−3, 4) oleh rotasi 180° dengan pusat O adalah …', kunci: 0, alasan: '180°: kedua koordinat berganti tanda, tanpa bertukar.',
             opsi: [{ t: '(3, −4)' }, { t: '(−4, −3)', s: 'Itu rotasi 90° berlawanan arah jarum jam.' }, { t: '(4, 3)', s: 'Itu rotasi 90° searah jarum jam.' }, { t: '(3, 4)', s: 'Hanya absis yang berganti tanda: itu refleksi terhadap sumbu y.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur1', waktu: 9, n: 'Nirokke', p: 1, label: 'Latihan bertingkat', judul: 'Isi gelasmu dari tempatmu sekarang', durasi: 420, banyak: [2, 2, 1], tag: 'sudut', soal: 'Kerjakan soal di tingkatmu. <b>Tulis dulu aturannya, perhatikan arahnya.</b>', tugas: JALUR_TUGAS, catatan: '7 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket1', waktu: 5, n: 'Tiket', p: 1, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP1', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'Bayangan (3, −2) oleh rotasi 90° berlawanan arah jarum jam, pusat O?', j: '(2, 3)' }, { t: 'Bayangan (−4, 1) oleh rotasi 180°, pusat O?', j: '(4, −1)' }, { t: 'Bayangan (5, 2) oleh rotasi 90° searah jarum jam, pusat O?', j: '(2, −5)' }], catatan: TIKET_CAT },

  /* ===== PERTEMUAN 2: ROTASI 270°, SIFAT ROTASI, MENENTUKAN SUDUT ===== */
  { tipe: 'ingat', id: 'ingat2', waktu: 5, n: 'Ingat', p: 2, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP1'],
    soal: [{ t: 'Bayangan (1, 4) oleh rotasi 90° berlawanan arah, pusat O?', j: '(−4, 1)' }, { t: 'Bayangan (−3, −2) oleh rotasi 180°, pusat O?', j: '(3, 2)' }, { t: 'Bayangan (2, −6) oleh rotasi 90° searah, pusat O?', j: '(−6, −2)' }, { t: 'Soal lama: bayangan (4, −1) terhadap garis y = x?', j: '(−1, 4)' }],
    catatan: 'Nomor 4 mengingatkan beda refleksi garis y = x (hanya bertukar) dan rotasi 90° (bertukar lalu satu tanda berubah).' },

  { tipe: 'putar', id: 'eks2', waktu: 12, n: 'Niteni', p: 2, label: 'Eksplorasi', judul: 'Rotasi 270° dan sifat rotasi',
    soal: [{ n: '270° berlawanan', sudut: 270, titik: [[3, 2]], nama: ['P'], R: [-6, 6, -6, 6], gerak: true, tebak: true, rumus: true, t: 'Putar P sejauh 270° <b>berlawanan arah jarum jam</b>, tiga perempat putaran. Tebak dulu, cek, lalu geser P. Bandingkan aturannya dengan 90° searah.', a: 'Hasilnya sama dengan 90° searah jarum jam: (x, y) → (y, −x).' },
           { n: 'Segitiga 90°', sudut: 90, titik: [[2, 1], [5, 1], [2, 3]], nama: ['A', 'B', 'C'], R: [-6, 6, -6, 6], t: 'Segitiga ABC diputar 90° berlawanan arah jarum jam. Sebelum menekan tombol, perkirakan: apakah ukurannya berubah? Apakah urutan A, B, C tetap berlawanan arah jarum jam?', a: 'Ukuran dan bentuknya tetap, dan urutan titiknya <b>tidak</b> berbalik arah. Inilah beda rotasi dengan refleksi.' },
           { n: 'Segitiga 180°', sudut: 180, titik: [[1, 1], [4, 1], [1, 3]], nama: ['A', 'B', 'C'], R: [-6, 6, -6, 6], t: 'Segitiga ABC diputar 180°. Perhatikan sisi AB dan bayangannya A′B′. Apa hubungan keduanya?', a: 'A′B′ sejajar AB dan sama panjang, tetapi arahnya berlawanan. Rotasi 180° sama dengan refleksi terhadap titik asal.' }],
    catatan: 'Soal 1: minta murid membandingkan tabel dengan tabel 90° searah di pertemuan lalu. Soal 2 dan 3 menyiapkan sifat rotasi. Bila perlu, gunting segitiga kertas dan putar di atas buku berpetak.' },

  { tipe: 'konsep', id: 'konsep2', waktu: 6, n: 'Niteni', p: 2, label: 'Konsep', judul: 'Rotasi 270° dan sifat rotasi',
    tab: [{ n: '270°', h: '<p class="formula">(x, y) → (y, −x)</p><p>Rotasi 270° berlawanan arah jarum jam sama dengan rotasi 90° searah jarum jam, karena 270° + 90° = 360°, satu putaran penuh.</p>' },
          { n: 'Sifat', h: '<ul><li>Jarak setiap titik ke pusat tidak berubah.</li><li>Bentuk dan ukuran bangun tidak berubah.</li><li>Urutan titik tidak berbalik arah (berbeda dengan refleksi).</li><li>Pusat rotasi tidak berpindah.</li><li>Rotasi 360° mengembalikan setiap titik ke tempatnya.</li></ul>' },
          { n: 'Ringkasan', h: RINGKAS },
          { n: 'Mencari sudut', h: '<p>Bila titik dan bayangannya diketahui, coba setiap aturan:</p><ul><li>Hanya berganti tanda: 180°.</li><li>Bertukar, absis baru berganti tanda: 90° berlawanan.</li><li>Bertukar, ordinat baru berganti tanda: 90° searah (270° berlawanan).</li></ul>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Rotasi 90° dikira refleksi garis y = x.</b> Pada rotasi 90°, satu tanda ikut berubah.</li><li><b>270° dihitung tiga kali dengan arah yang salah.</b> Cukup pakai aturan 90° searah.</li><li><b>Menyangka bayangan terbalik.</b> Rotasi tidak membalik urutan titik.</li></ul>' }],
    catatan: 'Ringkasan ini boleh disalin murid ke buku sebagai kartu aturan, di samping kartu aturan refleksi.' },

  { tipe: 'langkah', id: 'contoh2', waktu: 8, n: 'Nirokke', p: 2, label: 'Contoh', judul: 'Memutar segitiga 90° searah jarum jam',
    soal: 'Segitiga PQR dengan P(1, 2), Q(4, 2), dan R(1, 4) diputar 90° searah jarum jam dengan pusat O. Tentukan koordinat bayangannya. Apakah hasilnya sama bila diputar 270° berlawanan arah?',
    langkah: [['Aturan', '90° searah: (x, y) → (y, −x)'], ['P′', runtut('P(1, 2) → P′(2, −1)')], ['Q′', runtut('Q(4, 2) → Q′(2, −4)')], ['R′', runtut('R(1, 4) → R′(4, −1)')], ['270°', 'Sama: 270° berlawanan memakai aturan (y, −x) juga.']],
    gambar: k => gbr(-90, [[1, 2], [4, 2], [1, 4]], ['P', 'Q', 'R'], k >= 4),
    catatan: 'Hitung pelan: tukar dulu, lalu ganti tanda ordinat baru. P(1, 2): ditukar (2, 1), ordinat diganti tanda (2, −1). Segitiga di kuadran I berpindah ke kuadran IV.' },

  { tipe: 'lengkapi', id: 'lengkapi2', waktu: 7, n: 'Nirokke', p: 2, label: 'Lengkapi langkah', judul: 'Bantuannya makin sedikit. Langkahmu makin banyak.',
    tahap: [{ n: 'Tinggal satu', kosong: 1, soal: 'Tentukan bayangan B(−2, 5) oleh rotasi 180° dengan pusat O.', baris: [['(x, y) → (−x, −y)', 'aturan'], ['x = −2, y = 5', 'baca koordinat'], ['B′(2, −5)', 'ganti tanda keduanya']], tanya: 'di kuadran berapa B dan B′?' },
            { n: 'Tinggal dua', kosong: 2, soal: 'Tentukan bayangan C(4, −1) oleh rotasi 90° searah jarum jam dengan pusat O.', baris: [['(x, y) → (y, −x)', 'aturan'], ['tukar: (−1, 4)', 'langkah 1'], ['C′(−1, −4)', 'ganti tanda ordinat baru']], tanya: 'apa jadinya bila arahnya berlawanan jarum jam?' },
            { n: 'Sendiri', kosong: 3, soal: 'Titik D(2, −3) diputar dengan pusat O dan bayangannya D′(3, 2). Tentukan sudut putarnya.', baris: [['coba 90° berlawanan: (−y, x)', 'pilih aturan'], ['(−(−3), 2) = (3, 2)', 'hitung'], ['90° berlawanan arah jarum jam', 'cocok dengan D′']], tanya: 'aturan mana yang memberi (−2, 3)?' }],
    catatan: 'Tahap 3 membalik arah soal: dari titik dan bayangan ke sudut putar. Jawaban pertanyaan terakhir: (−2, 3) adalah hasil rotasi 180°.' },

  { tipe: 'penentu', id: 'penentu2', waktu: 5, n: 'Nirokke', p: 2, label: 'Penentu', judul: 'Rotasi 270° dan menentukan sudut', tp: ['TP2', 'TP3'], ulang: 'eks2',
    soal: [{ id: 'P-03', tp: 'TP2', soal: 'Bayangan titik (1, 6) oleh rotasi 270° berlawanan arah jarum jam dengan pusat O adalah …', kunci: 0, alasan: '270° berlawanan = 90° searah: (x, y) → (y, −x) = (6, −1).',
             opsi: [{ t: '(6, −1)' }, { t: '(−6, 1)', s: 'Itu rotasi 90° berlawanan arah jarum jam.' }, { t: '(−1, −6)', s: 'Itu rotasi 180°.' }, { t: '(6, 1)', s: 'Itu refleksi terhadap garis y = x.' }] },
           { id: 'P-04', tp: 'TP3', soal: 'Titik (2, 5) diputar dengan pusat O dan bayangannya (−2, −5). Sudut putarnya adalah …', kunci: 0, alasan: 'Koordinat tidak bertukar dan keduanya berganti tanda: rotasi 180°.',
             opsi: [{ t: '180°' }, { t: '90° berlawanan arah jarum jam', s: '90° berlawanan memberi (−5, 2).' }, { t: '90° searah jarum jam', s: '90° searah memberi (5, −2).' }, { t: '360°', s: 'Satu putaran penuh mengembalikan titik ke (2, 5).' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur2', waktu: 6, n: 'Nirokke', p: 2, label: 'Latihan bertingkat', judul: 'Lanjutkan isi gelasmu', durasi: 300, banyak: [2, 2, 1], tag: 'lanjut', soal: 'Kerjakan soal di tingkatmu. <b>Tentukan arahnya dulu, baru aturannya.</b>', tugas: JALUR_TUGAS, catatan: '5 menit kerja, 1 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'juara', id: 'juara', waktu: 6, n: 'Nambahi', p: 2, label: 'Soal juara', judul: 'Pilih satu soal, pikirkan sampai tuntas', durasi: 300,
    aturan: 'Lima menit. Tiga menit pertama tanpa petunjuk. Tulis yang sudah dicoba, termasuk yang gagal.',
    soal: [{ id: 'J-01', tp: 'TP1', judul: 'Jarum jam masjid', t: 'Pukul 12.00 ujung jarum menit berada di (0, 4), dengan pusat jam O.<br><br><b>a.</b> Tentukan koordinat ujung jarum pukul 12.15 dan pukul 12.30.<br><b>b.</b> Pukul berapa ujung jarum berada di (−4, 0)?', petunjuk: ['Setiap 15 menit, jarum menit berputar 90° searah jarum jam.', 'Pakai (x, y) → (y, −x) berulang kali.'],
             jawab: '<b>a.</b> Pukul 12.15: (4, 0). Pukul 12.30: (0, −4). <b>b.</b> Pukul 12.45, karena (0, −4) diputar 90° searah lagi menjadi (−4, 0).' },
           { id: 'J-02', tp: 'TP2', judul: 'Rotasi atau refleksi?', t: 'Segitiga A(1, 1), B(3, 1), C(1, 2).<br><br><b>a.</b> Bayangannya A′(−1, −1), B′(−3, −1), C′(−1, −2). Sebutkan satu rotasi dan satu refleksi yang memberi hasil ini.<br><b>b.</b> Bayangan lain A″(−1, 1), B″(−1, 3), C″(−2, 1). Transformasi apa yang dipakai?', petunjuk: ['Pada a, kedua koordinat berganti tanda.', 'Pada b, cek aturan (−y, x) untuk ketiga titik.'],
             jawab: '<b>a.</b> Rotasi 180° dengan pusat O, atau refleksi terhadap titik asal. <b>b.</b> Rotasi 90° berlawanan arah jarum jam dengan pusat O: A(1, 1) → (−1, 1), B(3, 1) → (−1, 3), C(1, 2) → (−2, 1).' },
           { id: 'J-03', tp: 'TP3', judul: 'Pusat bukan O', t: 'Titik P(4, 1) diputar 90° berlawanan arah jarum jam dengan pusat (1, 1).<br><br><b>a.</b> Tentukan P′.<br><b>b.</b> Titik Q diputar 180° dengan pusat (2, 0) dan bayangannya Q′(5, −3). Tentukan Q.', petunjuk: ['Geser dulu supaya pusat pindah ke O: P menjadi (3, 0). Putar, lalu geser kembali.', 'Pada rotasi 180°, pusat tepat di tengah Q dan Q′.'],
             jawab: '<b>a.</b> (3, 0) diputar menjadi (0, 3), digeser kembali menjadi P′(1, 4). <b>b.</b> Q = (2 × 2 − 5, 2 × 0 − (−3)) = (−1, 3).' }],
    catatan: 'J-03 adalah pengayaan pusat selain O. Slide Tambahan "Pengayaan: pusat bukan O" bisa dipakai untuk membahasnya. Soal yang tidak terpakai menjadi tugas asrama.' },

  { tipe: 'karya', id: 'karya', waktu: 7, n: 'Nambahi', p: 2, label: 'Karya', judul: 'Pilih bentuk karyamu', durasi: 300,
    soal: 'Tunjukkan pemahamanmu dengan cara yang paling kamu sukai. Kelompok 3 atau 4 santri, cukup setengah halaman buku.',
    pilihan: [
      { t: '<b>Motif</b> dari satu bangun yang diputar 90° empat kali dengan pusat O.', c: 'Titik (3, 1) ke (−1, 3), lalu (−3, −1), (1, −3), dan kembali ke (3, 1).' },
      { t: '<b>Teka-teki "tebak putarannya"</b>: tulis titik dan bayangannya, teman menebak.', c: 'P(2, 5) menjadi P′(−2, −5). Rotasi 180° dengan pusat O, karena kedua tandanya berubah.' },
      { t: 'Jelaskan <b>mengapa 90° searah jarum jam sama dengan 270° berlawanan arah</b>.', c: 'Satu putaran 360°, dan 90 + 270 = 360. Keduanya berhenti di tempat yang sama.' }],
    catatan: 'Nambahi dan diferensiasi produk: kelompok memilih menggambar, menulis, atau berbicara. Kriterianya sama untuk ketiganya: benar, jelas, ada alasan. 5 menit bekerja, 2 menit bertukar karya dengan kelompok sebelah; yang memilih berbicara menyampaikannya saat bertukar. Ketuk Contoh hanya bila kelompok buntu. Karya yang belum selesai diteruskan di asrama.' },

  { tipe: 'refleksi', id: 'refleksi', waktu: 3, n: 'Tutup', p: 2, label: 'Refleksi', judul: 'Sekarang, seberapa penuh gelasmu?',
    tujuan: [{ t: 'Aku bisa memutar titik 90° dan 180° dengan pusat O, searah maupun berlawanan arah jarum jam.', ulang: 'eks1' }, { t: 'Aku bisa memutar 270° dan menyebut sifat rotasi serta bedanya dengan refleksi.', ulang: 'eks2' }, { t: 'Aku bisa menentukan sudut putar bila titik dan bayangannya diketahui.', ulang: 'penentu2' }],
    tiket: 'Jelaskan kepada temanmu: <b>apa beda rotasi 90° berlawanan arah jarum jam dan refleksi terhadap garis y = x?</b>',
    contoh: 'Keduanya menukar absis dan ordinat. Pada rotasi 90° berlawanan, absis baru berganti tanda; pada refleksi garis y = x, tidak ada tanda yang berubah. Rotasi juga tidak membalik urutan titik.',
    catatan: 'Penilaian diri 1 menit, penjelasan berpasangan 2 menit.' },

  { tipe: 'ingat', id: 'tiket2', waktu: 4, n: 'Tutup', p: 2, label: 'Tiket keluar', judul: 'Tiga soal penutup', hitung: true, tp: 'TP2', durasi: 180, ajakan: 'Kerjakan sendiri di selembar kertas. Hasilnya menentukan bagian yang diulang sebelum materi berikutnya.',
    soal: [{ t: 'Bayangan (−5, 2) oleh rotasi 270° berlawanan arah jarum jam, pusat O?', j: '(2, 5)' }, { t: 'Titik (3, −1) diputar dengan pusat O menjadi (1, 3). Sudut putarnya?', j: '90° berlawanan arah jarum jam' }, { t: 'Segitiga diputar 90°. Sisi AB = 5 cm. Panjang A′B′?', j: '5 cm' }],
    catatan: TIKET_CAT },

  { tipe: 'rekap', waktu: 1, n: 'Tutup', p: 2, label: 'Rekap', judul: 'Hasil belajarmu di materi ini', catatan: 'Tutup dengan rekap. Tandai "Materi ini sudah selesai" saat mengakhiri pertemuan.' },

  /* ===== TAMBAHAN ===== */
  { tipe: 'benar-salah', id: 'bs2', waktu: 0, n: 'Tambahan', p: 0, label: 'Kuis cepat', judul: 'Benar atau salah?',
    pernyataan: [{ t: 'Rotasi 270° berlawanan arah jarum jam sama dengan rotasi 90° searah jarum jam.', j: true, a: '270° + 90° = 360°, satu putaran penuh.' }, { t: 'Setelah diputar, luas segitiga menjadi lebih besar.', j: false, a: 'Rotasi tidak mengubah bentuk dan ukuran.' }, { t: 'Pada rotasi, urutan titik A, B, C berbalik arah seperti pada refleksi.', j: false, a: 'Rotasi menjaga arah urutan; refleksi yang membaliknya.' }, { t: 'Rotasi 180° dengan pusat O memberi hasil yang sama dengan refleksi terhadap titik asal.', j: true, a: 'Keduanya (x, y) → (−x, −y).' }],
    catatan: 'Murid menjawab dulu di buku, baru ketuk jawaban.' },

  { tipe: 'putar', id: 'pengayaan', waktu: 0, n: 'Tambahan', p: 0, label: 'Pengayaan', judul: 'Pengayaan: pusat bukan O',
    soal: [{ n: 'Pusat (1, 1), 90°', sudut: 90, pusat: [1, 1], titik: [[4, 1]], nama: ['P'], R: [-6, 6, -6, 6], gerak: true, tebak: true, rumus: true, t: 'Pusatnya titik emas (1, 1). Putar P sejauh 90° berlawanan arah jarum jam. Hitung dulu letak P dari pusat, lalu tebak.', a: 'Geser pusat ke O, putar dengan aturan (−y, x), lalu geser kembali.' },
           { n: 'Pusat (2, 0), 180°', sudut: 180, pusat: [2, 0], titik: [[5, -3]], nama: ['P'], R: [-6, 6, -6, 6], gerak: true, tebak: true, rumus: true, t: 'Pusatnya (2, 0). Putar P sejauh 180°. Pusat selalu tepat di tengah P dan P′.', a: 'Pada rotasi 180° dengan pusat (a, b): (x, y) → (2a − x, 2b − y).' }],
    catatan: 'Pengayaan untuk murid yang sudah mahir, atau pembahasan soal juara J-03.' },
  { tipe: 'kuis', id: 'kuis', waktu: 0, n: 'Tambahan', p: 0, label: 'Kuis', judul: 'Cek pemahamanmu', jumlah: { 1: 2, 2: 2, 3: 1 }, catatan: 'Lima soal acak dari seluruh materi, jadi dipakai sesudah pertemuan 2.' },
  { tipe: 'latihan', id: 'latihan', waktu: 0, n: 'Tambahan', p: 0, label: 'Latihan tambahan', judul: 'Soal selalu baru', levelNama: ['Satu langkah', 'Dua langkah', 'Bernalar'], catatan: 'Soal dibuat acak dengan angka berbeda dari seluruh materi.' }
];

/* BANK SOAL. tag: sudut (rotasi 90° dan 180° pusat O), lanjut (270°, sifat, mencari sudut, rotasi berurutan). Bentuk butirnya dijelaskan di plsv/isi.js. */
const NZ = [-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6];
/* Membuat ulang soal bila jawaban dan pengecohnya ada yang sama. */
const beda = (o, ulang) => new Set([o.jawab, ...o.salah.map(s => s[0])]).size === o.salah.length + 1 ? o : ulang();
const BL = '90° berlawanan arah jarum jam', SR = '90° searah jarum jam';
const BANK = [
  { id: 'L1-G1', tag: 'sudut', level: 1, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan absis bayangan rotasi 90° berlawanan arah jarum jam', gen() { const x = P(NZ), y = P(NZ);
    return beda({ soal: `Titik A${ko(x, y)} diputar ${BL} dengan pusat O. Absis bayangannya adalah …`, jawab: -y, label: 'absis A′', salah: [[y, 'Absis baru adalah lawan ordinat asal: −y.'], [-x, 'Koordinat harus ditukar dulu.'], [x, 'Itu ordinat bayangannya.']], petunjuk: ['90° berlawanan: (x, y) → (−y, x).', `Absis bayangan = −(${tanda(y)}).`], langkah: [`A${ko(x, y)} → A′${ko(-y, x)}`, `Absis A′ = ${tanda(-y)}`] }, () => this.gen()); } },
  { id: 'L1-G2', tag: 'sudut', level: 1, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan ordinat bayangan rotasi 180°', gen() { const x = P(NZ), y = P(NZ);
    return beda({ soal: `Titik B${ko(x, y)} diputar 180° dengan pusat O. Ordinat bayangannya adalah …`, jawab: -y, label: 'ordinat B′', salah: [[y, 'Pada rotasi 180°, tanda ordinat berganti.'], [-x, 'Koordinat tidak ditukar pada rotasi 180°.'], [x, 'Itu absis asal.']], petunjuk: ['180°: (x, y) → (−x, −y).', `Ordinat bayangan = −(${tanda(y)}).`], langkah: [`B${ko(x, y)} → B′${ko(-x, -y)}`, `Ordinat B′ = ${tanda(-y)}`] }, () => this.gen()); } },
  { id: 'L2-G1', tag: 'sudut', level: 2, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan koordinat bayangan rotasi 90° searah jarum jam', gen() { const x = P(NZ), y = P(NZ), tX = R(0, 1) === 1;
    return beda({ soal: `Titik C${ko(x, y)} diputar ${SR} dengan pusat O. ${tX ? 'Absis' : 'Ordinat'} bayangannya adalah …`, jawab: tX ? y : -x, label: tX ? 'absis C′' : 'ordinat C′',
      salah: tX ? [[-y, 'Itu absis pada rotasi 90° berlawanan arah.'], [x, 'Koordinat harus ditukar dulu.'], [-x, 'Itu ordinat bayangannya.']] : [[x, 'Itu ordinat pada rotasi 90° berlawanan arah.'], [y, 'Itu absis bayangannya.'], [-y, 'Koordinat harus ditukar dulu.']],
      petunjuk: ['90° searah: (x, y) → (y, −x).', `C′${ko(y, -x)}.`], langkah: [`C${ko(x, y)} → C′${ko(y, -x)}`, `${tX ? 'Absis' : 'Ordinat'} C′ = ${tanda(tX ? y : -x)}`] }, () => this.gen()); } },
  { id: 'L2-G2', tag: 'sudut', level: 2, tp: 'TP3', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan titik asal dari bayangan rotasi 90° berlawanan arah jarum jam', gen() { const x = P(NZ), y = P(NZ);
    return beda({ soal: `Titik D diputar ${BL} dengan pusat O dan bayangannya D′${ko(x, y)}. Absis titik D adalah …`, jawab: y, label: 'absis D', salah: [[-y, 'Itu bila D′ diputar lagi ke arah yang sama. Putar balik searah jarum jam.'], [x, 'Itu absis D′.'], [-x, 'Itu ordinat D.']], petunjuk: ['Untuk kembali, putar D′ sejauh 90° searah jarum jam.', `90° searah: (x, y) → (y, −x).`], langkah: [`D′${ko(x, y)} diputar balik 90° searah`, `D${ko(y, -x)}`, `Absis D = ${tanda(y)}`] }, () => this.gen()); } },
  { id: 'L3-G1', tag: 'sudut', level: 3, tp: 'TP3', kognitif: 'C4', tipe: 'gen', indikator: 'Menentukan bayangan dua rotasi berurutan dengan pusat O', gen() { const x = P(NZ), y = P(NZ), dua90 = R(0, 1) === 1, A1 = [-y, x], A2 = dua90 ? [-x, -y] : [y, -x];
    return beda({ soal: `Titik E${ko(x, y)} diputar ${BL} dengan pusat O, lalu hasilnya diputar ${dua90 ? 'lagi ' + BL : '180°'} dengan pusat yang sama. Jumlah absis dan ordinat bayangan akhirnya adalah …`, jawab: A2[0] + A2[1], label: 'x + y',
      salah: [[A1[0] + A1[1], 'Itu jumlah setelah rotasi pertama saja.'], [x + y, 'Titik belum kembali ke tempat semula; jumlah sudutnya belum 360°.'], [dua90 ? y - x : -x - y, dua90 ? 'Itu hasil 270°, bukan 180°.' : 'Itu hasil 180°, padahal jumlah sudutnya 270°.']],
      petunjuk: [`Rotasi pertama: E′${ko(...A1)}.`, `Jumlah sudutnya ${dua90 ? '180°: (−x, −y)' : '270° berlawanan = 90° searah: (y, −x)'}.`], langkah: [`E${ko(x, y)} → E′${ko(...A1)}`, `E′ → E″${ko(...A2)}`, `${tanda(A2[0])} + ${tanda(A2[1])} = ${tanda(A2[0] + A2[1])}`] }, () => this.gen()); } },

  { id: 'L1-G3', tag: 'lanjut', level: 1, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan ordinat bayangan rotasi 270° berlawanan arah jarum jam', gen() { const x = P(NZ), y = P(NZ);
    return beda({ soal: `Titik F${ko(x, y)} diputar 270° berlawanan arah jarum jam dengan pusat O. Ordinat bayangannya adalah …`, jawab: -x, label: 'ordinat F′', salah: [[x, 'Itu ordinat pada rotasi 90° berlawanan arah. 270° berlawanan sama dengan 90° searah.'], [y, 'Itu absis bayangannya.'], [-y, 'Itu ordinat pada rotasi 180°.']], petunjuk: ['270° berlawanan = 90° searah: (x, y) → (y, −x).', `F′${ko(y, -x)}.`], langkah: [`F${ko(x, y)} → F′${ko(y, -x)}`, `Ordinat F′ = ${tanda(-x)}`] }, () => this.gen()); } },
  { id: 'L1-G4', tag: 'lanjut', level: 1, tp: 'TP2', kognitif: 'C2', tipe: 'gen', indikator: 'Menggunakan sifat rotasi: panjang ruas garis tetap', gen() { const a = R(1, 3), b = R(a + 2, 6);
    return beda({ soal: `Ruas garis AB dengan A(${a}, 0) dan B(${b}, 0) diputar ${BL} dengan pusat O. Panjang A′B′ adalah … satuan.`, jawab: b - a, label: 'panjang A′B′', salah: [[a + b, 'Panjang ruas mendatar adalah selisih absis, bukan jumlahnya.'], [b, 'Itu jarak B ke pusat, bukan panjang A′B′.'], [2 * (b - a), 'Rotasi tidak mengubah ukuran.']], petunjuk: ['Rotasi tidak mengubah panjang.', `Hitung panjang AB: ${b} − ${a}.`], langkah: [`A′(0, ${a}), B′(0, ${b})`, `A′B′ = AB = ${b} − ${a} = ${b - a}`] }, () => this.gen()); } },
  { id: 'L2-G3', tag: 'lanjut', level: 2, tp: 'TP3', kognitif: 'C4', tipe: 'gen', indikator: 'Menentukan besar sudut putar dari titik dan bayangannya', gen() { const x = P(NZ), y = P(NZ); if (x === y || x === -y) return this.gen(); const s = P([90, 180, 270]), b = s === 90 ? [-y, x] : s === 180 ? [-x, -y] : [y, -x];
    const pesan = { 90: '90° berlawanan memberi ' + ko(-y, x) + '.', 180: '180° memberi ' + ko(-x, -y) + '.', 270: '270° berlawanan memberi ' + ko(y, -x) + '.', 360: 'Satu putaran penuh mengembalikan titik ke tempatnya.' };
    return { soal: `Titik G${ko(x, y)} diputar berlawanan arah jarum jam dengan pusat O dan bayangannya G′${ko(...b)}. Besar sudut putarnya adalah … derajat.`, jawab: s, label: 'sudut (°)', salah: [90, 180, 270, 360].filter(v => v !== s).map(v => [v, pesan[v]]).slice(0, 3),
      petunjuk: ['Lihat dulu: apakah koordinatnya bertukar?', 'Bertukar dan absis baru berganti tanda: 90°. Hanya berganti tanda: 180°. Bertukar dan ordinat baru berganti tanda: 270°.'], langkah: [`G${ko(x, y)} → G′${ko(...b)}`, s === 180 ? 'Tidak bertukar, keduanya berganti tanda' : s === 90 ? 'Bertukar, absis baru berganti tanda: (−y, x)' : 'Bertukar, ordinat baru berganti tanda: (y, −x)', `Sudut putar ${s}°`] }; } },
  { id: 'L2-G4', tag: 'lanjut', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan koordinat yang belum diketahui dari rotasi 90°', gen() { const a = P(NZ), k = P(NZ);
    return beda({ soal: `Titik H(a, ${tanda(k)}) diputar ${BL} dengan pusat O dan bayangannya H′(${tanda(-k)}, ${tanda(a)}). Nilai a adalah …`, jawab: a, label: 'a', salah: [[-a, 'Ordinat bayangan sama dengan absis asal, tanpa ganti tanda.'], [-k, 'Itu absis H′.'], [k, 'Itu ordinat H.']], petunjuk: ['90° berlawanan: (a, y) → (−y, a).', 'Ordinat H′ sama dengan a.'], langkah: [`H(a, ${tanda(k)}) → H′(${tanda(-k)}, a)`, `a = ${tanda(a)}`] }, () => this.gen()); } },
  { id: 'L3-G2', tag: 'lanjut', level: 3, tp: 'TP3', kognitif: 'C4', tipe: 'gen', indikator: 'Menentukan bayangan rotasi yang diikuti refleksi', gen() { const x = P(NZ), y = P(NZ), sbX = R(0, 1) === 1, A1 = [-y, x], A2 = sbX ? [-y, -x] : [y, x];
    return beda({ soal: `Titik K${ko(x, y)} diputar ${BL} dengan pusat O, lalu hasilnya dicerminkan terhadap ${sbX ? 'sumbu x' : 'sumbu y'}. ${sbX ? 'Ordinat' : 'Absis'} bayangan akhirnya adalah …`, jawab: sbX ? A2[1] : A2[0], label: sbX ? 'ordinat K″' : 'absis K″',
      salah: sbX ? [[x, 'Itu ordinat setelah rotasi saja.'], [-y, 'Itu absis bayangan akhir.'], [y, 'Putar dulu (−y, x), baru ganti tanda ordinat.']] : [[-y, 'Itu absis setelah rotasi saja.'], [x, 'Itu ordinat bayangan akhir.'], [-x, 'Putar dulu (−y, x), baru ganti tanda absis.']],
      petunjuk: [`Rotasi: K′${ko(...A1)}.`, `Cermin ${sbX ? 'sumbu x: ordinat' : 'sumbu y: absis'} berganti tanda.`], langkah: [`K${ko(x, y)} → K′${ko(...A1)}`, `K′ → K″${ko(...A2)}`, `${sbX ? 'Ordinat' : 'Absis'} K″ = ${tanda(sbX ? A2[1] : A2[0])}`] }, () => this.gen()); } },

  { id: 'L1-01', level: 1, tp: 'TP1', kognitif: 'C3', tipe: 'pg', indikator: 'Menentukan bayangan rotasi 90° berlawanan arah jarum jam', soal: 'Bayangan titik A(3, 1) oleh rotasi 90° berlawanan arah jarum jam dengan pusat O adalah …', opsi: ['(−1, 3)', '(1, −3)', '(−3, −1)', '(3, −1)'], kunci: 0, pembahasan: '(x, y) → (−y, x), jadi (−1, 3).' },
  { id: 'L1-02', level: 1, tp: 'TP2', kognitif: 'C2', tipe: 'bs', indikator: 'Memahami sifat rotasi', soal: 'Rotasi tidak mengubah bentuk dan ukuran bangun datar.', kunci: true, pembahasan: 'Setiap titik tetap sama jauh dari pusat, jadi bentuk dan ukurannya tetap.' },
  { id: 'L1-03', level: 1, tp: 'TP1', kognitif: 'C1', tipe: 'pg', indikator: 'Mengenali aturan rotasi 180°', soal: 'Rotasi 180° dengan pusat O mengubah titik (x, y) menjadi …', opsi: ['(−x, −y)', '(−y, x)', '(y, −x)', '(y, x)'], kunci: 0, pembahasan: 'Kedua koordinat berganti tanda tanpa bertukar.' },
  { id: 'L2-01', level: 2, tp: 'TP1', kognitif: 'C3', tipe: 'pg', indikator: 'Menentukan bayangan rotasi 90° searah jarum jam', soal: 'Bayangan titik P(−2, 5) oleh rotasi 90° searah jarum jam dengan pusat O adalah …', opsi: ['(5, 2)', '(−5, −2)', '(2, −5)', '(−5, 2)'], kunci: 0, pembahasan: '(x, y) → (y, −x) = (5, 2).' },
  { id: 'L2-02', level: 2, tp: 'TP2', kognitif: 'C2', tipe: 'pg', indikator: 'Memahami rotasi 270°', soal: 'Rotasi 270° berlawanan arah jarum jam dengan pusat O sama dengan …', opsi: ['rotasi 90° searah jarum jam', 'rotasi 90° berlawanan arah jarum jam', 'rotasi 180°', 'refleksi terhadap sumbu y'], kunci: 0, pembahasan: '270° + 90° = 360°, jadi tiga perempat putaran ke kiri berakhir di tempat yang sama dengan seperempat putaran ke kanan.' },
  { id: 'L2-03', level: 2, tp: 'TP2', kognitif: 'C2', tipe: 'bs', indikator: 'Membedakan rotasi dan refleksi', soal: 'Pada rotasi, urutan titik sudut segitiga berbalik arah seperti pada refleksi.', kunci: false, pembahasan: 'Rotasi menjaga arah urutan titik; yang membaliknya adalah refleksi.' },
  { id: 'L3-01', level: 3, tp: 'TP3', kognitif: 'C4', tipe: 'pg', indikator: 'Menentukan sudut putar dari titik dan bayangannya', soal: 'Titik A(4, −1) diputar dengan pusat O dan bayangannya A′(1, 4). Sudut putarnya adalah …', opsi: ['90° berlawanan arah jarum jam', '90° searah jarum jam', '180°', '270° berlawanan arah jarum jam'], kunci: 0, pembahasan: '(−y, x) = (1, 4): rotasi 90° berlawanan arah jarum jam.' },
  { id: 'L3-02', level: 3, tp: 'TP3', kognitif: 'C4', tipe: 'pg', indikator: 'Menentukan bayangan dua rotasi berurutan', soal: 'Titik B(2, 3) diputar 90° berlawanan arah jarum jam dengan pusat O sebanyak dua kali. Bayangan akhirnya adalah …', opsi: ['(−2, −3)', '(−3, 2)', '(3, −2)', '(2, 3)'], kunci: 0, pembahasan: '(2, 3) → (−3, 2) → (−2, −3). Dua kali 90° sama dengan 180°.' }
];
