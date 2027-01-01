/* @file: korespondensi/isi.js. Seluruh isi materi ini. Mesinnya ada di folder mesin/. */
"use strict";
/* =====================================================================
   ===================  EDIT KONTEN DI SINI  ============================
   Isi: Korespondensi Satu-satu (Matematika, Kelas VIII, Bab 4C, pengayaan, buku siswa halaman 190 sampai 200).
   WAKTU: tiap pertemuan 2 JP x 35 menit = 70 menit, seluruhnya 2 pertemuan = 140 menit.
   Rumusan tujuan pembelajaran masih rumusan kerja: cocokkan dengan CP/ATP resmi. Nama santri dan nomor lemari adalah ilustrasi.
   ===================================================================== */
const CONFIG = {
  judul: 'Korespondensi Satu-satu', mapel: 'Matematika', kelas: 'VIII', fase: 'D',
  guru: 'Pak Hazz', sekolah: 'MTs An-Nawawi 01 Berjan', jenjang: 'mts', model: 'discovery',
  id: 'korespondensi', singkat: 'Korespondensi', pertemuan: 2, jp: 2, menitJP: 35, positif: true,
  tp: { TP1: 'Menjelaskan korespondensi satu-satu dan membedakannya dengan fungsi yang bukan korespondensi satu-satu.', TP2: 'Menentukan banyak korespondensi satu-satu antara dua himpunan dengan faktorial.' },
  kbc: { cinta: ['Cinta Diri dan Sesama Manusia', 'Cinta Ilmu'], dpl: ['Kolaborasi', 'Penalaran kritis'],
    integrasi: 'Setiap lemari punya satu pemilik: menjaga barang sendiri dan tidak memakai milik teman tanpa izin. Saat ada teman baru, kamar mencari jalan keluar bersama supaya semua mendapat tempat.',
    nilai: { t: 'Bagaimana kamarmu menyambut teman baru bila lemarinya kurang?', contoh: 'Kami bermusyawarah: berbagi rak sementara sambil meminta tambahan lemari kepada pengurus, supaya teman baru merasa diterima.' } }
};

const PENENTU_CAT = 'Pertanyaan penentu. 1 menit berpikir sendiri, angkat kartu bersama, hitung, buka jawaban. 80% ke atas: lanjut. 50 sampai 79%: murid saling menjelaskan alasan 2 menit, lalu soal lain. Di bawah 50%: tekan tombol Ulang. Yang dibahas adalah alasannya, bukan siapa yang salah. Tanpa kartu: jari 1 sampai 4.';
const TIKET_CAT = 'Tiga menit mengerjakan, dua menit mencocokkan. Minta murid yang benar 2 atau 3 soal mengangkat tangan, lalu ketik jumlahnya. Bila di bawah 80%, tujuan ini ditandai "perlu diulang" saat pertemuan diakhiri lewat Ruang guru.';
const JALUR_CAT = 'Diferensiasi proses: tujuan sama, titik mulai dan bantuannya berbeda. Dampingi dulu kelompok Mengisi. Tombol Petunjuk dan Jawaban bekerja per tingkat. Soal baru mengganti semua soal dengan angka lain.';
const JALUR_TUGAS = ['Boleh memakai petunjuk dan menggambar panah. Dua benar tanpa petunjuk? Pindah ke Menambah.', 'Tulis alasannya. Dua benar berturut-turut? Pindah ke Berbagi.', 'Selesaikan, lalu dampingi satu teman di tingkat Mengisi. Beri pertanyaan, bukan jawaban.'];
const AJAK_TIKET = 'Kerjakan sendiri di selembar kertas. Hasilnya dipakai untuk menyiapkan pertemuan berikutnya.';
const SANTRI = ['Aisya', 'Dina', 'Fitri', 'Hana', 'Laila'];
const daftarCek = (L, k) => `<div style="display:grid;gap:.55em;align-content:center;height:100%">${L.map(([p, v], i) => `<div class="kartu" style="display:flex;justify-content:space-between;gap:1em;align-items:center;padding:.5em .9em"><b style="font:800 1.25em var(--fd)">${p}</b>${i < k ? `<span class="chip" aria-pressed="${v}">${v ? 'korespondensi' : 'bukan'}</span>` : ''}</div>`).join('')}</div>`;

const SLIDES = [
  /* ===== PERTEMUAN 1: PENGERTIAN KORESPONDENSI SATU-SATU ===== */
  { tipe: 'judul', waktu: 3, n: 'Buka', p: 1, judul: 'Korespondensi Satu-satu',
    pasang: w => { adeganLemari(w).tampil(1); w.querySelector('svg').setAttribute('preserveAspectRatio', 'xMidYMid meet'); }, sub: 'Setiap santri satu lemari, setiap lemari satu pemilik. Pasangan yang rapi dari dua arah.',
    catatan: 'Materi pengayaan, dua pertemuan: pengertian korespondensi satu-satu, lalu banyaknya. Tekan Mulai jam saat pelajaran dimulai.' },

  { tipe: 'materi', id: 'tujuan', waktu: 2, n: 'Buka', p: 1, label: 'Tujuan', judul: 'Apa yang akan kamu capai di materi ini?', penanda: 'TP', poin: [CONFIG.tp.TP1, CONFIG.tp.TP2],
    catatan: 'Tujuan pembelajaran ini rumusan kerja; cocokkan dengan CP dan ATP resmi madrasah.' },

  { tipe: 'cek', id: 'cek', waktu: 7, n: 'Buka', p: 1, label: 'Cek awal', judul: 'Seberapa isi gelasmu hari ini?', gelas: 'Gelas setiap orang tidak sama penuh, dan itu wajar. Kita lihat dulu isinya, lalu kita isi bersama.',
    soal: 'Kerjakan tiga soal ini di buku, sendiri, 3 menit. Tidak dinilai.',
    butir: [{ t: '{(1, a), (2, a), (3, b)} dari {1, 2, 3} ke {a, b}. Fungsi atau bukan?', j: 'Fungsi' }, { t: 'A = {x | 2 < x < 8, x bilangan asli}. Berapa n(A)?', j: '5' }, { t: 'n(A) = 2 dan n(B) = 3. Berapa banyak fungsi dari A ke B?', j: '3² = 9' }],
    jalur: ['Memeriksa dengan diagram panah, dengan petunjuk', 'Memeriksa dari himpunan pasangan', 'Himpunan dengan notasi, lalu membantu teman'],
    catatan: 'Ketiga soal ini dari materi Fungsi dan Himpunan. Masukkan jumlah murid tiap tingkat.' },

  { tipe: 'cerita', id: 'cerita1', waktu: 6, n: 'Niteni', p: 1, label: 'Dunia nyata', judul: 'Lemari di kamar asrama', adegan: adeganLemari, detik: 60,
    kisah: ['Kamar 3 berisi lima lemari bernomor 1 sampai 5, dan lima santri.', 'Setiap santri memakai satu lemari, dan setiap lemari punya satu pemilik.', 'Besok Zahra pindah ke kamar ini, tetapi lemarinya tetap lima.'],
    tanya: '<b>Apa bedanya pembagian lemari ini dengan pembagian kamar?</b> Apa yang berubah ketika Zahra datang?',
    catatan: 'Nama dan nomor lemari ilustrasi. Arahkan ke dua arah: dari santri ke lemari, dan dari lemari ke santri. Pada kamar, satu kamar dihuni beberapa santri. Ketika Zahra datang, ada santri tanpa lemari, atau dua santri berbagi.' },

  { tipe: 'relasi', id: 'eks1', waktu: 12, n: 'Niteni', p: 1, label: 'Eksplorasi', judul: 'Rapi dari dua arah?', wajah: ['panah'], fungsi: true, kss: true,
    soal: [{ n: 'Santri dan lemari', A: SANTRI, B: ['Lemari 1', 'Lemari 2', 'Lemari 3', 'Lemari 4', 'Lemari 5'], rel: 'memakai', P: [[0, 2], [1, 0], [2, 4], [3, 1], [4, 3]], t: 'Aisya memakai lemari 3, Dina lemari 1, Fitri lemari 5, Hana lemari 2, Laila lemari 4. Buat panahnya, lalu baca kotak di bawah.', a: 'Korespondensi satu-satu: setiap santri satu lemari, setiap lemari satu pemilik.' },
           { n: 'Santri dan kamar', A: SANTRI, B: ['Kamar 1', 'Kamar 2', 'Kamar 3'], rel: 'tinggal di', P: [[0, 0], [1, 1], [2, 0], [3, 2], [4, 1]], t: 'Relasi yang sudah kita kenal: Aisya dan Fitri di Kamar 1, Dina dan Laila di Kamar 2, Hana di Kamar 3.', a: 'Fungsi, tetapi bukan korespondensi satu-satu: Kamar 1 dan Kamar 2 mendapat dua panah.' },
           { n: 'Buat sendiri', A: [1, 2, 3, 4], B: ['a', 'b', 'c', 'd'], rel: 'dipasangkan dengan', P: [[0, 1], [1, 0], [2, 3], [3, 2]], tujuan: 'kss', kss: true, t: 'Buat satu korespondensi satu-satu dari A ke B. Jawabanmu boleh berbeda dengan temanmu.', a: 'Misalnya {(1, b), (2, a), (3, d), (4, c)}. Masih banyak susunan lain.' },
           { n: 'Satu lebih', A: [1, 2, 3, 4], B: ['a', 'b', 'c', 'd', 'e'], rel: 'dipasangkan dengan', P: [[0, 0], [1, 1], [2, 2], [3, 3]], tujuan: 'kss', kss: true, mustahil: true, t: 'Anggota B sekarang lima. Coba buat korespondensi satu-satu.', a: 'Tidak mungkin. Empat anggota A hanya memberi empat panah, jadi satu anggota B pasti tidak kebagian. Syaratnya n(A) = n(B).' }],
    catatan: 'Kotak di bawah menilai panah secara langsung: fungsi atau bukan, lalu korespondensi satu-satu atau bukan. Pada soal 3 jawaban murid boleh berbeda. Biarkan soal 4 dicoba sampai murid menyadari bahwa tidak mungkin, baru tekan Lihat jawaban.' },

  { tipe: 'konsep', id: 'konsep1', waktu: 7, n: 'Niteni', p: 1, label: 'Konsep', judul: 'Apa itu korespondensi satu-satu?',
    tab: [{ n: 'Definisi', h: '<p class="lead"><b>Korespondensi satu-satu</b> dari A ke B adalah fungsi yang juga memasangkan <b>setiap anggota B</b> dengan <b>tepat satu</b> anggota A.</p><p>Setiap anggota A tepat satu panah keluar. Setiap anggota B tepat satu panah masuk. Kalau arahnya dibalik, hasilnya tetap fungsi.</p>' },
          { n: 'Tiga tingkat', h: '<p class="formula">relasi ⊃ fungsi ⊃ korespondensi satu-satu</p><p>Setiap korespondensi satu-satu adalah fungsi, dan setiap fungsi adalah relasi. Kebalikannya tidak: santri ke kamar adalah fungsi, tetapi bukan korespondensi satu-satu.</p>' },
          { n: 'n(A) = n(B)', h: '<p class="lead">Syarat yang <b>harus</b> dipenuhi, tetapi <b>belum cukup</b>.</p><p>Tanpa n(A) = n(B), korespondensi satu-satu tidak mungkin dibuat. Tetapi A = {1, 2, 3} dan B = {a, b, c} punya relasi {(1, a), (2, a), (3, b)} yang bukan korespondensi satu-satu.</p><p class="soft">Banyak anggota yang sama berarti korespondensi satu-satu <b>dapat dibuat</b>.</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Hanya memeriksa anggota A.</b> Itu cukup untuk fungsi, belum untuk korespondensi satu-satu.</li><li><b>Mengira banyak anggota yang sama sudah cukup.</b> Cara memasangkannya juga diperiksa.</li><li><b>Mengira anggotanya harus sejenis.</b> Santri dan nomor lemari berbeda jenis, tetap bisa.</li></ul>' }],
    catatan: 'Tab Tiga tingkat menjawab Ayo Berpikir Kritis di buku siswa halaman 192 sampai 193: pendapat Sulastri dan Rudi sebenarnya sejalan. Tab n(A) = n(B) menjawab Soal Latihan 4.4 nomor 3 (Subarno dan Sunardi). Catatan untuk guru: di Contoh 4.12 buku, n(P) dan n(Q) seharusnya 4, bukan 3.' },

  { tipe: 'kelompokkan', id: 'kelompok1', waktu: 6, n: 'Nirokke', p: 1, label: 'Korespondensi atau bukan?', judul: 'Korespondensi satu-satu atau bukan?', wadah: ['Korespondensi satu-satu', 'Bukan'],
    soal: 'Periksa dua arah: setiap anggota kiri tepat satu pasangan, <b>dan</b> setiap anggota kanan tepat satu pasangan.',
    kartu: [{ t: 'Setiap santri → nomor induknya', w: 0, a: 'Tidak ada dua santri dengan nomor induk yang sama, dan setiap nomor induk punya satu pemilik.' }, { t: 'Setiap santri → kamarnya', w: 1, a: 'Satu kamar dihuni beberapa santri.' }, { t: '{1, 2, 3} → dua kalinya di {2, 4, 6}', w: 0, a: '1 → 2, 2 → 4, 3 → 6. Setiap anggota kanan tepat satu panah.' }, { t: '{−1, 0, 1} → kuadratnya di {0, 1}', w: 1, a: '−1 dan 1 sama-sama ke 1.' }, { t: 'Setiap hari → hari sesudahnya', w: 0, a: 'Senin ke Selasa, sampai Minggu ke Senin. Setiap hari tepat sekali menjadi "hari sesudahnya".' }, { t: 'Setiap nomor absen → santri pemilik nomor itu', w: 0, a: 'Satu nomor satu santri, satu santri satu nomor.' }, { t: 'Setiap santri → ayah kandungnya', w: 1, a: 'Kakak beradik punya ayah yang sama.' }, { t: '{1, 2, 3, 4} → huruf {a, b, c}', w: 1, a: 'Empat anggota tidak bisa dipasangkan satu-satu dengan tiga huruf.' }],
    catatan: 'Tangan kanan untuk korespondensi, tangan kiri untuk bukan.' },

  { tipe: 'langkah', id: 'contoh1', waktu: 8, n: 'Nirokke', p: 1, label: 'Contoh', judul: 'Memeriksa himpunan pasangan berurutan',
    soal: 'Manakah yang termasuk korespondensi satu-satu? Periksa anggota pertama, lalu anggota kedua setiap pasangan.',
    langkah: [['{(1, 1), (2, 2), (3, 3)}', 'Setiap bilangan muncul tepat sekali di depan dan tepat sekali di belakang. Korespondensi satu-satu.'], ['{(1, p), (2, q), (3, p)}', 'Fungsi, tetapi p dipakai dua kali. Bukan korespondensi satu-satu.'], ['{(5, 6), (6, 7), (7, 5)}', '5, 6, dan 7 masing-masing muncul sekali di depan dan sekali di belakang. Korespondensi satu-satu.'], ['{(a, x), (b, z), (a, y)}', 'a punya dua pasangan, jadi bukan fungsi. Pasti bukan korespondensi satu-satu.']],
    gambar: k => daftarCek([['{(1, 1), (2, 2), (3, 3)}', true], ['{(1, p), (2, q), (3, p)}', false], ['{(5, 6), (6, 7), (7, 5)}', true], ['{(a, x), (b, z), (a, y)}', false]], k),
    catatan: 'Soal Latihan 4.4 nomor 2 di buku siswa halaman 198. Sebelum tiap langkah dibuka, minta kelas menebak dengan tangan kanan atau kiri.' },

  { tipe: 'penentu', id: 'penentu1', waktu: 5, n: 'Nirokke', p: 1, label: 'Penentu', judul: 'Yang mana korespondensi satu-satu?', tp: ['TP1'], ulang: 'eks1',
    soal: [{ id: 'P-01', tp: 'TP1', soal: 'Relasi dari A = {1, 2, 3} ke B = {a, b, c}. Mana yang korespondensi satu-satu?', kunci: 0, alasan: 'Setiap anggota A tepat satu pasangan, dan a, b, c masing-masing tepat sekali menjadi pasangan.',
             opsi: [{ t: '{(1, b), (2, c), (3, a)}' }, { t: '{(1, a), (2, a), (3, c)}', s: 'Sudah fungsi, tetapi a mendapat dua panah dan b tidak mendapat panah.' }, { t: '{(1, a), (1, b), (2, c), (3, c)}', s: '1 punya dua pasangan, jadi bukan fungsi.' }, { t: '{(1, a), (2, b)}', s: '3 belum punya pasangan.' }] },
           { id: 'P-02', tp: 'TP1', soal: 'A = {1, 2, 3, 4} dan B = {p, q, r, s}. Pernyataan yang benar adalah …', kunci: 0, alasan: 'Banyak anggotanya sama, jadi korespondensi satu-satu dapat dibuat. Tetapi tidak setiap relasinya korespondensi satu-satu.',
             opsi: [{ t: 'ada relasi dari A ke B yang merupakan korespondensi satu-satu' }, { t: 'setiap relasi dari A ke B pasti korespondensi satu-satu', s: 'n(A) = n(B) baru syarat. {(1, p), (2, p), (3, q), (4, r)} bukan korespondensi satu-satu.' }, { t: 'tidak ada korespondensi satu-satu karena anggotanya berbeda jenis', s: 'Jenis anggota tidak penting. Santri dan nomor lemari juga berbeda jenis.' }, { t: 'korespondensi satu-satu hanya ada bila A dan B sama', s: 'Santri dan nomor induk adalah dua himpunan yang berbeda.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur1', waktu: 9, n: 'Nirokke', p: 1, label: 'Latihan bertingkat', judul: 'Isi gelasmu dari tempatmu sekarang', durasi: 420, banyak: [2, 2, 1], tag: 'kss', soal: 'Kerjakan soal di tingkatmu. <b>Gambar panahnya</b> bila perlu.', tugas: JALUR_TUGAS, catatan: '7 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket1', waktu: 5, n: 'Tiket', p: 1, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP1', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: '{(1, b), (2, c), (3, a)} dari {1, 2, 3} ke {a, b, c}. Korespondensi satu-satu atau bukan?', j: 'Korespondensi satu-satu' }, { t: 'Mengapa {(1, a), (2, a), (3, c)} dari {1, 2, 3} ke {a, b, c} bukan korespondensi satu-satu?', j: 'a mendapat dua panah dan b tidak mendapat panah.' }, { t: 'C = {bilangan genap kurang dari 10} dan D = {bilangan prima kurang dari 10}. Mungkinkah dibuat korespondensi satu-satu dari C ke D?', j: 'Mungkin, karena n(C) = n(D) = 4.' }], catatan: TIKET_CAT },

  /* ===== PERTEMUAN 2: BANYAK KORESPONDENSI SATU-SATU ===== */
  { tipe: 'ingat', id: 'ingat2', waktu: 5, n: 'Ingat', p: 2, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP1'],
    soal: [{ t: 'Apa dua syarat korespondensi satu-satu dari A ke B?', j: 'Setiap anggota A tepat satu pasangan, dan setiap anggota B tepat satu pasangan.' }, { t: 'A = {a, e, i, o, u} dan B = {1, 2, 3, 4}. Mungkinkah dibuat korespondensi satu-satu?', j: 'Tidak, karena n(A) = 5 dan n(B) = 4.' }, { t: 'Hitung 4 × 3 × 2 × 1.', j: '24' }, { t: 'Soal lama: n(A) = 3 dan n(B) = 3. Berapa banyak fungsi dari A ke B?', j: '3³ = 27' }],
    catatan: 'Nomor 3 dan 4 menyiapkan perbandingan banyak fungsi dan banyak korespondensi.' },

  { tipe: 'relasi', id: 'eks2', waktu: 11, n: 'Niteni', p: 2, label: 'Eksplorasi', judul: 'Ada berapa korespondensi satu-satu?', wajah: ['panah'], fungsi: true,
    soal: [{ n: '{p, q} ke {1, 2}', A: ['p', 'q'], B: [1, 2], rel: 'k', P: [], koleksi: true, kss: true, t: 'Buat satu korespondensi satu-satu, tekan Periksa untuk menyimpannya, lalu cari yang lain.', a: 'Ada 2: p bisa ke 1 atau ke 2, lalu q mendapat sisanya.' },
           { n: '{p, q, r} ke {1, 2, 3}', A: ['p', 'q', 'r'], B: [1, 2, 3], rel: 'k', P: [], koleksi: true, kss: true, t: 'Tebak dulu: lebih dari 6 atau kurang? Lalu cari semuanya.', a: 'Ada 6 = 3 × 2 × 1: p punya 3 pilihan, q tinggal 2, r tinggal 1.' }],
    catatan: 'Panah yang belum korespondensi satu-satu tidak disimpan. Bagi kelas dalam kelompok untuk soal 2. Sesudah keduanya selesai, tanyakan: berapa untuk 4 anggota? Tuliskan pola 1, 2, 6, ... di papan seperti Tabel 4.9 buku siswa halaman 195.' },

  { tipe: 'konsep', id: 'konsep2', waktu: 6, n: 'Niteni', p: 2, label: 'Konsep', judul: 'Menghitung banyak korespondensi satu-satu',
    tab: [{ n: 'Faktorial', h: '<p class="lead">Bila n(A) = n(B) = n, banyak korespondensi satu-satu dari A ke B adalah</p><p class="formula">n! = n × (n − 1) × … × 2 × 1</p><p>Dibaca "n faktorial". 1! = 1, 2! = 2, 3! = 6, 4! = 24, 5! = 120.</p>' },
          { n: 'Mengapa', h: '<p>Anggota pertama A punya n pilihan. Anggota kedua tinggal n − 1, karena satu anggota B sudah terpakai. Begitu seterusnya sampai anggota terakhir yang tinggal punya 1 pilihan.</p><p>Banyak pilihan setiap langkah dikalikan.</p>' },
          { n: 'Fungsi dan korespondensi', h: '<p>Untuk n(A) = n(B) = 3:</p><p class="formula">banyak fungsi = 3³ = 27<br>banyak korespondensi = 3! = 6</p><p>Pada fungsi, anggota B yang sudah dipilih boleh dipilih lagi. Pada korespondensi satu-satu tidak boleh.</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>n! dikira n × n.</b> 4! = 24, bukan 16.</li><li><b>Pilihannya dijumlah.</b> 4 + 3 + 2 + 1 = 10 bukan banyak korespondensi.</li><li><b>Lupa memeriksa n(A) = n(B).</b> Bila tidak sama, banyaknya 0.</li></ul>' }],
    catatan: 'Sesuai Ayo Berkomunikasi di buku siswa halaman 196.' },

  { tipe: 'langkah', id: 'contoh2', waktu: 7, n: 'Nirokke', p: 2, label: 'Contoh', judul: 'Banyak korespondensi dari himpunan dengan notasi',
    soal: 'M = {x | −3 &lt; x &lt; 4, x bilangan bulat} dan N = {x | x &lt; 7, x bilangan asli}. Tentukan banyak korespondensi satu-satu dari M ke N.',
    langkah: [['Daftar anggota M', 'M = {−2, −1, 0, 1, 2, 3}, jadi n(M) = 6.'], ['Daftar anggota N', 'N = {1, 2, 3, 4, 5, 6}, jadi n(N) = 6.'], ['Periksa syarat', 'n(M) = n(N) = 6, jadi korespondensi satu-satu dapat dibuat.'], ['Hitung', '6! = 6 × 5 × 4 × 3 × 2 × 1 = 720.']],
    gambar: k => `<div style="display:grid;gap:.6em;align-content:center;height:100%;font:800 1.7em/1.3 var(--fd);text-align:center">${k >= 1 ? '<p>M = {−2, −1, 0, 1, 2, 3}</p>' : '<p class="soft">M = { … }</p>'}${k >= 2 ? '<p>N = {1, 2, 3, 4, 5, 6}</p>' : '<p class="soft">N = { … }</p>'}${k >= 3 ? '<p style="color:var(--acc)">n(M) = n(N) = 6</p>' : ''}${k >= 4 ? '<p style="color:var(--ok)">6! = 720</p>' : ''}</div>`,
    catatan: 'Contoh 4.14 di buku siswa halaman 197. Kesalahan yang sering muncul: −3 dan 4 ikut dihitung, atau 0 terlewat.' },

  { tipe: 'lengkapi', id: 'lengkapi2', waktu: 7, n: 'Nirokke', p: 2, label: 'Lengkapi langkah', judul: 'Bantuannya makin sedikit. Langkahmu makin banyak.',
    tahap: [{ n: 'Tinggal satu', kosong: 1, soal: 'K = {a, b, c, d} dan L = {1, 2, 3, 4}. Berapa banyak korespondensi satu-satu dari K ke L?', baris: [['n(K) = n(L) = 4', 'syarat terpenuhi'], ['a: 4 pilihan, b: 3, c: 2, d: 1', 'pilihan berkurang satu'], ['4 × 3 × 2 × 1 = 24', 'dikalikan'], ['ditulis 4! = 24', 'faktorial']], tanya: 'berapa di antaranya yang memasangkan a dengan 1?' },
            { n: 'Tinggal dua', kosong: 2, soal: 'P = {huruf vokal} dan Q = {bilangan cacah antara 1 dan 7}. Berapa banyak korespondensi satu-satu dari P ke Q?', baris: [['P = {a, e, i, o, u}, n(P) = 5', 'huruf vokal'], ['Q = {2, 3, 4, 5, 6}, n(Q) = 5', '1 dan 7 tidak ikut'], ['n(P) = n(Q) = 5', 'syarat terpenuhi'], ['5! = 120', '5 × 4 × 3 × 2 × 1']], tanya: 'bagaimana bila Q = {bilangan cacah kurang dari 7}?' },
            { n: 'Sendiri', kosong: 4, soal: 'A = {faktor dari 8} dan B = {faktor dari 21}. Berapa banyak korespondensi satu-satu dari A ke B?', baris: [['A = {1, 2, 4, 8}, n(A) = 4', 'faktor 8'], ['B = {1, 3, 7, 21}, n(B) = 4', 'faktor 21'], ['n(A) = n(B) = 4', 'syarat terpenuhi'], ['4! = 24', 'banyak korespondensi']], tanya: 'faktor dari berapa yang membuat jawabannya 0?' }],
    catatan: 'Tahap 2 dan 3 dari Soal Latihan 4.4 nomor 9. Jawaban pertanyaan tahap 1: 3! = 6. Pertanyaan tahap 2: Q menjadi {0, 1, ..., 6} dengan 7 anggota, jadi banyaknya 0.' },

  { tipe: 'penentu', id: 'penentu2', waktu: 5, n: 'Nirokke', p: 2, label: 'Penentu', judul: 'Berapa banyaknya?', tp: ['TP2'], ulang: 'eks2',
    soal: [{ id: 'P-03', tp: 'TP2', soal: 'n(A) = n(B) = 4. Banyak korespondensi satu-satu dari A ke B adalah …', kunci: 0, alasan: '4! = 4 × 3 × 2 × 1 = 24.',
             opsi: [{ t: '24' }, { t: '256', s: 'Itu banyak fungsi, 4⁴. Pada korespondensi, pilihannya berkurang.' }, { t: '16', s: 'Dihitung 4 × 4. Pilihan berkurang satu setiap kali.' }, { t: '10', s: 'Dihitung 4 + 3 + 2 + 1. Pilihannya dikalikan, bukan dijumlah.' }] },
           { id: 'P-04', tp: 'TP2', soal: 'A = {a, b, c, d, e} dan B = {1, 2, 3, 4}. Banyak korespondensi satu-satu dari A ke B adalah …', kunci: 0, alasan: 'n(A) = 5 dan n(B) = 4 tidak sama, jadi tidak ada korespondensi satu-satu.',
             opsi: [{ t: '0' }, { t: '120', s: 'Itu 5!. Tetapi B hanya punya 4 anggota, jadi satu anggota A pasti tidak kebagian.' }, { t: '24', s: 'Itu 4!. Anggota kelima A tetap tidak mendapat pasangan.' }, { t: '1.024', s: 'Itu banyak fungsi dari A ke B, 4⁵.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur2', waktu: 8, n: 'Nirokke', p: 2, label: 'Latihan bertingkat', judul: 'Lanjutkan isi gelasmu', durasi: 360, banyak: [2, 2, 1], tag: 'fakt', soal: 'Kerjakan soal di tingkatmu. <b>Periksa dulu n(A) = n(B)</b>, baru hitung.', tugas: JALUR_TUGAS, catatan: '6 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'juara', id: 'juara', waktu: 6, n: 'Nambahi', p: 2, label: 'Soal juara', judul: 'Pilih satu soal, pikirkan sampai tuntas', durasi: 300,
    aturan: 'Lima menit. Tiga menit pertama tanpa petunjuk. Tulis yang sudah dicoba, termasuk yang gagal.',
    soal: [{ id: 'J-01', tp: 'TP1', judul: 'Kode tanggal produksi', t: 'Sebuah pabrik menyandikan angka dengan huruf: A B C D E F G H I J untuk 0 1 2 3 4 5 6 7 8 9. Kode CDAHBJIG berarti tanggal 23-07-1986.<br><br><b>a.</b> Tulis kode untuk 14-04-1982.<br><b>b.</b> Tanggal berapa kode CDAFCAAB?<br><b>c.</b> Mengapa sandi ini harus korespondensi satu-satu?', petunjuk: ['C = 2, D = 3, A = 0. Huruf ke-n mewakili angka n − 1.', 'Bayangkan bila dua angka memakai huruf yang sama.'],
             jawab: '<b>a.</b> BEAEBJIC. <b>b.</b> 23-05-2001. <b>c.</b> Setiap angka harus punya satu huruf dan setiap huruf hanya mewakili satu angka. Bila tidak, satu kode bisa dibaca sebagai dua tanggal.' },
           { id: 'J-02', tp: 'TP2', judul: 'Dari 720', t: 'Banyak korespondensi satu-satu dari A ke B adalah 720.<br><br><b>a.</b> Berapa n(A)?<br><b>b.</b> Berapa di antaranya yang memasangkan anggota pertama A dengan anggota pertama B?<br><b>c.</b> Berapa banyak fungsi dari A ke B? Bandingkan.', petunjuk: ['Coba 4!, 5!, 6!, dan seterusnya.', 'Bila satu pasangan sudah tetap, sisanya berapa anggota?'],
             jawab: '<b>a.</b> 6, karena 6! = 720. <b>b.</b> 5! = 120. <b>c.</b> 6⁶ = 46.656, jauh lebih banyak daripada 720.' },
           { id: 'J-03', tp: 'TP1', judul: 'Fungsi dari A ke A', t: 'A = {−2, −1, 0, 1, 2}. Periksa apakah setiap aturan berikut merupakan korespondensi satu-satu dari A ke A.<br><br><b>a.</b> f(x) = −x<br><b>b.</b> f(x) = x²<br><b>c.</b> f(x) = 2x² − 1', petunjuk: ['Hitung hasilnya untuk kelima anggota A.', 'Apakah semua hasilnya anggota A? Adakah hasil yang muncul dua kali?'],
             jawab: '<b>a.</b> Ya: −2 → 2, −1 → 1, 0 → 0, 1 → −1, 2 → −2, dan setiap anggota A tepat sekali menjadi hasil. <b>b.</b> Bukan: f(2) = 4 bukan anggota A, jadi f bukan fungsi dari A ke A. Lagi pula f(−1) = f(1). <b>c.</b> Bukan: f(2) = 7 bukan anggota A, dan f(−1) = f(1) = 1.' }],
    catatan: 'J-01 dari Soal Latihan 4.4 nomor 10 dan mengingatkan pada cerita pesan sandi di materi Fungsi. J-03 dari Soal Latihan 4.4 nomor 8. Soal yang tidak terpakai menjadi tugas asrama.' },

  { tipe: 'karya', id: 'karya', waktu: 7, n: 'Nambahi', p: 2, label: 'Karya', judul: 'Pilih bentuk karyamu', durasi: 300,
    soal: 'Tunjukkan pemahamanmu dengan cara yang paling kamu sukai. Kelompok 3 atau 4 santri, cukup setengah halaman buku.',
    pilihan: [
      { t: '<b>Diagram panah</b> korespondensi satu-satu antara empat santri dan empat lemari.', c: 'Setiap santri mempunyai satu panah dan setiap lemari menerima satu panah. Tidak ada yang tersisa.' },
      { t: '<b>Satu soal</b> banyak korespondensi satu-satu yang jawabannya 24, lengkap dengan kuncinya.', c: 'Empat santri menempati empat lemari, satu santri satu lemari. Berapa cara? Kunci: 4 × 3 × 2 × 1 = 24.' },
      { t: 'Jelaskan <b>mengapa lima santri dan empat lemari tidak bisa</b> berkorespondensi satu-satu.', c: 'Pasti ada lemari yang dipakai berdua atau santri yang tidak mendapat lemari. Banyak anggotanya harus sama.' }],
    catatan: 'Nambahi dan diferensiasi produk: kelompok memilih menggambar, menulis, atau berbicara. Kriterianya sama untuk ketiganya: benar, jelas, ada alasan. 5 menit bekerja, 2 menit bertukar karya dengan kelompok sebelah; yang memilih berbicara menyampaikannya saat bertukar. Ketuk Contoh hanya bila kelompok buntu. Karya yang belum selesai diteruskan di asrama.' },

  { tipe: 'refleksi', id: 'refleksi', waktu: 3, n: 'Tutup', p: 2, label: 'Refleksi', judul: 'Sekarang, seberapa penuh gelasmu?',
    tujuan: [{ t: 'Aku bisa memeriksa apakah sebuah relasi korespondensi satu-satu.', ulang: 'eks1' }, { t: 'Aku tahu mengapa n(A) = n(B) diperlukan, tetapi belum cukup.', ulang: 'konsep1' }, { t: 'Aku bisa menghitung banyak korespondensi satu-satu dengan faktorial.', ulang: 'eks2' }],
    tiket: 'Jelaskan kepada temanmu: <b>mengapa banyak korespondensi satu-satu lebih sedikit daripada banyak fungsi?</b>',
    contoh: 'Pada fungsi, setiap anggota A boleh memilih anggota B mana saja, juga yang sudah dipilih. Pada korespondensi satu-satu, yang sudah dipakai tidak boleh dipakai lagi, jadi pilihannya berkurang satu demi satu.',
    catatan: 'Penilaian diri 1 menit, penjelasan berpasangan 2 menit.' },

  { tipe: 'ingat', id: 'tiket2', waktu: 4, n: 'Tutup', p: 2, label: 'Tiket keluar', judul: 'Tiga soal penutup bab', hitung: true, tp: 'TP2', durasi: 180, ajakan: 'Kerjakan sendiri di selembar kertas. Ini soal penutup Bab Relasi dan Fungsi.',
    soal: [{ t: 'n(A) = n(B) = 5. Berapa banyak korespondensi satu-satu dari A ke B?', j: '5! = 120' }, { t: 'A = {faktor dari 6} dan B = {a, b, c, d}. Berapa banyak korespondensi satu-satu dari A ke B?', j: 'A = {1, 2, 3, 6}, jadi 4! = 24' }, { t: 'Mengapa tidak ada korespondensi satu-satu dari {nama bulan dalam setahun} ke {nama hari dalam seminggu}?', j: 'Banyak anggotanya 12 dan 7, tidak sama.' }],
    catatan: TIKET_CAT },

  { tipe: 'rekap', waktu: 1, n: 'Tutup', p: 2, label: 'Rekap', judul: 'Hasil belajarmu di materi ini', catatan: 'Tutup dengan rekap. Tandai "Materi ini sudah selesai" saat mengakhiri pertemuan.' },

  /* ===== TAMBAHAN ===== */
  { tipe: 'pasangkan', id: 'pasang2', waktu: 0, n: 'Tambahan', p: 0, label: 'Aktivitas', judul: 'Pasangkan dengan banyak korespondensinya', instruksi: 'Ketuk satu kartu di kiri, lalu banyak korespondensi satu-satu di kanan.',
    pasangan: [{ k: 'n(A) = n(B) = 1', r: '1' }, { k: 'n(A) = n(B) = 3', r: '6' }, { k: 'n(A) = n(B) = 4', r: '24' }, { k: 'n(A) = n(B) = 5', r: '120' }],
    catatan: 'Tanyakan: mengapa dari 4 ke 5 hasilnya naik lima kali lipat?' },

  { tipe: 'kuis', id: 'kuis', waktu: 0, n: 'Tambahan', p: 0, label: 'Kuis', judul: 'Cek pemahamanmu', jumlah: { 1: 2, 2: 2, 3: 1 }, catatan: 'Lima soal acak dari seluruh materi, jadi dipakai sesudah pertemuan 2.' },
  { tipe: 'latihan', id: 'latihan', waktu: 0, n: 'Tambahan', p: 0, label: 'Latihan tambahan', judul: 'Soal selalu baru', levelNama: ['Satu langkah', 'Dua langkah', 'Bernalar'], catatan: 'Soal dibuat acak dengan angka berbeda dari seluruh materi.' }
];

/* BANK SOAL. tag: kss (pengertian), fakt (banyak korespondensi). Bentuk butirnya dijelaskan di plsv/isi.js. */
const HRF = ['a', 'b', 'c', 'd', 'e'], rn = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i), fk = n => n <= 1 ? 1 : n * fk(n - 1);
/* Fungsi acak dari {1..n} ke {a..} yang bukan korespondensi satu-satu */
function fungsiTabrak(n) { let f, r; do { f = rn(0, n - 1).map(() => R(0, n - 1)); r = new Set(f).size; } while (r === n || r < 2); return { f, r, teks: `{${f.map((j, i) => `(${i + 1}, ${HRF[j]})`).join(', ')}}`, lebih: HRF.slice(0, n).filter((_, j) => f.filter(x => x === j).length > 1).length }; }
const FAKTOR = [[6, 4], [8, 4], [10, 4], [12, 6], [15, 4], [16, 5], [18, 6], [20, 6], [9, 3], [25, 3]], PRIMA = [[10, 4], [12, 5], [14, 6], [20, 8], [6, 3]];
const BANK = [
  { id: 'L1-G1', tag: 'kss', level: 1, tp: 'TP1', kognitif: 'C2', tipe: 'gen', indikator: 'Menemukan anggota kodomain tanpa pasangan', gen() { const n = R(4, 5), t = fungsiTabrak(n);
    return { soal: `f = ${t.teks} adalah fungsi dari A = {${rn(1, n).join(', ')}} ke B = {${HRF.slice(0, n).join(', ')}}. Banyak anggota B yang <b>tidak</b> mendapat pasangan adalah …`, jawab: n - t.r, satuan: '', label: 'banyaknya', salah: [[t.r, 'Itu anggota B yang mendapat pasangan.'], [n, 'Itu banyak anggota B.'], [t.lebih, 'Itu anggota B yang mendapat lebih dari satu pasangan.']], petunjuk: ['Lihat huruf di belakang setiap pasangan.', `Huruf mana dari ${HRF.slice(0, n).join(', ')} yang tidak muncul?`], langkah: [`Huruf yang muncul: ${[...new Set(t.f)].sort().map(j => HRF[j]).join(', ')}`, `Tidak muncul: ${n - t.r}`, 'Jadi f bukan korespondensi satu-satu'] }; } },
  { id: 'L1-G2', tag: 'kss', level: 1, tp: 'TP1', kognitif: 'C2', tipe: 'gen', indikator: 'Menentukan syarat banyak anggota', gen() { const p = R(1, 6), k = R(3, 7), q = p + k + 1;
    return { soal: `A = {x | ${p} &lt; x &lt; ${q}, x bilangan asli}. Supaya dapat dibuat korespondensi satu-satu dari A ke B, banyak anggota B harus …`, jawab: k, satuan: '', label: 'n(B)', salah: [[k + 2, `${p} dan ${q} ikut dihitung. Tanda &lt; berarti tidak ikut.`], [k + 1, 'Salah satu batas ikut dihitung.'], [q, `Itu batas atas.`]], petunjuk: [`Daftar anggota A: bilangan asli setelah ${p} dan sebelum ${q}.`, 'Korespondensi satu-satu memerlukan n(A) = n(B).'], langkah: [`A = {${rn(p + 1, q - 1).join(', ')}}`, `n(A) = ${k}, jadi n(B) = ${k}`] }; } },
  { id: 'L2-G1', tag: 'kss', level: 2, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Mengubah fungsi menjadi korespondensi satu-satu', gen() { const n = R(4, 5), t = fungsiTabrak(n);
    return { soal: `f = ${t.teks} dari A = {${rn(1, n).join(', ')}} ke B = {${HRF.slice(0, n).join(', ')}}. Paling sedikit berapa pasangan harus <b>diubah tujuannya</b> supaya f menjadi korespondensi satu-satu?`, jawab: n - t.r, satuan: '', label: 'banyak pasangan', salah: [[t.lebih, 'Itu banyak huruf yang dipakai berulang. Hitung pasangan yang harus dipindah.'], [n, 'Tidak semua pasangan perlu diubah.'], [t.r, 'Itu banyak huruf yang sudah dipakai.']], petunjuk: ['Setiap huruf yang belum dipakai harus mendapat satu panah.', 'Panah itu diambil dari huruf yang mendapat lebih dari satu.'], langkah: [`Huruf yang belum dipakai: ${n - t.r}`, `Jadi ${n - t.r} pasangan dipindah ke huruf itu`] }; } },
  { id: 'L2-G2', tag: 'kss', level: 2, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan daerah hasil untuk memeriksa korespondensi', gen() { const k = R(2, 4), A = rn(-k, k), j = k + 1;
    return { soal: `f(x) = x² dengan domain A = {${A.map(tanda).join(', ')}}. Banyak anggota daerah hasil f adalah …`, jawab: j, satuan: '', label: 'n(daerah hasil)', salah: [[2 * k + 1, 'Itu banyak anggota domain. Hasil yang sama cukup dihitung sekali.'], [k, 'Angka 0 juga hasil: 0² = 0.'], [2 * k, 'Hasil yang sama cukup dihitung sekali.']], petunjuk: ['Hitung kuadrat setiap anggota A.', `(−1)² = 1² = 1. Hasil yang sama ditulis sekali.`], langkah: [`Hasil: ${[...new Set(A.map(x => x * x))].sort((a, b) => a - b).join(', ')}`, `Banyaknya ${j}, lebih sedikit dari ${2 * k + 1}, jadi f bukan korespondensi satu-satu ke daerah hasilnya`] }; } },
  { id: 'L3-G1', tag: 'kss', level: 3, tp: 'TP1', kognitif: 'C4', tipe: 'gen', indikator: 'Menyetarakan banyak anggota dua himpunan', gen() { let a, b; do { a = P(FAKTOR); b = P(PRIMA); } while (a[1] === b[1]); const j = Math.abs(a[1] - b[1]);
    return { soal: `A = {faktor dari ${a[0]}} dan B = {bilangan prima kurang dari ${b[0]}}. Paling sedikit berapa anggota harus ditambahkan ke himpunan yang lebih kecil supaya korespondensi satu-satu dapat dibuat?`, jawab: j, satuan: '', label: 'banyak anggota', salah: [[a[1], 'Itu n(A).'], [b[1], 'Itu n(B).'], [a[1] + b[1], 'Yang dicari selisihnya.']], petunjuk: ['Daftar faktor dan bilangan prima itu satu per satu.', 'Syaratnya n(A) = n(B).'], langkah: [`n(A) = ${a[1]}`, `n(B) = ${b[1]}`, `Selisihnya ${j}`] }; } },

  { id: 'L1-G3', tag: 'fakt', level: 1, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menghitung banyak korespondensi satu-satu', gen() { const k = R(3, 6);
    return { soal: `n(A) = n(B) = ${k}. Banyak korespondensi satu-satu dari A ke B adalah …`, jawab: fk(k), satuan: '', label: 'banyaknya', salah: [[k ** k, `Itu banyak fungsi, ${k}^${k}.`], [k * k, `${k} × ${k}. Pilihan berkurang satu setiap kali.`], [k * (k + 1) / 2, 'Pilihannya dijumlah. Seharusnya dikali.']], petunjuk: [`Anggota pertama punya ${k} pilihan, kedua ${k - 1}, dan seterusnya.`, `${k}! = ${rn(1, k).reverse().join(' × ')}.`], langkah: [`${k}! = ${rn(1, k).reverse().join(' × ')} = ${fk(k)}`] }; } },
  { id: 'L1-G4', tag: 'fakt', level: 1, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan banyak anggota dari banyak korespondensi', gen() { const k = R(3, 6);
    return { soal: `Banyak korespondensi satu-satu dari A ke B adalah ${fk(k)}. Nilai n(A) adalah …`, jawab: k, satuan: '', label: 'n(A)', salah: [[k + 1, `${k + 1}! = ${fk(k + 1)}. Terlalu besar.`], [k - 1, `${k - 1}! = ${fk(k - 1)}. Terlalu kecil.`], [fk(k - 1), 'Itu hasil bagi, bukan banyak anggota.']], petunjuk: ['Hitung 3!, 4!, 5!, dan seterusnya.', `Cari n yang n! = ${fk(k)}.`], langkah: [`${k}! = ${fk(k)}`, `n(A) = ${k}`] }; } },
  { id: 'L2-G3', tag: 'fakt', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menghitung banyak korespondensi dari himpunan dengan notasi', gen() { const k = R(3, 6), p = -R(1, 3), q = p + k + 1;
    return { soal: `M = {x | ${tanda(p)} &lt; x &lt; ${q}, x bilangan bulat} dan N = {x | x &lt; ${k + 1}, x bilangan asli}. Banyak korespondensi satu-satu dari M ke N adalah …`, jawab: fk(k), satuan: '', label: 'banyaknya', salah: [[fk(k + 1), 'Satu anggota terlalu banyak. Periksa batasnya.'], [fk(k - 1), 'Satu anggota terlewat. Ingat 0 adalah bilangan bulat.'], [k ** k, 'Itu banyak fungsi.']], petunjuk: [`M berisi bilangan bulat setelah ${tanda(p)} dan sebelum ${q}, termasuk 0.`, 'Bila n(M) = n(N) = n, banyaknya n!.'], langkah: [`M = {${rn(p + 1, q - 1).map(tanda).join(', ')}}, n(M) = ${k}`, `N = {${rn(1, k).join(', ')}}, n(N) = ${k}`, `${k}! = ${fk(k)}`] }; } },
  { id: 'L2-G4', tag: 'fakt', level: 2, tp: 'TP2', kognitif: 'C4', tipe: 'gen', indikator: 'Menghitung korespondensi dengan satu pasangan tetap', gen() { const k = R(4, 6);
    return { soal: `n(A) = n(B) = ${k}. Berapa banyak korespondensi satu-satu dari A ke B yang memasangkan anggota pertama A dengan anggota pertama B?`, jawab: fk(k - 1), satuan: '', label: 'banyaknya', salah: [[fk(k), 'Itu semua korespondensi. Satu pasangan sudah tetap.'], [k - 1, 'Sisa anggota masih bisa disusun dengan banyak cara.'], [fk(k - 2), 'Hanya satu pasangan yang tetap.']], petunjuk: ['Satu pasangan sudah tetap. Berapa anggota yang masih bebas?', `Tinggal ${k - 1} anggota di A dan ${k - 1} di B.`], langkah: [`Sisa ${k - 1} anggota`, `${k - 1}! = ${fk(k - 1)}`] }; } },
  { id: 'L3-G2', tag: 'fakt', level: 3, tp: 'TP2', kognitif: 'C4', tipe: 'gen', indikator: 'Membandingkan banyak fungsi dan banyak korespondensi', gen() { const k = R(3, 4), j = k ** k - fk(k);
    return { soal: `n(A) = n(B) = ${k}. Berapa banyak fungsi dari A ke B yang <b>bukan</b> korespondensi satu-satu?`, jawab: j, satuan: '', label: 'banyaknya', salah: [[k ** k, 'Itu semua fungsi. Kurangi dengan yang korespondensi.'], [fk(k), 'Itu banyak korespondensi.'], [k ** k + fk(k), 'Yang dicari selisihnya.']], petunjuk: [`Banyak fungsi = ${k}^${k} = ${k ** k}.`, `Banyak korespondensi = ${k}! = ${fk(k)}.`], langkah: [`${k ** k} − ${fk(k)} = ${j}`] }; } },

  { id: 'L1-01', level: 1, tp: 'TP1', kognitif: 'C1', tipe: 'pg', indikator: 'Mengenali pengertian korespondensi satu-satu', soal: 'Korespondensi satu-satu dari A ke B adalah fungsi yang …', opsi: ['setiap anggota B juga mendapat tepat satu pasangan', 'setiap anggota B mendapat paling sedikit dua pasangan', 'hanya sebagian anggota A yang punya pasangan', 'anggota A dan B harus sama persis'], kunci: 0, pembahasan: 'Dua arah: setiap anggota A tepat satu, setiap anggota B tepat satu.' },
  { id: 'L1-02', level: 1, tp: 'TP1', kognitif: 'C2', tipe: 'bs', indikator: 'Menjelaskan hubungan korespondensi dan fungsi', soal: 'Setiap korespondensi satu-satu adalah fungsi.', kunci: true, pembahasan: 'Korespondensi satu-satu adalah fungsi dengan syarat tambahan pada anggota B.' },
  { id: 'L1-03', level: 1, tp: 'TP1', kognitif: 'C2', tipe: 'pg', indikator: 'Mengenali korespondensi dari himpunan pasangan', soal: 'Manakah korespondensi satu-satu dari {1, 2, 3} ke {x, y, z}?', opsi: ['{(1, z), (2, x), (3, y)}', '{(1, x), (2, x), (3, y)}', '{(1, x), (2, y)}', '{(1, x), (1, y), (2, z), (3, z)}'], kunci: 0, pembahasan: 'x, y, z masing-masing muncul tepat sekali, begitu juga 1, 2, 3.' },
  { id: 'L2-01', level: 2, tp: 'TP1', kognitif: 'C3', tipe: 'bs', indikator: 'Menganalisis syarat banyak anggota', soal: 'Setiap relasi antara dua himpunan yang banyak anggotanya sama adalah korespondensi satu-satu.', kunci: false, pembahasan: '{(1, a), (2, a), (3, b)} dari {1, 2, 3} ke {a, b, c} bukan korespondensi satu-satu.' },
  { id: 'L2-02', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'pg', indikator: 'Menghitung banyak korespondensi', soal: 'n(A) = n(B) = 5. Banyak korespondensi satu-satu dari A ke B adalah …', opsi: ['120', '25', '3.125', '15'], kunci: 0, pembahasan: '5! = 5 × 4 × 3 × 2 × 1 = 120.' },
  { id: 'L2-03', level: 2, tp: 'TP1', kognitif: 'C3', tipe: 'pg', indikator: 'Menentukan pasangan himpunan yang dapat berkorespondensi', soal: 'Dua himpunan mana yang dapat dibuat korespondensi satu-satu?', opsi: ['{bilangan genap kurang dari 10} dan {bilangan prima kurang dari 10}', '{nama bulan dalam setahun} dan {nama hari dalam seminggu}', '{a, e, i, o, u} dan {bilangan prima kurang dari 10}', '{nama hari dalam seminggu} dan {bilangan prima antara 1 dan 11}'], kunci: 0, pembahasan: '{2, 4, 6, 8} dan {2, 3, 5, 7} sama-sama punya 4 anggota.' },
  { id: 'L3-01', level: 3, tp: 'TP2', kognitif: 'C4', tipe: 'pg', indikator: 'Menghubungkan banyak korespondensi dan banyak fungsi', soal: 'Banyak korespondensi satu-satu dari A ke B adalah 24. Banyak fungsi dari A ke B adalah …', opsi: ['256', '24', '16', '64'], kunci: 0, pembahasan: '4! = 24, jadi n(A) = n(B) = 4. Banyak fungsi 4⁴ = 256.' },
  { id: 'L3-02', level: 3, tp: 'TP1', kognitif: 'C4', tipe: 'pg', indikator: 'Menganalisis fungsi dari himpunan ke dirinya sendiri', soal: 'A = {−2, −1, 0, 1, 2}. Fungsi f : A → A yang merupakan korespondensi satu-satu adalah …', opsi: ['f(x) = −x', 'f(x) = x²', 'f(x) = 2x', 'f(x) = x + 1'], kunci: 0, pembahasan: '−x memasangkan −2 dengan 2, −1 dengan 1, 0 dengan 0. Aturan lain menghasilkan bilangan di luar A atau hasil yang sama.' }
];
