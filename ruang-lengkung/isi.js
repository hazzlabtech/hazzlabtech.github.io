/* @file: ruang-lengkung/isi.js. Seluruh isi materi ini. Mesinnya ada di folder mesin/. */
"use strict";
/* =====================================================================
   ===================  EDIT KONTEN DI SINI  ============================
   Isi: Bangun Ruang Sisi Lengkung: tabung, kerucut, bola (Matematika, Kelas IX).
   WAKTU: tiap pertemuan 2 JP x 35 menit = 70 menit, seluruhnya 4 pertemuan = 280 menit.
   Banyak pertemuan dipilih guru (4 pertemuan). Cocokkan urutan dan TP dengan Promes dan ATP madrasah.
   Pertemuan 1: tabung, jaring-jaring, luas permukaan. Pertemuan 2: volume tabung. Pertemuan 3: kerucut. Pertemuan 4: bola dan gabungan.
   π memakai 22/7 bila jari-jari kelipatan 7, 3,14 untuk yang lain, atau hasil ditulis dalam π (misalnya 48π).
   ===================================================================== */
const CONFIG = {
  judul: 'Bangun Ruang Sisi Lengkung', mapel: 'Matematika', kelas: 'IX', fase: 'D',
  guru: 'Pak Hazz', sekolah: 'MTs An-Nawawi 01 Berjan', jenjang: 'mts', model: 'discovery',
  id: 'ruang-lengkung', singkat: 'Ruang lengkung', pertemuan: 4, jp: 2, menitJP: 35,
  tp: { TP1: 'Menentukan unsur, jaring-jaring, luas permukaan, dan volume tabung serta memakainya dalam masalah.', TP2: 'Menentukan garis pelukis, luas permukaan, dan volume kerucut serta memakainya dalam masalah.', TP3: 'Menentukan luas permukaan dan volume bola serta bangun gabungan, dan memakainya dalam masalah.' },
  kbc: { cinta: ['Cinta Lingkungan', 'Cinta Allah Swt. dan Rasul-Nya'], dpl: ['Penalaran kritis', 'Kemandirian'],
    integrasi: 'Rasulullah saw. berwudu dengan satu mud air, kurang dari satu liter (HR Bukhari dan Muslim). Menghitung volume tandon asrama membantu santri memahami berapa banyak air yang dipakai bersama dan pentingnya tidak boros saat berwudu.',
    nilai: { t: 'Kira-kira berapa liter air yang kamu pakai setiap kali berwudu? Apa yang bisa kamu lakukan agar air tandon cukup untuk semua santri?', contoh: 'Mengecilkan keran, menutupnya saat tidak dipakai, dan melapor bila ada keran yang bocor.' } }
};

const PENENTU_CAT = 'Pertanyaan penentu. 1 menit berpikir sendiri, angkat kartu bersama, hitung, buka jawaban. 80% ke atas: lanjut. 50 sampai 79%: murid saling menjelaskan alasan 2 menit, lalu soal lain. Di bawah 50%: tekan tombol Ulang. Yang dibahas adalah alasannya, bukan siapa yang salah. Tanpa kartu: jari 1 sampai 4.';
const TIKET_CAT = 'Tiga menit mengerjakan, dua menit mencocokkan. Minta murid yang benar 2 atau 3 soal mengangkat tangan, lalu ketik jumlahnya. Bila di bawah 80%, tujuan ini ditandai "perlu diulang" saat pertemuan diakhiri lewat Ruang guru.';
const JALUR_CAT = 'Diferensiasi proses: tujuan sama, titik mulai dan bantuannya berbeda. Dampingi dulu kelompok Mengisi. Tombol Petunjuk dan Jawaban bekerja per tingkat. Soal baru mengganti semua soal dengan angka lain.';
const JALUR_TUGAS = ['Boleh memakai petunjuk dan menulis rumusnya dulu. Dua benar tanpa petunjuk? Pindah ke Menambah.', 'Tulis rumus, substitusi, lalu hitung. Dua benar berturut-turut? Pindah ke Berbagi.', 'Selesaikan, lalu dampingi satu teman di tingkat Mengisi. Beri pertanyaan, bukan jawaban.'];
const AJAK_TIKET = 'Kerjakan sendiri di selembar kertas. Hasilnya dipakai untuk menyiapkan pertemuan berikutnya.';
const RUMUS = `<table class="tb-m"><tbody><tr><th scope="col">Bangun</th><th scope="col">Luas permukaan</th><th scope="col">Volume</th></tr><tr><td>Tabung</td><td>2πr² + 2πrt</td><td>πr²t</td></tr><tr><td>Kerucut</td><td>πr² + πrs</td><td>⅓πr²t</td></tr><tr><td>Bola</td><td>4πr²</td><td>⁴⁄₃πr³</td></tr></tbody></table>`;

const SLIDES = [
  /* ===== PERTEMUAN 1: TABUNG, JARING-JARING, LUAS PERMUKAAN ===== */
  { tipe: 'judul', waktu: 3, n: 'Buka', p: 1, judul: 'Bangun Ruang Sisi Lengkung',
    pasang: w => { adeganBeduk(w).tampil(1); w.querySelector('svg').setAttribute('preserveAspectRatio', 'xMidYMid meet'); }, sub: 'Beduk, tumpeng, dan kubah masjid: bangun ruang yang permukaannya melengkung. Bagaimana menghitung luas dan isinya?',
    catatan: 'Materi ini empat pertemuan: luas permukaan tabung; volume tabung; kerucut; bola dan bangun gabungan. Tekan Mulai jam saat pelajaran dimulai.' },

  { tipe: 'materi', id: 'tujuan', waktu: 2, n: 'Buka', p: 1, label: 'Tujuan', judul: 'Apa yang akan kamu capai di materi ini?', penanda: 'TP', poin: [CONFIG.tp.TP1, CONFIG.tp.TP2, CONFIG.tp.TP3],
    catatan: 'Tujuan pembelajaran ini rumusan kerja; cocokkan dengan CP dan ATP resmi madrasah.' },

  { tipe: 'cek', id: 'cek', waktu: 7, n: 'Buka', p: 1, label: 'Cek awal', judul: 'Seberapa isi gelasmu hari ini?', gelas: 'Gelas setiap orang tidak sama penuh, dan itu wajar. Kita lihat dulu isinya, lalu kita isi bersama.',
    soal: 'Kerjakan tiga soal ini di buku, sendiri, 3 menit. Tidak dinilai. Pakai π = 22/7.',
    butir: [{ t: 'Keliling lingkaran berjari-jari 7 cm?', j: '44 cm' }, { t: 'Luas lingkaran berjari-jari 7 cm?', j: '154 cm²' }, { t: 'Luas persegi panjang 44 cm × 10 cm?', j: '440 cm²' }],
    jalur: ['Keliling lingkaran, dengan petunjuk', 'Luas lingkaran', 'Luas persegi panjang, lalu membantu teman'],
    catatan: 'Ketiganya adalah bagian jaring-jaring tabung: keliling alas menjadi panjang selimut. Masukkan jumlah murid tiap tingkat.' },

  { tipe: 'cerita', id: 'cerita1', waktu: 6, n: 'Niteni', p: 1, label: 'Dunia nyata', judul: 'Mengecat beduk masjid', adegan: adeganBeduk, detik: 60,
    kisah: ['Menjelang Ramadan, pengurus masjid akan mengecat badan beduk dan mengganti kulitnya.', 'Beduk berbentuk tabung dengan diameter 70 cm dan panjang 100 cm.', 'Badan beduk adalah bagian lengkungnya; kulit menutup kedua lingkaran di ujungnya.'],
    tanya: '<b>Bagaimana cara menghitung luas badan beduk yang melengkung?</b> Bayangkan badan itu dibuka.',
    catatan: 'Arahkan ke ide jaring-jaring: badan tabung yang dibuka menjadi persegi panjang dengan panjang sama dengan keliling lingkaran. Jawaban: 2 × 22/7 × 35 × 100 = 22.000 cm² = 2,2 m².' },

  { tipe: 'jaring', id: 'eks1', waktu: 13, n: 'Niteni', p: 1, label: 'Eksplorasi', judul: 'Membuka tabung menjadi jaring-jaring',
    soal: [{ n: 'r = 3, t = 5', bangun: 'tabung', r: 3, t: 5, tanya: 'Tekan <b>Buka jaring-jaring</b>. Bangun apa saja yang terbentuk? Berapa panjang persegi panjangnya?', a: 'Dua lingkaran (alas dan tutup) dan satu persegi panjang (selimut). Panjang selimut = keliling alas = 2πr.' },
           { n: 'r = 2, t = 7', bangun: 'tabung', r: 2, t: 7, tanya: 'Tabung lebih ramping dan tinggi. Perkirakan dulu: luas selimutnya lebih besar atau lebih kecil dari luas alas dan tutupnya?', a: 'Selimut 28π, alas dan tutup 8π. Pada tabung tinggi, selimutlah yang paling luas.' },
           { n: 'r = 4, t = 2', bangun: 'tabung', r: 4, t: 2, tanya: 'Tabung pendek dan lebar seperti kaleng ikan. Bagian mana yang paling luas sekarang?', a: 'Alas dan tutup 32π, selimut 16π. Pada tabung pendek, alas dan tutup yang paling luas.' }],
    catatan: 'Bawa kaleng bekas dengan label kertas: sobek labelnya di depan kelas, bentuknya persegi panjang. Minta murid menulis rumus luas permukaan sendiri sebelum tab Konsep.' },

  { tipe: 'konsep', id: 'konsep1', waktu: 8, n: 'Niteni', p: 1, label: 'Konsep', judul: 'Unsur dan luas permukaan tabung',
    tab: [{ n: 'Unsur', h: '<ul><li>Dua sisi lingkaran yang sejajar dan kongruen: alas dan tutup.</li><li>Satu sisi lengkung: selimut.</li><li>Jari-jari r, diameter d = 2r, tinggi t.</li></ul>' },
          { n: 'Jaring-jaring', h: '<p>Dua lingkaran dan satu persegi panjang. Panjang persegi panjang = keliling alas = 2πr, lebarnya = t.</p>' },
          { n: 'Luas', h: '<p class="formula">L = 2πr² + 2πrt = 2πr(r + t)</p><p>Luas selimut saja: 2πrt. Tabung tanpa tutup: πr² + 2πrt.</p>' },
          { n: 'Nilai π', h: '<ul><li>22/7 bila r atau d kelipatan 7.</li><li>3,14 untuk yang lain.</li><li>Atau tulis hasilnya dalam π, misalnya 48π cm².</li></ul>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Diameter dipakai sebagai jari-jari.</b> Bila diketahui d = 14, maka r = 7.</li><li><b>Alas hanya dihitung sekali.</b> Tabung tertutup punya dua lingkaran.</li><li><b>Selimut = πr × t.</b> Panjang selimut adalah keliling, 2πr.</li></ul>' }],
    catatan: 'Kaitkan dengan cerita beduk: badan beduk = selimut, kulit = dua lingkaran.' },

  { tipe: 'langkah', id: 'contoh1', waktu: 8, n: 'Nirokke', p: 1, label: 'Contoh', judul: 'Luas label dan luas permukaan kaleng',
    soal: 'Kaleng susu berjari-jari 7 cm dan tinggi 10 cm. Tentukan luas labelnya (selimut) dan luas seluruh permukaan kaleng. Pakai π = 22/7.',
    langkah: [['Luas alas', runtut('πr² = 22/7 × 7 × 7 | = 154 cm²')], ['Selimut', runtut('2πrt = 2 × 22/7 × 7 × 10 | = 440 cm²')], ['Luas permukaan', runtut('L = 2 × 154 + 440 | = 748 cm²')]],
    gambar: k => k >= 2 ? jaringSVG({ bangun: 'tabung', r: 7, t: 10 }) : ruangSVG([{ bangun: 'tabung', r: 7, t: 10 }], 560, 420, 'Kaleng berjari-jari 7 cm dan tinggi 10 cm'),
    catatan: 'Tekankan urutan: hitung luas alas sekali, lalu kalikan 2. Label kaleng hanya menutup selimut.' },

  { tipe: 'benar-salah', id: 'bs1', waktu: 4, n: 'Nirokke', p: 1, label: 'Kuis cepat', judul: 'Benar atau salah?',
    pernyataan: [{ t: 'Jaring-jaring tabung terdiri atas dua lingkaran dan satu persegi panjang.', j: true, a: 'Alas, tutup, dan selimut.' }, { t: 'Panjang persegi panjang pada jaring-jaring tabung sama dengan diameter alas.', j: false, a: 'Sama dengan keliling alas, 2πr.' }, { t: 'Luas selimut tabung berjari-jari 7 cm dan tinggi 5 cm adalah 220 cm².', j: true, a: '2 × 22/7 × 7 × 5 = 220.' }, { t: 'Tabung tanpa tutup mempunyai luas permukaan 2πr² + 2πrt.', j: false, a: 'Tanpa tutup: πr² + 2πrt.' }],
    catatan: 'Murid menjawab dulu di buku, baru ketuk jawaban.' },

  { tipe: 'penentu', id: 'penentu1', waktu: 5, n: 'Nirokke', p: 1, label: 'Penentu', judul: 'Luas permukaan tabung', tp: ['TP1'], ulang: 'eks1',
    soal: [{ id: 'P-01', tp: 'TP1', soal: 'Tabung berjari-jari 7 cm dan tinggi 5 cm. Luas permukaannya (π = 22/7) adalah …', kunci: 0, alasan: '2 × 154 + 220 = 528 cm².',
             opsi: [{ t: '528 cm²' }, { t: '220 cm²', s: 'Itu luas selimut saja.' }, { t: '374 cm²', s: 'Alas dan tutup: dua lingkaran.' }, { t: '770 cm²', s: 'Itu volume.' }] },
           { id: 'P-02', tp: 'TP1', soal: 'Panjang persegi panjang pada jaring-jaring tabung berjari-jari 7 cm (π = 22/7) adalah …', kunci: 0, alasan: 'Panjangnya sama dengan keliling alas: 2 × 22/7 × 7 = 44 cm.',
             opsi: [{ t: '44 cm' }, { t: '14 cm', s: 'Itu diameter.' }, { t: '22 cm', s: 'Itu setengah keliling.' }, { t: '154 cm', s: 'Itu luas alas.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur1', waktu: 9, n: 'Nirokke', p: 1, label: 'Latihan bertingkat', judul: 'Isi gelasmu dari tempatmu sekarang', durasi: 420, banyak: [2, 2, 1], tag: 'tabung-luas', soal: 'Kerjakan soal di tingkatmu. <b>Tulis rumusnya dulu.</b>', tugas: JALUR_TUGAS, catatan: '7 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket1', waktu: 5, n: 'Tiket', p: 1, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP1', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'Luas permukaan tabung r = 7 cm, t = 3 cm (π = 22/7)?', j: '440 cm²' }, { t: 'Luas selimut tabung r = 14 cm, t = 10 cm (π = 22/7)?', j: '880 cm²' }, { t: 'Jaring-jaring tabung terdiri atas apa saja?', j: 'Dua lingkaran dan satu persegi panjang' }], catatan: TIKET_CAT },

  /* ===== PERTEMUAN 2: VOLUME TABUNG ===== */
  { tipe: 'ingat', id: 'ingat2', waktu: 5, n: 'Ingat', p: 2, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP1'],
    soal: [{ t: 'Luas selimut tabung r = 7, t = 10 (π = 22/7)?', j: '440' }, { t: 'Keliling alas tabung r = 14 (π = 22/7)?', j: '88' }, { t: 'Luas alas tabung r = 7 (π = 22/7)?', j: '154' }, { t: 'Soal lama: tongkat 1 m berbayangan 2 m, bayangan tiang 8 m. Tinggi tiang?', j: '4 m' }],
    catatan: 'Nomor 3 menyiapkan volume: luas alas × tinggi.' },

  { tipe: 'tuang', id: 'eks2', waktu: 13, n: 'Niteni', p: 2, label: 'Eksplorasi', judul: 'Berapa kali menuang sampai penuh?',
    soal: [{ n: 'Tinggi 2 kali', dari: { bangun: 'tabung', r: 2, t: 4 }, ke: { bangun: 'tabung', r: 2, t: 8 }, isi: 1 / 2, tuang: 2, opsi: ['2 kali', '4 kali', '8 kali'], kunci: 0, tanya: 'Gelas merah berjari-jari 2 dan tinggi 4. Wadah hijau berjari-jari sama tetapi tingginya 8. <b>Berapa kali gelas merah dituang sampai wadah hijau penuh?</b> Pilih tebakan, lalu tuang.', a: 'Tinggi 2 kali, volume 2 kali. Volume sebanding dengan tinggi.' },
           { n: 'Jari-jari 2 kali', dari: { bangun: 'tabung', r: 2, t: 4 }, ke: { bangun: 'tabung', r: 4, t: 4 }, isi: 1 / 4, tuang: 4, opsi: ['2 kali', '4 kali', '8 kali'], kunci: 1, tanya: 'Sekarang tingginya sama, tetapi jari-jari wadah hijau 2 kali (r = 4). Berapa kali menuang?', a: 'Jari-jari 2 kali membuat luas alas 2 × 2 = 4 kali, karena luas alas memakai r². Volume 4 kali.' },
           { n: 'Keduanya 2 kali', dari: { bangun: 'tabung', r: 2, t: 4 }, ke: { bangun: 'tabung', r: 4, t: 8 }, isi: 1 / 8, tuang: 8, opsi: ['4 kali', '6 kali', '8 kali'], kunci: 2, tanya: 'Jari-jari dan tinggi wadah hijau sama-sama 2 kali. Berapa kali menuang?', a: 'Luas alas 4 kali dan tinggi 2 kali, jadi volume 4 × 2 = 8 kali.' }],
    catatan: 'Biarkan murid berdebat tentang percobaan 2; banyak yang menebak 2 kali. Bila ada gelas dan ember plastik, peragakan dengan air.' },

  { tipe: 'konsep', id: 'konsep2', waktu: 7, n: 'Niteni', p: 2, label: 'Konsep', judul: 'Volume tabung',
    tab: [{ n: 'Rumus', h: '<p class="formula">V = luas alas × tinggi = πr²t</p><p>Tabung adalah tumpukan lingkaran setinggi t, seperti tumpukan uang logam.</p>' },
          { n: 'Satuan', h: '<ul><li>1 liter = 1 dm³ = 1.000 cm³.</li><li>1 m³ = 1.000 liter.</li></ul>' },
          { n: 'Perubahan ukuran', h: '<ul><li>Tinggi dikali k: volume dikali k.</li><li>Jari-jari dikali k: volume dikali k².</li></ul>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Diameter dipakai sebagai r.</b> Volumenya menjadi 4 kali terlalu besar.</li><li><b>πr²t tertukar dengan 2πrt.</b> 2πrt adalah luas selimut, bukan volume.</li><li><b>Satuan liter.</b> cm³ dibagi 1.000 menjadi liter.</li></ul>' }],
    catatan: 'Kaitkan dengan eksplorasi: r² menjelaskan mengapa jari-jari 2 kali membuat volume 4 kali.' },

  { tipe: 'langkah', id: 'contoh2', waktu: 8, n: 'Nirokke', p: 2, label: 'Contoh', judul: 'Isi tandon air asrama',
    soal: 'Tandon air asrama berbentuk tabung dengan jari-jari 70 cm dan tinggi 150 cm. Berapa liter air yang dapat ditampungnya? Pakai π = 22/7.',
    langkah: [['Luas alas', runtut('πr² = 22/7 × 70 × 70 | = 15.400 cm²')], ['Volume', runtut('V = 15.400 × 150 | = 2.310.000 cm³')], ['Liter', runtut('2.310.000 : 1.000 | = 2.310 liter')]],
    gambar: () => ruangSVG([{ bangun: 'tabung', r: 70, t: 150, isi: 1 }], 560, 420, 'Tandon air berjari-jari 70 cm dan tinggi 150 cm'),
    catatan: 'Hubungkan dengan integrasi KBC: bila satu kali wudu memakai kira-kira 1 liter, satu tandon cukup untuk sekitar 2.300 kali wudu.' },

  { tipe: 'lengkapi', id: 'lengkapi2', waktu: 8, n: 'Nirokke', p: 2, label: 'Lengkapi langkah', judul: 'Bantuannya makin sedikit. Langkahmu makin banyak.',
    tahap: [{ n: 'Tinggal satu', kosong: 1, soal: 'Tentukan volume kaleng berjari-jari 7 cm dan tinggi 12 cm (π = 22/7).', baris: [['V = πr²t', 'rumus'], ['V = 22/7 × 7 × 7 × 12', 'substitusi'], ['V = 1.848 cm³', 'hitung']], tanya: 'berapa luas alas kaleng itu?' },
            { n: 'Tinggal dua', kosong: 2, soal: 'Tentukan volume tabung berdiameter 14 cm dan tinggi 20 cm (π = 22/7).', baris: [['r = 14 : 2 = 7 cm', 'jari-jari'], ['V = 22/7 × 7 × 7 × 20', 'substitusi'], ['V = 3.080 cm³', 'hitung']], tanya: 'berapa hasilnya bila diameter keliru dipakai sebagai jari-jari?' },
            { n: 'Sendiri', kosong: 3, soal: 'Volume tabung 3.080 cm³ dan jari-jarinya 7 cm. Tentukan tingginya (π = 22/7).', baris: [['luas alas = 22/7 × 7 × 7 = 154', 'luas alas'], ['t = V : luas alas', 'rumus dibalik'], ['t = 3.080 : 154 = 20 cm', 'hitung']], tanya: 'mengapa volume dibagi luas alas?' }],
    catatan: 'Jawaban pertanyaan tahap 2: 22/7 × 14 × 14 × 20 = 12.320 cm³, empat kali terlalu besar.' },

  { tipe: 'pasangkan', id: 'pasang2', waktu: 4, n: 'Nirokke', p: 2, label: 'Aktivitas', judul: 'Pasangkan rumus dengan artinya', instruksi: 'Ketuk satu rumus di kiri, lalu artinya di kanan.',
    pasangan: [{ k: 'πr²', r: 'luas alas tabung' }, { k: '2πr', r: 'keliling alas' }, { k: '2πrt', r: 'luas selimut tabung' }, { k: 'πr²t', r: 'volume tabung' }],
    catatan: 'Empat rumus ini sering tertukar. Minta murid menyebut satuannya: cm, cm², atau cm³.' },

  { tipe: 'benar-salah', id: 'bs2', waktu: 4, n: 'Nirokke', p: 2, label: 'Kuis cepat', judul: 'Benar atau salah?',
    pernyataan: [{ t: 'Volume tabung sama dengan luas alas dikali tinggi.', j: true, a: 'V = πr²t.' }, { t: 'Bila tinggi tabung dikali 2, volumenya menjadi 4 kali.', j: false, a: 'Tinggi 2 kali: volume 2 kali. Jari-jari 2 kali: volume 4 kali.' }, { t: '1 liter sama dengan 1.000 cm³.', j: true, a: '1 liter = 1 dm³ = 1.000 cm³.' }, { t: 'Tabung berjari-jari 7 cm dan tinggi 10 cm bervolume 1.540 cm³ (π = 22/7).', j: true, a: '154 × 10 = 1.540.' }],
    catatan: 'Murid menjawab dulu di buku, baru ketuk jawaban.' },

  { tipe: 'penentu', id: 'penentu2', waktu: 5, n: 'Nirokke', p: 2, label: 'Penentu', judul: 'Volume tabung', tp: ['TP1'], ulang: 'eks2',
    soal: [{ id: 'P-03', tp: 'TP1', soal: 'Tabung berdiameter 14 cm dan tinggi 10 cm. Volumenya (π = 22/7) adalah …', kunci: 0, alasan: 'r = 7, V = 154 × 10 = 1.540 cm³.',
             opsi: [{ t: '1.540 cm³' }, { t: '6.160 cm³', s: 'Itu memakai diameter 14 sebagai jari-jari.' }, { t: '440 cm³', s: 'Itu luas selimut.' }, { t: '154 cm³', s: 'Itu luas alas; kalikan dengan tinggi.' }] },
           { id: 'P-04', tp: 'TP1', soal: 'Jari-jari sebuah tabung dijadikan 2 kali, tingginya tetap. Volumenya menjadi …', kunci: 0, alasan: 'Luas alas memakai r², jadi volume 2² = 4 kali.',
             opsi: [{ t: '4 kali semula' }, { t: '2 kali semula', s: 'Luas alas memakai r², jadi dikali 4.' }, { t: '8 kali semula', s: 'Tingginya tidak berubah.' }, { t: 'tetap', s: 'Jari-jari yang lebih besar menambah volume.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur2', waktu: 11, n: 'Nirokke', p: 2, label: 'Latihan bertingkat', judul: 'Lanjutkan isi gelasmu', durasi: 540, banyak: [2, 2, 1], tag: 'tabung-volume', soal: 'Kerjakan soal di tingkatmu. <b>Periksa: jari-jari atau diameter?</b>', tugas: JALUR_TUGAS, catatan: '9 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket2', waktu: 5, n: 'Tiket', p: 2, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP1', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'Volume tabung r = 7 cm, t = 4 cm (π = 22/7)?', j: '616 cm³' }, { t: 'Volume tabung r = 10 cm, t = 5 cm (π = 3,14)?', j: '1.570 cm³' }, { t: 'Jari-jari tabung dijadikan 3 kali, tinggi tetap. Volumenya?', j: '9 kali semula' }], catatan: TIKET_CAT },

  /* ===== PERTEMUAN 3: KERUCUT ===== */
  { tipe: 'ingat', id: 'ingat3', waktu: 5, n: 'Ingat', p: 3, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP1'],
    soal: [{ t: 'Volume tabung r = 7, t = 2 (π = 22/7)?', j: '308' }, { t: 'Jari-jari tabung 2 kali, tinggi tetap. Volume?', j: '4 kali' }, { t: 'Sisi miring segitiga siku-siku bersisi 6 dan 8?', j: '10' }, { t: 'Soal lama: DE ∥ BC, AD = 2, AB = 6, BC = 9. Panjang DE?', j: '3' }],
    catatan: 'Nomor 3 menyiapkan garis pelukis kerucut dengan Teorema Pythagoras.' },

  { tipe: 'cerita', id: 'cerita3', waktu: 5, n: 'Niteni', p: 3, label: 'Dunia nyata', judul: 'Tumpeng syukuran', adegan: adeganTumpeng, detik: 60,
    kisah: ['Untuk syukuran khataman, santri membuat nasi tumpeng berbentuk kerucut.', 'Jari-jari alasnya 7 cm dan tingginya 24 cm.', 'Tumpeng akan ditutup daun pisang sebelum disajikan.'],
    tanya: '<b>Berapa luas daun pisang yang menutup selimut tumpeng, dan berapa banyak nasinya?</b>',
    catatan: 'Arahkan ke garis pelukis s, jarak dari puncak ke tepi alas, yang menjadi jari-jari juring pada jaring-jaring. Jawaban dibahas di slide Contoh.' },

  { tipe: 'jaring', id: 'eks3', waktu: 8, n: 'Niteni', p: 3, label: 'Eksplorasi', judul: 'Membuka kerucut menjadi jaring-jaring',
    soal: [{ n: 'r = 3, t = 4', bangun: 'kerucut', r: 3, t: 4, tanya: 'Tekan <b>Buka jaring-jaring</b>. Bangun apa yang terbentuk dari selimut kerucut? Berapa jari-jarinya?', a: 'Selimut menjadi juring lingkaran berjari-jari s (garis pelukis). Panjang busurnya = keliling alas = 2πr.' },
           { n: 'r = 6, t = 8', bangun: 'kerucut', r: 6, t: 8, tanya: 'Bandingkan dengan kerucut pertama. Apa hubungan r, t, dan s?', a: 's² = r² + t², karena r, t, dan s membentuk segitiga siku-siku.' },
           { n: 'r = 5, t = 12', bangun: 'kerucut', r: 5, t: 12, tanya: 'Kerucut tinggi dan ramping. Juringnya lebar atau sempit?', a: 'Makin ramping kerucut, makin sempit juringnya (sudut juring = 360° × r : s).' }],
    catatan: 'Bila ada kertas karton, gulung juring menjadi kerucut topi di depan kelas.' },

  { tipe: 'tuang', id: 'eks3b', waktu: 6, n: 'Niteni', p: 3, label: 'Eksplorasi', judul: 'Kerucut dan tabung yang sama alas dan tingginya',
    soal: [{ n: 'Kerucut ke tabung', dari: { bangun: 'kerucut', r: 3, t: 6 }, ke: { bangun: 'tabung', r: 3, t: 6 }, isi: 1 / 3, tuang: 3, opsi: ['2 kali', '3 kali', '4 kali'], kunci: 1, tanya: 'Kerucut dan tabung berjari-jari 3 dan tinggi 6. <b>Berapa kali kerucut dituang sampai tabung penuh?</b>', a: 'Tiga kali. Volume kerucut = ⅓ volume tabung yang alas dan tingginya sama: ⅓πr²t.' }],
    catatan: 'Percobaan ini dasar rumus volume kerucut. Bila ada gelas kerucut kertas, peragakan dengan beras.' },

  { tipe: 'konsep', id: 'konsep3', waktu: 8, n: 'Niteni', p: 3, label: 'Konsep', judul: 'Garis pelukis, luas, dan volume kerucut',
    tab: [{ n: 'Garis pelukis', h: '<p class="formula">s² = r² + t²</p><p>s adalah jarak dari puncak ke tepi alas. Contoh: r = 3, t = 4, maka s = 5.</p>' },
          { n: 'Luas', h: '<p class="formula">L = πr² + πrs = πr(r + s)</p><p>Luas selimut saja: πrs. Kerucut tanpa alas (topi): πrs.</p>' },
          { n: 'Volume', h: '<p class="formula">V = ⅓πr²t</p><p>Sepertiga volume tabung yang alas dan tingginya sama.</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Selimut memakai t.</b> Luas selimut memakai s: πrs.</li><li><b>Volume memakai s.</b> Volume memakai tinggi t.</li><li><b>Lupa ⅓.</b> Tanpa ⅓, yang terhitung adalah volume tabung.</li></ul>' }],
    catatan: 'Tekankan perbedaan peran s (untuk luas) dan t (untuk volume).' },

  { tipe: 'langkah', id: 'contoh3', waktu: 8, n: 'Nirokke', p: 3, label: 'Contoh', judul: 'Daun pisang dan nasi tumpeng',
    soal: 'Tumpeng berjari-jari 7 cm dan tinggi 24 cm. Tentukan luas daun pisang yang menutup selimutnya dan volume nasinya (π = 22/7).',
    langkah: [['Garis pelukis', runtut('s² = 7² + 24² = 625 | s = 25 cm')], ['Selimut', runtut('πrs = 22/7 × 7 × 25 | = 550 cm²')], ['Volume', runtut('⅓πr²t = ⅓ × 22/7 × 7 × 7 × 24 | = 1.232 cm³')]],
    gambar: () => ruangSVG([{ bangun: 'kerucut', r: 7, t: 24 }], 560, 420, 'Tumpeng berjari-jari 7 cm dan tinggi 24 cm'),
    catatan: 'Volume 1.232 cm³ kira-kira 1,2 liter nasi.' },

  { tipe: 'lengkapi', id: 'lengkapi3', waktu: 6, n: 'Nirokke', p: 3, label: 'Lengkapi langkah', judul: 'Bantuannya makin sedikit. Langkahmu makin banyak.',
    tahap: [{ n: 'Tinggal satu', kosong: 1, soal: 'Kerucut r = 6 cm, t = 8 cm. Tentukan garis pelukisnya.', baris: [['s² = r² + t²', 'rumus'], ['s² = 36 + 64 = 100', 'substitusi'], ['s = 10 cm', 'akar']], tanya: 'mengapa s lebih panjang dari t?' },
            { n: 'Tinggal dua', kosong: 2, soal: 'Kerucut r = 3 cm, t = 4 cm. Tentukan luas permukaannya dalam π.', baris: [['s = 5 cm', 'garis pelukis'], ['L = πr(r + s) = π × 3 × 8', 'substitusi'], ['L = 24π cm²', 'hitung']], tanya: 'berapa luas selimutnya saja?' },
            { n: 'Sendiri', kosong: 3, soal: 'Kerucut r = 6 cm, t = 8 cm. Tentukan volumenya dalam π.', baris: [['V = ⅓πr²t', 'rumus'], ['V = ⅓ × π × 36 × 8', 'substitusi'], ['V = 96π cm³', 'hitung']], tanya: 'berapa volume tabung dengan alas dan tinggi yang sama?' }],
    catatan: 'Jawaban: selimut tahap 2 = 15π cm²; tabung tahap 3 = 288π cm³.' },

  { tipe: 'benar-salah', id: 'bs3', waktu: 4, n: 'Nirokke', p: 3, label: 'Kuis cepat', judul: 'Benar atau salah?',
    pernyataan: [{ t: 'Jaring-jaring kerucut terdiri atas satu lingkaran dan satu juring.', j: true, a: 'Alas dan selimut.' }, { t: 'Volume kerucut adalah setengah volume tabung yang alas dan tingginya sama.', j: false, a: 'Sepertiga.' }, { t: 'Kerucut r = 5 dan t = 12 mempunyai garis pelukis 13.', j: true, a: '25 + 144 = 169 = 13².' }, { t: 'Luas selimut kerucut dihitung dengan πrt.', j: false, a: 'Luas selimut = πrs.' }],
    catatan: 'Murid menjawab dulu di buku, baru ketuk jawaban.' },

  { tipe: 'penentu', id: 'penentu3', waktu: 5, n: 'Nirokke', p: 3, label: 'Penentu', judul: 'Kerucut', tp: ['TP2'], ulang: 'eks3',
    soal: [{ id: 'P-05', tp: 'TP2', soal: 'Kerucut berjari-jari 5 cm dan tinggi 12 cm. Luas permukaannya adalah …', kunci: 0, alasan: 's = 13, L = π × 5 × (5 + 13) = 90π cm².',
             opsi: [{ t: '90π cm²' }, { t: '65π cm²', s: 'Itu luas selimut saja.' }, { t: '85π cm²', s: 'Selimut memakai garis pelukis s, bukan tinggi t.' }, { t: '100π cm²', s: 'Itu volume.' }] },
           { id: 'P-06', tp: 'TP2', soal: 'Kerucut dan tabung mempunyai alas dan tinggi yang sama. Volume tabung 600 cm³. Volume kerucut adalah …', kunci: 0, alasan: 'Volume kerucut = ⅓ × 600 = 200 cm³.',
             opsi: [{ t: '200 cm³' }, { t: '300 cm³', s: 'Sepertiga, bukan setengah.' }, { t: '1.800 cm³', s: 'Kerucut lebih kecil dari tabung.' }, { t: '600 cm³', s: 'Volume kerucut tidak sama dengan volume tabung.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur3', waktu: 10, n: 'Nirokke', p: 3, label: 'Latihan bertingkat', judul: 'Isi gelasmu dari tempatmu sekarang', durasi: 480, banyak: [2, 2, 1], tag: 'kerucut', soal: 'Kerjakan soal di tingkatmu. <b>s untuk luas, t untuk volume.</b>', tugas: JALUR_TUGAS, catatan: '8 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket3', waktu: 5, n: 'Tiket', p: 3, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP2', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'Garis pelukis kerucut r = 8 cm, t = 6 cm?', j: '10 cm' }, { t: 'Luas selimut kerucut r = 8 cm, s = 10 cm, dalam π?', j: '80π cm²' }, { t: 'Volume kerucut r = 3 cm, t = 7 cm, dalam π?', j: '21π cm³' }], catatan: TIKET_CAT },

  /* ===== PERTEMUAN 4: BOLA DAN BANGUN GABUNGAN ===== */
  { tipe: 'ingat', id: 'ingat4', waktu: 5, n: 'Ingat', p: 4, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP2'],
    soal: [{ t: 'Garis pelukis kerucut r = 5, t = 12?', j: '13' }, { t: 'Volume kerucut r = 3, t = 4, dalam π?', j: '12π' }, { t: 'Luas selimut kerucut r = 3, s = 5, dalam π?', j: '15π' }, { t: 'Volume kerucut = … volume tabung yang alas dan tingginya sama.', j: '⅓' }],
    catatan: 'Nomor 4 menyiapkan percobaan tuang bola.' },

  { tipe: 'cerita', id: 'cerita4', waktu: 5, n: 'Niteni', p: 4, label: 'Dunia nyata', judul: 'Mengecat kubah masjid', adegan: adeganKubah, detik: 60,
    kisah: ['Kubah masjid pondok berbentuk setengah bola dengan jari-jari 7 m.', 'Pengurus akan mengecat ulang bagian luar kubah.', 'Satu kaleng cat cukup untuk 10 m².'],
    tanya: '<b>Berapa luas kubah yang dicat, dan berapa kaleng cat yang perlu dibeli?</b>',
    catatan: 'Ceritakan percobaan kulit jeruk: kulit jeruk yang dikupas dapat menutup tepat 4 lingkaran berjari-jari sama dengan jeruk. Jadi luas bola = 4πr².' },

  { tipe: 'tuang', id: 'eks4', waktu: 9, n: 'Niteni', p: 4, label: 'Eksplorasi', judul: 'Bola dan tabung',
    soal: [{ n: 'Setengah bola', dari: { bangun: 'setengah-bola', r: 3 }, ke: { bangun: 'tabung', r: 3, t: 3 }, isi: 2 / 3, tuang: 1, opsi: ['⅓ bagian', '½ bagian', '⅔ bagian'], kunci: 2, tanya: 'Mangkuk setengah bola berjari-jari 3 dituang ke tabung berjari-jari 3 dan tinggi 3. <b>Berapa bagian tabung yang terisi?</b>', a: '⅔ bagian. Volume setengah bola = ⅔πr³, sedangkan tabung = πr³.' },
           { n: 'Bola utuh', dari: { bangun: 'bola', r: 3 }, ke: { bangun: 'tabung', r: 3, t: 6 }, isi: 2 / 3, tuang: 1, opsi: ['⅓ bagian', '½ bagian', '⅔ bagian'], kunci: 2, tanya: 'Bola berjari-jari 3 masuk tepat ke dalam tabung berjari-jari 3 dan tinggi 6. Berapa bagian tabung yang terisi?', a: '⅔ bagian, temuan Archimedes. Volume bola = ⅔ × πr² × 2r = ⁴⁄₃πr³.' }],
    catatan: 'Dari percobaan 2 turunkan rumus volume bola di papan: ⅔ × πr² × 2r = ⁴⁄₃πr³.' },

  { tipe: 'konsep', id: 'konsep4', waktu: 6, n: 'Niteni', p: 4, label: 'Konsep', judul: 'Luas dan volume bola',
    tab: [{ n: 'Luas', h: '<p class="formula">L = 4πr²</p><p>Setengah bola (kubah tanpa alas): 2πr². Setengah bola padat: 3πr².</p>' },
          { n: 'Volume', h: '<p class="formula">V = ⁴⁄₃πr³</p><p>Setengah bola: ⅔πr³.</p>' },
          { n: 'Ringkasan', h: RUMUS },
          { n: 'Gabungan', h: '<p>Pisahkan menjadi bangun-bangun dasar. Untuk luas, hitung hanya permukaan yang tampak di luar; bagian yang menempel tidak dihitung.</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Luas dan volume tertukar.</b> Luas memakai r², volume memakai r³.</li><li><b>Kubah dihitung dengan 4πr².</b> Kubah hanya setengah bola: 2πr².</li><li><b>Bagian yang menempel ikut dihitung.</b> Pada gabungan, tutup tabung yang tertutup setengah bola tidak dicat.</li></ul>' }],
    catatan: 'Tabel ringkasan boleh disalin ke buku sebagai kartu rumus.' },

  { tipe: 'langkah', id: 'contoh4', waktu: 7, n: 'Nirokke', p: 4, label: 'Contoh', judul: 'Mengecat kubah',
    soal: 'Kubah setengah bola berjari-jari 7 m dicat bagian luarnya. Satu kaleng cat cukup untuk 10 m². Berapa luas yang dicat dan berapa kaleng yang perlu dibeli? (π = 22/7)',
    langkah: [['Rumus', 'L = ½ × 4πr² = 2πr²'], ['Luas', runtut('L = 2 × 22/7 × 7 × 7 | = 308 m²')], ['Kaleng', runtut('308 : 10 = 30,8 | ≈ 31 kaleng (dibulatkan ke atas)')]],
    gambar: () => ruangSVG([{ bangun: 'setengah-bola', r: 7 }], 560, 420, 'Kubah setengah bola berjari-jari 7 m'),
    catatan: 'Pembulatan ke atas: 30 kaleng tidak cukup. Bandingkan dengan 4πr² = 616 m², jawaban yang salah.' },

  { tipe: 'langkah', id: 'contoh5', waktu: 7, n: 'Nirokke', p: 4, label: 'Contoh', judul: 'Bangun gabungan',
    soal: 'Tempat sampah berbentuk tabung berjari-jari 3 dm dan tinggi 10 dm, dengan tutup berbentuk setengah bola berjari-jari 3 dm. Tentukan volumenya dalam π.',
    langkah: [['Tabung', runtut('πr²t = π × 9 × 10 | = 90π dm³')], ['Setengah bola', runtut('⅔πr³ = ⅔ × π × 27 | = 18π dm³')], ['Jumlah', runtut('90π + 18π | = 108π dm³')]],
    gambar: () => ruangSVG([{ bangun: 'tabung', r: 3, t: 10 }, { bangun: 'setengah-bola', r: 3 }], 600, 420, 'Bangun gabungan dipisah: tabung dan setengah bola'),
    catatan: '108π dm³ ≈ 339 liter (π = 3,14). Minta murid menunjuk bagian yang tidak ikut dihitung bila yang ditanya luas permukaan luar: tutup tabung.' },

  { tipe: 'penentu', id: 'penentu4', waktu: 5, n: 'Nirokke', p: 4, label: 'Penentu', judul: 'Bola', tp: ['TP3'], ulang: 'eks4',
    soal: [{ id: 'P-07', tp: 'TP3', soal: 'Volume bola berjari-jari 9 cm adalah …', kunci: 0, alasan: '⁴⁄₃ × π × 729 = 972π cm³.',
             opsi: [{ t: '972π cm³' }, { t: '324π cm³', s: 'Itu luas permukaan (4πr²).' }, { t: '486π cm³', s: 'Itu setengah bola.' }, { t: '2.916π cm³', s: 'Belum dibagi 3.' }] },
           { id: 'P-08', tp: 'TP3', soal: 'Kubah setengah bola berjari-jari 7 m dicat bagian luarnya. Luas yang dicat (π = 22/7) adalah …', kunci: 0, alasan: '2πr² = 2 × 22/7 × 49 = 308 m².',
             opsi: [{ t: '308 m²' }, { t: '616 m²', s: 'Itu luas bola penuh.' }, { t: '462 m²', s: 'Alas kubah tidak dicat.' }, { t: '154 m²', s: 'Itu luas lingkaran alas.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur4', waktu: 6, n: 'Nirokke', p: 4, label: 'Latihan bertingkat', judul: 'Lanjutkan isi gelasmu', durasi: 240, banyak: [2, 2, 1], tag: 'bola', soal: 'Kerjakan soal di tingkatmu. <b>Luas memakai r², volume memakai r³.</b>', tugas: JALUR_TUGAS, catatan: '4 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'juara', id: 'juara', waktu: 6, n: 'Nambahi', p: 4, label: 'Soal juara', judul: 'Pilih satu soal, pikirkan sampai tuntas', durasi: 300,
    aturan: 'Lima menit. Tiga menit pertama tanpa petunjuk. Tulis yang sudah dicoba, termasuk yang gagal.',
    soal: [{ id: 'J-01', tp: 'TP1', judul: 'Cukupkah air tandon?', t: 'Tandon asrama berbentuk tabung berjari-jari 70 cm dan tinggi 100 cm. Setiap wudu memakai sekitar 2 liter air.<br><br><b>a.</b> Berapa liter isi tandon penuh? (π = 22/7)<br><b>b.</b> Apakah satu tandon penuh cukup untuk wudu 200 santri lima kali sehari? Jelaskan.', petunjuk: ['V = 22/7 × 70 × 70 × 100 cm³, lalu bagi 1.000.', 'Kebutuhan sehari = 200 × 5 × 2 liter.'],
             jawab: '<b>a.</b> 1.540.000 cm³ = 1.540 liter. <b>b.</b> Kebutuhan 2.000 liter, jadi tidak cukup; kurang 460 liter. Tandon perlu diisi ulang atau santri lebih hemat air.' },
           { id: 'J-02', tp: 'TP2', judul: 'Caping', t: 'Caping berbentuk kerucut tanpa alas dengan jari-jari 21 cm dan tinggi 28 cm.<br><br><b>a.</b> Tentukan garis pelukisnya.<br><b>b.</b> Berapa luas anyaman bambu untuk satu caping? (π = 22/7)', petunjuk: ['s² = 21² + 28².', 'Caping tanpa alas: hanya selimut, πrs.'],
             jawab: '<b>a.</b> s² = 441 + 784 = 1.225, s = 35 cm. <b>b.</b> πrs = 22/7 × 21 × 35 = 2.310 cm².' },
           { id: 'J-03', tp: 'TP3', judul: 'Bola dalam tabung', t: 'Tabung berjari-jari 6 cm dan tinggi 12 cm berisi air penuh. Sebuah bola berjari-jari 6 cm dimasukkan sehingga pas di dalamnya.<br><br><b>a.</b> Tentukan volume tabung dan volume bola dalam π.<br><b>b.</b> Berapa volume air yang tersisa di tabung?', petunjuk: ['V tabung = πr²t, V bola = ⁴⁄₃πr³.', 'Air yang tumpah sama dengan volume bola.'],
             jawab: '<b>a.</b> Tabung 432π cm³, bola 288π cm³. <b>b.</b> 432π − 288π = 144π cm³, yaitu ⅓ isi tabung.' }],
    catatan: 'J-01 mengaitkan dengan integrasi KBC tentang hemat air wudu. Soal yang tidak terpakai menjadi tugas asrama.' },

  { tipe: 'karya', id: 'karya', waktu: 7, n: 'Nambahi', p: 4, label: 'Karya', judul: 'Pilih bentuk karyamu', durasi: 300,
    soal: 'Tunjukkan pemahamanmu dengan cara yang paling kamu sukai. Kelompok 3 atau 4 santri, cukup setengah halaman buku.',
    pilihan: [
      { t: '<b>Jaring-jaring tabung</b> lengkap dengan keterangan ukurannya.', c: 'Dua lingkaran dan satu persegi panjang. Panjangnya sama dengan keliling alas, lebarnya sama dengan tinggi tabung.' },
      { t: '<b>Soal cerita tumpeng</b> berbentuk kerucut, lengkap dengan kuncinya.', c: 'r = 7 cm, t = 12 cm, π = 22/7. Kunci: ⅓ × 22/7 × 49 × 12 = 616 cm³.' },
      { t: 'Jelaskan <b>mengapa volume kerucut sepertiga volume tabung</b>.', c: 'Isi kerucut dengan beras, lalu tuang ke tabung yang alas dan tingginya sama. Tabung penuh setelah tiga kali tuang.' }],
    catatan: 'Nambahi dan diferensiasi produk: kelompok memilih menggambar, menulis, atau berbicara. Kriterianya sama untuk ketiganya: benar, jelas, ada alasan. 5 menit bekerja, 2 menit bertukar karya dengan kelompok sebelah; yang memilih berbicara menyampaikannya saat bertukar. Ketuk Contoh hanya bila kelompok buntu. Karya yang belum selesai diteruskan di asrama.' },

  { tipe: 'refleksi', id: 'refleksi', waktu: 3, n: 'Tutup', p: 4, label: 'Refleksi', judul: 'Sekarang, seberapa penuh gelasmu?',
    tujuan: [{ t: 'Aku bisa menghitung luas permukaan dan volume tabung.', ulang: 'eks1' }, { t: 'Aku bisa menghitung garis pelukis, luas, dan volume kerucut.', ulang: 'eks3' }, { t: 'Aku bisa menghitung luas dan volume bola serta bangun gabungan.', ulang: 'eks4' }],
    tiket: 'Jelaskan kepada temanmu: <b>mengapa volume kerucut adalah sepertiga volume tabung?</b>',
    contoh: 'Kerucut yang alas dan tingginya sama dengan tabung harus dituang tiga kali agar tabung penuh, jadi volumenya ⅓πr²t.',
    catatan: 'Penilaian diri 1 menit, penjelasan berpasangan 2 menit.' },

  { tipe: 'ingat', id: 'tiket4', waktu: 3, n: 'Tutup', p: 4, label: 'Tiket keluar', judul: 'Tiga soal penutup', hitung: true, tp: 'TP3', durasi: 150, ajakan: 'Kerjakan sendiri di selembar kertas. Hasilnya menentukan bagian yang diulang sebelum materi berikutnya.',
    soal: [{ t: 'Luas permukaan bola r = 7 cm (π = 22/7)?', j: '616 cm²' }, { t: 'Volume setengah bola r = 3 cm, dalam π?', j: '18π cm³' }, { t: 'Luas permukaan bola r = 10 cm (π = 3,14)?', j: '1.256 cm²' }],
    catatan: TIKET_CAT },

  { tipe: 'rekap', waktu: 1, n: 'Tutup', p: 4, label: 'Rekap', judul: 'Hasil belajarmu di materi ini', catatan: 'Tutup dengan rekap. Tandai "Materi ini sudah selesai" saat mengakhiri pertemuan.' },

  /* ===== TAMBAHAN ===== */
  { tipe: 'kuis', id: 'kuis', waktu: 0, n: 'Tambahan', p: 0, label: 'Kuis', judul: 'Cek pemahamanmu', jumlah: { 1: 2, 2: 2, 3: 1 }, catatan: 'Lima soal acak dari seluruh materi, jadi dipakai sesudah pertemuan 4.' },
  { tipe: 'latihan', id: 'latihan', waktu: 0, n: 'Tambahan', p: 0, label: 'Latihan tambahan', judul: 'Soal selalu baru', levelNama: ['Satu langkah', 'Dua langkah', 'Bernalar'], catatan: 'Soal dibuat acak dengan angka berbeda dari seluruh materi.' }
];

/* BANK SOAL. tag: tabung-luas, tabung-volume, kerucut, bola. Jawaban berupa bilangan bulat: banyak π, atau hasil dengan π = 22/7 dan jari-jari kelipatan 7. Bentuk butirnya dijelaskan di plsv/isi.js. */
/* Membuat ulang soal bila jawaban dan pengecohnya ada yang sama. */
const beda = (o, ulang) => new Set([o.jawab, ...o.salah.map(s => s[0])]).size === o.salah.length + 1 ? o : ulang();
const TRIPEL = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 6, 10], [9, 12, 15], [12, 5, 13], [8, 15, 17], [7, 24, 25]];
const BANK = [
  { id: 'L1-G1', tag: 'tabung-luas', level: 1, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan luas selimut tabung dalam π', gen() { const r = R(2, 9), t = R(2, 12);
    return beda({ soal: `Tabung berjari-jari ${r} cm dan tinggi ${t} cm. Luas selimutnya adalah …π cm².`, jawab: 2 * r * t, label: 'banyak π', salah: [[r * t, 'Panjang selimut adalah keliling alas, 2πr.'], [2 * r * r + 2 * r * t, 'Itu luas permukaan, bukan selimut.'], [r * r * t, 'Itu volume.']], petunjuk: ['Luas selimut = 2πrt.', `2 × ${r} × ${t}.`], langkah: [`2πrt = 2π × ${r} × ${t}`, `= ${2 * r * t}π cm²`] }, () => this.gen()); } },
  { id: 'L2-G1', tag: 'tabung-luas', level: 2, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan luas permukaan tabung dengan π = 22/7', gen() { const r = P([7, 14]), t = R(3, 20), A = 22 * r * r / 7, S = 44 * r * t / 7;
    return beda({ soal: `Tabung berjari-jari ${r} cm dan tinggi ${t} cm. Luas permukaannya (π = 22/7) adalah … cm².`, jawab: 2 * A + S, label: 'luas', salah: [[S, 'Alas dan tutup belum dihitung.'], [A + S, 'Alas dan tutup: dua lingkaran.'], [A * t, 'Itu volume.']], petunjuk: [`Luas alas = 22/7 × ${r} × ${r} = ${A}.`, `Luas selimut = 2 × 22/7 × ${r} × ${t} = ${S}.`], langkah: [`2 × ${A} = ${2 * A}`, `${2 * A} + ${S} = ${2 * A + S} cm²`] }, () => this.gen()); } },
  { id: 'L3-G1', tag: 'tabung-luas', level: 3, tp: 'TP1', kognitif: 'C4', tipe: 'gen', indikator: 'Menentukan luas permukaan tabung tanpa tutup dalam π', gen() { const r = R(2, 8), t = R(3, 12);
    return beda({ soal: `Bak mandi berbentuk tabung tanpa tutup berjari-jari ${r} dm dan tinggi ${t} dm akan dilapisi keramik di bagian dalam (dinding dan dasar). Luas yang dilapisi adalah …π dm².`, jawab: r * r + 2 * r * t, label: 'banyak π', salah: [[2 * r * r + 2 * r * t, 'Tanpa tutup: lingkarannya hanya satu.'], [2 * r * t, 'Dasar bak belum dihitung.'], [r * r * t, 'Itu volume.']], petunjuk: ['Tanpa tutup: L = πr² + 2πrt.', `${r}² + 2 × ${r} × ${t}.`], langkah: [`πr² = ${r * r}π, 2πrt = ${2 * r * t}π`, `L = ${r * r + 2 * r * t}π dm²`] }, () => this.gen()); } },

  { id: 'L1-G2', tag: 'tabung-volume', level: 1, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan volume tabung dalam π', gen() { const r = R(2, 9), t = R(2, 12);
    return beda({ soal: `Tabung berjari-jari ${r} cm dan tinggi ${t} cm. Volumenya adalah …π cm³.`, jawab: r * r * t, label: 'banyak π', salah: [[2 * r * t, 'Itu luas selimut.'], [r * t, 'Luas alas = πr², bukan πr.'], [4 * r * r * t, 'Gunakan jari-jari, bukan diameter.']], petunjuk: ['V = πr²t.', `${r}² × ${t}.`], langkah: [`V = π × ${r * r} × ${t}`, `= ${r * r * t}π cm³`] }, () => this.gen()); } },
  { id: 'L2-G2', tag: 'tabung-volume', level: 2, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan volume tabung dari diameter dengan π = 22/7', gen() { const r = P([7, 14]), d = 2 * r, t = R(2, 15), A = 22 * r * r / 7;
    return beda({ soal: `Tabung berdiameter ${d} cm dan tinggi ${t} cm. Volumenya (π = 22/7) adalah … cm³.`, jawab: A * t, label: 'volume', salah: [[22 * d * d * t / 7, 'Itu memakai diameter sebagai jari-jari.'], [44 * r * t / 7, 'Itu luas selimut.'], [A, 'Itu luas alas; kalikan dengan tinggi.']], petunjuk: [`r = ${d} : 2 = ${r} cm.`, `Luas alas = 22/7 × ${r} × ${r} = ${A}.`], langkah: [`r = ${r}, luas alas = ${A}`, `V = ${A} × ${t} = ${A * t} cm³`] }, () => this.gen()); } },
  { id: 'L3-G2', tag: 'tabung-volume', level: 3, tp: 'TP1', kognitif: 'C4', tipe: 'gen', indikator: 'Menentukan tinggi tabung dari volume', gen() { const r = R(2, 6), t = R(3, 15), V = r * r * t;
    return beda({ soal: `Volume tabung ${V}π cm³ dan jari-jarinya ${r} cm. Tinggi tabung adalah … cm.`, jawab: t, label: 'tinggi', salah: [[V / r, 'Bagi dengan r², bukan r.'], [V - r * r, 'Volume dibagi luas alas, bukan dikurangi.'], [V / (2 * r), 'Itu cara mencari tinggi dari luas selimut.']], petunjuk: ['t = V : (πr²).', `${V} : ${r * r}.`], langkah: [`πr² = ${r * r}π`, `t = ${V}π : ${r * r}π = ${t} cm`] }, () => this.gen()); } },

  { id: 'L1-G3', tag: 'kerucut', level: 1, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan garis pelukis kerucut', gen() { const [r, t, s] = P(TRIPEL);
    return beda({ soal: `Kerucut berjari-jari ${r} cm dan tinggi ${t} cm. Garis pelukisnya adalah … cm.`, jawab: s, label: 's', salah: [[r + t, 's² = r² + t², bukan s = r + t.'], [t, 'Itu tingginya.'], [r * r + t * t, 'Itu s². Ambil akarnya.']], petunjuk: ['s² = r² + t².', `s² = ${r * r} + ${t * t} = ${s * s}.`], langkah: [`s² = ${r * r} + ${t * t} = ${s * s}`, `s = ${s} cm`] }, () => this.gen()); } },
  { id: 'L2-G3', tag: 'kerucut', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan luas permukaan kerucut dalam π', gen() { const [r, t, s] = P(TRIPEL);
    return beda({ soal: `Kerucut berjari-jari ${r} cm dan tinggi ${t} cm. Luas permukaannya adalah …π cm².`, jawab: r * (r + s), label: 'banyak π', salah: [[r * s, 'Itu luas selimut saja.'], [r * (r + t), 'Selimut memakai garis pelukis s, bukan tinggi t.'], [r * r * t / 3, 'Itu volume.']], petunjuk: [`s = ${s} cm.`, 'L = πr(r + s).'], langkah: [`s² = ${r * r} + ${t * t}, s = ${s}`, `L = π × ${r} × (${r} + ${s}) = ${r * (r + s)}π cm²`] }, () => this.gen()); } },
  { id: 'L3-G3', tag: 'kerucut', level: 3, tp: 'TP2', kognitif: 'C4', tipe: 'gen', indikator: 'Menentukan volume kerucut dalam π bila garis pelukis diketahui', gen() { const [r, t, s] = P(TRIPEL); if ((r * r * t) % 3) return this.gen();
    return beda({ soal: `Kerucut berjari-jari ${r} cm dan garis pelukis ${s} cm. Volumenya adalah …π cm³.`, jawab: r * r * t / 3, label: 'banyak π', salah: [[r * r * t, 'Itu volume tabung; kerucut sepertiganya.'], [Number.isInteger(r * r * s / 3) ? r * r * s / 3 : r * r * s, 'Volume memakai tinggi t, bukan garis pelukis s.'], [r * r * t / 2, 'Sepertiga, bukan setengah.']], petunjuk: [`Cari tinggi dulu: t² = s² − r² = ${s * s} − ${r * r}.`, 'V = ⅓πr²t.'], langkah: [`t² = ${s * s - r * r}, t = ${t} cm`, `V = ⅓ × π × ${r * r} × ${t} = ${r * r * t / 3}π cm³`] }, () => this.gen()); } },

  { id: 'L1-G4', tag: 'bola', level: 1, tp: 'TP3', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan luas permukaan bola dalam π', gen() { const r = R(2, 12);
    return beda({ soal: `Bola berjari-jari ${r} cm. Luas permukaannya adalah …π cm².`, jawab: 4 * r * r, label: 'banyak π', salah: [[2 * r * r, 'Itu setengah bola.'], [r * r, 'Luas bola = 4 kali luas lingkaran besarnya.'], [4 * r * r * r, 'Luas memakai r², bukan r³.']], petunjuk: ['L = 4πr².', `4 × ${r}².`], langkah: [`L = 4π × ${r * r}`, `= ${4 * r * r}π cm²`] }, () => this.gen()); } },
  { id: 'L2-G4', tag: 'bola', level: 2, tp: 'TP3', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan volume bola dalam π', gen() { const r = P([3, 6, 9, 12]);
    return beda({ soal: `Bola berjari-jari ${r} cm. Volumenya adalah …π cm³.`, jawab: 4 * r ** 3 / 3, label: 'banyak π', salah: [[4 * r * r, 'Itu luas permukaan.'], [4 * r ** 3, 'Belum dibagi 3.'], [2 * r ** 3 / 3, 'Itu setengah bola.']], petunjuk: ['V = ⁴⁄₃πr³.', `${r}³ = ${r ** 3}.`], langkah: [`r³ = ${r ** 3}`, `V = ⁴⁄₃ × ${r ** 3}π = ${4 * r ** 3 / 3}π cm³`] }, () => this.gen()); } },
  { id: 'L3-G4', tag: 'bola', level: 3, tp: 'TP3', kognitif: 'C4', tipe: 'gen', indikator: 'Menentukan luas permukaan luar bangun gabungan tabung dan setengah bola', gen() { const r = R(2, 8), t = R(3, 12);
    return beda({ soal: `Tugu berbentuk tabung berjari-jari ${r} dm dan tinggi ${t} dm, dengan setengah bola berjari-jari ${r} dm di atasnya. Seluruh permukaan luarnya, termasuk alas, dicat. Luas yang dicat adalah …π dm².`, jawab: r * r + 2 * r * t + 2 * r * r, label: 'banyak π', salah: [[2 * r * r + 2 * r * t + 2 * r * r, 'Tutup tabung tertutup setengah bola, jadi tidak dicat.'], [r * r + 2 * r * t + 4 * r * r, 'Yang dipakai setengah bola: 2πr².'], [2 * r * t + 2 * r * r, 'Alas tabung belum dihitung.']], petunjuk: ['Bagian luar: alas tabung, selimut tabung, setengah bola.', 'πr² + 2πrt + 2πr².'], langkah: [`alas ${r * r}π, selimut ${2 * r * t}π, setengah bola ${2 * r * r}π`, `L = ${r * r + 2 * r * t + 2 * r * r}π dm²`] }, () => this.gen()); } },

  { id: 'L1-01', level: 1, tp: 'TP1', kognitif: 'C1', tipe: 'pg', indikator: 'Mengenali jaring-jaring tabung', soal: 'Jaring-jaring tabung terdiri atas …', opsi: ['dua lingkaran dan satu persegi panjang', 'satu lingkaran dan satu persegi panjang', 'dua lingkaran dan satu juring', 'satu lingkaran dan satu juring'], kunci: 0, pembahasan: 'Alas, tutup, dan selimut yang dibuka menjadi persegi panjang.' },
  { id: 'L1-02', level: 1, tp: 'TP2', kognitif: 'C2', tipe: 'bs', indikator: 'Mengenali jaring-jaring kerucut', soal: 'Jaring-jaring kerucut terdiri atas satu lingkaran dan satu juring lingkaran.', kunci: true, pembahasan: 'Alas berupa lingkaran, selimut berupa juring.' },
  { id: 'L1-03', level: 1, tp: 'TP1', kognitif: 'C3', tipe: 'pg', indikator: 'Menentukan volume tabung', soal: 'Tabung berjari-jari 7 cm dan tinggi 10 cm. Volumenya (π = 22/7) adalah …', opsi: ['1.540 cm³', '440 cm³', '748 cm³', '3.080 cm³'], kunci: 0, pembahasan: '154 × 10 = 1.540 cm³.' },
  { id: 'L2-01', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'pg', indikator: 'Menentukan garis pelukis kerucut', soal: 'Kerucut berjari-jari 6 cm dan tinggi 8 cm. Garis pelukisnya adalah …', opsi: ['10 cm', '14 cm', '2 cm', '100 cm'], kunci: 0, pembahasan: 's² = 36 + 64 = 100, s = 10 cm.' },
  { id: 'L2-02', level: 2, tp: 'TP2', kognitif: 'C2', tipe: 'bs', indikator: 'Memahami hubungan volume kerucut dan tabung', soal: 'Volume kerucut sama dengan setengah volume tabung yang alas dan tingginya sama.', kunci: false, pembahasan: 'Sepertiga, bukan setengah.' },
  { id: 'L2-03', level: 2, tp: 'TP3', kognitif: 'C3', tipe: 'pg', indikator: 'Menentukan luas permukaan bola', soal: 'Luas permukaan bola berjari-jari 7 cm (π = 22/7) adalah …', opsi: ['616 cm²', '154 cm²', '308 cm²', '1.437⅓ cm²'], kunci: 0, pembahasan: '4 × 22/7 × 49 = 616 cm².' },
  { id: 'L3-01', level: 3, tp: 'TP3', kognitif: 'C4', tipe: 'pg', indikator: 'Menentukan luas kubah setengah bola', soal: 'Kubah setengah bola berjari-jari 7 m dicat bagian luarnya. Luas yang dicat (π = 22/7) adalah …', opsi: ['308 m²', '616 m²', '154 m²', '462 m²'], kunci: 0, pembahasan: '2πr² = 308 m². Alas kubah tidak dicat.' },
  { id: 'L3-02', level: 3, tp: 'TP1', kognitif: 'C4', tipe: 'pg', indikator: 'Menentukan isi tandon dalam liter', soal: 'Tandon berbentuk tabung berjari-jari 70 cm dan tinggi 100 cm. Isinya (π = 22/7) adalah …', opsi: ['1.540 liter', '154 liter', '15.400 liter', '440 liter'], kunci: 0, pembahasan: '22/7 × 4.900 × 100 = 1.540.000 cm³ = 1.540 liter.' }
];
