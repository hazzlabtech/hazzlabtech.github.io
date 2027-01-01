/* @file: refleksi/isi.js. Seluruh isi materi ini. Mesinnya ada di folder mesin/. */
"use strict";
/* =====================================================================
   ===================  EDIT KONTEN DI SINI  ============================
   Isi: Transformasi Geometri: Refleksi atau pencerminan (Matematika, Kelas IX).
   WAKTU: tiap pertemuan 2 JP x 35 menit = 70 menit, seluruhnya 2 pertemuan = 140 menit.
   Banyak pertemuan dipilih guru (2 pertemuan); urutan subbab mengikuti kebiasaan buku kelas IX. Cocokkan dengan Promes dan ATP madrasah.
   Garis x = h dan y = k menjadi pengayaan (slide Tambahan dan soal juara).
   ===================================================================== */
const CONFIG = {
  judul: 'Refleksi (Pencerminan)', mapel: 'Matematika', kelas: 'IX', fase: 'D',
  guru: 'Pak Hazz', sekolah: 'MTs An-Nawawi 01 Berjan', jenjang: 'mts', model: 'discovery',
  id: 'refleksi', singkat: 'Refleksi', pertemuan: 2, jp: 2, menitJP: 35,
  tp: { TP1: 'Menentukan koordinat bayangan titik dan bangun datar hasil refleksi terhadap sumbu x, sumbu y, dan titik asal.', TP2: 'Menentukan bayangan hasil refleksi terhadap garis y = x dan garis y = −x, serta menjelaskan sifat-sifat refleksi.', TP3: 'Menyelesaikan masalah yang berkaitan dengan refleksi, termasuk menentukan cermin dari titik dan bayangannya.' },
  kbc: { cinta: ['Cinta Allah Swt. dan Rasul-Nya', 'Cinta Diri dan Sesama Manusia'], dpl: ['Penalaran kritis', 'Kreativitas'],
    integrasi: 'Simetri pada sayap kupu-kupu, daun, dan wajah manusia mengajak santri mengagumi ciptaan Allah. Bercermin juga mengingatkan untuk menilai diri sendiri: merapikan penampilan sekaligus memperbaiki sikap kepada teman.',
    nilai: { t: 'Saat bercermin sebelum berangkat ke masjid, apa yang bisa kamu periksa selain kerapian pakaian?', contoh: 'Niat, sikap kepada teman, dan janji yang belum ditepati.' } }
};

const PENENTU_CAT = 'Pertanyaan penentu. 1 menit berpikir sendiri, angkat kartu bersama, hitung, buka jawaban. 80% ke atas: lanjut. 50 sampai 79%: murid saling menjelaskan alasan 2 menit, lalu soal lain. Di bawah 50%: tekan tombol Ulang. Yang dibahas adalah alasannya, bukan siapa yang salah. Tanpa kartu: jari 1 sampai 4.';
const TIKET_CAT = 'Tiga menit mengerjakan, dua menit mencocokkan. Minta murid yang benar 2 atau 3 soal mengangkat tangan, lalu ketik jumlahnya. Bila di bawah 80%, tujuan ini ditandai "perlu diulang" saat pertemuan diakhiri lewat Ruang guru.';
const JALUR_CAT = 'Diferensiasi proses: tujuan sama, titik mulai dan bantuannya berbeda. Dampingi dulu kelompok Mengisi. Tombol Petunjuk dan Jawaban bekerja per tingkat. Soal baru mengganti semua soal dengan angka lain.';
const JALUR_TUGAS = ['Boleh memakai petunjuk dan menggambar titiknya di bidang berpetak. Dua benar tanpa petunjuk? Pindah ke Menambah.', 'Tulis aturannya dulu, lalu ganti x dan y. Dua benar berturut-turut? Pindah ke Berbagi.', 'Selesaikan, lalu dampingi satu teman di tingkat Mengisi. Beri pertanyaan, bukan jawaban.'];
const AJAK_TIKET = 'Kerjakan sendiri di selembar kertas. Hasilnya dipakai untuk menyiapkan pertemuan berikutnya.';
const gbr = (g, titik, nama, buka, R = [-6, 6, -6, 6], h = 0) => bidangCermin(R, { cermin: cerminDari(g, h), titik, nama, buka, jarak: true });
const RINGKAS = `<table class="tb-m"><tbody><tr><th scope="col">Cermin</th><th scope="col">(x, y) menjadi</th></tr><tr><td>sumbu x</td><td>(x, −y)</td></tr><tr><td>sumbu y</td><td>(−x, y)</td></tr><tr><td>titik asal O</td><td>(−x, −y)</td></tr><tr><td>garis y = x</td><td>(y, x)</td></tr><tr><td>garis y = −x</td><td>(−y, −x)</td></tr></tbody></table>`;

const SLIDES = [
  /* ===== PERTEMUAN 1: SUMBU X, SUMBU Y, TITIK ASAL ===== */
  { tipe: 'judul', waktu: 3, n: 'Buka', p: 1, judul: 'Refleksi (Pencerminan)',
    pasang: w => { adeganKolam(w).tampil(1); w.querySelector('svg').setAttribute('preserveAspectRatio', 'xMidYMid meet'); }, sub: 'Bayangan di cermin dan di permukaan air selalu sama jauhnya dari cermin. Bagaimana aturannya pada bidang Kartesius?',
    catatan: 'Materi ini dua pertemuan: refleksi terhadap sumbu x, sumbu y, dan titik asal; lalu terhadap garis y = x dan y = −x beserta sifat refleksi. Garis x = h dan y = k menjadi pengayaan. Tekan Mulai jam saat pelajaran dimulai.' },

  { tipe: 'materi', id: 'tujuan', waktu: 2, n: 'Buka', p: 1, label: 'Tujuan', judul: 'Apa yang akan kamu capai di materi ini?', penanda: 'TP', poin: [CONFIG.tp.TP1, CONFIG.tp.TP2, CONFIG.tp.TP3],
    catatan: 'Tujuan pembelajaran ini rumusan kerja; cocokkan dengan CP dan ATP resmi madrasah.' },

  { tipe: 'cek', id: 'cek', waktu: 7, n: 'Buka', p: 1, label: 'Cek awal', judul: 'Seberapa isi gelasmu hari ini?', gelas: 'Gelas setiap orang tidak sama penuh, dan itu wajar. Kita lihat dulu isinya, lalu kita isi bersama.',
    soal: 'Kerjakan tiga soal ini di buku, sendiri, 3 menit. Tidak dinilai.',
    butir: [{ t: 'Titik (3, −2) terletak di kuadran berapa?', j: 'Kuadran IV' }, { t: 'Titik (1, 3) ditranslasi oleh T(−2, 4). Bayangannya?', j: '(−1, 7)' }, { t: 'Berapa −(−4)?', j: '4' }],
    jalur: ['Membaca letak titik, dengan petunjuk', 'Translasi titik', 'Lawan bilangan negatif, lalu membantu teman'],
    catatan: 'Soal 1 menyiapkan pembacaan koordinat, soal 3 menyiapkan tanda pada aturan refleksi. Masukkan jumlah murid tiap tingkat.' },

  { tipe: 'cerita', id: 'cerita1', waktu: 6, n: 'Niteni', p: 1, label: 'Dunia nyata', judul: 'Menara di kolam pondok', adegan: adeganKolam, detik: 60,
    kisah: ['Sore hari, air kolam di halaman pondok tenang seperti cermin.', 'Menara masjid di tepi kolam tampak terbalik di dalam air.', 'Ujung menara berada 6 m di atas permukaan air.'],
    tanya: '<b>Seberapa dalam ujung bayangan menara tampak di bawah permukaan air?</b> Mengapa bayangannya terbalik?',
    catatan: 'Jawaban: 6 m di bawah permukaan. Permukaan air berperan sebagai cermin; benda dan bayangannya sama jauh dari cermin. Arahkan ke istilah refleksi atau pencerminan.' },

  { tipe: 'cermin', id: 'eks1', waktu: 13, n: 'Niteni', p: 1, label: 'Eksplorasi', judul: 'Di mana bayangan titik P?',
    soal: [{ n: 'Sumbu x', g: 'x', titik: [[3, 2]], nama: ['P'], R: [-6, 6, -6, 6], gerak: true, tebak: true, rumus: true, t: 'Cerminnya sumbu x. <b>Ketuk titik tempat bayangan P</b> menurutmu, lalu tekan Cek. Geser P dengan tombol panah dan ulangi tiga kali.', a: 'Absisnya tetap, ordinatnya berganti tanda.' },
           { n: 'Sumbu y', g: 'y', titik: [[2, 3]], nama: ['P'], R: [-6, 6, -6, 6], gerak: true, tebak: true, rumus: true, t: 'Cerminnya sumbu y. Tebak dulu, cek, lalu geser P ke kuadran lain.', a: 'Ordinatnya tetap, absisnya berganti tanda.' },
           { n: 'Titik asal', g: 'O', titik: [[3, 2]], nama: ['P'], R: [-6, 6, -6, 6], gerak: true, tebak: true, rumus: true, t: 'Cerminnya titik asal O(0, 0). Bayangan P ada di seberang O, sama jauhnya. Tebak dulu.', a: 'Absis dan ordinatnya sama-sama berganti tanda.' }],
    catatan: 'Satu murid maju mengetuk tebakan, yang lain menulis di buku. Tabel di samping mencatat setiap posisi; minta murid menemukan polanya sendiri sebelum aturan ditampilkan. Belah ketupat hitam adalah titik tengah P dan P′, selalu tepat di cermin.' },

  { tipe: 'konsep', id: 'konsep1', waktu: 8, n: 'Niteni', p: 1, label: 'Konsep', judul: 'Refleksi terhadap sumbu dan titik asal',
    tab: [{ n: 'Refleksi', h: '<p class="lead"><b>Refleksi</b> (pencerminan) memindahkan setiap titik ke seberang cermin dengan jarak yang sama.</p><ul><li>Garis penghubung titik dan bayangannya tegak lurus cermin.</li><li>Titik tengahnya tepat di cermin.</li></ul>' },
          { n: 'Sumbu x', h: '<p class="formula">(x, y) → (x, −y)</p><p>Absis tetap, ordinat berganti tanda. Contoh: (3, 2) → (3, −2).</p>' },
          { n: 'Sumbu y', h: '<p class="formula">(x, y) → (−x, y)</p><p>Ordinat tetap, absis berganti tanda. Contoh: (2, 3) → (−2, 3).</p>' },
          { n: 'Titik asal', h: '<p class="formula">(x, y) → (−x, −y)</p><p>Keduanya berganti tanda. Contoh: (3, 2) → (−3, −2).</p><p>Hasilnya sama dengan dicerminkan terhadap sumbu x, lalu terhadap sumbu y.</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Tertukar sumbu.</b> Cermin sumbu x mengubah ordinat (y), bukan absis.</li><li><b>Lupa tanda negatif.</b> Bayangan (−4, 1) terhadap sumbu y adalah (4, 1).</li><li><b>Menggeser, bukan mencerminkan.</b> Bayangan selalu di seberang cermin.</li></ul>' }],
    catatan: 'Hubungkan kembali dengan cerita kolam: permukaan air seperti sumbu x.' },

  { tipe: 'langkah', id: 'contoh1', waktu: 8, n: 'Nirokke', p: 1, label: 'Contoh', judul: 'Mencerminkan segitiga terhadap sumbu y',
    soal: 'Segitiga ABC dengan A(1, 2), B(4, 2), dan C(1, 5) dicerminkan terhadap sumbu y. Tentukan koordinat bayangannya.',
    langkah: [['Aturan', 'Sumbu y: (x, y) → (−x, y)'], ['A′', runtut('A(1, 2) → A′(−1, 2)')], ['B′', runtut('B(4, 2) → B′(−4, 2)')], ['C′', runtut('C(1, 5) → C′(−1, 5)')]],
    gambar: k => gbr('y', [[1, 2], [4, 2], [1, 5]], ['A', 'B', 'C'], k >= 4),
    catatan: 'Tekankan: cukup cerminkan titik-titik sudutnya, lalu hubungkan. Perhatikan urutan A, B, C pada bayangan berbalik arah putar.' },

  { tipe: 'benar-salah', id: 'bs1', waktu: 4, n: 'Nirokke', p: 1, label: 'Kuis cepat', judul: 'Benar atau salah?',
    pernyataan: [{ t: 'Bayangan (5, −2) terhadap sumbu x adalah (5, 2).', j: true, a: 'Absis tetap, ordinat berganti tanda.' }, { t: 'Bayangan (−3, 4) terhadap sumbu y adalah (−3, −4).', j: false, a: 'Itu cermin sumbu x. Terhadap sumbu y: (3, 4).' }, { t: 'Titik pada sumbu x tidak berpindah bila dicerminkan terhadap sumbu x.', j: true, a: 'Jaraknya ke cermin 0, jadi bayangannya titik itu sendiri.' }, { t: 'Refleksi terhadap titik asal mengubah (2, 5) menjadi (5, 2).', j: false, a: 'Yang benar (−2, −5).' }],
    catatan: 'Murid menjawab dulu di buku, baru ketuk jawaban.' },

  { tipe: 'penentu', id: 'penentu1', waktu: 5, n: 'Nirokke', p: 1, label: 'Penentu', judul: 'Refleksi terhadap sumbu dan titik asal', tp: ['TP1'], ulang: 'eks1',
    soal: [{ id: 'P-01', tp: 'TP1', soal: 'Bayangan titik (−3, 5) terhadap sumbu x adalah …', kunci: 0, alasan: 'Sumbu x: absis tetap, ordinat berganti tanda.',
             opsi: [{ t: '(−3, −5)' }, { t: '(3, 5)', s: 'Itu bayangan terhadap sumbu y.' }, { t: '(3, −5)', s: 'Itu bayangan terhadap titik asal.' }, { t: '(5, −3)', s: 'Absis dan ordinat tidak ditukar pada cermin sumbu.' }] },
           { id: 'P-02', tp: 'TP1', soal: 'Bayangan titik (4, −1) terhadap titik asal O(0, 0) adalah …', kunci: 0, alasan: 'Titik asal: kedua koordinat berganti tanda.',
             opsi: [{ t: '(−4, 1)' }, { t: '(−4, −1)', s: 'Hanya absis yang diganti tandanya: itu cermin sumbu y.' }, { t: '(4, 1)', s: 'Hanya ordinat yang diganti tandanya: itu cermin sumbu x.' }, { t: '(−1, 4)', s: 'Koordinat tidak perlu ditukar.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur1', waktu: 9, n: 'Nirokke', p: 1, label: 'Latihan bertingkat', judul: 'Isi gelasmu dari tempatmu sekarang', durasi: 420, banyak: [2, 2, 1], tag: 'sumbu', soal: 'Kerjakan soal di tingkatmu. <b>Tulis dulu aturannya.</b>', tugas: JALUR_TUGAS, catatan: '7 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket1', waktu: 5, n: 'Tiket', p: 1, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP1', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'Bayangan A(2, −6) terhadap sumbu y?', j: '(−2, −6)' }, { t: 'Bayangan B(−5, 3) terhadap titik asal?', j: '(5, −3)' }, { t: 'C dicerminkan terhadap sumbu x menjadi C′(4, 7). Koordinat C?', j: '(4, −7)' }], catatan: TIKET_CAT },

  /* ===== PERTEMUAN 2: GARIS y = x DAN y = −x, SIFAT REFLEKSI ===== */
  { tipe: 'ingat', id: 'ingat2', waktu: 5, n: 'Ingat', p: 2, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP1'],
    soal: [{ t: 'Bayangan (3, 5) terhadap sumbu x?', j: '(3, −5)' }, { t: 'Bayangan (−2, 4) terhadap sumbu y?', j: '(2, 4)' }, { t: 'Bayangan (6, −1) terhadap titik asal?', j: '(−6, 1)' }, { t: 'Soal lama: (1, 2) oleh T(3, −5)?', j: '(4, −3)' }],
    catatan: 'Nomor 4 mengingatkan beda translasi dan refleksi.' },

  { tipe: 'cermin', id: 'eks2', waktu: 12, n: 'Niteni', p: 2, label: 'Eksplorasi', judul: 'Cermin miring: garis y = x dan y = −x',
    soal: [{ n: 'Garis y = x', g: 'y=x', titik: [[4, 1]], nama: ['P'], R: [-6, 6, -6, 6], gerak: true, tebak: true, rumus: true, t: 'Cerminnya garis y = x. Tebak dulu letak P′, lalu cek. Geser P beberapa kali dan perhatikan tabelnya.', a: 'Absis dan ordinat bertukar tempat.' },
           { n: 'Garis y = −x', g: 'y=-x', titik: [[3, 1]], nama: ['P'], R: [-6, 6, -6, 6], gerak: true, tebak: true, rumus: true, t: 'Cerminnya garis y = −x. Tebak, cek, lalu geser P.', a: 'Absis dan ordinat bertukar tempat, lalu keduanya berganti tanda.' },
           { n: 'Segitiga', g: 'y=x', titik: [[2, -1], [5, -1], [2, 2]], nama: ['A', 'B', 'C'], R: [-6, 6, -6, 6], t: 'Segitiga ABC dicerminkan terhadap garis y = x. Sebelum menekan tombol, perkirakan: apakah ukurannya berubah? Apakah urutan A, B, C tetap searah jarum jam?', a: 'Ukuran dan bentuknya tetap, tetapi urutan titiknya berbalik arah, seperti tangan kanan yang tampak menjadi tangan kiri di cermin.' }],
    catatan: 'Untuk soal 1 dan 2, minta murid menebak aturannya dari tabel sebelum aturan muncul. Soal 3 menyiapkan sifat refleksi.' },

  { tipe: 'konsep', id: 'konsep2', waktu: 6, n: 'Niteni', p: 2, label: 'Konsep', judul: 'Garis y = x, garis y = −x, dan sifat refleksi',
    tab: [{ n: 'Garis y = x', h: '<p class="formula">(x, y) → (y, x)</p><p>Absis dan ordinat bertukar. Contoh: (4, 1) → (1, 4).</p>' },
          { n: 'Garis y = −x', h: '<p class="formula">(x, y) → (−y, −x)</p><p>Bertukar, lalu keduanya berganti tanda. Contoh: (3, 1) → (−1, −3).</p>' },
          { n: 'Sifat', h: '<ul><li>Jarak titik ke cermin sama dengan jarak bayangan ke cermin.</li><li>Bentuk dan ukuran bangun tidak berubah.</li><li>Urutan titik berbalik arah, seperti tulisan di cermin.</li><li>Titik yang terletak pada cermin tidak berpindah.</li></ul>' },
          { n: 'Ringkasan', h: RINGKAS },
          { n: 'Salah kaprah', h: '<ul><li><b>y = x dan y = −x tertukar.</b> Pada y = −x, tanda keduanya berubah.</li><li><b>Hanya mengganti tanda</b> tanpa menukar koordinat pada garis miring.</li><li><b>Menyangka ukuran berubah.</b> Refleksi tidak memperbesar atau memperkecil.</li></ul>' }],
    catatan: 'Ringkasan ini boleh disalin murid ke buku sebagai kartu aturan.' },

  { tipe: 'langkah', id: 'contoh2', waktu: 8, n: 'Nirokke', p: 2, label: 'Contoh', judul: 'Mencerminkan segitiga terhadap garis y = −x',
    soal: 'Segitiga PQR dengan P(1, 2), Q(4, 1), dan R(2, 4) dicerminkan terhadap garis y = −x. Tentukan koordinat bayangannya.',
    langkah: [['Aturan', 'Garis y = −x: (x, y) → (−y, −x)'], ['P′', runtut('P(1, 2) → P′(−2, −1)')], ['Q′', runtut('Q(4, 1) → Q′(−1, −4)')], ['R′', runtut('R(2, 4) → R′(−4, −2)')]],
    gambar: k => gbr('y=-x', [[1, 2], [4, 1], [2, 4]], ['P', 'Q', 'R'], k >= 4),
    catatan: 'Hitung pelan: tukar dulu, lalu ganti tanda. P(1, 2): ditukar (2, 1), diganti tanda (−2, −1). Segitiga di kuadran I berpindah ke kuadran III.' },

  { tipe: 'lengkapi', id: 'lengkapi2', waktu: 7, n: 'Nirokke', p: 2, label: 'Lengkapi langkah', judul: 'Bantuannya makin sedikit. Langkahmu makin banyak.',
    tahap: [{ n: 'Tinggal satu', kosong: 1, soal: 'Tentukan bayangan A(3, −5) terhadap garis y = x.', baris: [['(x, y) → (y, x)', 'aturan'], ['x = 3, y = −5', 'baca koordinat'], ['A′(−5, 3)', 'tukar tempat']], tanya: 'apakah A′ di kuadran yang sama dengan A?' },
            { n: 'Tinggal dua', kosong: 2, soal: 'Tentukan bayangan B(−2, 6) terhadap garis y = −x.', baris: [['(x, y) → (−y, −x)', 'aturan'], ['tukar: (6, −2)', 'langkah 1'], ['B′(−6, 2)', 'ganti tanda keduanya']], tanya: 'apa jadinya bila tanda lupa diganti?' },
            { n: 'Sendiri', kosong: 3, soal: 'Bayangan titik C terhadap sumbu x adalah C′(4, 7). Tentukan C.', baris: [['(x, y) → (x, −y)', 'aturan sumbu x'], ['(x, −y) = (4, 7)', 'samakan'], ['C(4, −7)', 'x = 4, y = −7']], tanya: 'cerminkan C′ lagi terhadap sumbu x. Apa hasilnya?' }],
    catatan: 'Tahap 3 membalik arah soal: dari bayangan kembali ke titik asal. Refleksi dua kali terhadap cermin yang sama mengembalikan titik ke tempatnya.' },

  { tipe: 'penentu', id: 'penentu2', waktu: 5, n: 'Nirokke', p: 2, label: 'Penentu', judul: 'Garis y = x, y = −x, dan mencari cermin', tp: ['TP2', 'TP3'], ulang: 'eks2',
    soal: [{ id: 'P-03', tp: 'TP2', soal: 'Bayangan titik (2, −6) terhadap garis y = x adalah …', kunci: 0, alasan: 'Garis y = x: absis dan ordinat bertukar.',
             opsi: [{ t: '(−6, 2)' }, { t: '(6, −2)', s: 'Itu bayangan terhadap garis y = −x.' }, { t: '(−2, −6)', s: 'Itu bayangan terhadap sumbu y.' }, { t: '(2, 6)', s: 'Itu bayangan terhadap sumbu x.' }] },
           { id: 'P-04', tp: 'TP3', soal: 'Titik (5, 3) dicerminkan dan bayangannya (−3, −5). Cerminnya adalah …', kunci: 0, alasan: 'Koordinat bertukar dan keduanya berganti tanda: (x, y) → (−y, −x), yaitu garis y = −x.',
             opsi: [{ t: 'garis y = −x' }, { t: 'titik asal', s: 'Titik asal menghasilkan (−5, −3), tanpa bertukar.' }, { t: 'garis y = x', s: 'Garis y = x menghasilkan (3, 5), tanpa berganti tanda.' }, { t: 'sumbu y', s: 'Sumbu y menghasilkan (−5, 3).' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur2', waktu: 6, n: 'Nirokke', p: 2, label: 'Latihan bertingkat', judul: 'Lanjutkan isi gelasmu', durasi: 300, banyak: [2, 2, 1], tag: 'garis', soal: 'Kerjakan soal di tingkatmu. <b>Tukar dulu, baru periksa tanda.</b>', tugas: JALUR_TUGAS, catatan: '5 menit kerja, 1 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'juara', id: 'juara', waktu: 6, n: 'Nambahi', p: 2, label: 'Soal juara', judul: 'Pilih satu soal, pikirkan sampai tuntas', durasi: 300,
    aturan: 'Lima menit. Tiga menit pertama tanpa petunjuk. Tulis yang sudah dicoba, termasuk yang gagal.',
    soal: [{ id: 'J-01', tp: 'TP1', judul: 'Dua cermin', t: 'Segitiga A(1, 1), B(4, 1), C(1, 3) dicerminkan terhadap sumbu x, lalu hasilnya dicerminkan terhadap sumbu y.<br><br><b>a.</b> Tentukan bayangan akhirnya.<br><b>b.</b> Satu refleksi apa yang memberi hasil sama?', petunjuk: ['Kerjakan satu cermin dulu: (x, y) → (x, −y).', 'Bandingkan titik awal dan akhir. Tanda koordinat mana yang berubah?'],
             jawab: '<b>a.</b> A″(−1, −1), B″(−4, −1), C″(−1, −3). <b>b.</b> Refleksi terhadap titik asal, karena (x, y) → (−x, −y).' },
           { id: 'J-02', tp: 'TP2', judul: 'Koordinat yang hilang', t: 'Titik P(a, 3) dicerminkan terhadap garis y = x dan bayangannya P′(3, −2).<br><br><b>a.</b> Tentukan a.<br><b>b.</b> Tentukan bayangan P terhadap garis y = −x.', petunjuk: ['Garis y = x: (a, 3) → (3, a).', 'Setelah a diketahui, pakai (x, y) → (−y, −x).'],
             jawab: '<b>a.</b> (3, a) = (3, −2), jadi a = −2. <b>b.</b> P(−2, 3) → (−3, 2).' },
           { id: 'J-03', tp: 'TP3', judul: 'Pagar sebagai cermin', t: 'Pada denah, pagar lurus mengikuti garis x = 2. Pohon berada di (5, 1).<br><br><b>a.</b> Tentukan bayangan pohon terhadap pagar.<br><b>b.</b> Titik Q(7, 4) dicerminkan terhadap garis x = h dan bayangannya Q′(−3, 4). Tentukan h.', petunjuk: ['Pohon berjarak 3 satuan di kanan pagar, jadi bayangannya 3 satuan di kiri pagar.', 'Cermin tepat di tengah Q dan Q′.'],
             jawab: '<b>a.</b> (−1, 1). Aturannya (x, y) → (2h − x, y) = (4 − 5, 1). <b>b.</b> h = (7 + (−3)) : 2 = 2.' }],
    catatan: 'J-03 adalah pengayaan garis x = h. Slide Tambahan "Pengayaan: cermin x = h dan y = k" bisa dipakai untuk membahasnya. Soal yang tidak terpakai menjadi tugas asrama.' },

  { tipe: 'karya', id: 'karya', waktu: 7, n: 'Nambahi', p: 2, label: 'Karya', judul: 'Pilih bentuk karyamu', durasi: 300,
    soal: 'Tunjukkan pemahamanmu dengan cara yang paling kamu sukai. Kelompok 3 atau 4 santri, cukup setengah halaman buku.',
    pilihan: [
      { t: '<b>Segitiga dan bayangannya</b> oleh refleksi terhadap sumbu y.', c: 'A(1, 1), B(3, 1), C(1, 4) menjadi A′(−1, 1), B′(−3, 1), C′(−1, 4).' },
      { t: '<b>Teka-teki "tebak cerminnya"</b>: tulis titik dan bayangannya, teman menebak.', c: 'P(4, −1) menjadi P′(−1, 4). Cerminnya garis y = x, karena kedua koordinatnya bertukar.' },
      { t: 'Jelaskan <b>mengapa tulisan AMBULANS di kap mobil dibuat terbalik</b>.', c: 'Pengemudi di depan melihatnya lewat kaca spion. Cermin membaliknya lagi sehingga terbaca benar.' }],
    catatan: 'Nambahi dan diferensiasi produk: kelompok memilih menggambar, menulis, atau berbicara. Kriterianya sama untuk ketiganya: benar, jelas, ada alasan. 5 menit bekerja, 2 menit bertukar karya dengan kelompok sebelah; yang memilih berbicara menyampaikannya saat bertukar. Ketuk Contoh hanya bila kelompok buntu. Karya yang belum selesai diteruskan di asrama.' },

  { tipe: 'refleksi', id: 'refleksi', waktu: 3, n: 'Tutup', p: 2, label: 'Refleksi', judul: 'Sekarang, seberapa penuh gelasmu?',
    tujuan: [{ t: 'Aku bisa mencerminkan titik terhadap sumbu x, sumbu y, dan titik asal.', ulang: 'eks1' }, { t: 'Aku bisa mencerminkan titik terhadap garis y = x dan y = −x serta menyebut sifat refleksi.', ulang: 'eks2' }, { t: 'Aku bisa menentukan cermin bila titik dan bayangannya diketahui.', ulang: 'penentu2' }],
    tiket: 'Jelaskan kepada temanmu: <b>apa beda refleksi terhadap garis y = x dan terhadap titik asal?</b>',
    contoh: 'Pada garis y = x, absis dan ordinat bertukar tempat tanpa berganti tanda. Pada titik asal, koordinatnya tidak bertukar, tetapi keduanya berganti tanda.',
    catatan: 'Penilaian diri 1 menit, penjelasan berpasangan 2 menit.' },

  { tipe: 'ingat', id: 'tiket2', waktu: 4, n: 'Tutup', p: 2, label: 'Tiket keluar', judul: 'Tiga soal penutup', hitung: true, tp: 'TP2', durasi: 180, ajakan: 'Kerjakan sendiri di selembar kertas. Hasilnya menentukan bagian yang diulang sebelum materi berikutnya.',
    soal: [{ t: 'Bayangan (−4, 1) terhadap garis y = x?', j: '(1, −4)' }, { t: 'Bayangan (2, 5) terhadap garis y = −x?', j: '(−5, −2)' }, { t: 'Titik (6, −2) menjadi (−6, −2). Cerminnya?', j: 'sumbu y' }],
    catatan: TIKET_CAT },

  { tipe: 'rekap', waktu: 1, n: 'Tutup', p: 2, label: 'Rekap', judul: 'Hasil belajarmu di materi ini', catatan: 'Tutup dengan rekap. Tandai "Materi ini sudah selesai" saat mengakhiri pertemuan.' },

  /* ===== TAMBAHAN ===== */
  { tipe: 'benar-salah', id: 'bs2', waktu: 0, n: 'Tambahan', p: 0, label: 'Kuis cepat', judul: 'Benar atau salah?',
    pernyataan: [{ t: 'Bayangan (2, 7) terhadap garis y = x adalah (7, 2).', j: true, a: 'Absis dan ordinat bertukar.' }, { t: 'Bayangan (1, 4) terhadap garis y = −x adalah (4, 1).', j: false, a: 'Yang benar (−4, −1).' }, { t: 'Setelah direfleksikan, luas segitiga tidak berubah.', j: true, a: 'Bentuk dan ukurannya tetap.' }, { t: 'Titik (3, 3) tidak berpindah bila dicerminkan terhadap garis y = x.', j: true, a: 'Titik itu terletak pada cermin.' }],
    catatan: 'Murid menjawab dulu di buku, baru ketuk jawaban.' },

  { tipe: 'cermin', id: 'pengayaan', waktu: 0, n: 'Tambahan', p: 0, label: 'Pengayaan', judul: 'Pengayaan: cermin x = h dan y = k',
    soal: [{ n: 'Garis x = 2', g: 'x=h', h: 2, titik: [[5, 1]], nama: ['P'], R: [-6, 6, -6, 6], gerak: true, tebak: true, rumus: true, t: 'Cerminnya garis tegak x = 2. Hitung jarak P ke cermin, lalu tebak bayangannya.', a: 'Ordinat tetap. Absis bayangan = 2 × 2 − x.' },
           { n: 'Garis y = −1', g: 'y=k', h: -1, titik: [[2, 3]], nama: ['P'], R: [-6, 6, -6, 6], gerak: true, tebak: true, rumus: true, t: 'Cerminnya garis mendatar y = −1. Tebak, cek, lalu geser P.', a: 'Absis tetap. Ordinat bayangan = 2 × (−1) − y.' }],
    catatan: 'Pengayaan untuk murid yang sudah mahir, atau pembahasan soal juara J-03. Aturan umum: x = h memberi (2h − x, y), y = k memberi (x, 2k − y).' },
  { tipe: 'kuis', id: 'kuis', waktu: 0, n: 'Tambahan', p: 0, label: 'Kuis', judul: 'Cek pemahamanmu', jumlah: { 1: 2, 2: 2, 3: 1 }, catatan: 'Lima soal acak dari seluruh materi, jadi dipakai sesudah pertemuan 2.' },
  { tipe: 'latihan', id: 'latihan', waktu: 0, n: 'Tambahan', p: 0, label: 'Latihan tambahan', judul: 'Soal selalu baru', levelNama: ['Satu langkah', 'Dua langkah', 'Bernalar'], catatan: 'Soal dibuat acak dengan angka berbeda dari seluruh materi.' }
];

/* BANK SOAL. tag: sumbu (sumbu x, sumbu y, titik asal), garis (garis y = x dan y = −x). Bentuk butirnya dijelaskan di plsv/isi.js. */
const NZ = [-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6];
const BANK = [
  { id: 'L1-G1', tag: 'sumbu', level: 1, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan ordinat bayangan terhadap sumbu x', gen() { const x = P(NZ), y = P(NZ);
    return { soal: `Titik A${ko(x, y)} dicerminkan terhadap sumbu x. Ordinat (koordinat y) bayangannya adalah …`, jawab: -y, label: 'ordinat A′', salah: [[y, 'Tanda ordinat harus berganti.'], [-x, 'Itu lawan absisnya. Yang ditanya ordinat.'], [x, 'Itu absisnya.']], petunjuk: ['Sumbu x: (x, y) → (x, −y).', `Ordinat bayangan = −(${tanda(y)}).`], langkah: [`A${ko(x, y)} → A′${ko(x, -y)}`, `Ordinat A′ = ${tanda(-y)}`] }; } },
  { id: 'L1-G2', tag: 'sumbu', level: 1, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan absis bayangan terhadap sumbu y', gen() { const x = P(NZ), y = P(NZ);
    return { soal: `Titik B${ko(x, y)} dicerminkan terhadap sumbu y. Absis (koordinat x) bayangannya adalah …`, jawab: -x, label: 'absis B′', salah: [[x, 'Tanda absis harus berganti.'], [-y, 'Itu lawan ordinatnya. Yang ditanya absis.'], [y, 'Itu ordinatnya.']], petunjuk: ['Sumbu y: (x, y) → (−x, y).', `Absis bayangan = −(${tanda(x)}).`], langkah: [`B${ko(x, y)} → B′${ko(-x, y)}`, `Absis B′ = ${tanda(-x)}`] }; } },
  { id: 'L2-G1', tag: 'sumbu', level: 2, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan koordinat bayangan terhadap titik asal', gen() { const x = P(NZ), y = P(NZ), tanyaX = R(0, 1) === 1;
    return { soal: `Titik C${ko(x, y)} dicerminkan terhadap titik asal O(0, 0). ${tanyaX ? 'Absis' : 'Ordinat'} bayangannya adalah …`, jawab: tanyaX ? -x : -y, label: tanyaX ? 'absis C′' : 'ordinat C′', salah: [[tanyaX ? x : y, 'Pada titik asal, kedua koordinat berganti tanda.'], [tanyaX ? -y : -x, 'Koordinatnya tidak ditukar.'], [tanyaX ? y : x, 'Koordinat tidak ditukar dan tandanya harus berganti.']], petunjuk: ['Titik asal: (x, y) → (−x, −y).', `C′${ko(-x, -y)}.`], langkah: [`C${ko(x, y)} → C′${ko(-x, -y)}`, `${tanyaX ? 'Absis' : 'Ordinat'} C′ = ${tanda(tanyaX ? -x : -y)}`] }; } },
  { id: 'L2-G2', tag: 'sumbu', level: 2, tp: 'TP3', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan titik asal dari bayangan terhadap sumbu x', gen() { const x = P(NZ), y = P(NZ);
    return { soal: `Titik D dicerminkan terhadap sumbu x dan bayangannya D′${ko(x, y)}. Ordinat titik D adalah …`, jawab: -y, label: 'ordinat D', salah: [[y, 'Itu ordinat D′. Cerminkan kembali.'], [x, 'Itu absisnya.'], [-x, 'Absis tidak berubah pada cermin sumbu x.']], petunjuk: ['Mencerminkan dua kali terhadap sumbu x kembali ke titik semula.', `Cerminkan D′${ko(x, y)} terhadap sumbu x.`], langkah: [`D′${ko(x, y)} dicerminkan lagi terhadap sumbu x`, `D${ko(x, -y)}`, `Ordinat D = ${tanda(-y)}`] }; } },
  { id: 'L3-G1', tag: 'sumbu', level: 3, tp: 'TP3', kognitif: 'C4', tipe: 'gen', indikator: 'Menentukan bayangan dua refleksi berurutan', gen() { const x = P(NZ), y = P(NZ); if (x === y || x === -y) return this.gen(); const urut = R(0, 1) === 1, A1 = urut ? [x, -y] : [-x, y];
    return { soal: `Titik E${ko(x, y)} dicerminkan terhadap ${urut ? 'sumbu x' : 'sumbu y'}, lalu hasilnya dicerminkan terhadap ${urut ? 'sumbu y' : 'sumbu x'}. Jumlah absis dan ordinat bayangan akhirnya adalah …`, jawab: -x - y, label: 'x + y', salah: [[A1[0] + A1[1], 'Itu jumlah setelah satu cermin saja.'], [x + y, 'Setelah dua cermin, kedua tanda berganti.'], [x - y, 'Periksa lagi tanda ordinat.']], petunjuk: [`Cermin pertama: E′${ko(...A1)}.`, 'Dua cermin sumbu berurutan sama dengan cermin titik asal: (−x, −y).'], langkah: [`E${ko(x, y)} → E′${ko(...A1)}`, `E′ → E″${ko(-x, -y)}`, `${tanda(-x)} + ${tanda(-y)} = ${tanda(-x - y)}`] }; } },

  { id: 'L1-G3', tag: 'garis', level: 1, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan absis bayangan terhadap garis y = x', gen() { const x = P(NZ), y = P(NZ); if (x === y) return this.gen();
    return { soal: `Titik F${ko(x, y)} dicerminkan terhadap garis y = x. Absis bayangannya adalah …`, jawab: y, label: 'absis F′', salah: [[x, 'Pada garis y = x, koordinatnya bertukar.'], [-y, 'Tanda tidak berubah pada garis y = x.'], [-x, 'Koordinat bertukar tanpa berganti tanda.']], petunjuk: ['Garis y = x: (x, y) → (y, x).', `F′${ko(y, x)}.`], langkah: [`F${ko(x, y)} → F′${ko(y, x)}`, `Absis F′ = ${tanda(y)}`] }; } },
  { id: 'L1-G4', tag: 'garis', level: 1, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan ordinat bayangan terhadap garis y = −x', gen() { const x = P(NZ), y = P(NZ); if (x === -y || x === y) return this.gen();
    return { soal: `Titik G${ko(x, y)} dicerminkan terhadap garis y = −x. Ordinat bayangannya adalah …`, jawab: -x, label: 'ordinat G′', salah: [[x, 'Setelah ditukar, tandanya juga harus berganti.'], [-y, 'Itu absis bayangannya.'], [y, 'Koordinat harus ditukar lalu berganti tanda.']], petunjuk: ['Garis y = −x: (x, y) → (−y, −x).', `G′${ko(-y, -x)}.`], langkah: [`G${ko(x, y)} → G′${ko(-y, -x)}`, `Ordinat G′ = ${tanda(-x)}`] }; } },
  { id: 'L2-G3', tag: 'garis', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan koordinat yang belum diketahui dari refleksi terhadap y = x', gen() { const a = P(NZ), b = P(NZ); if (a === b) return this.gen();
    return { soal: `Titik H(a, ${tanda(b)}) dicerminkan terhadap garis y = x dan bayangannya H′(${tanda(b)}, ${tanda(a)}). Nilai a adalah …`, jawab: a, label: 'a', salah: [[-a, 'Pada garis y = x tanda tidak berubah.'], [b, 'Bandingkan ordinat H′ dengan absis H.'], [-b, 'Tukar koordinatnya, jangan ganti tanda.']], petunjuk: ['Garis y = x: (a, y) → (y, a).', `Ordinat H′ sama dengan a.`], langkah: [`H(a, ${tanda(b)}) → H′(${tanda(b)}, a)`, `a = ${tanda(a)}`] }; } },
  { id: 'L2-G4', tag: 'garis', level: 2, tp: 'TP3', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan titik asal dari bayangan terhadap y = −x', gen() { const x = P(NZ), y = P(NZ); if (x === y || x === -y) return this.gen();
    return { soal: `Titik K dicerminkan terhadap garis y = −x dan bayangannya K′${ko(x, y)}. Absis titik K adalah …`, jawab: -y, label: 'absis K', salah: [[y, 'Setelah ditukar, tanda harus berganti.'], [-x, 'Itu ordinat K.'], [x, 'Itu absis K′.']], petunjuk: ['Mencerminkan dua kali terhadap y = −x kembali ke titik semula.', `Cerminkan K′${ko(x, y)}: (x, y) → (−y, −x).`], langkah: [`K′${ko(x, y)} dicerminkan lagi terhadap y = −x`, `K${ko(-y, -x)}`, `Absis K = ${tanda(-y)}`] }; } },
  { id: 'L3-G2', tag: 'garis', level: 3, tp: 'TP3', kognitif: 'C4', tipe: 'gen', indikator: 'Menentukan bayangan refleksi y = x yang diikuti refleksi sumbu x', gen() { const x = P(NZ), y = P(NZ); if (x === y || x === -y) return this.gen();
    return { soal: `Titik M${ko(x, y)} dicerminkan terhadap garis y = x, lalu hasilnya dicerminkan terhadap sumbu x. Ordinat bayangan akhirnya adalah …`, jawab: -x, label: 'ordinat M″', salah: [[x, 'Itu ordinat setelah cermin pertama saja.'], [-y, 'Cermin y = x menukar dulu, baru sumbu x mengganti tanda ordinat.'], [y, 'Urutan cermin penting: tukar, lalu ganti tanda ordinat.']], petunjuk: [`Cermin pertama: M′${ko(y, x)}.`, 'Cermin sumbu x: ordinat berganti tanda.'], langkah: [`M${ko(x, y)} → M′${ko(y, x)}`, `M′ → M″${ko(y, -x)}`, `Ordinat M″ = ${tanda(-x)}`] }; } },

  { id: 'L1-01', level: 1, tp: 'TP1', kognitif: 'C3', tipe: 'pg', indikator: 'Menentukan bayangan terhadap sumbu y', soal: 'Bayangan titik A(2, 5) terhadap sumbu y adalah …', opsi: ['(−2, 5)', '(2, −5)', '(−2, −5)', '(5, 2)'], kunci: 0, pembahasan: 'Sumbu y: (x, y) → (−x, y), jadi (−2, 5).' },
  { id: 'L1-02', level: 1, tp: 'TP2', kognitif: 'C2', tipe: 'bs', indikator: 'Memahami sifat refleksi', soal: 'Pada refleksi, jarak titik ke cermin sama dengan jarak bayangannya ke cermin.', kunci: true, pembahasan: 'Titik tengah titik dan bayangannya selalu tepat di cermin.' },
  { id: 'L1-03', level: 1, tp: 'TP1', kognitif: 'C1', tipe: 'pg', indikator: 'Mengenali aturan refleksi terhadap titik asal', soal: 'Refleksi terhadap titik asal O(0, 0) mengubah titik (x, y) menjadi …', opsi: ['(−x, −y)', '(−x, y)', '(x, −y)', '(y, x)'], kunci: 0, pembahasan: 'Kedua koordinat berganti tanda.' },
  { id: 'L2-01', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'pg', indikator: 'Menentukan bayangan terhadap garis y = x', soal: 'Bayangan titik P(−3, 4) terhadap garis y = x adalah …', opsi: ['(4, −3)', '(−4, 3)', '(3, −4)', '(−3, −4)'], kunci: 0, pembahasan: 'Garis y = x: (x, y) → (y, x), jadi (4, −3).' },
  { id: 'L2-02', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'pg', indikator: 'Menentukan bayangan terhadap garis y = −x', soal: 'Bayangan titik Q(5, −2) terhadap garis y = −x adalah …', opsi: ['(2, −5)', '(−2, 5)', '(−5, 2)', '(5, 2)'], kunci: 0, pembahasan: 'Garis y = −x: (x, y) → (−y, −x) = (2, −5).' },
  { id: 'L2-03', level: 2, tp: 'TP2', kognitif: 'C2', tipe: 'bs', indikator: 'Memahami sifat refleksi', soal: 'Setelah direfleksikan, ukuran dan bentuk bangun datar berubah.', kunci: false, pembahasan: 'Refleksi tidak mengubah bentuk dan ukuran; yang berbalik hanya arah urutan titiknya.' },
  { id: 'L3-01', level: 3, tp: 'TP3', kognitif: 'C4', tipe: 'pg', indikator: 'Menentukan cermin dari titik dan bayangannya', soal: 'Titik A(4, 1) dicerminkan dan bayangannya A′(−4, 1). Cerminnya adalah …', opsi: ['sumbu y', 'sumbu x', 'titik asal', 'garis y = x'], kunci: 0, pembahasan: 'Ordinat tetap dan absis berganti tanda: cerminnya sumbu y.' },
  { id: 'L3-02', level: 3, tp: 'TP3', kognitif: 'C4', tipe: 'pg', indikator: 'Menentukan bayangan dua refleksi berurutan', soal: 'Titik B(2, −3) dicerminkan terhadap sumbu x, lalu hasilnya dicerminkan terhadap sumbu y. Bayangan akhirnya adalah …', opsi: ['(−2, 3)', '(2, 3)', '(−2, −3)', '(3, −2)'], kunci: 0, pembahasan: '(2, −3) → (2, 3) → (−2, 3).' }
];
