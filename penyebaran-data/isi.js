/* @file: penyebaran-data/isi.js. Seluruh isi materi ini. Mesinnya ada di folder mesin/. */
"use strict";
/* =====================================================================
   ===================  EDIT KONTEN DI SINI  ============================
   Isi: Penyebaran Data: jangkauan, kuartil, jangkauan kuartil, simpangan kuartil (Matematika, Kelas VIII, Bab 6B, buku siswa halaman 277 sampai 283).
   WAKTU: tiap pertemuan 2 JP x 35 menit = 70 menit, seluruhnya 3 pertemuan = 210 menit.
   Rumusan tujuan pembelajaran masih rumusan kerja: cocokkan dengan CP/ATP resmi.
   Aturan kuartil mengikuti buku: Q2 = median; Q1 dan Q3 = median separuh bawah dan separuh atas; bila banyak data ganjil, Q2 tidak ikut separuh mana pun.
   ===================================================================== */
const CONFIG = {
  judul: 'Penyebaran Data', mapel: 'Matematika', kelas: 'VIII', fase: 'D',
  guru: 'Pak Hazz', sekolah: 'MTs An-Nawawi 01 Berjan', jenjang: 'mts', model: 'discovery',
  id: 'penyebaran-data', singkat: 'Penyebaran data', pertemuan: 3, jp: 2, menitJP: 35, positif: true,
  tp: { TP1: 'Menentukan jangkauan data dan memaknainya sebagai ukuran penyebaran.', TP2: 'Menentukan kuartil bawah, tengah, dan atas dari data tunggal dan tabel frekuensi.', TP3: 'Menentukan jangkauan kuartil dan simpangan kuartil, lalu membandingkan dua kelompok data dengan ukuran pemusatan dan penyebaran.' },
  kbc: { cinta: ['Cinta Tanah Air', 'Cinta Diri dan Sesama Manusia'], dpl: ['Penalaran kritis', 'Kewargaan'],
    integrasi: 'Membaca naik turunnya produksi beras Indonesia mengajak santri menghargai kerja petani dan tidak menyisakan nasi. Data nilai yang menyebar lebar mengingatkan bahwa ada teman yang tertinggal dan perlu dibantu.',
    nilai: { t: 'Produksi beras naik turun sepanjang tahun. Apa yang bisa kamu lakukan agar nasi di dapur pondok tidak terbuang?', contoh: 'Mengambil nasi secukupnya, menghabiskan makanan, dan mengingatkan teman dengan cara yang baik.' } }
};

const PENENTU_CAT = 'Pertanyaan penentu. 1 menit berpikir sendiri, angkat kartu bersama, hitung, buka jawaban. 80% ke atas: lanjut. 50 sampai 79%: murid saling menjelaskan alasan 2 menit, lalu soal lain. Di bawah 50%: tekan tombol Ulang. Yang dibahas adalah alasannya, bukan siapa yang salah. Tanpa kartu: jari 1 sampai 4.';
const TIKET_CAT = 'Tiga menit mengerjakan, dua menit mencocokkan. Minta murid yang benar 2 atau 3 soal mengangkat tangan, lalu ketik jumlahnya. Bila di bawah 80%, tujuan ini ditandai "perlu diulang" saat pertemuan diakhiri lewat Ruang guru.';
const JALUR_CAT = 'Diferensiasi proses: tujuan sama, titik mulai dan bantuannya berbeda. Dampingi dulu kelompok Mengisi. Tombol Petunjuk dan Jawaban bekerja per tingkat. Soal baru mengganti semua soal dengan angka lain.';
const JALUR_TUGAS = ['Boleh memakai petunjuk dan menggambar diagram titik. Dua benar tanpa petunjuk? Pindah ke Menambah.', 'Tulis langkahnya ke bawah. Dua benar berturut-turut? Pindah ke Berbagi.', 'Selesaikan, lalu dampingi satu teman di tingkat Mengisi. Beri pertanyaan, bukan jawaban.'];
const AJAK_TIKET = 'Kerjakan sendiri di selembar kertas. Hasilnya dipakai untuk menyiapkan pertemuan berikutnya.';
const tabF = (baris, hl = [], kepala = ['data', 'frekuensi'], ekstra) => `<div class="st-w"><table class="tb-m tb-g st-f" style="font-size:${baris.length > 10 ? '.8em' : '1.05em'}"><tbody><tr><th scope="row">${kepala[0]}</th>${baris.map(([v]) => `<td>${v}</td>`).join('')}</tr><tr><th scope="row">${kepala[1]}</th>${baris.map(([v, f]) => `<td${hl.includes(v) ? ' class="hl"' : ''}>${f}</td>`).join('')}</tr>${ekstra ? `<tr><th scope="row">${ekstra[0]}</th>${ekstra[1].map(x => `<td>${x}</td>`).join('')}</tr>` : ''}</tbody></table></div>`;
const kartuTeks = baris => `<div style="display:grid;gap:.5em;align-content:center;height:100%;font:800 1.3em/1.3 var(--fd);text-align:center">${baris.join('')}</div>`;
const KANTIN_A = [28, 30, 31, 29, 32, 30, 30], KANTIN_B = [10, 45, 30, 50, 15, 40, 20];

const SLIDES = [
  /* ===== PERTEMUAN 1: JANGKAUAN ===== */
  { tipe: 'judul', waktu: 3, n: 'Buka', p: 1, judul: 'Penyebaran Data',
    pasang: w => { adeganKantin(w).tampil(1); w.querySelector('svg').setAttribute('preserveAspectRatio', 'xMidYMid meet'); }, sub: 'Rata-ratanya sama, tetapi datanya bisa sangat berbeda. Seberapa jauh data menyebar dari pusatnya?',
    catatan: 'Materi ini tiga pertemuan: jangkauan, kuartil, lalu jangkauan kuartil dan simpangan kuartil. Tekan Mulai jam saat pelajaran dimulai.' },

  { tipe: 'materi', id: 'tujuan', waktu: 2, n: 'Buka', p: 1, label: 'Tujuan', judul: 'Apa yang akan kamu capai di materi ini?', penanda: 'TP', poin: [CONFIG.tp.TP1, CONFIG.tp.TP2, CONFIG.tp.TP3],
    catatan: 'Tujuan pembelajaran ini rumusan kerja; cocokkan dengan CP dan ATP resmi madrasah.' },

  { tipe: 'cek', id: 'cek', waktu: 7, n: 'Buka', p: 1, label: 'Cek awal', judul: 'Seberapa isi gelasmu hari ini?', gelas: 'Gelas setiap orang tidak sama penuh, dan itu wajar. Kita lihat dulu isinya, lalu kita isi bersama.',
    soal: 'Kerjakan tiga soal ini di buku, sendiri, 3 menit. Tidak dinilai.',
    butir: [{ t: 'Data terbesar dan terkecil dari 14, 9, 21, 17, 12?', j: '21 dan 9' }, { t: 'Median data 3, 5, 6, 8, 10, 11?', j: '(6 + 8) : 2 = 7' }, { t: 'Rata-rata data 28, 30, 32?', j: '30' }],
    jalur: ['Membaca data terbesar dan terkecil, dengan petunjuk', 'Median data genap', 'Membandingkan dua kelompok data, lalu membantu teman'],
    catatan: 'Soal 1 menyiapkan jangkauan, soal 2 menyiapkan kuartil. Masukkan jumlah murid tiap tingkat.' },

  { tipe: 'cerita', id: 'cerita1', waktu: 6, n: 'Niteni', p: 1, label: 'Dunia nyata', judul: 'Dua penjual gorengan', adegan: adeganKantin, detik: 60,
    kisah: ['Di kantin pondok ada dua penjual gorengan.', 'Dalam sepekan, rata-rata penjualan keduanya sama: 30 gorengan per hari.', 'Kalau kamu membantu menyiapkan adonan, penjualan siapa yang lebih mudah ditebak?'],
    tanya: '<b>Rata-ratanya sama, lalu apa yang berbeda?</b> Lihat angka terbesar dan terkecil masing-masing penjual.',
    catatan: 'Penjual A selalu dekat 30 (28 sampai 32), penjual B naik turun (10 sampai 50). Arahkan ke istilah penyebaran data.' },

  { tipe: 'data', id: 'eks1', waktu: 13, n: 'Niteni', p: 1, label: 'Eksplorasi', judul: 'Seberapa lebar datanya menyebar?',
    soal: [{ n: 'Penjual A dan B', mode: 'jangkauan', data: KANTIN_A, data2: KANTIN_B, nama: ['A', 'B'], rata: true, R: [5, 55], t: 'Segitiga hitam adalah rata-rata, sama-sama 30. Data siapa yang lebih menyebar? Tebak dulu, lalu tampilkan jangkauannya.', a: 'Jangkauan A = 32 − 28 = 4, jangkauan B = 50 − 10 = 40. Penjualan A lebih mudah ditebak.' },
           { n: 'Tinggi badan', mode: 'jangkauan', data: [156, 162, 158, 154, 160, 168, 167, 166], R: [150, 170], satuan: 'cm', t: 'Tinggi badan 8 siswa (cm) dari buku. Berapa selisih siswa tertinggi dan terendah?', a: 'Jangkauan = 168 − 154 = 14 cm.' },
           { n: 'Satu data ekstrem', mode: 'jangkauan', data: [70, 72, 75, 74, 73, 30], R: [25, 80], t: 'Nilai 6 santri. Satu santri sakit saat ujian dan mendapat 30. Apa yang terjadi pada jangkauan?', a: 'Jangkauannya 75 − 30 = 45, padahal lima nilai lainnya hanya berselisih 5. Jangkauan sangat terpengaruh satu data ekstrem.' }],
    catatan: 'Soal 2 dari Ayo Mencoba nomor 1 di buku siswa halaman 279. Soal 3 menyiapkan pertemuan 3: jangkauan kuartil tidak terpengaruh data ekstrem.' },

  { tipe: 'konsep', id: 'konsep1', waktu: 8, n: 'Niteni', p: 1, label: 'Konsep', judul: 'Penyebaran data dan jangkauan',
    tab: [{ n: 'Penyebaran', h: '<p class="lead"><b>Penyebaran data</b> menyatakan seberapa jauh data menyebar dari pusatnya.</p><p>Rata-rata sama belum tentu datanya sama: penjual A rapat di sekitar 30, penjual B menyebar lebar.</p>' },
          { n: 'Jangkauan', h: '<p class="lead"><b>Jangkauan</b> adalah selisih data terbesar dan data terkecil.</p><p class="formula">jangkauan = data terbesar − data terkecil</p>' },
          { n: 'Maknanya', h: '<ul><li><b>Jangkauan kecil:</b> data seragam, mudah diperkirakan.</li><li><b>Jangkauan besar:</b> data beragam, naik turun.</li></ul>' },
          { n: 'Kelemahan', h: '<p class="lead">Jangkauan hanya memakai dua data: yang terbesar dan yang terkecil.</p><p>Satu data ekstrem, seperti nilai 30 saat sakit, membuat jangkauan langsung membesar.</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Data pertama dikurangi data terakhir</b> tanpa mencari yang terbesar dan terkecil.</li><li><b>Terbesar dikurangi rata-rata.</b> Yang dikurangkan data terkecil.</li><li><b>Menulis dua angka.</b> Jangkauan adalah satu bilangan: selisihnya.</li></ul>' }],
    catatan: 'Definisi sesuai buku siswa halaman 277 dan 279.' },

  { tipe: 'langkah', id: 'contoh1', waktu: 8, n: 'Nirokke', p: 1, label: 'Contoh', judul: 'Jangkauan produksi beras Indonesia',
    soal: 'Produksi beras Indonesia per bulan (ribu ton) menurut BPS, seperti dalam buku: tahun 2020 tertinggi 5.626 (April) dan terendah 934 (Januari); tahun 2021 tertinggi 5.570 (Maret) dan terendah 1.174 (Desember). Bandingkan jangkauannya.',
    langkah: [['Jangkauan 2020', runtut('5.626 − 934 | = 4.692')], ['Jangkauan 2021', runtut('5.570 − 1.174 | = 4.396')], ['Bandingkan', '4.692 lebih besar dari 4.396.'], ['Kesimpulan', 'Produksi beras tahun 2020 lebih naik turun daripada tahun 2021.']],
    gambar: k => `<table class="tb-m st-r" style="font-size:1.1em;margin:auto"><tbody><tr><th></th><th>2020</th><th>2021</th></tr><tr><th scope="row">tertinggi</th><td>5.626</td><td>5.570</td></tr><tr><th scope="row">terendah</th><td>934</td><td>1.174</td></tr><tr><th scope="row" style="color:var(--bad)">jangkauan</th><td><b>${k >= 1 ? '4.692' : '?'}</b></td><td><b>${k >= 2 ? '4.396' : '?'}</b></td></tr></tbody></table><p class="soft" style="text-align:center">ribu ton beras</p>`,
    catatan: 'Data dari Gambar 6.4 di buku siswa halaman 278, bersumber dari BPS. Ajak murid menghargai kerja petani: produksi terbesar di sekitar musim panen.' },

  { tipe: 'benar-salah', id: 'bs1', waktu: 4, n: 'Nirokke', p: 1, label: 'Kuis cepat', judul: 'Benar atau salah?',
    pernyataan: [{ t: 'Jangkauan data 12, 5, 9, 20 adalah 8.', j: false, a: '12 − 20 bukan jangkauan. Yang benar 20 − 5 = 15.' }, { t: 'Dua kelompok dengan rata-rata sama pasti punya jangkauan sama.', j: false, a: 'Penjual A dan B rata-ratanya sama, jangkauannya 4 dan 40.' }, { t: 'Makin kecil jangkauan, makin seragam datanya.', j: true, a: 'Data terbesar dan terkecil berdekatan.' }, { t: 'Jangkauan bisa berubah banyak karena satu data ekstrem.', j: true, a: 'Jangkauan hanya memakai data terbesar dan terkecil.' }],
    catatan: 'Murid menjawab dulu di buku, baru ketuk jawaban.' },

  { tipe: 'penentu', id: 'penentu1', waktu: 5, n: 'Nirokke', p: 1, label: 'Penentu', judul: 'Jangkauan', tp: ['TP1'], ulang: 'eks1',
    soal: [{ id: 'P-01', tp: 'TP1', soal: 'Jangkauan data 45, 52, 38, 60, 41 adalah …', kunci: 0, alasan: runtut('60 − 38 | = 22'),
             opsi: [{ t: '22' }, { t: '4', s: 'Data pertama dikurangi data terakhir: 45 − 41.' }, { t: '60', s: 'Itu data terbesar saja.' }, { t: '19', s: 'Dikurangi 41, padahal data terkecil 38.' }] },
           { id: 'P-02', tp: 'TP1', soal: 'Rata-rata nilai kelas A dan kelas B sama, 75. Jangkauan kelas A 10, kelas B 30. Pernyataan yang benar adalah …', kunci: 0, alasan: 'Jangkauan A lebih kecil, jadi nilai kelas A lebih seragam.',
             opsi: [{ t: 'nilai kelas A lebih seragam' }, { t: 'nilai kelas B lebih seragam', s: 'Jangkauan yang besar berarti lebih beragam.' }, { t: 'nilai kedua kelas sama persis', s: 'Rata-rata sama, tetapi sebarannya berbeda.' }, { t: 'nilai kelas B lebih tinggi', s: 'Rata-ratanya sama, jadi tidak bisa dikatakan lebih tinggi.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur1', waktu: 9, n: 'Nirokke', p: 1, label: 'Latihan bertingkat', judul: 'Isi gelasmu dari tempatmu sekarang', durasi: 420, banyak: [2, 2, 1], tag: 'jangkauan', soal: 'Kerjakan soal di tingkatmu. <b>Cari data terbesar dan terkecil dulu.</b>', tugas: JALUR_TUGAS, catatan: '7 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket1', waktu: 5, n: 'Tiket', p: 1, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP1', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'Tentukan jangkauan data 18, 25, 11, 30, 22.', j: '30 − 11 = 19' }, { t: 'Jangkauan data 4, 9, 6, p adalah 10, dan p data terbesar. Berapa p?', j: '4 + 10 = 14' }, { t: 'Rata-rata penjual A dan B sama. Mengapa penjualan A lebih mudah ditebak?', j: 'Jangkauan A lebih kecil: penjualannya selalu dekat 30.' }], catatan: TIKET_CAT },

  /* ===== PERTEMUAN 2: KUARTIL ===== */
  { tipe: 'ingat', id: 'ingat2', waktu: 5, n: 'Ingat', p: 2, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP1'],
    soal: [{ t: 'Jangkauan data 7, 15, 3, 12?', j: '12' }, { t: 'Median data 2, 5, 7, 9, 13?', j: '7' }, { t: 'Median data 4, 6, 8, 12?', j: '7' }, { t: 'Soal lama: rata-rata 6, 8, 10?', j: '8' }],
    catatan: 'Nomor 2 dan 3 adalah inti kuartil: median dipakai tiga kali.' },

  { tipe: 'cerita', id: 'cerita2', waktu: 6, n: 'Niteni', p: 2, label: 'Dunia nyata', judul: 'Empat regu latihan lari', adegan: adeganRegu, detik: 60,
    kisah: ['Pelatih olahraga mencatat waktu lari 100 m dari 12 santri, lalu mengurutkannya dari yang tercepat.', 'Pelatih ingin membagi mereka menjadi empat regu yang sama banyak, dari yang paling cepat sampai yang paling lambat.', 'Di mana garis pembatas regu harus dibuat?'],
    tanya: '<b>Kalau median membagi data menjadi dua, apa yang membagi data menjadi empat?</b>',
    catatan: 'Tiga garis pembatas itulah kuartil: Q1, Q2 (median), dan Q3.' },

  { tipe: 'data', id: 'eks2', waktu: 13, n: 'Niteni', p: 2, label: 'Eksplorasi', judul: 'Membagi data menjadi empat bagian',
    soal: [{ n: 'Nilai 10 siswa', mode: 'kuartil', data: [82, 68, 76, 80, 72, 94, 78, 86, 90, 66], R: [64, 96], t: 'Contoh 6.1 di buku. Urutkan, cari Q2, lalu belah lagi setiap separuhnya.', a: 'Q1 = 72, Q2 = (78 + 80) : 2 = 79, Q3 = 86. Kotak di bawah diagram memuat 50% data yang di tengah.' },
           { n: 'Waktu lari 11 santri', mode: 'kuartil', data: [14, 17, 12, 15, 13, 18, 16, 12, 19, 15, 14], R: [10, 20], satuan: 'detik', t: 'Banyak datanya ganjil. Q2 adalah data tengah. Apakah Q2 ikut separuh bawah atau separuh atas?', a: 'Q2 = 15 tidak ikut separuh mana pun. Separuh bawah 12, 12, 13, 14, 14, jadi Q1 = 13. Separuh atas 15, 16, 17, 18, 19, jadi Q3 = 17.' },
           { n: '16 nilai ulangan', mode: 'kuartil', data: [60, 90, 76, 76, 80, 64, 66, 80, 64, 90, 76, 80, 90, 66, 76, 92], R: [58, 94], t: 'Ayo Mencoba di buku: 16 data. Tebak dulu letak Q1 dan Q3.', a: 'Q1 = (66 + 66) : 2 = 66, Q2 = (76 + 76) : 2 = 76, Q3 = (80 + 90) : 2 = 85.' }],
    catatan: 'Soal 1 dan 3 dari buku siswa halaman 280 sampai 282. Aturan Q2 tidak ikut separuh untuk data ganjil dipakai di seluruh materi ini.' },

  { tipe: 'konsep', id: 'konsep2', waktu: 7, n: 'Niteni', p: 2, label: 'Konsep', judul: 'Apa itu kuartil?',
    tab: [{ n: 'Definisi', h: '<p class="lead"><b>Kuartil</b> membagi data yang sudah diurutkan menjadi empat bagian yang sama banyak.</p><ul><li>Q1: kuartil bawah</li><li>Q2: kuartil tengah = median</li><li>Q3: kuartil atas</li></ul>' },
          { n: 'Langkah', h: '<ol><li>Urutkan data.</li><li>Q2 = median seluruh data.</li><li>Q1 = median separuh bawah.</li><li>Q3 = median separuh atas.</li></ol>' },
          { n: 'Banyak data ganjil', h: '<p class="lead">Bila banyak data ganjil, Q2 adalah data tengah dan tidak ikut separuh mana pun.</p><p>12, 12, 13, 14, 14, <b>15</b>, 15, 16, 17, 18, 19: Q1 = 13, Q2 = 15, Q3 = 17.</p>' },
          { n: 'Tabel frekuensi', h: '<p class="lead">Pakai frekuensi kumulatif untuk mencari letak data, sama seperti median.</p><p>30 data: Q2 = rata-rata data ke-15 dan ke-16, Q1 = data ke-8, Q3 = data ke-23.</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Lupa mengurutkan.</b></li><li><b>Q1 dikira data seperempat pertama</b> tanpa mencari median separuh bawah.</li><li><b>Kuartil dikira kelompok datanya.</b> Kuartil adalah nilai batasnya.</li></ul>' }],
    catatan: 'Pengertian kuartil sesuai buku siswa halaman 280. Letak Q1 dan Q3 pada 30 data mengikuti aturan separuh: separuh bawah 15 data, mediannya data ke-8.' },

  { tipe: 'langkah', id: 'contoh2', waktu: 8, n: 'Nirokke', p: 2, label: 'Contoh', judul: 'Kuartil dari tabel frekuensi',
    soal: 'Ukuran sepatu 30 siswa disajikan dalam tabel frekuensi. Tentukan Q1, Q2, dan Q3.',
    langkah: [['Frekuensi kumulatif', '35: 1, 36: 3, 37: 7, 38: 13, 39: 20, 40: 25, 41: 28, 42: 30'], ['Q2', 'Data ke-15 dan ke-16 bernilai 39, jadi Q2 = 39.'], ['Q1', 'Separuh bawah 15 data, mediannya data ke-8: bernilai 38. Q1 = 38.'], ['Q3', 'Separuh atas data ke-16 sampai ke-30, mediannya data ke-23: bernilai 40. Q3 = 40.']],
    gambar: k => tabF([[35, 1], [36, 2], [37, 4], [38, 6], [39, 7], [40, 5], [41, 3], [42, 2]], [k >= 2 ? 39 : 0, k >= 3 ? 38 : 0, k >= 4 ? 40 : 0], ['ukuran', 'frekuensi'], k >= 1 ? ['kumulatif', [1, 3, 7, 13, 20, 25, 28, 30]] : null),
    catatan: 'Soal Latihan 6.2 nomor 2 di buku siswa halaman 283.' },

  { tipe: 'lengkapi', id: 'lengkapi2', waktu: 8, n: 'Nirokke', p: 2, label: 'Lengkapi langkah', judul: 'Bantuannya makin sedikit. Langkahmu makin banyak.',
    tahap: [{ n: 'Tinggal satu', kosong: 1, soal: 'Tentukan kuartil data 3, 6, 4, 4, 8, 7, 8, 9, 4, 5, 6, 6.', baris: [['3, 4, 4, 4, 5, 6, 6, 6, 7, 8, 8, 9', 'urutkan, n = 12'], ['Q2 = (6 + 6) : 2 = 6', 'median'], ['Q1 = (4 + 4) : 2 = 4', 'median 6 data bawah'], ['Q3 = (7 + 8) : 2 = 7,5', 'median 6 data atas']], tanya: 'berapa jangkauan data ini?' },
            { n: 'Tinggal dua', kosong: 2, soal: 'Tentukan kuartil data 5, 9, 2, 7, 4, 8, 6.', baris: [['2, 4, 5, 6, 7, 8, 9', 'urutkan, n = 7'], ['Q2 = 6', 'data tengah'], ['Q1 = 4', 'median dari 2, 4, 5'], ['Q3 = 8', 'median dari 7, 8, 9']], tanya: 'mengapa 6 tidak ikut separuh bawah?' },
            { n: 'Sendiri', kosong: 4, soal: 'Tentukan kuartil data 50, 60, 85, 70, 65, 50, 80, 85, 90, 65, 65, 75, 80, 65.', baris: [['50, 50, 60, 65, 65, 65, 65, 70, 75, 80, 80, 85, 85, 90', 'urutkan, n = 14'], ['Q2 = (65 + 70) : 2 = 67,5', 'median'], ['Q1 = 65', 'data ke-4 dari 7 data bawah'], ['Q3 = 80', 'data ke-4 dari 7 data atas']], tanya: 'berapa banyak data yang kurang dari Q1?' }],
    catatan: 'Tahap 1 dan 3 dari Soal Latihan 6.2 nomor 1a dan 1b di buku siswa halaman 283.' },

  { tipe: 'benar-salah', id: 'bs2', waktu: 4, n: 'Nirokke', p: 2, label: 'Kuis cepat', judul: 'Benar atau salah?',
    pernyataan: [{ t: 'Kuartil kedua sama dengan median.', j: true, a: 'Q2 membagi data menjadi dua bagian sama banyak.' }, { t: 'Q1 data 1, 2, 3, 4, 5, 6, 7, 8 adalah 2.', j: false, a: 'Separuh bawah 1, 2, 3, 4, mediannya (2 + 3) : 2 = 2,5.' }, { t: 'Kira-kira seperempat data bernilai lebih dari Q3.', j: true, a: 'Q3 adalah batas antara bagian ketiga dan keempat.' }, { t: 'Kuartil bisa ditentukan tanpa mengurutkan data.', j: false, a: 'Data harus diurutkan lebih dulu.' }],
    catatan: 'Murid menjawab dulu di buku, baru ketuk jawaban.' },

  { tipe: 'penentu', id: 'penentu2', waktu: 5, n: 'Nirokke', p: 2, label: 'Penentu', judul: 'Kuartil', tp: ['TP2'], ulang: 'eks2',
    soal: [{ id: 'P-03', tp: 'TP2', soal: 'Data terurut 66, 68, 72, 76, 78, 80, 82, 86, 90, 94. Kuartil bawahnya adalah …', kunci: 0, alasan: 'Separuh bawah 66, 68, 72, 76, 78. Mediannya 72.',
             opsi: [{ t: '72' }, { t: '79', s: 'Itu Q2, median seluruh data.' }, { t: '68', s: 'Itu data kedua, bukan median separuh bawah.' }, { t: '70', s: 'Separuh bawah ada 5 data, jadi Q1 adalah data tengahnya, bukan rata-rata dua data.' }] },
           { id: 'P-04', tp: 'TP2', soal: 'Kuartil atas data 3, 5, 6, 8, 9, 11, 12 adalah …', kunci: 0, alasan: 'n = 7, Q2 = 8 tidak ikut. Separuh atas 9, 11, 12, mediannya 11.',
             opsi: [{ t: '11' }, { t: '10', s: 'Q2 ikut dimasukkan ke separuh atas: 8, 9, 11, 12.' }, { t: '8', s: 'Itu Q2.' }, { t: '12', s: 'Itu data terbesar.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur2', waktu: 9, n: 'Nirokke', p: 2, label: 'Latihan bertingkat', judul: 'Lanjutkan isi gelasmu', durasi: 420, banyak: [2, 2, 1], tag: 'kuartil', soal: 'Kerjakan soal di tingkatmu. <b>Urutkan, cari Q2, lalu belah setiap separuhnya.</b>', tugas: JALUR_TUGAS, catatan: '7 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket2', waktu: 5, n: 'Tiket', p: 2, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP2', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'Tentukan Q1, Q2, Q3 data 2, 4, 5, 7, 8, 10, 12, 13.', j: '4,5; 7,5; 11' }, { t: 'Tentukan Q1, Q2, Q3 data 6, 1, 9, 3, 7, 4, 8.', j: '3; 6; 8' }, { t: 'Mengapa Q2 disebut juga median?', j: 'Q2 membagi data terurut menjadi dua bagian sama banyak, sama seperti median.' }], catatan: TIKET_CAT },

  /* ===== PERTEMUAN 3: JANGKAUAN KUARTIL, SIMPANGAN KUARTIL, MEMBANDINGKAN ===== */
  { tipe: 'ingat', id: 'ingat3', waktu: 5, n: 'Ingat', p: 3, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP1', 'TP2'],
    soal: [{ t: 'Q1 dan Q3 data 1, 3, 4, 6, 8, 9, 11, 14?', j: '3,5 dan 10' }, { t: 'Jangkauan data itu?', j: '13' }, { t: 'Q2 data 5, 8, 9, 12, 15?', j: '9' }, { t: 'Soal lama: modus data 4, 7, 7, 9?', j: '7' }],
    catatan: 'Nomor 1 dan 2 dipakai lagi untuk jangkauan kuartil.' },

  { tipe: 'data', id: 'eks3', waktu: 11, n: 'Niteni', p: 3, label: 'Eksplorasi', judul: 'Jangkauan atau jangkauan kuartil?',
    soal: [{ n: 'Data ekstrem', mode: 'semua', ukuran: 'sebar', data: [70, 72, 73, 74, 75, 76, 78], R: [25, 80], t: 'Nilai 7 santri. Ketuk kolom 30 untuk menambah satu nilai yang sangat rendah. Mana yang berubah banyak: jangkauan atau jangkauan kuartil?', a: '' },
           { n: 'Rapatkan tengahnya', mode: 'semua', ukuran: 'sebar', data: [3, 5, 6, 6, 7, 9, 9, 10], R: [1, 10], t: 'Tambah atau hapus data sampai simpangan kuartilnya 1.', a: '' },
           { n: 'Buat sendiri', mode: 'semua', ukuran: 'sebar', data: [], R: [1, 20], t: 'Mulai dari kosong. Buat 8 data dengan jangkauan 15 tetapi simpangan kuartil 1.', a: '' }],
    catatan: 'Soal 1: jangkauan melonjak dari 8 menjadi 48, jangkauan kuartil hanya berubah sedikit. Kotak di bawah diagram adalah 50% data yang di tengah; lebarnya jangkauan kuartil. Contoh jawaban soal 3: 2, 9, 9, 10, 10, 11, 11, 17.' },

  { tipe: 'konsep', id: 'konsep3', waktu: 6, n: 'Niteni', p: 3, label: 'Konsep', judul: 'Jangkauan kuartil dan simpangan kuartil',
    tab: [{ n: 'Jangkauan kuartil', h: '<p class="lead">Lebar 50% data yang di tengah.</p><p class="formula">jangkauan kuartil = Q3 − Q1</p>' },
          { n: 'Simpangan kuartil', h: '<p class="lead">Setengah dari jangkauan kuartil.</p><p class="formula">simpangan kuartil = ½ (Q3 − Q1)</p>' },
          { n: 'Mengapa perlu?', h: '<p class="lead">Jangkauan kuartil tidak memakai data terbesar dan terkecil, jadi tidak terpengaruh satu data ekstrem.</p><p>Nilai 30 saat sakit membuat jangkauan melonjak, tetapi jangkauan kuartil hampir tidak berubah.</p>' },
          { n: 'Membandingkan', h: '<p class="lead">Bandingkan dua kelompok dengan dua ukuran sekaligus:</p><ul><li><b>Pemusatan</b> (rata-rata atau median): mana yang lebih tinggi?</li><li><b>Penyebaran</b> (jangkauan atau simpangan kuartil): mana yang lebih seragam?</li></ul>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Lupa membagi 2</b> pada simpangan kuartil.</li><li><b>Q3 − Q2</b> dikira jangkauan kuartil.</li><li><b>Memakai data terbesar dan terkecil</b> untuk jangkauan kuartil.</li></ul>' }],
    catatan: 'Rumus sesuai buku siswa halaman 282 sampai 283.' },

  { tipe: 'langkah', id: 'contoh3', waktu: 8, n: 'Nirokke', p: 3, label: 'Contoh', judul: 'Semua ukuran penyebaran',
    soal: 'Data 16 nilai ulangan (Ayo Mencoba): 60, 64, 64, 66, 66, 76, 76, 76, 76, 80, 80, 80, 90, 90, 90, 92. Tentukan jangkauan, jangkauan kuartil, dan simpangan kuartil.',
    langkah: [['Jangkauan', runtut('92 − 60 | = 32')], ['Kuartil', 'Q1 = (66 + 66) : 2 = 66, Q3 = (80 + 90) : 2 = 85'], ['Jangkauan kuartil', runtut('Q3 − Q1 = 85 − 66 | = 19')], ['Simpangan kuartil', runtut('½ × 19 | = 9,5')]],
    gambar: k => kartuTeks(['<p>60 … 92</p>', k >= 1 ? '<p style="color:var(--acc)">jangkauan = 32</p>' : '', k >= 2 ? '<p>Q1 = 66, Q3 = 85</p>' : '', k >= 3 ? '<p style="color:var(--acc)">jangkauan kuartil = 19</p>' : '', k >= 4 ? '<p style="color:var(--ok)">simpangan kuartil = 9,5</p>' : '']),
    catatan: 'Data dari Ayo Mencoba di buku siswa halaman 281 sampai 283.' },

  { tipe: 'lengkapi', id: 'lengkapi3', waktu: 7, n: 'Nirokke', p: 3, label: 'Lengkapi langkah', judul: 'Bantuannya makin sedikit. Langkahmu makin banyak.',
    tahap: [{ n: 'Tinggal satu', kosong: 1, soal: 'Nilai 10 siswa: Q1 = 72 dan Q3 = 86. Tentukan jangkauan kuartil dan simpangan kuartil.', baris: [['jangkauan kuartil = Q3 − Q1', 'rumus'], ['= 86 − 72 = 14', 'substitusi'], ['simpangan kuartil = ½ × 14', 'setengahnya'], ['= 7', 'hasil']], tanya: 'apa arti angka 14 itu?' },
            { n: 'Tinggal dua', kosong: 2, soal: 'Ukuran sepatu 30 siswa: Q1 = 38, Q3 = 40, data terkecil 35, terbesar 42. Tentukan ketiga ukuran penyebaran.', baris: [['jangkauan = 42 − 35 = 7', 'terbesar − terkecil'], ['jangkauan kuartil = 40 − 38 = 2', 'Q3 − Q1'], ['simpangan kuartil = ½ × 2 = 1', 'setengahnya'], ['50% siswa bersepatu 38 sampai 40', 'makna']], tanya: 'mengapa jangkauan jauh lebih besar dari jangkauan kuartil?' },
            { n: 'Sendiri', kosong: 4, soal: 'Data 3, 6, 4, 4, 8, 7, 8, 9, 4, 5, 6, 6. Tentukan jangkauan, jangkauan kuartil, dan simpangan kuartil.', baris: [['Q1 = 4, Q3 = 7,5', 'dari pertemuan lalu'], ['jangkauan = 9 − 3 = 6', 'terbesar − terkecil'], ['jangkauan kuartil = 7,5 − 4 = 3,5', 'Q3 − Q1'], ['simpangan kuartil = 1,75', 'setengahnya']], tanya: 'jangkauan kuartil termasuk kecil atau besar dibanding jangkauannya?' }],
    catatan: 'Tahap 2 dari Soal Latihan 6.2 nomor 2, tahap 3 dari nomor 1a di buku siswa halaman 283.' },

  { tipe: 'penentu', id: 'penentu3', waktu: 5, n: 'Nirokke', p: 3, label: 'Penentu', judul: 'Jangkauan kuartil dan simpangan kuartil', tp: ['TP3'], ulang: 'eks3',
    soal: [{ id: 'P-05', tp: 'TP3', soal: 'Q1 = 62 dan Q3 = 78. Simpangan kuartilnya adalah …', kunci: 0, alasan: runtut('½ × (78 − 62) | = ½ × 16 | = 8'),
             opsi: [{ t: '8' }, { t: '16', s: 'Itu jangkauan kuartil, belum dibagi 2.' }, { t: '70', s: 'Itu rata-rata Q1 dan Q3, bukan penyebaran.' }, { t: '4', s: 'Dibagi 4, padahal simpangan kuartil adalah setengah jangkauan kuartil.' }] },
           { id: 'P-06', tp: 'TP3', soal: 'Kelas A: jangkauan 40, jangkauan kuartil 10. Kelas B: jangkauan 25, jangkauan kuartil 20. Nilai kelas mana yang lebih seragam pada bagian tengahnya?', kunci: 0, alasan: 'Jangkauan kuartil A lebih kecil. Jangkauan A besar hanya karena ada data ekstrem.',
             opsi: [{ t: 'kelas A' }, { t: 'kelas B', s: 'Jangkauan B lebih kecil, tetapi 50% data tengahnya lebih menyebar.' }, { t: 'sama seragam', s: 'Jangkauan kuartil keduanya berbeda.' }, { t: 'tidak bisa dibandingkan', s: 'Jangkauan kuartil bisa dipakai untuk membandingkan.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur3', waktu: 7, n: 'Nirokke', p: 3, label: 'Latihan bertingkat', judul: 'Lanjutkan isi gelasmu', durasi: 300, banyak: [2, 2, 1], tag: 'sebar', soal: 'Kerjakan soal di tingkatmu. <b>Q3 − Q1, lalu bagi 2.</b>', tugas: JALUR_TUGAS, catatan: '5 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'juara', id: 'juara', waktu: 6, n: 'Nambahi', p: 3, label: 'Soal juara', judul: 'Pilih satu soal, pikirkan sampai tuntas', durasi: 300,
    aturan: 'Lima menit. Tiga menit pertama tanpa petunjuk. Tulis yang sudah dicoba, termasuk yang gagal.',
    soal: [{ id: 'J-01', tp: 'TP1', judul: 'Tinggi badan berubah', t: 'Tinggi 8 siswa: Anton 156, Joko 162, Made 158, Nadiva 154, Cut Mutia 160, Dewa 168, Robert 167, Andika 166 (cm).<br><br><b>a.</b> Tentukan jangkauannya.<br><b>b.</b> Bila Nadiva tidak ikut dihitung, berapa jangkauannya?<br><b>c.</b> Enam bulan lagi semua tingginya naik 2 cm, kecuali Robert naik 4 cm. Berapa jangkauan terbarunya?', petunjuk: ['Cari yang tertinggi dan terendah di setiap keadaan.', 'Untuk c, Robert menjadi 171 cm dan Dewa 170 cm.'],
             jawab: '<b>a.</b> 168 − 154 = 14 cm. <b>b.</b> 168 − 156 = 12 cm. <b>c.</b> Tertinggi Robert 171, terendah Nadiva 156, jangkauan 15 cm.' },
           { id: 'J-02', tp: 'TP3', judul: 'Empat belas nilai', t: 'Nilai 14 siswa: 50, 60, 85, 70, 65, 50, 80, 85, 90, 65, 65, 75, 80, 65. Tentukan jangkauan, ketiga kuartil, jangkauan kuartil, dan simpangan kuartil.', petunjuk: ['Urutkan dulu; n = 14, separuhnya 7 data.', 'Q1 adalah data ke-4 dari 7 data bawah.'],
             jawab: 'Jangkauan 90 − 50 = 40. Q1 = 65, Q2 = (65 + 70) : 2 = 67,5, Q3 = 80. Jangkauan kuartil 15, simpangan kuartil 7,5.' },
           { id: 'J-03', tp: 'TP3', judul: 'Rancang datanya', t: 'Buat 8 bilangan bulat yang jangkauannya 20 tetapi simpangan kuartilnya 1. Jelaskan mengapa bisa begitu.', petunjuk: ['Buat 6 data di tengah berdekatan, lalu satu data sangat kecil dan satu sangat besar.', 'Q1 = rata-rata data ke-2 dan ke-3, Q3 = rata-rata data ke-6 dan ke-7.'],
             jawab: 'Contoh: 10, 20, 20, 21, 21, 22, 22, 30. Q1 = 20, Q3 = 22, simpangan kuartil 1, jangkauan 30 − 10 = 20. Bisa karena jangkauan memakai data terujung, sedangkan simpangan kuartil hanya memakai bagian tengah.' }],
    catatan: 'J-01 dari Ayo Mencoba nomor 1 di buku siswa halaman 279, J-02 dari Soal Latihan 6.2 nomor 1b. Soal yang tidak terpakai menjadi tugas asrama.' },

  { tipe: 'karya', id: 'karya', waktu: 7, n: 'Nambahi', p: 3, label: 'Karya', judul: 'Pilih bentuk karyamu', durasi: 300,
    soal: 'Tunjukkan pemahamanmu dengan cara yang paling kamu sukai. Kelompok 3 atau 4 santri, cukup setengah halaman buku.',
    pilihan: [
      { t: '<b>Garis bilangan</b> dari tujuh data. Tandai Q₁, Q₂, dan Q₃.', c: 'Data 2, 4, 5, 6, 8, 9, 12. Q₁ = 4, Q₂ = 6, Q₃ = 9.' },
      { t: '<b>Dua kelompok data</b> yang rata-ratanya sama, tetapi jangkauannya berbeda.', c: 'A: 6, 7, 8 dan B: 3, 7, 11. Rata-ratanya sama-sama 7. Jangkauan A 2 dan B 8.' },
      { t: 'Dua regu rata-ratanya sama. Jelaskan <b>regu mana yang kamu pilih untuk lomba</b>.', c: 'Pilih yang penyebarannya kecil karena hasilnya lebih ajek. Pilihan lain diterima bila alasannya memakai data.' }],
    catatan: 'Nambahi dan diferensiasi produk: kelompok memilih menggambar, menulis, atau berbicara. Kriterianya sama untuk ketiganya: benar, jelas, ada alasan. 5 menit bekerja, 2 menit bertukar karya dengan kelompok sebelah; yang memilih berbicara menyampaikannya saat bertukar. Ketuk Contoh hanya bila kelompok buntu. Karya yang belum selesai diteruskan di asrama.' },

  { tipe: 'refleksi', id: 'refleksi', waktu: 3, n: 'Tutup', p: 3, label: 'Refleksi', judul: 'Sekarang, seberapa penuh gelasmu?',
    tujuan: [{ t: 'Aku bisa menentukan jangkauan dan menjelaskan artinya.', ulang: 'eks1' }, { t: 'Aku bisa menentukan Q1, Q2, dan Q3.', ulang: 'eks2' }, { t: 'Aku bisa menghitung jangkauan kuartil dan simpangan kuartil, lalu membandingkan dua kelompok data.', ulang: 'eks3' }],
    tiket: 'Jelaskan kepada temanmu: <b>mengapa jangkauan kuartil lebih cocok daripada jangkauan bila ada satu data ekstrem?</b>',
    contoh: 'Jangkauan memakai data terbesar dan terkecil, jadi satu data ekstrem langsung membesarkannya. Jangkauan kuartil hanya memakai Q1 dan Q3, yaitu bagian tengah data, sehingga hampir tidak berubah.',
    catatan: 'Penilaian diri 1 menit, penjelasan berpasangan 2 menit. Sesuai Refleksi di buku siswa halaman 283.' },

  { tipe: 'ingat', id: 'tiket3', waktu: 4, n: 'Tutup', p: 3, label: 'Tiket keluar', judul: 'Tiga soal penutup Bab 6', hitung: true, tp: 'TP3', durasi: 180, ajakan: 'Kerjakan sendiri di selembar kertas. Hasilnya menentukan bagian yang diulang sebelum penilaian harian Bab 6.',
    soal: [{ t: 'Data 2, 5, 6, 8, 9, 11, 12, 15: tentukan Q1 dan Q3.', j: '5,5 dan 11,5' }, { t: 'Tentukan jangkauan kuartil dan simpangan kuartil data itu.', j: '6 dan 3' }, { t: 'Tentukan jangkauan data itu.', j: '13' }],
    catatan: TIKET_CAT + ' Pertemuan berikutnya sesuai Promes adalah penilaian harian Bab 6.' },

  { tipe: 'rekap', waktu: 1, n: 'Tutup', p: 3, label: 'Rekap', judul: 'Hasil belajarmu di materi ini', catatan: 'Tutup dengan rekap. Tandai "Materi ini sudah selesai" saat mengakhiri pertemuan.' },

  /* ===== TAMBAHAN ===== */
  { tipe: 'tinjau', id: 'tinjau3', waktu: 0, n: 'Tambahan', p: 0, label: 'Buku salah', judul: 'Di baris mana jawabannya mulai salah?',
    kasus: { soal: 'Seorang murid mencari simpangan kuartil data dengan Q1 = 40, Q2 = 52, Q3 = 58.', s: 'Q1 = 40, Q3 = 58', baris: ['Jangkauan kuartil = Q3 − Q1 = 58 − 40 = 18.', 'Simpangan kuartil = jangkauan kuartil.', 'Jadi simpangan kuartilnya 18.'], salah: 1, sebab: 'Simpangan kuartil adalah <b>setengah</b> jangkauan kuartil: ½ × 18 = <b>9</b>.', singkat: 'lupa membagi 2', benar: '9' },
    catatan: 'Baris pertama benar; kesalahan mulai di baris kedua.' },

  { tipe: 'kuis', id: 'kuis', waktu: 0, n: 'Tambahan', p: 0, label: 'Kuis', judul: 'Cek pemahamanmu', jumlah: { 1: 2, 2: 2, 3: 1 }, catatan: 'Lima soal acak dari seluruh materi, jadi dipakai sesudah pertemuan 3.' },
  { tipe: 'latihan', id: 'latihan', waktu: 0, n: 'Tambahan', p: 0, label: 'Latihan tambahan', judul: 'Soal selalu baru', levelNama: ['Satu langkah', 'Dua langkah', 'Bernalar'], catatan: 'Soal dibuat acak dengan angka berbeda dari seluruh materi.' }
];

/* BANK SOAL. tag: jangkauan, kuartil, sebar. Bentuk butirnya dijelaskan di plsv/isi.js. */
const daftar = d => d.join(', ');
const dkS = v => String(v).replace('.', ',');
const tabelTeks = (v, f) => v.map((x, i) => `${x} (${f[i]})`).join(', ');
const acakData = (n, a, b) => Array.from({ length: n }, () => R(a, b));
const BANK = [
  { id: 'L1-G1', tag: 'jangkauan', level: 1, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan jangkauan data tunggal', gen() { const d = acakData(R(6, 8), 10, 60), mx = Math.max(...d), mn = Math.min(...d); if (Math.abs(d[0] - d[d.length - 1]) === mx - mn || mx === mn) return this.gen();
    return { soal: `Tentukan jangkauan data ${daftar(d)}.`, jawab: mx - mn, satuan: '', label: 'jangkauan', salah: [[Math.abs(d[0] - d[d.length - 1]), 'Data pertama dan terakhir belum tentu terbesar dan terkecil.'], [mx, 'Itu data terbesar saja.'], [mx + mn, 'Seharusnya dikurangi, bukan dijumlah.']], petunjuk: ['Cari data terbesar dan terkecil.', `Terbesar ${mx}, terkecil ${mn}.`], langkah: [`Terbesar = ${mx}, terkecil = ${mn}`, `Jangkauan = ${mx} − ${mn} = ${mx - mn}`] }; } },
  { id: 'L1-G2', tag: 'jangkauan', level: 1, tp: 'TP1', kognitif: 'C2', tipe: 'gen', indikator: 'Menentukan jangkauan dari tabel frekuensi', gen() { const a = R(33, 37), k = R(5, 7), v = Array.from({ length: k }, (_, i) => a + i), f = v.map(() => R(1, 9)), fm = Math.max(...f), fn = Math.min(...f); if (fm - fn === k - 1) return this.gen();
    return { soal: `Ukuran sepatu santri (ukuran dan frekuensinya): ${tabelTeks(v, f)}. Jangkauan ukuran sepatunya adalah …`, jawab: k - 1, satuan: '', label: 'jangkauan', salah: [[fm - fn, 'Itu selisih frekuensinya, bukan selisih ukurannya.'], [v[k - 1], 'Itu ukuran terbesar saja.'], [k, 'Itu banyak ukuran yang berbeda.']], petunjuk: ['Jangkauan dihitung dari ukurannya, bukan frekuensinya.', `Ukuran terbesar ${v[k - 1]}, terkecil ${a}.`], langkah: [`Terbesar = ${v[k - 1]}, terkecil = ${a}`, `Jangkauan = ${v[k - 1]} − ${a} = ${k - 1}`] }; } },
  { id: 'L2-G1', tag: 'jangkauan', level: 2, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan jangkauan setelah satu data dikeluarkan', gen() { const d = acakData(7, 140, 170), u = [...d].sort((a, b) => a - b); if (u[0] === u[1] || u[0] === u[6]) return this.gen(); const keluar = u[0];
    return { soal: `Tinggi 7 santri (cm): ${daftar(d)}. Santri yang tingginya ${keluar} cm pindah kelas. Jangkauan tinggi santri yang tersisa adalah …`, jawab: u[6] - u[1], satuan: 'cm', salah: [[u[6] - u[0], 'Itu jangkauan sebelum santri itu pindah.'], [u[6] - u[2], 'Data terkecil yang baru adalah yang kedua terkecil.'], [u[5] - u[1], 'Data terbesar tidak berubah.']].filter(z => z[0] !== u[6] - u[1] && z[0] > 0), petunjuk: [`Setelah ${keluar} keluar, cari data terkecil yang baru.`, `Terkecil yang baru ${u[1]}, terbesar tetap ${u[6]}.`], langkah: [`Data terkecil baru = ${u[1]}`, `Terbesar = ${u[6]}`, `Jangkauan = ${u[6]} − ${u[1]} = ${u[6] - u[1]}`] }; } },
  { id: 'L2-G2', tag: 'jangkauan', level: 2, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan data yang belum diketahui dari jangkauan', gen() { const d = acakData(4, 5, 30), mn = Math.min(...d), mx = Math.max(...d), J = mx - mn + R(3, 12), p = mn + J;
    return { soal: `Data ${daftar(d)}, p mempunyai jangkauan ${J}. Bila p adalah data terbesar, nilai p adalah …`, jawab: p, satuan: '', label: 'p', salah: [[mx + J, `Ditambahkan ke data terbesar lama, padahal jangkauan dihitung dari data terkecil ${mn}.`], [J, 'Itu jangkauannya.'], [J - mn > 0 ? J - mn : p + 1, 'Seharusnya ditambah data terkecil, bukan dikurangi.']], petunjuk: ['Jangkauan = data terbesar − data terkecil.', `p − ${mn} = ${J}.`], langkah: [`p − ${mn} = ${J}`, `p = ${J} + ${mn} = ${p}`] }; } },
  { id: 'L3-G1', tag: 'jangkauan', level: 3, tp: 'TP1', kognitif: 'C4', tipe: 'gen', indikator: 'Menentukan jangkauan setelah data berubah tidak sama', gen() { const d = acakData(6, 140, 165), u = [...d].sort((a, b) => a - b); if (u[4] === u[5] || u[0] === u[5]) return this.gen(); const k = R(1, 3), m = k + R(2, 6), i = d.indexOf(u[4]), baru = d.map((x, j) => x + (j === i ? m : k)), J = Math.max(...baru) - Math.min(...baru);
    return { soal: `Tinggi 6 santri (cm): ${daftar(d)}. Setahun kemudian semuanya bertambah ${k} cm, kecuali santri yang tingginya ${u[4]} cm bertambah ${m} cm. Jangkauan tinggi mereka sekarang adalah …`, jawab: J, satuan: 'cm', salah: [[u[5] - u[0], 'Itu jangkauan setahun lalu.'], [u[5] - u[0] + m, 'Tidak semua data terbesar bertambah sebanyak itu.'], [J === u[5] - u[0] + m - k ? J + 1 : u[5] - u[0] + m - k, 'Periksa lagi siapa yang tertinggi sekarang.']].filter(z => z[0] !== J), petunjuk: [`Santri ${u[4]} cm menjadi ${u[4] + m} cm. Apakah ia sekarang tertinggi?`, `Tertinggi sekarang ${Math.max(...baru)}, terendah ${Math.min(...baru)}.`], langkah: [`${u[4]} → ${u[4] + m}, yang lain bertambah ${k}`, `Tertinggi = ${Math.max(...baru)}, terendah = ${Math.min(...baru)}`, `Jangkauan = ${J}`] }; } },

  { id: 'L1-G3', tag: 'kuartil', level: 1, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan kuartil bawah dari data terurut', gen() { const u = STAT.urut(acakData(8, 2, 30)), q1 = (u[1] + u[2]) / 2; if (!Number.isInteger(q1) || u[1] === u[2]) return this.gen();
    return { soal: `Data terurut ${daftar(u)}. Kuartil bawahnya (Q1) adalah …`, jawab: q1, satuan: '', label: 'Q1', salah: [[u[1], 'Separuh bawah ada 4 data, jadi Q1 adalah rata-rata data ke-2 dan ke-3.'], [(u[3] + u[4]) / 2 === q1 || !Number.isInteger((u[3] + u[4]) / 2) ? q1 + 1 : (u[3] + u[4]) / 2, 'Itu mendekati Q2.'], [u[1] + u[2], 'Dua data tengah dijumlah tetapi belum dibagi 2.']], petunjuk: ['Separuh bawah: 4 data pertama.', `Separuh bawah ${daftar(u.slice(0, 4))}; mediannya rata-rata dua data tengah.`], langkah: [`Separuh bawah: ${daftar(u.slice(0, 4))}`, `Q1 = (${u[1]} + ${u[2]}) : 2 = ${q1}`] }; } },
  { id: 'L1-G4', tag: 'kuartil', level: 1, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan kuartil atas data ganjil', gen() { const u = STAT.urut(acakData(7, 2, 30)); if (u[4] === u[5] || u[5] === u[6] || u[3] === u[5]) return this.gen();
    return { soal: `Data terurut ${daftar(u)}. Kuartil atasnya (Q3) adalah …`, jawab: u[5], satuan: '', label: 'Q3', salah: [[(u[4] + u[5]) % 2 ? u[6] : (u[4] + u[5]) / 2, 'Q2 ikut dimasukkan ke separuh atas.'], [u[3], 'Itu Q2.'], [u[6], 'Itu data terbesar.']].filter(z => z[0] !== u[5]), petunjuk: [`Banyak data 7, jadi Q2 = ${u[3]} tidak ikut separuh mana pun.`, `Separuh atas: ${daftar(u.slice(4))}.`], langkah: [`Q2 = ${u[3]}`, `Separuh atas: ${daftar(u.slice(4))}`, `Q3 = ${u[5]}`] }; } },
  { id: 'L2-G3', tag: 'kuartil', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan kuartil bawah dari data acak', gen() { const n = P([10, 12]), d = acakData(n, 40, 95), K = STAT.kuartil(d); if (!Number.isInteger(K.q1) || K.q1 === K.b[0]) return this.gen();
    return { soal: `Nilai ${n} santri: ${daftar(d)}. Kuartil bawahnya adalah …`, jawab: K.q1, satuan: '', label: 'Q1', salah: [[STAT.median(d.slice(0, n / 2)) !== K.q1 && Number.isInteger(STAT.median(d.slice(0, n / 2))) ? STAT.median(d.slice(0, n / 2)) : K.q1 + 2, 'Data belum diurutkan.'], [Number.isInteger(K.q2) && K.q2 !== K.q1 ? K.q2 : K.q1 + 3, 'Itu Q2, median seluruh data.'], [K.b[0], 'Itu data terkecil.']], petunjuk: ['Urutkan dulu.', `Separuh bawah: ${daftar(K.b)}.`], langkah: [`Diurutkan: ${daftar(K.u)}`, `Separuh bawah: ${daftar(K.b)}`, `Q1 = ${K.q1}`] }; } },
  { id: 'L2-G4', tag: 'kuartil', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan kuartil atas dari tabel frekuensi', gen() { const v = [5, 6, 7, 8, 9, 10], f = v.map(() => R(1, 6)), d = v.flatMap((x, i) => Array(f[i]).fill(x)), K = STAT.kuartil(d), cum = f.map((_, i) => STAT.jumlah(f.slice(0, i + 1))); if (!Number.isInteger(K.q3) || K.q3 === K.q2) return this.gen();
    return { soal: `Nilai kuis (nilai dan frekuensinya): ${tabelTeks(v, f)}. Kuartil atasnya adalah …`, jawab: K.q3, satuan: '', label: 'Q3', salah: [[Number.isInteger(K.q2) ? K.q2 : K.q3 - 1, 'Itu mendekati Q2.'], [10, 'Itu nilai terbesar.'], [v[f.indexOf(Math.max(...f))] !== K.q3 ? v[f.indexOf(Math.max(...f))] : K.q3 + 1, 'Itu modusnya.']].filter(z => z[0] !== K.q3), petunjuk: [`Banyak data ${d.length}. Separuh atas ada ${K.a.length} data.`, `Frekuensi kumulatif: ${cum.join(', ')}.`], langkah: [`n = ${d.length}, separuh atas = ${K.a.length} data terbesar`, `Kumulatif: ${v.map((x, i) => `${x} → ${cum[i]}`).join(', ')}`, `Q3 = ${K.q3}`] }; } },
  { id: 'L3-G2', tag: 'kuartil', level: 3, tp: 'TP2', kognitif: 'C4', tipe: 'gen', indikator: 'Menentukan data yang belum diketahui dari kuartil', gen() { const a = R(2, 6), c = a + 2 * R(2, 4), x = R(a + 1, c - 1), q1 = (x + c) / 2; if (!Number.isInteger(q1)) return this.gen(); const rest = STAT.urut(acakData(5, c, c + 20));
    return { soal: `Data terurut ${a}, x, ${c}, ${daftar(rest)} (8 data) mempunyai kuartil bawah ${q1}. Nilai x adalah …`, jawab: x, satuan: '', label: 'x', salah: [[q1, 'Itu Q1-nya.'], [2 * q1 - a, `Q1 adalah rata-rata data ke-2 dan ke-3, yaitu x dan ${c}.`], [q1 * 2, 'Kalikan 2 lalu kurangi data ke-3.']], petunjuk: ['Separuh bawah: 4 data pertama.', `Q1 = (x + ${c}) : 2 = ${q1}.`], langkah: [`Q1 = (x + ${c}) : 2 = ${q1}`, `x + ${c} = ${2 * q1}`, `x = ${x}`] }; } },

  { id: 'L1-G5', tag: 'sebar', level: 1, tp: 'TP3', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan jangkauan kuartil dari data terurut', gen() { const u = STAT.urut(acakData(8, 2, 40)), K = STAT.kuartil(u), jk = K.q3 - K.q1; if (!Number.isInteger(jk) || jk <= 0) return this.gen();
    return { soal: `Data terurut ${daftar(u)}. Jangkauan kuartilnya adalah …`, jawab: jk, satuan: '', label: 'jangkauan kuartil', salah: [[u[7] - u[0], 'Itu jangkauan, bukan jangkauan kuartil.'], [jk % 2 ? jk + 1 : jk / 2, 'Itu simpangan kuartil (setengahnya).'], [Number.isInteger(K.q3 - K.q2) && K.q3 - K.q2 > 0 ? K.q3 - K.q2 : jk + 2, 'Q3 − Q2 bukan jangkauan kuartil.']].filter(z => z[0] !== jk && z[0] > 0), petunjuk: ['Cari dulu Q1 dan Q3.', `Q1 = ${dkS(K.q1)}, Q3 = ${dkS(K.q3)}.`], langkah: [`Q1 = (${u[1]} + ${u[2]}) : 2 = ${dkS(K.q1)}`, `Q3 = (${u[5]} + ${u[6]}) : 2 = ${dkS(K.q3)}`, `Jangkauan kuartil = ${dkS(K.q3)} − ${dkS(K.q1)} = ${jk}`] }; } },
  { id: 'L1-G6', tag: 'sebar', level: 1, tp: 'TP3', kognitif: 'C2', tipe: 'gen', indikator: 'Menghitung simpangan kuartil dari Q1 dan Q3', gen() { const q1 = R(20, 70), s = R(2, 12), q3 = q1 + 2 * s;
    return { soal: `Suatu data mempunyai Q1 = ${q1} dan Q3 = ${q3}. Simpangan kuartilnya adalah …`, jawab: s, satuan: '', label: 'simpangan kuartil', salah: [[2 * s, 'Itu jangkauan kuartil, belum dibagi 2.'], [(q1 + q3) / 2, 'Itu nilai tengah Q1 dan Q3.'], [Number.isInteger(s / 2) ? s / 2 : s + 1, 'Dibagi 4, padahal cukup dibagi 2.']], petunjuk: ['Simpangan kuartil = ½ (Q3 − Q1).', `Q3 − Q1 = ${2 * s}.`], langkah: [`Q3 − Q1 = ${q3} − ${q1} = ${2 * s}`, `Simpangan kuartil = ${2 * s} : 2 = ${s}`] }; } },
  { id: 'L2-G5', tag: 'sebar', level: 2, tp: 'TP3', kognitif: 'C3', tipe: 'gen', indikator: 'Menghitung simpangan kuartil dari data acak', gen() { const n = P([8, 12]), d = acakData(n, 50, 95), K = STAT.kuartil(d), s = (K.q3 - K.q1) / 2; if (!Number.isInteger(s) || s <= 0) return this.gen();
    return { soal: `Nilai ${n} santri: ${daftar(d)}. Simpangan kuartilnya adalah …`, jawab: s, satuan: '', label: 'simpangan kuartil', salah: [[2 * s, 'Itu jangkauan kuartil, belum dibagi 2.'], [Math.max(...d) - Math.min(...d), 'Itu jangkauan.'], [Math.round((Math.max(...d) - Math.min(...d)) / 2) === s ? s + 1 : Math.round((Math.max(...d) - Math.min(...d)) / 2), 'Itu setengah jangkauan, bukan setengah jangkauan kuartil.']].filter(z => z[0] !== s), petunjuk: ['Urutkan, lalu cari Q1 dan Q3.', `Q1 = ${dkS(K.q1)}, Q3 = ${dkS(K.q3)}.`], langkah: [`Diurutkan: ${daftar(K.u)}`, `Q1 = ${dkS(K.q1)}, Q3 = ${dkS(K.q3)}`, `Simpangan kuartil = ½ × ${dkS(K.q3 - K.q1)} = ${s}`] }; } },
  { id: 'L2-G6', tag: 'sebar', level: 2, tp: 'TP3', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan jangkauan kuartil dari tabel frekuensi', gen() { const v = [35, 36, 37, 38, 39, 40, 41], f = v.map(() => R(1, 7)), d = v.flatMap((x, i) => Array(f[i]).fill(x)), K = STAT.kuartil(d), jk = K.q3 - K.q1; if (!Number.isInteger(jk) || jk <= 0) return this.gen();
    return { soal: `Ukuran sepatu santri (ukuran dan frekuensinya): ${tabelTeks(v, f)}. Jangkauan kuartilnya adalah …`, jawab: jk, satuan: '', label: 'jangkauan kuartil', salah: [[6, 'Itu jangkauan ukuran, 41 − 35.'], [jk % 2 ? jk + 1 : jk / 2, 'Itu simpangan kuartil.'], [jk + 1 === 6 ? jk + 2 : jk + 1, 'Periksa lagi letak Q1 dan Q3 dengan frekuensi kumulatif.']].filter(z => z[0] !== jk), petunjuk: [`Banyak data ${d.length}. Cari Q1 dan Q3 dengan frekuensi kumulatif.`, `Q1 = ${dkS(K.q1)}, Q3 = ${dkS(K.q3)}.`], langkah: [`Q1 = ${dkS(K.q1)}`, `Q3 = ${dkS(K.q3)}`, `Jangkauan kuartil = ${jk}`] }; } },
  { id: 'L3-G3', tag: 'sebar', level: 3, tp: 'TP3', kognitif: 'C4', tipe: 'gen', indikator: 'Menentukan data yang belum diketahui dari simpangan kuartil', gen() { const u = STAT.urut(acakData(8, 10, 60)); const q1 = (u[1] + u[2]) / 2, s = R(3, 10), q3 = q1 + 2 * s, x = 2 * q3 - u[5]; if (!Number.isInteger(x) || x < u[5] || x > u[7] || !Number.isInteger(q1)) return this.gen(); const d = [...u]; d[6] = 'x';
    return { soal: `Data terurut ${d.join(', ')} (8 data) mempunyai simpangan kuartil ${s}. Nilai x adalah …`, jawab: x, satuan: '', label: 'x', salah: [[q3, 'Itu Q3, belum dicari x-nya.'], [q1 + s, 'Simpangan kuartil adalah setengah dari Q3 − Q1.'], [2 * q3 - u[4], 'Q3 adalah rata-rata data ke-6 dan ke-7.']].filter(z => z[0] !== x && z[0] > 0), petunjuk: [`Q1 = (${u[1]} + ${u[2]}) : 2 = ${q1}. Q3 = Q1 + 2 × simpangan kuartil.`, `Q3 = ${q3} = (${u[5]} + x) : 2.`], langkah: [`Q1 = ${q1}`, `Q3 = ${q1} + 2 × ${s} = ${q3}`, `(${u[5]} + x) : 2 = ${q3}`, `x = ${x}`] }; } },

  { id: 'L1-01', level: 1, tp: 'TP1', kognitif: 'C2', tipe: 'pg', indikator: 'Menentukan jangkauan data tunggal', soal: 'Jangkauan data 12, 7, 20, 15, 9 adalah …', opsi: ['13', '8', '20', '5'], kunci: 0, pembahasan: '20 − 7 = 13.' },
  { id: 'L1-02', level: 1, tp: 'TP1', kognitif: 'C2', tipe: 'bs', indikator: 'Memahami jangkauan', soal: 'Jangkauan hanya ditentukan oleh data terbesar dan data terkecil.', kunci: true, pembahasan: 'Jangkauan = data terbesar − data terkecil.' },
  { id: 'L1-03', level: 1, tp: 'TP2', kognitif: 'C1', tipe: 'pg', indikator: 'Mengenali kuartil tengah', soal: 'Kuartil kedua (Q2) sama dengan …', opsi: ['median', 'modus', 'rata-rata', 'jangkauan'], kunci: 0, pembahasan: 'Q2 membagi data terurut menjadi dua bagian sama banyak.' },
  { id: 'L2-01', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'pg', indikator: 'Menentukan kuartil bawah', soal: 'Kuartil bawah data 2, 4, 5, 7, 8, 9, 11, 12 adalah …', opsi: ['4,5', '4', '5', '7,5'], kunci: 0, pembahasan: 'Separuh bawah 2, 4, 5, 7. Q1 = (4 + 5) : 2 = 4,5.' },
  { id: 'L2-02', level: 2, tp: 'TP3', kognitif: 'C3', tipe: 'pg', indikator: 'Menghitung simpangan kuartil', soal: 'Q1 = 40 dan Q3 = 58. Simpangan kuartilnya adalah …', opsi: ['9', '18', '49', '4,5'], kunci: 0, pembahasan: '½ × (58 − 40) = 9.' },
  { id: 'L2-03', level: 2, tp: 'TP3', kognitif: 'C4', tipe: 'bs', indikator: 'Membandingkan jangkauan dan jangkauan kuartil', soal: 'Pada data 12 nilai, bila nilai terbesar diganti dengan nilai yang jauh lebih besar, jangkauan kuartilnya ikut berubah banyak.', kunci: false, pembahasan: 'Q3 adalah rata-rata data ke-9 dan ke-10, jadi data terbesar tidak dipakai. Yang berubah banyak adalah jangkauannya.' },
  { id: 'L3-01', level: 3, tp: 'TP3', kognitif: 'C4', tipe: 'pg', indikator: 'Membandingkan dua kelompok data', soal: 'Kelas A: rata-rata 75, simpangan kuartil 3. Kelas B: rata-rata 75, simpangan kuartil 9. Pernyataan yang benar adalah …', opsi: ['Nilai kelas A lebih seragam', 'Nilai kelas B lebih seragam', 'Nilai kelas B lebih tinggi', 'Kedua kelas sama persis'], kunci: 0, pembahasan: 'Rata-ratanya sama, tetapi simpangan kuartil A lebih kecil, jadi nilai A lebih seragam.' },
  { id: 'L3-02', level: 3, tp: 'TP1', kognitif: 'C3', tipe: 'pg', indikator: 'Menentukan jangkauan setelah satu data dikeluarkan', soal: 'Tinggi 8 siswa (cm): 156, 162, 158, 154, 160, 168, 167, 166. Bila siswa yang tingginya 154 cm tidak dihitung, jangkauannya menjadi …', opsi: ['12', '14', '10', '2'], kunci: 0, pembahasan: 'Terkecil yang baru 156, terbesar 168. 168 − 156 = 12.' }
];
