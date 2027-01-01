/* @file: ptlsv/isi.js. Seluruh isi materi ini. Mesinnya ada di folder mesin/. */
"use strict";
/* =====================================================================
   ===================  EDIT KONTEN DI SINI  ============================
   Isi: Pertidaksamaan Linear Satu Variabel (Matematika, Kelas VIII). Mengikuti Bab 3 bagian C dan D Buku Siswa Matematika Kelas VIII Kurikulum Merdeka.
   WAKTU: tiap pertemuan 2 JP x 35 menit = 70 menit, seluruhnya 3 pertemuan = 210 menit.
   Pertemuan 1: konsep, model kalimat, dan garis bilangan. Pertemuan 2: sifat-sifat dan menyelesaikan. Pertemuan 3: masalah sehari-hari.
   Slide garisbilangan, sifatpt, ujinilai, dan batas dijelaskan di mesin/ptlsv.js.
   ===================================================================== */
const CONFIG = {
  judul: 'Pertidaksamaan Linear Satu Variabel', mapel: 'Matematika', kelas: 'VIII', fase: 'D',
  guru: 'Pak Hazz', sekolah: 'MTs An-Nawawi 01 Berjan', jenjang: 'mts', model: 'discovery',
  id: 'ptlsv', singkat: 'PtLSV', pertemuan: 3, jp: 2, menitJP: 35,
  tp: { TP1: 'Membuat model pertidaksamaan linear satu variabel dari kalimat dan menyajikan himpunan penyelesaiannya pada garis bilangan.', TP2: 'Menyelesaikan pertidaksamaan linear satu variabel dengan sifat-sifat pertidaksamaan.', TP3: 'Menyelesaikan masalah sehari-hari yang berkaitan dengan pertidaksamaan linear satu variabel.' },
  kbc: { cinta: ['Cinta Allah Swt. dan Rasul-Nya', 'Cinta Diri dan Sesama Manusia'], dpl: ['Penalaran kritis', 'Kemandirian'],
    integrasi: 'Orang yang dicintai Allah membelanjakan hartanya tidak berlebihan dan tidak kikir, tetapi di tengah-tengahnya (QS. Al-Furqan: 67). Batas belanja seperti "paling banyak Rp30.000" adalah pertidaksamaan. Santri yang mengatur uang saku dengan batas yang jelas sedang belajar hidup secukupnya.',
    nilai: { t: 'Uang sakumu Rp50.000 seminggu. Kamu ingin membeli kitab Rp18.000 dan menyisakan paling sedikit Rp20.000 untuk kebutuhan lain. Berapa paling banyak uang untuk jajan? Apa sikapmu?', contoh: '18.000 + j ≤ 50.000 − 20.000, jadi j ≤ 12.000. Aku jajan secukupnya, tidak berlebihan, seperti pesan QS. Al-Furqan: 67.' } }
};

const PENENTU_CAT = 'Pertanyaan penentu. 1 menit berpikir sendiri, angkat kartu bersama, hitung, buka jawaban. 80% ke atas: lanjut. 50 sampai 79%: murid saling menjelaskan alasan 2 menit, lalu soal lain. Di bawah 50%: tekan tombol Ulang. Yang dibahas adalah alasannya, bukan siapa yang salah. Tanpa kartu: jari 1 sampai 4.';
const TIKET_CAT = 'Tiga menit mengerjakan, dua menit mencocokkan. Minta murid yang benar 2 atau 3 soal mengangkat tangan, lalu ketik jumlahnya. Bila di bawah 80%, tujuan ini ditandai "perlu diulang" saat pertemuan diakhiri lewat Ruang guru.';
const JALUR_CAT = 'Diferensiasi proses: tujuan sama, titik mulai dan bantuannya berbeda. Dampingi dulu kelompok Mengisi. Tombol Petunjuk dan Jawaban bekerja per tingkat. Soal baru mengganti semua soal dengan angka lain.';
const JALUR_TUGAS = ['Boleh memakai petunjuk dan menggambar garis bilangan dulu. Dua benar tanpa petunjuk? Pindah ke Menambah.', 'Tulis langkahnya runtut ke bawah dan sebutkan sifat yang dipakai. Dua benar berturut-turut? Pindah ke Berbagi.', 'Selesaikan, lalu dampingi satu teman di tingkat Mengisi. Beri pertanyaan, bukan jawaban.'];
const AJAK_TIKET = 'Kerjakan sendiri di selembar kertas. Hasilnya dipakai untuk menyiapkan pertemuan berikutnya.';
const baris = t => t.split(' | ').join('<br>');

const SLIDES = [
  /* ===== PERTEMUAN 1: KONSEP, MODEL KALIMAT, DAN GARIS BILANGAN ===== */
  { tipe: 'judul', waktu: 3, n: 'Buka', p: 1, judul: 'Pertidaksamaan Linear Satu Variabel',
    pasang: w => { adeganRambu(w).tampil(2); w.querySelector('svg').setAttribute('preserveAspectRatio', 'xMidYMid meet'); }, sub: 'Rambu kecepatan di jalan tol, tanda yang berbalik di papan tulis, dan uang saku di koperasi pondok. Bagaimana menuliskan batas "paling banyak" dan "paling sedikit"?',
    catatan: 'Materi ini tiga pertemuan: konsep dan garis bilangan; sifat-sifat dan menyelesaikan; masalah sehari-hari. Murid sudah belajar PLSV, jadi banyak langkah terasa mirip. Tekan Mulai jam saat pelajaran dimulai.' },
  { tipe: 'materi', id: 'tujuan', waktu: 2, n: 'Buka', p: 1, label: 'Tujuan', judul: 'Apa yang akan kamu capai di materi ini?', penanda: 'TP', poin: [CONFIG.tp.TP1, CONFIG.tp.TP2, CONFIG.tp.TP3],
    catatan: 'Tujuan pembelajaran ini rumusan kerja; cocokkan dengan CP dan ATP resmi madrasah.' },

  { tipe: 'cek', id: 'cek', waktu: 6, n: 'Buka', p: 1, label: 'Cek awal', judul: 'Seberapa isi gelasmu hari ini?', gelas: 'Gelas setiap orang tidak sama penuh, dan itu wajar. Kita lihat dulu isinya, lalu kita isi bersama.',
    soal: 'Kerjakan tiga soal ini di buku, sendiri, 3 menit. Tidak dinilai.',
    butir: [{ t: 'Selesaikan x + 5 = 12.', j: 'x = 7' }, { t: 'Selesaikan 2x = −8.', j: 'x = −4' }, { t: 'Mana yang lebih besar: −3 atau −7?', j: '−3 (lebih ke kanan pada garis bilangan)' }],
    jalur: ['PLSV satu langkah, dengan petunjuk', 'PLSV dengan bilangan negatif', 'Membandingkan bilangan negatif, lalu membantu teman'],
    catatan: 'Nomor 3 paling penting hari ini: banyak murid mengira −7 lebih besar dari −3. Bahas dengan garis bilangan bila banyak yang keliru.' },

  { tipe: 'cerita', id: 'cerita1', waktu: 5, n: 'Niteni', p: 1, label: 'Dunia nyata', judul: 'Rambu di jalan tol', adegan: adeganRambu, detik: 60,
    kisah: ['Rombongan ziarah pondok naik bus lewat jalan tol.', 'Di tepi jalan ada rambu: kecepatan paling tinggi 100 km/jam dan paling rendah 60 km/jam.', 'Sopir harus menjaga kecepatan bus di antara kedua batas itu.'],
    tanya: '<b>Bagaimana menuliskan "paling tinggi 100 km/jam" dengan simbol matematika?</b> Bolehkah tepat 100 km/jam?',
    catatan: 'Sesuai Ayo Bereksplorasi buku (rambu tol 60 dan 100 km/jam). Tampung jawaban murid: v ≤ 100 dan v ≥ 60. Tanyakan beda "kurang dari" dan "paling tinggi".' },

  { tipe: 'garisbilangan', id: 'eks1', waktu: 12, n: 'Niteni', p: 1, label: 'Eksplorasi', judul: 'Menggambar penyelesaian pada garis bilangan',
    soal: [{ n: '1. Simbol', bentuk: [{ t: 'x ≥ 4', op: '>=', k: 4 }, { t: 'x > 4', op: '>', k: 4 }, { t: 'x ≤ −3', op: '<=', k: -3 }, { t: 'x < −3', op: '<', k: -3 }], tanya: 'Tentukan bulatan dan arahnya, lalu periksa. Selesaikan keempatnya.', a: '● bila batasnya ikut (≤, ≥), ○ bila tidak ikut (<, >). Ke kanan untuk "lebih", ke kiri untuk "kurang".' },
           { n: '2. Kalimat', bentuk: [{ t: 'x paling sedikit 2', op: '>=', k: 2 }, { t: 'x kurang dari 5', op: '<', k: 5 }, { t: 'x tidak lebih dari −1', op: '<=', k: -1 }, { t: 'x lebih dari −6', op: '>', k: -6 }], tanya: 'Sekarang dari kalimat. Ubah dulu ke simbol.', a: 'Paling sedikit: ≥. Tidak lebih dari: ≤. Kurang dari: <. Lebih dari: >.' }],
    catatan: 'Minta murid menebak bersama dengan jari (kiri/kanan, kepal/terbuka) sebelum menekan Periksa.' },

  { tipe: 'konsep', id: 'konsep1', waktu: 8, n: 'Niteni', p: 1, label: 'Konsep', judul: 'Pertidaksamaan linear satu variabel',
    tab: [{ n: 'Arti', h: '<p>Kalimat terbuka dengan satu variabel berpangkat satu yang memakai tanda &lt;, &gt;, ≤, atau ≥. Contoh: 2x − 5 &lt; 7.</p>' },
          { n: 'Simbol dan kata', h: '<ul><li>&lt; kurang dari</li><li>&gt; lebih dari</li><li>≤ kurang dari atau sama dengan, paling banyak, tidak lebih dari</li><li>≥ lebih dari atau sama dengan, paling sedikit, tidak kurang dari</li></ul>' },
          { n: 'Garis bilangan', h: '<p>● bilangan batas ikut. ○ bilangan batas tidak ikut. Penyelesaiannya tak terhingga banyaknya, jadi digambar sebagai sinar.</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>"Paling banyak 58" ditulis p &lt; 58.</b> Tepat 58 masih boleh: p ≤ 58.</li><li><b>Penyelesaian hanya satu bilangan.</b> Penyelesaian pertidaksamaan berupa banyak bilangan.</li><li><b>x &gt; −5 digambar ke kiri.</b> Bilangan yang lebih dari −5 ada di kanannya.</li></ul>' }],
    catatan: 'Ajak murid membaca x ≤ 43 dan 43 ≥ x: keduanya setara (Ayo Berpikir Kritis buku).' },

  { tipe: 'langkah', id: 'contoh1', waktu: 8, n: 'Nirokke', p: 1, label: 'Contoh', judul: 'Dari kalimat ke model dan garis bilangan',
    soal: '(1) Bilangan k dikurangi 4 hasilnya tidak lebih dari 9. (2) Bus memuat paling banyak 58 penumpang. (3) Gambar penyelesaian x > −5.',
    langkah: [['Kalimat 1', baris('k dikurangi 4: k − 4 | tidak lebih dari 9: ≤ 9 | k − 4 ≤ 9')], ['Kalimat 2', baris('banyak penumpang p | paling banyak 58: p ≤ 58')], ['Garis bilangan', baris('x > −5 | bulatan kosong di −5 | arah ke kanan')]],
    gambar: k => k >= 2 ? garisSVG('>', -5, 'Penyelesaian x > −5', 'x > −5') : rumusT(k >= 1 ? ['banyak penumpang: p', 'paling banyak 58', 'p ≤ 58'] : ['k dikurangi 4', 'tidak lebih dari 9', 'k − 4 ≤ 9'], k >= 1 ? 'Kalimat 2' : 'Kalimat 1'),
    catatan: 'Sesuai Contoh 3.5 buku. Tanyakan: apakah p boleh berupa pecahan? Banyak penumpang harus bilangan cacah.' },

  { tipe: 'pasangkan', id: 'pasang1', waktu: 4, n: 'Nirokke', p: 1, label: 'Aktivitas', judul: 'Pasangkan kalimat dengan modelnya', instruksi: 'Ketuk satu kalimat di kiri, lalu modelnya di kanan.',
    pasangan: [{ k: 'Usia peserta paling sedikit 12 tahun', r: 'u ≥ 12' }, { k: 'Muatan kurang dari 50 kg', r: 'm < 50' }, { k: 'Uang jajan tidak lebih dari Rp10.000', r: 'j ≤ 10.000' }, { k: 'Nilai lebih dari 75', r: 'n > 75' }],
    catatan: 'Minta murid menggaris bawahi kata kuncinya di buku.' },

  { tipe: 'penentu', id: 'penentu1', waktu: 5, n: 'Nirokke', p: 1, label: 'Penentu', judul: 'Model dan garis bilangan', tp: ['TP1'], ulang: 'eks1',
    soal: [{ id: 'P-01', tp: 'TP1', soal: '"Kapasitas aula paling banyak 300 orang." Jika banyak orang a, modelnya …', kunci: 0, alasan: '"Paling banyak" berarti tepat 300 masih boleh: a ≤ 300.',
             opsi: [{ t: 'a ≤ 300' }, { t: 'a < 300', s: 'Tepat 300 orang masih boleh; pakai ≤.' }, { t: 'a ≥ 300', s: '"Paling banyak" membatasi dari atas.' }, { t: 'a = 300', s: 'Kurang dari 300 orang juga boleh.' }] },
           { id: 'P-02', tp: 'TP1', soal: 'Garis bilangan dengan bulatan kosong di 2 dan arah ke kiri menggambarkan …', kunci: 0, alasan: 'Bulatan kosong: 2 tidak ikut. Arah kiri: lebih kecil dari 2. Jadi x < 2.',
             opsi: [{ t: 'x < 2' }, { t: 'x ≤ 2', s: 'Bulatan kosong berarti 2 tidak ikut.' }, { t: 'x > 2', s: 'Arah ke kiri berarti lebih kecil.' }, { t: 'x ≥ 2', s: 'Bulatannya kosong dan arahnya ke kiri.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur1', waktu: 12, n: 'Nirokke', p: 1, label: 'Latihan bertingkat', judul: 'Isi gelasmu dari tempatmu sekarang', durasi: 600, banyak: [2, 2, 1], tag: 'konsep', soal: 'Kerjakan soal di tingkatmu. <b>Garis bawahi kata kuncinya.</b>', tugas: JALUR_TUGAS, catatan: '10 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket1', waktu: 5, n: 'Tiket', p: 1, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP1', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'Tulis modelnya: "berat badan b paling sedikit 40 kg".', j: 'b ≥ 40' }, { t: 'Gambar garis bilangan x ≤ 3.', j: '● di 3, arah ke kiri' }, { t: 'Apakah 5 termasuk penyelesaian x < 5?', j: 'Tidak; 5 tidak kurang dari 5' }], catatan: TIKET_CAT },

  /* ===== PERTEMUAN 2: SIFAT-SIFAT DAN MENYELESAIKAN ===== */
  { tipe: 'ingat', id: 'ingat2', waktu: 5, n: 'Ingat', p: 2, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP1'],
    soal: [{ t: 'Model "x tidak kurang dari 7"?', j: 'x ≥ 7' }, { t: 'Garis bilangan ○ di −1, arah kanan?', j: 'x > −1' }, { t: 'Selesaikan 3x − 2 = 10.', j: 'x = 4' }, { t: 'Soal lama: hitung −2 × (−5).', j: '10' }],
    catatan: 'Nomor 3 mengingatkan langkah PLSV yang dipakai lagi hari ini. Nomor 4 menyiapkan perkalian dengan bilangan negatif.' },

  { tipe: 'cerita', id: 'cerita2', waktu: 6, n: 'Niteni', p: 2, label: 'Dunia nyata', judul: 'Tanda yang berbalik di papan tulis', adegan: adeganPapan, detik: 60,
    kisah: ['Ustaz menulis 2 < 5 di papan tulis. Semua santri setuju.', 'Ustaz menambahkan 3 pada kedua ruas: 5 < 8. Tandanya tetap.', 'Lalu kedua ruas dikali −1: −2 dan −5. Santri mulai berdebat.'],
    tanya: '<b>Mana yang benar: −2 < −5 atau −2 > −5?</b> Mengapa?',
    catatan: 'Biarkan murid berdebat sebentar, lalu tunjuk garis bilangan: −2 di kanan −5, jadi −2 > −5. Eksplorasi berikutnya memeriksa semua operasi.' },

  { tipe: 'sifatpt', id: 'eks2', waktu: 12, n: 'Niteni', p: 2, label: 'Eksplorasi', judul: 'Operasi yang membalik tanda',
    soal: [{ n: '1. 2 < 5', kiri: 2, kanan: 5, tanya: 'Kenai kedua ruas dengan operasi yang sama. Coba paling sedikit dua operasi biasa dan satu perkalian negatif.', a: 'Menambah, mengurangi, mengali, atau membagi kedua ruas dengan bilangan positif tidak mengubah tanda. Mengali atau membagi dengan bilangan negatif membalik tanda.' },
           { n: '2. −4 < 6', kiri: -4, kanan: 6, tanya: 'Apakah aturannya tetap sama bila salah satu bilangannya negatif?', a: 'Aturannya sama: −4 < 6 menjadi 4 > −6 bila dikali −1. Pada garis bilangan, perkalian dengan bilangan negatif mencerminkan kedua titik terhadap 0, sehingga urutannya terbalik.' }],
    catatan: 'Sesuai Tahukah Kalian di buku (sifat pertidaksamaan). Tanyakan: mengapa perkalian negatif membalik? Arahkan ke gambar pencerminan terhadap 0.' },

  { tipe: 'konsep', id: 'konsep2', waktu: 8, n: 'Niteni', p: 2, label: 'Konsep', judul: 'Sifat-sifat dan langkah menyelesaikan',
    tab: [{ n: 'Tambah dan kurang', h: '<p class="formula">a &lt; b → a + c &lt; b + c</p><p>Tanda tetap.</p>' },
          { n: 'Kali positif', h: '<p class="formula">a &lt; b, c &gt; 0 → ac &lt; bc</p><p>Tanda tetap. Begitu pula dibagi bilangan positif.</p>' },
          { n: 'Kali negatif', h: '<p class="formula">a &lt; b, c &lt; 0 → ac &gt; bc</p><p><b>Tanda berbalik.</b> Begitu pula dibagi bilangan negatif.</p>' },
          { n: 'Langkah', h: '<ol><li>Hilangkan kurung.</li><li>Kumpulkan suku x di satu ruas, bilangan di ruas lain.</li><li>Bagi dengan koefisien x; balik tanda bila koefisiennya negatif.</li><li>Gambar penyelesaiannya.</li></ol>' },
          { n: 'Salah kaprah', h: '<ul><li><b>−2x &lt; 6 menjadi x &lt; −3.</b> Dibagi −2, tandanya berbalik: x &gt; −3.</li><li><b>Membalik tanda saat mengurangi bilangan negatif.</b> Hanya mengali atau membagi dengan negatif yang membalik.</li></ul>' }],
    catatan: 'Bandingkan dengan PLSV: langkahnya sama, kecuali aturan membalik tanda.' },

  { tipe: 'ujinilai', id: 'eks2b', waktu: 10, n: 'Niteni', p: 2, label: 'Eksplorasi', judul: 'Menguji nilai, lalu menyelesaikan',
    soal: [{ n: '1. 2x − 5 < 7', A: 2, B: -5, C: 7, op: '<', tanya: 'Uji beberapa nilai x, lalu selesaikan dengan sifat. Coba paling sedikit empat nilai.', a: 'Nilai yang memenuhi semuanya kurang dari 6, sama dengan hasil penyelesaian x < 6. Pengujian nilai berguna untuk memeriksa jawaban.' },
           { n: '2. −2x + 3 ≥ 9', A: -2, B: 3, C: 9, op: '>=', tanya: 'Uji nilai positif dan negatif. Di sisi mana penyelesaiannya?', a: '−2x ≥ 6, lalu dibagi −2 sehingga tanda berbalik: x ≤ −3. Pengujian membuktikannya: x = −4 memenuhi, x = 0 tidak.' }],
    catatan: 'Pada soal 2, banyak murid menduga x ≥ −3. Biarkan mereka menguji x = 0 dan x = −4 dulu sebelum menekan Selesaikan.' },

  { tipe: 'langkah', id: 'contoh2', waktu: 7, n: 'Nirokke', p: 2, label: 'Contoh', judul: 'Menyelesaikan pertidaksamaan',
    soal: 'Selesaikan (1) 3x − 4 ≥ x + 6 dan (2) −3(x − 2) < 12.',
    langkah: [['Soal 1', baris('3x − x ≥ 6 + 4 | 2x ≥ 10 | x ≥ 5')], ['Soal 2: hilangkan kurung', baris('−3x + 6 < 12 | −3x < 6')], ['Bagi dengan −3', baris('x > −2 | (tanda berbalik)')]],
    gambar: k => k >= 2 ? garisSVG('>', -2, 'Penyelesaian soal 2', 'x > −2') : garisSVG('>=', 5, 'Penyelesaian soal 1', 'x ≥ 5'),
    catatan: 'Mirip Contoh 3.6 buku. Periksa soal 2 dengan x = 0: −3(0 − 2) = 6 < 12, memenuhi.' },

  { tipe: 'benar-salah', id: 'bs2', waktu: 4, n: 'Nirokke', p: 2, label: 'Kuis cepat', judul: 'Benar atau salah?',
    pernyataan: [{ t: 'Bila kedua ruas ditambah 5, tanda pertidaksamaan tetap.', j: true, a: 'Menambah bilangan yang sama tidak mengubah tanda.' }, { t: 'Penyelesaian −x > 4 adalah x > −4.', j: false, a: 'Dikali −1, tanda berbalik: x < −4.' }, { t: 'Penyelesaian 4x ≤ −12 adalah x ≤ −3.', j: true, a: 'Dibagi 4 (positif), tanda tetap.' }, { t: 'Bila kedua ruas dikurangi −3, tanda berbalik.', j: false, a: 'Mengurangi tidak membalik tanda; hanya mengali atau membagi dengan negatif.' }],
    catatan: 'Murid menjawab dulu di buku, baru ketuk jawaban.' },

  { tipe: 'penentu', id: 'penentu2', waktu: 5, n: 'Nirokke', p: 2, label: 'Penentu', judul: 'Menyelesaikan', tp: ['TP2'], ulang: 'eks2',
    soal: [{ id: 'P-03', tp: 'TP2', soal: 'Penyelesaian −4x < 20 adalah …', kunci: 0, alasan: 'Dibagi −4, tanda berbalik: x > −5.',
             opsi: [{ t: 'x > −5' }, { t: 'x < −5', s: 'Dibagi bilangan negatif, tanda harus berbalik.' }, { t: 'x > 5', s: '20 : (−4) = −5, bukan 5.' }, { t: 'x < 5', s: 'Tanda berbalik dan hasil baginya −5.' }] },
           { id: 'P-04', tp: 'TP2', soal: 'Penyelesaian 5x − 3 ≥ 2x + 9 adalah …', kunci: 0, alasan: '3x ≥ 12, jadi x ≥ 4.',
             opsi: [{ t: 'x ≥ 4' }, { t: 'x ≤ 4', s: 'Dibagi 3 (positif), tanda tetap.' }, { t: 'x ≥ 2', s: '9 + 3 = 12, bukan 6.' }, { t: 'x ≥ 12/7', s: 'Suku 2x dipindah dengan dikurangkan, bukan dijumlahkan.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur2', waktu: 8, n: 'Nirokke', p: 2, label: 'Latihan bertingkat', judul: 'Lanjutkan isi gelasmu', durasi: 360, banyak: [2, 2, 1], tag: 'sifat', soal: 'Kerjakan soal di tingkatmu. <b>Dibagi negatif? Balik tandanya.</b>', tugas: JALUR_TUGAS, catatan: '6 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket2', waktu: 5, n: 'Tiket', p: 2, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP2', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'Selesaikan x + 7 > 3.', j: 'x > −4' }, { t: 'Selesaikan −3x ≤ 12.', j: 'x ≥ −4' }, { t: 'Selesaikan 2(x + 1) < 10.', j: 'x < 4' }], catatan: TIKET_CAT },

  /* ===== PERTEMUAN 3: MASALAH SEHARI-HARI ===== */
  { tipe: 'ingat', id: 'ingat3', waktu: 5, n: 'Ingat', p: 3, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP2'],
    soal: [{ t: 'Selesaikan 4x − 1 ≥ 11.', j: 'x ≥ 3' }, { t: 'Selesaikan −x + 2 < 5.', j: 'x > −3' }, { t: 'Model "paling banyak 8 buku"?', j: 'b ≤ 8' }, { t: 'Soal lama: hitung 50.000 − 18.000.', j: '32.000' }],
    catatan: 'Nomor 4 langsung dipakai pada cerita koperasi.' },

  { tipe: 'cerita', id: 'cerita3', waktu: 6, n: 'Niteni', p: 3, label: 'Dunia nyata', judul: 'Belanja di koperasi pondok', adegan: adeganKoperasi, detik: 60,
    kisah: ['Uang Ahmad tinggal Rp50.000 untuk keperluan sekolah.', 'Ia harus membeli kitab seharga Rp18.000.', 'Sisanya untuk buku tulis seharga Rp4.000 per buah.'],
    tanya: '<b>Paling banyak berapa buku tulis yang bisa dibeli Ahmad?</b> Tulis model pertidaksamaannya.',
    catatan: 'Model: 18.000 + 4.000b ≤ 50.000, jadi b ≤ 8. Tanyakan: bolehkah b = 8,5? Banyak buku harus bilangan cacah.' },

  { tipe: 'batas', id: 'eks3', waktu: 12, n: 'Niteni', p: 3, label: 'Eksplorasi', judul: 'Mencari batas terbesar dan terkecil',
    soal: [{ n: '1. Buku tulis', tetap: 18000, per: 4000, batas: 50000, op: '<=', min: 0, max: 12, rupiah: true, nama: 'banyak buku', tanya: 'Tambah banyak buku satu per satu. Cari banyak buku terbesar yang masih memenuhi, dan lihat apa yang terjadi bila ditambah satu lagi.', a: '18.000 + 4.000b ≤ 50.000, jadi 4.000b ≤ 32.000 dan b ≤ 8. Paling banyak 8 buku; buku ke-9 membuat belanja Rp54.000, melebihi uang.' },
           { n: '2. Nilai rata-rata', tetap: 367, per: 1, batas: 450, op: '>=', min: 70, max: 100, mulai: 75, langkah: 5, nama: 'nilai tes ke-5', tanya: 'Nadia mendapat nilai 97, 82, 89, 99. Agar rata-rata lima tes paling sedikit 90, jumlah nilainya harus paling sedikit 450. Cari nilai tes ke-5 terkecil.', a: '367 + n ≥ 450, jadi n ≥ 83. Nadia perlu nilai paling sedikit 83 pada tes ke-5.' }],
    catatan: 'Soal 2 dari Soal Latihan 3.3 nomor 5 buku. Tanyakan mengapa batasnya 450: rata-rata 90 dari 5 tes berarti jumlah 5 × 90.' },

  { tipe: 'konsep', id: 'konsep3', waktu: 6, n: 'Niteni', p: 3, label: 'Konsep', judul: 'Langkah memecahkan masalah pertidaksamaan',
    tab: [{ n: 'Langkah', h: '<ol><li>Tentukan variabelnya.</li><li>Ubah kata kunci menjadi simbol.</li><li>Buat model, lalu selesaikan.</li><li>Jawab sesuai konteks: bilangan cacah, bulat, atau boleh pecahan?</li></ol>' },
          { n: 'Kata kunci', h: '<ul><li>paling banyak, maksimal, tidak lebih dari: ≤</li><li>paling sedikit, minimal, tidak kurang dari: ≥</li><li>kurang dari, di bawah: &lt;</li><li>lebih dari, di atas: &gt;</li></ul>' },
          { n: 'Salah kaprah', h: '<ul><li><b>b ≤ 18,8 dijawab 19 karung.</b> 19 karung melebihi batas; jawabannya 18.</li><li><b>Lupa batas yang sudah terpakai.</b> Muatan sopir atau barang yang sudah dibeli ikut dihitung.</li></ul>' }],
    catatan: 'Tekankan langkah 4: hasil penyelesaian sering harus dibulatkan ke bawah (paling banyak) atau ke atas (paling sedikit).' },

  { tipe: 'langkah', id: 'contoh3', waktu: 7, n: 'Nirokke', p: 3, label: 'Contoh', judul: 'Dua masalah pertidaksamaan',
    soal: '(1) Syarat Pramuka Penggalang: usia di bawah 16 tahun. Bila kamu ingin tetap memenuhi syarat 3 tahun lagi, berapa usiamu sekarang? (2) Mobil bak memuat paling banyak 1.000 kg. Sopirnya 60 kg. Berapa karung beras 50 kg paling banyak bisa diangkut?',
    langkah: [['Pramuka', baris('x + 3 < 16 | x < 13 | usia sekarang di bawah 13 tahun')], ['Model muatan', baris('60 + 50k ≤ 1.000 | 50k ≤ 940 | k ≤ 18,8')], ['Jawab sesuai konteks', baris('banyak karung bilangan cacah | paling banyak 18 karung')]],
    gambar: k => rumusT(k >= 1 ? ['60 + 50k ≤ 1.000', 'k ≤ 18,8', k >= 2 ? 'paling banyak 18 karung' : 'k bilangan cacah?'] : ['x + 3 < 16', 'x < 13'], k >= 1 ? 'Muatan mobil bak' : 'Syarat Pramuka'),
    catatan: 'Soal 1 dari Ayo Bereksplorasi buku bagian D. Tanyakan: mengapa bukan 19 karung? 60 + 50 × 19 = 1.010 kg.' },

  { tipe: 'penentu', id: 'penentu3', waktu: 5, n: 'Nirokke', p: 3, label: 'Penentu', judul: 'Masalah sehari-hari', tp: ['TP3'], ulang: 'eks3',
    soal: [{ id: 'P-05', tp: 'TP3', soal: 'Lift memuat paling banyak 500 kg. Petugas 70 kg membawa kardus 30 kg per buah. Kardus paling banyak …', kunci: 0, alasan: '70 + 30k ≤ 500, 30k ≤ 430, k ≤ 14,3. Paling banyak 14 kardus.',
             opsi: [{ t: '14 kardus' }, { t: '15 kardus', s: '70 + 30 × 15 = 520 kg, melebihi batas.' }, { t: '16 kardus', s: 'Itu 500 : 30 ≈ 16,7 dibulatkan ke bawah; berat petugas belum dihitung.' }, { t: '17 kardus', s: 'Berat petugas belum dihitung dan hasilnya dibulatkan ke atas.' }] },
           { id: 'P-06', tp: 'TP3', soal: 'Agar lulus, rata-rata 3 tes paling sedikit 80. Nilai Umar 72 dan 84. Nilai tes ketiga paling sedikit …', kunci: 0, alasan: '72 + 84 + n ≥ 240, jadi n ≥ 84.',
             opsi: [{ t: '84' }, { t: '80', s: 'Rata-rata 80 butuh jumlah 240, bukan nilai 80.' }, { t: '78', s: 'Itu rata-rata 72 dan 84; hitung dari jumlah 240.' }, { t: '88', s: 'Periksa: 72 + 84 + 88 = 244, lebih dari yang perlu.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur3', waktu: 8, n: 'Nirokke', p: 3, label: 'Latihan bertingkat', judul: 'Lanjutkan isi gelasmu', durasi: 360, banyak: [2, 2, 1], tag: 'masalah', soal: 'Kerjakan soal di tingkatmu. <b>Jawab sesuai konteks.</b>', tugas: JALUR_TUGAS, catatan: '6 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'juara', id: 'juara', waktu: 6, n: 'Nambahi', p: 3, label: 'Soal juara', judul: 'Pilih satu soal, pikirkan sampai tuntas', durasi: 300,
    aturan: 'Lima menit. Dua menit pertama tanpa petunjuk. Tulis yang sudah dicoba, termasuk yang gagal.',
    soal: [{ id: 'J-01', tp: 'TP3', judul: 'Bus rombongan', t: 'Lima bus mengangkut rombongan ziarah. Setiap bus memuat paling banyak 58 orang. Sudah terdaftar 263 santri dan 12 ustaz.<br><br><b>a.</b> Tulis model pertidaksamaan banyak pendaftar tambahan t.<br><b>b.</b> Paling banyak berapa pendaftar tambahan?<br><b>c.</b> Bila satu bus batal, cukupkah empat bus untuk yang sudah terdaftar? Jelaskan.', petunjuk: ['Kapasitas lima bus 5 × 58.', '263 + 12 + t ≤ 290.'],
             jawab: '<b>a.</b> 275 + t ≤ 290. <b>b.</b> t ≤ 15, paling banyak 15 orang. <b>c.</b> Tidak; empat bus memuat 232 orang, kurang dari 275.' },
           { id: 'J-02', tp: 'TP2', judul: 'Kolam ikan', t: 'Kolam berbentuk balok berukuran panjang 5 m, lebar 3 m, dan dalam (x + 2) m. Volumenya tidak kurang dari 60 m³.<br><br><b>a.</b> Tulis model pertidaksamaannya.<br><b>b.</b> Selesaikan untuk x.<br><b>c.</b> Berapa kedalaman kolam paling dangkal?', petunjuk: ['Volume = 5 × 3 × (x + 2).', '15(x + 2) ≥ 60.'],
             jawab: '<b>a.</b> 15(x + 2) ≥ 60. <b>b.</b> x + 2 ≥ 4, x ≥ 2. <b>c.</b> Kedalaman x + 2 paling sedikit 4 m.' },
           { id: 'J-03', tp: 'TP2', judul: 'Tanda yang terbalik', t: 'Rafi menyelesaikan 6 − 2x > 10 seperti ini: −2x > 4, lalu x > −2.<br><br><b>a.</b> Di mana kesalahan Rafi?<br><b>b.</b> Tuliskan penyelesaian yang benar.<br><b>c.</b> Uji dengan x = 0 dan x = −3 untuk membuktikan jawabanmu.', petunjuk: ['Ada pembagian dengan bilangan negatif.', 'Uji: 6 − 2(0) dan 6 − 2(−3).'],
             jawab: '<b>a.</b> Saat dibagi −2, tanda tidak dibalik. <b>b.</b> x < −2. <b>c.</b> x = 0: 6 > 10 salah; x = −3: 12 > 10 benar. Jadi penyelesaiannya di kiri −2.' }],
    catatan: 'J-01 dan J-02 diadaptasi dari Soal Latihan 3.3 buku. Soal yang tidak terpakai menjadi tugas asrama.' },

  { tipe: 'karya', id: 'karya', waktu: 7, n: 'Nambahi', p: 3, label: 'Karya', judul: 'Pilih bentuk karyamu', durasi: 300,
    soal: 'Tunjukkan pemahamanmu dengan cara yang paling kamu sukai. Kelompok 3 atau 4 santri, cukup setengah halaman buku.',
    pilihan: [
      { t: '<b>Poster "Baca tandanya"</b>: dua kalimat, tanda, dan garis bilangannya.', c: 'Paling banyak 5: x ≤ 5, bulatan penuh. Kurang dari 5: x < 5, bulatan kosong.' },
      { t: '<b>Soal cerita belanja</b> dengan pertidaksamaan, lengkap dengan kuncinya.', c: 'Uang Rp20.000, satu buku Rp4.500. Kunci: 4.500x ≤ 20.000, x ≤ 4,44…, jadi paling banyak 4 buku.' },
      { t: 'Jelaskan <b>mengapa tandanya berbalik</b> saat dikali −1.', c: '2 < 5, tetapi −2 > −5. Di garis bilangan, urutannya terbalik setelah dikali −1.' }],
    catatan: 'Nambahi dan diferensiasi produk: kelompok memilih menggambar, menulis, atau berbicara. Kriterianya sama untuk ketiganya: benar, jelas, ada alasan. 5 menit bekerja, 2 menit bertukar karya dengan kelompok sebelah; yang memilih berbicara menyampaikannya saat bertukar. Ketuk Contoh hanya bila kelompok buntu. Karya yang belum selesai diteruskan di asrama.' },

  { tipe: 'refleksi', id: 'refleksi', waktu: 3, n: 'Tutup', p: 3, label: 'Refleksi', judul: 'Sekarang, seberapa penuh gelasmu?',
    tujuan: [{ t: 'Aku bisa membuat model pertidaksamaan dan menggambarnya pada garis bilangan.', ulang: 'eks1' }, { t: 'Aku bisa menyelesaikan pertidaksamaan, termasuk saat tanda harus dibalik.', ulang: 'eks2' }, { t: 'Aku bisa memecahkan masalah sehari-hari dengan pertidaksamaan.', ulang: 'eks3' }],
    tiket: 'Jelaskan kepada temanmu: <b>kapan tanda pertidaksamaan harus dibalik, dan mengapa?</b>',
    contoh: 'Saat kedua ruas dikali atau dibagi bilangan negatif. Misalnya 2 < 5, dikali −1 menjadi −2 dan −5; di garis bilangan −2 di kanan −5, jadi −2 > −5.',
    catatan: 'Penilaian diri 1 menit, penjelasan berpasangan 2 menit.' },

  { tipe: 'ingat', id: 'tiket3', waktu: 4, n: 'Tutup', p: 3, label: 'Tiket keluar', judul: 'Tiga soal penutup', hitung: true, tp: 'TP3', durasi: 180, ajakan: 'Kerjakan sendiri di selembar kertas. Hasilnya menentukan bagian yang diulang sebelum materi berikutnya.',
    soal: [{ t: 'Uang Rp30.000; pulpen Rp3.500 per buah. Paling banyak berapa pulpen?', j: '8 pulpen' }, { t: 'Selesaikan −5x + 1 ≥ 16.', j: 'x ≤ −3' }, { t: 'Rata-rata 2 tes paling sedikit 75; tes pertama 68. Tes kedua paling sedikit?', j: '82' }],
    catatan: TIKET_CAT },

  { tipe: 'rekap', waktu: 1, n: 'Tutup', p: 3, label: 'Rekap', judul: 'Hasil belajarmu di materi ini', catatan: 'Tutup dengan rekap. Tandai "Materi ini sudah selesai" saat mengakhiri pertemuan.' },

  /* ===== TAMBAHAN ===== */
  { tipe: 'benar-salah', id: 'bs3', waktu: 0, n: 'Tambahan', p: 0, label: 'Kuis cepat', judul: 'Benar atau salah?',
    pernyataan: [{ t: '"Minimal 75" ditulis n ≥ 75.', j: true, a: 'Minimal berarti paling sedikit: ≥.' }, { t: 'Bila k ≤ 18,8 dan k banyak karung, maka paling banyak 19 karung.', j: false, a: '19 melebihi 18,8; jawabannya 18 karung.' }, { t: 'Tiket Rp15.000 per orang dan uang Rp100.000 cukup untuk 7 orang.', j: false, a: '15.000 × 7 = 105.000 > 100.000; paling banyak 6 orang.' }, { t: 'Bila n ≥ 82,4 dan n nilai bulat, nilai terkecilnya 83.', j: true, a: '82 kurang dari 82,4; jadi 83.' }],
    catatan: 'Murid menjawab dulu di buku, baru ketuk jawaban.' },

  { tipe: 'kuis', id: 'kuis', waktu: 0, n: 'Tambahan', p: 0, label: 'Kuis', judul: 'Cek pemahamanmu', jumlah: { 1: 2, 2: 2, 3: 1 }, catatan: 'Lima soal acak dari seluruh materi, jadi dipakai sesudah pertemuan 3.' },
  { tipe: 'latihan', id: 'latihan', waktu: 0, n: 'Tambahan', p: 0, label: 'Latihan tambahan', judul: 'Soal selalu baru', levelNama: ['Satu langkah', 'Dua langkah', 'Bernalar'], catatan: 'Soal dibuat acak dengan angka berbeda dari seluruh materi.' }
];

/* BANK SOAL. tag: konsep, sifat, masalah. Jawaban berupa bilangan bulat positif. Bentuk butirnya dijelaskan di plsv/isi.js. */
const beda = (o, ulang) => new Set([o.jawab, ...o.salah.map(s => s[0])]).size === o.salah.length + 1 && o.salah.every(s => Number.isInteger(s[0]) && s[0] > 0) && Number.isInteger(o.jawab) && o.jawab > 0 ? o : ulang();
const rpS = v => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const BANK = [
  { id: 'L1-G1', tag: 'konsep', level: 1, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Membuat dan menyelesaikan model dari kalimat', gen() { const a = R(2, 12), x = R(2, 20), b = a + x;
    return beda({ soal: `"Bilangan x ditambah ${a} hasilnya kurang dari ${b}." Penyelesaiannya x < … .`, jawab: x, label: '', salah: [[a + b, `Pindahkan ${a} dengan mengurangkan, bukan menjumlahkan.`], [b, `Itu ruas kanan sebelum ${a} dipindahkan.`], [x + 1, `Periksa: ${b} − ${a} = ${x}.`]], petunjuk: [`Model: x + ${a} < ${b}.`, `Kurangi kedua ruas dengan ${a}.`], langkah: [`x + ${a} < ${b}`, `x < ${b} − ${a}`, `x < ${x}`] }, () => this.gen()); } },
  { id: 'L2-G1', tag: 'konsep', level: 2, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menghitung banyak bilangan bulat penyelesaian', gen() { const a = R(-6, 3), n = R(3, 9), b = a + n, kiri = P(['<=', '<']), kanan = P(['<', '<=']);
    const jml = n + 1 - (kiri === '<' ? 1 : 0) - (kanan === '<' ? 1 : 0), t = v => v < 0 ? `−${-v}` : v;
    return beda({ soal: `Banyak bilangan bulat x yang memenuhi ${t(a)} ${kiri === '<' ? '<' : '≤'} x ${kanan === '<' ? '<' : '≤'} ${t(b)} adalah …`, jawab: jml, label: '', salah: [[n + 1 === jml ? n + 2 : n + 1, 'Periksa apakah kedua batas ikut.'], [n === jml ? n - 1 : n, 'Hitung satu per satu dari batas kiri sampai batas kanan.'], [b, 'Itu batas kanan, bukan banyaknya bilangan.']], petunjuk: ['Tanda ≤ berarti batasnya ikut, tanda < tidak.', 'Tulis semua bilangan bulatnya, lalu hitung.'], langkah: [`batas kiri ${kiri === '<' ? 'tidak ikut' : 'ikut'}, batas kanan ${kanan === '<' ? 'tidak ikut' : 'ikut'}`, `banyaknya ${jml}`] }, () => this.gen()); } },
  { id: 'L3-G1', tag: 'konsep', level: 3, tp: 'TP1', kognitif: 'C4', tipe: 'gen', indikator: 'Menentukan bilangan bulat terkecil penyelesaian', gen() { const k = R(2, 15), d = P([2, 5, 8]);
    return beda({ soal: `Bilangan bulat terkecil yang memenuhi x > ${k},${d} adalah …`, jawab: k + 1, label: '', salah: [[k, `${k} lebih kecil dari ${k},${d}.`], [k + 2, `${k + 1} sudah lebih dari ${k},${d}.`], [k * 10 + d, 'Itu bukan bilangan bulat terdekat; perhatikan komanya.']], petunjuk: ['Bilangan bulat di sekitar batasnya?', `${k} < ${k},${d} < ${k + 1}.`], langkah: [`${k} < ${k},${d} < ${k + 1}`, `bilangan bulat terkecil yang lebih dari ${k},${d} adalah ${k + 1}`] }, () => this.gen()); } },

  { id: 'L1-G2', tag: 'sifat', level: 1, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menyelesaikan pertidaksamaan satu langkah', gen() { const a = R(2, 15), b = R(2, 20);
    return beda({ soal: `Penyelesaian x − ${a} ≥ ${b} adalah x ≥ … .`, jawab: a + b, label: '', salah: [[Math.abs(b - a) || a + b + 1, `Tambahkan ${a} pada kedua ruas, bukan dikurangkan.`], [b, `${a} belum dipindahkan.`], [a * b, 'Pindah ruas dengan menjumlahkan, bukan mengalikan.']], petunjuk: [`Tambahkan ${a} pada kedua ruas.`, 'Menambah tidak mengubah tanda.'], langkah: [`x − ${a} + ${a} ≥ ${b} + ${a}`, `x ≥ ${a + b}`] }, () => this.gen()); } },
  { id: 'L2-G2', tag: 'sifat', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menyelesaikan pertidaksamaan dua langkah', gen() { const a = R(2, 6), x = R(2, 12), b = R(1, 15), c = a * x + b;
    return beda({ soal: `Penyelesaian ${a}x + ${b} ≤ ${c} adalah x ≤ … .`, jawab: x, label: '', salah: [[c - b, `Bagi dulu dengan ${a}.`], [Math.round((c + b) / a) === x ? x + 2 : Math.round((c + b) / a), `${b} dipindah dengan dikurangkan.`], [c, 'Itu ruas kanan sebelum diselesaikan.']], petunjuk: [`Kurangi kedua ruas dengan ${b}.`, `Bagi dengan ${a}; positif, jadi tanda tetap.`], langkah: [`${a}x ≤ ${c} − ${b} = ${c - b}`, `x ≤ ${c - b} : ${a} = ${x}`] }, () => this.gen()); } },
  { id: 'L3-G2', tag: 'sifat', level: 3, tp: 'TP2', kognitif: 'C4', tipe: 'gen', indikator: 'Menyelesaikan pertidaksamaan dengan koefisien negatif', gen() { const a = R(2, 6), x = R(1, 10), b = R(1, 20), c = b - a * x;
    const tc = c < 0 ? `−${-c}` : c;
    return beda({ soal: `Bilangan bulat terbesar yang memenuhi −${a}x + ${b} ≥ ${tc} adalah …`, jawab: x, label: '', salah: [[x + 1, `Periksa: −${a}(${x + 1}) + ${b} = ${b - a * (x + 1)}, kurang dari ${tc}.`], [a * x, `Bagi dengan −${a}, jangan dikalikan.`], [b, 'Itu konstanta di ruas kiri.']], petunjuk: [`−${a}x ≥ ${tc} − ${b} = ${-a * x}.`, `Dibagi −${a}: tanda berbalik.`], langkah: [`−${a}x ≥ ${-a * x < 0 ? '−' + a * x : a * x}`, `x ≤ ${x} (tanda berbalik)`, `terbesar ${x}`] }, () => this.gen()); } },

  { id: 'L1-G3', tag: 'masalah', level: 1, tp: 'TP3', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan sisa kapasitas', gen() { const kap = P([40, 45, 50, 58, 60]), isi = R(10, kap - 3);
    return beda({ soal: `Bus memuat paling banyak ${kap} penumpang. Sudah naik ${isi} orang. Paling banyak berapa orang lagi bisa naik?`, jawab: kap - isi, label: 'orang', salah: [[kap - isi + 1, `Periksa: ${isi} + ${kap - isi + 1} = ${kap + 1}, melebihi.`], [kap, 'Penumpang yang sudah naik ikut dihitung.'], [kap + isi, 'Kurangkan, bukan jumlahkan.']], petunjuk: [`Model: ${isi} + t ≤ ${kap}.`, `t ≤ ${kap} − ${isi}.`], langkah: [`${isi} + t ≤ ${kap}`, `t ≤ ${kap - isi}`] }, () => this.gen()); } },
  { id: 'L2-G3', tag: 'masalah', level: 2, tp: 'TP3', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan banyak barang paling banyak', gen() { const uang = P([20000, 25000, 30000, 40000, 50000]), tetap = P([5000, 8000, 10000, 12000]), per = P([1500, 2000, 2500, 3000, 3500, 4000]); if (tetap >= uang - per) return this.gen();
    const n = Math.floor((uang - tetap) / per); if (n < 2 || (uang - tetap) % per === 0) return this.gen();
    return beda({ soal: `Uang Rp${rpS(uang)}. Sudah dipakai Rp${rpS(tetap)}, sisanya untuk membeli pulpen seharga Rp${rpS(per)} per buah. Paling banyak berapa pulpen?`, jawab: n, label: 'pulpen', salah: [[n + 1, 'Pembulatan ke atas melebihi uang; bulatkan ke bawah.'], [Math.floor(uang / per), 'Uang yang sudah dipakai ikut dihitung.'], [n - 1 > 0 ? n - 1 : n + 2, `Periksa: ${n} pulpen masih cukup.`]], petunjuk: [`Model: ${rpS(tetap)} + ${rpS(per)}p ≤ ${rpS(uang)}.`, 'Banyak pulpen bilangan cacah; bulatkan ke bawah.'], langkah: [`${rpS(per)}p ≤ ${rpS(uang - tetap)}`, `p ≤ ${String(Math.round((uang - tetap) / per * 100) / 100).replace('.', ',')}`, `paling banyak ${n} pulpen`] }, () => this.gen()); } },
  { id: 'L3-G3', tag: 'masalah', level: 3, tp: 'TP3', kognitif: 'C4', tipe: 'gen', indikator: 'Menentukan nilai terkecil dari syarat rata-rata', gen() { const R0 = P([75, 78, 80, 85]), k = P([3, 4]), nil = Array.from({ length: k - 1 }, () => R(65, 95)), jml = nil.reduce((t, v) => t + v, 0), perlu = R0 * k - jml; if (perlu < 60 || perlu > 100) return this.gen();
    return beda({ soal: `Agar lulus, rata-rata ${k} tes paling sedikit ${R0}. Nilai tes sebelumnya ${nil.join(', ')}. Nilai tes terakhir paling sedikit …`, jawab: perlu, label: '', salah: [[R0, `Rata-rata ${R0} butuh jumlah ${R0 * k}, bukan nilai ${R0}.`], [perlu + 1 > 100 ? perlu - 1 : perlu + 1, `Periksa: ${perlu} sudah cukup.`], [Math.round(jml / (k - 1)), 'Itu rata-rata nilai sebelumnya.']], petunjuk: [`Jumlah ${k} nilai paling sedikit ${k} × ${R0} = ${R0 * k}.`, `${jml} + n ≥ ${R0 * k}.`], langkah: [`${jml} + n ≥ ${R0 * k}`, `n ≥ ${perlu}`] }, () => this.gen()); } },

  { id: 'L1-01', level: 1, tp: 'TP1', kognitif: 'C1', tipe: 'pg', indikator: 'Mengenali simbol dari kata kunci', soal: 'Kata "paling banyak" dilambangkan dengan …', opsi: ['≤', '<', '≥', '>'], kunci: 0, pembahasan: 'Paling banyak berarti batasnya masih boleh: ≤.' },
  { id: 'L1-02', level: 1, tp: 'TP1', kognitif: 'C2', tipe: 'bs', indikator: 'Membaca bulatan pada garis bilangan', soal: 'Bulatan kosong pada garis bilangan berarti bilangan itu termasuk penyelesaian.', kunci: false, pembahasan: 'Bulatan kosong berarti bilangan itu tidak termasuk penyelesaian.' },
  { id: 'L1-03', level: 1, tp: 'TP1', kognitif: 'C2', tipe: 'pg', indikator: 'Membaca garis bilangan', soal: 'Bulatan kosong di −2 dengan arah ke kanan menggambarkan …', opsi: ['x > −2', 'x < −2', 'x ≥ −2', 'x ≤ −2'], kunci: 0, pembahasan: 'Kosong: −2 tidak ikut. Ke kanan: lebih dari −2.' },
  { id: 'L2-01', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'pg', indikator: 'Menyelesaikan pertidaksamaan satu langkah', soal: 'Penyelesaian x + 7 > 3 adalah …', opsi: ['x > −4', 'x > 10', 'x < −4', 'x > 4'], kunci: 0, pembahasan: 'x > 3 − 7 = −4.' },
  { id: 'L2-02', level: 2, tp: 'TP2', kognitif: 'C2', tipe: 'bs', indikator: 'Memahami sifat perkalian dengan bilangan negatif', soal: 'Jika kedua ruas dikali −2, tanda pertidaksamaan tetap.', kunci: false, pembahasan: 'Dikali bilangan negatif, tanda pertidaksamaan berbalik.' },
  { id: 'L2-03', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'pg', indikator: 'Menyelesaikan pertidaksamaan dengan koefisien negatif', soal: 'Penyelesaian −3x ≤ 12 adalah …', opsi: ['x ≥ −4', 'x ≤ −4', 'x ≥ 4', 'x ≤ 4'], kunci: 0, pembahasan: 'Dibagi −3, tanda berbalik: x ≥ −4.' },
  { id: 'L3-01', level: 3, tp: 'TP3', kognitif: 'C4', tipe: 'pg', indikator: 'Menyelesaikan masalah muatan', soal: 'Truk memuat paling banyak 1.000 kg. Sopir 70 kg, karung 30 kg per buah. Karung paling banyak …', opsi: ['31 karung', '32 karung', '33 karung', '30 karung'], kunci: 0, pembahasan: '70 + 30k ≤ 1.000, k ≤ 31; paling banyak 31 karung.' },
  { id: 'L3-02', level: 3, tp: 'TP3', kognitif: 'C4', tipe: 'pg', indikator: 'Membuat model masalah usia', soal: 'Syarat Pramuka Penggalang: usia di bawah 16 tahun. Agar 3 tahun lagi masih memenuhi syarat, usia sekarang x memenuhi …', opsi: ['x < 13', 'x ≤ 13', 'x < 16', 'x > 13'], kunci: 0, pembahasan: 'x + 3 < 16, jadi x < 13.' }
];
