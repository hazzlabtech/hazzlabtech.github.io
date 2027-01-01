/* @file: kemiringan/isi.js. Seluruh isi materi ini. Mesinnya ada di folder mesin/. */
"use strict";
/* =====================================================================
   ===================  EDIT KONTEN DI SINI  ============================
   Isi: Pengertian Kemiringan / gradien (Matematika, Kelas VIII, Bab 5B bagian awal, buku siswa halaman 223 sampai 238).
   WAKTU: tiap pertemuan 2 JP x 35 menit = 70 menit, seluruhnya 3 pertemuan = 210 menit.
   Rumusan tujuan pembelajaran masih rumusan kerja: cocokkan dengan CP/ATP resmi.
   Batas kemiringan 0,15 untuk jalur kursi roda diambil dari "Tahukah Kalian?" di buku siswa halaman 228 (aturan di Australia).
   ===================================================================== */
const CONFIG = {
  judul: 'Kemiringan Garis (Gradien)', mapel: 'Matematika', kelas: 'VIII', fase: 'D',
  guru: 'Pak Hazz', sekolah: 'MTs An-Nawawi 01 Berjan', jenjang: 'mts', model: 'discovery',
  id: 'kemiringan', singkat: 'Kemiringan', pertemuan: 3, jp: 2, menitJP: 35, positif: false,
  tp: { TP1: 'Menjelaskan kemiringan sebagai perbandingan perubahan tegak terhadap perubahan mendatar dan memakainya pada masalah sehari-hari.', TP2: 'Menentukan kemiringan garis dari grafik dan dari dua titik, termasuk garis mendatar dan garis tegak.', TP3: 'Menentukan gradien dari persamaan garis dan memakai syarat garis sejajar dan tegak lurus.' },
  kbc: { cinta: ['Cinta Diri dan Sesama Manusia', 'Cinta Ilmu'], dpl: ['Penalaran kritis', 'Kewargaan'],
    integrasi: 'Jalur landai yang tidak terlalu curam membuat tamu berkursi roda bisa masuk aula dengan aman. Matematika dipakai untuk peduli pada sesama.',
    nilai: { t: 'Di madrasah atau asrama, tempat mana yang masih sulit dilewati teman yang sakit atau tamu berkursi roda? Apa usulmu?', contoh: 'Tangga menuju aula. Usulku membuat jalur landai dengan kemiringan tidak lebih dari 0,15 dan memasang pegangan.' } }
};

const PENENTU_CAT = 'Pertanyaan penentu. 1 menit berpikir sendiri, angkat kartu bersama, hitung, buka jawaban. 80% ke atas: lanjut. 50 sampai 79%: murid saling menjelaskan alasan 2 menit, lalu soal lain. Di bawah 50%: tekan tombol Ulang. Yang dibahas adalah alasannya, bukan siapa yang salah. Tanpa kartu: jari 1 sampai 4.';
const TIKET_CAT = 'Tiga menit mengerjakan, dua menit mencocokkan. Minta murid yang benar 2 atau 3 soal mengangkat tangan, lalu ketik jumlahnya. Bila di bawah 80%, tujuan ini ditandai "perlu diulang" saat pertemuan diakhiri lewat Ruang guru.';
const JALUR_CAT = 'Diferensiasi proses: tujuan sama, titik mulai dan bantuannya berbeda. Dampingi dulu kelompok Mengisi. Tombol Petunjuk dan Jawaban bekerja per tingkat. Soal baru mengganti semua soal dengan angka lain.';
const JALUR_TUGAS = ['Boleh memakai petunjuk dan menggambar. Dua benar tanpa petunjuk? Pindah ke Menambah.', 'Tulis langkahnya ke bawah. Dua benar berturut-turut? Pindah ke Berbagi.', 'Selesaikan, lalu dampingi satu teman di tingkat Mengisi. Beri pertanyaan, bukan jawaban.'];
const AJAK_TIKET = 'Kerjakan sendiri di selembar kertas. Hasilnya dipakai untuk menyiapkan pertemuan berikutnya.';
const kr = n => n < 0 ? `(${tanda(n)})` : String(n);
const kf = (n, v, awal) => n === 0 ? '' : (awal ? (n < 0 ? '−' : '') : (n < 0 ? ' − ' : ' + ')) + (Math.abs(n) === 1 ? '' : Math.abs(n)) + v;
const ps = (a, b, c) => `${kf(a, 'x', true)}${kf(b, 'y', !a)} = ${tanda(c)}`;
const rm = (a, b) => (a === 1 ? '' : a === -1 ? '−' : tanda(a)) + 'x' + (b > 0 ? ' + ' + b : b < 0 ? ' − ' + -b : '');
const segitiga = (n, d, ket) => { const W = 460, H = 320, sc = Math.min((W - 130) / d, (H - 100) / n), x0 = 40, yb = H - 50, xr = x0 + d * sc, yt = yb - n * sc;
  return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:100%" role="img" aria-label="Segitiga kemiringan"><path d="M${x0} ${yb}H${xr}V${yt}Z" fill="var(--accw)" stroke="var(--acc)" stroke-width="4"/><text x="${(x0 + xr) / 2}" y="${yb + 30}" text-anchor="middle" style="font:800 17px var(--fd)" fill="var(--ink)">${ket[1]}</text><text x="${xr + 10}" y="${(yb + yt) / 2 + 6}" style="font:800 17px var(--fd)" fill="var(--ink)">${ket[0]}</text></svg>`; };

const SLIDES = [
  /* ===== PERTEMUAN 1: KEMIRINGAN SEBAGAI PERBANDINGAN ===== */
  { tipe: 'judul', waktu: 3, n: 'Buka', p: 1, judul: 'Kemiringan Garis (Gradien)',
    pasang: w => { adeganLandai(w).tampil(1); w.querySelector('svg').setAttribute('preserveAspectRatio', 'xMidYMid meet'); }, sub: 'Seberapa curam jalur landai ke aula? Kemiringan menjawabnya dengan satu bilangan.',
    catatan: 'Materi ini tiga pertemuan: kemiringan sebagai perbandingan, kemiringan dari grafik dan dua titik, lalu gradien dari persamaan serta garis sejajar dan tegak lurus. Tekan Mulai jam saat pelajaran dimulai.' },

  { tipe: 'materi', id: 'tujuan', waktu: 2, n: 'Buka', p: 1, label: 'Tujuan', judul: 'Apa yang akan kamu capai di materi ini?', penanda: 'TP', poin: [CONFIG.tp.TP1, CONFIG.tp.TP2, CONFIG.tp.TP3],
    catatan: 'Tujuan pembelajaran ini rumusan kerja; cocokkan dengan CP dan ATP resmi madrasah.' },

  { tipe: 'cek', id: 'cek', waktu: 7, n: 'Buka', p: 1, label: 'Cek awal', judul: 'Seberapa isi gelasmu hari ini?', gelas: 'Gelas setiap orang tidak sama penuh, dan itu wajar. Kita lihat dulu isinya, lalu kita isi bersama.',
    soal: 'Kerjakan tiga soal ini di buku, sendiri, 3 menit. Tidak dinilai.',
    butir: [{ t: 'Sederhanakan 150 : 50.', j: '3' }, { t: 'Ubah 3/20 menjadi pecahan desimal.', j: '0,15' }, { t: 'Selesaikan 0,15x = 90.', j: 'x = 600' }],
    jalur: ['Perbandingan sederhana, dengan petunjuk', 'Satuan berbeda dan desimal', 'Mencari ukuran yang belum diketahui, lalu membantu teman'],
    catatan: 'Soal 1 dan 2 tentang perbandingan dan desimal, soal 3 persamaan linear satu variabel. Masukkan jumlah murid tiap tingkat.' },

  { tipe: 'cerita', id: 'cerita1', waktu: 6, n: 'Niteni', p: 1, label: 'Dunia nyata', judul: 'Jalur landai ke aula', adegan: adeganLandai, detik: 60,
    kisah: ['Beranda aula madrasah lebih tinggi 90 cm dari halaman, dan hanya ada anak tangga.', 'Supaya tamu berkursi roda bisa masuk, direncanakan jalur landai sepanjang 7 m mendatar.', 'Jalur yang terlalu curam berbahaya. Bagaimana mengukur kecuraman jalur ini dengan satu bilangan?'],
    tanya: '<b>Bagaimana cara membandingkan kecuraman dua jalur atau dua tangga?</b> Tulis ukuran apa saja yang perlu diketahui.',
    catatan: 'Diolah dari Gambar 5.9 di buku siswa halaman 227. Arahkan ke dua ukuran: naik (tegak) dan mendatar. Belum perlu istilah kemiringan.' },

  { tipe: 'miring', id: 'eks1', waktu: 14, n: 'Niteni', p: 1, label: 'Eksplorasi', judul: 'Naik berapa, mendatar berapa?',
    soal: [{ n: 'Tangga tempat tidur', naik: 150, datar: 50, langkahNaik: 10, langkahDatar: 10, satuan: 'cm', t: 'Tangga tempat tidur susun: tinggi 150 cm, kaki tangga 50 cm dari tempat tidur. Ubah ukurannya. Kapan tangga makin curam?', a: 'Kemiringannya 150 : 50 = 3. Makin besar kemiringan, makin curam. Memperpanjang ukuran mendatar membuat tangga lebih landai.' },
           { n: 'Jalur kursi roda', naik: 90, datar: 700, langkahNaik: 10, langkahDatar: 50, satuan: 'cm', batas: [0.15, 'jalur kursi roda'], t: 'Beranda 90 cm, jalur 700 cm mendatar. Apakah memenuhi syarat? Lalu kurangi ukuran mendatarnya: berapa yang terpendek dan masih memenuhi?', a: '90 : 700 ≈ 0,13, tidak lebih dari 0,15, jadi memenuhi. Yang terpendek 600 cm, karena 90 : 600 = 0,15.' },
           { n: 'Sama curam?', naik: 2, datar: 4, langkahNaik: 1, langkahDatar: 1, satuan: 'm', t: 'Naik 2 m mendatar 4 m. Ubah menjadi naik 3 m mendatar 6 m, lalu naik 5 m mendatar 10 m. Apa yang sama?', a: 'Semua kemiringannya 1/2 = 0,5. Ukurannya berbeda, tetapi perbandingannya sama, jadi kecuramannya sama.' }],
    catatan: 'Garis putus-putus merah pada soal 2 adalah batas 0,15. Biarkan murid menebak sebelum tombol ditekan. Temuan yang diarahkan: kemiringan adalah perbandingan, bukan selisih; dua segitiga dengan perbandingan sama sama curam.' },

  { tipe: 'konsep', id: 'konsep1', waktu: 7, n: 'Niteni', p: 1, label: 'Konsep', judul: 'Apa itu kemiringan?',
    tab: [{ n: 'Definisi', h: '<p class="lead"><b>Kemiringan</b> adalah perbandingan perubahan tegak (naik) terhadap perubahan mendatar.</p><p class="formula">kemiringan = naik : mendatar</p><p>Tangga tempat tidur: 150 : 50 = 3.</p>' },
          { n: 'Makin curam', h: '<p class="lead">Makin besar kemiringan, makin curam.</p><p>Kemiringan 3 lebih curam daripada 1, dan 1 lebih curam daripada 0,15.</p><p class="soft">Jalan mendatar kemiringannya 0.</p>' },
          { n: 'Perbandingan sama', h: '<p class="lead">Naik 2 mendatar 4, naik 3 mendatar 6, dan naik 5 mendatar 10 sama curam.</p><p>Semuanya 1/2, karena yang dibandingkan adalah perbandingannya, bukan ukurannya.</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Dibalik.</b> Yang di depan adalah naik, bukan mendatar.</li><li><b>Satuan berbeda.</b> Ubah dulu ke satuan yang sama: 2 m dan 50 cm menjadi 200 cm dan 50 cm.</li><li><b>Memakai panjang sisi miring.</b> Yang dipakai ukuran mendatar.</li></ul>' }],
    catatan: 'Definisi sesuai buku siswa halaman 224. Contoh tangga dari Soal Latihan 5.2 nomor 1.' },

  { tipe: 'langkah', id: 'contoh1', waktu: 8, n: 'Nirokke', p: 1, label: 'Contoh', judul: 'Apakah jalur landai ini aman?',
    soal: 'Beranda setinggi 90 cm, jalur landai 7 m mendatar. Kemiringan jalur kursi roda paling besar 0,15. Apakah memenuhi? Berapa panjang mendatar terpendek?',
    langkah: [['Samakan satuan', '7 m = 700 cm'], ['Hitung kemiringan', runtut('m = 90 : 700 | = 9/70 | ≈ 0,13')], ['Bandingkan', '0,13 tidak lebih dari 0,15, jadi memenuhi syarat.'], ['Jalur terpendek', runtut('90 : x = 0,15 | 0,15x = 90 | x = 600') + '<br>Panjang mendatar terpendek 600 cm = 6 m.']],
    gambar: k => segitiga(90, k >= 4 ? 600 : 700, ['90 cm', k >= 4 ? '600 cm' : '700 cm']),
    catatan: 'Sesuai buku siswa halaman 227 sampai 228. Di buku, hasil 90 : 700 tertulis kurang jelas; nilainya 9/70, kira-kira 0,13.' },

  { tipe: 'benar-salah', id: 'bs1', waktu: 4, n: 'Nirokke', p: 1, label: 'Kuis cepat', judul: 'Benar atau salah?',
    pernyataan: [{ t: 'Tangga dengan kemiringan 3 lebih curam daripada tangga dengan kemiringan 1/2.', j: true, a: '3 lebih besar daripada 1/2.' }, { t: 'Kemiringan = mendatar : naik.', j: false, a: 'Kemiringan = naik : mendatar.' }, { t: 'Naik 2 m mendatar 4 m sama curam dengan naik 5 m mendatar 10 m.', j: true, a: 'Keduanya 1/2.' }, { t: 'Jalur naik 1 m mendatar 5 m memenuhi syarat kursi roda (paling besar 0,15).', j: false, a: '1 : 5 = 0,2, lebih dari 0,15.' }],
    catatan: 'Murid menjawab dulu di buku, baru ketuk jawaban.' },

  { tipe: 'penentu', id: 'penentu1', waktu: 5, n: 'Nirokke', p: 1, label: 'Penentu', judul: 'Kemiringan dan kecuraman', tp: ['TP1'], ulang: 'eks1',
    soal: [{ id: 'P-01', tp: 'TP1', soal: 'Tangga naik 120 cm dan mendatar 40 cm. Kemiringannya adalah …', kunci: 0, alasan: runtut('m = 120 : 40 = 3'),
             opsi: [{ t: '3' }, { t: '1/3', s: 'Dibalik: mendatar : naik.' }, { t: '80', s: 'Dikurangi. Kemiringan adalah perbandingan.' }, { t: '160', s: 'Dijumlah. Kemiringan adalah perbandingan.' }] },
           { id: 'P-02', tp: 'TP1', soal: 'Jalur mana yang paling curam?', kunci: 0, alasan: 'Kemiringannya 1,5, paling besar di antara keempatnya.',
             opsi: [{ t: 'naik 3 m, mendatar 2 m' }, { t: 'naik 6 m, mendatar 12 m', s: 'Angkanya besar, tetapi perbandingannya hanya 0,5.' }, { t: 'naik 2 m, mendatar 2 m', s: 'Kemiringannya 1, masih kalah dari 1,5.' }, { t: 'naik 1 m, mendatar 4 m', s: 'Kemiringannya 0,25.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur1', waktu: 9, n: 'Nirokke', p: 1, label: 'Latihan bertingkat', judul: 'Isi gelasmu dari tempatmu sekarang', durasi: 420, banyak: [2, 2, 1], tag: 'rasio', soal: 'Kerjakan soal di tingkatmu. <b>Samakan satuan dulu.</b>', tugas: JALUR_TUGAS, catatan: '7 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket1', waktu: 5, n: 'Tiket', p: 1, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP1', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'Tangga naik 2 m dan mendatar 50 cm. Berapa kemiringannya?', j: '200 : 50 = 4' }, { t: 'Jalur naik 30 cm dan mendatar 300 cm. Apakah memenuhi syarat kursi roda (paling besar 0,15)?', j: 'Ya, 30 : 300 = 0,1' }, { t: 'Mengapa naik 3 mendatar 6 sama curam dengan naik 1 mendatar 2?', j: 'Perbandingannya sama, yaitu 1/2.' }], catatan: TIKET_CAT },

  /* ===== PERTEMUAN 2: KEMIRINGAN DARI GRAFIK DAN DUA TITIK ===== */
  { tipe: 'ingat', id: 'ingat2', waktu: 5, n: 'Ingat', p: 2, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP1'],
    soal: [{ t: 'Tangga naik 6 m dan mendatar 2 m. Berapa kemiringannya?', j: '3' }, { t: 'Mana yang lebih curam: kemiringan 1/2 atau 2?', j: '2' }, { t: 'Hitung (−4 − 2) : (1 − (−2)).', j: '−6 : 3 = −2' }, { t: 'Soal lama: di titik mana garis y = 2x − 6 memotong sumbu x?', j: '(3, 0)' }],
    catatan: 'Nomor 3 menyiapkan rumus kemiringan dua titik.' },

  { tipe: 'grafik', id: 'eks2', waktu: 13, n: 'Niteni', p: 2, label: 'Eksplorasi', judul: 'Kemiringan garis pada bidang Cartesius',
    soal: [{ n: 'A(2, 1) dan B(4, 5)', tangga: [[2, 1], [4, 5]], nama: ['A', 'B'], R: [-1, 6, -1, 6], t: 'Dari A ke B: naik berapa, ke kanan berapa? Buka nilainya satu per satu, lalu tampilkan segitiganya.', a: 'Naik 4, ke kanan 2, jadi m = 4 : 2 = 2. Garis naik dari kiri ke kanan.' },
           { n: '(1, 2) dan (−2, 5)', tangga: [[1, 2], [-2, 5]], R: [-3, 3, -1, 6], t: 'Ambil (1, 2) sebagai titik pertama. Apa tanda kemiringannya?', a: 'y₂ − y₁ = 3 dan x₂ − x₁ = −3, jadi m = −1. Garis turun dari kiri ke kanan.' },
           { n: 'Garis mendatar', tangga: [[0, 3], [4, 3]], R: [-1, 5, -1, 5], t: 'Kedua titik sama tinggi. Berapa kemiringannya?', a: 'y₂ − y₁ = 0, jadi m = 0. Garis mendatar sejajar sumbu x.' },
           { n: 'Garis tegak', tangga: [[2, 1], [2, 4]], R: [-1, 5, -1, 5], t: 'Kedua titik sama x-nya. Apa yang terjadi pada pembagiannya?', a: 'x₂ − x₁ = 0, dan pembagian dengan 0 tidak didefinisikan. Kemiringan garis tegak tak terdefinisi.' }],
    catatan: 'Contoh 5.4 sampai 5.7 di buku siswa halaman 236 sampai 238. Pada soal 2, tanyakan: bagaimana kalau (−2, 5) yang dijadikan titik pertama? Hasilnya tetap −1 asal urutannya sama di atas dan di bawah.' },

  { tipe: 'konsep', id: 'konsep2', waktu: 7, n: 'Niteni', p: 2, label: 'Konsep', judul: 'Rumus kemiringan dua titik',
    tab: [{ n: 'Rumus', h: '<p class="lead">Garis melalui (x₁, y₁) dan (x₂, y₂) punya kemiringan</p><p class="formula">m = (y₂ − y₁) : (x₂ − x₁)</p><p>Di atas perubahan y (naik atau turun), di bawah perubahan x.</p>' },
          { n: 'Tanda m', h: '<ul><li><b>m positif:</b> garis naik dari kiri ke kanan.</li><li><b>m negatif:</b> garis turun dari kiri ke kanan.</li></ul><p>Satu garis hanya punya satu kemiringan, dua titik mana pun yang dipilih.</p>' },
          { n: 'Nol dan tak terdefinisi', h: '<p><b>Garis mendatar</b> (sejajar sumbu x): y₂ − y₁ = 0, jadi m = 0.</p><p><b>Garis tegak</b> (sejajar sumbu y): x₂ − x₁ = 0, pembagian dengan 0, jadi kemiringannya tak terdefinisi.</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Dibalik.</b> (x₂ − x₁) : (y₂ − y₁) bukan kemiringan.</li><li><b>Urutan tidak sama.</b> Kalau atas y₂ − y₁, bawah juga x₂ − x₁.</li><li><b>Tanda hilang.</b> 1 − (−2) = 3, bukan −1.</li></ul>' }],
    catatan: 'Ayo Berpikir Kritis di buku siswa halaman 238: satu garis hanya punya satu nilai kemiringan.' },

  { tipe: 'langkah', id: 'contoh2', waktu: 8, n: 'Nirokke', p: 2, label: 'Contoh', judul: 'Menghitung kemiringan dua titik',
    soal: 'Tentukan kemiringan garis yang melalui titik <b>(1, 2)</b> dan <b>(−2, 5)</b>.',
    langkah: [['Beri nama titiknya', '(x₁, y₁) = (1, 2) dan (x₂, y₂) = (−2, 5)'], ['Substitusi', runtut('m = (5 − 2) : (−2 − 1)')], ['Hitung', runtut('m = 3 : (−3) | = −1')], ['Artinya', 'Kemiringan negatif: garis turun dari kiri ke kanan.']],
    gambar: k => gambarBidang([-3, 3, -1, 6], { titik: [[1, 2, '(1, 2)'], [-2, 5, '(−2, 5)']], garis: k >= 4 ? [-1, 3, -3, 3] : null }),
    catatan: 'Contoh 5.5 di buku siswa halaman 236.' },

  { tipe: 'lengkapi', id: 'lengkapi2', waktu: 8, n: 'Nirokke', p: 2, label: 'Lengkapi langkah', judul: 'Bantuannya makin sedikit. Langkahmu makin banyak.',
    tahap: [{ n: 'Tinggal satu', kosong: 1, soal: 'Tentukan kemiringan garis melalui A(2, 1) dan B(4, 5).', baris: [['y₂ − y₁ = 5 − 1 = 4', 'naik'], ['x₂ − x₁ = 4 − 2 = 2', 'ke kanan'], ['m = 4 : 2', 'perbandingan'], ['m = 2', 'positif: garis naik']], tanya: 'bagaimana bila B yang dijadikan titik pertama?' },
            { n: 'Tinggal dua', kosong: 2, soal: 'Tentukan kemiringan garis melalui (−3, 4) dan (1, −4).', baris: [['y₂ − y₁ = −4 − 4 = −8', 'turun'], ['x₂ − x₁ = 1 − (−3) = 4', 'ke kanan'], ['m = −8 : 4', 'perbandingan'], ['m = −2', 'negatif: garis turun']], tanya: 'di mana garis ini memotong sumbu y?' },
            { n: 'Sendiri', kosong: 4, soal: 'Garis melalui (1, 2) dan (3, 1) sama kemiringannya dengan garis melalui (−5, 2p) dan (−1, p). Tentukan p.', baris: [['m₁ = (1 − 2) : (3 − 1) = −1/2', 'garis pertama'], ['m₂ = (p − 2p) : (−1 − (−5)) = −p/4', 'garis kedua'], ['−p/4 = −1/2', 'kemiringan sama'], ['p = 2', 'kedua ruas dikali −4']], tanya: 'bagaimana mengecek jawabanmu?' }],
    catatan: 'Tahap 3 dari Soal Latihan 5.2 nomor 6. Murid menulis dulu di buku, baru baris dibuka.' },

  { tipe: 'kelompokkan', id: 'kelompok2', waktu: 5, n: 'Nirokke', p: 2, label: 'Naik atau turun?', judul: 'Kemiringannya positif atau negatif?', wadah: ['m positif (naik)', 'm negatif (turun)'],
    soal: 'Tebak tanda kemiringannya tanpa menghitung semuanya. Bila ragu, bayangkan garisnya dari kiri ke kanan.',
    kartu: [{ t: '(1, 2) dan (3, 6)', w: 0, a: 'x bertambah, y bertambah.' }, { t: '(0, 4) dan (2, 0)', w: 1, a: 'x bertambah, y berkurang.' }, { t: '(−3, −1) dan (1, 1)', w: 0, a: 'x bertambah 4, y bertambah 2.' }, { t: '(−2, 5) dan (1, 2)', w: 1, a: 'x bertambah 3, y berkurang 3.' }, { t: 'y = 3x − 1', w: 0, a: 'Koefisien x positif.' }, { t: 'y = −x + 7', w: 1, a: 'Koefisien x negatif.' }],
    catatan: 'Tangan kanan untuk positif, tangan kiri untuk negatif.' },

  { tipe: 'pasangkan', id: 'pasang2', waktu: 5, n: 'Nirokke', p: 2, label: 'Aktivitas', judul: 'Pasangkan dengan kemiringannya', instruksi: 'Ketuk satu kartu di kiri, lalu kemiringannya di kanan.',
    pasangan: [{ k: '(0, 0) dan (2, 6)', r: '3' }, { k: '(1, 4) dan (3, 0)', r: '−2' }, { k: '(1, 3) dan (5, 3)', r: '0' }, { k: '(0, 1) dan (4, 3)', r: '½' }],
    catatan: 'Minta murid menghitung di buku dulu.' },

  { tipe: 'penentu', id: 'penentu2', waktu: 5, n: 'Nirokke', p: 2, label: 'Penentu', judul: 'Kemiringan dua titik', tp: ['TP2'], ulang: 'eks2',
    soal: [{ id: 'P-03', tp: 'TP2', soal: 'Kemiringan garis melalui (1, 3) dan (4, 9) adalah …', kunci: 0, alasan: runtut('m = (9 − 3) : (4 − 1) | = 6 : 3 | = 2'),
             opsi: [{ t: '2' }, { t: '1/2', s: 'Dibalik: (4 − 1) : (9 − 3).' }, { t: '6', s: 'Belum dibagi perubahan x.' }, { t: '−2', s: 'Urutan pengurangan tidak sama: (9 − 3) : (1 − 4).' }] },
           { id: 'P-04', tp: 'TP2', soal: 'Garis melalui (2, 1) dan (2, 5) memiliki kemiringan …', kunci: 0, alasan: 'x₂ − x₁ = 2 − 2 = 0. Pembagian dengan 0 tidak didefinisikan.',
             opsi: [{ t: 'tak terdefinisi' }, { t: '0', s: 'Kemiringan 0 untuk garis mendatar. Garis ini tegak.' }, { t: '4', s: 'Perubahan y belum dibagi perubahan x, yang ternyata 0.' }, { t: '1/4', s: 'Dibalik, dan pembaginya tetap bermasalah.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur2', waktu: 9, n: 'Nirokke', p: 2, label: 'Latihan bertingkat', judul: 'Lanjutkan isi gelasmu', durasi: 420, banyak: [2, 2, 1], tag: 'dua', soal: 'Kerjakan soal di tingkatmu. <b>Atas perubahan y, bawah perubahan x.</b>', tugas: JALUR_TUGAS, catatan: '7 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket2', waktu: 5, n: 'Tiket', p: 2, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP2', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'Tentukan kemiringan garis melalui (−1, 2) dan (3, 10).', j: '8 : 4 = 2' }, { t: 'Tentukan kemiringan garis melalui (4, 1) dan (−2, 4).', j: '3 : (−6) = −1/2' }, { t: 'Mengapa garis melalui (3, 1) dan (3, 6) tidak punya kemiringan?', j: 'x₂ − x₁ = 0, pembagian dengan 0 tidak didefinisikan.' }], catatan: TIKET_CAT },

  /* ===== PERTEMUAN 3: GRADIEN DARI PERSAMAAN, SEJAJAR, TEGAK LURUS ===== */
  { tipe: 'ingat', id: 'ingat3', waktu: 5, n: 'Ingat', p: 3, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP1', 'TP2'],
    soal: [{ t: 'Tentukan kemiringan garis melalui (0, 1) dan (2, 7).', j: '3' }, { t: 'Berapa kemiringan garis mendatar?', j: '0' }, { t: 'Ubah 3x + y = 4 menjadi bentuk y = …', j: 'y = −3x + 4' }, { t: 'Soal lama: hitung −2 × ½.', j: '−1' }],
    catatan: 'Nomor 4 menyiapkan syarat tegak lurus.' },

  { tipe: 'grafik', id: 'eks3', waktu: 11, n: 'Niteni', p: 3, label: 'Eksplorasi', judul: 'Sejajar dan tegak lurus',
    soal: [{ n: 'Buat sejajar', y: true, bebas: true, acuan: [2, 1], mDaftar: [-3, -2, -1, -1 / 2, -1 / 3, 0, 1 / 3, 1 / 2, 1, 2, 3], mAwal: 1, cAwal: -2, R: [-5, 5, -4, 5], t: 'Garis putus-putus adalah y = 2x + 1. Ubah m dan c sampai garismu sejajar dengannya tetapi tidak berimpit.', a: '' },
           { n: 'Buat tegak lurus', y: true, bebas: true, acuan: [2, 1], mDaftar: [-3, -2, -1, -1 / 2, -1 / 3, 0, 1 / 3, 1 / 2, 1, 2, 3], mAwal: 1, cAwal: 0, R: [-5, 5, -4, 5], t: 'Sekarang cari m yang membuat garismu tegak lurus dengan garis acuan. Perhatikan nilai m × m acuan.', a: '' },
           { n: 'Acuan lain', y: true, bebas: true, acuan: [-1 / 3, 2], mDaftar: [-3, -2, -1, -1 / 2, -1 / 3, 0, 1 / 3, 1 / 2, 1, 2, 3], mAwal: 1, cAwal: 0, R: [-5, 5, -4, 5], t: 'Garis acuan y = −⅓x + 2. Cari garis yang tegak lurus dengannya dan memotong sumbu y di (0, −1).', a: '' }],
    catatan: 'Pilihan m dibatasi pada bilangan bulat dan pecahan ½ serta ⅓. Temuan yang diarahkan: sejajar berarti m sama; tegak lurus berarti m × m acuan = −1. Ayo Berpikir Kritis halaman 230 (Durahman dan Burhan): kedua pendapat benar.' },

  { tipe: 'konsep', id: 'konsep3', waktu: 6, n: 'Niteni', p: 3, label: 'Konsep', judul: 'Gradien dari persamaan',
    tab: [{ n: 'y = mx + c', h: '<p class="lead">Gradien garis y = mx + c adalah <b>m</b>, koefisien x.</p><p>y = 3x + 2 bergradien 3. y = −2x + 4 bergradien −2.</p>' },
          { n: 'ax + by = c', h: '<p class="lead">Ubah dulu ke bentuk y = …</p><p class="formula">' + runtut('2y − 10x = 8 | 2y = 10x + 8 | y = 5x + 4') + '</p><p>Gradiennya 5.</p>' },
          { n: 'Sejajar', h: '<p class="lead">Dua garis sejajar punya gradien yang sama.</p><p class="formula">m₁ = m₂</p><p>y = 2x + 1 sejajar dengan y = 2x − 3.</p>' },
          { n: 'Tegak lurus', h: '<p class="lead">Dua garis tegak lurus bila hasil kali gradiennya −1.</p><p class="formula">m₁ × m₂ = −1</p><p>Garis bergradien 2 tegak lurus dengan garis bergradien −½, karena 2 × (−½) = −1.</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Tegak lurus cukup dibalik tandanya.</b> Gradien 4 tegak lurus dengan −¼, bukan −4.</li><li><b>Membaca gradien sebelum diubah.</b> Pada 4x + 2y = 10, gradiennya −2, bukan 4.</li><li><b>Garis mendatar dan tegak.</b> Keduanya tegak lurus, walau gradien garis tegak tak terdefinisi.</li></ul>' }],
    catatan: 'Tab ax + by = c dari Soal Latihan 5.2 nomor 3.' },

  { tipe: 'langkah', id: 'contoh3', waktu: 7, n: 'Nirokke', p: 3, label: 'Contoh', judul: 'Gradien, sejajar, dan tegak lurus',
    soal: 'Tentukan gradien garis <b>3x + 2y = 6</b>, lalu gradien garis yang sejajar dan yang tegak lurus dengannya.',
    langkah: [['Ubah ke y = …', runtut('2y = −3x + 6 | y = −(3/2)x + 3')], ['Gradien', 'm = −3/2'], ['Sejajar', 'm sama, yaitu −3/2'], ['Tegak lurus', runtut('−3/2 × m₂ = −1 | m₂ = 2/3')]],
    gambar: k => `<div style="display:grid;gap:.6em;align-content:center;height:100%;font:800 1.6em/1.3 var(--fd);text-align:center"><p>3x + 2y = 6</p>${k >= 2 ? '<p style="color:var(--acc)">m = −3/2</p>' : ''}${k >= 3 ? '<p>sejajar: m = −3/2</p>' : ''}${k >= 4 ? '<p style="color:var(--ok)">tegak lurus: m = 2/3</p>' : ''}</div>`,
    catatan: 'Cek tegak lurus: −3/2 × 2/3 = −1.' },

  { tipe: 'lengkapi', id: 'lengkapi3', waktu: 7, n: 'Nirokke', p: 3, label: 'Lengkapi langkah', judul: 'Dari persamaan dan titik ke gradien',
    tahap: [{ n: 'Tinggal satu', kosong: 1, soal: 'Tentukan gradien garis 2y − 10x = 8.', baris: [['2y = 10x + 8', 'pindahkan −10x'], ['y = 5x + 4', 'kedua ruas dibagi 2'], ['m = 5', 'koefisien x']], tanya: 'berapa gradien garis yang tegak lurus dengannya?' },
            { n: 'Tinggal dua', kosong: 2, soal: 'Garis x + y + 1 = 0. Tentukan gradiennya dan gradien garis yang tegak lurus dengannya.', baris: [['y = −x − 1', 'pindahkan x dan 1'], ['m₁ = −1', 'koefisien x'], ['−1 × m₂ = −1', 'syarat tegak lurus'], ['m₂ = 1', 'kedua ruas dibagi −1']], tanya: 'gambarkan kedua garis itu di buku.' },
            { n: 'Sendiri', kosong: 4, soal: 'Garis melalui A(−2, 3) dan B(2, p) bergradien ½. Tentukan p.', baris: [['(p − 3) : (2 − (−2)) = ½', 'rumus kemiringan'], ['(p − 3) : 4 = ½', 'sederhanakan'], ['p − 3 = 2', 'kedua ruas dikali 4'], ['p = 5', 'kedua ruas ditambah 3']], tanya: 'bagaimana mengecek jawabanmu?' }],
    catatan: 'Tahap 1 dan 2 dari Soal Latihan 5.2 nomor 3, tahap 3 dari nomor 7a (gradiennya ½).' },

  { tipe: 'penentu', id: 'penentu3', waktu: 5, n: 'Nirokke', p: 3, label: 'Penentu', judul: 'Gradien dan hubungan dua garis', tp: ['TP3'], ulang: 'eks3',
    soal: [{ id: 'P-05', tp: 'TP3', soal: 'Gradien garis 4x + 2y = 10 adalah …', kunci: 0, alasan: runtut('2y = −4x + 10 | y = −2x + 5') + '<br>Gradiennya −2.',
             opsi: [{ t: '−2' }, { t: '4', s: 'Itu koefisien x sebelum persamaannya diubah.' }, { t: '2', s: 'Tanda hilang saat 4x dipindah: 2y = −4x + 10.' }, { t: '5', s: 'Itu titik potong sumbu y.' }] },
           { id: 'P-06', tp: 'TP3', soal: 'Garis yang tegak lurus dengan y = −3x + 1 bergradien …', kunci: 0, alasan: runtut('−3 × m₂ = −1 | m₂ = ⅓'),
             opsi: [{ t: '⅓' }, { t: '3', s: 'Hanya dibalik tandanya: −3 × 3 = −9.' }, { t: '−3', s: 'Itu gradien garis yang sejajar.' }, { t: '−⅓', s: '−3 × (−⅓) = 1, bukan −1.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur3', waktu: 8, n: 'Nirokke', p: 3, label: 'Latihan bertingkat', judul: 'Lanjutkan isi gelasmu', durasi: 360, banyak: [2, 2, 1], tag: 'sejajar', soal: 'Kerjakan soal di tingkatmu. <b>Ubah dulu ke bentuk y = …</b>', tugas: JALUR_TUGAS, catatan: '6 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'juara', id: 'juara', waktu: 6, n: 'Nambahi', p: 3, label: 'Soal juara', judul: 'Pilih satu soal, pikirkan sampai tuntas', durasi: 300,
    aturan: 'Lima menit. Tiga menit pertama tanpa petunjuk. Tulis yang sudah dicoba, termasuk yang gagal.',
    soal: [{ id: 'J-01', tp: 'TP1', judul: 'Jalur terpendek', t: 'Kemiringan jalur kursi roda paling besar 0,15.<br><br><b>a.</b> Beranda setinggi 90 cm. Berapa panjang mendatar terpendek jalurnya?<br><b>b.</b> Bila berandanya setinggi 1,2 m, berapa panjang mendatar terpendeknya?<br><b>c.</b> Lahan yang tersedia hanya 5 m. Apa yang bisa dilakukan?', petunjuk: ['Tulis tinggi : x = 0,15.', 'Untuk bagian c, jalur tidak harus lurus satu kali.'],
             jawab: '<b>a.</b> 90 : x = 0,15, jadi x = 600 cm. <b>b.</b> 120 : x = 0,15, jadi x = 800 cm. <b>c.</b> Misalnya jalur dibuat berbelok (zig-zag) supaya panjang mendatarnya tetap 800 cm, atau berandanya sebagian diturunkan.' },
           { id: 'J-02', tp: 'TP3', judul: 'Siku-siku di A', t: 'Titik A(1, 1), B(4, 3), dan C(2, k).<br><br><b>a.</b> Tentukan gradien AB.<br><b>b.</b> Tentukan k supaya AB tegak lurus AC.', petunjuk: ['m_AB = (3 − 1) : (4 − 1).', 'm_AB × m_AC = −1, dan m_AC = (k − 1) : (2 − 1).'],
             jawab: '<b>a.</b> m_AB = 2/3. <b>b.</b> m_AC = −3/2, jadi k − 1 = −3/2 dan k = −1/2.' },
           { id: 'J-03', tp: 'TP3', judul: 'Persegi panjang', t: 'P(0, 0), Q(4, 2), dan S(−1, 2) adalah tiga titik sudut persegi panjang PQRS.<br><br><b>a.</b> Tunjukkan bahwa PQ tegak lurus PS.<br><b>b.</b> Tentukan koordinat R.', petunjuk: ['Hitung gradien PQ dan PS, lalu kalikan.', 'Dari P ke Q bergeser 4 ke kanan dan 2 ke atas. Geser S dengan cara yang sama.'],
             jawab: '<b>a.</b> m_PQ = 2/4 = ½ dan m_PS = 2 : (−1) = −2. Hasil kalinya ½ × (−2) = −1, jadi tegak lurus. <b>b.</b> R(3, 4).' }],
    catatan: 'J-01 dari buku siswa halaman 228. J-02 terinspirasi Ayo Berpikir Kreatif halaman 230. Soal yang tidak terpakai menjadi tugas asrama.' },

  { tipe: 'karya', id: 'karya', waktu: 7, n: 'Nambahi', p: 3, label: 'Karya', judul: 'Pilih bentuk karyamu', durasi: 300,
    soal: 'Tunjukkan pemahamanmu dengan cara yang paling kamu sukai. Kelompok 3 atau 4 santri, cukup setengah halaman buku.',
    pilihan: [
      { t: '<b>Jalur landai</b> dengan kemiringan 1/4 di kertas berpetak.', c: 'Mulai dari (0, 0) sampai (8, 2). Naik 2, mendatar 8, jadi 2 : 8 = 1/4.' },
      { t: '<b>Satu soal</b> dua titik yang gradiennya −2, lengkap dengan kuncinya.', c: 'A(1, 5) dan B(3, 1). Kunci: (1 − 5) : (3 − 1) = −4 : 2 = −2.' },
      { t: 'Jelaskan <b>mengapa gradien garis mendatar 0</b>, sedangkan garis tegak tidak mempunyai gradien.', c: 'Pada garis mendatar, perubahan tegaknya 0. Pada garis tegak, perubahan mendatarnya 0, dan pembagian dengan 0 tidak terdefinisi.' }],
    catatan: 'Nambahi dan diferensiasi produk: kelompok memilih menggambar, menulis, atau berbicara. Kriterianya sama untuk ketiganya: benar, jelas, ada alasan. 5 menit bekerja, 2 menit bertukar karya dengan kelompok sebelah; yang memilih berbicara menyampaikannya saat bertukar. Ketuk Contoh hanya bila kelompok buntu. Karya yang belum selesai diteruskan di asrama.' },

  { tipe: 'refleksi', id: 'refleksi', waktu: 3, n: 'Tutup', p: 3, label: 'Refleksi', judul: 'Sekarang, seberapa penuh gelasmu?',
    tujuan: [{ t: 'Aku bisa menghitung kemiringan dari naik dan mendatar.', ulang: 'eks1' }, { t: 'Aku bisa menghitung kemiringan dari dua titik.', ulang: 'eks2' }, { t: 'Aku bisa memakai syarat sejajar dan tegak lurus.', ulang: 'eks3' }],
    tiket: 'Jelaskan kepada temanmu: <b>mengapa garis bergradien 4 tidak tegak lurus dengan garis bergradien −4?</b>',
    contoh: 'Syarat tegak lurus adalah hasil kali gradiennya −1. Hasil kali 4 dan −4 adalah −16, jadi tidak tegak lurus. Yang tegak lurus dengan gradien 4 adalah −¼.',
    catatan: 'Penilaian diri 1 menit, penjelasan berpasangan 2 menit.' },

  { tipe: 'ingat', id: 'tiket3', waktu: 4, n: 'Tutup', p: 3, label: 'Tiket keluar', judul: 'Tiga soal penutup materi', hitung: true, tp: 'TP3', durasi: 180, ajakan: 'Kerjakan sendiri di selembar kertas. Hasilnya menentukan apakah kita lanjut ke persamaan garis lurus.',
    soal: [{ t: 'Tentukan gradien garis 6x + 3y = 9.', j: '−2' }, { t: 'Tentukan gradien garis yang tegak lurus dengan y = ½x + 3.', j: '−2' }, { t: 'Apakah garis y = 4x − 2 dan 8x − 2y = 5 sejajar? Jelaskan.', j: 'Ya, keduanya bergradien 4.' }],
    catatan: TIKET_CAT + ' Bila 80% ke atas, materi berikutnya adalah Persamaan Garis Lurus dan bentuk lainnya.' },

  { tipe: 'rekap', waktu: 1, n: 'Tutup', p: 3, label: 'Rekap', judul: 'Hasil belajarmu di materi ini', catatan: 'Tutup dengan rekap. Tandai "Materi ini sudah selesai" saat mengakhiri pertemuan.' },

  /* ===== TAMBAHAN ===== */
  { tipe: 'tinjau', id: 'tinjau3', waktu: 0, n: 'Tambahan', p: 0, label: 'Buku salah', judul: 'Di baris mana jawabannya mulai salah?',
    kasus: { soal: 'Seorang murid mencari gradien garis yang tegak lurus dengan y = 4x − 1.', s: 'y = 4x − 1', baris: ['Gradien garis y = 4x − 1 adalah 4.', 'Garis yang tegak lurus punya gradien yang berlawanan tanda.', 'Jadi gradiennya −4.'], salah: 1, sebab: 'Syaratnya m₁ × m₂ = −1. Karena 4 × (−4) = −16, gradien yang benar <b>−¼</b>.', singkat: 'tegak lurus dikira cukup berlawanan tanda', benar: '−¼' },
    catatan: 'Baris 1 benar; kesalahan mulai di baris 2.' },

  { tipe: 'kuis', id: 'kuis', waktu: 0, n: 'Tambahan', p: 0, label: 'Kuis', judul: 'Cek pemahamanmu', jumlah: { 1: 2, 2: 2, 3: 1 }, catatan: 'Lima soal acak dari seluruh materi, jadi dipakai sesudah pertemuan 3.' },
  { tipe: 'latihan', id: 'latihan', waktu: 0, n: 'Tambahan', p: 0, label: 'Latihan tambahan', judul: 'Soal selalu baru', levelNama: ['Satu langkah', 'Dua langkah', 'Bernalar'], catatan: 'Soal dibuat acak dengan angka berbeda dari seluruh materi.' }
];

/* BANK SOAL. tag: rasio, dua, sejajar. Bentuk butirnya dijelaskan di plsv/isi.js. */
const nz = (a, b) => { let v; do v = R(a, b); while (!v); return v; };
const BANK = [
  { id: 'L1-G1', tag: 'rasio', level: 1, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menghitung kemiringan dari naik dan mendatar', gen() { const k = R(2, 6), d = P([20, 25, 30, 40, 50, 60]), n = k * d;
    return { soal: `Tangga naik ${n} cm dan mendatar ${d} cm. Kemiringan tangga itu adalah …`, jawab: k, satuan: '', label: 'kemiringan', salah: [[n - d, 'Dikurangi. Kemiringan adalah perbandingan.'], [n + d, 'Dijumlah. Kemiringan adalah perbandingan.']], petunjuk: ['Kemiringan = naik : mendatar.', `${n} : ${d}.`], langkah: [`m = ${n} : ${d} = ${k}`] }; } },
  { id: 'L1-G2', tag: 'rasio', level: 1, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan tinggi dari kemiringan', gen() { const k = R(2, 5), d = R(2, 9) * 10;
    return { soal: `Kemiringan sebuah tangga ${k} dan ukuran mendatarnya ${d} cm. Tingginya (naik) adalah … cm.`, jawab: k * d, satuan: 'cm', salah: [[Number.isInteger(d / k) ? d / k : d - k, 'Seharusnya dikali, bukan dibagi.'], [d + k, 'Dijumlah. Naik = kemiringan × mendatar.']], petunjuk: ['naik : mendatar = kemiringan.', `naik = ${k} × ${d}.`], langkah: [`naik : ${d} = ${k}`, `naik = ${k} × ${d} = ${k * d}`] }; } },
  { id: 'L2-G1', tag: 'rasio', level: 2, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menghitung panjang mendatar dari kemiringan pecahan', gen() { const q = P([5, 8, 10, 12, 20]), n = R(2, 9) * 10, d = n * q;
    return { soal: `Kemiringan jalan 1/${q} dan jalan itu naik ${n} cm. Panjang mendatarnya adalah … cm.`, jawab: d, satuan: 'cm', salah: [[n + q, 'Dijumlah. Mendatar = naik × ' + q + '.'], [n * (q - 1), 'Kurang satu kali lipat.'], [Number.isInteger(n / q) ? n / q : n * 2, 'Dibagi. Mendatar lebih panjang dari naik.']], petunjuk: [`naik : mendatar = 1 : ${q}.`, `mendatar = ${q} × naik.`], langkah: [`${n} : x = 1/${q}`, `x = ${q} × ${n} = ${d}`] }; } },
  { id: 'L2-G2', tag: 'rasio', level: 2, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menghitung kemiringan dengan satuan berbeda', gen() { const k = R(2, 5), d = P([25, 40, 50, 80]), n = k * d;
    if (n % 100) return this.gen();
    return { soal: `Tangga naik ${n / 100} m dan mendatar ${d} cm. Kemiringannya adalah …`, jawab: k, satuan: '', label: 'kemiringan', salah: [[Math.round(n / 100 / d * 100) / 100 === k ? k + 1 : n / 100, 'Satuan belum disamakan.'], [n - d, 'Dikurangi.']].filter(z => Number.isInteger(z[0]) && z[0] > 0), petunjuk: [`${n / 100} m = ${n} cm.`, `${n} : ${d}.`], langkah: [`${n / 100} m = ${n} cm`, `m = ${n} : ${d} = ${k}`] }; } },
  { id: 'L3-G1', tag: 'rasio', level: 3, tp: 'TP1', kognitif: 'C4', tipe: 'gen', indikator: 'Menentukan jalur terpendek dengan batas kemiringan', gen() { const h = R(3, 12) * 15, d = h * 20 / 3;
    return { soal: `Kemiringan jalur kursi roda paling besar 0,15. Beranda setinggi ${h} cm. Panjang mendatar terpendek jalurnya adalah … cm.`, jawab: d, satuan: 'cm', salah: [[Math.round(h * 0.15), 'Dikali 0,15. Seharusnya dibagi 0,15.'], [h * 15, 'Dikali 15. Seharusnya dibagi 0,15.'], [d / 2, 'Periksa lagi pembagiannya.']].filter(z => Number.isInteger(z[0])), petunjuk: [`${h} : x = 0,15.`, `x = ${h} : 0,15.`], langkah: [`${h} : x = 0,15`, `0,15x = ${h}`, `x = ${d}`] }; } },

  { id: 'L1-G3', tag: 'dua', level: 1, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menghitung kemiringan dari dua titik', gen() { const m = nz(-4, 4), x1 = R(-3, 3), dx = R(1, 4), y1 = R(-4, 4), x2 = x1 + dx, y2 = y1 + m * dx;
    return { soal: `Kemiringan garis yang melalui (${tanda(x1)}, ${tanda(y1)}) dan (${tanda(x2)}, ${tanda(y2)}) adalah …`, jawab: m, satuan: '', label: 'm', salah: [[y2 - y1, 'Belum dibagi perubahan x.'], [-m, 'Urutan pengurangan tidak sama.'], [Number.isInteger(dx / (y2 - y1)) ? dx / (y2 - y1) : m + 2, 'Dibalik: perubahan x dibagi perubahan y.']], petunjuk: ['m = (y₂ − y₁) : (x₂ − x₁).', `y₂ − y₁ = ${tanda(y2)} − ${kr(y1)}.`], langkah: [`m = (${tanda(y2)} − ${kr(y1)}) : (${tanda(x2)} − ${kr(x1)})`, `= ${tanda(y2 - y1)} : ${dx}`, `= ${tanda(m)}`] }; } },
  { id: 'L1-G4', tag: 'dua', level: 1, tp: 'TP2', kognitif: 'C2', tipe: 'gen', indikator: 'Membaca kemiringan dari langkah naik dan mendatar', gen() { const m = nz(-4, 4), d = R(2, 3), n = m * d;
    return { soal: `Pada sebuah garis, setiap bergerak ${d} satuan ke kanan, garis ${n > 0 ? 'naik' : 'turun'} ${Math.abs(n)} satuan. Kemiringan garis itu adalah …`, jawab: m, satuan: '', label: 'm', salah: [[-m, n > 0 ? 'Naik berarti positif.' : 'Turun berarti negatif.'], [n, `Belum dibagi ${d}.`]], petunjuk: [n > 0 ? 'Naik berarti perubahan y positif.' : 'Turun berarti perubahan y negatif.', `m = ${tanda(n)} : ${d}.`], langkah: [`m = ${tanda(n)} : ${d} = ${tanda(m)}`] }; } },
  { id: 'L2-G3', tag: 'dua', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan koordinat dari kemiringan', gen() { const m = nz(-3, 3), x1 = R(-3, 2), dx = R(1, 4), y1 = R(-4, 4), x2 = x1 + dx, p = y1 + m * dx;
    return { soal: `Garis melalui (${tanda(x1)}, ${tanda(y1)}) dan (${tanda(x2)}, p) bergradien ${tanda(m)}. Nilai p adalah …`, jawab: p, satuan: '', label: 'p', salah: [[y1 - m * dx, 'Tanda gradien terbalik.'], [m * dx, `${tanda(y1)} belum ditambahkan.`], [y1 + m, 'Perubahan x belum dikalikan.']], petunjuk: [`(p − ${kr(y1)}) : ${dx} = ${tanda(m)}.`, `p − ${kr(y1)} = ${tanda(m * dx)}.`], langkah: [`(p − ${kr(y1)}) : (${tanda(x2)} − ${kr(x1)}) = ${tanda(m)}`, `p − ${kr(y1)} = ${tanda(m)} × ${dx} = ${tanda(m * dx)}`, `p = ${tanda(p)}`] }; } },
  { id: 'L2-G4', tag: 'dua', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menghitung kemiringan dengan titik bertanda negatif', gen() { const m = nz(-4, 4), x1 = R(-5, -1), dx = R(2, 5), y1 = R(-5, -1), x2 = x1 + dx, y2 = y1 + m * dx;
    return { soal: `Kemiringan garis melalui (${tanda(x2)}, ${tanda(y2)}) dan (${tanda(x1)}, ${tanda(y1)}) adalah …`, jawab: m, satuan: '', label: 'm', salah: [[-m, 'Urutan pengurangan tidak sama atau tanda hilang.'], [y1 - y2, 'Belum dibagi perubahan x.']], petunjuk: ['Ambil titik pertama (x₁, y₁) dan pakai urutan yang sama di atas dan di bawah.', `(${tanda(y1)} − ${kr(y2)}) : (${tanda(x1)} − ${kr(x2)}).`], langkah: [`m = (${tanda(y1)} − ${kr(y2)}) : (${tanda(x1)} − ${kr(x2)})`, `= ${tanda(y1 - y2)} : ${kr(x1 - x2)}`, `= ${tanda(m)}`] }; } },
  { id: 'L3-G2', tag: 'dua', level: 3, tp: 'TP2', kognitif: 'C4', tipe: 'gen', indikator: 'Memakai kesamaan kemiringan dua garis', gen() { const m = nz(-3, 3), a = R(1, 3), p = nz(-4, 5), x1 = R(-2, 2), dx = R(1, 3);
    /* Garis pertama melalui (0, 0) dan (dx, m·dx). Garis kedua melalui (x1, p) dan (x1 + a, p + m·a), dan yang ditanyakan p dari bentuk (x1 + a, q) */
    const q = p + m * a;
    return { soal: `Garis melalui (0, 0) dan (${dx}, ${tanda(m * dx)}) sejajar dengan garis melalui (${tanda(x1)}, p) dan (${tanda(x1 + a)}, ${tanda(q)}). Nilai p adalah …`, jawab: p, satuan: '', label: 'p', salah: [[q + m * a, 'Tanda terbalik saat memindah.'], [q - m, 'Perubahan x belum dikalikan.'], [m, 'Itu gradiennya.']], petunjuk: [`Gradien garis pertama ${tanda(m * dx)} : ${dx} = ${tanda(m)}.`, `(${tanda(q)} − p) : ${a} = ${tanda(m)}.`], langkah: [`m = ${tanda(m * dx)} : ${dx} = ${tanda(m)}`, `(${tanda(q)} − p) : ${a} = ${tanda(m)}`, `${tanda(q)} − p = ${tanda(m * a)}`, `p = ${tanda(p)}`] }; } },

  { id: 'L1-G5', tag: 'sejajar', level: 1, tp: 'TP3', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan gradien dari ax + by = c', gen() { const b = P([1, 2, 3, -1]), m = nz(-4, 4), a = -m * b, c = R(1, 12);
    const ko = n => n === 1 ? '' : n === -1 ? '−' : tanda(n), sisi = `${ko(b)}y = ${ko(-a)}x + ${c}`, pc = c % b === 0 ? String(Math.abs(c / b)) : `${c}/${Math.abs(b)}`, akhir = b === 1 ? [] : [`y = ${ko(m)}x ${c / b > 0 ? '+' : '−'} ${pc}`];
    return { soal: `Gradien garis ${ps(a, b, c)} adalah …`, jawab: m, satuan: '', label: 'm', salah: [[a, 'Itu koefisien x sebelum persamaannya diubah.'], [-m, 'Tanda hilang saat memindah suku x.'], [b, 'Itu koefisien y.']], petunjuk: ['Ubah ke bentuk y = …', sisi], langkah: [sisi, ...akhir, `m = ${tanda(m)}`] }; } },
  { id: 'L1-G6', tag: 'sejajar', level: 1, tp: 'TP3', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan gradien garis tegak lurus', gen() { const k = P([2, 3, 4, 5]), s = P([1, -1]);
    return { soal: `Gradien suatu garis ${s > 0 ? '' : '−'}1/${k}. Gradien garis yang tegak lurus dengannya adalah …`, jawab: -s * k, satuan: '', label: 'm₂', salah: [[s * k, 'Hanya dibalik, tandanya belum diganti.'], [-s, 'Hasil kalinya harus −1.']], petunjuk: ['m₁ × m₂ = −1.', `${s > 0 ? '' : '−'}1/${k} × m₂ = −1.`], langkah: [`${s > 0 ? '' : '−'}1/${k} × m₂ = −1`, `m₂ = ${tanda(-s * k)}`] }; } },
  { id: 'L2-G5', tag: 'sejajar', level: 2, tp: 'TP3', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan gradien garis sejajar dengan ax + by = c', gen() { const b = P([-2, 2, 3, -3]), m = nz(-3, 3), a = -m * b, c = nz(-9, 9);
    return { soal: `Garis g sejajar dengan garis ${ps(a, b, c)}. Gradien garis g adalah …`, jawab: m, satuan: '', label: 'm', salah: [[a, 'Itu koefisien x sebelum diubah.'], [-m, 'Tanda hilang saat memindah.'], [b, 'Itu koefisien y.']].filter(z => z[0] !== m), petunjuk: ['Garis sejajar punya gradien sama.', 'Ubah persamaannya ke bentuk y = …'], langkah: [`${tanda(b)}y = ${tanda(-a)}x ${c > 0 ? '+ ' + c : '− ' + -c}`, `m = ${tanda(-a)} : ${kr(b)} = ${tanda(m)}`, `gradien g = ${tanda(m)}`] }; } },
  { id: 'L2-G6', tag: 'sejajar', level: 2, tp: 'TP3', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan koordinat agar dua garis sejajar', gen() { const m = nz(-3, 4), c = nz(-5, 5), x1 = R(-2, 2), dx = R(1, 3), p = R(-4, 4), y2 = p + m * dx;
    return { soal: `Garis melalui (${tanda(x1)}, p) dan (${tanda(x1 + dx)}, ${tanda(y2)}) sejajar dengan garis y = ${rm(m, c)}. Nilai p adalah …`, jawab: p, satuan: '', label: 'p', salah: [[y2 + m * dx, 'Tanda terbalik saat memindah.'], [c, 'Itu titik potong sumbu y garis lain.'], [y2 - m, 'Perubahan x belum dikalikan.']].filter(z => z[0] !== p), petunjuk: [`Gradiennya harus ${tanda(m)}.`, `(${tanda(y2)} − p) : ${dx} = ${tanda(m)}.`], langkah: [`(${tanda(y2)} − p) : ${dx} = ${tanda(m)}`, `${tanda(y2)} − p = ${tanda(m * dx)}`, `p = ${tanda(p)}`] }; } },
  { id: 'L3-G3', tag: 'sejajar', level: 3, tp: 'TP3', kognitif: 'C4', tipe: 'gen', indikator: 'Menentukan koordinat agar dua garis tegak lurus', gen() { const m = P([2, 3, -2, -3]), c = R(-3, 3), k = P([1, 2, -1, -2]), p = m * k, yd = c - k;
    /* garis AB bergradien m; garis CD dengan C(0, c), D(p, yd) bergradien −1/m bila p = m·k */
    return { soal: `Garis AB bergradien ${tanda(m)}. Garis CD dengan C(0, ${tanda(c)}) dan D(p, ${tanda(yd)}) tegak lurus AB. Nilai p adalah …`, jawab: p, satuan: '', label: 'p', salah: [[-p, 'Tanda gradien tegak lurus terbalik.'], [k, `Belum dikali ${tanda(m)}.`], [Number.isInteger(-k / m) ? -k / m : p + 1, 'Periksa lagi syarat m₁ × m₂ = −1.']].filter(z => z[0] !== p), petunjuk: [`Gradien CD = −1/${tanda(m)}.`, `(${tanda(yd)} − ${kr(c)}) : p = −1/${tanda(m)}.`], langkah: [`m_CD = −1 : ${kr(m)}`, `(${tanda(yd)} − ${kr(c)}) : p = −1 : ${kr(m)}`, `${tanda(-k)} : p = −1 : ${kr(m)}`, `p = ${tanda(p)}`] }; } },

  { id: 'L1-01', level: 1, tp: 'TP1', kognitif: 'C2', tipe: 'pg', indikator: 'Menjelaskan arti kemiringan', soal: 'Kemiringan sebuah jalan adalah perbandingan …', opsi: ['perubahan tegak terhadap perubahan mendatar', 'perubahan mendatar terhadap perubahan tegak', 'panjang jalan terhadap tingginya', 'tinggi jalan terhadap panjang sisi miringnya'], kunci: 0, pembahasan: 'Kemiringan = naik : mendatar.' },
  { id: 'L1-02', level: 1, tp: 'TP2', kognitif: 'C2', tipe: 'bs', indikator: 'Mengenali kemiringan garis mendatar', soal: 'Garis yang sejajar sumbu x memiliki kemiringan 0.', kunci: true, pembahasan: 'Perubahan y-nya 0.' },
  { id: 'L1-03', level: 1, tp: 'TP3', kognitif: 'C2', tipe: 'pg', indikator: 'Membaca gradien dari y = mx + c', soal: 'Gradien garis y = −4x + 7 adalah …', opsi: ['−4', '4', '7', '−7'], kunci: 0, pembahasan: 'Pada y = mx + c, gradiennya m.' },
  { id: 'L2-01', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'pg', indikator: 'Menghitung kemiringan dari dua titik', soal: 'Kemiringan garis melalui (−2, 1) dan (2, −7) adalah …', opsi: ['−2', '2', '−1/2', '−8'], kunci: 0, pembahasan: '(−7 − 1) : (2 − (−2)) = −8 : 4 = −2.' },
  { id: 'L2-02', level: 2, tp: 'TP3', kognitif: 'C3', tipe: 'pg', indikator: 'Menentukan pasangan garis sejajar', soal: 'Garis yang sejajar dengan 2x − y = 3 adalah …', opsi: ['y = 2x + 5', 'y = −2x + 3', 'y = ½x − 1', 'y = −½x'], kunci: 0, pembahasan: '2x − y = 3 sama dengan y = 2x − 3, gradiennya 2.' },
  { id: 'L2-03', level: 2, tp: 'TP3', kognitif: 'C3', tipe: 'bs', indikator: 'Memeriksa dua garis tegak lurus', soal: 'Garis y = 3x + 1 tegak lurus dengan garis y = −⅓x + 4.', kunci: true, pembahasan: '3 × (−⅓) = −1.' },
  { id: 'L3-01', level: 3, tp: 'TP1', kognitif: 'C4', tipe: 'pg', indikator: 'Membandingkan kemiringan dalam konteks', soal: 'Jalur A naik 40 cm mendatar 320 cm. Jalur B naik 0,5 m mendatar 3 m. Pernyataan yang benar adalah …', opsi: ['Jalur B lebih curam', 'Jalur A lebih curam', 'Keduanya sama curam', 'Tidak dapat dibandingkan karena satuannya berbeda'], kunci: 0, pembahasan: 'A: 40 : 320 = 0,125. B: 50 : 300 ≈ 0,17. B lebih curam.' },
  { id: 'L3-02', level: 3, tp: 'TP3', kognitif: 'C4', tipe: 'pg', indikator: 'Menganalisis syarat tegak lurus', soal: 'Garis 2x + ky = 6 tegak lurus dengan y = x + 1. Nilai k adalah …', opsi: ['2', '−2', '1', '−1'], kunci: 0, pembahasan: 'Gradien 2x + ky = 6 adalah −2/k. Syarat −2/k × 1 = −1, jadi k = 2.' }
];
