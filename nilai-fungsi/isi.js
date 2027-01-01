/* @file: nilai-fungsi/isi.js. Seluruh isi materi ini. Mesinnya ada di folder mesin/. */
"use strict";
/* =====================================================================
   ===================  EDIT KONTEN DI SINI  ============================
   Isi: Nilai Fungsi dan Grafik (Matematika, Kelas VIII, Bab 4B bagian 4, buku siswa halaman 180 sampai 189).
   WAKTU: tiap pertemuan 2 JP x 35 menit = 70 menit, seluruhnya 3 pertemuan = 210 menit.
   Rumusan tujuan pembelajaran masih rumusan kerja: cocokkan dengan CP/ATP resmi. Isi tandon dan tarif adalah ilustrasi.
   ===================================================================== */
const CONFIG = {
  judul: 'Nilai Fungsi dan Grafik', mapel: 'Matematika', kelas: 'VIII', fase: 'D',
  guru: 'Pak Hazz', sekolah: 'MTs An-Nawawi 01 Berjan', jenjang: 'mts', model: 'discovery',
  id: 'nilai-fungsi', singkat: 'Nilai fungsi', pertemuan: 3, jp: 2, menitJP: 35, positif: false,
  tp: { TP1: 'Menghitung nilai fungsi dan daerah hasilnya dengan substitusi, termasuk untuk bilangan negatif.', TP2: 'Menggambar grafik fungsi pada bidang Cartesius dan menentukan apakah grafiknya berupa titik-titik atau garis.', TP3: 'Menentukan rumus fungsi linear dari dua nilai fungsinya dan memakainya pada masalah sehari-hari.' },
  kbc: { cinta: ['Cinta Lingkungan', 'Cinta Ilmu'], dpl: ['Penalaran kritis', 'Kewargaan'],
    integrasi: 'Menghitung isi tandon membuat santri sadar berapa banyak air yang dipakai. Air adalah nikmat Allah yang tidak boleh dibuang percuma.',
    nilai: { t: 'Kebiasaan apa yang bisa kamu ubah agar air tandon asrama tidak cepat habis?', contoh: 'Menutup kran rapat setelah wudu, memakai gayung secukupnya, dan melapor bila ada kran yang bocor.' } }
};

const PENENTU_CAT = 'Pertanyaan penentu. 1 menit berpikir sendiri, angkat kartu bersama, hitung, buka jawaban. 80% ke atas: lanjut. 50 sampai 79%: murid saling menjelaskan alasan 2 menit, lalu soal lain. Di bawah 50%: tekan tombol Ulang. Yang dibahas adalah alasannya, bukan siapa yang salah. Tanpa kartu: jari 1 sampai 4.';
const TIKET_CAT = 'Tiga menit mengerjakan, dua menit mencocokkan. Minta murid yang benar 2 atau 3 soal mengangkat tangan, lalu ketik jumlahnya. Bila di bawah 80%, tujuan ini ditandai "perlu diulang" saat pertemuan diakhiri lewat Ruang guru.';
const JALUR_CAT = 'Diferensiasi proses: tujuan sama, titik mulai dan bantuannya berbeda. Dampingi dulu kelompok Mengisi. Tombol Petunjuk dan Jawaban bekerja per tingkat. Soal baru mengganti semua soal dengan angka lain.';
const JALUR_TUGAS = ['Boleh memakai petunjuk. Dua benar tanpa petunjuk? Pindah ke Menambah.', 'Tulis langkahnya. Dua benar berturut-turut? Pindah ke Berbagi.', 'Selesaikan, lalu dampingi satu teman di tingkat Mengisi. Beri pertanyaan, bukan jawaban.'];
const AJAK_TIKET = 'Kerjakan sendiri di selembar kertas. Hasilnya dipakai untuk menyiapkan pertemuan berikutnya.';
/* rm(3, -5) menulis 3x − 5; kr(-2) menulis (−2) untuk substitusi */
const rm = (a, b) => (a === 1 ? '' : a === -1 ? '−' : tanda(a)) + 'x' + (b > 0 ? ' + ' + b : b < 0 ? ' − ' + -b : '');
const kr = n => n < 0 ? `(${tanda(n)})` : String(n);
const tabelN = (x, y, n) => `<table class="tb-m tb-g" style="font-size:1.5em;margin:auto"><tbody><tr><th scope="row">x</th>${x.map(v => `<td>${tanda(v)}</td>`).join('')}</tr><tr><th scope="row">f(x)</th>${y.map((v, i) => `<td><b>${i < n ? tanda(v) : '?'}</b></td>`).join('')}</tr></tbody></table>`;

const SLIDES = [
  /* ===== PERTEMUAN 1: MENGHITUNG NILAI FUNGSI ===== */
  { tipe: 'judul', waktu: 3, n: 'Buka', p: 1, judul: 'Nilai Fungsi dan Grafik',
    pasang: w => { adeganTandon(w).tampil(1); w.querySelector('svg').setAttribute('preserveAspectRatio', 'xMidYMid meet'); }, sub: 'Isi tandon setelah 2 menit bisa dilihat. Setelah 25 menit? Cukup masukkan angkanya ke rumus.',
    catatan: 'Tekan Mulai jam saat pelajaran dimulai. Materi ini tiga pertemuan: menghitung nilai fungsi, menggambar grafiknya, lalu menemukan rumus fungsi dari dua nilainya.' },

  { tipe: 'materi', id: 'tujuan', waktu: 2, n: 'Buka', p: 1, label: 'Tujuan', judul: 'Apa yang akan kamu capai di materi ini?', penanda: 'TP', poin: [CONFIG.tp.TP1, CONFIG.tp.TP2, CONFIG.tp.TP3],
    catatan: 'Tujuan pembelajaran ini rumusan kerja; cocokkan dengan CP dan ATP resmi madrasah.' },

  { tipe: 'cek', id: 'cek', waktu: 7, n: 'Buka', p: 1, label: 'Cek awal', judul: 'Seberapa isi gelasmu hari ini?', gelas: 'Gelas setiap orang tidak sama penuh, dan itu wajar. Kita lihat dulu isinya, lalu kita isi bersama.',
    soal: 'Kerjakan tiga soal ini di buku, sendiri, 3 menit. Tidak dinilai.',
    butir: [{ t: 'Hitung 4 × (−2) − 3.', j: '−11' }, { t: 'Hitung −5 − (−3).', j: '−2' }, { t: 'Selesaikan 2x + 3 = 11.', j: 'x = 4' }],
    jalur: ['Substitusi bilangan positif, dengan petunjuk', 'Bilangan negatif dan daerah hasil', 'Mencari x dari nilai fungsi, lalu membantu teman'],
    catatan: 'Soal 1 dan 2 adalah operasi bilangan bulat, soal 3 persamaan linear satu variabel. Bila banyak yang salah di soal 1 atau 2, ulas aturan tanda sebelum Contoh. Masukkan jumlah murid tiap tingkat.' },

  { tipe: 'cerita', id: 'cerita1', waktu: 6, n: 'Niteni', p: 1, label: 'Dunia nyata', judul: 'Tandon air asrama', adegan: adeganTandon, detik: 60,
    kisah: ['Pagi hari tandon air asrama tinggal berisi 5 liter. Pompa dinyalakan.', 'Pompa menambah 3 liter setiap menit. Setelah 1 menit isinya 8 liter, setelah 2 menit 11 liter.', 'Pengurus ingin tahu isinya setelah 10 menit, tanpa menunggu dan tanpa menjumlah satu per satu.'],
    tanya: '<b>Bagaimana cara cepat menghitung isi tandon setelah 10 menit?</b> Tulis caramu sebagai aturan, lalu pakai untuk 25 menit.',
    catatan: 'Isi tandon dan laju pompa hanya ilustrasi. Arahkan ke aturan "isi = 3 × menit + 5". Tulis di papan: V(t) = 3t + 5, V(10) = 35, V(25) = 80. Istilah nilai fungsi muncul di slide Konsep.' },

  { tipe: 'mesin', id: 'mesin', waktu: 10, n: 'Niteni', p: 1, label: 'Eksplorasi', judul: 'Mesin fungsi: tebak hasilnya', buka: true,
    soal: 'Aturannya terlihat. Sebelum menekan <b>Masukkan x</b>, semua menulis tebakan f(x) di buku. Coba juga x negatif.',
    tingkat: [['ax + b', () => ({ a: R(2, 4), b: P([1, 2, 3, 4, 5]) })], ['ax − b', () => ({ a: R(2, 5), b: -R(1, 7) })], ['−ax + b', () => ({ a: -R(1, 3), b: R(2, 8) })]],
    catatan: 'Aturan sudah tampil sejak awal. Guru memilih x, murid menulis tebakan, lalu masukkan. Mulai dari x positif, lalu x = 0, lalu x negatif. Pancing: mengapa f(0) selalu sama dengan angka b? Tekan Aturan baru untuk aturan lain.' },

  { tipe: 'konsep', id: 'konsep1', waktu: 7, n: 'Niteni', p: 1, label: 'Konsep', judul: 'Apa itu nilai fungsi?',
    tab: [{ n: 'Nilai fungsi', h: '<p class="lead"><b>f(a)</b> adalah hasil fungsi f ketika x diganti a.</p><p class="formula">' + runtut('f(x) = 3x + 5 | f(10) = 3 × 10 + 5 = 30 + 5 = 35') + '</p><p>Mengganti x dengan bilangan disebut <b>substitusi</b>. x disebut variabel bebas, f(x) variabel terikat karena nilainya bergantung pada x.</p>' },
          { n: 'Bilangan negatif', h: '<p class="lead">Tulis bilangan negatif di dalam kurung.</p><p class="formula">' + runtut('f(x) = 4x − 3 | f(−2) = 4(−2) − 3 = −8 − 3 = −11') + '</p><p>Positif × negatif = negatif. Mengurangi bilangan negatif sama dengan menambah: 5 − (−3) = 8.</p>' },
          { n: 'Daerah hasil', h: '<p class="lead">Hitung nilai fungsi untuk <b>setiap</b> anggota domain. Kumpulan hasilnya adalah daerah hasil (range).</p><p>f(x) = 2x + 1 dengan domain {−1, 0, 1} → daerah hasil {−1, 1, 3}.</p>' },
          { n: 'Mencari x', h: '<p class="lead">Bila nilai fungsinya yang diketahui, tulis persamaannya lalu selesaikan.</p><p class="formula">' + runtut('3x + 1 = −2 | 3x = −2 − 1 | 3x = −3 | x = −1') + '</p><p class="soft">Caranya sama dengan materi persamaan linear satu variabel.</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>4x untuk x = −2 ditulis 4 − 2.</b> 4x artinya 4 kali x: 4(−2) = −8.</li><li><b>f(−2) dianggap sama dengan −f(2).</b> Untuk 4x − 3: f(−2) = −11, sedangkan −f(2) = −5.</li><li><b>f(a) = b tertukar dengan f(b) = a.</b> Angka di dalam kurung adalah x.</li></ul>' }],
    catatan: 'Tab Mencari x menyiapkan Contoh 4.9 di buku siswa halaman 181.' },

  { tipe: 'langkah', id: 'contoh1', waktu: 8, n: 'Nirokke', p: 1, label: 'Contoh', judul: 'Menghitung daerah hasil',
    soal: 'Fungsi f : A → B dengan <b>f(x) = 4x − 3</b> dan A = {−2, −1, 0, 1, 2, 3}. Tentukan daerah hasilnya.',
    langkah: [['Pahami tugasnya', 'Ganti x dengan setiap anggota A, satu per satu.'], ['Bilangan negatif', runtut('f(−2) = 4(−2) − 3 = −8 − 3 = −11 | f(−1) = 4(−1) − 3 = −4 − 3 = −7')], ['Nol dan positif', runtut('f(0) = −3 | f(1) = 1 | f(2) = 5 | f(3) = 9')], ['Daerah hasil', '{−11, −7, −3, 1, 5, 9}. Setiap kali x naik 1, f(x) naik 4.']],
    gambar: k => `<div style="display:grid;align-content:center;height:100%">${tabelN([-2, -1, 0, 1, 2, 3], [-11, -7, -3, 1, 5, 9], k >= 3 ? 6 : k >= 2 ? 2 : 0)}</div>`,
    catatan: 'Contoh 4.8 di buku siswa halaman 181. Sebelum langkah 3 dibuka, minta murid menghitung f(0) sampai f(3) sendiri.' },

  { tipe: 'lengkapi', id: 'lengkapi1', waktu: 8, n: 'Nirokke', p: 1, label: 'Lengkapi langkah', judul: 'Nilai fungsinya diketahui, x yang dicari',
    tahap: [{ n: 'Tinggal satu', kosong: 1, soal: 'f(x) = 3x + 1 dan f(x) = −2. Tentukan nilai x.', baris: [['3x + 1 = −2', 'f(x) diganti −2'], ['3x = −2 − 1', 'kedua ruas dikurangi 1'], ['3x = −3', 'dihitung'], ['x = −1', 'kedua ruas dibagi 3']], tanya: 'mengapa dikurangi 1 dulu, baru dibagi 3?' },
            { n: 'Tinggal dua', kosong: 2, soal: 'f(x) = 2x − 5 dan f(a) = 7. Tentukan nilai a.', baris: [['2a − 5 = 7', 'x diganti a, f(a) diganti 7'], ['2a = 12', 'kedua ruas ditambah 5'], ['a = 6', 'kedua ruas dibagi 2'], ['cek: 2(6) − 5 = 7', 'cocok']], tanya: 'apa bedanya dengan menghitung f(7)?' },
            { n: 'Sendiri', kosong: 4, soal: 'g(x) = −4x + 3 dan g(p) = 15. Tentukan nilai p.', baris: [['−4p + 3 = 15', 'tulis persamaannya'], ['−4p = 12', 'kedua ruas dikurangi 3'], ['p = −3', 'kedua ruas dibagi −4'], ['cek: −4(−3) + 3 = 15', 'cocok']], tanya: 'mengapa hasilnya negatif?' }],
    catatan: 'Contoh 4.9 di buku siswa halaman 181. Murid menulis dulu di buku, baru baris dibuka.' },

  { tipe: 'penentu', id: 'penentu1', waktu: 5, n: 'Nirokke', p: 1, label: 'Penentu', judul: 'Nilai fungsi dengan bilangan negatif', tp: ['TP1'], ulang: 'mesin',
    soal: [{ id: 'P-01', tp: 'TP1', soal: 'f(x) = 4x − 3. Nilai f(−2) adalah …', kunci: 0, alasan: runtut('f(−2) = 4(−2) − 3 = −8 − 3 = −11'),
             opsi: [{ t: '−11' }, { t: '−5', s: '−8 − 3 dihitung −5. Dua bilangan negatif dijumlah: −8 − 3 = −11.' }, { t: '5', s: 'Tanda negatif pada −2 terlewat: itu f(2).' }, { t: '−20', s: 'Dikurangi dulu: 4 × (−2 − 3). Kalikan dulu, baru kurangi.' }] },
           { id: 'P-02', tp: 'TP1', soal: 'f(x) = 3x + 1 dan f(a) = −8. Nilai a adalah …', kunci: 0, alasan: runtut('3a + 1 = −8 | 3a = −8 − 1 | 3a = −9 | a = −3'),
             opsi: [{ t: '−3' }, { t: '−23', s: 'Itu f(−8). Yang diketahui hasilnya, jadi a dicari dari persamaan.' }, { t: '−9', s: '3a = −9 sudah benar, tetapi belum dibagi 3.' }, { t: '3', s: 'Tanda tertukar. Periksa: 3(3) + 1 = 10, bukan −8.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur1', waktu: 9, n: 'Nirokke', p: 1, label: 'Latihan bertingkat', judul: 'Isi gelasmu dari tempatmu sekarang', durasi: 420, banyak: [2, 2, 1], tag: 'nilai', soal: 'Kerjakan soal di tingkatmu. <b>Tulis bilangan negatif di dalam kurung.</b>', tugas: JALUR_TUGAS, catatan: '7 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket1', waktu: 5, n: 'Tiket', p: 1, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP1', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'f(x) = 3x − 5. Tentukan f(−2) dan f(4).', j: 'f(−2) = −11, f(4) = 7' }, { t: 'f(x) = 2x + 7 dengan domain {−3, −1, 0, 2}. Tentukan daerah hasilnya.', j: '{1, 5, 7, 11}' }, { t: 'f(x) = 4x − 1 dan f(a) = 11. Tentukan a.', j: 'a = 3' }], catatan: TIKET_CAT },

  /* ===== PERTEMUAN 2: GRAFIK FUNGSI ===== */
  { tipe: 'ingat', id: 'ingat2', waktu: 5, n: 'Ingat', p: 2, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP1'],
    soal: [{ t: 'f(x) = 5x − 2. Tentukan f(−1).', j: '−7' }, { t: 'f(x) = 2x + 3 dan f(a) = 11. Tentukan a.', j: 'a = 4' }, { t: 'Pada titik (4, −1), mana koordinat x dan mana koordinat y?', j: 'x = 4, y = −1' }, { t: 'Soal lama: n(A) = 2 dan n(B) = 4. Berapa banyak fungsi dari A ke B?', j: '4² = 16' }],
    catatan: 'Buku ditutup, 3 menit menulis, 2 menit mencocokkan. Nomor 3 menyiapkan grafik.' },

  { tipe: 'grafik', id: 'eks2', waktu: 15, n: 'Niteni', p: 2, label: 'Eksplorasi', judul: 'Dari tabel ke grafik',
    soal: [{ n: 'Titik-titik', f: [2, -1], dom: [0, 1, 2, 3], R: [-2, 5, -3, 7], t: 'f(x) = 2x − 1 dengan domain {0, 1, 2, 3}. Buka nilainya di tabel, lalu ketuk keempat titiknya.', a: 'Empat titik (0, −1), (1, 1), (2, 3), (3, 5). Letaknya segaris, tetapi tidak dihubungkan.' },
           { n: 'Turun', f: [-1, 3], dom: [-2, -1, 0, 1, 2, 3, 4], R: [-3, 5, -3, 6], t: 'f(x) = −x + 3 dengan domain {−2, −1, 0, 1, 2, 3, 4}. Gambar titik-titiknya. Ke mana arahnya?', a: 'Setiap x naik 1, f(x) turun 1. Titik-titiknya membentuk garis yang turun.' },
           { n: 'Garis', f: [1, -2], real: [-2, 4], contoh: [-2, 0, 2, 4], R: [-3, 5, -5, 4], t: 'f(x) = x − 2 untuk −2 ≤ x ≤ 4, x bilangan real. Ketuk beberapa titik, lalu tampilkan grafiknya.', a: 'Di antara titik bulat masih ada x lain, misalnya x = 1,5 dengan f(1,5) = −0,5. Jadi grafiknya ruas garis dari (−2, −4) sampai (4, 2).' }],
    catatan: 'Satu murid maju per titik; kelas memeriksa dengan tabel. Titik yang salah menjadi merah setelah Periksa. Setelah soal 1 dan 2, tanyakan: apa yang sama dari letak titik-titiknya? Soal 3 membandingkan domain bilangan tertentu dengan domain bilangan real.' },

  { tipe: 'konsep', id: 'konsep2', waktu: 7, n: 'Niteni', p: 2, label: 'Konsep', judul: 'Menggambar grafik fungsi',
    tab: [{ n: 'Langkah', h: '<ol><li>Buat tabel x dan f(x).</li><li>Tulis pasangan (x, f(x)) sebagai titik. x ke kanan atau kiri, f(x) ke atas atau bawah.</li><li>Gambar titik-titiknya pada bidang Cartesius.</li><li>Hubungkan titik-titik <b>hanya</b> bila domainnya bilangan real.</li></ol>' },
          { n: 'Titik atau garis', h: '<p><b>Domain bilangan tertentu</b>, misalnya {0, 1, 2, 3}: grafiknya titik-titik terpisah.</p><p><b>Domain bilangan real</b>, misalnya −2 ≤ x ≤ 4: di antara dua titik selalu ada x lain, jadi grafiknya garis dari ujung ke ujung.</p>' },
          { n: 'Fungsi linear', h: '<p class="lead">Grafik f(x) = ax + b selalu lurus. Karena itu disebut <b>fungsi linear</b>.</p><p><b>a</b>: berapa f(x) naik setiap x naik 1. Bila a negatif, grafiknya turun.</p><p><b>b</b>: grafik memotong sumbu y di titik (0, b).</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Koordinat terbalik.</b> Titiknya (x, f(x)), bukan (f(x), x).</li><li><b>Titik selalu dihubungkan.</b> Lihat dulu domainnya.</li><li><b>Garis diperpanjang terus.</b> Grafik hanya sepanjang domainnya.</li></ul>' }],
    catatan: 'Tab Fungsi linear menjawab pertanyaan Halim dan Mawardi di buku siswa halaman 184: fungsi linear dikenali dari grafik yang lurus.' },

  { tipe: 'langkah', id: 'contoh2', waktu: 7, n: 'Nirokke', p: 2, label: 'Contoh', judul: 'Grafik dengan domain bilangan real',
    soal: 'Gambar grafik <b>f(x) = 2x − 1</b> untuk −1 ≤ x ≤ 3, x bilangan real.',
    langkah: [['Buat tabel', 'x = −1, 0, 1, 2, 3 menghasilkan f(x) = −3, −1, 1, 3, 5.'], ['Gambar titiknya', '(−1, −3), (0, −1), (1, 1), (2, 3), (3, 5).'], ['Hubungkan', 'Domainnya bilangan real. Misalnya x = 0,5 menghasilkan f(0,5) = 0, dan titik (0,5; 0) juga terletak di garis itu.'], ['Batasi', 'Garis hanya dari x = −1 sampai x = 3. Kedua ujungnya diberi titik penuh.']],
    gambar: k => gambarBidang([-2, 4, -4, 6], { titik: k >= 2 ? [[-1, -3], [0, -1], [1, 1], [2, 3], [3, 5]] : [], garis: k >= 3 ? [2, -1, -1, 3] : null }),
    catatan: 'Mirip Soal Latihan 4.3 nomor 3 di buku siswa halaman 187, dengan bilangan yang lebih kecil.' },

  { tipe: 'tinjau', id: 'tinjau2', waktu: 6, n: 'Nirokke', p: 2, label: 'Buku salah', judul: 'Di baris mana jawabannya mulai salah?',
    kasus: { soal: 'Seorang murid menggambar grafik f(x) = 2x − 1 dengan domain {0, 1, 2, 3}.', s: 'f(x) = 2x − 1, x ∈ {0, 1, 2, 3}', baris: ['f(0) = −1, f(1) = 1, f(2) = 3, f(3) = 5.', 'Titiknya (0, −1), (1, 1), (2, 3), (3, 5).', 'Keempat titik dihubungkan dengan penggaris menjadi garis lurus.'], salah: 2, sebab: 'Domainnya hanya 0, 1, 2, dan 3. Tidak ada x = 0,5 atau 1,5, jadi titik-titiknya <b>tidak dihubungkan</b>.', singkat: 'titik dihubungkan padahal domainnya bilangan tertentu', benar: 'empat titik terpisah' },
    catatan: 'Baris 1 dan 2 benar. Bandingkan dengan Contoh tadi: rumusnya hampir sama, domainnya yang berbeda.' },

  { tipe: 'kelompokkan', id: 'kelompok2', waktu: 6, n: 'Nirokke', p: 2, label: 'Titik atau garis?', judul: 'Grafiknya titik-titik atau garis?', wadah: ['Titik-titik', 'Garis'],
    soal: 'Untuk setiap kartu, pikirkan: apakah ada nilai x <b>di antara</b> dua bilangan bulat?',
    kartu: [{ t: 'Harga x buku tulis, Rp4.000 per buku', w: 0, a: 'Tidak ada 1,5 buku. Banyak buku hanya bilangan cacah.' }, { t: 'Isi tandon setelah x menit', w: 1, a: 'Waktu bisa 1,5 menit atau 2,25 menit, dan isinya terus bertambah.' }, { t: 'f(x) = 2x + 1, x ∈ {1, 2, 3, 4}', w: 0, a: 'Domainnya hanya empat bilangan.' }, { t: 'f(x) = 2x + 1, −1 ≤ x ≤ 3, x bilangan real', w: 1, a: 'Semua bilangan real dari −1 sampai 3 ikut, jadi grafiknya ruas garis.' }, { t: 'Uang kas kamar setelah x santri membayar Rp2.000', w: 0, a: 'Banyak santri hanya bilangan cacah.' }, { t: 'Jarak tempuh sepeda setelah x jam dengan kecepatan tetap', w: 1, a: 'Waktu bisa pecahan, jaraknya terus bertambah.' }, { t: 'Banyak roda pada x sepeda motor', w: 0, a: 'Tidak ada setengah sepeda motor.' }, { t: 'Tinggi lilin yang menyala setelah x jam', w: 1, a: 'Lilin memendek terus, bukan meloncat-loncat.' }],
    catatan: 'Tangan kanan untuk titik-titik, tangan kiri untuk garis.' },

  { tipe: 'benar-salah', id: 'bs2', waktu: 4, n: 'Nirokke', p: 2, label: 'Kuis cepat', judul: 'Benar atau salah?',
    pernyataan: [{ t: 'Grafik fungsi linear dengan domain bilangan real berupa garis lurus.', j: true, a: 'Titik-titiknya segaris dan tidak ada celah di antaranya.' }, { t: 'Titik (3, 5) terletak pada grafik f(x) = 2x − 1.', j: true, a: 'f(3) = 6 − 1 = 5.' }, { t: 'Grafik f(x) = x + 2 memotong sumbu y di titik (2, 0).', j: false, a: 'Sumbu y dipotong saat x = 0: titiknya (0, 2).' }, { t: 'Grafik fungsi dengan domain {1, 2, 3} harus digambar sebagai garis.', j: false, a: 'Domainnya hanya tiga bilangan, jadi grafiknya tiga titik.' }],
    catatan: 'Murid menjawab dulu di buku, baru ketuk jawaban.' },

  { tipe: 'penentu', id: 'penentu2', waktu: 5, n: 'Nirokke', p: 2, label: 'Penentu', judul: 'Membaca grafik', tp: ['TP2'], ulang: 'eks2',
    soal: [{ id: 'P-03', tp: 'TP2', soal: 'Fungsi f(x) = x + 1 dengan domain {0, 1, 2, 3}. Grafiknya berupa …', kunci: 0, alasan: 'Domainnya hanya empat bilangan, jadi ada empat titik yang tidak dihubungkan.',
             opsi: [{ t: 'empat titik yang tidak dihubungkan' }, { t: 'ruas garis dari (0, 1) sampai (3, 4)', s: 'Garis hanya untuk domain bilangan real. Domain ini hanya empat bilangan.' }, { t: 'garis lurus tanpa ujung', s: 'Grafik hanya sepanjang domainnya, dan domain ini hanya empat bilangan.' }, { t: 'empat titik pada sumbu x', s: 'f(x) bukan 0. Titiknya (0, 1), (1, 2), (2, 3), (3, 4).' }] },
           { id: 'P-04', tp: 'TP2', soal: 'Titik mana yang terletak pada grafik f(x) = 2x − 3?', kunci: 0, alasan: runtut('f(2) = 2 × 2 − 3 = 4 − 3 = 1') + '<br>Jadi titik (2, 1) terletak pada grafik.',
             opsi: [{ t: '(2, 1)' }, { t: '(1, 2)', s: 'x dan y tertukar. f(2) = 1 ditulis (2, 1).' }, { t: '(0, 3)', s: 'f(0) = −3, bukan 3. Tanda b ikut terbawa.' }, { t: '(3, 9)', s: 'Dihitung 2 × 3 + 3. Rumusnya dikurangi 3: f(3) = 3.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur2', waktu: 10, n: 'Nirokke', p: 2, label: 'Latihan bertingkat', judul: 'Lanjutkan isi gelasmu', durasi: 480, banyak: [2, 2, 1], tag: 'grafik', soal: 'Kerjakan soal di tingkatmu. <b>Gambar sketsa grafiknya</b> bila perlu.', tugas: JALUR_TUGAS, catatan: '8 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket2', waktu: 5, n: 'Tiket', p: 2, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP2', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'Gambar grafik f(x) = x + 1 untuk x ∈ {−1, 0, 1, 2}.', j: 'Empat titik (−1, 0), (0, 1), (1, 2), (2, 3), tidak dihubungkan.' }, { t: 'Apakah titik (−2, −5) terletak pada grafik f(x) = 2x − 1? Jelaskan.', j: 'Ya, karena f(−2) = −4 − 1 = −5.' }, { t: 'Di titik mana grafik f(x) = 3x − 6 memotong sumbu y?', j: '(0, −6)' }], catatan: TIKET_CAT },

  /* ===== PERTEMUAN 3: MENENTUKAN RUMUS FUNGSI LINEAR ===== */
  { tipe: 'ingat', id: 'ingat3', waktu: 5, n: 'Ingat', p: 3, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP1', 'TP2'],
    soal: [{ t: 'Grafik f(x) = x − 3 memotong sumbu y di titik mana?', j: '(0, −3)' }, { t: 'Mengapa grafik fungsi dengan domain {1, 2, 3} tidak dihubungkan?', j: 'Karena tidak ada anggota domain di antara 1, 2, dan 3.' }, { t: 'Titik (2, 5) terletak pada grafik f(x) = 2x + b. Berapa b?', j: 'b = 1' }, { t: 'Soal lama: selesaikan 3a + 2 = 14.', j: 'a = 4' }],
    catatan: 'Nomor 3 dan 4 menyiapkan cara menemukan rumus fungsi.' },

  { tipe: 'grafik', id: 'eks3', waktu: 12, n: 'Niteni', p: 3, label: 'Eksplorasi', judul: 'Atur garisnya sampai melewati kedua titik',
    soal: [{ n: '(1, 3) dan (3, 7)', cari: [[1, 3], [3, 7]], R: [-2, 5, -3, 9], t: 'Atur a dan b sampai garis f(x) = ax + b melewati kedua titik. Amati apa yang berubah saat a diubah, dan saat b diubah.', a: 'Dari x = 1 ke x = 3, f(x) naik 4, jadi tiap langkah naik 2.' },
           { n: '(−1, −4) dan (2, 5)', cari: [[-1, -4], [2, 5]], R: [-3, 4, -6, 8], t: 'Ini contoh di buku: f(−1) = −4 dan f(2) = 5. Tebak dulu a-nya sebelum mencoba.', a: 'Naik 9 dalam 3 langkah, jadi a = 3.' },
           { n: '(0, 5) dan (2, 1)', cari: [[0, 5], [2, 1]], R: [-2, 5, -4, 7], t: 'Kali ini garisnya turun. Apa tanda a? Lalu, berapa b bila garis melewati (0, 5)?', a: 'Turun 4 dalam 2 langkah, jadi a = −2. Titik (0, 5) ada di sumbu y, jadi b = 5.' }],
    catatan: 'Regu bergantian memberi perintah: "a tambah satu", "b kurang dua". Tanyakan: a mengubah apa, b mengubah apa? Arahkan ke temuan: a = naiknya f(x) dibagi majunya x. Jangan beri rumusnya dulu.' },

  { tipe: 'konsep', id: 'konsep3', waktu: 6, n: 'Niteni', p: 3, label: 'Konsep', judul: 'Menentukan rumus fungsi linear',
    tab: [{ n: 'Dua nilai cukup', h: '<p class="lead">Fungsi linear f(x) = ax + b punya dua bilangan yang belum diketahui: a dan b. Karena itu cukup dua nilai fungsi untuk menemukannya.</p>' },
          { n: 'Cara selisih', h: '<p class="formula">a = selisih f(x) : selisih x</p><p>Lalu cari b dari salah satu nilai: b = f(p) − a × p.</p><p>Contoh: f(1) = 3 dan f(3) = 7.</p><p class="formula">' + runtut('a = (7 − 3) : (3 − 1) = 4 : 2 = 2 | b = 3 − 2 × 1 = 3 − 2 = 1') + '</p><p>Jadi f(x) = 2x + 1.</p>' },
          { n: 'Cara buku', h: '<p>Tulis dua persamaan, lalu kurangkan supaya b hilang:</p><p class="formula">−a + b = −4<br>2a + b = 5</p><p>Dikurangkan: −3a = −9, jadi a = 3. Substitusi ke 2a + b = 5: b = −1.</p><p class="soft">Contoh 4.10 di buku siswa halaman 182.</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Selisih f(x) tidak dibagi.</b> Naik 6 dalam 2 langkah berarti a = 3, bukan 6.</li><li><b>Urutan pengurangan berbeda.</b> Bila f(x) dikurangi dari kanan ke kiri, x juga.</li><li><b>Tidak dicek.</b> Masukkan kedua nilai ke rumus yang ditemukan.</li></ul>' }],
    catatan: 'Cara selisih lebih cepat dipahami; cara buku (eliminasi) dipakai lagi di materi sistem persamaan. Murid boleh memilih salah satu.' },

  { tipe: 'langkah', id: 'contoh3', waktu: 7, n: 'Nirokke', p: 3, label: 'Contoh', judul: 'Rumus dari dua nilai fungsi',
    soal: 'Fungsi linear f bernilai <b>−4</b> ketika x = −1 dan bernilai <b>5</b> ketika x = 2. Tentukan rumusnya.',
    langkah: [['Selisih x', '2 − (−1) = 3'], ['Selisih f(x)', '5 − (−4) = 9'], ['Nilai a', runtut('a = 9 : 3 = 3') + '<br>Setiap x naik 1, f(x) naik 3.'], ['Nilai b', runtut('3 × 2 + b = 5 | 6 + b = 5 | b = 5 − 6 = −1')], ['Rumus dan cek', 'f(x) = 3x − 1. Cek:<br>' + runtut('f(−1) = 3(−1) − 1 = −3 − 1 = −4')]],
    gambar: k => gambarBidang([-3, 4, -6, 8], { titik: [[-1, -4, '(−1, −4)'], [2, 5, '(2, 5)']], garis: k >= 4 ? [3, -1, -5 / 3, 3] : null }),
    catatan: 'Contoh 4.10 di buku siswa halaman 182, dikerjakan dengan cara selisih. Tunjukkan cara buku lewat tab Cara buku bila ada murid yang bertanya.' },

  { tipe: 'lengkapi', id: 'lengkapi3', waktu: 7, n: 'Nirokke', p: 3, label: 'Lengkapi langkah', judul: 'Dari dua nilai ke rumus',
    tahap: [{ n: 'Tinggal satu', kosong: 1, soal: 'Bak mandi diisi air. Isinya V(t) = V₀ + at liter setelah t menit. V(3) = 23 dan V(7) = 47. Tentukan isi awal V₀.', baris: [['dari menit 3 ke menit 7: 4 menit', 'selisih t'], ['air bertambah 47 − 23 = 24 liter', 'selisih V'], ['a = 24 : 4 = 6 liter per menit', 'laju aliran'], ['V₀ = 23 − 3 × 6 = 5 liter', 'isi sebelum diisi']], tanya: 'berapa isi bak setelah 15 menit?' },
            { n: 'Tinggal dua', kosong: 2, soal: 'Tarif ojek (ribu rupiah) f(x) = ax + b untuk x km. f(2) = 13 dan f(5) = 22. Tentukan rumusnya.', baris: [['selisih x = 5 − 2 = 3', 'jarak bertambah'], ['selisih f(x) = 22 − 13 = 9', 'tarif bertambah'], ['a = 9 : 3 = 3', 'tarif per km'], ['b = 13 − 3 × 2 = 7, jadi f(x) = 3x + 7', 'tarif awal']], tanya: 'apa arti angka 7 pada tarif ojek?' },
            { n: 'Sendiri', kosong: 4, soal: 'Fungsi linear g memenuhi g(1) = 6 dan g(4) = −3. Tentukan rumusnya.', baris: [['selisih x = 4 − 1 = 3', 'x bertambah'], ['selisih g(x) = −3 − 6 = −9', 'g(x) berkurang'], ['a = −9 : 3 = −3', 'grafiknya turun'], ['b = 6 − (−3) × 1 = 9, jadi g(x) = −3x + 9', 'cek: g(4) = −12 + 9 = −3']], tanya: 'mengapa a negatif?' }],
    catatan: 'Tahap 1 adalah Soal Latihan 4.3 nomor 9 di buku siswa halaman 189. Jawaban pertanyaannya: V(15) = 5 + 6 × 15 = 95 liter. Tarif ojek hanya ilustrasi.' },

  { tipe: 'penentu', id: 'penentu3', waktu: 5, n: 'Nirokke', p: 3, label: 'Penentu', judul: 'Menemukan a dan b', tp: ['TP3'], ulang: 'eks3',
    soal: [{ id: 'P-05', tp: 'TP3', soal: 'Fungsi linear f dengan f(1) = 5 dan f(3) = 11. Nilai a adalah …', kunci: 0, alasan: runtut('a = (11 − 5) : (3 − 1) = 6 : 2 = 3'),
             opsi: [{ t: '3' }, { t: '6', s: 'Selisih f(x) belum dibagi selisih x.' }, { t: '2', s: 'Dibagi 3, bukan selisih x yaitu 3 − 1 = 2.' }, { t: '4', s: 'Kedua nilai dijumlah lalu dibagi 4. Yang dipakai selisihnya.' }] },
           { id: 'P-06', tp: 'TP3', soal: 'f(x) = 3x + b dan f(1) = 5. Nilai b adalah …', kunci: 0, alasan: runtut('3 × 1 + b = 5 | 3 + b = 5 | b = 5 − 3 = 2'),
             opsi: [{ t: '2' }, { t: '8', s: '3 ditambahkan pada 5. Seharusnya 5 − 3.' }, { t: '5', s: 'f(1) belum tentu sama dengan b. b adalah f(0).' }, { t: '−2', s: 'Tanda tertukar. Periksa: 3 − 2 = 1, bukan 5.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur3', waktu: 7, n: 'Nirokke', p: 3, label: 'Latihan bertingkat', judul: 'Lanjutkan isi gelasmu', durasi: 300, banyak: [2, 2, 1], tag: 'cari', soal: 'Kerjakan soal di tingkatmu. <b>Cari a dulu, baru b.</b>', tugas: JALUR_TUGAS, catatan: '5 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'juara', id: 'juara', waktu: 6, n: 'Nambahi', p: 3, label: 'Soal juara', judul: 'Pilih satu soal, pikirkan sampai tuntas', durasi: 300,
    aturan: 'Lima menit. Empat menit pertama tanpa petunjuk. Tulis yang sudah dicoba, termasuk yang gagal.',
    soal: [{ id: 'J-01', tp: 'TP3', judul: 'Lilin', t: 'Sebatang lilin tingginya 20 cm. Setelah menyala 3 jam tingginya 14 cm, dan lilin memendek dengan laju tetap.<br><br><b>a.</b> Tulis rumus tinggi lilin h(t) setelah t jam.<br><b>b.</b> Kapan tingginya 6 cm?<br><b>c.</b> Berapa domain t yang masuk akal, dan seperti apa grafiknya?', petunjuk: ['Dalam 3 jam memendek 6 cm. Berapa per jam?', 'Lilin habis saat h(t) = 0.'],
             jawab: '<b>a.</b> h(t) = 20 − 2t. <b>b.</b> 20 − 2t = 6, jadi t = 7 jam. <b>c.</b> 0 ≤ t ≤ 10, karena lilin habis setelah 10 jam. Grafiknya ruas garis turun dari (0, 20) sampai (10, 0).' },
           { id: 'J-02', tp: 'TP1', judul: 'Semua pasangan a dan b', t: 'Diketahui f(x) = ax + 8 dan f(b) = −10. Salah satu pasangan yang mungkin adalah a = −3 dan b = 6.<br><br><b>a.</b> Tunjukkan bahwa a × b = −18.<br><b>b.</b> Temukan semua pasangan bilangan bulat a dan b yang mungkin. Ada berapa?', petunjuk: ['Tulis f(b) = ab + 8 = −10.', 'Daftar semua pasangan bilangan bulat yang hasil kalinya −18.'],
             jawab: '<b>a.</b> ab + 8 = −10, jadi ab = −18. <b>b.</b> Ada 12 pasangan (a, b): (−1, 18), (−2, 9), (−3, 6), (−6, 3), (−9, 2), (−18, 1), (1, −18), (2, −9), (3, −6), (6, −3), (9, −2), (18, −1).' },
           { id: 'J-03', tp: 'TP1', judul: 'Daerah hasil pada selang', t: 'f(x) = 4x − 3 dengan domain −2 ≤ x ≤ 1, x bilangan real.<br><br><b>a.</b> Tentukan daerah hasilnya.<br><b>b.</b> Untuk g(x) = −2x + 1 dengan domain −1 ≤ x ≤ 3, tentukan daerah hasilnya. Apa yang berbeda dari soal a?', petunjuk: ['Hitung nilai fungsi di kedua ujung domain.', 'Bila a negatif, ujung kiri domain menghasilkan nilai terbesar.'],
             jawab: '<b>a.</b> f(−2) = −11 dan f(1) = 1, jadi −11 ≤ f(x) ≤ 1. <b>b.</b> g(−1) = 3 dan g(3) = −5, jadi −5 ≤ g(x) ≤ 3. Karena a negatif, urutannya terbalik: ujung kiri domain memberi nilai terbesar.' }],
    catatan: 'J-02 dari Ayo Berpikir Kreatif dan Soal Latihan 4.3 nomor 5, J-03 dari Contoh 4.11 di buku siswa. Semua murid mencoba; soal yang tidak terpakai menjadi tugas asrama.' },

  { tipe: 'karya', id: 'karya', waktu: 7, n: 'Nambahi', p: 3, label: 'Karya', judul: 'Pilih bentuk karyamu', durasi: 300,
    soal: 'Tunjukkan pemahamanmu dengan cara yang paling kamu sukai. Kelompok 3 atau 4 santri, cukup setengah halaman buku.',
    pilihan: [
      { t: '<b>Grafik f(x) = 2x − 1</b> untuk x = 0, 1, 2, 3.', c: 'Titiknya (0, −1), (1, 1), (2, 3), (3, 5). Cukup titik, karena domainnya hanya empat bilangan itu.' },
      { t: '<b>Satu soal</b> mencari rumus dari dua nilai fungsi, lengkap dengan kuncinya.', c: 'f(x) = ax + b, f(1) = 5, f(3) = 11. Kunci: a = 6 : 2 = 3 dan b = 5 − 3 = 2, jadi f(x) = 3x + 2.' },
      { t: 'Untuk f(x) = 5 − 2x, jelaskan <b>mengapa f(−3) = 11</b>, bukan −1.', c: '2 × (−3) = −6. Mengurangi −6 sama dengan menambah 6, jadi 5 + 6 = 11.' }],
    catatan: 'Nambahi dan diferensiasi produk: kelompok memilih menggambar, menulis, atau berbicara. Kriterianya sama untuk ketiganya: benar, jelas, ada alasan. 5 menit bekerja, 2 menit bertukar karya dengan kelompok sebelah; yang memilih berbicara menyampaikannya saat bertukar. Ketuk Contoh hanya bila kelompok buntu. Karya yang belum selesai diteruskan di asrama.' },

  { tipe: 'refleksi', id: 'refleksi', waktu: 3, n: 'Tutup', p: 3, label: 'Refleksi', judul: 'Sekarang, seberapa penuh gelasmu?',
    tujuan: [{ t: 'Aku bisa menghitung nilai fungsi, juga untuk bilangan negatif.', ulang: 'mesin' }, { t: 'Aku bisa menggambar grafik dan tahu kapan titiknya dihubungkan.', ulang: 'eks2' }, { t: 'Aku bisa menemukan rumus fungsi linear dari dua nilainya.', ulang: 'eks3' }],
    tiket: 'Jelaskan kepada temanmu: <b>mengapa dua nilai fungsi sudah cukup untuk menemukan rumus fungsi linear?</b>',
    contoh: 'Rumusnya f(x) = ax + b, jadi yang belum diketahui hanya a dan b. Dari dua nilai, selisihnya memberi a, lalu salah satu nilai memberi b.',
    catatan: 'Penilaian diri 1 menit, penjelasan berpasangan 2 menit.' },

  { tipe: 'ingat', id: 'tiket3', waktu: 4, n: 'Tutup', p: 3, label: 'Tiket keluar', judul: 'Tiga soal penutup materi', hitung: true, tp: 'TP3', durasi: 180, ajakan: 'Kerjakan sendiri di selembar kertas. Hasilnya menentukan apakah materi ini sudah tuntas.',
    soal: [{ t: 'Fungsi linear f dengan f(1) = 4 dan f(3) = 10. Tentukan rumusnya.', j: 'f(x) = 3x + 1' }, { t: 'f(x) = ax + 5 dan f(2) = 1. Tentukan a.', j: 'a = −2' }, { t: 'Bak berisi 8 liter dan bertambah 3 liter tiap menit. Tulis rumusnya, lalu hitung isinya setelah 12 menit.', j: 'V(t) = 3t + 8; V(12) = 44 liter' }],
    catatan: TIKET_CAT },

  { tipe: 'rekap', waktu: 1, n: 'Tutup', p: 3, label: 'Rekap', judul: 'Hasil belajarmu di materi ini', catatan: 'Tutup dengan rekap. Tandai "Materi ini sudah selesai" saat mengakhiri pertemuan.' },

  /* ===== TAMBAHAN ===== */
  { tipe: 'kuis', id: 'kuis', waktu: 0, n: 'Tambahan', p: 0, label: 'Kuis', judul: 'Cek pemahamanmu', jumlah: { 1: 2, 2: 2, 3: 1 }, catatan: 'Lima soal acak dari seluruh materi, jadi dipakai sesudah pertemuan 3.' },
  { tipe: 'latihan', id: 'latihan', waktu: 0, n: 'Tambahan', p: 0, label: 'Latihan tambahan', judul: 'Soal selalu baru', levelNama: ['Satu langkah', 'Dua langkah', 'Bernalar'], catatan: 'Soal dibuat acak dengan angka berbeda dari seluruh materi.' }
];

/* BANK SOAL. tag: nilai, grafik, cari. Bentuk butirnya dijelaskan di plsv/isi.js. */
const cf = n => n === 1 ? '' : n === -1 ? '−' : tanda(n);
const nz = (a, b) => { let v; do v = R(a, b); while (!v); return v; };
const BANK = [
  { id: 'L1-G1', tag: 'nilai', level: 1, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menghitung nilai fungsi untuk x negatif', gen() { const a = R(2, 5), b = nz(-9, 9), k = -R(1, 5), j = a * k + b;
    return { soal: `f(x) = ${rm(a, b)}. Nilai f(${tanda(k)}) adalah …`, jawab: j, satuan: '', label: `f(${tanda(k)})`, salah: [[-a * k + b, 'Tanda negatif pada x terlewat.'], [a * k - b, `Tanda ${b > 0 ? '+' : '−'} pada ${Math.abs(b)} ikut berubah.`], [a * (k + b), 'Dijumlah dulu, baru dikali. Kalikan dulu.']], petunjuk: [`Tulis f(${tanda(k)}) = ${a} × ${kr(k)} ${b > 0 ? '+ ' + b : '− ' + -b}.`, `${a} × ${kr(k)} = ${tanda(a * k)}.`], langkah: [`f(${tanda(k)}) = ${a}${kr(k)} ${b > 0 ? '+ ' + b : '− ' + -b}`, `= ${tanda(a * k)} ${b > 0 ? '+ ' + b : '− ' + -b} = ${tanda(j)}`] }; } },
  { id: 'L1-G2', tag: 'nilai', level: 1, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menghitung nilai fungsi dengan koefisien negatif', gen() { const a = -R(2, 4), b = R(1, 9), k = nz(-4, 5), j = a * k + b;
    return { soal: `g(x) = ${rm(a, b)}. Nilai g(${tanda(k)}) adalah …`, jawab: j, satuan: '', label: `g(${tanda(k)})`, salah: [[-a * k + b, 'Tanda negatif pada koefisien terlewat.'], [a * k - b, `Tanda + pada ${b} berubah.`], [-(a * k + b), 'Hasilnya diberi tanda yang berlawanan.']], petunjuk: [`Ganti x dengan ${tanda(k)}: ${tanda(a)} × ${kr(k)} + ${b}.`, 'Negatif × negatif = positif; negatif × positif = negatif.'], langkah: [`g(${tanda(k)}) = ${tanda(a)} × ${kr(k)} + ${b}`, `= ${tanda(a * k)} + ${b} = ${tanda(j)}`] }; } },
  { id: 'L2-G1', tag: 'nilai', level: 2, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan x dari nilai fungsi', gen() { const a = R(2, 5), b = nz(-8, 8), c = nz(-5, 6), v = a * c + b;
    return { soal: `f(x) = ${rm(a, b)} dan f(c) = ${tanda(v)}. Nilai c adalah …`, jawab: c, satuan: '', label: 'c', salah: [[a * v + b, `Itu f(${tanda(v)}). ${tanda(v)} adalah hasilnya, bukan x.`], [v - b, `${a}c = ${tanda(v - b)} sudah benar, tetapi belum dibagi ${a}.`], [(v + b) / a, `${b > 0 ? b + ' ditambahkan' : -b + ' dikurangkan'}. Seharusnya kebalikannya.`]], petunjuk: [`Tulis ${a}c ${b > 0 ? '+ ' + b : '− ' + -b} = ${tanda(v)}.`, `${b > 0 ? 'Kurangi ' + b : 'Tambah ' + -b}, lalu bagi ${a}.`], langkah: [`${a}c ${b > 0 ? '+ ' + b : '− ' + -b} = ${tanda(v)}`, `${a}c = ${tanda(v - b)}`, `c = ${tanda(c)}`] }; } },
  { id: 'L2-G2', tag: 'nilai', level: 2, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan anggota terkecil daerah hasil', gen() { const a = P([-3, -2, 2, 3]), b = nz(-6, 6), p = -R(1, 3), D = [p, p + 1, p + 2, p + 3], r = D.map(x => a * x + b), j = Math.min(...r);
    return { soal: `f(x) = ${rm(a, b)} dengan domain {${D.map(tanda).join(', ')}}. Anggota <b>terkecil</b> daerah hasil f adalah …`, jawab: j, satuan: '', label: 'anggota terkecil', salah: [[Math.max(...r), 'Itu anggota terbesar.'], [a * p + b === j ? a * (p + 3) + b + 1 : a * p + b, 'Belum tentu dari anggota domain terkecil. Hitung semuanya.']], petunjuk: ['Hitung f(x) untuk keempat anggota domain.', a < 0 ? 'Koefisien x negatif: x terbesar menghasilkan nilai terkecil.' : 'Koefisien x positif: x terkecil menghasilkan nilai terkecil.'], langkah: [...D.map((x, i) => `f(${tanda(x)}) = ${tanda(r[i])}`), `Terkecil: ${tanda(j)}`] }; } },
  { id: 'L3-G1', tag: 'nilai', level: 3, tp: 'TP1', kognitif: 'C4', tipe: 'gen', indikator: 'Menentukan koefisien lalu nilai fungsi', gen() { const a = nz(-5, 5), b = R(4, 9), k = R(2, 3), v = a * k + b, m = R(4, 6), j = a * m + b;
    return { soal: `h(x) = ax + ${b} dan h(${k}) = ${tanda(v)}. Nilai h(${m}) adalah …`, jawab: j, satuan: '', label: `h(${m})`, salah: [[a, 'Itu nilai a. Masih harus menghitung h(' + m + ').'], [v + (m - k), 'Polanya bukan bertambah 1. Cari a dulu.'], [a * m - b, `Tambahan ${b} ikut menjadi pengurangan.`]], petunjuk: [`Tulis ${k}a + ${b} = ${tanda(v)}, lalu cari a.`, `Setelah a ketemu, hitung h(${m}) = ${m}a + ${b}.`], langkah: [`${k}a + ${b} = ${tanda(v)}`, `${k}a = ${tanda(v - b)}`, `a = ${tanda(a)}`, `h(${m}) = ${tanda(a)} × ${m} + ${b} = ${tanda(a * m)} + ${b} = ${tanda(j)}`] }; } },

  { id: 'L1-G3', tag: 'grafik', level: 1, tp: 'TP2', kognitif: 'C2', tipe: 'gen', indikator: 'Menentukan titik potong grafik dengan sumbu y', gen() { const a = nz(-4, 5), b = nz(-9, 9);
    return { soal: `Grafik f(x) = ${rm(a, b)} memotong sumbu y di titik (0, n). Nilai n adalah …`, jawab: b, satuan: '', label: 'n', salah: [[a, 'Itu koefisien x. Sumbu y dipotong saat x = 0.'], [-b, 'Tandanya tertukar.'], [a + b, 'Itu f(1). Sumbu y dipotong saat x = 0.']], petunjuk: ['Titik pada sumbu y selalu punya x = 0.', `Hitung f(0) = ${a} × 0 ${b > 0 ? '+ ' + b : '− ' + -b}.`], langkah: [`f(0) = ${tanda(b)}`, `Titiknya (0, ${tanda(b)})`] }; } },
  { id: 'L1-G4', tag: 'grafik', level: 1, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan koordinat y titik pada grafik', gen() { const a = nz(-3, 4), b = nz(-6, 6), k = nz(-3, 4), j = a * k + b;
    return { soal: `Titik (${tanda(k)}, n) terletak pada grafik f(x) = ${rm(a, b)}. Nilai n adalah …`, jawab: j, satuan: '', label: 'n', salah: [[k, 'Itu koordinat x.'], [a * k - b, 'Tanda b berubah.'], [a + k + b, `${a}x artinya ${a} kali x, bukan ditambah.`]], petunjuk: ['Titik (x, y) pada grafik berarti y = f(x).', `Hitung f(${tanda(k)}).`], langkah: [`n = f(${tanda(k)}) = ${tanda(a)} × ${kr(k)} ${b > 0 ? '+ ' + b : '− ' + -b} = ${tanda(a * k)} ${b > 0 ? '+ ' + b : '− ' + -b} = ${tanda(j)}`] }; } },
  { id: 'L2-G3', tag: 'grafik', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan titik potong grafik dengan sumbu x', gen() { const r = nz(-4, 5), a = P([1, 2, 3, -1, -2]), b = -a * r;
    return { soal: `Grafik f(x) = ${rm(a, b)} memotong sumbu x di titik (m, 0). Nilai m adalah …`, jawab: r, satuan: '', label: 'm', salah: [[-r, 'Tandanya tertukar. Periksa dengan menghitung f(m).'], [b, 'Itu titik potong dengan sumbu y.']], petunjuk: ['Titik pada sumbu x punya y = 0, jadi f(m) = 0.', `Selesaikan ${rm(a, b).replace('x', 'm')} = 0.`], langkah: [`${rm(a, b).replace('x', 'm')} = 0`, ...(a === 1 ? [] : [`${cf(a)}m = ${tanda(-b)}`]), `m = ${tanda(r)}`] }; } },
  { id: 'L2-G4', tag: 'grafik', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan konstanta dari titik pada grafik', gen() { const a = nz(-4, 4), c = nz(-8, 8), k = nz(-3, 4), m = a * k + c;
    return { soal: `Titik (${tanda(k)}, ${tanda(m)}) terletak pada grafik f(x) = ${cf(a)}x + c. Nilai c adalah …`, jawab: c, satuan: '', label: 'c', salah: [[m + a * k, `${tanda(a * k)} ditambahkan. Seharusnya dikurangkan.`], [m - a, 'x belum dikalikan.'], [m, 'Itu f(' + tanda(k) + '), bukan c.']], petunjuk: [`f(${tanda(k)}) = ${tanda(m)}, jadi ${tanda(a)} × ${kr(k)} + c = ${tanda(m)}.`, `${tanda(a * k)} + c = ${tanda(m)}.`], langkah: [`${tanda(a * k)} + c = ${tanda(m)}`, `c = ${tanda(m)} − ${kr(a * k)} = ${tanda(c)}`] }; } },
  { id: 'L3-G2', tag: 'grafik', level: 3, tp: 'TP2', kognitif: 'C4', tipe: 'gen', indikator: 'Menentukan koefisien dari titik potong dengan kedua sumbu', gen() { const r = nz(-4, 4), a = nz(-3, 3), b = -a * r;
    return { soal: `Grafik f(x) = ax + b memotong sumbu y di (0, ${tanda(b)}) dan sumbu x di (${tanda(r)}, 0). Nilai a adalah …`, jawab: a, satuan: '', label: 'a', salah: [[-a, 'Tanda a tertukar. Periksa: garisnya naik atau turun?'], [b, 'Itu nilai b.'], [r, 'Itu titik potong dengan sumbu x.']], petunjuk: [`Dari (0, ${tanda(b)}) didapat b = ${tanda(b)}.`, `Masukkan (${tanda(r)}, 0): a × ${kr(r)} + ${kr(b)} = 0.`], langkah: [`b = ${tanda(b)}`, `${cf(r)}a ${b >= 0 ? '+ ' + b : '− ' + -b} = 0`, `a = ${tanda(a)}`] }; } },

  { id: 'L1-G5', tag: 'cari', level: 1, tp: 'TP3', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan koefisien dari f(0) dan f(1)', gen() { const a = nz(-5, 6), b = nz(-6, 9);
    return { soal: `Fungsi linear f(x) = ax + b memenuhi f(0) = ${tanda(b)} dan f(1) = ${tanda(a + b)}. Nilai a adalah …`, jawab: a, satuan: '', label: 'a', salah: [[b, 'Itu b, karena f(0) = b.'], [a + b, 'Itu f(1).'], [-a, 'Urutan pengurangan terbalik.']], petunjuk: ['x naik 1, dari 0 ke 1.', `a = f(1) − f(0) = ${tanda(a + b)} − ${kr(b)}.`], langkah: [`a = ${tanda(a + b)} − ${kr(b)} = ${tanda(a)}`] }; } },
  { id: 'L1-G6', tag: 'cari', level: 1, tp: 'TP3', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan konstanta bila koefisien diketahui', gen() { const a = R(2, 5), b = nz(-7, 9), k = R(1, 4), v = a * k + b;
    return { soal: `f(x) = ${a}x + b dan f(${k}) = ${tanda(v)}. Nilai b adalah …`, jawab: b, satuan: '', label: 'b', salah: [[v + a * k, `${a * k} ditambahkan. Seharusnya dikurangkan.`], [v - a, `x = ${k} belum dikalikan.`], [v, 'f(' + k + ') belum tentu sama dengan b.']], petunjuk: [`${a} × ${k} + b = ${tanda(v)}.`, `b = ${tanda(v)} − ${a * k}.`], langkah: [`${a * k} + b = ${tanda(v)}`, `b = ${tanda(b)}`] }; } },
  { id: 'L2-G5', tag: 'cari', level: 2, tp: 'TP3', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan koefisien dari dua nilai fungsi', gen() { const a = nz(-4, 5), b = nz(-6, 6), p = nz(-2, 2), d = R(2, 4), q = p + d, u = a * p + b, v = a * q + b;
    return { soal: `Fungsi linear f memenuhi f(${tanda(p)}) = ${tanda(u)} dan f(${tanda(q)}) = ${tanda(v)}. Nilai a adalah …`, jawab: a, satuan: '', label: 'a', salah: [[v - u, 'Selisih f(x) belum dibagi selisih x.'], [-a, 'Urutan pengurangan x dan f(x) tidak sama.'], [b, 'Itu nilai b.']], petunjuk: [`Selisih x = ${tanda(q)} − ${kr(p)} = ${d}.`, `Selisih f(x) = ${tanda(v)} − ${kr(u)} = ${tanda(v - u)}.`], langkah: [`selisih x = ${d}`, `selisih f(x) = ${tanda(v - u)}`, `a = ${tanda(v - u)} : ${d} = ${tanda(a)}`] }; } },
  { id: 'L2-G6', tag: 'cari', level: 2, tp: 'TP3', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan konstanta dari dua nilai fungsi', gen() { const a = nz(-4, 4), b = nz(-8, 8), p = R(1, 2), q = p + R(1, 3), u = a * p + b, v = a * q + b;
    return { soal: `Fungsi linear f(x) = ax + b memenuhi f(${p}) = ${tanda(u)} dan f(${q}) = ${tanda(v)}. Nilai b adalah …`, jawab: b, satuan: '', label: 'b', salah: [[a, 'Itu nilai a. Lanjutkan mencari b.'], [u + a * p, 'a × ' + p + ' ditambahkan. Seharusnya dikurangkan.'], [u, 'f(' + p + ') belum tentu sama dengan b.']], petunjuk: [`Cari a dulu: (${tanda(v)} − ${kr(u)}) : (${q} − ${p}).`, `Lalu b = f(${p}) − a × ${p}.`], langkah: [`a = ${tanda(v - u)} : ${q - p} = ${tanda(a)}`, `b = ${tanda(u)} − ${kr(a)} × ${p} = ${tanda(b)}`] }; } },
  { id: 'L3-G3', tag: 'cari', level: 3, tp: 'TP3', kognitif: 'C4', tipe: 'gen', indikator: 'Memecahkan masalah kontekstual fungsi linear', gen() { const a = R(2, 6), V0 = R(3, 12), p = R(2, 4), q = p + R(2, 4), r = R(10, 20), u = V0 + a * p, v = V0 + a * q, j = V0 + a * r;
    return { soal: `Isi bak mandi setelah t menit adalah V(t) = V₀ + at liter. Setelah ${p} menit isinya ${u} liter, setelah ${q} menit ${v} liter. Berapa liter isinya setelah ${r} menit?`, jawab: j, satuan: 'liter', salah: [[a * r, 'Isi awal V₀ belum ditambahkan.'], [V0, 'Itu isi awal.'], [Math.round(u / p * r), 'Isinya tidak sebanding dengan waktu karena ada isi awal.']], petunjuk: [`Dalam ${q - p} menit air bertambah ${v - u} liter. Berapa per menit?`, `V₀ = ${u} − ${p} × a.`], langkah: [`a = ${v - u} : ${q - p} = ${a}`, `V₀ = ${u} − ${p} × ${a} = ${V0}`, `V(${r}) = ${V0} + ${a} × ${r} = ${j}`] }; } },

  { id: 'L1-01', level: 1, tp: 'TP1', kognitif: 'C2', tipe: 'pg', indikator: 'Menjelaskan arti nilai fungsi', soal: 'f(x) = 2x + 1. Pernyataan "f(3) = 7" artinya …', opsi: ['bila x diganti 3, hasilnya 7', 'bila x diganti 7, hasilnya 3', 'f dikali 3 sama dengan 7', 'nilai x sama dengan 7'], kunci: 0, pembahasan: 'Bilangan di dalam kurung adalah x. f(3) = 2 × 3 + 1 = 7.' },
  { id: 'L1-02', level: 1, tp: 'TP2', kognitif: 'C2', tipe: 'bs', indikator: 'Menjelaskan bentuk grafik fungsi linear', soal: 'Grafik f(x) = 3x − 2 dengan domain bilangan real berupa garis lurus.', kunci: true, pembahasan: 'f(x) = ax + b adalah fungsi linear; grafiknya lurus.' },
  { id: 'L1-03', level: 1, tp: 'TP2', kognitif: 'C2', tipe: 'pg', indikator: 'Menentukan titik pada grafik', soal: 'Titik yang terletak pada grafik f(x) = x − 4 adalah …', opsi: ['(5, 1)', '(1, 5)', '(4, 4)', '(0, 4)'], kunci: 0, pembahasan: 'f(5) = 5 − 4 = 1, jadi titik (5, 1).' },
  { id: 'L2-01', level: 2, tp: 'TP1', kognitif: 'C3', tipe: 'pg', indikator: 'Menentukan daerah hasil', soal: 'f(x) = −2x + 3 dengan domain {−1, 0, 1, 2}. Daerah hasil f adalah …', opsi: ['{−1, 1, 3, 5}', '{1, 3, 5, 7}', '{−5, −3, −1, 1}', '{−1, 0, 1, 2}'], kunci: 0, pembahasan: 'f(−1) = 5, f(0) = 3, f(1) = 1, f(2) = −1.' },
  { id: 'L2-02', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'bs', indikator: 'Membedakan grafik titik dan garis', soal: 'Grafik banyak uang yang dibayar untuk x buku tulis seharga Rp4.000 per buku sebaiknya digambar sebagai garis.', kunci: false, pembahasan: 'Banyak buku hanya bilangan cacah, jadi grafiknya titik-titik.' },
  { id: 'L2-03', level: 2, tp: 'TP3', kognitif: 'C3', tipe: 'pg', indikator: 'Menentukan rumus dari dua nilai', soal: 'Fungsi linear f memenuhi f(0) = −2 dan f(2) = 4. Rumus f adalah …', opsi: ['f(x) = 3x − 2', 'f(x) = 2x − 2', 'f(x) = 6x − 2', 'f(x) = 3x + 2'], kunci: 0, pembahasan: 'b = f(0) = −2. a = (4 − (−2)) : 2 = 3.' },
  { id: 'L3-01', level: 3, tp: 'TP2', kognitif: 'C4', tipe: 'pg', indikator: 'Menganalisis grafik turun', soal: 'Grafik f(x) = ax + 5 turun dari kiri ke kanan dan melewati titik (2, 1). Nilai a adalah …', opsi: ['−2', '2', '−3', '3'], kunci: 0, pembahasan: '2a + 5 = 1, jadi a = −2. Negatif cocok dengan grafik yang turun.' },
  { id: 'L3-02', level: 3, tp: 'TP1', kognitif: 'C4', tipe: 'pg', indikator: 'Menentukan daerah hasil pada selang', soal: 'f(x) = 3x − 1 dengan domain −1 ≤ x ≤ 2, x bilangan real. Daerah hasil f adalah …', opsi: ['−4 ≤ f(x) ≤ 5', '−1 ≤ f(x) ≤ 2', '−2 ≤ f(x) ≤ 5', '−4 ≤ f(x) ≤ 6'], kunci: 0, pembahasan: 'f(−1) = −4 dan f(2) = 5. Karena a positif, nilainya naik dari −4 sampai 5.' }
];
