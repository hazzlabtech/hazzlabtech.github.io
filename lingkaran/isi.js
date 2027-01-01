/* @file: lingkaran/isi.js. Seluruh isi materi ini. Mesinnya ada di folder mesin/. */
"use strict";
/* =====================================================================
   ===================  EDIT KONTEN DI SINI  ============================
   Isi: Lingkaran (Matematika, Kelas IX). Mengikuti Bab 2 subbab D Buku Siswa Matematika Kelas IX (Kristanto dkk., 2022).
   WAKTU: tiap pertemuan 2 JP x 35 menit = 70 menit, seluruhnya 3 pertemuan = 210 menit.
   Pertemuan 1: unsur lingkaran dan keliling (menemukan π). Pertemuan 2: luas lingkaran.
   Pertemuan 3: panjang busur dan luas juring.
   Slide gelinding, susunjuring, dan sudutpusat dijelaskan di mesin/lingkaran.js.
   ===================================================================== */
const CONFIG = {
  judul: 'Lingkaran', mapel: 'Matematika', kelas: 'IX', fase: 'D',
  guru: 'Pak Hazz', sekolah: 'MTs An-Nawawi 01 Berjan', jenjang: 'mts', model: 'discovery',
  id: 'lingkaran', singkat: 'Lingkaran', pertemuan: 3, jp: 2, menitJP: 35,
  tp: { TP1: 'Menjelaskan unsur lingkaran dan π sebagai perbandingan keliling dengan diameter, lalu menentukan keliling lingkaran.', TP2: 'Menentukan luas lingkaran dan memakainya dalam masalah.', TP3: 'Menentukan panjang busur dan luas juring berdasarkan sudut pusat, serta memakainya dalam masalah.' },
  kbc: { cinta: ['Cinta Diri dan Sesama Manusia', 'Cinta Ilmu'], dpl: ['Penalaran kritis', 'Kolaborasi'],
    integrasi: 'Allah memerintahkan berlaku adil (QS. An-Nahl: 90). Saat membagi makanan bundar kepada teman, sudut pusat yang sama membuat setiap potong benar-benar sama besar, sehingga pembagiannya adil.',
    nilai: { t: 'Satu kue bundar dibagi untuk 6 teman. Bagaimana cara memastikan setiap potong sama besar?', contoh: 'Potong dengan sudut pusat 360° : 6 = 60° untuk setiap potong. Sudutnya sama, jadi luas juringnya sama dan tidak ada yang dirugikan.' } }
};

const PENENTU_CAT = 'Pertanyaan penentu. 1 menit berpikir sendiri, angkat kartu bersama, hitung, buka jawaban. 80% ke atas: lanjut. 50 sampai 79%: murid saling menjelaskan alasan 2 menit, lalu soal lain. Di bawah 50%: tekan tombol Ulang. Yang dibahas adalah alasannya, bukan siapa yang salah. Tanpa kartu: jari 1 sampai 4.';
const TIKET_CAT = 'Tiga menit mengerjakan, dua menit mencocokkan. Minta murid yang benar 2 atau 3 soal mengangkat tangan, lalu ketik jumlahnya. Bila di bawah 80%, tujuan ini ditandai "perlu diulang" saat pertemuan diakhiri lewat Ruang guru.';
const JALUR_CAT = 'Diferensiasi proses: tujuan sama, titik mulai dan bantuannya berbeda. Dampingi dulu kelompok Mengisi. Tombol Petunjuk dan Jawaban bekerja per tingkat. Soal baru mengganti semua soal dengan angka lain.';
const JALUR_TUGAS = ['Boleh memakai petunjuk dan menggambar lingkarannya dulu. Dua benar tanpa petunjuk? Pindah ke Menambah.', 'Tulis rumus, substitusi, lalu hitung, runtut ke bawah. Dua benar berturut-turut? Pindah ke Berbagi.', 'Selesaikan, lalu dampingi satu teman di tingkat Mengisi. Beri pertanyaan, bukan jawaban.'];
const AJAK_TIKET = 'Kerjakan sendiri di selembar kertas. Hasilnya dipakai untuk menyiapkan pertemuan berikutnya.';
const baris = t => t.split(' | ').join('<br>');
const RUMUS = `<table class="tb-m"><tbody><tr><th scope="col">Ukuran</th><th scope="col">Rumus</th></tr><tr><td>Diameter</td><td>d = 2r</td></tr><tr><td>Keliling</td><td>K = πd = 2πr</td></tr><tr><td>Luas</td><td>L = πr²</td></tr><tr><td>Panjang busur</td><td>θ/360° × K</td></tr><tr><td>Luas juring</td><td>θ/360° × L</td></tr></tbody></table>`;

const SLIDES = [
  /* ===== PERTEMUAN 1: UNSUR DAN KELILING ===== */
  { tipe: 'judul', waktu: 3, n: 'Buka', p: 1, judul: 'Lingkaran',
    pasang: w => { adeganKue(w).tampil(1); w.querySelector('svg').setAttribute('preserveAspectRatio', 'xMidYMid meet'); }, sub: 'Roda gerobak piket, taman bundar masjid, dan kue bolu maulid. Berapa kelilingnya, berapa luasnya, dan berapa besar satu potongnya?',
    catatan: 'Materi ini tiga pertemuan: unsur dan keliling; luas; panjang busur dan luas juring. Bawa benda bundar (tutup botol, gelas, piring) dan benang bila ada. Tekan Mulai jam saat pelajaran dimulai.' },
  { tipe: 'materi', id: 'tujuan', waktu: 2, n: 'Buka', p: 1, label: 'Tujuan', judul: 'Apa yang akan kamu capai di materi ini?', penanda: 'TP', poin: [CONFIG.tp.TP1, CONFIG.tp.TP2, CONFIG.tp.TP3],
    catatan: 'Tujuan pembelajaran ini rumusan kerja; cocokkan dengan CP dan ATP resmi madrasah.' },

  { tipe: 'cek', id: 'cek', waktu: 7, n: 'Buka', p: 1, label: 'Cek awal', judul: 'Seberapa isi gelasmu hari ini?', gelas: 'Gelas setiap orang tidak sama penuh, dan itu wajar. Kita lihat dulu isinya, lalu kita isi bersama.',
    soal: 'Kerjakan tiga soal ini di buku, sendiri, 3 menit. Tidak dinilai.',
    butir: [{ t: 'Hitung 22/7 × 14.', j: '44' }, { t: 'Hitung 3,14 × 10.', j: '31,4' }, { t: 'Luas jajar genjang dengan alas 8 cm dan tinggi 5 cm?', j: '40 cm²' }],
    jalur: ['Perkalian pecahan, dengan petunjuk', 'Perkalian desimal', 'Luas jajar genjang, lalu membantu teman'],
    catatan: 'Nomor 1 dan 2 dipakai untuk menghitung dengan π = 22/7 dan π = 3,14. Nomor 3 dipakai pertemuan 2 saat juring disusun menjadi jajar genjang.' },

  { tipe: 'cerita', id: 'cerita1', waktu: 6, n: 'Niteni', p: 1, label: 'Dunia nyata', judul: 'Roda gerobak piket kebersihan', adegan: adeganGerobak, detik: 60,
    kisah: ['Santri piket mendorong gerobak sampah ke tempat pembuangan sementara (TPS).', 'Diameter roda gerobak 70 cm.', 'Setiap kali roda berputar satu kali, gerobak maju sejauh satu jejak.'],
    tanya: '<b>Berapa jauh gerobak maju dalam satu putaran roda?</b> Berapa kali roda berputar sampai ke TPS yang jaraknya 110 m?',
    catatan: 'Biarkan murid menebak dulu: sama dengan diameter? dua kali? tiga kali? Jawaban dibahas di slide Contoh: 220 cm, 50 putaran.' },

  { tipe: 'gelinding', id: 'eks1', waktu: 12, n: 'Niteni', p: 1, label: 'Eksplorasi', judul: 'Berapa kali diameter keliling itu?',
    soal: 'Pilih benda, lalu gelindingkan satu putaran di atas penggaris. Catat paling sedikit tiga benda. <b>Perhatikan kolom K : d.</b>',
    benda: [{ n: 'Tutup botol', d: 3 }, { n: 'Gelas', d: 7 }, { n: 'Kaleng', d: 10 }, { n: 'Tutup panci', d: 14 }, { n: 'Piring', d: 21 }],
    temuan: 'Untuk semua benda, K : d hampir sama, sekitar 3,14. Bilangan tetap ini disebut <b>π</b> (pi). Jadi keliling = π × diameter: <b>K = πd = 2πr</b>.',
    catatan: 'Bila ada benang, minta beberapa murid melilitkan benang pada benda nyata dan mengukurnya (Eksplorasi 2.10 buku). Hasil ukur nyata tidak persis 3,14; tanyakan mengapa.' },

  { tipe: 'konsep', id: 'konsep1', waktu: 8, n: 'Niteni', p: 1, label: 'Konsep', judul: 'Unsur lingkaran dan keliling',
    tab: [{ n: 'Unsur', h: '<p>Lingkaran adalah kumpulan semua titik pada bidang yang jaraknya sama terhadap satu titik, yaitu <b>titik pusat</b>.</p><p><b>Jari-jari (r)</b>: ruas garis dari pusat ke lingkaran. <b>Diameter (d)</b>: ruas garis yang menghubungkan dua titik pada lingkaran dan melalui pusat, d = 2r.</p>' },
          { n: 'π', h: '<p class="formula">π = K : d</p><p>Perbandingan keliling dengan diameter selalu sama untuk semua lingkaran, sekitar 3,14 atau 22/7.</p>' },
          { n: 'Keliling', h: '<p class="formula">' + baris('K = π × d | K = 2 × π × r') + '</p>' },
          { n: 'Memilih π', h: '<p>Bila r atau d kelipatan 7, pakai π = 22/7 agar mudah dihitung. Selain itu pakai π = 3,14.</p><p>Contoh: r = 14 → 22/7. r = 10 → 3,14.</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>K = πr.</b> Yang dikali π adalah diameter, atau 2r.</li><li><b>π tepat 3,14.</b> 3,14 dan 22/7 hanya pendekatan.</li><li><b>Satuan cm².</b> Keliling adalah panjang, satuannya cm.</li></ul>' }],
    catatan: 'Hubungkan dengan tabel eksplorasi: kolom K : d adalah π. Tanyakan Ayo Berpikir Kritis 2.5: mengapa d = 2r?' },

  { tipe: 'langkah', id: 'contoh1', waktu: 8, n: 'Nirokke', p: 1, label: 'Contoh', judul: 'Roda gerobak sampai ke TPS',
    soal: 'Roda gerobak berdiameter 70 cm. Berapa jauh gerobak maju dalam satu putaran roda? Berapa kali roda berputar untuk menempuh 110 m?',
    langkah: [['Satu putaran = keliling', baris('K = π × d | = 22/7 × 70 | = 220 cm')], ['Ubah satuan', baris('110 m = 11.000 cm')], ['Banyak putaran', baris('11.000 : 220 = 50 putaran')]],
    gambar: () => lingkaranSVG({ d: '70 cm', judul: 'Roda gerobak' }),
    catatan: 'Tanyakan: mengapa memakai π = 22/7? (70 kelipatan 7). Tantang: bila roda diganti berdiameter 35 cm, berapa putarannya? (100 putaran)' },

  { tipe: 'benar-salah', id: 'bs1', waktu: 4, n: 'Nirokke', p: 1, label: 'Kuis cepat', judul: 'Benar atau salah?',
    pernyataan: [{ t: 'Jari-jari adalah ruas garis yang menghubungkan dua titik pada lingkaran.', j: false, a: 'Itu tali busur. Jari-jari menghubungkan titik pusat dengan satu titik pada lingkaran.' }, { t: 'Panjang diameter dua kali panjang jari-jari.', j: true, a: 'Diameter terdiri atas dua jari-jari yang segaris.' }, { t: 'Lingkaran yang lebih besar mempunyai nilai π yang lebih besar.', j: false, a: 'π sama untuk semua lingkaran. Keliling dan diameter sama-sama membesar.' }, { t: 'Keliling lingkaran berjari-jari 7 cm adalah 44 cm.', j: true, a: '2 × 22/7 × 7 = 44 cm.' }],
    catatan: 'Murid menjawab dulu di buku, baru ketuk jawaban.' },

  { tipe: 'penentu', id: 'penentu1', waktu: 5, n: 'Nirokke', p: 1, label: 'Penentu', judul: 'Keliling dan nilai π', tp: ['TP1'], ulang: 'eks1',
    soal: [{ id: 'P-01', tp: 'TP1', soal: 'Keliling lingkaran dengan diameter 21 cm (π = 22/7) adalah …', kunci: 0, alasan: 'K = π × d = 22/7 × 21 = 66 cm.',
             opsi: [{ t: '66 cm' }, { t: '132 cm', s: '21 adalah diameter, bukan jari-jari.' }, { t: '33 cm', s: 'Itu setengah keliling.' }, { t: '346,5 cm', s: 'Itu luasnya, dan satuan luas cm².' }] },
           { id: 'P-02', tp: 'TP1', soal: 'Lingkaran A berdiameter 10 cm dan lingkaran B berdiameter 30 cm. Bagaimana nilai K : d kedua lingkaran?', kunci: 0, alasan: 'K : d selalu π untuk semua lingkaran.',
             opsi: [{ t: 'sama, sekitar 3,14' }, { t: 'B tiga kali A', s: 'Keliling B memang tiga kali, tetapi diameternya juga tiga kali.' }, { t: 'A lebih besar', s: 'Perbandingannya tidak bergantung pada ukuran.' }, { t: 'tidak bisa ditentukan', s: 'Tabel eksplorasi menunjukkan K : d selalu sekitar 3,14.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur1', waktu: 10, n: 'Nirokke', p: 1, label: 'Latihan bertingkat', judul: 'Isi gelasmu dari tempatmu sekarang', durasi: 480, banyak: [2, 2, 1], tag: 'keliling', soal: 'Kerjakan soal di tingkatmu. <b>Tentukan dulu: yang diketahui jari-jari atau diameter?</b>', tugas: JALUR_TUGAS, catatan: '8 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket1', waktu: 5, n: 'Tiket', p: 1, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP1', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'Keliling lingkaran berjari-jari 21 cm (π = 22/7)?', j: '132 cm' }, { t: 'Keliling lingkaran berdiameter 10 cm (π = 3,14)?', j: '31,4 cm' }, { t: 'Roda berjari-jari 35 cm berputar 10 kali. Berapa meter jaraknya?', j: '2.200 cm = 22 m' }], catatan: TIKET_CAT },

  /* ===== PERTEMUAN 2: LUAS LINGKARAN ===== */
  { tipe: 'ingat', id: 'ingat2', waktu: 5, n: 'Ingat', p: 2, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP1'],
    soal: [{ t: 'Keliling lingkaran berjari-jari 7 cm (π = 22/7)?', j: '44 cm' }, { t: 'Diameter 10 cm. Jari-jarinya?', j: '5 cm' }, { t: 'Luas jajar genjang dengan alas 12 dan tinggi 5?', j: '60' }, { t: 'Soal lama: volume balok 5 × 4 × 3?', j: '60' }],
    catatan: 'Nomor 3 langsung dipakai di eksplorasi: juring yang disusun menjadi jajar genjang.' },

  { tipe: 'cerita', id: 'cerita2', waktu: 6, n: 'Niteni', p: 2, label: 'Dunia nyata', judul: 'Taman bundar di halaman masjid', adegan: adeganTaman, detik: 60,
    kisah: ['Di halaman masjid pondok akan dibuat taman berbentuk lingkaran.', 'Diameter taman 14 m.', 'Seluruh taman ditanami rumput, lalu tepinya dipagari tanaman hias.'],
    tanya: '<b>Berapa m² rumput yang dibutuhkan?</b> Apakah sama dengan panjang pagarnya?',
    catatan: 'Pisahkan dua pertanyaan: rumput adalah luas (m²), pagar adalah keliling (m). Pagar bisa dihitung sekarang: 44 m. Luas dibahas di slide Contoh: 154 m².' },

  { tipe: 'susunjuring', id: 'eks2', waktu: 13, n: 'Niteni', p: 2, label: 'Eksplorasi', judul: 'Dari petak dan juring ke rumus luas',
    soal: [{ n: '1. Petak', petak: 5, tanya: 'Taksir luas lingkaran berjari-jari 5 satuan dengan menghitung petak (Eksplorasi 2.11 buku).', a: 'Taksiran petak dekat dengan 78,5. Menghitung petak lama dan hasilnya hanya taksiran, jadi kita cari rumusnya.' },
           { n: '2. Delapan juring', juring: 8, tanya: 'Bagi lingkaran menjadi 8 juring sama besar, lalu susun berselang naik turun. Bangun apa yang mirip?', a: 'Bentuknya mulai mirip jajar genjang, tetapi alasnya masih bergelombang.' },
           { n: '3. Dua puluh empat juring', juring: 24, tanya: 'Sekarang 24 juring, seperti Gambar 2.44 di buku. Berapa alas dan tinggi jajar genjangnya?', a: 'Alas ≈ setengah keliling = ½ × 2πr = πr, tinggi ≈ r. Luas = alas × tinggi = πr × r = <b>πr²</b>.' }],
    catatan: 'Bila ada kertas, minta murid menggunting lingkaran menjadi 8 juring dan menyusunnya. Tanyakan: setengah juring berwarna biru membentuk bagian apa dari keliling?' },

  { tipe: 'konsep', id: 'konsep2', waktu: 8, n: 'Niteni', p: 2, label: 'Konsep', judul: 'Luas lingkaran',
    tab: [{ n: 'Arti', h: '<p>Luas lingkaran adalah luas daerah yang dibatasi lingkaran. Satuannya satuan persegi, misalnya cm² atau m².</p>' },
          { n: 'Rumus', h: '<p class="formula">L = π × r × r = πr²</p><p>Dari jajar genjang: alas πr (setengah keliling) dan tinggi r.</p>' },
          { n: 'Dari diameter', h: '<p class="formula">' + baris('r = d : 2 | L = π × (d : 2)²') + '</p><p>Ubah dulu diameter menjadi jari-jari.</p>' },
          { n: 'Rumus lengkap', h: RUMUS },
          { n: 'Salah kaprah', h: '<ul><li><b>Diameter dikuadratkan.</b> Yang dikuadratkan jari-jari.</li><li><b>r² = 2 × r.</b> r² berarti r × r.</li><li><b>Luas tertukar dengan keliling.</b> Luas memakai m², keliling memakai m.</li></ul>' }],
    catatan: 'Minta murid menurunkan rumus dari gambar jajar genjang di eksplorasi sebelum membuka tab Rumus.' },

  { tipe: 'langkah', id: 'contoh2', waktu: 8, n: 'Nirokke', p: 2, label: 'Contoh', judul: 'Rumput dan pagar taman',
    soal: 'Taman berbentuk lingkaran berdiameter 14 m. Berapa m² rumput untuk seluruh taman, dan berapa meter pagar untuk tepinya?',
    langkah: [['Jari-jari', baris('r = 14 : 2 = 7 m')], ['Luas (rumput)', baris('L = π × r × r | = 22/7 × 7 × 7 | = 154 m²')], ['Keliling (pagar)', baris('K = π × d | = 22/7 × 14 | = 44 m')]],
    gambar: () => lingkaranSVG({ r: '7 m', judul: 'Taman d = 14 m' }),
    catatan: 'Tekankan perbedaan satuan: 154 m² rumput, 44 m pagar. Tanyakan Ayo Mencoba buku: luas lingkaran berjari-jari 28 cm (2.464 cm²).' },

  { tipe: 'pasangkan', id: 'pasang2', waktu: 4, n: 'Nirokke', p: 2, label: 'Aktivitas', judul: 'Pasangkan lingkaran dengan luasnya', instruksi: 'Ketuk satu lingkaran di kiri, lalu luasnya di kanan (π = 22/7).',
    pasangan: [{ k: 'r = 7 cm', r: '154 cm²' }, { k: 'd = 7 cm', r: '38,5 cm²' }, { k: 'r = 14 cm', r: '616 cm²' }, { k: 'd = 42 cm', r: '1.386 cm²' }],
    catatan: 'Perhatikan pasangan r = 7 dan d = 7: diameter yang sama dengan jari-jari membuat luasnya seperempat.' },

  { tipe: 'benar-salah', id: 'bs2', waktu: 4, n: 'Nirokke', p: 2, label: 'Kuis cepat', judul: 'Benar atau salah?',
    pernyataan: [{ t: 'Luas lingkaran berjari-jari 10 cm adalah 314 cm² (π = 3,14).', j: true, a: '3,14 × 10 × 10 = 314 cm².' }, { t: 'Luas lingkaran berdiameter 14 cm adalah 616 cm².', j: false, a: 'r = 7, jadi L = 22/7 × 49 = 154 cm². 616 memakai 14 sebagai jari-jari.' }, { t: 'Bila jari-jari dijadikan 2 kali, luasnya menjadi 2 kali.', j: false, a: 'Luas menjadi 2 × 2 = 4 kali, karena r dikuadratkan.' }, { t: 'Luas lingkaran sama dengan setengah keliling dikali jari-jari.', j: true, a: '½ × 2πr × r = πr². Itu luas jajar genjang di eksplorasi.' }],
    catatan: 'Murid menjawab dulu di buku, baru ketuk jawaban.' },

  { tipe: 'penentu', id: 'penentu2', waktu: 5, n: 'Nirokke', p: 2, label: 'Penentu', judul: 'Luas lingkaran', tp: ['TP2'], ulang: 'eks2',
    soal: [{ id: 'P-03', tp: 'TP2', soal: 'Luas lingkaran dengan diameter 28 cm (π = 22/7) adalah …', kunci: 0, alasan: 'r = 14, L = 22/7 × 14 × 14 = 616 cm².',
             opsi: [{ t: '616 cm²' }, { t: '2.464 cm²', s: 'Yang dikuadratkan jari-jari 14, bukan diameter 28.' }, { t: '88 cm²', s: 'Itu keliling, dan satuannya cm.' }, { t: '1.232 cm²', s: 'L = πr², tidak dikali 2.' }] },
           { id: 'P-04', tp: 'TP2', soal: 'Jari-jari sebuah lingkaran dijadikan 3 kali. Luasnya menjadi …', kunci: 0, alasan: 'L = πr²: jari-jari 3 kali, luas 3 × 3 = 9 kali.',
             opsi: [{ t: '9 kali semula' }, { t: '3 kali semula', s: 'Itu perubahan keliling.' }, { t: '6 kali semula', s: 'Pengalinya 3 × 3, bukan 3 + 3.' }, { t: '27 kali semula', s: 'Pangkat tiga untuk volume; luas memakai pangkat dua.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur2', waktu: 12, n: 'Nirokke', p: 2, label: 'Latihan bertingkat', judul: 'Lanjutkan isi gelasmu', durasi: 600, banyak: [2, 2, 1], tag: 'luas', soal: 'Kerjakan soal di tingkatmu. <b>Ubah diameter menjadi jari-jari sebelum menghitung luas.</b>', tugas: JALUR_TUGAS, catatan: '10 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket2', waktu: 5, n: 'Tiket', p: 2, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP2', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'Luas lingkaran berjari-jari 7 cm (π = 22/7)?', j: '154 cm²' }, { t: 'Luas lingkaran berdiameter 20 cm (π = 3,14)?', j: '314 cm²' }, { t: 'Keliling lingkaran 44 cm. Berapa luasnya?', j: 'r = 7, luas 154 cm²' }], catatan: TIKET_CAT },

  /* ===== PERTEMUAN 3: PANJANG BUSUR DAN LUAS JURING ===== */
  { tipe: 'ingat', id: 'ingat3', waktu: 5, n: 'Ingat', p: 3, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP2'],
    soal: [{ t: 'Luas lingkaran berjari-jari 14 cm (π = 22/7)?', j: '616 cm²' }, { t: 'Keliling lingkaran berdiameter 21 cm?', j: '66 cm' }, { t: 'Sederhanakan 90/360.', j: '1/4' }, { t: 'Soal lama: luas permukaan kubus berusuk 3?', j: '54' }],
    catatan: 'Nomor 3 dipakai untuk pecahan θ/360°.' },

  { tipe: 'cerita', id: 'cerita3', waktu: 5, n: 'Niteni', p: 3, label: 'Dunia nyata', judul: 'Kue bolu untuk acara maulid', adegan: adeganKue, detik: 60,
    kisah: ['Untuk acara maulid, pengurus menyiapkan kue bolu bundar berjari-jari 14 cm.', 'Kue dipotong menjadi 8 bagian sama besar dari titik pusat.', 'Satu potong diangkat. Tepinya melengkung dan ujungnya runcing.'],
    tanya: '<b>Berapa luas permukaan atas satu potong kue?</b> Berapa panjang tepinya yang melengkung?',
    catatan: 'Kenalkan istilah: potongan kue adalah juring, tepi lengkungnya busur, sudut di ujungnya sudut pusat (45°). Jawaban di slide Contoh: 77 cm² dan 11 cm.' },

  { tipe: 'sudutpusat', id: 'eks3', waktu: 13, n: 'Niteni', p: 3, label: 'Eksplorasi', judul: 'Sudut pusat menentukan busur dan juring',
    soal: [{ n: 'r = 7', r: 7, pi: '22/7', tanya: 'Atur sudut pusat dan catat tiga sudut. Bila sudutnya 2 kali, bagaimana busur dan juringnya?', a: 'Busur dan juring sebanding dengan sudut: <b>busur = θ/360° × K</b>, <b>juring = θ/360° × L</b>.' },
           { n: 'r = 10', r: 10, pi: '3,14', tanya: 'Seperti Tabel 2.4 buku: catat juring untuk 90°, 120°, dan 180°.', a: 'L = 314: juring 90° = 78,5; 120° = 104,67; 180° = 157.' },
           { n: 'r = 21', r: 21, pi: '22/7', tanya: 'Seperti Ayo Berpikir Kreatif 2.2: catat busur untuk 60°, 120°, dan 180°. Apa polanya?', a: 'K = 132: busur 22, 44, 66. Sudut naik 60°, busur naik 22.' }],
    catatan: 'Hubungkan dengan pendapat Paulina dan Abel di Eksplorasi 2.12 buku: busur sudut 60° adalah 60/360 = 1/6 keliling.' },

  { tipe: 'konsep', id: 'konsep3', waktu: 7, n: 'Niteni', p: 3, label: 'Konsep', judul: 'Panjang busur dan luas juring',
    tab: [{ n: 'Istilah', h: '<p><b>Sudut pusat</b>: sudut yang dibentuk dua jari-jari. <b>Busur</b>: bagian lingkaran di hadapan sudut pusat. <b>Juring</b>: daerah yang dibatasi dua jari-jari dan busurnya.</p>' },
          { n: 'Busur', h: '<p class="formula">panjang busur = θ/360° × 2πr</p>' },
          { n: 'Juring', h: '<p class="formula">luas juring = θ/360° × πr²</p>' },
          { n: 'Sebanding', h: '<p class="formula">θ₁ : θ₂ = busur₁ : busur₂ = juring₁ : juring₂</p><p>Sudut pusat 2 kali, busur dan juringnya juga 2 kali.</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Pecahan θ/180°.</b> Satu putaran penuh 360°.</li><li><b>Busur dan juring tertukar.</b> Busur panjang (cm), juring luas (cm²).</li><li><b>Lupa mengalikan K atau L.</b> θ/360° baru pecahannya.</li></ul>' }],
    catatan: 'Minta murid menyederhanakan pecahan dulu: 45/360 = 1/8, 120/360 = 1/3. Hitungan menjadi lebih ringan.' },

  { tipe: 'langkah', id: 'contoh3', waktu: 7, n: 'Nirokke', p: 3, label: 'Contoh', judul: 'Satu potong kue maulid',
    soal: 'Kue bolu berjari-jari 14 cm dipotong 8 bagian sama besar. Tentukan luas permukaan atas satu potong dan panjang tepinya yang melengkung (π = 22/7).',
    langkah: [['Sudut pusat', baris('θ = 360° : 8 = 45° | pecahan 45/360 = 1/8')], ['Luas juring', baris('L = 22/7 × 14 × 14 = 616 cm² | juring = 1/8 × 616 = 77 cm²')], ['Panjang busur', baris('K = 2 × 22/7 × 14 = 88 cm | busur = 1/8 × 88 = 11 cm')]],
    gambar: k => lingkaranSVG({ r: '14 cm', teta: 45, busur: k >= 2, juring: k >= 1, judul: 'Kue dipotong 8' }),
    catatan: 'Kaitkan dengan KBC: sudut yang sama membuat setiap potong sama besar, jadi pembagiannya adil. Tantang: bila dipotong 6, berapa luas satu potong? (102,67 cm²)' },

  { tipe: 'penentu', id: 'penentu3', waktu: 5, n: 'Nirokke', p: 3, label: 'Penentu', judul: 'Busur dan juring', tp: ['TP3'], ulang: 'eks3',
    soal: [{ id: 'P-05', tp: 'TP3', soal: 'Panjang busur di hadapan sudut pusat 90° pada lingkaran berjari-jari 14 cm (π = 22/7) adalah …', kunci: 0, alasan: 'K = 88 cm, busur = 90/360 × 88 = 22 cm.',
             opsi: [{ t: '22 cm' }, { t: '154 cm', s: 'Itu luas juringnya.' }, { t: '88 cm', s: 'Itu keliling penuh; ambil 90/360 bagiannya.' }, { t: '44 cm', s: '90/360 = ¼, bukan ½.' }] },
           { id: 'P-06', tp: 'TP3', soal: 'Luas juring dengan sudut pusat 120° pada lingkaran berjari-jari 21 cm (π = 22/7) adalah …', kunci: 0, alasan: 'L = 1.386 cm², juring = ⅓ × 1.386 = 462 cm².',
             opsi: [{ t: '462 cm²' }, { t: '44 cm²', s: 'Itu angka panjang busurnya: ⅓ × 132.' }, { t: '1.386 cm²', s: 'Itu luas lingkaran penuh.' }, { t: '231 cm²', s: '120/360 = ⅓, bukan ⅙.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur3', waktu: 8, n: 'Nirokke', p: 3, label: 'Latihan bertingkat', judul: 'Lanjutkan isi gelasmu', durasi: 360, banyak: [2, 2, 1], tag: 'busur-juring', soal: 'Kerjakan soal di tingkatmu. <b>Sederhanakan dulu pecahan θ/360°.</b>', tugas: JALUR_TUGAS, catatan: '6 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'juara', id: 'juara', waktu: 6, n: 'Nambahi', p: 3, label: 'Soal juara', judul: 'Pilih satu soal, pikirkan sampai tuntas', durasi: 300,
    aturan: 'Lima menit. Tiga menit pertama tanpa petunjuk. Tulis yang sudah dicoba, termasuk yang gagal.',
    soal: [{ id: 'J-01', tp: 'TP1', judul: 'Tujuh putaran tawaf', t: 'Saat tawaf, jamaah berjalan mengelilingi Ka\'bah sebanyak tujuh putaran. Anggap lintasan seorang jamaah berupa lingkaran berjari-jari 21 m (π = 22/7).<br><br><b>a.</b> Berapa meter satu putaran?<br><b>b.</b> Berapa meter tujuh putaran?<br><b>c.</b> Jamaah lain berjalan pada lingkaran berjari-jari 42 m. Berapa kali jarak tempuhnya dibanding jamaah pertama?', petunjuk: ['Satu putaran sama dengan keliling: 2 × 22/7 × 21.', 'Keliling sebanding dengan jari-jari.'],
             jawab: '<b>a.</b> 132 m. <b>b.</b> 7 × 132 = 924 m. <b>c.</b> Keliling 264 m, jadi 2 kali (jari-jari 2 kali, keliling juga 2 kali).' },
           { id: 'J-02', tp: 'TP3', judul: 'Jarum menit jam masjid', t: 'Jarum menit jam dinding masjid panjangnya 21 cm (π = 22/7).<br><br><b>a.</b> Berapa besar sudut yang ditempuh jarum menit dalam 20 menit?<br><b>b.</b> Berapa cm ujung jarum bergerak dalam 20 menit?<br><b>c.</b> Berapa luas daerah yang disapu jarum dalam 15 menit?', petunjuk: ['60 menit = 360°, jadi 1 menit = 6°.', 'Ujung jarum menempuh busur; daerah yang disapu adalah juring.'],
             jawab: '<b>a.</b> 20 × 6° = 120°. <b>b.</b> ⅓ × 132 = 44 cm. <b>c.</b> 15 menit = 90°: ¼ × 1.386 = 346,5 cm².' },
           { id: 'J-03', tp: 'TP2', judul: 'Jalan di sekeliling kolam', t: 'Kolam bundar berjari-jari 7 m dikelilingi jalan setapak selebar 7 m (π = 22/7).<br><br><b>a.</b> Berapa luas jalan setapak itu?<br><b>b.</b> Berapa keliling tepi luar jalan?', petunjuk: ['Tepi luar jalan adalah lingkaran berjari-jari 7 + 7 = 14 m.', 'Luas jalan = luas lingkaran besar − luas kolam.'],
             jawab: '<b>a.</b> 616 − 154 = 462 m². <b>b.</b> 2 × 22/7 × 14 = 88 m.' }],
    catatan: 'J-01 menghubungkan keliling dengan ibadah tawaf; lintasan nyata tidak tepat lingkaran, jadi tekankan kata "anggap". Soal yang tidak terpakai menjadi tugas asrama.' },

  { tipe: 'karya', id: 'karya', waktu: 7, n: 'Nambahi', p: 3, label: 'Karya', judul: 'Pilih bentuk karyamu', durasi: 300,
    soal: 'Tunjukkan pemahamanmu dengan cara yang paling kamu sukai. Kelompok 3 atau 4 santri, cukup setengah halaman buku.',
    pilihan: [
      { t: '<b>Gambar lingkaran</b> beserta jari-jari, diameter, busur, dan juring, lalu beri nama.', c: 'Diameter melewati pusat. Busur adalah bagian keliling. Juring dibatasi dua jari-jari dan satu busur.' },
      { t: '<b>Satu soal</b> busur atau juring dengan jari-jari 14 cm, lengkap dengan kuncinya.', c: 'Sudut pusat 90°, π = 22/7. Kunci: busur ¼ × 88 = 22 cm, juring ¼ × 616 = 154 cm².' },
      { t: 'Jelaskan <b>dari mana π berasal</b>, memakai tali dan tutup gelas.', c: 'Lilitkan tali pada tutup, lalu bagi panjangnya dengan diameter. Hasilnya selalu sekitar 3,14, besar atau kecil tutupnya.' }],
    catatan: 'Nambahi dan diferensiasi produk: kelompok memilih menggambar, menulis, atau berbicara. Kriterianya sama untuk ketiganya: benar, jelas, ada alasan. 5 menit bekerja, 2 menit bertukar karya dengan kelompok sebelah; yang memilih berbicara menyampaikannya saat bertukar. Ketuk Contoh hanya bila kelompok buntu. Karya yang belum selesai diteruskan di asrama.' },

  { tipe: 'refleksi', id: 'refleksi', waktu: 3, n: 'Tutup', p: 3, label: 'Refleksi', judul: 'Sekarang, seberapa penuh gelasmu?',
    tujuan: [{ t: 'Aku bisa menjelaskan unsur lingkaran dan menghitung kelilingnya.', ulang: 'eks1' }, { t: 'Aku bisa menghitung luas lingkaran, termasuk bila yang diketahui diameternya.', ulang: 'eks2' }, { t: 'Aku bisa menghitung panjang busur dan luas juring dari sudut pusatnya.', ulang: 'eks3' }],
    tiket: 'Jelaskan kepada temanmu: <b>mengapa luas lingkaran sama dengan πr²?</b>',
    contoh: 'Lingkaran dipotong menjadi banyak juring lalu disusun menjadi jajar genjang. Alasnya setengah keliling (πr) dan tingginya r, jadi luasnya πr × r = πr².',
    catatan: 'Penilaian diri 1 menit, penjelasan berpasangan 2 menit.' },

  { tipe: 'ingat', id: 'tiket3', waktu: 3, n: 'Tutup', p: 3, label: 'Tiket keluar', judul: 'Tiga soal penutup', hitung: true, tp: 'TP3', durasi: 150, ajakan: 'Kerjakan sendiri di selembar kertas. Hasilnya menentukan bagian yang diulang sebelum materi berikutnya.',
    soal: [{ t: 'Panjang busur 180° pada lingkaran berjari-jari 7 cm?', j: '22 cm' }, { t: 'Luas juring 45° pada lingkaran berjari-jari 14 cm?', j: '77 cm²' }, { t: 'Jari-jari dijadikan 2 kali. Keliling dan luasnya menjadi berapa kali?', j: 'Keliling 2 kali, luas 4 kali' }],
    catatan: TIKET_CAT },

  { tipe: 'rekap', waktu: 1, n: 'Tutup', p: 3, label: 'Rekap', judul: 'Hasil belajarmu di materi ini', catatan: 'Tutup dengan rekap. Tandai "Materi ini sudah selesai" saat mengakhiri pertemuan.' },

  /* ===== TAMBAHAN ===== */
  { tipe: 'benar-salah', id: 'bs3', waktu: 0, n: 'Tambahan', p: 0, label: 'Kuis cepat', judul: 'Benar atau salah?',
    pernyataan: [{ t: 'Busur di hadapan sudut pusat 90° panjangnya seperempat keliling.', j: true, a: '90/360 = 1/4.' }, { t: 'Juring adalah garis lengkung pada lingkaran.', j: false, a: 'Garis lengkungnya busur. Juring adalah daerah.' }, { t: 'Luas juring 60° pada lingkaran berjari-jari 21 cm adalah 231 cm².', j: true, a: 'L = 1.386 cm², 1/6 × 1.386 = 231 cm².' }, { t: 'Bila sudut pusat dijadikan 2 kali, panjang busurnya menjadi 4 kali.', j: false, a: 'Busur sebanding dengan sudut: 2 kali juga.' }],
    catatan: 'Murid menjawab dulu di buku, baru ketuk jawaban.' },

  { tipe: 'kuis', id: 'kuis', waktu: 0, n: 'Tambahan', p: 0, label: 'Kuis', judul: 'Cek pemahamanmu', jumlah: { 1: 2, 2: 2, 3: 1 }, catatan: 'Lima soal acak dari seluruh materi, jadi dipakai sesudah pertemuan 3.' },
  { tipe: 'latihan', id: 'latihan', waktu: 0, n: 'Tambahan', p: 0, label: 'Latihan tambahan', judul: 'Soal selalu baru', levelNama: ['Satu langkah', 'Dua langkah', 'Bernalar'], catatan: 'Soal dibuat acak dengan angka berbeda dari seluruh materi.' }
];

/* BANK SOAL. tag: keliling, luas, busur-juring. Jawaban berupa bilangan bulat; π = 22/7 dengan ukuran kelipatan 7. Bentuk butirnya dijelaskan di plsv/isi.js. */
const beda = (o, ulang) => new Set([o.jawab, ...o.salah.map(s => s[0])]).size === o.salah.length + 1 && o.salah.every(s => Number.isInteger(s[0]) && s[0] > 0) ? o : ulang();
const rb = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const SUDUT = [30, 45, 60, 90, 120, 150, 180, 240, 270, 300];
const BANK = [
  { id: 'L1-G1', tag: 'keliling', level: 1, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan keliling lingkaran dari jari-jari', gen() { const k = R(1, 5), r = 7 * k;
    return beda({ soal: `Keliling lingkaran dengan jari-jari ${r} cm (π = 22/7) adalah … cm.`, jawab: 44 * k, label: 'cm', salah: [[22 * k, 'Itu π × r; keliling = 2 × π × r.'], [154 * k * k, 'Itu luas.'], [14 * k, 'Itu diameter; kalikan dengan π.']], petunjuk: ['K = 2 × π × r.', `K = 2 × 22/7 × ${r}.`], langkah: [`K = 2 × 22/7 × ${r}`, `= ${44 * k} cm`] }, () => this.gen()); } },
  { id: 'L2-G1', tag: 'keliling', level: 2, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan jarak tempuh roda', gen() { const r = 7 * R(1, 5), n = R(2, 9) * 10, K = 44 * r / 7;
    return beda({ soal: `Roda berjari-jari ${r} cm berputar ${n} kali (π = 22/7). Jarak yang ditempuh … cm.`, jawab: n * K, label: 'cm', salah: [[n * K / 2, 'Keliling roda 2πr, bukan πr.'], [K, 'Itu jarak satu putaran saja.'], [n * 2 * r, 'Itu banyak putaran × diameter; kalikan juga dengan π.']], petunjuk: ['Satu putaran roda = keliling roda.', `Keliling = 2 × 22/7 × ${r} = ${K} cm.`], langkah: [`K = 2 × 22/7 × ${r} = ${K} cm`, `jarak = ${n} × ${K}`, `= ${rb(n * K)} cm`] }, () => this.gen()); } },
  { id: 'L3-G1', tag: 'keliling', level: 3, tp: 'TP1', kognitif: 'C4', tipe: 'gen', indikator: 'Menentukan keliling bangun setengah lingkaran', gen() { const k = R(1, 4), d = 14 * k;
    return beda({ soal: `Keliling bangun setengah lingkaran dengan diameter ${d} cm (π = 22/7) adalah … cm.`, jawab: 36 * k, label: 'cm', salah: [[22 * k, 'Garis diameternya belum ditambahkan.'], [58 * k, 'Busur setengah lingkaran hanya setengah keliling.'], [29 * k, 'Yang ditambahkan diameter, bukan jari-jari.']], petunjuk: ['Batasnya: busur setengah lingkaran dan satu diameter.', `Busur = ½ × 22/7 × ${d} = ${22 * k} cm.`], langkah: [`busur = ½ × 22/7 × ${d} = ${22 * k}`, `keliling = ${22 * k} + ${d}`, `= ${36 * k} cm`] }, () => this.gen()); } },

  { id: 'L1-G2', tag: 'luas', level: 1, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan luas lingkaran dari jari-jari', gen() { const k = R(1, 4), r = 7 * k;
    return beda({ soal: `Luas lingkaran dengan jari-jari ${r} cm (π = 22/7) adalah … cm².`, jawab: 154 * k * k, label: 'cm²', salah: [[44 * k, 'Itu keliling.'], [308 * k * k, 'L = πr², tidak dikali 2.'], [616 * k * k, 'Yang dikuadratkan jari-jari, bukan diameter.']], petunjuk: ['L = π × r × r.', `L = 22/7 × ${r} × ${r}.`], langkah: [`L = 22/7 × ${r} × ${r}`, `= ${rb(154 * k * k)} cm²`] }, () => this.gen()); } },
  { id: 'L2-G2', tag: 'luas', level: 2, tp: 'TP2', kognitif: 'C4', tipe: 'gen', indikator: 'Menentukan luas lingkaran dari kelilingnya', gen() { const k = R(1, 4), r = 7 * k;
    return beda({ soal: `Keliling sebuah lingkaran ${44 * k} cm (π = 22/7). Luasnya … cm².`, jawab: 154 * k * k, label: 'cm²', salah: [[616 * k * k, 'Itu memakai diameter sebagai jari-jari.'], [44 * k, 'Itu kelilingnya.'], [308 * k * k, 'L = πr², tidak dikali 2.']], petunjuk: ['Cari jari-jari dulu dari K = 2 × 22/7 × r.', `r = ${44 * k} × 7 : 44 = ${r} cm.`], langkah: [`r = ${44 * k} × 7 : 44 = ${r}`, `L = 22/7 × ${r} × ${r}`, `= ${rb(154 * k * k)} cm²`] }, () => this.gen()); } },
  { id: 'L3-G2', tag: 'luas', level: 3, tp: 'TP2', kognitif: 'C4', tipe: 'gen', indikator: 'Menentukan luas daerah persegi di luar lingkaran', gen() { const k = R(1, 4), s = 14 * k;
    return beda({ soal: `Sebuah lingkaran tepat berada di dalam persegi bersisi ${s} cm dan menyinggung keempat sisinya (π = 22/7). Luas daerah persegi di luar lingkaran adalah … cm².`, jawab: 42 * k * k, label: 'cm²', salah: [[154 * k * k, 'Itu luas lingkaran; yang diminta sisanya.'], [196 * k * k, 'Itu luas persegi.'], [196 * k * k - 44 * k, 'Yang dikurangkan luas lingkaran, bukan kelilingnya.']], petunjuk: [`Diameter lingkaran sama dengan sisi persegi, jadi r = ${7 * k} cm.`, 'Luas sisa = luas persegi − luas lingkaran.'], langkah: [`persegi = ${s} × ${s} = ${rb(196 * k * k)}`, `lingkaran = 22/7 × ${7 * k} × ${7 * k} = ${rb(154 * k * k)}`, `sisa = ${rb(42 * k * k)} cm²`] }, () => this.gen()); } },

  { id: 'L1-G3', tag: 'busur-juring', level: 1, tp: 'TP3', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan panjang busur', gen() { const r = 7 * R(1, 5), t = P(SUDUT), K = 44 * r / 7, b = K * t / 360; if (!Number.isInteger(b)) return this.gen();
    return beda({ soal: `Panjang busur di hadapan sudut pusat ${t}° pada lingkaran berjari-jari ${r} cm (π = 22/7) adalah … cm.`, jawab: b, label: 'cm', salah: [[K, 'Itu keliling penuh; ambil θ/360° bagiannya.'], [2 * b, 'Pecahannya θ/360°, bukan θ/180°.'], [b / 2, 'Keliling memakai 2πr, bukan πr.']], petunjuk: [`Keliling = 2 × 22/7 × ${r} = ${K} cm.`, `Busur = ${pecahanSudut(t)} × ${K}.`], langkah: [`K = ${K} cm`, `busur = ${t}/360 × ${K}`, `= ${b} cm`] }, () => this.gen()); } },
  { id: 'L2-G3', tag: 'busur-juring', level: 2, tp: 'TP3', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan luas juring', gen() { const r = 7 * R(1, 5), t = P(SUDUT), L = 22 * r * r / 7, j = L * t / 360; if (!Number.isInteger(j)) return this.gen();
    return beda({ soal: `Luas juring dengan sudut pusat ${t}° pada lingkaran berjari-jari ${r} cm (π = 22/7) adalah … cm².`, jawab: j, label: 'cm²', salah: [[L, 'Itu luas lingkaran penuh.'], [2 * j, 'Pecahannya θ/360°, bukan θ/180°.'], [L - j, 'Itu luas juring sisanya (360° − θ).']], petunjuk: [`Luas lingkaran = 22/7 × ${r} × ${r} = ${rb(L)} cm².`, `Juring = ${pecahanSudut(t)} × ${rb(L)}.`], langkah: [`L = ${rb(L)} cm²`, `juring = ${t}/360 × ${rb(L)}`, `= ${rb(j)} cm²`] }, () => this.gen()); } },
  { id: 'L3-G3', tag: 'busur-juring', level: 3, tp: 'TP3', kognitif: 'C4', tipe: 'gen', indikator: 'Menentukan sudut pusat dari panjang busur', gen() { const r = 7 * R(1, 5), t = P(SUDUT), K = 44 * r / 7, b = K * t / 360; if (!Number.isInteger(b)) return this.gen();
    return beda({ soal: `Panjang busur ${b} cm pada lingkaran berjari-jari ${r} cm (π = 22/7). Besar sudut pusatnya … derajat.`, jawab: t, label: 'derajat', salah: [[t / 2, 'Pembandingnya 360°, bukan 180°.'], [360 - t, 'Itu sudut juring sisanya.'], [2 * t, 'Busur : keliling = θ : 360°, jadi θ = busur : K × 360°.']], petunjuk: [`Keliling = 2 × 22/7 × ${r} = ${K} cm.`, `Busur : keliling = ${b} : ${K} = θ : 360°.`], langkah: [`K = ${K} cm`, `θ = ${b} : ${K} × 360°`, `= ${t}°`] }, () => this.gen()); } },

  { id: 'L1-01', level: 1, tp: 'TP1', kognitif: 'C1', tipe: 'pg', indikator: 'Mengenali diameter', soal: 'Ruas garis yang menghubungkan dua titik pada lingkaran dan melalui titik pusat disebut …', opsi: ['diameter', 'jari-jari', 'busur', 'juring'], kunci: 0, pembahasan: 'Diameter melalui titik pusat dan panjangnya dua kali jari-jari.' },
  { id: 'L1-02', level: 1, tp: 'TP1', kognitif: 'C2', tipe: 'bs', indikator: 'Memahami hubungan diameter dan jari-jari', soal: 'Panjang diameter dua kali panjang jari-jari.', kunci: true, pembahasan: 'Diameter terdiri atas dua jari-jari yang segaris.' },
  { id: 'L1-03', level: 1, tp: 'TP1', kognitif: 'C3', tipe: 'pg', indikator: 'Menentukan keliling lingkaran', soal: 'Keliling lingkaran dengan jari-jari 14 cm (π = 22/7) adalah …', opsi: ['88 cm', '44 cm', '616 cm', '28 cm'], kunci: 0, pembahasan: '2 × 22/7 × 14 = 88 cm.' },
  { id: 'L2-01', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'pg', indikator: 'Menentukan luas lingkaran dari diameter', soal: 'Luas lingkaran dengan diameter 28 cm (π = 22/7) adalah …', opsi: ['616 cm²', '2.464 cm²', '88 cm²', '1.232 cm²'], kunci: 0, pembahasan: 'r = 14, L = 22/7 × 14 × 14 = 616 cm².' },
  { id: 'L2-02', level: 2, tp: 'TP1', kognitif: 'C2', tipe: 'bs', indikator: 'Memahami arti π', soal: 'π adalah perbandingan keliling lingkaran dengan jari-jarinya.', kunci: false, pembahasan: 'π adalah perbandingan keliling dengan diameter. Keliling dibagi jari-jari hasilnya 2π.' },
  { id: 'L2-03', level: 2, tp: 'TP3', kognitif: 'C3', tipe: 'pg', indikator: 'Menentukan panjang busur', soal: 'Panjang busur di hadapan sudut pusat 60° pada lingkaran berjari-jari 21 cm (π = 22/7) adalah …', opsi: ['22 cm', '231 cm', '132 cm', '44 cm'], kunci: 0, pembahasan: '1/6 × 132 = 22 cm. 231 adalah luas juringnya.' },
  { id: 'L3-01', level: 3, tp: 'TP3', kognitif: 'C4', tipe: 'pg', indikator: 'Menentukan luas juring', soal: 'Luas juring dengan sudut pusat 90° pada lingkaran berjari-jari 14 cm (π = 22/7) adalah …', opsi: ['154 cm²', '22 cm²', '616 cm²', '308 cm²'], kunci: 0, pembahasan: '¼ × 616 = 154 cm². 22 adalah panjang busurnya.' },
  { id: 'L3-02', level: 3, tp: 'TP2', kognitif: 'C4', tipe: 'pg', indikator: 'Menentukan perubahan luas karena perubahan jari-jari', soal: 'Jari-jari sebuah lingkaran dijadikan 2 kali. Luasnya menjadi …', opsi: ['4 kali semula', '2 kali semula', '8 kali semula', '6 kali semula'], kunci: 0, pembahasan: 'L = πr²: jari-jari 2 kali, luas 2 × 2 = 4 kali. Kelilingnya hanya 2 kali.' }
];
