/* @file: modul-library/isi.js. Seluruh isi materi ini. Mesinnya ada di folder mesin/. */
"use strict";
/* =====================================================================
   ===================  EDIT KONTEN DI SINI  ============================
   Isi: Modul, Function, Procedure, dan Library dalam Pemrograman Visual Blok (Informatika, Kelas IX). Mengikuti Bab II bagian A
   Buku Siswa Informatika Kelas IX Edisi Revisi (Kemendikbudristek 2025), aktivitas IX-BK-AP-A01-I sampai A06-I.
   Draf sebelum ada kesepakatan MGMP; urutan dan cakupannya boleh diubah.
   WAKTU: tiap pertemuan 2 JP x 35 menit = 70 menit, seluruhnya 4 pertemuan = 280 menit.
   Pertemuan 1 di kelas (simulasi blok di layar). Pertemuan 2 sampai 4 di lab komputer, satu murid satu komputer:
   P2 Scratch online (modul dan parameter), P3 dan P4 alat Blockly dari buku (function, procedure, library).
   Slide jalanmodul, pilah, dan praktik dijelaskan di mesin/blok.js. Baris blok ditulis 'jenis:teks', isian ditulis {…}.
   ===================================================================== */
const CONFIG = {
  judul: 'Modul, Fungsi, dan Library', mapel: 'Informatika', kelas: 'IX', fase: 'D',
  guru: 'Pak Hazz', sekolah: 'MTs An-Nawawi 01 Berjan', jenjang: 'mts', model: 'langsung',
  id: 'modul-library', singkat: 'Modul dan Library', pertemuan: 4, jp: 2, menitJP: 35,
  tp: { TP1: 'Membuat program pemrograman visual blok yang terdiri atas beberapa modul berparameter dan menjelaskan cara modul utama memanggil modul lain.',
        TP2: 'Membedakan function dan procedure, lalu menyusun dan memakai library modul untuk menghitung luas dan keliling bangun datar.' },
  kbc: { cinta: ['Cinta Ilmu', 'Cinta Diri dan Sesama Manusia'], dpl: ['Penalaran kritis', 'Kolaborasi'],
    integrasi: 'Rasulullah bersabda: sebaik-baik manusia adalah yang paling bermanfaat bagi manusia lain (HR. Ath-Thabrani). Modul yang dibuat rapi dan disimpan dalam library bisa dipakai ulang oleh teman, seperti ilmu yang terus mengalir manfaatnya.',
    nilai: { t: 'Temanmu belum bisa membuat modul luas segitiga, padahal kamu sudah punya. Apa yang kamu lakukan?', contoh: 'Aku jelaskan cara kerja modulku dan membiarkan dia menyusunnya sendiri. Ilmunya bermanfaat, dia juga tetap belajar.' } }
};

const PENENTU_CAT = 'Pertanyaan penentu. 1 menit berpikir sendiri, angkat kartu bersama, hitung, buka jawaban. 80% ke atas: lanjut. 50 sampai 79%: murid saling menjelaskan alasan 2 menit, lalu soal lain. Di bawah 50%: tekan tombol Ulang. Yang dibahas adalah alasannya, bukan siapa yang salah. Tanpa kartu: jari 1 sampai 4.';
const TIKET_CAT = 'Tiga menit mengerjakan, dua menit mencocokkan. Minta murid yang benar 2 atau 3 soal mengangkat tangan, lalu ketik jumlahnya. Bila di bawah 80%, tujuan ini ditandai "perlu diulang" saat pertemuan diakhiri lewat Ruang guru.';
const JALUR_CAT = 'Diferensiasi proses: tujuan sama, titik mulai dan bantuannya berbeda. Dampingi dulu kelompok Mengisi. Tombol Petunjuk dan Jawaban bekerja per tingkat. Soal baru mengganti semua soal dengan angka lain.';
const JALUR_TUGAS = ['Tulis dulu nilai setiap parameter, lalu ganti di rumusnya. Dua benar tanpa petunjuk? Pindah ke Menambah.', 'Tulis urutan modul yang dijalankan, lalu hitung. Dua benar berturut-turut? Pindah ke Berbagi.', 'Selesaikan, lalu dampingi satu teman di tingkat Mengisi. Beri pertanyaan, bukan jawaban.'];
const AJAK_TIKET = 'Kerjakan sendiri di selembar kertas. Hasilnya dipakai untuk menyiapkan pertemuan berikutnya.';
const LAB_CAT = 'Sesi lab, satu murid satu komputer. Tampilkan slide ini di proyektor; murid mengikuti langkah di komputer masing-masing. Ketuk nomor langkah untuk mundur. Tombol Cek hasil programmu menghitung keluaran yang benar untuk nilai yang dipilih murid, jadi murid bisa mencocokkan programnya sendiri.';
const f = v => (Math.round(v * 1000) / 1000).toString().replace('.', ',');
const fTitik = v => (Math.round(v * 1000) / 1000).toString();

/* Tumpukan blok yang dipakai beberapa slide. */
const T_LINEAR = v => [
  { nama: 'utama', label: 'modul utama', x: 20, y: 40, baris: ['def:define utama', `call:linear1 {${v[0]}} {${v[1]}} {${v[2]}}`] },
  { nama: 'linear1', label: 'modul linear1', x: 20, y: 190, baris: ['def:define linear1 {k1} {k2} {k3}', 'set:set nilai x to {(k3 + k2) / k1}', 'say:say join {nilai x adalah} {nilai x}'] }];
const T_LUAS = r => [
  { nama: 'utama', label: 'procedure utama', x: 20, y: 30, inden: true, baris: ['fn:to utama', 'run:tampil'] },
  { nama: 'tampil', label: 'procedure tampil', x: 20, y: 150, inden: true, baris: ['fn:to tampil', `say:print {luasLingkaran (${r})}`] },
  { nama: 'luas', label: 'function luasLingkaran', x: 290, y: 30, inden: true, baris: ['fn:to luasLingkaran with: r', 'set:set luas to {3.14 × r × r}', 'ret:return {luas}'] }];

const SLIDES = [
  /* ===== PERTEMUAN 1 (KELAS): MODUL DAN PARAMETER ===== */
  { tipe: 'judul', waktu: 3, n: 'Buka', p: 1, judul: 'Modul, Fungsi, dan Library',
    pasang: w => { adeganRobot(w).tampil(2); w.querySelector('svg').setAttribute('preserveAspectRatio', 'xMidYMid meet'); }, sub: 'Robot dari blok kayu, Anto yang menjawab pertanyaan ibunya, dan rak berisi modul siap pakai. Bagaimana program besar dipecah menjadi bagian kecil yang bisa dipakai berulang kali?',
    catatan: 'Materi ini empat pertemuan. Pertemuan 1 di kelas dengan simulasi blok di layar. Pertemuan 2 sampai 4 di lab komputer, satu murid satu komputer: P2 Scratch online, P3 dan P4 alat Blockly dari buku. Draf ini mengikuti Bab II bagian A buku Informatika IX Edisi Revisi; sesuaikan bila MGMP menyepakati urutan lain.' },
  { tipe: 'materi', id: 'tujuan', waktu: 2, n: 'Buka', p: 1, label: 'Tujuan', judul: 'Apa yang akan kamu capai di materi ini?', penanda: 'TP', poin: [CONFIG.tp.TP1, CONFIG.tp.TP2],
    catatan: 'Tujuan pembelajaran ini rumusan kerja dari buku; cocokkan dengan CP dan ATP resmi madrasah.' },

  { tipe: 'cek', id: 'cek', waktu: 6, n: 'Buka', p: 1, label: 'Cek awal', judul: 'Seberapa isi gelasmu hari ini?', gelas: 'Gelas setiap orang tidak sama penuh, dan itu wajar. Kita lihat dulu isinya, lalu kita isi bersama.',
    soal: 'Kerjakan tiga soal ini di buku, sendiri, 3 menit. Tidak dinilai.',
    butir: [{ t: 'Apa yang dimaksud variabel dalam pemrograman?', j: 'Wadah untuk menyimpan nilai yang bisa berubah' }, { t: '4x − 5 = 15. Berapa nilai x?', j: '5' }, { t: 'Sebutkan satu blok Scratch yang pernah kamu pakai di kelas VII atau VIII.', j: 'Contoh: move 10 steps, repeat, if, say' }],
    jalur: ['Variabel, dengan petunjuk', 'Persamaan linear dari Matematika', 'Blok Scratch dari kelas sebelumnya, lalu membantu teman'],
    catatan: 'Nomor 1 dan 3 mengulang pemrograman blok kelas VII dan VIII. Nomor 2 adalah persamaan yang dipakai di aktivitas A01.' },

  { tipe: 'cerita', id: 'cerita1', waktu: 7, n: 'Niteni', p: 1, label: 'Dunia nyata', judul: 'Robot dari blok kayu', adegan: adeganRobot, detik: 60,
    kisah: ['Santri kelas IX membuat robot-robotan dari blok kayu untuk lomba kreasi pondok.', 'Tangan kanan dan kiri dibuat dari cetakan blok yang sama, begitu juga kedua kaki.', 'Cetakan itu cukup dibuat sekali, lalu dipakai berkali-kali. Dalam pemrograman, bagian seperti itu disebut modul.'],
    tanya: '<b>Bagian mana yang sama?</b> Apa untungnya membuat satu cetakan lalu memakainya berulang kali?',
    catatan: 'Jawaban: kedua tangan dan kedua kaki. Untungnya: lebih cepat, hasil seragam, dan bila cetakan diperbaiki semua bagian ikut baik. Ini pengantar reusable code.' },

  { tipe: 'konsep', id: 'konsep1', waktu: 10, n: 'Niteni', p: 1, label: 'Konsep', judul: 'Modul program dan parameter',
    tab: [{ n: 'Modul', h: '<p><b>Modul program</b> adalah bagian program yang dibuat terpisah untuk satu tugas tertentu dan bisa dipanggil berulang kali tanpa menulis ulang kodenya (<i>reusable code</i>).</p>' },
          { n: 'Parameter', h: '<p><b>Parameter</b> adalah isian yang diterima modul saat dipanggil. Modul <b>linear1</b> punya tiga parameter: k1, k2, dan k3. Nilainya bisa berbeda setiap kali modul dipanggil.</p>' },
          { n: 'Memanggil', h: '<p>Modul baru bekerja bila <b>dipanggil</b>. Program dimulai dari <b>modul utama</b> (di bahasa lain disebut <i>main</i>). Modul utama memanggil linear1 dan mengirim nilai untuk parameternya.</p>' },
          { n: 'Di Scratch', h: '<ol><li>Tab <b>Code</b>, pilih <b>My Blocks</b>.</li><li>Klik <b>Make a Block</b>, beri nama modul.</li><li>Tambah input lewat <b>Add an input number or text</b>.</li><li>Klik <b>OK</b>, lalu susun isinya di bawah blok <b>define</b>.</li></ol>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Modul sudah dibuat, pasti jalan.</b> Modul yang tidak dipanggil tidak menjalankan apa pun.</li><li><b>Parameter sama dengan nilai.</b> Parameter adalah wadahnya; nilainya dikirim saat memanggil.</li><li><b>Satu program satu modul.</b> Program besar justru dipecah menjadi banyak modul.</li></ul>' }],
    catatan: 'Sesuai uraian buku sebelum dan sesudah Aktivitas A01 (Tabel 2.1, Gambar 2.4). Minta murid menuliskan definisi modul dengan kata-katanya sendiri di jurnal.' },

  { tipe: 'jalanmodul', id: 'eks1', waktu: 16, n: 'Nirokke', p: 1, label: 'Simulasi', judul: 'Menjalankan program dua modul',
    soal: [{ n: '1. Persamaan linear', tumpukan: T_LINEAR, param: [{ n: 'k1', v: 4, min: 1, max: 10 }, { n: 'k2', v: 5, min: 0, max: 20 }, { n: 'k3', v: 15, min: 0, max: 40 }],
             langkah: v => [{ m: 'utama', b: 0, t: 'Program dimulai dari modul <b>utama</b>.' }, { m: 'utama', b: 1, t: `utama memanggil <b>linear1</b> dan mengirim nilai ${v[0]}, ${v[1]}, ${v[2]}.` },
               { m: 'linear1', b: 0, t: `linear1 menerima nilai itu lewat parameter: k1 = ${v[0]}, k2 = ${v[1]}, k3 = ${v[2]}.` }, { m: 'linear1', b: 1, t: `nilai x = (${v[2]} + ${v[1]}) : ${v[0]} = ${f((v[2] + v[1]) / v[0])}` },
               { m: 'linear1', b: 2, t: `linear1 menampilkan hasilnya, lalu program kembali ke utama.` }],
             keluar: v => `nilai x adalah ${f((v[2] + v[1]) / v[0])}`,
             tanya: '4x − 5 = 15 menjadi x = (15 + 5) : 4. Jalankan, lalu <b>ubah satu parameter</b>.',
             a: 'Modul linear1 tidak berubah; yang berubah hanya nilai kiriman modul utama. Itulah gunanya parameter.' },
           { n: '2. Koperasi pondok', tumpukan: v => [
               { nama: 'utama', label: 'modul utama', x: 20, y: 40, baris: ['def:define utama', `call:hargaTotal {${v[0]}} {${v[1]}}`] },
               { nama: 'harga', label: 'modul hargaTotal', x: 20, y: 190, baris: ['def:define hargaTotal {banyak} {harga}', 'set:set total to {banyak × harga}', 'say:say join {total bayar} {total}'] }],
             param: [{ n: 'banyak', v: 3, min: 1, max: 12 }, { n: 'harga', v: 2500, min: 500, max: 10000, step: 500 }],
             langkah: v => [{ m: 'utama', b: 0, t: 'Program dimulai dari modul <b>utama</b>.' }, { m: 'utama', b: 1, t: `utama memanggil <b>hargaTotal</b> dengan banyak = ${v[0]} dan harga = ${v[1]}.` },
               { m: 'harga', b: 0, t: 'hargaTotal menerima dua nilai lewat parameternya.' }, { m: 'harga', b: 1, t: `total = ${v[0]} × ${v[1]} = ${v[0] * v[1]}` }, { m: 'harga', b: 2, t: 'hargaTotal menampilkan total, lalu program kembali ke utama.' }],
             keluar: v => `total bayar ${v[0] * v[1]}`,
             tanya: 'Kasir koperasi memakai modul yang sama untuk setiap pembeli. Jalankan untuk dua pembeli.',
             a: 'Setiap pembeli cukup memanggil hargaTotal dengan nilai berbeda. Bila ada diskon, cukup satu modul yang diubah.' }],
    catatan: 'Soal 1 sama dengan Tabel 2.2 dan 2.3 buku. Murid menebak hasil di buku sebelum langkah terakhir dibuka. k1 tidak bisa 0 karena pembagian dengan 0 tidak bermakna; tanyakan mengapa.' },

  { tipe: 'benar-salah', id: 'bs1', waktu: 4, n: 'Nirokke', p: 1, label: 'Kuis cepat', judul: 'Benar atau salah?',
    pernyataan: [{ t: 'Modul yang sudah dibuat akan langsung berjalan walaupun tidak dipanggil.', j: false, a: 'Modul baru bekerja saat dipanggil.' }, { t: 'k1, k2, dan k3 pada modul linear1 disebut parameter.', j: true, a: 'Parameter menerima nilai saat modul dipanggil.' }, { t: 'Satu modul bisa dipanggil berkali-kali dengan nilai yang berbeda.', j: true, a: 'Itulah reusable code.' }, { t: 'Di Scratch, modul dibuat lewat menu Make a Variable.', j: false, a: 'Modul dibuat lewat My Blocks, lalu Make a Block.' }],
    catatan: 'Murid menjawab dulu di buku, baru ketuk jawaban.' },

  { tipe: 'penentu', id: 'penentu1', waktu: 5, n: 'Nirokke', p: 1, label: 'Penentu', judul: 'Memanggil modul berparameter', tp: ['TP1'], ulang: 'eks1',
    soal: [{ id: 'P-01', tp: 'TP1', soal: 'Modul linear1 menghitung nilai x = (k3 + k2) : k1. Modul utama memanggil <b>linear1 (2) (6) (10)</b>. Nilai x yang ditampilkan adalah …', kunci: 0, alasan: 'k1 = 2, k2 = 6, k3 = 10. (10 + 6) : 2 = 8.',
             opsi: [{ t: '8' }, { t: '2', s: 'Itu (10 − 6) : 2; pembilangnya k3 + k2.' }, { t: '16', s: 'Itu baru k3 + k2, belum dibagi k1.' }, { t: '18', s: 'Itu menjumlahkan semua parameter.' }] },
           { id: 'P-02', tp: 'TP1', soal: 'Pada blok <b>define linear1 (k1) (k2) (k3)</b>, bagian k1, k2, dan k3 disebut …', kunci: 0, alasan: 'Parameter adalah wadah nilai yang dikirim saat modul dipanggil.',
             opsi: [{ t: 'parameter' }, { t: 'modul utama', s: 'Modul utama adalah modul yang memanggil linear1.' }, { t: 'hasil perhitungan', s: 'Hasilnya disimpan di variabel nilai x.' }, { t: 'nama modul', s: 'Nama modulnya linear1.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur1', waktu: 12, n: 'Nirokke', p: 1, label: 'Latihan bertingkat', judul: 'Isi gelasmu dari tempatmu sekarang', durasi: 600, banyak: [2, 2, 1], tag: 'modul', soal: 'Kerjakan soal di tingkatmu. <b>Tulis dulu nilai setiap parameter.</b>', tugas: JALUR_TUGAS, catatan: '10 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket1', waktu: 5, n: 'Tiket', p: 1, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP1', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'Apa yang dimaksud modul program?', j: 'Bagian program terpisah untuk satu tugas yang bisa dipanggil berulang kali' }, { t: 'linear1 menghitung (k3 + k2) : k1. Berapa hasil linear1 (3) (4) (23)?', j: '9' }, { t: 'Modul linear1 sudah dibuat, tetapi layar kosong saat program dijalankan. Apa yang kurang?', j: 'Modul utama belum dibuat atau belum dipanggil' }], catatan: TIKET_CAT + ' Pertemuan berikutnya di lab komputer; pastikan jadwal dan komputer siap.' },

  /* ===== PERTEMUAN 2 (LAB, SCRATCH): MEMBUAT MODUL SENDIRI ===== */
  { tipe: 'ingat', id: 'ingat2', waktu: 5, n: 'Ingat', p: 2, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP1'],
    soal: [{ t: 'Dari modul mana program dimulai?', j: 'Modul utama' }, { t: 'Berapa hasil linear1 (4) (5) (15)?', j: '5' }, { t: 'Di Scratch, menu apa untuk membuat modul?', j: 'My Blocks, lalu Make a Block' }, { t: 'Soal lama: fungsi apa untuk mencari rata-rata di pengolah angka?', j: 'AVERAGE' }],
    catatan: 'Nomor 1 sampai 3 mengulang pertemuan 1. Nomor 4 mengulang materi visualisasi data. Kerjakan sebelum murid menyalakan komputer.' },

  { tipe: 'materi', id: 'aturanlab', waktu: 3, n: 'Niteni', p: 2, label: 'Lab', judul: 'Sebelum mulai di lab', penanda: '✓',
    poin: ['Buka peramban, ketik <b>scratch.mit.edu</b>, lalu klik <b>Create</b>.', 'Simpan pekerjaan lewat <b>File, Save to your computer</b>.', 'Nama berkas: <b>IX-BK-AP-A01-I-&lt;No.Absen&gt;-&lt;Nama&gt;.sb3</b>, misalnya IX-BK-AP-A01-I-7-Aldi.sb3.', 'Satu murid satu komputer. Bila macet, tanya teman sebelah dulu, lalu angkat tangan.'],
    catatan: 'Cek internet lab sebelum jam pelajaran. Bila internet putus, pakai Scratch versi luring bila sudah terpasang. Format nama berkas boleh diganti sesuai kebiasaan madrasah; buku juga menyebut begitu.' },

  { tipe: 'praktik', id: 'lab1', waktu: 25, n: 'Nirokke', p: 2, label: 'Praktik A01', judul: 'Membuat modul linear1 di Scratch',
    soal: [{ n: 'A01 Persamaan linear', tanya: 'Ikuti langkah demi langkah di komputermu. Selesai satu langkah, angkat jempol.',
             langkah: [{ t: 'Buka <b>scratch.mit.edu</b>, klik <b>Create</b>. Di tab Code, pilih <b>My Blocks</b>, lalu <b>Make a Block</b>.', layar: '<b>My Blocks</b> → <b>Make a Block</b><br><br>Kotak dialog muncul. Di sana kamu memberi nama modul dan menambah input.' },
               { t: 'Beri nama <b>linear1</b>. Klik <b>Add an input number or text</b> tiga kali dan beri nama <b>k1</b>, <b>k2</b>, <b>k3</b>. Klik OK.', tumpukan: [{ nama: 'l', label: 'muncul di layar kerja', x: 20, y: 60, baris: ['def:define linear1 {k1} {k2} {k3}'] }] },
               { t: 'Buat variabel <b>nilai x</b> (Variables, Make a Variable). Susun blok <b>set</b> dan <b>say</b> di bawah define linear1. Seret k1, k2, k3 dari blok define ke dalam rumus.', tumpukan: [{ nama: 'l', label: 'modul linear1', x: 20, y: 60, baris: ['def:define linear1 {k1} {k2} {k3}', 'set:set nilai x to {(k3 + k2) / k1}', 'say:say join {nilai x adalah} {nilai x}'] }] },
               { t: 'Make a Block lagi, beri nama <b>utama</b>, tanpa input. Pasang blok <b>linear1</b> di bawahnya dan isi 4, 5, 15.', tumpukan: T_LINEAR([4, 5, 15]) },
               { t: 'Ambil blok <b>utama</b> dari My Blocks, letakkan di layar kerja, lalu klik. Kucing berkata <b>nilai x adalah 5</b>.', tumpukan: T_LINEAR([4, 5, 15]), keluar: 'nilai x adalah 5' },
               { t: 'Isi Tabel 2.4 di buku: ganti isian linear1 di modul utama menjadi (2, 4, 16), (3, 4, 23), dan (5, 5, 25). <b>Hitung manual dulu</b>, baru jalankan programnya.', layar: '<table><tr><th>k1</th><th>k2</th><th>k3</th><th>Manual</th><th>Program</th></tr><tr><td>2</td><td>4</td><td>16</td><td>…</td><td>…</td></tr><tr><td>3</td><td>4</td><td>23</td><td>…</td><td>…</td></tr><tr><td>5</td><td>5</td><td>25</td><td>…</td><td>…</td></tr></table>' },
               { t: 'Simpan lewat <b>File, Save to your computer</b> dengan nama IX-BK-AP-A01-I-&lt;No.Absen&gt;-&lt;Nama&gt;.sb3.', layar: 'Contoh: <b>IX-BK-AP-A01-I-7-Aldi.sb3</b>' }],
             uji: { param: [{ n: 'k1', v: 2, min: 1, max: 10 }, { n: 'k2', v: 4, min: 0, max: 20 }, { n: 'k3', v: 16, min: 0, max: 40 }], hitung: v => (v[2] + v[1]) / v[0], label: (v, h) => `nilai x adalah ${fTitik(h)}` },
             a: 'Modul utama memanggil linear1 dan mengirim nilai parameternya. Tabel 2.4: 10, 9, dan 6.' }],
    catatan: LAB_CAT + ' Sesuai Tabel 2.3 dan Tabel 2.4 buku. Scratch menampilkan desimal dengan titik, misalnya 2.5. Murid yang selesai cepat mendampingi teman sebelah.' },

  { tipe: 'penentu', id: 'penentu2', waktu: 5, n: 'Nirokke', p: 2, label: 'Penentu', judul: 'Sebelum membuat modul sendiri', tp: ['TP1'], ulang: 'lab1',
    soal: [{ id: 'P-03', tp: 'TP1', soal: 'Modul persamaanLinear menghitung f = a × x + b × y. Modul utama memanggil <b>persamaanLinear (20) (10) (3) (2)</b> dengan urutan a, b, x, y. Hasilnya …', kunci: 0, alasan: '20 × 3 + 10 × 2 = 60 + 20 = 80.',
             opsi: [{ t: '80' }, { t: '35', s: 'Itu jumlah semua parameter.' }, { t: '60', s: 'Bagian b × y belum ditambahkan.' }, { t: '1200', s: 'Itu hasil mengalikan semua parameter.' }] },
           { id: 'P-04', tp: 'TP1', soal: 'Dina sudah membuat modul linear1, tetapi saat dijalankan tidak ada yang tampil. Penyebab yang paling mungkin adalah …', kunci: 0, alasan: 'Modul hanya bekerja bila dipanggil, dan pemanggilnya adalah modul utama.',
             opsi: [{ t: 'modul utama belum dibuat atau belum dipanggil' }, { t: 'parameternya terlalu banyak', s: 'Tiga parameter tidak membuat program diam.' }, { t: 'Scratch harus dipasang ulang', s: 'Masalahnya ada pada susunan modul.' }, { t: 'nama variabel memakai spasi', s: 'Scratch menerima nama variabel berspasi.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'praktik', id: 'lab2', waktu: 27, n: 'Nirokke', p: 2, label: 'Praktik A02', judul: 'Membuat modul persamaanLinear sendiri',
    soal: [{ n: 'A02 Tanpa panduan blok', tanya: 'Kali ini tidak ada gambar blok. Pakai programmu tadi sebagai contoh.',
             langkah: [{ t: 'Baca soalnya: hitung <b>f(x, y) = ax + by</b>. Tulis di buku: apa masukannya dan apa keluarannya?', layar: '<b>Masukan</b>: empat variabel a, b, x, y<br><b>Keluaran</b>: nilai f(x, y) tampil di layar' },
               { t: 'Buat modul <b>persamaanLinear</b> dengan empat parameter. Di dalamnya hitung f, lalu tampilkan.', layar: 'Petunjuk: di Scratch, perkalian memakai blok <b>*</b> (warna hijau, Operators).<br><br>Blok mana yang dipakai di modul linear1 tadi?' },
               { t: 'Buat modul <b>utama</b> yang memanggil persamaanLinear. Cocokkan dengan Tabel 2.5 buku.', layar: '<table><tr><th>a</th><th>b</th><th>x</th><th>y</th><th>f(x, y)</th></tr><tr><td>3</td><td>2</td><td>3</td><td>2</td><td>13</td></tr><tr><td>10</td><td>30</td><td>2</td><td>3</td><td>110</td></tr></table>' },
               { t: 'Isi Tabel 2.6: hitung manual dulu, lalu jalankan program. Hasilnya sama?', layar: '<table><tr><th>a</th><th>b</th><th>x</th><th>y</th><th>Manual</th><th>Program</th></tr><tr><td>20</td><td>10</td><td>3</td><td>2</td><td>…</td><td>…</td></tr><tr><td>30</td><td>15</td><td>4</td><td>3</td><td>…</td><td>…</td></tr><tr><td>40</td><td>20</td><td>5</td><td>4</td><td>…</td><td>…</td></tr></table>' },
               { t: 'Simpan dengan nama <b>IX-BK-AP-A02-I-&lt;No.Absen&gt;-&lt;Nama&gt;.sb3</b>. Tulis di jurnal: apa bedanya modul linear1 dan persamaanLinear?', layar: 'Selesai lebih cepat? Buat modul ketiga, misalnya <b>kelilingPersegi</b> dengan satu parameter s.' }],
             uji: { param: [{ n: 'a', v: 20, min: 0, max: 50 }, { n: 'b', v: 10, min: 0, max: 50 }, { n: 'x', v: 3, min: 0, max: 10 }, { n: 'y', v: 2, min: 0, max: 10 }], hitung: v => v[0] * v[2] + v[1] * v[3], label: (v, h) => `${h}` },
             a: 'Tabel 2.6: 80, 165, dan 280. Modul utama tetap menjadi titik awal program.' }],
    catatan: LAB_CAT + ' Sesuai Aktivitas A02 dan Tabel 2.5 sampai 2.6 buku. Buku sengaja tidak memberi gambar blok; tahan diri untuk tidak menunjukkan jawabannya. Beri pertanyaan seperti: blok apa yang kamu pakai untuk perkalian?' },

  { tipe: 'ingat', id: 'tiket2', waktu: 5, n: 'Tiket', p: 2, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP1', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'Berapa hasil persamaanLinear (3) (2) (3) (2) untuk f = ax + by?', j: '13' }, { t: 'Berapa banyak parameter pada modul persamaanLinear?', j: 'Empat (a, b, x, y)' }, { t: 'Apa keuntungan memakai parameter?', j: 'Satu modul bisa dipakai untuk nilai yang berbeda-beda' }], catatan: TIKET_CAT },

  /* ===== PERTEMUAN 3 (LAB, BLOCKLY): FUNCTION DAN PROCEDURE ===== */
  { tipe: 'ingat', id: 'ingat3', waktu: 5, n: 'Ingat', p: 3, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP1'],
    soal: [{ t: 'Apa yang dimaksud parameter?', j: 'Isian yang diterima modul saat dipanggil' }, { t: 'Berapa hasil persamaanLinear (20) (10) (3) (2)?', j: '80' }, { t: 'Luas lingkaran dengan r = 10 dan π = 3,14?', j: '314' }, { t: 'Soal lama: pada tree, simpul paling atas disebut apa?', j: 'Akar (root)' }],
    catatan: 'Nomor 1 dan 2 mengulang pertemuan 2. Nomor 3 menyiapkan aktivitas A03. Nomor 4 mengulang materi tree.' },

  { tipe: 'cerita', id: 'cerita3', waktu: 6, n: 'Niteni', p: 3, label: 'Dunia nyata', judul: 'Ibu dan Anto', adegan: adeganPercakapan, detik: 60,
    kisah: ['Ibu bertanya kepada Anto berapa uang kembalian belanjanya. Anto menghitung lalu menjawab.', 'Di lain waktu, Ibu menyuruh Anto menyapu halaman. Anto langsung menyapu tanpa melaporkan apa pun.', 'Dua percakapan itu mirip dua jenis modul program.'],
    tanya: '<b>Apa bedanya kedua percakapan itu?</b> Percakapan mana yang menghasilkan jawaban untuk Ibu?',
    catatan: 'Buku memakai contoh Anto menghitung apel dan mencuci apel (Gambar 2.6 dan 2.7). Percakapan 1 ada jawaban yang dikembalikan, seperti function. Percakapan 2 hanya menjalankan perintah, seperti procedure.' },

  { tipe: 'konsep', id: 'konsep3', waktu: 8, n: 'Niteni', p: 3, label: 'Konsep', judul: 'Function dan procedure',
    tab: [{ n: 'Function', h: '<p>Modul yang punya <b>return statement</b>: setelah bekerja, ia <b>mengembalikan nilai</b> kepada modul yang memanggilnya. Contoh: <b>luasLingkaran(r)</b> mengembalikan 3,14 × r × r.</p>' },
          { n: 'Procedure', h: '<p>Modul <b>tanpa return statement</b>: hanya menjalankan perintah di dalamnya, tidak mengembalikan nilai. Contoh: <b>tampil</b> menuliskan hasil ke layar, lalu kendali kembali ke pemanggilnya.</p>' },
          { n: 'Di Blockly', h: '<ol><li>Buka menu <b>Functions</b>.</li><li>Blok <b>paling atas</b> (tanpa return) untuk procedure.</li><li>Blok <b>kedua</b> (ada return) untuk function.</li><li>Klik ikon roda gigi untuk menambah input (parameter).</li></ol>' },
          { n: 'Mengapa Blockly?', h: '<p>Di Scratch, My Blocks tidak punya return statement, jadi function tidak bisa dipelajari utuh. Karena itu buku memakai Blockly untuk function dan procedure.</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Menu bernama Functions, jadi semua isinya function.</b> Blok paling atas di menu itu justru procedure.</li><li><b>Procedure tidak menghasilkan apa-apa.</b> Procedure bisa menampilkan ke layar, tetapi tidak mengembalikan nilai.</li><li><b>Function harus menampilkan hasilnya.</b> Function cukup mengembalikan; yang menampilkan bisa modul lain.</li></ul>' }],
    catatan: 'Sesuai uraian buku sebelum Aktivitas A03. Istilah function dan procedure memang tidak diterjemahkan di buku.' },

  { tipe: 'pilah', id: 'eks3', waktu: 8, n: 'Nirokke', p: 3, label: 'Aktivitas', judul: 'Function atau procedure?',
    soal: [{ n: 'Enam modul', salah: 'Perhatikan apakah modul ini mengirim nilai kembali.', tanya: 'Ketuk kartu, baca, lalu pilih jenisnya. Kuncinya satu pertanyaan: <b>adakah nilai yang dikembalikan?</b>', a: 'Ada nilai yang dikembalikan kepada pemanggil: function. Hanya menjalankan perintah: procedure, walaupun ia menampilkan sesuatu ke layar.',
             pilihan: [['function', 'Function (ada return)'], ['procedure', 'Procedure (tanpa return)']],
             kartu: [{ t: 'Ibu bertanya, "Berapa apel di meja?" Anto menghitung lalu menjawab, "Tujuh, Bu."', jawab: 'function', alasan: 'Ada jawaban yang dikembalikan kepada Ibu.' },
                     { t: 'Ibu menyuruh Anto mencuci apel. Anto mencuci lalu meletakkan apel di meja tanpa melapor.', jawab: 'procedure', alasan: 'Perintah dikerjakan, tetapi tidak ada jawaban yang dikembalikan.', salah: 'Anto tidak mengembalikan jawaban apa pun kepada Ibu.' },
                     { t: 'Modul <b>luasPersegi(s)</b> menghitung s × s, lalu <b>return</b> hasilnya.', jawab: 'function', alasan: 'Ada return yang mengirim hasil ke pemanggil.' },
                     { t: 'Modul <b>tampil</b> menuliskan "Luas lingkaran 78.5" ke layar.', jawab: 'procedure', alasan: 'Menampilkan ke layar bukan mengembalikan nilai.', salah: 'Menulis ke layar tidak sama dengan mengembalikan nilai kepada pemanggil.' },
                     { t: 'Modul <b>utama</b> memanggil tampil, lalu selesai.', jawab: 'procedure', alasan: 'Modul utama tidak mengembalikan nilai.', salah: 'Modul utama tidak mengirim nilai ke modul lain.' },
                     { t: 'Modul <b>hitungVolume(r, t)</b> memanggil luasLingkaran(r), mengalikannya dengan t, lalu <b>return</b> hasilnya.', jawab: 'function', alasan: 'Ia mengembalikan volume kepada pemanggilnya.' }] }],
    catatan: 'Kartu 1 dan 2 dari buku (Anto dan Ibu). Kartu 4 menguji salah kaprah: menampilkan ke layar tidak sama dengan mengembalikan nilai.' },

  { tipe: 'praktik', id: 'lab3', waktu: 25, n: 'Nirokke', p: 3, label: 'Praktik A03', judul: 'Function luasLingkaran di Blockly',
    soal: [{ n: 'A03 Luas lingkaran', tanya: 'Ikuti langkah demi langkah di komputermu. Program ini punya tiga modul.',
             langkah: [{ t: 'Buka alat Blockly lewat tautan di buku: <b>bukupusbuk.id/s/wfpasx</b>.', layar: 'Tiga modul yang akan dibuat:<br>1. <b>function luasLingkaran</b>: menghitung luas<br>2. <b>procedure tampil</b>: menampilkan hasil<br>3. <b>procedure utama</b>: titik awal program' },
               { t: 'Menu <b>Functions</b>, pilih blok <b>kedua</b> (ada return). Ganti nama menjadi <b>luasLingkaran</b>, lalu lewat ikon roda gigi tambahkan input <b>r</b>.', tumpukan: [{ nama: 'l', label: 'function luasLingkaran', x: 20, y: 60, inden: true, baris: ['fn:to luasLingkaran with: r', 'ret:return {…}'] }] },
               { t: 'Isi function: simpan 3.14 × r × r ke variabel <b>luas</b>, lalu pasang <b>luas</b> di bagian return.', tumpukan: [{ nama: 'l', label: 'function luasLingkaran', x: 20, y: 60, inden: true, baris: ['fn:to luasLingkaran with: r', 'set:set luas to {3.14 × r × r}', 'ret:return {luas}'] }] },
               { t: 'Menu Functions, pilih blok <b>paling atas</b> (tanpa return). Beri nama <b>tampil</b>. Isinya blok <b>print</b> berisi panggilan luasLingkaran dengan r = 5.', tumpukan: T_LUAS(5).slice(1) },
               { t: 'Buat procedure <b>utama</b> yang memanggil tampil. Letakkan panggilan utama di layar kerja, lalu jalankan. Hasilnya <b>78.5</b>.', tumpukan: T_LUAS(5), keluar: '78.5' },
               { t: 'Isi Tabel 2.12: ganti nilai r di modul tampil menjadi 6, lalu 7. <b>Hitung manual dulu.</b>', layar: '<table><tr><th>r</th><th>Manual</th><th>Program</th><th>Sesuai?</th></tr><tr><td>6</td><td>…</td><td>…</td><td>…</td></tr><tr><td>7</td><td>…</td><td>…</td><td>…</td></tr></table>' },
               { t: 'Simpan dengan nama <b>IX-BK-AP-A03-I-&lt;No.Absen&gt;-&lt;Nama&gt;</b>. Tulis di jurnal: mengapa luasLingkaran disebut function?', layar: 'Selesai lebih cepat? Kerjakan A04: function <b>hitungVolume(r, t)</b> yang memanggil luasLingkaran. Cek: r = 10, t = 5 menghasilkan 1570.' }],
             uji: { param: [{ n: 'r', v: 6, min: 1, max: 30 }], hitung: v => 3.14 * v[0] * v[0], label: (v, h) => `${fTitik(h)} (ditulis ${f(h)})` },
             a: 'luasLingkaran function (ada return); tampil dan utama procedure. Tabel 2.12: 113,04 dan 153,86.' }],
    catatan: LAB_CAT + ' Sesuai Tabel 2.9 sampai 2.12 buku. [VERIFIKASI] Buka tautan buku bukupusbuk.id/s/wfpasx di komputer lab sebelum pelajaran dan catat nama alatnya; buku menyimpan berkas aktivitas ini dengan ekstensi .cwc. Bila tautan tidak bisa dibuka, pakai editor Blockly lain yang punya menu Functions dengan blok return.' },

  { tipe: 'penentu', id: 'penentu3', waktu: 5, n: 'Nirokke', p: 3, label: 'Penentu', judul: 'Function dan procedure', tp: ['TP2'], ulang: 'eks3',
    soal: [{ id: 'P-05', tp: 'TP2', soal: 'Modul <b>tampil</b> hanya menuliskan hasil luas ke layar dan tidak memakai return. Modul tampil termasuk …', kunci: 0, alasan: 'Tanpa return statement berarti procedure, walaupun ia menampilkan ke layar.',
             opsi: [{ t: 'procedure, karena tidak mengembalikan nilai' }, { t: 'function, karena menampilkan hasil', s: 'Menampilkan ke layar bukan mengembalikan nilai.' }, { t: 'function, karena dibuat di menu Functions', s: 'Blok paling atas di menu Functions adalah procedure.' }, { t: 'library, karena memanggil modul lain', s: 'Library adalah kumpulan modul siap pakai.' }] },
           { id: 'P-06', tp: 'TP2', soal: 'Function hitungVolume(r, t) memanggil luasLingkaran(r) = 3,14 × r × r, lalu mengembalikan luas itu × t. Hasil hitungVolume(10, 5) adalah …', kunci: 0, alasan: 'Luas alas 3,14 × 10 × 10 = 314, dikali 5 = 1570.',
             opsi: [{ t: '1570' }, { t: '314', s: 'Itu baru luas alas, belum dikali t.' }, { t: '785', s: 'r dan t tertukar: 3,14 × 5 × 5 × 10.' }, { t: '157', s: 'Itu 3,14 × 10 × 5; luas alas memakai r × r.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur3', waktu: 8, n: 'Nirokke', p: 3, label: 'Latihan bertingkat', judul: 'Lanjutkan isi gelasmu', durasi: 360, banyak: [2, 2, 1], tag: 'fungsi', soal: 'Kerjakan soal di tingkatmu. <b>Tulis dulu nilai yang dikembalikan setiap function.</b>', tugas: JALUR_TUGAS, catatan: '6 menit kerja, 2 menit mencocokkan. Murid mengerjakan di buku setelah komputer dimatikan. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket3', waktu: 5, n: 'Tiket', p: 3, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP2', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'Apa ciri modul function?', j: 'Punya return statement, mengembalikan nilai ke pemanggil' }, { t: 'Berapa nilai yang dikembalikan luasLingkaran(10) dengan π = 3,14?', j: '314' }, { t: 'Modul utama yang hanya memanggil tampil termasuk function atau procedure?', j: 'Procedure' }], catatan: TIKET_CAT },

  /* ===== PERTEMUAN 4 (LAB, BLOCKLY): LIBRARY ===== */
  { tipe: 'ingat', id: 'ingat4', waktu: 5, n: 'Ingat', p: 4, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP1', 'TP2'],
    soal: [{ t: 'Apa beda function dan procedure?', j: 'Function mengembalikan nilai (ada return); procedure tidak' }, { t: 'Luas segitiga dengan alas 10 dan tinggi 2?', j: '10' }, { t: 'Modul mana yang menjadi titik awal program?', j: 'Modul utama' }, { t: 'Soal lama: pada graph, garis penghubung dua simpul disebut apa?', j: 'Ruas (edge)' }],
    catatan: 'Nomor 1 dan 3 mengulang pertemuan 3. Nomor 2 menyiapkan aktivitas A05. Nomor 4 mengulang materi graph.' },

  { tipe: 'konsep', id: 'konsep4', waktu: 7, n: 'Niteni', p: 4, label: 'Konsep', judul: 'Library: rak modul siap pakai',
    tab: [{ n: 'Pengertian', h: '<p><b>Library</b> (pustaka) adalah kumpulan modul program yang sudah dibuat sebelumnya dan siap dipakai ulang. Seperti rak buku: modul yang sudah jadi disimpan, lalu diambil saat dibutuhkan.</p>' },
          { n: 'Gunanya', h: '<ul><li><b>Reusability</b>: kode dipakai ulang, tidak ditulis dari awal.</li><li><b>Abstraction</b>: detail yang rumit tersembunyi, kita cukup tahu cara memanggilnya.</li><li><b>Efficiency</b>: kerja lebih cepat karena modulnya sudah teruji.</li></ul>' },
          { n: 'Standar', h: '<p><b>Library standar</b> sudah tersedia di alatnya. Di Scratch: blok gerakan (move 10 steps), kontrol (repeat 10, if-then), suara, dan tampilan. Di Blockly: logika, perulangan, matematika, teks, dan variabel.</p>' },
          { n: 'Eksternal', h: '<p><b>Library eksternal</b> dibuat sendiri atau oleh orang lain, lalu dipakai ulang. Contohnya library bangun datar berisi luasPersegi, luasPersegiPanjang, luasSegitiga, dan luasLingkaran.</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Library hanya untuk pemrogram ahli.</b> Blok Scratch yang biasa kamu pakai juga library.</li><li><b>Memakai library berarti harus paham semua isinya.</b> Cukup tahu nama, parameter, dan hasilnya; itulah abstraksi.</li></ul>' }],
    catatan: 'Sesuai uraian buku bagian Library dan Gambar 2.8. Tanyakan: blok Scratch mana yang pernah kamu pakai tanpa tahu isinya?' },

  { tipe: 'jalanmodul', id: 'eks4', waktu: 7, n: 'Nirokke', p: 4, label: 'Simulasi', judul: 'Memanggil modul dari library',
    soal: [{ n: 'Library bangun datar', kx: 20, ky: 352, tumpukan: v => [
               { nama: 'utama', label: 'procedure utama', x: 10, y: 30, inden: true, baris: ['fn:to utama', 'run:tampil'] },
               { nama: 'tampil', label: 'procedure tampil', x: 10, y: 150, inden: true, baris: ['fn:to tampil', `say:print {luasPersegi (${v[0]})}`, `say:print {luasSegitiga (${v[1]}, ${v[2]})}`] },
               { nama: 'persegi', label: 'library: luasPersegi', x: 320, y: 30, inden: true, baris: ['fn:to luasPersegi with: s', 'ret:return {s × s}'] },
               { nama: 'segitiga', label: 'library: luasSegitiga', x: 320, y: 170, inden: true, baris: ['fn:to luasSegitiga with: a, t', 'ret:return {a × t / 2}'] }],
             param: [{ n: 's', v: 5, min: 1, max: 20 }, { n: 'a', v: 10, min: 1, max: 20 }, { n: 't', v: 2, min: 1, max: 20 }],
             langkah: v => [{ m: 'utama', b: 0, t: 'Program dimulai dari procedure <b>utama</b>.' }, { m: 'utama', b: 1, t: 'utama memanggil procedure <b>tampil</b>.' },
               { m: 'tampil', b: 1, t: `tampil memanggil <b>luasPersegi(${v[0]})</b> dari library.` }, { m: 'persegi', b: 1, t: `luasPersegi mengembalikan ${v[0]} × ${v[0]} = ${v[0] * v[0]} kepada tampil.` },
               { m: 'tampil', b: 2, t: `tampil mencetak ${v[0] * v[0]}, lalu memanggil <b>luasSegitiga(${v[1]}, ${v[2]})</b>.` }, { m: 'segitiga', b: 1, t: `luasSegitiga mengembalikan ${v[1]} × ${v[2]} : 2 = ${f(v[1] * v[2] / 2)}.` },
               { m: 'tampil', b: 2, t: `tampil mencetak ${f(v[1] * v[2] / 2)}. Kendali kembali ke utama, program selesai.` }],
             keluar: v => `${v[0] * v[0]}  |  ${fTitik(v[1] * v[2] / 2)}`,
             tanya: 'Dua function di kanan diambil dari library. Perhatikan <b>ke mana nilai dikembalikan</b>.',
             a: 'Function mengembalikan nilai kepada tampil; tampil yang mencetaknya. utama tidak perlu tahu rumusnya: abstraksi.' }],
    catatan: 'Sesuai Tabel 2.15 dan 2.17 buku: s = 10 menghasilkan 100; a = 5, t = 3 menghasilkan 7,5. Minta murid menebak nilai yang dikembalikan sebelum langkahnya dibuka.' },

  { tipe: 'praktik', id: 'lab4', waktu: 19, n: 'Nirokke', p: 4, label: 'Praktik A05', judul: 'Library luas bangun datar',
    soal: [{ n: 'A05 Luas bangun datar', tanya: 'Buka lagi programmu dari A03, lalu tambah modul baru.',
             langkah: [{ t: 'Isi Tabel 2.14 di buku dulu: nama setiap modul dan rumusnya.', layar: '<table><tr><th>Modul</th><th>Rumus atau tugas</th></tr><tr><td>function luasPersegi</td><td>…</td></tr><tr><td>function luasPersegiPanjang</td><td>…</td></tr><tr><td>function luasSegitiga</td><td>…</td></tr><tr><td>function luasLingkaran</td><td>3,14 × r × r</td></tr><tr><td>procedure tampil</td><td>…</td></tr><tr><td>procedure utama</td><td>…</td></tr></table>' },
               { t: 'Tambahkan function <b>luasPersegi</b> dengan input s.', tumpukan: [{ nama: 'a', label: 'function baru', x: 20, y: 60, inden: true, baris: ['fn:to luasPersegi with: s', 'ret:return {s × s}'] }] },
               { t: 'Tambahkan function <b>luasPersegiPanjang</b> (input p dan l) dan <b>luasSegitiga</b> (input a dan t).', tumpukan: [{ nama: 'a', label: 'function baru', x: 20, y: 40, inden: true, baris: ['fn:to luasPersegiPanjang with: p, l', 'ret:return {p × l}'] }, { nama: 'b', label: 'function baru', x: 20, y: 200, inden: true, baris: ['fn:to luasSegitiga with: a, t', 'ret:return {a × t / 2}'] }] },
               { t: 'Ubah procedure <b>tampil</b> agar mencetak keempat luas.', tumpukan: [{ nama: 't', label: 'procedure tampil', x: 20, y: 60, inden: true, baris: ['fn:to tampil', 'say:print {luasPersegi (10)}', 'say:print {luasPersegiPanjang (10, 2)}', 'say:print {luasSegitiga (10, 2)}', 'say:print {luasLingkaran (10)}'] }] },
               { t: 'Jalankan utama. Cocokkan dengan Tabel 2.15 sampai 2.17 buku.', tumpukan: [{ nama: 't', label: 'procedure tampil', x: 20, y: 60, inden: true, baris: ['fn:to tampil', 'say:print {luasPersegi (10)}', 'say:print {luasPersegiPanjang (10, 2)}', 'say:print {luasSegitiga (10, 2)}', 'say:print {luasLingkaran (10)}'] }], keluar: '100  20  10  314' },
               { t: 'Isi Tabel 2.18 sampai 2.20: ganti nilai di tampil, hitung manual dulu, lalu jalankan.', layar: '<table><tr><th>Bangun</th><th>Masukan</th><th>Manual</th><th>Program</th></tr><tr><td>Persegi</td><td>s = 3; s = 7</td><td>…</td><td>…</td></tr><tr><td>Persegi panjang</td><td>3 dan 7; 5 dan 4</td><td>…</td><td>…</td></tr><tr><td>Segitiga</td><td>5 dan 6; 7 dan 3</td><td>…</td><td>…</td></tr></table>' },
               { t: 'Simpan dengan nama <b>IX-BK-AP-A05-I-&lt;No.Absen&gt;-&lt;Nama&gt;</b>.', layar: 'Tulis di jurnal: modul mana yang kamu pakai ulang dari A03?' }],
             uji: { param: [{ n: 's', v: 3, min: 1, max: 20 }, { n: 'p', v: 3, min: 1, max: 20 }, { n: 'l', v: 7, min: 1, max: 20 }, { n: 'a', v: 5, min: 1, max: 20 }, { n: 't', v: 6, min: 1, max: 20 }], hitung: v => [v[0] * v[0], v[1] * v[2], v[3] * v[4] / 2], label: (v, h) => `${h[0]}, ${h[1]}, ${fTitik(h[2])}` },
             a: 'luasLingkaran dari A03 dipakai ulang: reusability. Tabel 2.18 sampai 2.20: 9, 49; 21, 20; 15, 10,5.' }],
    catatan: LAB_CAT + ' Sesuai Aktivitas A05 dan Tabel 2.14 sampai 2.20 buku. Blockly menulis desimal dengan titik, misalnya 10.5.' },

  { tipe: 'praktik', id: 'lab5', waktu: 12, n: 'Nirokke', p: 4, label: 'Praktik A06', judul: 'Menambah modul keliling ke library',
    soal: [{ n: 'A06 Tanpa panduan blok', tanya: 'Tambahkan modul keliling ke library-mu sendiri. Tidak ada gambar blok.',
             langkah: [{ t: 'Tambahkan empat function: <b>kelilingPersegi</b>, <b>kelilingPersegiPanjang</b>, <b>kelilingSegitiga</b>, dan <b>kelilingLingkaran</b>.', layar: 'Masukan: sPersegi, p, l, sSegitiga.<br>Segitiga di aktivitas ini sama sisi, jadi kelilingnya 3 × sSegitiga.' },
               { t: 'Ubah procedure tampil agar mencetak kelilingnya. Cocokkan dengan Tabel 2.21 sampai 2.23.', layar: '<table><tr><th>Bangun</th><th>Masukan</th><th>Keliling</th></tr><tr><td>Persegi</td><td>10; 5</td><td>40; 20</td></tr><tr><td>Persegi panjang</td><td>10 dan 2; 5 dan 3</td><td>24; 16</td></tr><tr><td>Segitiga sama sisi</td><td>10; 5</td><td>30; 15</td></tr></table>' },
               { t: 'Simpan dengan nama <b>IX-BK-AP-A06-I-&lt;No.Absen&gt;-&lt;Nama&gt;</b>.', layar: 'Library-mu sekarang berisi delapan function bangun datar.' }],
             uji: { param: [{ n: 'sPersegi', v: 10, min: 1, max: 20 }, { n: 'p', v: 10, min: 1, max: 20 }, { n: 'l', v: 2, min: 1, max: 20 }, { n: 'sSegitiga', v: 10, min: 1, max: 20 }], hitung: v => [4 * v[0], 2 * (v[1] + v[2]), 3 * v[3]], label: (v, h) => `${h[0]}, ${h[1]}, ${h[2]}` },
             a: 'Library bertambah tanpa mengubah modul lama, dan bisa dipakai di program lain.' }],
    catatan: LAB_CAT + ' Sesuai Aktivitas A06 dan Tabel 2.21 sampai 2.23 buku. Buku tidak memberi contoh masukan untuk keliling lingkaran; sepakati bersama, misalnya r = 10 menghasilkan 62,8 dengan π = 3,14.' },

  { tipe: 'juara', id: 'juara', waktu: 5, n: 'Nambahi', p: 4, label: 'Soal juara', judul: 'Pilih satu soal, pikirkan sampai tuntas', durasi: 240,
    aturan: 'Empat menit. Dua menit pertama tanpa petunjuk. Tulis yang sudah dicoba, termasuk yang gagal.',
    soal: [{ id: 'J-01', tp: 'TP1', judul: 'Modul yang keliru', t: 'Rafi membuat modul linear1 untuk persamaan 4x − 5 = 15, tetapi rumusnya ditulis <b>nilai x = (k3 − k2) : k1</b>. Modul utama memanggil linear1 (4) (5) (15).<br><br><b>a.</b> Berapa nilai x yang ditampilkan program Rafi?<br><b>b.</b> Berapa nilai x yang benar?<br><b>c.</b> Perbaiki rumusnya dan jelaskan mengapa cukup satu modul yang diubah.', petunjuk: ['Ganti k1, k2, k3 dengan 4, 5, 15.', 'Pindahkan −5 ke ruas kanan: x = (15 + 5) : 4.'],
             jawab: '<b>a.</b> (15 − 5) : 4 = 2,5. <b>b.</b> 5. <b>c.</b> nilai x = (k3 + k2) : k1. Semua pemanggilan memakai modul yang sama, jadi perbaikan di satu modul berlaku untuk semuanya.' },
           { id: 'J-02', tp: 'TP2', judul: 'Volume balok', t: 'Library-mu sudah punya function luasPersegiPanjang(p, l).<br><br><b>a.</b> Rancang function <b>volumeBalok(p, l, t)</b> yang memakai luasPersegiPanjang. Tulis isinya.<br><b>b.</b> Berapa hasil volumeBalok(5, 4, 3)?<br><b>c.</b> volumeBalok termasuk function atau procedure? Jelaskan.', petunjuk: ['Volume = luas alas × tinggi.', 'Luas alas balok = luasPersegiPanjang(p, l).'],
             jawab: '<b>a.</b> return luasPersegiPanjang(p, l) × t. <b>b.</b> 20 × 3 = 60. <b>c.</b> Function, karena mengembalikan nilai volume.' },
           { id: 'J-03', tp: 'TP2', judul: 'Satu rak untuk teman', t: 'Kelas IX-B ingin memakai library bangun datar buatan kelas IX-A.<br><br><b>a.</b> Apa saja yang perlu diketahui IX-B agar bisa memakai luasSegitiga tanpa membuka isinya?<br><b>b.</b> Fungsi library mana yang sedang dimanfaatkan IX-B?<br><b>c.</b> Hitung nilai yang dikembalikan luasSegitiga(12, 5).', petunjuk: ['Nama, parameter, dan hasil.', 'Reusability dan abstraction.'],
             jawab: '<b>a.</b> Nama modul, urutan parameternya (alas, tinggi), dan nilai yang dikembalikan. <b>b.</b> Reusability (dipakai ulang) dan abstraction (isinya tidak perlu dipahami). <b>c.</b> 12 × 5 : 2 = 30.' }],
    catatan: 'J-01 sejalan dengan Ayo Berpikir Kritis buku tentang memperbaiki satu modul. J-02 memakai function di dalam function seperti A04.' },

  { tipe: 'karya', id: 'karya', waktu: 7, n: 'Nambahi', p: 4, label: 'Karya', judul: 'Pilih bentuk karyamu', durasi: 300,
    soal: 'Tunjukkan pemahamanmu dengan cara yang paling kamu sukai. Kelompok 3 atau 4 santri, cukup setengah halaman buku.',
    pilihan: [
      { t: '<b>Bagan modul utama</b> dan modul yang dipanggilnya, lengkap dengan nilai yang kembali.', c: 'utama memanggil luasPersegi(6), kembali 36. utama memanggil luasSegitiga(6, 4), kembali 12.' },
      { t: '<b>Satu function baru</b> untuk library, lengkap dengan contoh hasilnya.', c: 'kelilingPersegi(s): return 4 × s. Contoh: kelilingPersegi(5) menghasilkan 20.' },
      { t: 'Jelaskan <b>beda function dan procedure</b> dengan contoh di asrama.', c: 'Function mengembalikan jawaban, seperti bertanya "jam berapa?". Procedure hanya menjalankan perintah, seperti "tutup jendela".' }],
    catatan: 'Nambahi dan diferensiasi produk: kelompok memilih menggambar, menulis, atau berbicara. Kriterianya sama untuk ketiganya: benar, jelas, ada alasan. 5 menit bekerja, 2 menit bertukar karya dengan kelompok sebelah; yang memilih berbicara menyampaikannya saat bertukar. Ketuk Contoh hanya bila kelompok buntu. Karya yang belum selesai diteruskan di asrama.' },

  { tipe: 'refleksi', id: 'refleksi', waktu: 3, n: 'Tutup', p: 4, label: 'Refleksi', judul: 'Sekarang, seberapa penuh gelasmu?',
    tujuan: [{ t: 'Aku bisa membuat modul berparameter dan memanggilnya dari modul utama.', ulang: 'eks1' }, { t: 'Aku bisa membedakan function dan procedure.', ulang: 'eks3' }, { t: 'Aku bisa menyusun dan memakai library modul.', ulang: 'eks4' }],
    tiket: 'Jelaskan kepada temanmu: <b>mengapa program besar sebaiknya dipecah menjadi modul-modul?</b>',
    contoh: 'Setiap modul punya satu tugas, jadi lebih mudah dibuat, diperiksa, dan diperbaiki. Modul yang sudah jadi bisa dipakai ulang di program lain.',
    catatan: 'Sesuai Ayo, Refleksi setelah Aktivitas A06. Penilaian diri 1 menit, penjelasan berpasangan 2 menit.' },

  { tipe: 'ingat', id: 'tiket4', waktu: 4, n: 'Tutup', p: 4, label: 'Tiket keluar', judul: 'Tiga soal penutup', hitung: true, tp: 'TP2', durasi: 180, ajakan: 'Kerjakan sendiri di selembar kertas. Hasilnya menentukan bagian yang diulang sebelum materi berikutnya.',
    soal: [{ t: 'Apa yang dimaksud library dalam pemrograman?', j: 'Kumpulan modul siap pakai yang bisa dipakai ulang' }, { t: 'Berapa nilai yang dikembalikan luasSegitiga(8, 5)?', j: '20' }, { t: 'Sebutkan satu fungsi library.', j: 'Reusability, abstraction, atau efficiency' }],
    catatan: TIKET_CAT },

  { tipe: 'rekap', waktu: 1, n: 'Tutup', p: 4, label: 'Rekap', judul: 'Hasil belajarmu di materi ini', catatan: 'Tutup dengan rekap. Tandai "Materi ini sudah selesai" saat mengakhiri pertemuan. Materi berikutnya di buku: Bab II bagian B, pemrograman visual blok dan tekstual.' },

  /* ===== TAMBAHAN ===== */
  { tipe: 'kuis', id: 'kuis', waktu: 0, n: 'Tambahan', p: 0, label: 'Kuis', judul: 'Cek pemahamanmu', jumlah: { 1: 2, 2: 2, 3: 1 }, catatan: 'Lima soal acak dari seluruh materi, jadi dipakai sesudah pertemuan 4.' },
  { tipe: 'latihan', id: 'latihan', waktu: 0, n: 'Tambahan', p: 0, label: 'Latihan tambahan', judul: 'Soal selalu baru', levelNama: ['Satu langkah', 'Dua langkah', 'Bernalar'], catatan: 'Soal dibuat acak dengan angka berbeda dari seluruh materi.' }
];

/* BANK SOAL. tag: modul, fungsi. Jawaban berupa bilangan bulat positif. */
const beda = (o, ulang) => new Set([o.jawab, ...o.salah.map(s => s[0])]).size === o.salah.length + 1 && o.salah.every(s => Number.isInteger(s[0]) && s[0] > 0) && Number.isInteger(o.jawab) && o.jawab > 0 ? o : ulang();
const BANK = [
  { id: 'L1-M1', tag: 'modul', level: 1, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan keluaran modul linear1 untuk parameter tertentu', gen() { const k1 = R(2, 6), x = R(2, 12), k2 = R(1, 10), k3 = k1 * x - k2; if (k3 <= k2) return this.gen(); const kurang = (k3 - k2) % k1 ? k3 - k2 : (k3 - k2) / k1;
    return beda({ soal: `Modul linear1 menghitung nilai x = (k3 + k2) : k1. Modul utama memanggil linear1 (${k1}) (${k2}) (${k3}). Berapa nilai x yang ditampilkan?`, jawab: x, label: '', salah: [[kurang, 'Pembilangnya k3 + k2, bukan k3 − k2.'], [k3 + k2, 'Hasil k3 + k2 belum dibagi k1.'], [k1 + k2 + k3, 'Itu menjumlahkan semua parameter.']], petunjuk: [`k1 = ${k1}, k2 = ${k2}, k3 = ${k3}.`, `Hitung (${k3} + ${k2}) dulu, lalu bagi ${k1}.`], langkah: [`(${k3} + ${k2}) : ${k1}`, `${k3 + k2} : ${k1} = ${x}`] }, () => this.gen()); } },
  { id: 'L2-M1', tag: 'modul', level: 2, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan keluaran modul persamaanLinear dengan empat parameter', gen() { const a = R(2, 12), b = R(2, 12), x = R(2, 9), y = R(2, 9), jw = a * x + b * y;
    return beda({ soal: `Modul persamaanLinear menghitung f = a × x + b × y. Modul utama memanggil persamaanLinear (${a}) (${b}) (${x}) (${y}) dengan urutan a, b, x, y. Berapa hasilnya?`, jawab: jw, label: '', salah: [[a + b + x + y, 'Itu menjumlahkan semua parameter.'], [a * x, 'Bagian b × y belum ditambahkan.'], [a * b + x * y, 'Pasangannya a dengan x dan b dengan y.']], petunjuk: [`a = ${a}, b = ${b}, x = ${x}, y = ${y}.`, `Hitung ${a} × ${x} dan ${b} × ${y}, lalu jumlahkan.`], langkah: [`${a} × ${x} = ${a * x}`, `${b} × ${y} = ${b * y}`, `${a * x} + ${b * y} = ${jw}`] }, () => this.gen()); } },
  { id: 'L3-M1', tag: 'modul', level: 3, tp: 'TP1', kognitif: 'C4', tipe: 'gen', indikator: 'Menelusuri pemanggilan modul bersarang', gen() { const p = R(2, 9), q = R(2, 9), r = R(2, 6), jw = (p + q) * r;
    return beda({ soal: `Modul tambah(a, b) menghasilkan a + b. Modul kali(a, b) menghasilkan a × b. Modul utama menampilkan kali(tambah(${p}, ${q}), ${r}). Berapa yang ditampilkan?`, jawab: jw, label: '', salah: [[p + q * r, 'tambah dijalankan dulu karena berada di dalam kali.'], [p + q + r, 'Modul kali belum dijalankan.'], [p * q + r, 'Urutan pemanggilannya tertukar.']], petunjuk: ['Jalankan modul yang paling dalam lebih dulu.', `tambah(${p}, ${q}) = ${p + q}.`], langkah: [`tambah(${p}, ${q}) = ${p + q}`, `kali(${p + q}, ${r}) = ${jw}`] }, () => this.gen()); } },

  { id: 'L1-F1', tag: 'fungsi', level: 1, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan nilai yang dikembalikan function luasPersegi', gen() { const s = R(3, 15), jw = s * s;
    return beda({ soal: `Function luasPersegi(s) mengembalikan s × s. Berapa nilai yang dikembalikan luasPersegi(${s})?`, jawab: jw, label: '', salah: [[4 * s, 'Itu keliling persegi.'], [2 * s, 'Luas persegi s × s, bukan s × 2.'], [s, 'Nilai s belum dikalikan.']], petunjuk: ['Ganti s dengan nilainya.', `${s} × ${s} = ?`], langkah: [`${s} × ${s} = ${jw}`] }, () => this.gen()); } },
  { id: 'L2-F1', tag: 'fungsi', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan nilai yang dikembalikan function luasSegitiga', gen() { const a = R(3, 20), t = R(2, 16); if ((a * t) % 2) return this.gen(); const jw = a * t / 2;
    return beda({ soal: `Function luasSegitiga(a, t) mengembalikan a × t : 2. Berapa nilai yang dikembalikan luasSegitiga(${a}, ${t})?`, jawab: jw, label: '', salah: [[a * t, 'Hasil a × t belum dibagi 2.'], [a * t * 2, 'Dibagi 2, bukan dikali 2.'], [a + t, 'Alas dan tinggi dikalikan, bukan dijumlah.']], petunjuk: [`a = ${a}, t = ${t}.`, `${a} × ${t} = ${a * t}, lalu bagi 2.`], langkah: [`${a} × ${t} = ${a * t}`, `${a * t} : 2 = ${jw}`] }, () => this.gen()); } },
  { id: 'L3-F1', tag: 'fungsi', level: 3, tp: 'TP2', kognitif: 'C4', tipe: 'gen', indikator: 'Menggabungkan nilai dari beberapa function library', gen() { const p = R(3, 12), l = R(2, 9), s = R(2, 9), jw = p * l + s * s;
    return beda({ soal: `Library berisi luasPersegiPanjang(p, l) = p × l dan luasPersegi(s) = s × s. Procedure tampil mencetak luasPersegiPanjang(${p}, ${l}) + luasPersegi(${s}). Berapa yang dicetak?`, jawab: jw, label: '', salah: [[p * l, 'Nilai luasPersegi belum ditambahkan.'], [p * l + 2 * s, 'Luas persegi s × s, bukan s × 2.'], [2 * (p + l) + 4 * s, 'Itu jumlah kelilingnya.']], petunjuk: ['Hitung nilai yang dikembalikan setiap function dulu.', `luasPersegiPanjang(${p}, ${l}) = ${p * l}.`], langkah: [`${p} × ${l} = ${p * l}`, `${s} × ${s} = ${s * s}`, `${p * l} + ${s * s} = ${jw}`] }, () => this.gen()); } },

  { id: 'L1-01', level: 1, tp: 'TP1', kognitif: 'C1', tipe: 'pg', indikator: 'Mengenali pengertian modul program', soal: 'Bagian program yang dibuat terpisah untuk satu tugas dan bisa dipanggil berulang kali disebut …', opsi: ['modul program', 'variabel', 'parameter', 'perulangan'], kunci: 0, pembahasan: 'Modul program bisa dipanggil berulang kali tanpa menulis ulang kodenya.' },
  { id: 'L1-02', level: 1, tp: 'TP2', kognitif: 'C1', tipe: 'bs', indikator: 'Mengenali ciri function', soal: 'Function adalah modul yang punya return statement sehingga mengembalikan nilai kepada pemanggilnya.', kunci: true, pembahasan: 'Ada return berarti function; tanpa return berarti procedure.' },
  { id: 'L1-03', level: 1, tp: 'TP1', kognitif: 'C1', tipe: 'pg', indikator: 'Mengenali menu pembuat modul di Scratch', soal: 'Di Scratch, modul program dibuat lewat menu …', opsi: ['My Blocks, lalu Make a Block', 'Variables, lalu Make a Variable', 'Control, lalu repeat', 'Looks, lalu say'], kunci: 0, pembahasan: 'Modul dibuat di My Blocks dengan Make a Block.' },
  { id: 'L2-01', level: 2, tp: 'TP1', kognitif: 'C2', tipe: 'pg', indikator: 'Memahami peran parameter', soal: 'Modul linear1 dipanggil dua kali dengan nilai berbeda dan menghasilkan dua jawaban berbeda. Hal ini terjadi karena modul itu memakai …', opsi: ['parameter', 'return statement', 'library standar', 'nama file berbeda'], kunci: 0, pembahasan: 'Parameter menerima nilai yang berbeda setiap kali modul dipanggil.' },
  { id: 'L2-02', level: 2, tp: 'TP2', kognitif: 'C2', tipe: 'bs', indikator: 'Memahami ciri procedure', soal: 'Procedure harus selalu mengembalikan nilai kepada modul yang memanggilnya.', kunci: false, pembahasan: 'Procedure tidak punya return statement, jadi tidak mengembalikan nilai.' },
  { id: 'L2-03', level: 2, tp: 'TP2', kognitif: 'C2', tipe: 'pg', indikator: 'Memahami pengertian library', soal: 'Blok move 10 steps dan repeat 10 di Scratch termasuk contoh …', opsi: ['library standar', 'library eksternal buatan sendiri', 'procedure utama', 'parameter modul'], kunci: 0, pembahasan: 'Blok bawaan Scratch adalah bagian library standar.' },
  { id: 'L3-01', level: 3, tp: 'TP2', kognitif: 'C4', tipe: 'pg', indikator: 'Memilih jenis modul yang tepat', soal: 'Sebuah modul hanya bertugas menuliskan hasil luas keempat bangun datar ke layar. Jenis modul yang paling tepat adalah …', opsi: ['procedure, karena tidak perlu mengembalikan nilai', 'function, karena hasilnya berupa angka', 'function, karena memanggil function lain', 'library standar, karena isinya banyak'], kunci: 0, pembahasan: 'Tugasnya menampilkan, bukan mengembalikan nilai, jadi procedure.' },
  { id: 'L3-02', level: 3, tp: 'TP2', kognitif: 'C4', tipe: 'pg', indikator: 'Menganalisis fungsi abstraksi library', soal: 'Nisa memakai luasLingkaran dari library temannya tanpa membuka isinya; ia hanya tahu nama, parameter, dan hasilnya. Fungsi library yang paling menggambarkan hal ini adalah …', opsi: ['abstraction', 'reusability saja', 'efficiency saja', 'debugging'], kunci: 0, pembahasan: 'Abstraction menyembunyikan detail logika sehingga cukup tahu cara memanggilnya.' }
];
