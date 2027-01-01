/* @file: relasi/isi.js. Seluruh isi materi ini. Mesinnya ada di folder mesin/. */
"use strict";
/* =====================================================================
   ===================  EDIT KONTEN DI SINI  ============================
   Isi: Relasi (Matematika, Kelas VIII, Bab 4A). Urutannya mengikuti buku siswa halaman 141 sampai 161.
   WAKTU: tiap pertemuan 2 JP x 35 menit = 70 menit, seluruhnya 5 pertemuan = 350 menit.
   Rumusan tujuan pembelajaran masih rumusan kerja: cocokkan dengan CP/ATP resmi.
   Nama santri dan data asrama adalah ilustrasi.
   ===================================================================== */
const CONFIG = {
  judul: 'Relasi', mapel: 'Matematika', kelas: 'VIII', fase: 'D',
  guru: 'Pak Hazz', sekolah: 'MTs An-Nawawi 01 Berjan', jenjang: 'mts', model: 'discovery',
  id: 'relasi', singkat: 'Relasi', pertemuan: 5, jp: 2, menitJP: 35, positif: true,   // positif: semua jawaban hitungan > 0
  tp: { TP1: 'Menjelaskan relasi antara dua himpunan dan memberi contohnya.', TP2: 'Menyajikan relasi dengan diagram panah, himpunan pasangan berurutan, dan diagram Cartesius.', TP3: 'Menyelesaikan masalah sehari-hari dengan relasi.' },
  kbc: { cinta: ['Cinta Diri dan Sesama Manusia', 'Cinta Ilmu'], dpl: ['Komunikasi', 'Penalaran kritis'],
    integrasi: 'Pembagian kamar dan jadwal piket yang adil melatih kepedulian dan saling mengenal antarsantri dari berbagai daerah. Kalimat yang jelas, bukan "santri yang tinggi", adalah adab berkomunikasi supaya tidak ada yang bingung atau tersinggung.',
    nilai: { t: 'Bagaimana caramu membuat pembagian piket kamar yang adil untuk semua?', contoh: 'Setiap santri mendapat giliran yang sama banyak, jadwalnya ditulis jelas, dan disepakati bersama.' } }
};

/* Relasi yang dipakai berulang. P: aturan (a, b) => benar atau salah. */
const Q_KAMAR = { A: SANTRI, B: KAMAR, rel: 'tinggal di', P: TINGGAL };
const Q_KURANG = { A: [2, 3, 5], B: [1, 4, 5, 6], rel: 'kurang dari', P: (a, b) => a < b };
const Q_FAKTOR = { A: [2, 3, 4], B: [4, 6, 8, 9], rel: 'faktor dari', P: (a, b) => b % a === 0 };
const Q_DUAKALI = { A: [2, 4, 6, 8], B: [1, 2, 3, 5], rel: 'dua kali dari', P: (a, b) => a === 2 * b };
const Q_SETENGAH = { A: [1, 2, 3, 4], B: [2, 4, 6, 8], rel: 'setengah dari', P: (a, b) => 2 * a === b };
const Q_LEBIH1 = { A: [3, 4, 5, 6], B: [0, 1, 2, 3, 4, 5], rel: 'satu lebihnya dari', P: (a, b) => a === b + 1 };
const panahBertahap = (q, urut) => k => gambarPanah(q, urut.slice(0, Math.max(0, k)).flat());
const PENENTU_CAT = 'Pertanyaan penentu. 1 menit berpikir sendiri, angkat kartu bersama, hitung, buka jawaban. 80% ke atas: lanjut. 50 sampai 79%: murid saling menjelaskan alasan 2 menit, lalu soal lain. Di bawah 50%: tekan tombol Ulang. Yang dibahas adalah alasannya, bukan siapa yang salah. Tanpa kartu: jari 1 sampai 4.';
const TIKET_CAT = 'Tiga menit mengerjakan, dua menit mencocokkan. Minta murid yang benar 2 atau 3 soal mengangkat tangan, lalu ketik jumlahnya. Bila di bawah 80%, tujuan ini ditandai "perlu diulang" saat pertemuan diakhiri lewat Ruang guru.';
const JALUR_CAT = 'Diferensiasi proses: tujuan sama, titik mulai dan bantuannya berbeda. Dampingi dulu kelompok Mengisi. Tombol Petunjuk dan Jawaban bekerja per jalur. Soal baru mengganti semua soal dengan angka lain.';
const JALUR_TUGAS = ['Boleh memakai petunjuk dan menggambar. Dua benar tanpa petunjuk? Pindah ke Menambah.', 'Tulis alasannya. Dua benar berturut-turut? Pindah ke Berbagi.', 'Selesaikan, lalu dampingi satu teman di jalur Mengisi. Beri pertanyaan, bukan jawaban.'];
const AJAK_TIKET = 'Kerjakan sendiri di selembar kertas. Hasilnya dipakai untuk menyiapkan pertemuan berikutnya.';

const SLIDES = [
  /* ===== PERTEMUAN 1: HIMPUNAN ===== */
  { tipe: 'judul', waktu: 3, n: 'Buka', p: 1, judul: 'Relasi',
    pasang: w => { adeganKamar(w).tampil(2); w.querySelector('svg').setAttribute('preserveAspectRatio', 'xMidYMid meet'); }, sub: 'Santri dan kamarnya, santri dan daerah asalnya, bilangan dan faktornya. Bagaimana matematika menuliskan hubungan seperti itu?',
    catatan: 'Tekan Mulai jam tepat saat pelajaran dimulai. Tanyakan: dari gambar ini, hubungan apa saja yang kalian lihat? Kumpulkan dua atau tiga jawaban tanpa menilai. Materi ini lima pertemuan: himpunan, pengertian relasi, diagram panah dan himpunan pasangan, diagram Cartesius, lalu ketiganya sekaligus.' },

  { tipe: 'materi', id: 'tujuan', waktu: 2, n: 'Buka', p: 1, label: 'Tujuan', judul: 'Apa yang akan kamu capai di materi ini?', penanda: 'TP',
    poin: [CONFIG.tp.TP1, CONFIG.tp.TP2, CONFIG.tp.TP3],
    catatan: 'Hari ini bekalnya dulu, yaitu himpunan. Tujuan pembelajaran ini rumusan kerja; cocokkan dengan CP dan ATP resmi madrasah.' },

  { tipe: 'cek', id: 'cek', waktu: 7, n: 'Buka', p: 1, label: 'Cek awal', judul: 'Seberapa isi gelasmu hari ini?', gelas: 'Gelas setiap orang tidak sama penuh, dan itu wajar. Kita lihat dulu isinya, lalu kita isi bersama.',
    soal: 'Kerjakan tiga soal ini di buku, sendiri, 3 menit. Tidak dinilai.',
    butir: [{ t: 'Tulis semua faktor dari 12', j: '1, 2, 3, 4, 6, 12' }, { t: 'Tulis semua bilangan prima kurang dari 10', j: '2, 3, 5, 7' }, { t: 'Di mana titik (3, 2)? Ke kanan berapa, ke atas berapa?', j: '3 ke kanan, 2 ke atas' }],
    jalur: ['Mendaftar anggota, dengan petunjuk', 'Membaca notasi himpunan', 'Soal cerita, lalu membantu teman'],
    catatan: 'Faktor, prima, dan letak titik dipakai terus di materi ini. Bila lebih dari separuh kelas salah di nomor 1 atau 2, ulas dulu sebelum lanjut. Masukkan jumlah murid tiap jalur; angkanya muncul lagi di slide Latihan bertingkat.' },

  { tipe: 'cerita', id: 'cerita1', waktu: 6, n: 'Niteni', p: 1, label: 'Dunia nyata', judul: 'Siapa yang harus maju?', adegan: adeganBaris, detik: 60,
    kisah: ['Delapan santri berbaris di halaman asrama.', 'Pengurus berkata, "Santri yang tinggi, maju!" Semua saling melihat. Tidak ada yang yakin.', 'Pengurus mengganti kalimatnya, "Santri berjilbab hijau, maju!" Tiga santri langsung maju.'],
    tanya: '<b>Mengapa perintah pertama membingungkan, sedangkan yang kedua tidak?</b> Tulis alasanmu, lalu buat satu perintah lain yang pasti jelas.',
    catatan: 'Belum ada kata himpunan. Biarkan murid menemukan bahwa "tinggi" tidak punya batas yang jelas, sedangkan "berjilbab hijau" jelas. Boleh diperagakan di kelas dengan perintah lain, misalnya "yang lahir di bulan Januari". Hindari perintah tentang bentuk badan atau penampilan murid.' },

  { tipe: 'kelompokkan', id: 'eks1', waktu: 8, n: 'Niteni', p: 1, label: 'Eksplorasi', judul: 'Himpunan atau bukan?', wadah: ['Himpunan', 'Bukan himpunan'],
    soal: 'Himpunan adalah kumpulan yang anggotanya bisa ditentukan dengan <b>jelas</b>. Pilih tempat untuk tiap kartu.',
    kartu: [{ t: 'Huruf vokal', w: 0, a: 'Anggotanya jelas: a, i, u, e, o.' }, { t: 'Makanan yang enak', w: 1, a: 'Enak menurut siapa? Setiap orang bisa berbeda.' }, { t: 'Faktor dari 12', w: 0, a: 'Anggotanya jelas: 1, 2, 3, 4, 6, 12.' }, { t: 'Bilangan yang besar', w: 1, a: 'Tidak ada batas mulai dari berapa disebut besar.' }, { t: 'Nama hari dalam satu pekan', w: 0, a: 'Anggotanya jelas, ada tujuh.' }, { t: 'Santri kelas VIII yang lahir bulan Mei', w: 0, a: 'Bisa diperiksa dari tanggal lahirnya.' }, { t: 'Lagu yang bagus', w: 1, a: 'Bagus adalah pendapat, jadi tidak jelas batasnya.' }, { t: 'Bilangan ganjil antara 2 dan 4', w: 0, a: 'Jelas, anggotanya hanya 3. Himpunan boleh punya satu anggota.' }],
    catatan: 'Baca kartu, beri 5 detik berpikir. Tangan kanan untuk himpunan, tangan kiri untuk bukan. Tekan pilihan terbanyak, lalu minta satu murid menjelaskan. Kartu terakhir memancing anggapan bahwa himpunan harus punya banyak anggota.' },

  { tipe: 'flipcard', id: 'istilah1', waktu: 5, n: 'Niteni', p: 1, label: 'Istilah', judul: 'Bahasa himpunan',
    kartu: [{ d: 'Himpunan', b: 'Kumpulan objek yang bisa ditentukan dengan jelas. Diberi nama huruf besar, ditulis di dalam { }.' }, { d: '∈', b: 'Dibaca "anggota dari". 3 ∈ {1, 2, 3} artinya 3 anggota himpunan itu.' }, { d: '∉', b: 'Dibaca "bukan anggota dari". 5 ∉ {1, 2, 3}.' }, { d: 'n(A)', b: 'Banyak anggota himpunan A. Bila A = {a, i, u, e, o}, maka n(A) = 5.' }, { d: '{ } atau ∅', b: 'Himpunan kosong: tidak punya anggota. Contoh: bilangan ganjil yang habis dibagi 2.' }, { d: 'Semesta (S)', b: 'Himpunan yang memuat semua objek yang sedang dibicarakan.' }],
    catatan: 'Minta murid menebak sebelum kartu dibuka. n(A) disebut juga kardinalitas himpunan di buku siswa.' },

  { tipe: 'konsep', id: 'konsep1', waktu: 8, n: 'Niteni', p: 1, label: 'Konsep', judul: 'Tiga cara menyatakan himpunan',
    tab: [{ n: 'Deskripsi', h: '<p class="lead">Dengan kata-kata.</p><p class="formula">A = {bilangan prima kurang dari 10}</p><p>Sebutkan sifat yang dimiliki semua anggotanya.</p>' },
          { n: 'Mendaftar anggota', h: '<p class="lead">Tulis semua anggotanya. Di buku disebut cara enumerasi.</p><p class="formula">A = {2, 3, 5, 7}</p><p>Bila banyak, pakai titik tiga: {2, 4, 6, …, 20}. Anggota yang sama ditulis sekali saja, dan urutannya bebas.</p>' },
          { n: 'Notasi himpunan', h: '<p class="lead">Tulis syaratnya dengan lambang.</p><p class="formula">A = {x | x &lt; 10, x bilangan prima}</p><p>Dibaca: himpunan semua x, dengan x kurang dari 10 dan x bilangan prima.</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Menulis anggota dua kali.</b> Huruf pada kata "santri" ada 6, tetapi pada kata "asrama" himpunannya {a, s, r, m}, jadi n = 4.</li><li><b>Batas ikut dihitung.</b> {x | 3 &lt; x &lt; 7, x bilangan asli} = {4, 5, 6}. Angka 3 dan 7 tidak ikut.</li><li><b>Tanda ≤ dianggap sama dengan &lt;.</b> Pada 3 ≤ x &lt; 7, angka 3 ikut.</li><li><b>Mengira 1 bilangan prima.</b> Prima punya tepat dua faktor; 1 hanya punya satu.</li></ul>' }],
    catatan: 'Satu himpunan yang sama, tiga cara menulis. Nanti relasi juga punya tiga cara menyajikan, jadi tekankan bahwa caranya berbeda tetapi maknanya sama.' },

  { tipe: 'langkah', id: 'contoh1', waktu: 8, n: 'Nirokke', p: 1, label: 'Contoh', judul: 'Membaca notasi himpunan',
    soal: 'Daftarlah anggota <b>D = {x | 1 &lt; x &lt; 9, x bilangan ganjil}</b>, lalu tentukan n(D).',
    langkah: [['Baca syaratnya', 'x lebih dari 1, kurang dari 9, dan ganjil. Angka 1 dan 9 tidak ikut.'], ['Tulis bilangan di antara 1 dan 9', '2, 3, 4, 5, 6, 7, 8.'], ['Ambil yang ganjil saja', '3, 5, 7.'], ['Tulis himpunannya', 'D = {3, 5, 7}, jadi n(D) = 3.'], ['Periksa', 'Uji 9: 9 &lt; 9 salah, jadi 9 ∉ D. Uji 7: benar semua, jadi 7 ∈ D.']],
    gambar: k => `<svg viewBox="0 0 640 400" role="img" aria-label="Bilangan 1 sampai 9 disaring menjadi anggota D"><text x="320" y="50" text-anchor="middle" style="font:800 30px var(--fd)" fill="var(--ink)">1 &lt; x &lt; 9, x ganjil</text>${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n, i) => { const luar = n === 1 || n === 9, genap = n % 2 === 0, buang = k >= 1 && luar || k >= 3 && genap, masuk = k >= 3 && !buang; return `<g transform="translate(${64 + i * 64} ${masuk ? 300 : 150})" style="transition:transform .5s" opacity="${buang ? .22 : 1}"><circle r="27" fill="${masuk ? 'var(--acc)' : 'var(--card)'}" stroke="var(--acc)" stroke-width="3"/><text y="9" text-anchor="middle" style="font:800 26px var(--fd)" fill="${masuk ? 'var(--on)' : 'var(--ink)'}">${n}</text></g>`; }).join('')}${k >= 3 ? `<rect x="130" y="250" width="380" height="100" rx="50" fill="none" stroke="var(--acc)" stroke-width="4"/><text x="100" y="312" text-anchor="middle" style="font:800 34px var(--fd)" fill="var(--acc)">D</text>` : ''}${k >= 4 ? '<text x="320" y="390" text-anchor="middle" style="font:800 30px var(--fd)" fill="var(--ok)">D = {3, 5, 7}</text>' : ''}</svg>`,
    catatan: 'Contoh ini ada di buku siswa halaman 145 (himpunan D). Sebelum membuka tiap langkah, tanyakan apa langkah berikutnya.' },

  { tipe: 'penentu', id: 'penentu1', waktu: 5, n: 'Nirokke', p: 1, label: 'Penentu', judul: 'Siapa saja anggotanya?', tp: ['TP1'], ulang: 'contoh1',
    soal: [{ id: 'P-01', tp: 'TP1', soal: 'E = {x | 3 ≤ x < 7, x bilangan asli}. Anggota E adalah …', kunci: 0, alasan: 'Tanda ≤ berarti 3 ikut. Tanda < berarti 7 tidak ikut.',
             opsi: [{ t: '{3, 4, 5, 6}' }, { t: '{4, 5, 6}', s: 'Angka 3 tidak dimasukkan. Tanda ≤ berarti kurang dari atau sama dengan.' }, { t: '{3, 4, 5, 6, 7}', s: 'Angka 7 ikut dimasukkan. Tanda < berarti 7 tidak ikut.' }, { t: '{3, 7}', s: 'Hanya batasnya yang ditulis. Semua bilangan asli di antaranya juga anggota.' }] },
           { id: 'P-02', tp: 'TP1', soal: 'F adalah himpunan huruf pada kata "madrasah". Nilai n(F) adalah …', kunci: 0, alasan: 'F = {m, a, d, r, s, h}. Huruf a cukup ditulis sekali, jadi n(F) = 6.',
             opsi: [{ t: '6' }, { t: '8', s: 'Semua huruf dihitung. Huruf a yang berulang cukup ditulis sekali.' }, { t: '3', s: 'Yang dihitung hanya banyak huruf a. Yang ditanya banyak anggota yang berbeda.' }, { t: '5', s: 'Huruf a dibuang seluruhnya. Huruf yang berulang tetap ditulis satu kali.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur1', waktu: 13, n: 'Nirokke', p: 1, label: 'Latihan bertingkat', judul: 'Isi gelasmu dari tempatmu sekarang', durasi: 600, banyak: [3, 3, 2], tag: 'himp', soal: 'Kerjakan soal di jalurmu. <b>Tulis anggotanya dulu</b>, baru hitung.', tugas: JALUR_TUGAS, catatan: '10 menit kerja, 3 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket1', waktu: 5, n: 'Tiket', p: 1, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP1', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'Daftarlah anggota G = {bilangan prima kurang dari 15}.', j: 'G = {2, 3, 5, 7, 11, 13}' }, { t: 'H = {x | 5 < x ≤ 9, x bilangan asli}. Tentukan n(H).', j: 'H = {6, 7, 8, 9}, jadi n(H) = 4' }, { t: 'Apakah "santri yang rajin" sebuah himpunan? Beri alasan.', j: 'Bukan. Rajin tidak punya batas yang jelas.' }],
    catatan: TIKET_CAT + ' Titip pesan: bertanyalah kepada satu teman kamar tentang daerah asalnya, dipakai pertemuan berikutnya.' },

  /* ===== PERTEMUAN 2: PENGERTIAN RELASI ===== */
  { tipe: 'ingat', id: 'ingat2', waktu: 5, n: 'Ingat', p: 2, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: [],
    soal: [{ t: 'Apa syarat sebuah kumpulan disebut himpunan?', j: 'Anggotanya bisa ditentukan dengan jelas.' }, { t: 'Daftarlah anggota {x | 2 < x < 8, x bilangan genap}.', j: '{4, 6}' }, { t: 'A = {1, 2, 3, 6}. Himpunan apakah itu? Nyatakan dengan kata-kata.', j: 'Himpunan faktor dari 6.' }, { t: 'Soal lama: selesaikan 4x − 5 = 2x + 9.', j: 'x = 7. Kedua ruas bernilai 23.' }],
    catatan: 'Buku ditutup, 3 menit menulis, 2 menit mencocokkan. Nomor 4 dari materi PLSV.' },

  { tipe: 'cerita', id: 'cerita2', waktu: 6, n: 'Niteni', p: 2, label: 'Dunia nyata', judul: 'Pembagian kamar', adegan: adeganKamar, detik: 60,
    kisah: ['Lima santri baru datang ke asrama: Aisya, Dina, Fitri, Hana, dan Laila.', 'Pengurus menyiapkan tiga kamar.', 'Aisya dan Fitri di Kamar 1. Dina dan Laila di Kamar 2. Hana di Kamar 3.'],
    tanya: '<b>Bagaimana cara mencatatnya supaya orang lain langsung tahu siapa di kamar mana?</b> Gambar atau tulis dengan caramu sendiri.',
    catatan: 'Biarkan murid membuat catatannya sendiri. Biasanya muncul daftar, tabel, atau garis. Simpan dua atau tiga hasilnya, karena nanti cocok dengan himpunan pasangan, diagram Cartesius, dan diagram panah. Nama santri hanya ilustrasi.' },

  { tipe: 'jembatan', id: 'jembatan', waktu: 7, n: 'Niteni', p: 2, label: 'Dari nyata ke model', judul: 'Bagaimana kamar itu ditulis dengan matematika?',
    adegan: w => { adeganKamar(w).tampil(2); w.querySelector('svg').setAttribute('preserveAspectRatio', 'xMidYMid meet'); }, soal: 'Sebutkan yang kamu lihat, lalu ganti dengan bahasa himpunan.',
    peta: [['Kumpulan santri', 'himpunan A'], ['Kumpulan kamar', 'himpunan B'], ['"tinggal di"', 'relasi'], ['Garis dari santri ke kamar', 'panah']],
    model: (w, k) => { w.innerHTML = gambarPanah(Q_KAMAR, k >= 4 ? TINGGAL : [], { tampil: [k >= 1, k >= 2, k >= 3] }); },
    anggap: 'yang dicatat hanya tempat tinggalnya. Letak ranjang dan lemari tidak ikut ditulis.',
    catatan: 'Sebelum tiap baris dibuka, tanyakan: yang ini kita ganti dengan apa? Tekankan arah panah: dari santri ke kamar, bukan sebaliknya.' },

  { tipe: 'relasi', id: 'eks2', waktu: 12, n: 'Niteni', p: 2, label: 'Eksplorasi', judul: 'Pasangkan dengan panah', wajah: ['panah'],
    soal: [{ n: 'Daerah asal', A: SANTRI, B: ['Kebumen', 'Magelang', 'Purworejo', 'Wonosobo'], rel: 'berasal dari', P: [[0, 2], [1, 0], [2, 2], [3, 3], [4, 0]], t: 'Aisya dan Fitri dari Purworejo, Dina dan Laila dari Kebumen, Hana dari Wonosobo. Buat panahnya.', a: 'Ada 5 panah. Magelang tidak mendapat panah, dan itu boleh.' },
           { n: 'Ekskul', A: ['Aisya', 'Dina', 'Fitri', 'Hana'], B: ['Hadrah', 'Kaligrafi', 'Pramuka'], rel: 'mengikuti', P: [[0, 0], [0, 2], [1, 1], [3, 0], [3, 1]], t: 'Aisya ikut hadrah dan pramuka. Dina ikut kaligrafi. Hana ikut hadrah dan kaligrafi. Fitri belum memilih.', a: 'Aisya punya dua panah dan Fitri tidak punya panah. Keduanya boleh pada relasi.' },
           { n: 'Dua kali dari', ...Q_DUAKALI, t: 'Panah dibuat bila anggota A adalah <b>dua kali</b> anggota B.', a: '2 dua kali dari 1, 4 dua kali dari 2, 6 dua kali dari 3. Angka 8 dan 5 tidak punya pasangan.' }],
    catatan: 'Ketuk anggota A, lalu ketuk pasangannya di B, atau tarik garis. Ketuk pasangan yang sama lagi untuk menghapus. Panggil murid maju dengan undian (tombol R). Soal 2 sengaja memuat anggota dengan dua panah dan anggota tanpa panah: tanyakan apakah itu boleh. Pada soal 3, minta murid membaca "4 dua kali dari 2" keras-keras supaya arahnya tidak terbalik.' },

  { tipe: 'konsep', id: 'konsep2', waktu: 7, n: 'Niteni', p: 2, label: 'Konsep', judul: 'Apa itu relasi?',
    tab: [{ n: 'Definisi', h: '<p class="lead"><b>Relasi dari himpunan A ke himpunan B</b> adalah aturan yang memasangkan anggota A dengan anggota B.</p><p>Contoh: "tinggal di", "berasal dari", "kurang dari", "faktor dari".</p><p>Pada relasi, satu anggota A <b>boleh</b> punya dua pasangan atau lebih, dan <b>boleh</b> tidak punya pasangan.</p>' },
          { n: 'Arah', h: '<p class="lead">Selalu baca dari A ke B.</p><p class="formula">4 &nbsp;→&nbsp; 2 : "4 dua kali dari 2"</p><p>Kalau dibalik menjadi "2 dua kali dari 4", kalimatnya salah. Relasi dari B ke A punya aturan lain, yaitu "setengah dari".</p>' },
          { n: 'Domain, kodomain, range', h: '<p><b>Domain</b> (daerah asal): himpunan A.</p><p><b>Kodomain</b> (daerah kawan): himpunan B.</p><p><b>Range</b> (daerah hasil): anggota B yang mendapat panah.</p><p class="formula">Pada daerah asal santri, range = {Kebumen, Purworejo, Wonosobo}</p><p class="soft">Magelang ada di kodomain, tetapi tidak ada di range.</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Membaca terbalik.</b> Mulai dari anggota A, sebutkan aturannya, lalu anggota B.</li><li><b>Mengira semua anggota harus punya panah.</b> Itu syarat fungsi, bukan syarat relasi.</li><li><b>Menyamakan range dengan kodomain.</b> Range hanya yang mendapat panah.</li><li><b>Menulis anggota range dua kali.</b> Cukup sekali walaupun mendapat banyak panah.</li></ul>' }],
    catatan: 'Hubungkan dengan tiga diagram yang baru dibuat. Kata "fungsi" cukup disebut sekilas; pembahasannya di materi berikutnya.' },

  { tipe: 'langkah', id: 'contoh2', waktu: 8, n: 'Nirokke', p: 2, label: 'Contoh', judul: 'Menemukan nama relasinya',
    soal: 'Diketahui panah <b>0 → 0, 1 → 1, 4 → 2, 9 → 3</b>. Relasi apa dari A ke B?',
    langkah: [['Lihat satu panah dulu', '9 → 3. Bisa "tiga kali dari", bisa "enam lebihnya dari", bisa juga "kuadrat dari".'], ['Uji dugaan pada panah lain', '4 → 2. "Tiga kali dari 2" adalah 6, salah. "Enam lebihnya dari 2" adalah 8, salah.'], ['Uji "kuadrat dari"', '4 = 2², 9 = 3², 1 = 1², 0 = 0². Cocok untuk semua panah.'], ['Tulis relasinya', 'Relasi dari A ke B adalah "kuadrat dari". Bila dibaca dari B ke A menjadi "akar kuadrat dari".']],
    gambar: k => gambarPanah({ A: [0, 1, 4, 9], B: [0, 1, 2, 3, 4], rel: k >= 3 ? 'kuadrat dari' : '…?' }, k >= 2 ? [[0, 0], [1, 1], [2, 2], [3, 3]] : k === 1 ? [[3, 3]] : [[0, 0], [1, 1], [2, 2], [3, 3]]),
    catatan: 'Diagram ini dari Soal Latihan 4.1 nomor 2, buku siswa halaman 158. Intinya: satu panah tidak cukup, aturan harus cocok untuk semua panah.' },

  { tipe: 'benar-salah', id: 'bs2', waktu: 5, n: 'Nirokke', p: 2, label: 'Kuis cepat', judul: 'Benar atau salah?',
    pernyataan: [{ t: 'Pada relasi dari A ke B, setiap anggota A harus punya tepat satu pasangan.', j: false, a: 'Relasi tidak mensyaratkan itu. Boleh dua pasangan, boleh tidak punya.' }, { t: '3 → 6 cocok dengan relasi "setengah dari".', j: true, a: '3 memang setengah dari 6.' }, { t: 'Range selalu sama dengan himpunan B.', j: false, a: 'Range hanya anggota B yang mendapat panah.' }, { t: '2 → 8 cocok dengan relasi "faktor dari".', j: true, a: '8 habis dibagi 2, jadi 2 faktor dari 8.' }],
    catatan: 'Murid menjawab dulu di buku, baru ketuk jawaban. Pilih murid dengan undian untuk menjelaskan alasannya.' },

  { tipe: 'penentu', id: 'penentu2', waktu: 5, n: 'Nirokke', p: 2, label: 'Penentu', judul: 'Dari A ke B', tp: ['TP1'], ulang: 'eks2',
    soal: [{ id: 'P-03', tp: 'TP1', soal: 'A = {2, 4, 6}, B = {1, 2, 3}. Relasi dari A ke B adalah "dua kali dari". Pasangan dari 4 adalah …', kunci: 0, alasan: '4 dua kali dari 2, jadi panahnya 4 → 2.',
             opsi: [{ t: 'hanya 2' }, { t: 'tidak ada', s: 'Dibaca terbalik: dicari dua kali dari 4, yaitu 8. Yang benar, 4 adalah dua kali dari berapa?' }, { t: '1 dan 2', s: 'Yang dipakai aturan "kelipatan dari". Aturan di sini tepat dua kali.' }, { t: '1, 2, dan 3', s: 'Semua anggota B dipasangkan. Panah hanya untuk pasangan yang cocok dengan aturannya.' }] },
           { id: 'P-04', tp: 'TP1', soal: 'Pada diagram panah dari A ke B, ada satu anggota A yang tidak punya panah. Pernyataan yang benar adalah …', kunci: 0, alasan: 'Relasi hanya memasangkan anggota yang cocok dengan aturannya. Anggota tanpa pasangan boleh ada.',
             opsi: [{ t: 'Diagram itu tetap relasi' }, { t: 'Diagram itu bukan relasi', s: 'Mengira semua anggota A harus punya panah. Itu syarat fungsi, bukan relasi.' }, { t: 'Anggota itu bukan anggota A', s: 'Anggota tetap anggota, walaupun tidak punya pasangan.' }, { t: 'Himpunan B kurang anggotanya', s: 'Banyak anggota B tidak menentukan. Yang menentukan adalah aturan relasinya.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur2', waktu: 10, n: 'Nirokke', p: 2, label: 'Latihan bertingkat', judul: 'Lanjutkan isi gelasmu', durasi: 480, banyak: [3, 2, 2], tag: 'rel', soal: 'Kerjakan soal di jalurmu. <b>Baca dari A ke B</b>, lalu gambar panahnya bila perlu.', tugas: JALUR_TUGAS, catatan: '8 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket2', waktu: 5, n: 'Tiket', p: 2, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP1', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'A = {3, 5}, B = {6, 9, 10}. Relasi dari A ke B "faktor dari". Tulis semua panahnya.', j: '3 → 6, 3 → 9, 5 → 10' }, { t: 'Dari soal nomor 1, tentukan range-nya.', j: '{6, 9, 10}' }, { t: 'Tulis satu relasi yang kamu lihat di pondok. Sebutkan himpunan A dan B-nya.', j: 'Jawaban bebas, misalnya A = santri, B = kitab, relasinya "sedang mengaji".' }], catatan: TIKET_CAT },

  /* ===== PERTEMUAN 3: DIAGRAM PANAH DAN HIMPUNAN PASANGAN ===== */
  { tipe: 'ingat', id: 'ingat3', waktu: 5, n: 'Ingat', p: 3, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP1'],
    soal: [{ t: 'Apa yang dimaksud relasi dari A ke B?', j: 'Aturan yang memasangkan anggota A dengan anggota B.' }, { t: 'Apa beda kodomain dan range?', j: 'Kodomain: seluruh himpunan B. Range: anggota B yang mendapat panah.' }, { t: 'A = {1, 4}, B = {2, 3}. Relasi "satu lebihnya dari". Tulis panahnya.', j: '4 → 3. Angka 1 tidak punya pasangan.' }, { t: 'Soal lama: daftarlah anggota {x | 4 ≤ x < 8, x bilangan asli}.', j: '{4, 5, 6, 7}' }],
    catatan: 'Buku ditutup, 3 menit menulis, 2 menit mencocokkan.' },

  { tipe: 'relasi', id: 'eks3', waktu: 12, n: 'Niteni', p: 3, label: 'Eksplorasi', judul: 'Setiap panah menjadi satu pasangan', wajah: ['panah'], pasangan: true,
    soal: [{ n: 'Setengah dari', ...Q_SETENGAH, t: 'Buat panahnya satu per satu. Amati apa yang tertulis di kotak pasangan.', a: 'Empat panah, empat pasangan. Angka pertama dari A, angka kedua dari B.' },
           { n: 'Faktor dari', ...Q_FAKTOR, t: 'Perhatikan angka 2 dan 3. Berapa kali masing-masing ditulis?', a: 'Angka 2 punya tiga panah, jadi ditulis tiga kali: (2, 4), (2, 6), (2, 8).' },
           { n: 'Dari pasangan ke panah', ...Q_LEBIH1, rel: '…?', diket: 'pasangan', t: 'Sekarang dibalik. Pasangannya sudah ada, buat panahnya. Lalu tebak nama relasinya.', a: 'Relasinya "satu lebihnya dari". Angka 0 dan 1 di B tidak mendapat panah.' }],
    catatan: 'Biarkan murid menemukan sendiri aturan penulisannya: satu panah, satu pasangan. Pancing: apa yang terjadi pada tulisan kalau satu panah dihapus? Pada soal 3, murid menulis tebakan nama relasinya di buku sebelum jawaban dibuka.' },

  { tipe: 'konsep', id: 'konsep3', waktu: 7, n: 'Niteni', p: 3, label: 'Konsep', judul: 'Diagram panah dan himpunan pasangan berurutan',
    tab: [{ n: 'Diagram panah', h: '<ol><li>Gambar dua lonjong, A di kiri dan B di kanan.</li><li>Tulis anggotanya, masing-masing dengan satu titik.</li><li>Tulis nama relasi di atasnya.</li><li>Tarik panah dari A ke B untuk tiap pasangan yang cocok.</li></ol>' },
          { n: 'Himpunan pasangan', h: '<p class="lead">Setiap panah a → b ditulis (a, b). Semua pasangan dikumpulkan di dalam { }.</p><p class="formula">{(1, 2), (2, 4), (3, 6), (4, 8)}</p><p>Disebut <b>berurutan</b> karena letaknya tidak boleh ditukar: yang pertama dari A, yang kedua dari B.</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Urutan tertukar.</b> (1, 2) tidak sama dengan (2, 1).</li><li><b>Kurungnya salah.</b> Pasangan memakai ( ), himpunannya memakai { }.</li><li><b>Pasangan digabung.</b> Dari 2 → 4 dan 2 → 6, tulis (2, 4), (2, 6), bukan (2, 4, 6).</li><li><b>Pasangan terlewat.</b> Hitung panahnya, lalu cocokkan dengan banyak pasangannya.</li></ul>' }],
    catatan: 'Minta murid menggambar satu diagram di buku memakai empat langkah pada tab pertama.' },

  { tipe: 'langkah', id: 'contoh3', waktu: 8, n: 'Nirokke', p: 3, label: 'Contoh', judul: 'Menyajikan relasi "kurang dari"',
    soal: 'A = {2, 3, 5}, B = {1, 4, 5, 6}, relasi dari A ke B <b>"kurang dari"</b>. Buat diagram panah dan himpunan pasangan berurutannya.',
    langkah: [['Mulai dari 2', '2 kurang dari 4, 5, dan 6. Pasangannya (2, 4), (2, 5), (2, 6).'], ['Lanjut ke 3', '3 kurang dari 4, 5, dan 6. Pasangannya (3, 4), (3, 5), (3, 6).'], ['Lanjut ke 5', '5 kurang dari 6 saja. 5 tidak kurang dari 5. Pasangannya (5, 6).'], ['Kumpulkan', '{(2, 4), (2, 5), (2, 6), (3, 4), (3, 5), (3, 6), (5, 6)}'], ['Periksa', 'Ada 7 panah dan 7 pasangan. Range = {4, 5, 6}; angka 1 tidak mendapat panah.']],
    gambar: panahBertahap(Q_KURANG, [[[0, 1], [0, 2], [0, 3]], [[1, 1], [1, 2], [1, 3]], [[2, 3]]]),
    catatan: 'Contoh 4.4 di buku siswa halaman 154. Kerjakan anggota A satu per satu supaya tidak ada yang terlewat. Pancing pada langkah 3: mengapa 5 → 5 tidak dibuat?' },

  { tipe: 'lengkapi', id: 'lengkapi3', waktu: 9, n: 'Nirokke', p: 3, label: 'Lengkapi langkah', judul: 'Bantuannya makin sedikit. Langkahmu makin banyak.',
    tahap: [{ n: 'Tinggal satu', kosong: 1, soal: 'A = {1, 2, 3}, B = {2, 4, 6}, relasi "setengah dari".', baris: [['1 → 2', '1 setengah dari 2'], ['2 → 4', '2 setengah dari 4'], ['3 → 6', '3 setengah dari 6'], ['{(1, 2), (2, 4), (3, 6)}', 'tiga panah, tiga pasangan']], tanya: 'mengapa (2, 1) tidak boleh ditulis?' },
            { n: 'Tinggal dua', kosong: 2, soal: 'A = {4, 6, 9}, B = {2, 3}, relasi "kelipatan dari".', baris: [['4 → 2', '4 kelipatan dari 2, bukan kelipatan 3'], ['6 → 2 dan 6 → 3', '6 kelipatan dari 2 dan dari 3'], ['9 → 3', '9 kelipatan dari 3 saja'], ['{(4, 2), (6, 2), (6, 3), (9, 3)}', 'empat panah, empat pasangan']], tanya: 'mengapa angka 6 ditulis dua kali?' },
            { n: 'Tinggal tiga', kosong: 3, soal: 'A = {3, 4, 5, 6}, B = {0, 1, 2, 3, 4, 5}, relasi "satu lebihnya dari".', baris: [['3 → 2', '3 satu lebihnya dari 2'], ['4 → 3', '4 satu lebihnya dari 3'], ['5 → 4 dan 6 → 5', 'pola yang sama'], ['{(3, 2), (4, 3), (5, 4), (6, 5)}', 'empat panah, empat pasangan'], ['range = {2, 3, 4, 5}', 'anggota B yang mendapat panah']], tanya: 'mengapa 0 dan 1 tidak masuk range?' },
            { n: 'Sendiri', kosong: 4, soal: 'A = {2, 3, 4}, B = {6, 8, 9}, relasi "faktor dari". Tulis himpunan pasangannya.', baris: [['2 → 6 dan 2 → 8', '6 dan 8 habis dibagi 2'], ['3 → 6 dan 3 → 9', '6 dan 9 habis dibagi 3'], ['4 → 8', 'hanya 8 yang habis dibagi 4'], ['{(2, 6), (2, 8), (3, 6), (3, 9), (4, 8)}', 'lima panah, lima pasangan']], tanya: 'bagaimana kamu yakin tidak ada pasangan yang terlewat?' }],
    catatan: 'Murid menulis dulu di buku, baru baris dibuka. Bila tahap 2 sudah lancar untuk hampir semua murid, langsung lompat ke tahap 4. Tahap 3 dari buku siswa halaman 155.' },

  { tipe: 'penentu', id: 'penentu3', waktu: 6, n: 'Nirokke', p: 3, label: 'Penentu', judul: 'Tulisan mana yang benar?', tp: ['TP2'], ulang: 'eks3',
    soal: [{ id: 'P-05', tp: 'TP2', soal: 'A = {1, 2, 3}, B = {3, 6, 9}. Relasi dari A ke B "sepertiga dari". Himpunan pasangan berurutannya …', kunci: 0, alasan: '1 sepertiga dari 3, 2 sepertiga dari 6, 3 sepertiga dari 9. Anggota A ditulis lebih dulu.',
             opsi: [{ t: '{(1, 3), (2, 6), (3, 9)}' }, { t: '{(3, 1), (6, 2), (9, 3)}', s: 'Urutannya tertukar. Yang pertama harus anggota A.' }, { t: '{(1, 3), (2, 3), (3, 3)}', s: 'Semua dipasangkan dengan 3 karena kata sepertiga. Yang dicari pasangannya, bukan angka 3.' }, { t: '{(1, 2, 3), (3, 6, 9)}', s: 'Yang ditulis himpunan A dan B. Setiap pasangan memuat satu anggota A dan satu anggota B.' }] },
           { id: 'P-06', tp: 'TP2', soal: 'R = {(1, 3), (2, 3), (2, 5)}. Range dari R adalah …', kunci: 0, alasan: 'Range adalah semua angka kedua, ditulis sekali saja: 3 dan 5.',
             opsi: [{ t: '{3, 5}' }, { t: '{1, 2}', s: 'Itu angka pertama, yaitu anggota daerah asal.' }, { t: '{3, 3, 5}', s: 'Angka 3 ditulis dua kali. Dalam himpunan, anggota yang sama cukup sekali.' }, { t: '{1, 2, 3, 5}', s: 'Angka pertama dan kedua digabung. Range hanya angka kedua.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'variasi', id: 'variasi3', waktu: 8, n: 'Nirokke', p: 3, label: 'Satu soal diubah-ubah', judul: 'Relasinya berubah sedikit. Pasangannya?',
    soal: 'Setiap soal hanya diubah <b>satu bagian</b>. Tebak dulu banyak pasangannya, baru tulis di buku.',
    butir: [{ q: '{1, 2, 3} ke {1, 2, 3, 4}, "kurang dari"', u: 'Soal awal', j: '6 pasangan: (1, 2), (1, 3), (1, 4), (2, 3), (2, 4), (3, 4)' }, { q: '{1, 2, 3} ke {1, 2, 3, 4}, "<mark>lebih</mark> dari"', u: 'Aturannya dibalik', j: '3 pasangan: (2, 1), (3, 1), (3, 2)' }, { q: '{1, 2, 3} ke {1, 2, 3, 4}, "<mark>sama</mark> dengan"', u: 'Aturannya sama dengan', j: '3 pasangan: (1, 1), (2, 2), (3, 3)' }, { q: '{1, 2, 3} ke <mark>{1, 2, 3}</mark>, "kurang dari"', u: 'Anggota 4 dibuang dari B', j: '3 pasangan: (1, 2), (1, 3), (2, 3)' }],
    tetap: 'caranya. Ambil anggota A satu per satu, uji dengan semua anggota B, tulis (anggota A, anggota B).',
    catatan: 'Satu bagian saja yang berubah, supaya akibatnya terlihat. Perhatikan: 6 + 3 + 3 = 12 = 3 × 4. Tanyakan mengapa jumlahnya sama dengan semua pasangan yang mungkin.' },

  { tipe: 'jalur', id: 'jalur3', waktu: 10, n: 'Nirokke', p: 3, label: 'Latihan bertingkat', judul: 'Lanjutkan isi gelasmu', durasi: 480, banyak: [3, 2, 2], tag: 'pas', soal: 'Kerjakan soal di jalurmu. <b>Tulis pasangannya</b>, jangan hanya hasilnya.', tugas: JALUR_TUGAS, catatan: '8 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket3', waktu: 5, n: 'Tiket', p: 3, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP2', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'A = {2, 4}, B = {4, 8, 16}. Relasi "akar kuadrat dari". Tulis himpunan pasangan berurutannya.', j: '{(2, 4), (4, 16)}' }, { t: 'Gambar diagram panah untuk {(1, 5), (1, 6), (2, 6)}.', j: '1 → 5, 1 → 6, 2 → 6' }, { t: 'Seorang teman menulis (3, 6, 9) untuk panah 3 → 6 dan 3 → 9. Perbaiki.', j: '(3, 6), (3, 9)' }], catatan: TIKET_CAT },

  /* ===== PERTEMUAN 4: DIAGRAM CARTESIUS ===== */
  { tipe: 'ingat', id: 'ingat4', waktu: 5, n: 'Ingat', p: 4, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP1'],
    soal: [{ t: 'Mengapa pasangan (1, 2) berbeda dengan (2, 1)?', j: 'Yang pertama anggota A, yang kedua anggota B. Urutannya tidak boleh ditukar.' }, { t: 'A = {2, 5}, B = {4, 10, 15}. Relasi "faktor dari". Tulis himpunan pasangannya.', j: '{(2, 4), (2, 10), (5, 10), (5, 15)}' }, { t: 'Titik (4, 1): ke kanan berapa, ke atas berapa?', j: '4 ke kanan, 1 ke atas' }, { t: 'Soal lama: selesaikan 3(x + 1) = 18.', j: 'x + 1 = 6, jadi x = 5' }],
    catatan: 'Buku ditutup, 3 menit menulis, 2 menit mencocokkan. Nomor 3 menyiapkan diagram Cartesius.' },

  { tipe: 'relasi', id: 'eks4', waktu: 12, n: 'Niteni', p: 4, label: 'Eksplorasi', judul: 'Panah berubah menjadi titik', wajah: ['panah', 'titik'], pasangan: true,
    soal: [{ n: 'Setengah dari', ...Q_SETENGAH, diket: 'panah', t: 'Panah 1 → 2 menjadi titik di atas angka 1, setinggi angka 2. Buat titik untuk semua panah.', a: 'Empat panah menjadi empat titik, dan letaknya segaris.' },
           { n: 'Kurang dari', ...Q_KURANG, diket: 'panah', t: 'Angka 2 punya tiga panah. Seperti apa titik-titiknya?', a: 'Tiga titik berjajar tegak di atas angka 2, karena angka pertamanya sama.' },
           { n: 'Santri dan kamar', ...Q_KAMAR, diket: 'panah', t: 'Anggotanya bukan bilangan. Diagram Cartesius tetap bisa dibuat.', a: 'Dua titik setinggi Kamar 1 berarti ada dua santri di kamar itu.' }],
    catatan: 'Ketuk perpotongan garis untuk membuat atau menghapus titik. Minta murid menelusuri dengan jari: ke kanan dulu mencari anggota A, lalu ke atas mencari anggota B. Pancing: apa arti titik yang berjajar tegak? Apa arti titik yang berjajar mendatar?' },

  { tipe: 'konsep', id: 'konsep4', waktu: 6, n: 'Niteni', p: 4, label: 'Konsep', judul: 'Diagram Cartesius',
    tab: [{ n: 'Cara membuat', h: '<ol><li>Buat dua sumbu. Anggota <b>A di sumbu mendatar</b>, anggota <b>B di sumbu tegak</b>.</li><li>Untuk pasangan (a, b): cari a di sumbu mendatar, lalu naik sampai setinggi b.</li><li>Beri titik (noktah) di sana.</li></ol><p class="soft">Titiknya tidak dihubungkan dengan garis, karena yang ada hanya pasangan itu.</p>' },
          { n: 'Cara membaca', h: '<p><b>Berjajar tegak:</b> satu anggota A punya beberapa pasangan.</p><p><b>Berjajar mendatar:</b> beberapa anggota A punya pasangan yang sama.</p><p><b>Kolom kosong:</b> anggota A itu tidak punya pasangan.</p><p><b>Baris kosong:</b> anggota B itu tidak masuk range.</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Sumbunya tertukar.</b> A selalu mendatar, B selalu tegak.</li><li><b>Titik dihubungkan.</b> Biarkan berupa titik.</li><li><b>Dua titik untuk satu pasangan.</b> (2, 5) adalah satu titik, bukan titik di 2 dan titik di 5.</li></ul>' }],
    catatan: 'Tab Cara membaca nanti dipakai lagi untuk mengenali fungsi.' },

  { tipe: 'langkah', id: 'contoh4', waktu: 8, n: 'Nirokke', p: 4, label: 'Contoh', judul: 'Menggambar diagram Cartesius',
    soal: 'A = {2, 3, 4}, B = {4, 6, 8, 9}, relasi dari A ke B <b>"faktor dari"</b>. Gambar diagram Cartesiusnya.',
    langkah: [['Siapkan sumbu', 'Mendatar: 2, 3, 4. Tegak: 4, 6, 8, 9.'], ['Pasangan dari 2', '(2, 4), (2, 6), (2, 8). Ketiganya di atas angka 2.'], ['Pasangan dari 3', '(3, 6), (3, 9). Keduanya di atas angka 3.'], ['Pasangan dari 4', '(4, 4), (4, 8). Angka 4 adalah faktor dari dirinya sendiri.'], ['Periksa', 'Ada 7 pasangan dan 7 titik. Setiap baris berisi titik, jadi range = {4, 6, 8, 9}.']],
    gambar: k => gambarTitik(Q_FAKTOR, [[], [[0, 0], [0, 1], [0, 2]], [[1, 1], [1, 3]], [[2, 0], [2, 2]]].slice(0, Math.max(0, k)).flat()),
    catatan: 'Minta murid menebak letak titik dengan menunjuk ke udara sebelum langkah dibuka. (4, 4) sering terlewat.' },

  { tipe: 'relasi', id: 'baca4', waktu: 8, n: 'Nirokke', p: 4, label: 'Baca titiknya', judul: 'Dari titik kembali ke panah', wajah: ['titik', 'panah'], pasangan: false,
    soal: [{ n: 'Rahasia 1', A: [1, 2, 3, 4], B: [2, 3, 4, 5, 6], rel: '…?', P: (a, b) => b === a + 2, diket: 'titik', t: 'Buat panahnya dari titik-titik ini. Relasi apa yang cocok untuk <b>semua</b> titik?', a: 'Pasangannya (1, 3), (2, 4), (3, 5), (4, 6). Relasinya "dua kurangnya dari".' },
           { n: 'Rahasia 2', A: [1, 2, 3], B: [1, 2, 3, 4, 6, 8, 9], rel: '…?', P: (a, b) => b === a * a, diket: 'titik', t: 'Titiknya makin cepat naik. Buat panahnya, lalu tebak relasinya.', a: 'Pasangannya (1, 1), (2, 4), (3, 9). Relasinya "akar kuadrat dari".' }],
    catatan: 'Arahnya dibalik: membaca, bukan membuat. Tulis tebakan relasi di buku sebelum menekan Lihat jawaban.' },

  { tipe: 'penentu', id: 'penentu4', waktu: 6, n: 'Nirokke', p: 4, label: 'Penentu', judul: 'Di mana titiknya?', tp: ['TP2'], ulang: 'eks4',
    soal: [{ id: 'P-07', tp: 'TP2', soal: 'Relasi dari A ke B memuat pasangan (2, 5). Pada diagram Cartesius, pasangan itu digambar sebagai …', kunci: 0, alasan: '2 anggota A ada di sumbu mendatar, 5 anggota B ada di sumbu tegak.',
             opsi: [{ t: 'satu titik, 2 ke kanan dan 5 ke atas' }, { t: 'satu titik, 5 ke kanan dan 2 ke atas', s: 'Sumbunya tertukar. Anggota A ada di sumbu mendatar.' }, { t: 'dua titik, di angka 2 dan di angka 5', s: 'Satu pasangan hanya satu titik, yaitu di perpotongannya.' }, { t: 'satu garis dari angka 2 ke angka 5', s: 'Garis dipakai pada diagram panah. Diagram Cartesius memakai titik.' }] },
           { id: 'P-08', tp: 'TP2', soal: 'Diagram Cartesius relasi dari A ke B memuat titik (1, 3), (2, 4), dan (3, 5). Relasi yang cocok adalah …', kunci: 0, alasan: '1 dua kurangnya dari 3, 2 dua kurangnya dari 4, 3 dua kurangnya dari 5. Cocok untuk semua titik.',
             opsi: [{ t: 'dua kurangnya dari' }, { t: 'dua lebihnya dari', s: 'Dibaca dari B ke A. Mulailah dari angka pertama.' }, { t: 'faktor dari', s: 'Cocok untuk (1, 3) dan (2, 4), tetapi 3 bukan faktor dari 5.' }, { t: 'setengah dari', s: 'Hanya cocok untuk (2, 4). Aturan harus cocok untuk semua titik.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'tinjau', id: 'tinjau4', waktu: 6, n: 'Nirokke', p: 4, label: 'Buku salah', judul: 'Di baris mana jawabannya mulai salah?',
    kasus: { soal: 'Seorang murid menggambar relasi "faktor dari", dari A = {2, 3} ke B = {4, 6}.', s: 'faktor dari, {2, 3} ke {4, 6}', baris: ['Pasangannya (2, 4), (2, 6), dan (3, 6).', 'Anggota A di sumbu mendatar, anggota B di sumbu tegak.', 'Titik (2, 4): 4 ke kanan, 2 ke atas.', 'Titik (2, 6): 6 ke kanan, 2 ke atas.'], salah: 2, sebab: 'Angka pertama adalah anggota A, jadi dibaca di sumbu mendatar: <b>2 ke kanan, 4 ke atas</b>.', singkat: 'sumbunya tertukar', benar: 'titik (2, 4): 2 ke kanan, 4 ke atas' },
    catatan: 'Murid mencari baris pertama yang salah, lalu menulis satu kesalahannya sendiri dari pertemuan ini dengan empat baris yang sama di halaman belakang buku.' },

  { tipe: 'jalur', id: 'jalur4', waktu: 10, n: 'Nirokke', p: 4, label: 'Latihan bertingkat', judul: 'Lanjutkan isi gelasmu', durasi: 480, banyak: [3, 2, 2], tag: 'titik', soal: 'Kerjakan soal di jalurmu. <b>Gambar sumbunya</b> bila perlu.', tugas: JALUR_TUGAS, catatan: '8 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'benar-salah', id: 'bs4', waktu: 4, n: 'Nirokke', p: 4, label: 'Kuis cepat', judul: 'Benar atau salah?',
    pernyataan: [{ t: 'Titik-titik pada diagram Cartesius sebuah relasi harus dihubungkan dengan garis.', j: false, a: 'Biarkan berupa titik, karena hanya pasangan itu yang ada.' }, { t: 'Tiga titik berjajar tegak berarti satu anggota A punya tiga pasangan.', j: true, a: 'Angka pertamanya sama, angka keduanya berbeda.' }, { t: 'Banyak titik sama dengan banyak panah pada relasi yang sama.', j: true, a: 'Satu pasangan, satu panah, satu titik.' }, { t: 'Baris yang kosong berarti anggota B itu masuk range.', j: false, a: 'Baris kosong berarti tidak mendapat pasangan, jadi tidak masuk range.' }],
    catatan: 'Murid menjawab dulu di buku, baru ketuk jawaban.' },

  { tipe: 'ingat', id: 'tiket4', waktu: 5, n: 'Tiket', p: 4, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP2', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'A = {1, 2, 3}, B = {3, 4, 5}. Relasi "dua kurangnya dari". Gambar diagram Cartesiusnya.', j: 'Titik (1, 3), (2, 4), (3, 5)' }, { t: 'Diagram Cartesius memuat titik (2, 1), (2, 3), (4, 3). Tulis himpunan pasangannya dan range-nya.', j: '{(2, 1), (2, 3), (4, 3)}, range = {1, 3}' }, { t: 'Pada titik-titik nomor 2, anggota A mana yang punya dua pasangan?', j: '2, karena ada dua titik di atas angka 2' }], catatan: TIKET_CAT },

  /* ===== PERTEMUAN 5: SATU RELASI, TIGA CARA ===== */
  { tipe: 'ingat', id: 'ingat5', waktu: 5, n: 'Ingat', p: 5, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180,
    soal: [{ t: 'Sebutkan tiga cara menyajikan relasi.', j: 'Diagram panah, himpunan pasangan berurutan, dan diagram Cartesius.' }, { t: 'Himpunan mana yang ada di sumbu mendatar?', j: 'Himpunan A (daerah asal).' }, { t: 'R = {(1, 4), (2, 4), (3, 7)}. Sebutkan range-nya.', j: '{4, 7}' }, { t: 'Soal lama: apakah "bilangan yang kecil" sebuah himpunan?', j: 'Bukan, batasnya tidak jelas.' }],
    catatan: 'Buku ditutup, 3 menit menulis, 2 menit mencocokkan.' },

  { tipe: 'relasi', id: 'eks5', waktu: 10, n: 'Niteni', p: 5, label: 'Tiga cara sekaligus', judul: 'Satu relasi, tiga cara menyajikan', wajah: ['panah', 'titik'], pasangan: true,
    soal: [{ n: 'Kelipatan dari', A: [2, 6, 8, 9], B: [2, 3, 4], rel: 'kelipatan dari', P: (a, b) => a % b === 0, t: 'Isi lewat panah atau lewat titik. Yang lain ikut berubah.', a: 'Ada 6 pasangan: 2 → 2, 6 → 2, 6 → 3, 8 → 2, 8 → 4, 9 → 3.' },
           { n: 'Ukuran sandal', A: ['Aisya', 'Dina', 'Fitri', 'Hana'], B: [36, 37, 38, 39], rel: 'memakai sandal nomor', P: [[0, 2], [1, 1], [2, 2], [3, 3]], t: 'Aisya dan Fitri memakai nomor 38, Dina 37, Hana 39. Cara mana yang paling cepat dibaca?', a: 'Titik yang sejajar mendatar langsung menunjukkan ukuran yang sama. Nomor 36 tidak masuk range.' },
           { n: 'Lebih dari', A: [1, 3, 5], B: [2, 3, 4], rel: 'lebih dari', P: (a, b) => a > b, t: 'Ada satu anggota A yang tidak punya pasangan. Siapa?', a: 'Angka 1. Pasangannya (3, 2), (5, 2), (5, 3), (5, 4).' }],
    catatan: 'Setelah satu relasi jadi, tanyakan: cara mana yang paling enak dipakai untuk mencari range? Untuk mencari anggota tanpa pasangan? Tidak ada satu jawaban benar; yang dinilai alasannya.' },

  { tipe: 'lengkapi', id: 'lengkapi5', waktu: 10, n: 'Nirokke', p: 5, label: 'Lengkapi langkah', judul: 'Dari cerita ke tiga cara',
    tahap: [{ n: 'Tinggal satu', kosong: 1, soal: 'Hana hafal surah An-Naba dan Abasa. Laila hafal An-Naba. Dina hafal Abasa. Sajikan relasinya.', baris: [['A = {Hana, Laila, Dina}', 'himpunan santri'], ['B = {An-Naba, Abasa}', 'himpunan surah'], ['relasi dari A ke B: "hafal"', 'nama relasinya'], ['{(Hana, An-Naba), (Hana, Abasa), (Laila, An-Naba), (Dina, Abasa)}', 'empat pasangan']], tanya: 'berapa panah dan berapa titik yang akan digambar?' },
            { n: 'Tinggal dua', kosong: 2, soal: 'Piket Senin: Aisya dan Fitri. Piket Selasa: Dina. Piket Rabu: Fitri dan Dina. Sajikan relasi "piket pada hari" dari santri ke hari.', baris: [['A = {Aisya, Fitri, Dina}', 'himpunan santri'], ['B = {Senin, Selasa, Rabu}', 'himpunan hari'], ['{(Aisya, Senin), (Fitri, Senin), (Fitri, Rabu), (Dina, Selasa), (Dina, Rabu)}', 'mulai dari santri, bukan dari hari'], ['Fitri dan Dina punya dua pasangan', 'pada diagram Cartesius titiknya berjajar tegak']], tanya: 'apa yang berubah bila relasinya dibuat dari hari ke santri?' },
            { n: 'Sendiri', kosong: 4, soal: 'Tarif cuci kering: 1 kg Rp4.000, 2 kg Rp8.000, 3 kg Rp12.000. Sajikan relasi dari berat (kg) ke tarif (ribu rupiah), lalu perkirakan pasangan untuk 5 kg.', baris: [['A = {1, 2, 3} dan B = {4, 8, 12}', 'berat dan tarif'], ['{(1, 4), (2, 8), (3, 12)}', 'himpunan pasangan'], ['relasinya "seperempat dari"', '1 seperempat dari 4, dan seterusnya'], ['(5, 20)', '5 × 4 = 20, jadi Rp20.000']], tanya: 'bagaimana kamu tahu bahwa aturannya sama untuk semua pasangan?' }],
    catatan: 'Data hanya ilustrasi. Setelah himpunan pasangan jadi, separuh kelas menggambar diagram panah, separuh lagi diagram Cartesius, lalu tukar buku. Tarif cucian menyiapkan materi fungsi.' },

  { tipe: 'pasangkan', id: 'pasang5', waktu: 5, n: 'Nirokke', p: 5, label: 'Aktivitas', judul: 'Pasangan mana milik relasi yang mana?', instruksi: 'Ketuk satu relasi di kiri, lalu pasangan yang cocok di kanan. Baca dari angka pertama.',
    pasangan: [{ k: 'setengah dari', r: '(4, 8)' }, { k: 'akar kuadrat dari', r: '(4, 16)' }, { k: 'tiga lebihnya dari', r: '(10, 7)' }, { k: 'kelipatan dari', r: '(15, 5)' }],
    catatan: 'Minta murid membaca kalimatnya lengkap: "4 setengah dari 8".' },

  { tipe: 'penentu', id: 'penentu5', waktu: 5, n: 'Nirokke', p: 5, label: 'Penentu', judul: 'Sajian mana yang sama?', tp: ['TP2', 'TP3'], ulang: 'eks5',
    soal: [{ id: 'P-09', tp: 'TP2', soal: 'Diagram panah memuat 2 → 4, 2 → 6, dan 3 → 6. Himpunan pasangan yang sama adalah …', kunci: 0, alasan: 'Tiga panah menjadi tiga pasangan, anggota A ditulis lebih dulu.',
             opsi: [{ t: '{(2, 4), (2, 6), (3, 6)}' }, { t: '{(2, 4, 6), (3, 6)}', s: 'Dua panah dari 2 digabung. Setiap panah harus menjadi satu pasangan.' }, { t: '{(4, 2), (6, 2), (6, 3)}', s: 'Urutannya tertukar. Panah berangkat dari anggota A.' }, { t: '{(2, 4), (3, 6)}', s: 'Panah 2 → 6 terlewat. Satu anggota A boleh punya dua pasangan.' }] },
           { id: 'P-10', tp: 'TP3', soal: 'Nomor sandal yang tersedia 36 sampai 40. Hana memakai 37, Dina dan Fitri 38, Laila 39. Range relasi "memakai sandal nomor" adalah …', kunci: 0, alasan: 'Range adalah nomor yang benar-benar dipakai, ditulis sekali saja.',
             opsi: [{ t: '{37, 38, 39}' }, { t: '{36, 37, 38, 39, 40}', s: 'Itu kodomain, yaitu semua nomor yang tersedia.' }, { t: '{37, 38, 38, 39}', s: 'Nomor 38 ditulis dua kali. Anggota himpunan cukup ditulis sekali.' }, { t: '{Hana, Dina, Fitri, Laila}', s: 'Itu domain, yaitu himpunan santrinya.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'juara', id: 'juara', waktu: 12, n: 'Nambahi', p: 5, label: 'Soal juara', judul: 'Pilih satu soal, pikirkan sampai tuntas', durasi: 420,
    aturan: 'Tujuh menit. Lima menit pertama tanpa petunjuk. Tulis yang sudah dicoba, termasuk yang gagal.',
    soal: [{ id: 'J-01', tp: 'TP2', judul: 'Aturan rahasia', t: 'R = {(2, 5), (3, 7), (5, 11), (8, 17)}. Semua pasangan mengikuti satu aturan yang sama.<br><br><b>a.</b> Temukan aturannya.<br><b>b.</b> Pasangan (x, 41) juga mengikuti aturan itu. Berapa x?<br><b>c.</b> Apakah (6, 12) mengikuti aturan itu? Jelaskan.', petunjuk: ['Bandingkan angka kedua dengan dua kali angka pertama.', 'Untuk bagian b, tulis persamaannya lalu selesaikan.'],
             jawab: '<b>a.</b> Angka kedua adalah dua kali angka pertama ditambah 1. <b>b.</b> 2x + 1 = 41, jadi x = 20. <b>c.</b> Tidak, karena 2 × 6 + 1 = 13.' },
           { id: 'J-02', tp: 'TP2', judul: 'Berapa banyak relasi?', t: 'A = {1, 2} dan B = {a, b}.<br><br><b>a.</b> Tulis semua pasangan berurutan yang mungkin dari A ke B.<br><b>b.</b> Setiap pasangan boleh dipakai atau tidak. Ada berapa relasi berbeda dari A ke B, termasuk yang tanpa panah?<br><b>c.</b> Bagaimana bila n(A) = 3 dan n(B) = 2?', petunjuk: ['Setiap anggota A bisa bertemu setiap anggota B.', 'Untuk satu pasangan ada 2 pilihan: dipakai atau tidak. Bagaimana untuk empat pasangan?'],
             jawab: '<b>a.</b> (1, a), (1, b), (2, a), (2, b). <b>b.</b> 2 × 2 × 2 × 2 = 16 relasi. <b>c.</b> Ada 6 pasangan yang mungkin, jadi 2<sup>6</sup> = 64 relasi.' },
           { id: 'J-03', tp: 'TP3', judul: 'Jadwal piket yang adil', t: 'Lima santri dibagi ke tiga tugas: menyapu, mengepel, dan membuang sampah. Setiap santri mendapat <b>tepat dua</b> tugas.<br><br><b>a.</b> Berapa panah pada diagram relasi "mendapat tugas"?<br><b>b.</b> Mungkinkah setiap tugas dikerjakan santri yang sama banyak? Jelaskan.<br><b>c.</b> Berapa banyak santri paling sedikit, lebih dari lima, supaya bisa adil?', petunjuk: ['Hitung panahnya dari sisi santri.', 'Panah yang sama bisa dihitung dari sisi tugas. Apa syaratnya supaya terbagi rata ke tiga tugas?'],
             jawab: '<b>a.</b> 5 × 2 = 10 panah. <b>b.</b> Tidak, karena 10 tidak habis dibagi 3. <b>c.</b> 6 santri: 12 panah, masing-masing tugas mendapat 4 santri.' }],
    catatan: 'Soal bernalar setingkat seleksi. Semua murid mencoba; yang belum selesai menuliskan langkah pertama yang masuk akal. Yang dihargai adalah usaha yang tertulis dan alasannya. Soal yang tidak terpakai menjadi tugas asrama.' },

  { tipe: 'diskusi', id: 'tantangan', waktu: 12, n: 'Nambahi', p: 5, label: 'Tantangan', judul: 'Buat relasi dari kelasmu sendiri', durasi: 480,
    pasang: w => papanRelasi(w, { A: ['Santri 1', 'Santri 2', 'Santri 3', 'Santri 4'], B: ['Purworejo', 'Kebumen', 'Magelang'], rel: 'berasal dari', P: [] }),
    soal: 'Kumpulkan data dari kelompokmu: daerah asal, bulan lahir, kitab yang dikaji, atau ekskul. <b>Buat relasinya</b>, lalu pilih satu karya:',
    langkah: ['<b>Tiga cara penyajian</b> dari data itu, lengkap dengan range-nya.', '<b>Teka-teki</b>: tulis pasangannya saja, kelompok lain menebak nama relasinya.', '<b>Penjelasan</b> untuk adik kelas: apa beda relasi dari A ke B dan dari B ke A?'],
    jawab: 'Contoh: A = {Aisya, Dina, Fitri}, B = {Januari, Mei}, relasi "lahir di bulan". Pasangannya {(Aisya, Mei), (Dina, Januari), (Fitri, Mei)}, range = {Januari, Mei}. Yang dinilai: datanya benar, penyajiannya cocok satu sama lain, dan ada alasannya.',
    catatan: 'Diferensiasi produk: kelompok memilih bentuk karyanya, penilaiannya sama. 8 menit kerja, 4 menit bertukar karya. Diagram di layar bisa diisi langsung oleh murid; anggotanya diganti lewat "Ganti anggota dan nama relasi". Pakai data yang nyaman dibagikan, jangan nilai atau keadaan keluarga.' },

  { tipe: 'refleksi', id: 'refleksi', waktu: 5, n: 'Tutup', p: 5, label: 'Refleksi', judul: 'Sekarang, seberapa penuh gelasmu?',
    tujuan: [{ t: 'Aku bisa menjelaskan arti relasi dan memberi contohnya.', ulang: 'eks2' }, { t: 'Aku bisa menyajikan relasi dengan tiga cara.', ulang: 'eks5' }, { t: 'Aku bisa mengubah cerita menjadi relasi.', ulang: 'lengkapi5' }],
    tiket: 'Jelaskan kepada temanmu: <b>mengapa satu panah, satu pasangan, dan satu titik adalah hal yang sama?</b>',
    contoh: 'Ketiganya mencatat satu anggota A yang dipasangkan dengan satu anggota B. Yang berbeda hanya cara menulisnya: digambar sebagai panah, ditulis (a, b), atau diberi titik di atas a setinggi b.',
    catatan: 'Penilaian diri 2 menit, penjelasan berpasangan 3 menit.' },

  { tipe: 'ingat', id: 'tiket5', waktu: 5, n: 'Tutup', p: 5, label: 'Tiket keluar', judul: 'Tiga soal penutup materi', hitung: true, tp: 'TP2', durasi: 180, ajakan: 'Kerjakan sendiri di selembar kertas. Hasilnya menentukan apakah kita lanjut ke fungsi.',
    soal: [{ t: 'A = {2, 3}, B = {4, 6, 9}. Relasi "faktor dari". Tulis himpunan pasangannya.', j: '{(2, 4), (2, 6), (3, 6), (3, 9)}' }, { t: 'Gambar diagram Cartesius untuk relasi nomor 1.', j: 'Empat titik: dua di atas angka 2, dua di atas angka 3' }, { t: 'Titik (1, 5), (2, 6), (3, 7). Relasi apa dari A ke B?', j: '"empat kurangnya dari"' }],
    catatan: TIKET_CAT + ' Bila 80% ke atas, materi berikutnya adalah fungsi.' },

  { tipe: 'rekap', waktu: 1, n: 'Tutup', p: 5, label: 'Rekap', judul: 'Hasil belajarmu di materi ini', catatan: 'Tutup dengan rekap. Tandai "Materi ini sudah selesai" saat mengakhiri pertemuan.' },

  /* ===== TAMBAHAN ===== */
  { tipe: 'kuis', id: 'kuis', waktu: 0, n: 'Tambahan', p: 0, label: 'Kuis', judul: 'Cek pemahamanmu', jumlah: { 1: 2, 2: 2, 3: 1 }, catatan: 'Lima soal acak dari seluruh materi, jadi dipakai sesudah pertemuan 4.' },
  { tipe: 'latihan', id: 'latihan', waktu: 0, n: 'Tambahan', p: 0, label: 'Latihan tambahan', judul: 'Soal selalu baru', levelNama: ['Satu langkah', 'Menghitung pasangan', 'Bernalar'], catatan: 'Soal dibuat acak dengan angka berbeda dari seluruh materi.' }
];

/* BANK SOAL. tag: himp, rel, pas, titik (dipakai slide Latihan bertingkat tiap pertemuan). Bentuk butirnya dijelaskan di plsv/isi.js. */
const faktor = n => Array.from({ length: n }, (_, i) => i + 1).filter(k => n % k === 0), prima = n => n > 1 && faktor(n).length === 2;
const ambilUrut = (a, n) => acak(a).slice(0, n).sort((p, q) => p - q), rentang = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const hitungP = (A, B, f) => A.flatMap(a => B.filter(b => f(a, b)).map(b => [a, b])), tulisP = P => `{${P.map(p => `(${p[0]}, ${p[1]})`).join(', ')}}`;
/* Soal menghitung banyak pasangan; diulang sampai banyaknya antara min dan maks. */
function soalBanyak(buatA, buatB, f, rel, kata, min = 3, maks = 8) { let A, B, P_, n = 0; do { A = buatA(); B = buatB(); P_ = hitungP(A, B, f); } while ((P_.length < min || P_.length > maks) && ++n < 200);
  return { soal: `A = ${himpunan(A)}, B = ${himpunan(B)}. Relasi dari A ke B <b>"${rel}"</b>. Banyak ${kata} adalah …`, jawab: P_.length, satuan: '', label: 'banyaknya', positif: true,
    salah: [[A.length * B.length, 'Semua anggota A dipasangkan dengan semua anggota B. Ambil hanya yang cocok dengan aturannya.'], [hitungP(B, A, f).length, 'Mungkin terbaca terbalik. Mulai dari anggota A.'], [A.length, `Itu banyak anggota A. Satu anggota A boleh punya lebih dari satu pasangan.`]],
    petunjuk: ['Ambil anggota A satu per satu, uji dengan semua anggota B.', `Mulai dari ${A[0]}: ${B.map(b => `${A[0]} ${rel} ${b}?`).slice(0, 2).join(' ')} dan seterusnya.`], langkah: [...A.map(a => { const c = B.filter(b => f(a, b)); return `${a} → ${c.length ? c.join(', ') : 'tidak ada'}`; }), `Banyaknya ${P_.length}`] }; }
const BANK = [
  { id: 'L1-G1', tag: 'himp', level: 1, tp: 'TP1', kognitif: 'C2', tipe: 'gen', indikator: 'Mendaftar anggota himpunan faktor', gen() { const n = P([6, 8, 10, 12, 15, 16, 18, 20]), f = faktor(n);
    return { soal: `A = {faktor dari ${n}}. Nilai n(A) adalah …`, jawab: f.length, satuan: '', label: 'n(A)', salah: [[f.length - 1, `Ada satu yang terlewat. Angka 1 dan ${n} juga faktor.`], [f.length - 2, `Angka 1 dan ${n} terlewat.`], [n, `Itu bilangannya, bukan banyak faktornya.`]], petunjuk: [`Cari pasangan perkalian yang hasilnya ${n}.`, `Mulai dari 1 × ${n}.`], langkah: [`Faktor dari ${n}: ${f.join(', ')}`, `n(A) = ${f.length}`] }; } },
  { id: 'L1-G2', tag: 'himp', level: 1, tp: 'TP1', kognitif: 'C2', tipe: 'gen', indikator: 'Mendaftar anggota himpunan prima', gen() { const n = P([8, 10, 12, 15, 20, 24]), f = rentang(2, n - 1).filter(prima);
    return { soal: `B = {bilangan prima kurang dari ${n}}. Nilai n(B) adalah …`, jawab: f.length, satuan: '', label: 'n(B)', salah: [[f.length + 1, 'Periksa angka 1. Angka 1 bukan bilangan prima.'], [f.length - 1, 'Ada yang terlewat. Angka 2 juga prima.']], petunjuk: ['Bilangan prima punya tepat dua faktor.', 'Mulai dari 2, 3, 5.'], langkah: [`Bilangan prima kurang dari ${n}: ${f.join(', ')}`, `n(B) = ${f.length}`] }; } },
  { id: 'L2-G1', tag: 'himp', level: 2, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Membaca notasi himpunan', gen() { const a = R(1, 7), b = a + R(4, 9);
    return { soal: `C = {x | ${a} &lt; x &lt; ${b}, x bilangan asli}. Nilai n(C) adalah …`, jawab: b - a - 1, satuan: '', label: 'n(C)', salah: [[b - a + 1, `Angka ${a} dan ${b} ikut dihitung. Tanda &lt; berarti batasnya tidak ikut.`], [b - a, 'Salah satu batasnya masih ikut dihitung.']], petunjuk: [`Mulai dari ${a + 1}.`, `Berhenti di ${b - 1}.`], langkah: [`C = {${rentang(a + 1, b - 1).join(', ')}}`, `n(C) = ${b - a - 1}`] }; } },
  { id: 'L2-G2', tag: 'himp', level: 2, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Membaca notasi himpunan bilangan bulat', gen() { const a = -R(1, 5), b = R(2, 6);
    return { soal: `D = {x | ${tanda(a)} ≤ x &lt; ${b}, x bilangan bulat}. Nilai n(D) adalah …`, jawab: b - a, satuan: '', label: 'n(D)', salah: [[b - a + 1, `Angka ${b} ikut dihitung. Tanda &lt; berarti ${b} tidak ikut.`], [b - a - 1, 'Ada satu yang terlewat. Periksa angka 0 dan batas kirinya.']], petunjuk: [`Mulai dari ${tanda(a)}, karena tandanya ≤.`, 'Jangan lupa angka 0.'], langkah: [`D = {${rentang(a, b - 1).map(tanda).join(', ')}}`, `n(D) = ${b - a}`] }; } },
  { id: 'L3-G1', tag: 'himp', level: 3, tp: 'TP1', kognitif: 'C4', tipe: 'gen', indikator: 'Menyelesaikan masalah banyak anggota dua himpunan', gen() { const r = R(2, 5), p = r + R(4, 9), q = r + R(3, 8), s = R(2, 7), N = p + q - r + s;
    return { soal: `Dari ${N} santri, ${p} ikut hadrah, ${q} ikut kaligrafi, dan ${r} ikut keduanya. Yang tidak ikut keduanya ada … santri.`, jawab: s, satuan: 'santri', salah: [[N - p - q, `Santri yang ikut keduanya terhitung dua kali. Tambahkan kembali ${r}.`], [N - r, 'Itu yang tidak ikut kedua-duanya sekaligus. Cari yang tidak ikut satu pun.'], [p + q - r, 'Itu yang ikut paling sedikit satu kegiatan.']], petunjuk: [`Yang ikut keduanya ada di dalam ${p} dan juga di dalam ${q}.`, `Yang ikut paling sedikit satu: ${p} + ${q} − ${r}.`], langkah: [`Ikut paling sedikit satu: ${p} + ${q} − ${r} = ${p + q - r}`, `Tidak ikut satu pun: ${N} − ${p + q - r} = ${s}`] }; } },

  { id: 'L1-G3', tag: 'rel', level: 1, tp: 'TP1', kognitif: 'C2', tipe: 'gen', indikator: 'Menentukan pasangan dari aturan relasi', gen() { const k = R(2, 6), a = R(k + 1, 15);
    return { soal: `Relasi dari A ke B adalah <b>"${k} kurangnya dari"</b>. Anggota ${a} di A dipasangkan dengan …`, jawab: a + k, satuan: '', label: 'anggota B', salah: [[a - k, `Terbaca terbalik. ${a} adalah ${k} kurangnya dari berapa?`]], petunjuk: [`Baca: ${a} ${k} kurangnya dari … .`, `Bilangan itu lebih besar dari ${a}.`], langkah: [`${a} = b − ${k}`, `b = ${a} + ${k} = ${a + k}`] }; } },
  { id: 'L1-G4', tag: 'rel', level: 1, tp: 'TP1', kognitif: 'C2', tipe: 'gen', indikator: 'Menentukan pasangan dari aturan relasi', gen() { const k = P([[2, 'setengah'], [3, 'sepertiga'], [4, 'seperempat']]), a = k[0] * R(1, 5);
    return { soal: `Relasi dari A ke B adalah <b>"${k[1]} dari"</b>. Anggota ${a} di A dipasangkan dengan …`, jawab: a * k[0], satuan: '', label: 'anggota B', salah: [[a / k[0], `Itu ${k[1]} dari ${a}. Yang benar, ${a} adalah ${k[1]} dari berapa?`], [a + k[0], `Yang dicari kelipatannya, bukan ditambah ${k[0]}.`]], petunjuk: [`Baca: ${a} ${k[1]} dari … .`, `Kalikan ${a} dengan ${k[0]}.`], langkah: [`${a} = b : ${k[0]}`, `b = ${a} × ${k[0]} = ${a * k[0]}`] }; } },
  { id: 'L2-G3', tag: 'rel', level: 2, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menghitung banyak panah relasi faktor', gen: () => soalBanyak(() => ambilUrut([2, 3, 4, 5, 6], 3), () => ambilUrut([6, 8, 9, 10, 12, 15, 16, 18, 20], 4), (a, b) => b % a === 0, 'faktor dari', 'panahnya') },
  { id: 'L2-G4', tag: 'rel', level: 2, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menghitung banyak panah relasi kurang dari', gen: () => soalBanyak(() => ambilUrut(rentang(1, 8), 3), () => ambilUrut(rentang(2, 9), 4), (a, b) => a < b, 'kurang dari', 'panahnya') },
  { id: 'L3-G2', tag: 'rel', level: 3, tp: 'TP1', kognitif: 'C4', tipe: 'gen', indikator: 'Membedakan kodomain dan range', gen() { const A = ambilUrut(rentang(2, 6), 3), kw = A.map(a => a * a), lain = ambilUrut([2, 3, 6, 8, 10, 12, 15, 20, 24, 30].filter(x => !kw.includes(x)), R(2, 4)), B = [...kw, ...lain].sort((a, b) => a - b);
    return { soal: `A = ${himpunan(A)}, B = ${himpunan(B)}. Relasi dari A ke B <b>"akar kuadrat dari"</b>. Banyak anggota B yang <b>tidak</b> masuk range adalah …`, jawab: lain.length, satuan: '', label: 'banyaknya', salah: [[kw.length, 'Itu banyak anggota range. Yang ditanya yang tidak mendapat panah.'], [B.length, 'Itu banyak anggota kodomain.']], petunjuk: ['Cari kuadrat dari tiap anggota A.', 'Coret anggota B yang mendapat panah, lalu hitung sisanya.'], langkah: [`Range = {${kw.join(', ')}}`, `Sisanya: ${lain.join(', ')}`, `Banyaknya ${lain.length}`] }; } },

  { id: 'L1-G5', tag: 'pas', level: 1, tp: 'TP2', kognitif: 'C2', tipe: 'gen', indikator: 'Melengkapi pasangan berurutan', gen() { const b = R(2, 9), k = R(2, 3), nm = k === 2 ? 'dua kali dari' : 'tiga kali dari', a = b * k;
    return { soal: `Relasi dari A ke B <b>"${nm}"</b>. Lengkapi pasangan (${a}, …).`, jawab: b, satuan: '', label: 'angka kedua', salah: [[a * k, `Terbaca terbalik. ${a} adalah ${nm} berapa?`], [a - k, `Yang dicari hasil bagi, bukan dikurangi ${k}.`]], petunjuk: [`Baca: ${a} ${nm} … .`, `Bagi ${a} dengan ${k}.`], langkah: [`${a} = ${k} × b`, `b = ${b}, jadi pasangannya (${a}, ${b})`] }; } },
  { id: 'L1-G6', tag: 'pas', level: 1, tp: 'TP2', kognitif: 'C2', tipe: 'gen', indikator: 'Menghitung panah dari himpunan pasangan', gen() { const A = ambilUrut(rentang(1, 5), 3), n = R(4, 7), semua = acak(A.flatMap(a => rentang(6, 9).map(b => [a, b]))).slice(0, n).sort((p, q) => p[0] - q[0] || p[1] - q[1]), a = P(semua)[0], c = semua.filter(p => p[0] === a).length;
    return { soal: `R = ${tulisP(semua)}. Pada diagram panahnya, banyak panah yang berangkat dari ${a} adalah …`, jawab: c, satuan: '', label: 'banyak panah', salah: [[n, 'Itu banyak semua panah. Yang ditanya hanya dari satu anggota.'], [A.length, 'Itu banyak anggota A.']], petunjuk: [`Cari pasangan yang angka pertamanya ${a}.`, 'Setiap pasangan menjadi satu panah.'], langkah: [`Pasangan dari ${a}: ${semua.filter(p => p[0] === a).map(p => `(${p[0]}, ${p[1]})`).join(', ')}`, `Ada ${c} panah`] }; } },
  { id: 'L2-G5', tag: 'pas', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan range dari himpunan pasangan', gen() { let S_, h; do { S_ = rentang(1, 5).map(a => [a, R(6, 9)]); h = new Set(S_.map(p => p[1])).size; } while (h > 4 || h < 2);
    return { soal: `R = ${tulisP(S_)}. Banyak anggota range dari R adalah …`, jawab: h, satuan: '', label: 'banyaknya', salah: [[5, 'Ada angka kedua yang sama. Dalam himpunan cukup ditulis sekali.']], petunjuk: ['Range adalah kumpulan angka kedua.', 'Angka yang sama cukup ditulis sekali.'], langkah: [`Angka kedua: ${S_.map(p => p[1]).join(', ')}`, `Range = {${[...new Set(S_.map(p => p[1]))].sort().join(', ')}}`, `Banyaknya ${h}`] }; } },
  { id: 'L2-G6', tag: 'pas', level: 2, tp: 'TP2', kognitif: 'C4', tipe: 'gen', indikator: 'Menemukan aturan dari himpunan pasangan', gen() { const m = R(2, 4), c = R(1, 5), k = R(5, 8), y = x => m * x + c;
    return { soal: `Semua pasangan ini mengikuti aturan yang sama: (1, ${y(1)}), (2, ${y(2)}), (3, ${y(3)}), (${k}, …). Angka yang hilang adalah …`, jawab: y(k), satuan: '', label: 'angka kedua', salah: [[y(4), `Itu pasangan untuk 4. Yang diminta untuk ${k}.`], [y(3) + m * (k - 4), 'Lompatannya kurang satu kali.'], [m * k, `Polanya kali ${m}, tetapi masih ditambah ${c}.`]], petunjuk: [`Angka kedua naik ${m} setiap angka pertama naik 1.`, `Bandingkan dengan ${m} kali angka pertama.`], langkah: [`Aturannya: ${m} kali angka pertama, ditambah ${c}`, `${m} × ${k} + ${c} = ${y(k)}`] }; } },
  { id: 'L3-G3', tag: 'pas', level: 3, tp: 'TP2', kognitif: 'C4', tipe: 'gen', indikator: 'Memakai kesamaan pasangan berurutan', gen() { const x = R(2, 9), y = R(3, 10), a = R(1, 6), d = R(1, y - 1);
    return { soal: `Pasangan berurutan (x + ${a}, ${y - d}) sama dengan (${x + a}, y − ${d}). Nilai x + y adalah …`, jawab: x + y, satuan: '', label: 'x + y', salah: [[x, 'Itu baru nilai x. Tambahkan nilai y.'], [y, 'Itu baru nilai y. Tambahkan nilai x.'], [x + a + y - d, 'Yang dijumlahkan angka pada pasangannya, bukan x dan y.']], petunjuk: ['Dua pasangan berurutan sama bila angka pertamanya sama dan angka keduanya sama.', `x + ${a} = ${x + a} dan ${y - d} = y − ${d}.`], langkah: [`x + ${a} = ${x + a}, jadi x = ${x}`, `y − ${d} = ${y - d}, jadi y = ${y}`, `x + y = ${x + y}`] }; } },

  { id: 'L1-G7', tag: 'titik', level: 1, tp: 'TP2', kognitif: 'C2', tipe: 'gen', indikator: 'Membaca letak titik', gen() { let a, b; do { a = R(1, 9); b = R(1, 9); } while (a === b);
    return { soal: `Pasangan (${a}, ${b}) digambar pada diagram Cartesius. Titiknya setinggi angka … pada sumbu tegak.`, jawab: b, satuan: '', label: 'angka di sumbu tegak', salah: [[a, 'Sumbunya tertukar. Sumbu tegak untuk angka kedua.']], petunjuk: ['Angka pertama untuk sumbu mendatar.', 'Angka kedua untuk sumbu tegak.'], langkah: [`Mendatar: ${a}`, `Tegak: ${b}`] }; } },
  { id: 'L1-G8', tag: 'titik', level: 1, tp: 'TP2', kognitif: 'C2', tipe: 'gen', indikator: 'Menentukan titik dari aturan relasi', gen() { const k = R(2, 5), a = R(k + 1, 12);
    return { soal: `Relasi dari A ke B <b>"${k} lebihnya dari"</b>. Titik di atas angka ${a} setinggi angka …`, jawab: a - k, satuan: '', label: 'anggota B', salah: [[a + k, `Terbaca terbalik. ${a} adalah ${k} lebihnya dari berapa?`], [k, `Itu selisihnya. Cari anggota B-nya.`]], petunjuk: [`Baca: ${a} ${k} lebihnya dari … .`, `Bilangan itu lebih kecil dari ${a}.`], langkah: [`${a} = b + ${k}`, `b = ${a - k}, jadi titiknya (${a}, ${a - k})`] }; } },
  { id: 'L2-G7', tag: 'titik', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menghitung banyak titik', gen: () => soalBanyak(() => ambilUrut(rentang(3, 9), 3), () => ambilUrut(rentang(1, 8), 4), (a, b) => a > b, 'lebih dari', 'titik pada diagram Cartesiusnya') },
  { id: 'L2-G8', tag: 'titik', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menghitung banyak titik', gen: () => soalBanyak(() => ambilUrut([6, 8, 9, 10, 12, 15, 18, 20], 3), () => ambilUrut([2, 3, 4, 5, 6], 4), (a, b) => a % b === 0, 'kelipatan dari', 'titik pada diagram Cartesiusnya') },
  { id: 'L3-G4', tag: 'titik', level: 3, tp: 'TP2', kognitif: 'C4', tipe: 'gen', indikator: 'Menghitung titik dengan syarat jumlah', gen() { const n = R(4, 7), s = R(n, n + 3), P_ = hitungP(rentang(1, n), rentang(1, n), (a, b) => a + b === s);
    return { soal: `A = B = {1, 2, 3, …, ${n}}. Anggota a di A dipasangkan dengan b di B bila <b>a + b = ${s}</b>. Banyak titik pada diagram Cartesiusnya adalah …`, jawab: P_.length, satuan: '', label: 'banyak titik', salah: [[s - 1, `Ada pasangan yang anggotanya lebih dari ${n}. Periksa lagi.`], [Math.ceil(P_.length / 2), '(1, 3) dan (3, 1) adalah dua titik yang berbeda.'], [n, `Tidak semua anggota A punya pasangan.`]], petunjuk: ['Coba a = 1, a = 2, dan seterusnya.', `Pasangannya harus ada di antara 1 dan ${n}.`], langkah: [tulisP(P_), `Ada ${P_.length} titik`] }; } },

  { id: 'L1-01', level: 1, tp: 'TP1', kognitif: 'C1', tipe: 'pg', indikator: 'Mengenali himpunan', soal: 'Kumpulan berikut yang merupakan himpunan adalah …', opsi: ['bilangan genap kurang dari 10', 'santri yang ramah', 'bunga yang indah', 'bilangan yang sangat besar'], kunci: 0, pembahasan: 'Anggotanya jelas: 2, 4, 6, 8. Ramah, indah, dan sangat besar tidak punya batas yang jelas.' },
  { id: 'L1-02', level: 1, tp: 'TP1', kognitif: 'C2', tipe: 'bs', indikator: 'Menjelaskan sifat relasi', soal: 'Pada relasi dari A ke B, satu anggota A boleh punya dua pasangan.', kunci: true, pembahasan: 'Relasi hanya memasangkan yang cocok dengan aturannya, jadi boleh lebih dari satu.' },
  { id: 'L1-03', level: 1, tp: 'TP2', kognitif: 'C2', tipe: 'pg', indikator: 'Menulis pasangan berurutan', soal: 'Panah 3 → 7 pada diagram panah dari A ke B ditulis sebagai pasangan …', opsi: ['(3, 7)', '(7, 3)', '{3, 7}', '3 + 7'], kunci: 0, pembahasan: 'Anggota A ditulis lebih dulu, di dalam kurung biasa.' },
  { id: 'L2-01', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'pg', indikator: 'Menentukan himpunan pasangan berurutan', soal: 'A = {4, 9, 16}, B = {2, 3, 4}. Relasi dari A ke B "kuadrat dari". Himpunan pasangannya adalah …', opsi: ['{(4, 2), (9, 3), (16, 4)}', '{(2, 4), (3, 9), (4, 16)}', '{(4, 2), (9, 3)}', '{(4, 4), (9, 3), (16, 2)}'], kunci: 0, pembahasan: '4 = 2², 9 = 3², 16 = 4². Pilihan yang diawali (2, 4) tertukar urutannya.' },
  { id: 'L2-02', level: 2, tp: 'TP1', kognitif: 'C3', tipe: 'pg', indikator: 'Menentukan nama relasi', soal: 'Relasi dari A ke B memuat (12, 4), (9, 3), dan (6, 2). Relasi yang cocok adalah …', opsi: ['tiga kali dari', 'sepertiga dari', 'delapan lebihnya dari', 'faktor dari'], kunci: 0, pembahasan: '12 = 3 × 4, 9 = 3 × 3, 6 = 3 × 2. "Delapan lebihnya dari" hanya cocok untuk (12, 4).' },
  { id: 'L2-03', level: 2, tp: 'TP2', kognitif: 'C2', tipe: 'bs', indikator: 'Membaca diagram Cartesius', soal: 'Dua titik yang berjajar mendatar berarti dua anggota A punya pasangan yang sama.', kunci: true, pembahasan: 'Tingginya sama, jadi anggota B-nya sama.' },
  { id: 'L3-01', level: 3, tp: 'TP3', kognitif: 'C4', tipe: 'pg', indikator: 'Menafsirkan relasi dalam konteks', soal: 'Relasi "meminjam buku" dari 6 santri ke 4 buku mempunyai 9 panah. Setiap santri meminjam paling sedikit satu buku. Pernyataan yang pasti benar adalah …', opsi: ['Ada santri yang meminjam lebih dari satu buku', 'Setiap buku dipinjam', 'Setiap santri meminjam dua buku', 'Ada buku yang dipinjam semua santri'], kunci: 0, pembahasan: '6 santri dengan masing-masing satu buku baru 6 panah. Karena ada 9 panah, pasti ada santri yang meminjam lebih dari satu.' },
  { id: 'L3-02', level: 3, tp: 'TP2', kognitif: 'C5', tipe: 'pg', indikator: 'Mengevaluasi pernyataan tentang relasi', soal: 'A = {1, 2, 3}. Relasi dari A ke A adalah "kurang dari". Bila urutan setiap pasangannya ditukar, relasi yang terbentuk adalah …', opsi: ['lebih dari', 'kurang dari', 'sama dengan', 'faktor dari'], kunci: 0, pembahasan: 'Pasangan (1, 2) menjadi (2, 1), dan 2 lebih dari 1. Berlaku untuk semua pasangannya.' }
];
