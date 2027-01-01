/* @file: persamaan-garis/isi.js. Seluruh isi materi ini. Mesinnya ada di folder mesin/. */
"use strict";
/* =====================================================================
   ===================  EDIT KONTEN DI SINI  ============================
   Isi: Persamaan Garis Lurus dan bentuk lainnya (Matematika, Kelas VIII, Bab 5, buku siswa halaman 225 sampai 246).
   WAKTU: tiap pertemuan 2 JP x 35 menit = 70 menit, seluruhnya 4 pertemuan = 280 menit.
   Rumusan tujuan pembelajaran masih rumusan kerja: cocokkan dengan CP/ATP resmi.
   Catatan buku: Tabel 5.4 baris 6 dan 8 keliru (garis melalui (2, −4) dan (−1, 1) bukan y = −3x − 2;
   garis melalui (−2, 2) dan (1, 0) bukan y = −2x − 2), jadi kedua baris itu tidak dipakai.
   ===================================================================== */
const CONFIG = {
  judul: 'Persamaan Garis Lurus', mapel: 'Matematika', kelas: 'VIII', fase: 'D',
  guru: 'Pak Hazz', sekolah: 'MTs An-Nawawi 01 Berjan', jenjang: 'mts', model: 'discovery',
  id: 'persamaan-garis', singkat: 'Persamaan garis', pertemuan: 4, jp: 2, menitJP: 35, positif: false,
  tp: { TP1: 'Menentukan persamaan garis yang melalui satu titik dengan gradien tertentu.', TP2: 'Menentukan persamaan garis yang melalui dua titik.', TP3: 'Menentukan persamaan garis yang sejajar atau tegak lurus garis lain dan menuliskannya dalam bentuk lain.', TP4: 'Menyusun persamaan garis dari situasi sehari-hari dan memakainya untuk menjawab pertanyaan.' },
  kbc: { cinta: ['Cinta Lingkungan', 'Cinta Diri dan Sesama Manusia'], dpl: ['Penalaran kritis', 'Kemandirian'],
    integrasi: 'Menabung rutin di koperasi pondok melatih hidup hemat dan mandiri. Menghitung air yang terbuang dari ember bocor mengingatkan agar kebocoran segera diperbaiki dan air tidak diboroskan.',
    nilai: { t: 'Kalau ada kran atau ember bocor di asrama, apa yang sebaiknya kamu lakukan?', contoh: 'Menampung air yang menetes agar tetap terpakai, lalu segera melapor kepada pengurus supaya diperbaiki.' } }
};

const PENENTU_CAT = 'Pertanyaan penentu. 1 menit berpikir sendiri, angkat kartu bersama, hitung, buka jawaban. 80% ke atas: lanjut. 50 sampai 79%: murid saling menjelaskan alasan 2 menit, lalu soal lain. Di bawah 50%: tekan tombol Ulang. Yang dibahas adalah alasannya, bukan siapa yang salah. Tanpa kartu: jari 1 sampai 4.';
const TIKET_CAT = 'Tiga menit mengerjakan, dua menit mencocokkan. Minta murid yang benar 2 atau 3 soal mengangkat tangan, lalu ketik jumlahnya. Bila di bawah 80%, tujuan ini ditandai "perlu diulang" saat pertemuan diakhiri lewat Ruang guru.';
const JALUR_CAT = 'Diferensiasi proses: tujuan sama, titik mulai dan bantuannya berbeda. Dampingi dulu kelompok Mengisi. Tombol Petunjuk dan Jawaban bekerja per tingkat. Soal baru mengganti semua soal dengan angka lain.';
const JALUR_TUGAS = ['Boleh memakai petunjuk dan menggambar. Dua benar tanpa petunjuk? Pindah ke Menambah.', 'Tulis langkahnya ke bawah. Dua benar berturut-turut? Pindah ke Berbagi.', 'Selesaikan, lalu dampingi satu teman di tingkat Mengisi. Beri pertanyaan, bukan jawaban.'];
const AJAK_TIKET = 'Kerjakan sendiri di selembar kertas. Hasilnya dipakai untuk menyiapkan pertemuan berikutnya.';
const kr = n => n < 0 ? `(${tanda(n)})` : String(n);
const ko = n => n === 1 ? '' : n === -1 ? '−' : tanda(n);                       // koefisien: 1 → '', −1 → '−'
const yl = (m, c) => `y = ${m === 0 ? '' : ko(m) + 'x'}${c === 0 ? (m === 0 ? '0' : '') : m === 0 ? tanda(c) : c > 0 ? ' + ' + c : ' − ' + -c}`;   // y = mx + c
const pk = (a, b, k) => `${a === 0 ? '' : ko(a) + 'x'}${b === 0 ? '' : (a === 0 ? (b < 0 ? '−' : '') : b < 0 ? ' − ' : ' + ') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + 'y'} = ${tanda(k)}`;   // ax + by = k
const MD = [-3, -2, -1, -1 / 2, -1 / 3, 0, 1 / 3, 1 / 2, 1, 2, 3];
const kartuTeks = baris => `<div style="display:grid;gap:.5em;align-content:center;height:100%;font:800 1.45em/1.3 var(--fd);text-align:center">${baris.join('')}</div>`;

const SLIDES = [
  /* ===== PERTEMUAN 1: MELALUI SATU TITIK DENGAN GRADIEN m ===== */
  { tipe: 'judul', waktu: 3, n: 'Buka', p: 1, judul: 'Persamaan Garis Lurus',
    pasang: w => { adeganTabungan(w).tampil(1); w.querySelector('svg').setAttribute('preserveAspectRatio', 'xMidYMid meet'); }, sub: 'Buku tabungan Ahmad sobek. Dari satu baris yang tersisa dan setoran tetapnya, kita bisa menebak saldo awalnya.',
    catatan: 'Materi ini empat pertemuan: melalui satu titik dengan gradien tertentu, melalui dua titik, sejajar dan tegak lurus serta bentuk lain, lalu soal cerita. Tekan Mulai jam saat pelajaran dimulai.' },

  { tipe: 'materi', id: 'tujuan', waktu: 2, n: 'Buka', p: 1, label: 'Tujuan', judul: 'Apa yang akan kamu capai di materi ini?', penanda: 'TP', poin: [CONFIG.tp.TP1, CONFIG.tp.TP2, CONFIG.tp.TP3, CONFIG.tp.TP4],
    catatan: 'Tujuan pembelajaran ini rumusan kerja; cocokkan dengan CP dan ATP resmi madrasah.' },

  { tipe: 'cek', id: 'cek', waktu: 7, n: 'Buka', p: 1, label: 'Cek awal', judul: 'Seberapa isi gelasmu hari ini?', gelas: 'Gelas setiap orang tidak sama penuh, dan itu wajar. Kita lihat dulu isinya, lalu kita isi bersama.',
    soal: 'Kerjakan tiga soal ini di buku, sendiri, 3 menit. Tidak dinilai.',
    butir: [{ t: 'Tulis y − (−4) tanpa tanda kurung.', j: 'y + 4' }, { t: 'Jabarkan 3(x − 2).', j: '3x − 6' }, { t: 'Tentukan gradien garis melalui (1, 2) dan (3, 8).', j: '3' }],
    jalur: ['Tanda dan perkalian sederhana, dengan petunjuk', 'Menjabarkan dan menyederhanakan', 'Gradien dua titik, lalu membantu teman'],
    catatan: 'Soal 1 dan 2 adalah aljabar yang dipakai di setiap langkah hari ini. Masukkan jumlah murid tiap tingkat.' },

  { tipe: 'cerita', id: 'cerita1', waktu: 6, n: 'Niteni', p: 1, label: 'Dunia nyata', judul: 'Buku tabungan yang sobek', adegan: adeganTabungan, detik: 60,
    kisah: ['Ahmad menabung di koperasi pondok dengan setoran tetap Rp10.000 setiap minggu.', 'Bagian atas buku tabungannya sobek. Yang masih terbaca: saldo minggu ke-3 adalah Rp80.000.', 'Berapa saldo awal Ahmad di minggu ke-0? Tanpa menghitung mundur satu per satu, adakah cara yang lebih cepat?'],
    tanya: '<b>Apa saja yang kita ketahui?</b> Tulis dalam bentuk titik (minggu, saldo) dan perubahan saldo tiap minggu.',
    catatan: 'Arahkan ke dua hal: satu titik (3, 80) dalam ribuan rupiah dan gradien 10 (perubahan tiap minggu). Hitung mundur boleh dipakai sebagai pemeriksa: 80, 70, 60, 50.' },

  { tipe: 'grafik', id: 'eks1', waktu: 11, n: 'Niteni', p: 1, label: 'Eksplorasi', judul: 'Garis yang berputar di satu titik',
    soal: [{ n: 'Putar melalui P', y: true, poros: [1, 3], cari: [[3, 7]], mDaftar: MD, mAwal: 0, R: [-2, 6, -2, 9], t: 'Garis selalu melalui P(1, 3). Ubah m sampai garis juga melalui titik (3, 7). Perhatikan kedua bentuk persamaannya.', a: 'm = 2. Persamaannya y − 3 = 2(x − 1), sama dengan y = 2x + 1.' },
           { n: 'Tabungan Ahmad', y: true, poros: [3, 8], namaP: 'A', mDaftar: [0, 1, 2, 3], mAwal: 2, R: [-1, 8, -1, 13], t: 'Satuan saldo: puluh ribu rupiah. Saldo minggu ke-3 adalah 8 dan setoran tiap minggu 1. Atur m = 1. Di mana garis memotong sumbu y?', a: '' },
           { n: 'Gradien negatif', y: true, poros: [-2, 1], mDaftar: MD, R: [-5, 4, -5, 6], t: 'Garis melalui P(−2, 1). Atur m = −2, lalu m = ½. Tulis persamaannya dalam dua bentuk di buku.', a: '' }],
    catatan: 'Soal 2 menjawab cerita: dengan m = 1 garis memotong sumbu y di (0, 5), jadi saldo awal Rp50.000. Temuan yang diarahkan: bentuk y − y₁ = m(x − x₁) langsung terbaca dari titik dan gradien; bila dijabarkan menjadi y = mx + c.' },

  { tipe: 'konsep', id: 'konsep1', waktu: 7, n: 'Niteni', p: 1, label: 'Konsep', judul: 'Persamaan garis melalui satu titik',
    tab: [{ n: 'Bentuk titik-gradien', h: '<p class="lead">Garis melalui titik (x₁, y₁) dengan gradien m:</p><p class="formula">y − y₁ = m(x − x₁)</p><p>Contoh: melalui (1, 3), m = 2, maka y − 3 = 2(x − 1).</p>' },
          { n: 'Dari mana?', h: '<p class="lead">Ambil sembarang titik (x, y) pada garis. Gradien dari (x₁, y₁) ke (x, y) harus m.</p><p class="formula">' + runtut('(y − y₁) : (x − x₁) = m | y − y₁ = m(x − x₁)') + '</p>' },
          { n: 'Ke bentuk y = mx + c', h: '<p class="formula">' + runtut('y − 3 = 2(x − 1) | y − 3 = 2x − 2 | y = 2x + 1') + '</p><p>Bentuk y = mx + c memperlihatkan gradien m dan titik potong sumbu y di (0, c).</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Tanda.</b> Melalui (−1, −2): y − (−2) = m(x − (−1)), jadi y + 2 = m(x + 1).</li><li><b>m tidak dikalikan semua.</b> 2(x − 1) = 2x − 2, bukan 2x − 1.</li><li><b>Tertukar.</b> y₁ selalu dikurangkan dari y, x₁ dari x.</li></ul>' }],
    catatan: 'Sesuai definisi di buku siswa halaman 234 sampai 235.' },

  { tipe: 'langkah', id: 'contoh1', waktu: 7, n: 'Nirokke', p: 1, label: 'Contoh', judul: 'Menyusun persamaan dari titik dan gradien',
    soal: 'Tentukan persamaan garis yang melalui titik <b>A(2, 5)</b> dengan gradien <b>3</b>.',
    langkah: [['Tulis yang diketahui', 'x₁ = 2, y₁ = 5, m = 3'], ['Substitusi', runtut('y − y₁ = m(x − x₁) | y − 5 = 3(x − 2)')], ['Jabarkan', runtut('y − 5 = 3x − 6 | y = 3x − 1')], ['Periksa', 'Untuk x = 2: y = 3(2) − 1 = 5. Titik A memang pada garis.']],
    gambar: k => gambarBidang([-1, 4, -2, 9], { titik: [[2, 5, 'A(2, 5)']], garis: k >= 3 ? [3, -1, 0, 10 / 3] : null }),
    catatan: 'Contoh 5.3 di buku siswa halaman 225 sampai 226.' },

  { tipe: 'lengkapi', id: 'lengkapi1', waktu: 8, n: 'Nirokke', p: 1, label: 'Lengkapi langkah', judul: 'Bantuannya makin sedikit. Langkahmu makin banyak.',
    tahap: [{ n: 'Tinggal satu', kosong: 1, soal: 'Garis melalui (−1, 3) dengan gradien 3.', baris: [['y − 3 = 3(x − (−1))', 'substitusi'], ['y − 3 = 3(x + 1)', 'sederhanakan tanda'], ['y − 3 = 3x + 3', 'jabarkan'], ['y = 3x + 6', 'kedua ruas ditambah 3']], tanya: 'di mana garis ini memotong sumbu y?' },
            { n: 'Tinggal dua', kosong: 2, soal: 'Garis melalui (2, −2) dengan gradien 3.', baris: [['y − (−2) = 3(x − 2)', 'substitusi'], ['y + 2 = 3(x − 2)', 'sederhanakan tanda'], ['y + 2 = 3x − 6', 'jabarkan'], ['y = 3x − 8', 'kedua ruas dikurangi 2']], tanya: 'bagaimana mengecek bahwa (2, −2) ada pada garis?' },
            { n: 'Sendiri', kosong: 4, soal: 'Garis melalui (−1, −3) dengan gradien −2.', baris: [['y − (−3) = −2(x − (−1))', 'substitusi'], ['y + 3 = −2(x + 1)', 'sederhanakan tanda'], ['y + 3 = −2x − 2', 'jabarkan'], ['y = −2x − 5', 'kedua ruas dikurangi 3']], tanya: 'apakah garisnya naik atau turun?' }],
    catatan: 'Dari Tabel 5.3 nomor 4, 5, dan 8 di buku siswa halaman 234. Murid menulis dulu di buku, baru baris dibuka.' },

  { tipe: 'penentu', id: 'penentu1', waktu: 5, n: 'Nirokke', p: 1, label: 'Penentu', judul: 'Satu titik dan gradien', tp: ['TP1'], ulang: 'eks1',
    soal: [{ id: 'P-01', tp: 'TP1', soal: 'Persamaan garis yang melalui (2, −1) dengan gradien 3 adalah …', kunci: 0, alasan: runtut('y − (−1) = 3(x − 2) | y + 1 = 3x − 6 | y = 3x − 7'),
             opsi: [{ t: 'y = 3x − 7' }, { t: 'y = 3x − 5', s: 'Tanda y₁ terbalik: y − 1 = 3(x − 2).' }, { t: 'y = 3x + 5', s: 'Tanda x₁ terbalik: y + 1 = 3(x + 2).' }, { t: 'y = 3x − 3', s: '3 hanya dikalikan ke x: y + 1 = 3x − 2.' }] },
           { id: 'P-02', tp: 'TP1', soal: 'Garis bergradien −2 yang melalui (−1, 4) memotong sumbu y di titik …', kunci: 0, alasan: runtut('y − 4 = −2(x + 1) | y − 4 = −2x − 2 | y = −2x + 2') + '<br>Titik potongnya (0, 2).',
             opsi: [{ t: '(0, 2)' }, { t: '(0, 6)', s: 'Tanda x₁ terbalik: y − 4 = −2(x − 1).' }, { t: '(0, 4)', s: 'Itu y dari titik yang diketahui, padahal x-nya −1, bukan 0.' }, { t: '(0, 3)', s: '−2 hanya dikalikan ke x: y − 4 = −2x − 1.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur1', waktu: 9, n: 'Nirokke', p: 1, label: 'Latihan bertingkat', judul: 'Isi gelasmu dari tempatmu sekarang', durasi: 420, banyak: [2, 2, 1], tag: 'titik', soal: 'Kerjakan soal di tingkatmu. <b>Mulai dari y − y₁ = m(x − x₁).</b>', tugas: JALUR_TUGAS, catatan: '7 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket1', waktu: 5, n: 'Tiket', p: 1, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP1', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'Tentukan persamaan garis melalui (3, 1) dengan gradien 2.', j: 'y = 2x − 5' }, { t: 'Tentukan persamaan garis melalui (−2, 5) dengan gradien −1.', j: 'y = −x + 3' }, { t: 'Mengapa y − 4 = 2(x − 1) dan y = 2x + 2 adalah garis yang sama?', j: 'y − 4 = 2x − 2, jadi y = 2x + 2.' }], catatan: TIKET_CAT },

  /* ===== PERTEMUAN 2: MELALUI DUA TITIK ===== */
  { tipe: 'ingat', id: 'ingat2', waktu: 5, n: 'Ingat', p: 2, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP1'],
    soal: [{ t: 'Persamaan garis melalui (1, 3) dengan gradien 2?', j: 'y = 2x + 1' }, { t: 'Gradien garis melalui (−1, 4) dan (2, −2)?', j: '−2' }, { t: 'Ubah y − 2 = −3(x + 1) ke bentuk y = …', j: 'y = −3x − 1' }, { t: 'Soal lama: garis y = 4 berupa garis apa?', j: 'Garis mendatar' }],
    catatan: 'Nomor 1 dan 2 digabung hari ini: gradien dari dua titik, lalu persamaan dari satu titik.' },

  { tipe: 'grafik', id: 'eks2', waktu: 12, n: 'Niteni', p: 2, label: 'Eksplorasi', judul: 'Satu garis melalui dua titik',
    soal: [{ n: 'Tabungan Fatimah', y: true, cari: [[1, 4], [4, 10]], R: [-1, 6, -1, 12], t: 'Buku tabungan Fatimah (puluh ribu rupiah): minggu ke-1 saldonya 4, minggu ke-4 saldonya 10. Atur m dan c sampai garis melalui kedua titik.', a: 'Setoran Rp20.000 setiap minggu (m = 2) dan saldo awal Rp20.000 (c = 2).' },
           { n: '(1, −5) dan (−2, 4)', y: true, cari: [[1, -5], [-2, 4]], R: [-4, 3, -7, 6], t: 'Contoh di buku. Hitung dulu gradiennya di buku, baru atur m dan c.', a: 'Gradiennya 9 : (−3) = −3, dan c = −2.' },
           { n: '(−1, −1) dan (2, 5)', y: true, cari: [[-1, -1], [2, 5]], R: [-3, 4, -3, 7], t: 'Tebak dulu: garisnya naik atau turun? Berapa m? Lalu cari c.', a: 'm = 6 : 3 = 2 dan c = 1.' }],
    catatan: 'Garis berubah hijau di titik yang sudah dilalui. Tanyakan: setelah m benar, apa yang tinggal dicari? Soal 2 diambil dari Ayo Berkomunikasi di buku siswa halaman 242.' },

  { tipe: 'konsep', id: 'konsep2', waktu: 7, n: 'Niteni', p: 2, label: 'Konsep', judul: 'Persamaan garis melalui dua titik',
    tab: [{ n: 'Cara 1: gradien dulu', h: '<ol><li>Hitung m = (y₂ − y₁) : (x₂ − x₁).</li><li>Pakai salah satu titik: y − y₁ = m(x − x₁).</li><li>Sederhanakan.</li></ol><p class="soft">Titik mana pun yang dipakai, hasilnya sama.</p>' },
          { n: 'Cara 2: rumus dua titik', h: '<p class="formula">(y − y₁) : (y₂ − y₁) = (x − x₁) : (x₂ − x₁)</p><p>Kali silang, lalu sederhanakan. Cara ini cocok bila gradiennya pecahan.</p>' },
          { n: 'Cara 3: cari c', h: '<p class="lead">Hitung m, lalu substitusi satu titik ke y = mx + c.</p><p class="formula">' + runtut('4 = −3(−2) + c | c = −2') + '</p>' },
          { n: 'Mendatar dan tegak', h: '<p><b>(1, 2) dan (3, 2):</b> y sama, jadi garisnya <b>y = 2</b>.</p><p><b>(−1, 3) dan (−1, −1):</b> x sama, jadi garisnya <b>x = −1</b>.</p><p class="soft">Rumus dua titik tidak bisa dipakai di sini karena ada pembagian dengan 0.</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>c dikira y₁.</b> c adalah y saat x = 0, bukan y titik yang diketahui.</li><li><b>Gradien dibalik.</b> Perubahan y di atas, perubahan x di bawah.</li><li><b>Urutan titik tidak sama</b> di atas dan di bawah.</li></ul>' }],
    catatan: 'Tiga cara di buku siswa halaman 242 sampai 243. Tabel 5.4 nomor 1 dan 2 untuk garis mendatar dan tegak.' },

  { tipe: 'langkah', id: 'contoh2', waktu: 8, n: 'Nirokke', p: 2, label: 'Contoh', judul: 'Persamaan garis melalui (1, −5) dan (−2, 4)',
    soal: 'Tentukan persamaan garis yang melalui titik <b>(1, −5)</b> dan <b>(−2, 4)</b>.',
    langkah: [['Gradien', runtut('m = (4 − (−5)) : (−2 − 1) | = 9 : (−3) | = −3')], ['Pakai titik (1, −5)', runtut('y − (−5) = −3(x − 1) | y + 5 = −3x + 3')], ['Sederhanakan', runtut('y = −3x + 3 − 5 | y = −3x − 2')], ['Periksa titik kedua', 'Untuk x = −2: y = −3(−2) − 2 = 4. Cocok dengan (−2, 4).']],
    gambar: k => gambarBidang([-4, 3, -7, 6], { titik: [[1, -5, '(1, −5)'], [-2, 4, '(−2, 4)']], garis: k >= 3 ? [-3, -2, -8 / 3, 5 / 3] : null }),
    catatan: 'Penyelesaian pertama dan kedua di buku siswa halaman 242 sampai 243 memberi hasil yang sama.' },

  { tipe: 'lengkapi', id: 'lengkapi2', waktu: 8, n: 'Nirokke', p: 2, label: 'Lengkapi langkah', judul: 'Bantuannya makin sedikit. Langkahmu makin banyak.',
    tahap: [{ n: 'Tinggal satu', kosong: 1, soal: 'Garis melalui (2, 5) dan (6, 9).', baris: [['m = (9 − 5) : (6 − 2) = 1', 'gradien'], ['y − 5 = 1(x − 2)', 'pakai titik (2, 5)'], ['y − 5 = x − 2', 'jabarkan'], ['y = x + 3', 'kedua ruas ditambah 5']], tanya: 'cek dengan titik (6, 9).' },
            { n: 'Tinggal dua', kosong: 2, soal: 'Garis melalui (4, 3) dan (16, −3).', baris: [['m = (−3 − 3) : (16 − 4) = −½', 'gradien'], ['y − 3 = −½(x − 4)', 'pakai titik (4, 3)'], ['2y − 6 = −(x − 4)', 'kedua ruas dikali 2'], ['2y = −x + 10', 'sederhanakan']], tanya: 'tulis dalam bentuk y = mx + c.' },
            { n: 'Sendiri', kosong: 4, soal: 'Garis melalui (0, 3) dan (4, 0). Pakai rumus dua titik.', baris: [['(y − 3) : (0 − 3) = (x − 0) : (4 − 0)', 'rumus dua titik'], ['4(y − 3) = −3x', 'kali silang'], ['4y − 12 = −3x', 'jabarkan'], ['3x + 4y = 12', 'pindahkan suku']], tanya: 'apa arti angka 3 dan 4 pada titik potong sumbunya?' }],
    catatan: 'Dari Tabel 5.4 nomor 3, 4, dan 5 di buku siswa halaman 240.' },

  { tipe: 'tinjau', id: 'tinjau2', waktu: 6, n: 'Nirokke', p: 2, label: 'Buku salah', judul: 'Di baris mana jawabannya mulai salah?',
    kasus: { soal: 'Seorang murid mencari persamaan garis melalui (2, 3) dan (4, 7).', s: '(2, 3) dan (4, 7)', baris: ['m = (7 − 3) : (4 − 2) = 2', 'y − 3 = 2(x − 2)', 'y − 3 = 2x − 2', 'Jadi y = 2x + 1.'], salah: 2, sebab: '2 harus dikalikan ke x dan ke −2: 2(x − 2) = 2x − 4. Hasil yang benar <b>y = 2x − 1</b>.', singkat: 'gradien hanya dikalikan ke x', benar: 'y = 2x − 1' },
    catatan: 'Baris 1 dan 2 benar. Ajak murid mengecek jawaban akhir dengan titik (4, 7): 2(4) + 1 = 9, bukan 7.' },

  { tipe: 'pasangkan', id: 'pasang2', waktu: 5, n: 'Nirokke', p: 2, label: 'Aktivitas', judul: 'Pasangkan dua titik dengan persamaannya', instruksi: 'Ketuk satu kartu di kiri, lalu persamaannya di kanan.',
    pasangan: [{ k: '(0, 1) dan (1, 3)', r: 'y = 2x + 1' }, { k: '(0, 4) dan (2, 0)', r: 'y = −2x + 4' }, { k: '(1, 2) dan (3, 2)', r: 'y = 2' }, { k: '(−1, 3) dan (−1, −1)', r: 'x = −1' }],
    catatan: 'Kartu ketiga dan keempat menguji garis mendatar dan tegak.' },

  { tipe: 'penentu', id: 'penentu2', waktu: 5, n: 'Nirokke', p: 2, label: 'Penentu', judul: 'Dua titik', tp: ['TP2'], ulang: 'eks2',
    soal: [{ id: 'P-03', tp: 'TP2', soal: 'Persamaan garis yang melalui (1, 2) dan (3, 8) adalah …', kunci: 0, alasan: runtut('m = (8 − 2) : (3 − 1) = 3 | y − 2 = 3(x − 1) | y = 3x − 1'),
             opsi: [{ t: 'y = 3x − 1' }, { t: 'y = 3x + 2', s: 'c dikira y₁. Saat x = 0, y = −1.' }, { t: 'y = −3x + 5', s: 'Urutan titik tidak sama: (8 − 2) : (1 − 3).' }, { t: 'y = ⅓x + 5/3', s: 'Gradien dibalik: (3 − 1) : (8 − 2).' }] },
           { id: 'P-04', tp: 'TP2', soal: 'Persamaan garis yang melalui (−1, 3) dan (−1, −2) adalah …', kunci: 0, alasan: 'Kedua titik punya x = −1, jadi garisnya tegak: <b>x = −1</b>.',
             opsi: [{ t: 'x = −1' }, { t: 'y = −1', s: 'Itu garis mendatar. Di sini x yang sama.' }, { t: 'y = 3', s: 'Itu hanya y titik pertama.' }, { t: 'tidak punya persamaan', s: 'Gradiennya tak terdefinisi, tetapi garisnya tetap punya persamaan, yaitu x = −1.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur2', waktu: 9, n: 'Nirokke', p: 2, label: 'Latihan bertingkat', judul: 'Lanjutkan isi gelasmu', durasi: 420, banyak: [2, 2, 1], tag: 'dua', soal: 'Kerjakan soal di tingkatmu. <b>Gradien dulu, lalu pakai satu titik.</b>', tugas: JALUR_TUGAS, catatan: '7 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket2', waktu: 5, n: 'Tiket', p: 2, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP2', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'Tentukan persamaan garis melalui (0, −1) dan (2, 5).', j: 'y = 3x − 1' }, { t: 'Tentukan persamaan garis melalui (−2, 4) dan (2, 2).', j: 'm = −½, y = −½x + 3' }, { t: 'Tentukan persamaan garis melalui (3, 1) dan (3, 6).', j: 'x = 3' }], catatan: TIKET_CAT },

  /* ===== PERTEMUAN 3: SEJAJAR, TEGAK LURUS, DAN BENTUK LAIN ===== */
  { tipe: 'ingat', id: 'ingat3', waktu: 5, n: 'Ingat', p: 3, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP1', 'TP2'],
    soal: [{ t: 'Persamaan garis melalui (0, 1) dan (2, 5)?', j: 'y = 2x + 1' }, { t: 'Gradien garis yang sejajar y = −3x + 2?', j: '−3' }, { t: 'Gradien garis yang tegak lurus y = 4x?', j: '−¼' }, { t: 'Ubah 2x + y = 6 ke bentuk y = …', j: 'y = −2x + 6' }],
    catatan: 'Nomor 2 dan 3 mengingatkan syarat sejajar dan tegak lurus dari materi kemiringan.' },

  { tipe: 'grafik', id: 'eks3', waktu: 13, n: 'Niteni', p: 3, label: 'Eksplorasi', judul: 'Sejajar dan tegak lurus melalui satu titik',
    soal: [{ n: 'Sejajar melalui P', y: true, poros: [1, 4], acuan: [2, -3], mDaftar: MD, mAwal: -1, R: [-4, 5, -5, 7], t: 'Garis putus-putus y = 2x − 3. Ubah m sampai garismu yang melalui P(1, 4) sejajar dengannya.', a: '' },
           { n: 'Tegak lurus melalui P', y: true, poros: [2, 1], acuan: [2, -3], mDaftar: MD, mAwal: 1, R: [-4, 5, -5, 6], t: 'Sekarang buat garis melalui P(2, 1) yang tegak lurus y = 2x − 3. Tulis persamaannya.', a: '' },
           { n: 'Acuan x + 3y = 3', y: true, poros: [0, -2], acuan: [-1 / 3, 1], mDaftar: MD, mAwal: 1, R: [-5, 5, -5, 5], t: 'Garis acuan x + 3y = 3, sama dengan y = −⅓x + 1. Buat garis melalui P(0, −2) yang tegak lurus dengannya.', a: '' }],
    catatan: 'Jawaban: soal 1 m = 2, y = 2x + 2; soal 2 m = −½, y = −½x + 2; soal 3 m = 3, y = 3x − 2. Temuan yang diarahkan: gradien ditentukan oleh garis acuan, titik menentukan letaknya.' },

  { tipe: 'konsep', id: 'konsep3', waktu: 8, n: 'Niteni', p: 3, label: 'Konsep', judul: 'Sejajar, tegak lurus, dan bentuk lain',
    tab: [{ n: 'Langkahnya', h: '<ol><li>Cari gradien garis acuan (ubah dulu ke y = …).</li><li>Sejajar: m sama. Tegak lurus: m₁ × m₂ = −1.</li><li>Pakai y − y₁ = m(x − x₁).</li></ol>' },
          { n: 'Bentuk lain', h: '<p class="lead">Satu garis bisa ditulis dalam beberapa bentuk:</p><p class="formula">' + runtut('y = −½x + 5 | 2y = −x + 10 | x + 2y = 10 | x + 2y − 10 = 0') + '</p>' },
          { n: 'Cara mengubah', h: '<ul><li>Pecahan dihilangkan dengan mengalikan kedua ruas.</li><li>Suku x dan y dipindah ke ruas kiri: <b>ax + by = c</b>.</li><li>Semua dipindah ke kiri: <b>ax + by + c = 0</b>.</li></ul>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Lupa mengalikan semua suku.</b> y = −½x + 5 dikali 2 menjadi 2y = −x + 10, bukan 2y = −x + 5.</li><li><b>Tanda saat memindah.</b> Suku yang pindah ruas berganti tanda.</li><li><b>Tegak lurus cukup ganti tanda.</b> Tegak lurus dengan m = 2 adalah −½, bukan −2.</li></ul>' }],
    catatan: 'Bentuk lain mengikuti Tabel 5.4 di buku siswa halaman 240 dan Soal Latihan 5.3.' },

  { tipe: 'langkah', id: 'contoh3', waktu: 8, n: 'Nirokke', p: 3, label: 'Contoh', judul: 'Tegak lurus, lalu bentuk ax + by = c',
    soal: 'Tentukan persamaan garis melalui <b>(2, −1)</b> yang tegak lurus garis <b>2x + 3y = 6</b>. Tulis dalam bentuk ax + by = c.',
    langkah: [['Gradien garis acuan', runtut('3y = −2x + 6 | y = −(2/3)x + 2') + '<br>m₁ = −2/3'], ['Gradien tegak lurus', runtut('−2/3 × m₂ = −1 | m₂ = 3/2')], ['Persamaan', runtut('y − (−1) = (3/2)(x − 2) | 2y + 2 = 3x − 6')], ['Bentuk ax + by = c', runtut('3x − 2y = 8') + '<br>Periksa (2, −1): 3(2) − 2(−1) = 8.']],
    gambar: k => kartuTeks(['<p>2x + 3y = 6</p>', k >= 1 ? '<p style="color:var(--acc)">m₁ = −2/3</p>' : '', k >= 2 ? '<p>m₂ = 3/2</p>' : '', k >= 4 ? '<p style="color:var(--ok)">3x − 2y = 8</p>' : '']),
    catatan: 'Pada langkah 3, kedua ruas dikali 2 supaya pecahannya hilang.' },

  { tipe: 'lengkapi', id: 'lengkapi3', waktu: 7, n: 'Nirokke', p: 3, label: 'Lengkapi langkah', judul: 'Bantuannya makin sedikit. Langkahmu makin banyak.',
    tahap: [{ n: 'Tinggal satu', kosong: 1, soal: 'Garis melalui (2, 4) sejajar y = 3x − 5.', baris: [['m = 3', 'sejajar: gradien sama'], ['y − 4 = 3(x − 2)', 'substitusi'], ['y − 4 = 3x − 6', 'jabarkan'], ['y = 3x − 2', 'kedua ruas ditambah 4']], tanya: 'mengapa garis ini tidak berimpit dengan y = 3x − 5?' },
            { n: 'Tinggal dua', kosong: 2, soal: 'A(0, 8), B(4, 0), C titik tengah AB. Garis DCE tegak lurus AB. Tentukan persamaan DCE.', baris: [['C(2, 4) dan m_AB = (0 − 8) : (4 − 0) = −2', 'titik tengah dan gradien AB'], ['m = ½', 'tegak lurus: −2 × ½ = −1'], ['y − 4 = ½(x − 2)', 'substitusi C'], ['x − 2y + 6 = 0', 'kali 2, pindahkan ke kiri']], tanya: 'tulis juga dalam bentuk y = mx + c.' },
            { n: 'Sendiri', kosong: 4, soal: 'Garis melalui (−3, 2) sejajar x − 2y = 4. Tulis dalam bentuk ax + by + c = 0.', baris: [['y = ½x − 2, jadi m = ½', 'gradien garis acuan'], ['y − 2 = ½(x + 3)', 'substitusi'], ['2y − 4 = x + 3', 'kedua ruas dikali 2'], ['x − 2y + 7 = 0', 'pindahkan ke kiri']], tanya: 'cek dengan titik (−3, 2).' }],
    catatan: 'Tahap 2 dari Soal Latihan 5.3 nomor 3 di buku siswa halaman 244.' },

  { tipe: 'pasangkan', id: 'pasang3', waktu: 5, n: 'Nirokke', p: 3, label: 'Aktivitas', judul: 'Pasangkan bentuk yang sama', instruksi: 'Ketuk satu persamaan di kiri, lalu bentuk lainnya di kanan.',
    pasangan: [{ k: 'y = 2x − 3', r: '2x − y = 3' }, { k: 'y = −½x + 5', r: 'x + 2y = 10' }, { k: 'y = 3x + 1', r: '3x − y + 1 = 0' }, { k: 'y = −x + 4', r: 'x + y − 4 = 0' }],
    catatan: 'Minta murid menulis langkah pengubahannya di buku.' },

  { tipe: 'kelompokkan', id: 'kelompok3', waktu: 5, n: 'Nirokke', p: 3, label: 'Sejajar atau tegak lurus?', judul: 'Terhadap y = 2x + 1, garis ini sejajar atau tegak lurus?', wadah: ['Sejajar', 'Tegak lurus'],
    soal: 'Ubah dulu ke bentuk y = … bila perlu, lalu bandingkan gradiennya dengan 2.',
    kartu: [{ t: 'y = 2x − 7', w: 0, a: 'Gradiennya 2.' }, { t: '4x − 2y = 3', w: 0, a: 'y = 2x − 3/2, gradiennya 2.' }, { t: 'x + 2y = 5', w: 1, a: 'y = −½x + 5/2, dan 2 × (−½) = −1.' }, { t: 'y = −½x', w: 1, a: '2 × (−½) = −1.' }, { t: '2x − y + 9 = 0', w: 0, a: 'y = 2x + 9.' }, { t: '2y + x − 4 = 0', w: 1, a: 'y = −½x + 2.' }],
    catatan: 'Tangan kanan untuk sejajar, tangan kiri untuk tegak lurus.' },

  { tipe: 'penentu', id: 'penentu3', waktu: 5, n: 'Nirokke', p: 3, label: 'Penentu', judul: 'Sejajar, tegak lurus, bentuk lain', tp: ['TP3'], ulang: 'eks3',
    soal: [{ id: 'P-05', tp: 'TP3', soal: 'Garis melalui (0, 1) yang tegak lurus y = 2x + 5 adalah …', kunci: 0, alasan: runtut('2 × m₂ = −1 | m₂ = −½') + '<br>Melalui (0, 1), jadi y = −½x + 1.',
             opsi: [{ t: 'y = −½x + 1' }, { t: 'y = −2x + 1', s: 'Tegak lurus dikira cukup ganti tanda: 2 × (−2) = −4.' }, { t: 'y = 2x + 1', s: 'Itu garis yang sejajar.' }, { t: 'y = ½x + 1', s: 'Hanya dibalik: 2 × ½ = 1, bukan −1.' }] },
           { id: 'P-06', tp: 'TP3', soal: 'Persamaan y = −⅔x + 4 dalam bentuk ax + by = c adalah …', kunci: 0, alasan: runtut('3y = −2x + 12 | 2x + 3y = 12'),
             opsi: [{ t: '2x + 3y = 12' }, { t: '2x + 3y = 4', s: 'Angka 4 belum dikali 3.' }, { t: '−2x + 3y = 12', s: 'Tanda −2x tidak berganti saat dipindah.' }, { t: '3x + 2y = 12', s: 'Koefisien x dan y tertukar.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur3', waktu: 9, n: 'Nirokke', p: 3, label: 'Latihan bertingkat', judul: 'Lanjutkan isi gelasmu', durasi: 420, banyak: [2, 2, 1], tag: 'sejajar', soal: 'Kerjakan soal di tingkatmu. <b>Gradien dari garis acuan, letak dari titiknya.</b>', tugas: JALUR_TUGAS, catatan: '7 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket3', waktu: 5, n: 'Tiket', p: 3, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP3', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'Persamaan garis melalui (1, 2) yang sejajar y = 4x − 1.', j: 'y = 4x − 2' }, { t: 'Persamaan garis melalui (2, 0) yang tegak lurus y = 2x + 3.', j: 'y = −½x + 1' }, { t: 'Tulis y = 3x − 4 dalam bentuk ax + by + c = 0.', j: '3x − y − 4 = 0' }], catatan: TIKET_CAT },

  /* ===== PERTEMUAN 4: SOAL CERITA ===== */
  { tipe: 'ingat', id: 'ingat4', waktu: 5, n: 'Ingat', p: 4, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP2', 'TP3'],
    soal: [{ t: 'Persamaan garis melalui (2, 1) yang sejajar y = 3x?', j: 'y = 3x − 5' }, { t: 'Ubah y = ½x + 2 ke bentuk ax + by = c.', j: 'x − 2y = −4' }, { t: 'Persamaan garis melalui (1, 4) dan (3, 8)?', j: 'y = 2x + 2' }, { t: 'Pada y = 3x + 6, di mana garis memotong sumbu y?', j: '(0, 6)' }],
    catatan: 'Nomor 4 menyiapkan arti c sebagai nilai awal.' },

  { tipe: 'grafik', id: 'eks4', waktu: 10, n: 'Niteni', p: 4, label: 'Eksplorasi', judul: 'Dua data, satu garis',
    soal: [{ n: 'Lilin', y: true, cari: [[1, 7], [3, 3]], R: [-1, 6, -1, 10], t: 'Lilin menyala. Setelah 1 jam tingginya 7 cm, setelah 3 jam tingginya 3 cm. Cari garisnya. Berapa tinggi mula-mula? Kapan lilin habis?', a: 'Tinggi mula-mula 9 cm (titik potong sumbu y). Lilin memendek 2 cm tiap jam dan habis setelah 4,5 jam.' },
           { n: 'Pegas', y: true, cari: [[1, 7], [3, 11]], R: [-1, 6, -1, 14], t: 'Pegas diberi beban 1 kg panjangnya 7 cm, beban 3 kg panjangnya 11 cm. Berapa panjang pegas tanpa beban?', a: 'Panjang tanpa beban 5 cm. Setiap 1 kg menambah panjang 2 cm.' },
           { n: 'Ember bocor', y: true, cari: [[1, 8], [4, 2]], R: [-1, 6, -1, 11], t: 'Ember bocor berisi 8 liter setelah 1 jam dan 2 liter setelah 4 jam. Berapa isi mula-mula? Kapan kosong?', a: 'Isi mula-mula 10 liter, berkurang 2 liter tiap jam, dan kosong setelah 5 jam.' }],
    catatan: 'Tanyakan arti m dan c dalam setiap cerita, dan mengapa garisnya hanya berlaku sampai lilin habis atau ember kosong.' },

  { tipe: 'konsep', id: 'konsep4', waktu: 6, n: 'Niteni', p: 4, label: 'Konsep', judul: 'Dari cerita ke persamaan',
    tab: [{ n: 'Langkah', h: '<ol><li>Tentukan x dan y beserta satuannya.</li><li>Ubah dua data menjadi dua titik.</li><li>Hitung m, lalu c.</li><li>Tulis persamaan, lalu jawab pertanyaannya.</li></ol>' },
          { n: 'Arti m', h: '<p class="lead">m adalah perubahan y untuk setiap satu satuan x.</p><p>Lilin: m = −2 berarti tingginya berkurang 2 cm setiap jam.</p>' },
          { n: 'Arti c', h: '<p class="lead">c adalah nilai y saat x = 0, biasanya keadaan awal.</p><p>Lilin: c = 9 berarti tinggi mula-mula 9 cm.</p>' },
          { n: 'Batas berlaku', h: '<p class="lead">Persamaan cerita hanya berlaku pada rentang yang masuk akal.</p><p>Lilin y = −2x + 9 berlaku untuk 0 ≤ x ≤ 4,5. Setelah itu lilin sudah habis, tidak mungkin tingginya negatif.</p>' }],
    catatan: 'Hubungkan dengan arti titik potong pada materi grafik persamaan garis lurus.' },

  { tipe: 'langkah', id: 'contoh4', waktu: 8, n: 'Nirokke', p: 4, label: 'Contoh', judul: 'Banyak pekerja di suatu provinsi',
    soal: 'Pekerja laki-laki di suatu provinsi: <b>430 ribu</b> pada tahun 1990 dan <b>654 ribu</b> pada tahun 2025. Anggap kenaikannya tetap. Susun persamaannya, lalu perkirakan jumlah pada tahun 2030.',
    langkah: [['Titik', 'x = tahun sejak 1990: (0, 430) dan (35, 654)'], ['Gradien', runtut('m = (654 − 430) : 35 | = 6,4') + '<br>Naik 6,4 ribu per tahun.'], ['Persamaan', 'y = 6,4x + 430'], ['Tahun 2030 (x = 40)', runtut('y = 6,4 × 40 + 430 | = 686') + '<br>Sekitar 686 ribu, bila kenaikan tetap.']],
    gambar: k => kartuTeks(['<p>(1990, 430) → (0, 430)</p><p>(2025, 654) → (35, 654)</p>', k >= 2 ? '<p style="color:var(--acc)">m = 6,4 ribu per tahun</p>' : '', k >= 3 ? '<p>y = 6,4x + 430</p>' : '', k >= 4 ? '<p style="color:var(--ok)">2030: sekitar 686 ribu</p>' : '']),
    catatan: 'Diolah dari Soal Latihan 5.3 nomor 4 di buku siswa halaman 244 sampai 245. Tekankan bahwa perkiraan 2030 hanya berlaku bila kenaikan tetap linear.' },

  { tipe: 'lengkapi', id: 'lengkapi4', waktu: 7, n: 'Nirokke', p: 4, label: 'Lengkapi langkah', judul: 'Bantuannya makin sedikit. Langkahmu makin banyak.',
    tahap: [{ n: 'Tinggal satu', kosong: 1, soal: 'Pegas: beban 2 kg panjangnya 12 cm, beban 4 kg panjangnya 18 cm. Berapa panjang tanpa beban?', baris: [['(2, 12) dan (4, 18)', 'x beban (kg), y panjang (cm)'], ['m = 6 : 2 = 3', 'bertambah 3 cm tiap kg'], ['y − 12 = 3(x − 2), jadi y = 3x + 6', 'persamaan'], ['Panjang tanpa beban 6 cm', 'x = 0']], tanya: 'beban berapa agar panjangnya 27 cm?' },
            { n: 'Tinggal dua', kosong: 2, soal: 'Air tandon dikuras: setelah 2 jam tersisa 600 liter, setelah 5 jam tersisa 300 liter. Kapan habis?', baris: [['m = (300 − 600) : (5 − 2) = −100', 'berkurang 100 liter tiap jam'], ['y − 600 = −100(x − 2), jadi y = −100x + 800', 'persamaan'], ['0 = −100x + 800', 'habis berarti y = 0'], ['x = 8, habis setelah 8 jam', 'selesaikan']], tanya: 'berapa isi tandon mula-mula?' },
            { n: 'Sendiri', kosong: 4, soal: 'Lilin: setelah 2 jam tingginya 16 cm, setelah 5 jam tingginya 10 cm. Tentukan tinggi mula-mula dan kapan habis.', baris: [['m = (10 − 16) : (5 − 2) = −2', 'gradien'], ['y − 16 = −2(x − 2), jadi y = −2x + 20', 'persamaan'], ['Tinggi mula-mula 20 cm', 'x = 0'], ['0 = −2x + 20, habis setelah 10 jam', 'y = 0']], tanya: 'pada rentang x berapa persamaan ini berlaku?' }],
    catatan: 'Murid menulis dulu di buku, baru baris dibuka.' },

  { tipe: 'penentu', id: 'penentu4', waktu: 5, n: 'Nirokke', p: 4, label: 'Penentu', judul: 'Persamaan dari cerita', tp: ['TP4'], ulang: 'eks4',
    soal: [{ id: 'P-07', tp: 'TP4', soal: 'Setelah 2 jam tinggi lilin 14 cm, setelah 5 jam 8 cm. Tinggi mula-mula lilin itu … cm.', kunci: 0, alasan: runtut('m = (8 − 14) : (5 − 2) = −2 | y = −2x + c | 14 = −2(2) + c | c = 18'),
             opsi: [{ t: '18' }, { t: '14', s: 'Itu tinggi setelah 2 jam, bukan saat x = 0.' }, { t: '16', s: 'Baru dikembalikan 1 jam, padahal 2 jam.' }, { t: '22', s: 'Selisih 6 cm adalah untuk 3 jam, bukan untuk 2 jam.' }] },
           { id: 'P-08', tp: 'TP4', soal: 'Saldo tabungan y = 5x + 50 (ribu rupiah), x adalah minggu. Arti angka 5 adalah …', kunci: 0, alasan: 'Gradien 5 adalah perubahan saldo setiap minggu: menabung Rp5 ribu per minggu.',
             opsi: [{ t: 'menabung Rp5 ribu setiap minggu' }, { t: 'saldo awal Rp5 ribu', s: 'Saldo awal adalah c = 50.' }, { t: 'menabung selama 5 minggu', s: 'x adalah minggu, bukan 5.' }, { t: 'saldo setelah 1 minggu Rp5 ribu', s: 'Setelah 1 minggu saldonya 5 + 50 = 55 ribu.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur4', waktu: 8, n: 'Nirokke', p: 4, label: 'Latihan bertingkat', judul: 'Lanjutkan isi gelasmu', durasi: 360, banyak: [2, 2, 1], tag: 'cerita', soal: 'Kerjakan soal di tingkatmu. <b>Tulis dulu arti x dan y.</b>', tugas: JALUR_TUGAS, catatan: '6 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'juara', id: 'juara', waktu: 6, n: 'Nambahi', p: 4, label: 'Soal juara', judul: 'Pilih satu soal, pikirkan sampai tuntas', durasi: 300,
    aturan: 'Lima menit. Tiga menit pertama tanpa petunjuk. Tulis yang sudah dicoba, termasuk yang gagal.',
    soal: [{ id: 'J-01', tp: 'TP4', judul: 'Dua lilin', t: 'Lilin A setinggi 20 cm memendek 2 cm setiap jam. Lilin B setinggi 14 cm memendek 1 cm setiap jam. Keduanya dinyalakan bersamaan.<br><br><b>a.</b> Tulis persamaan tinggi masing-masing lilin.<br><b>b.</b> Kapan tinggi keduanya sama, dan berapa tingginya?<br><b>c.</b> Lilin mana yang habis lebih dulu?', petunjuk: ['A: y = −2x + 20. B: y = −x + 14.', 'Sama tinggi berarti −2x + 20 = −x + 14.'],
             jawab: '<b>a.</b> A: y = −2x + 20, B: y = −x + 14. <b>b.</b> −2x + 20 = −x + 14, jadi x = 6 jam dan tingginya 8 cm. <b>c.</b> A habis setelah 10 jam, B setelah 14 jam. Lilin A lebih dulu.' },
           { id: 'J-02', tp: 'TP3', judul: 'Titik A, B, C', t: 'A(0, 2), B(5, 0), dan C(3, 4).<br><br><b>a.</b> Garis l₁ melalui C dan sejajar AB. Tentukan persamaannya.<br><b>b.</b> Garis l₂ melalui C dengan gradien 2 memotong sumbu y di D. Tentukan D.', petunjuk: ['m_AB = (0 − 2) : (5 − 0).', 'Untuk l₂: y − 4 = 2(x − 3), lalu x = 0.'],
             jawab: '<b>a.</b> m_AB = −2/5. y − 4 = −2/5 (x − 3), jadi 5y − 20 = −2x + 6, atau 2x + 5y = 26. <b>b.</b> y = 2x − 2, jadi D(0, −2).' },
           { id: 'J-03', tp: 'TP2', judul: 'Segaris atau tidak?', t: 'A(−1, 1) dan B(2, 7).<br><br><b>a.</b> Tentukan persamaan garis AB.<br><b>b.</b> Titik C(5, k) terletak pada garis AB. Tentukan k.<br><b>c.</b> Apakah D(10, 22) terletak pada garis AB?', petunjuk: ['m = (7 − 1) : (2 − (−1)).', 'Substitusi x = 10 ke persamaan garis.'],
             jawab: '<b>a.</b> m = 2, y = 2x + 3. <b>b.</b> k = 2(5) + 3 = 13. <b>c.</b> 2(10) + 3 = 23, bukan 22. D tidak terletak pada garis AB.' }],
    catatan: 'J-02 diolah dari Soal Latihan 5.3 nomor 2 (koordinat C mengikuti teks soal, (3, 4)). Soal yang tidak terpakai menjadi tugas asrama.' },

  { tipe: 'karya', id: 'karya', waktu: 7, n: 'Nambahi', p: 4, label: 'Karya', judul: 'Pilih bentuk karyamu', durasi: 300,
    soal: 'Tunjukkan pemahamanmu dengan cara yang paling kamu sukai. Kelompok 3 atau 4 santri, cukup setengah halaman buku.',
    pilihan: [
      { t: '<b>Garis melalui (1, 2) dengan gradien 3</b>, lalu tulis persamaannya.', c: 'Dari (1, 2) ke kanan 1 dan naik 3, sampai di (2, 5). Persamaannya y = 3x − 1.' },
      { t: '<b>Satu soal</b> persamaan garis dari dua titik, lengkap dengan kuncinya.', c: 'Titik (2, 3) dan (4, 7). Kunci: m = 4 : 2 = 2, lalu c = 3 − 4 = −1, jadi y = 2x − 1.' },
      { t: 'Jelaskan <b>cara mengetahui dua garis sejajar</b> tanpa menggambarnya.', c: 'Bandingkan gradiennya. y = 2x + 1 dan y = 2x − 5 sama-sama bergradien 2 dengan c berbeda, jadi sejajar.' }],
    catatan: 'Nambahi dan diferensiasi produk: kelompok memilih menggambar, menulis, atau berbicara. Kriterianya sama untuk ketiganya: benar, jelas, ada alasan. 5 menit bekerja, 2 menit bertukar karya dengan kelompok sebelah; yang memilih berbicara menyampaikannya saat bertukar. Ketuk Contoh hanya bila kelompok buntu. Karya yang belum selesai diteruskan di asrama.' },

  { tipe: 'refleksi', id: 'refleksi', waktu: 3, n: 'Tutup', p: 4, label: 'Refleksi', judul: 'Sekarang, seberapa penuh gelasmu?',
    tujuan: [{ t: 'Aku bisa menyusun persamaan garis dari satu titik dan gradien.', ulang: 'eks1' }, { t: 'Aku bisa menyusun persamaan garis dari dua titik.', ulang: 'eks2' }, { t: 'Aku bisa menyusun persamaan garis sejajar atau tegak lurus, dan mengubah bentuknya.', ulang: 'eks3' }, { t: 'Aku bisa mengubah cerita menjadi persamaan garis.', ulang: 'eks4' }],
    tiket: 'Jelaskan kepada temanmu: <b>pada cerita lilin, apa arti m dan apa arti c?</b>',
    contoh: 'm adalah perubahan tinggi setiap jam. Karena lilin memendek, m negatif. c adalah tinggi lilin saat x = 0, yaitu tinggi mula-mula.',
    catatan: 'Penilaian diri 1 menit, penjelasan berpasangan 2 menit. Sesuai Ayo Berefleksi di buku siswa halaman 249.' },

  { tipe: 'ingat', id: 'tiket4', waktu: 4, n: 'Tutup', p: 4, label: 'Tiket keluar', judul: 'Tiga soal penutup materi', hitung: true, tp: 'TP4', durasi: 180, ajakan: 'Kerjakan sendiri di selembar kertas. Hasilnya menentukan bagian yang diulang sebelum penilaian harian Bab 5.',
    soal: [{ t: 'Pegas: beban 2 kg panjangnya 10 cm, beban 4 kg panjangnya 14 cm. Tulis persamaannya.', j: 'y = 2x + 6' }, { t: 'Berapa panjang pegas itu tanpa beban?', j: '6 cm' }, { t: 'Beban berapa kg agar panjangnya 20 cm?', j: '7 kg' }],
    catatan: TIKET_CAT + ' Pertemuan berikutnya sesuai Promes adalah penilaian harian Bab 5.' },

  { tipe: 'rekap', waktu: 1, n: 'Tutup', p: 4, label: 'Rekap', judul: 'Hasil belajarmu di materi ini', catatan: 'Tutup dengan rekap. Tandai "Materi ini sudah selesai" saat mengakhiri pertemuan.' },

  /* ===== TAMBAHAN ===== */
  { tipe: 'benar-salah', id: 'bs4', waktu: 0, n: 'Tambahan', p: 0, label: 'Kuis cepat', judul: 'Benar atau salah?',
    pernyataan: [{ t: 'Pada tinggi lilin y = −2x + 9, angka 9 adalah tinggi mula-mula.', j: true, a: 'Saat x = 0, y = 9.' }, { t: 'Pada y = −2x + 9, lilin bertambah tinggi 2 cm setiap jam.', j: false, a: 'Gradien −2 berarti berkurang 2 cm setiap jam.' }, { t: 'Bila tabungan bertambah Rp10 ribu setiap minggu, gradien garisnya 10 (dalam ribu rupiah).', j: true, a: 'Gradien adalah perubahan setiap satu minggu.' }, { t: 'Persamaan y = −2x + 9 untuk lilin tetap berlaku saat x = 10 jam.', j: false, a: 'Lilin habis setelah 4,5 jam. Tinggi −11 cm tidak masuk akal.' }],
    catatan: 'Murid menjawab dulu di buku, baru ketuk jawaban.' },

  { tipe: 'kuis', id: 'kuis', waktu: 0, n: 'Tambahan', p: 0, label: 'Kuis', judul: 'Cek pemahamanmu', jumlah: { 1: 2, 2: 2, 3: 1 }, catatan: 'Lima soal acak dari seluruh materi, jadi dipakai sesudah pertemuan 4.' },
  { tipe: 'latihan', id: 'latihan', waktu: 0, n: 'Tambahan', p: 0, label: 'Latihan tambahan', judul: 'Soal selalu baru', levelNama: ['Satu langkah', 'Dua langkah', 'Bernalar'], catatan: 'Soal dibuat acak dengan angka berbeda dari seluruh materi.' }
];

/* BANK SOAL. tag: titik, dua, sejajar, cerita. Bentuk butirnya dijelaskan di plsv/isi.js. */
const nz = (a, b) => { let v; do v = R(a, b); while (!v); return v; };
const jb = (m, x1) => `${ko(m)}x ${m * x1 > 0 ? '−' : '+'} ${Math.abs(m * x1)}`;          // m(x − x1) dijabarkan
const tg = (s, x1, y1, m) => `${s} − ${kr(y1)} = ${ko(m)}(x − ${kr(x1)})`;
const pc = c => c < 0 ? ` − ${-c}` : c > 0 ? ` + ${c}` : '';                     // + c tanpa + 0
const PQ = [[1, 2], [1, 3], [2, 3], [3, 2], [1, 4], [3, 4]];
const BANK = [
  { id: 'L1-G1', tag: 'titik', level: 1, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan c dari satu titik dan gradien', gen() { const m = nz(-4, 4), x1 = nz(-4, 4), y1 = R(-6, 6), c = y1 - m * x1;
    return { soal: `Garis melalui (${tanda(x1)}, ${tanda(y1)}) dengan gradien ${tanda(m)} ditulis y = ${ko(m)}x + c. Nilai c adalah …`, jawab: c, satuan: '', label: 'c', salah: [[y1 + m * x1, 'Tanda x₁ terbalik saat substitusi.'], [y1, 'c dikira y₁. c adalah y saat x = 0.'], [m * x1 - y1, 'Tanda terbalik saat memindah ruas.']], petunjuk: ['Mulai dari y − y₁ = m(x − x₁).', tg('y', x1, y1, m)], langkah: [tg('y', x1, y1, m), `y − ${kr(y1)} = ${jb(m, x1)}`, yl(m, c), `c = ${tanda(c)}`] }; } },
  { id: 'L1-G2', tag: 'titik', level: 1, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan titik lain pada garis dari satu titik dan gradien', gen() { const m = nz(-3, 3), x1 = R(-3, 3), y1 = R(-5, 5); let x2; do x2 = R(-4, 5); while (x2 === x1); const k = y1 + m * (x2 - x1);
    return { soal: `Garis bergradien ${tanda(m)} melalui (${tanda(x1)}, ${tanda(y1)}). Titik (${tanda(x2)}, k) juga terletak pada garis itu. Nilai k adalah …`, jawab: k, satuan: '', label: 'k', salah: [[y1 - m * (x2 - x1), 'Tanda gradien terbalik.'], [m * x2, 'y₁ belum dipakai: garis ini belum tentu melalui titik asal.'], [y1 + m * x2, 'x₁ belum dikurangkan.']], petunjuk: [`Pakai y − y₁ = m(x − x₁) dengan x = ${tanda(x2)} dan y = k.`, `k − ${kr(y1)} = ${tanda(m)} × (${tanda(x2)} − ${kr(x1)}).`], langkah: [`k − ${kr(y1)} = ${tanda(m)} × (${tanda(x2)} − ${kr(x1)})`, `k − ${kr(y1)} = ${tanda(m * (x2 - x1))}`, `k = ${tanda(k)}`] }; } },
  { id: 'L2-G1', tag: 'titik', level: 2, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan titik potong sumbu x dari satu titik dan gradien', gen() { const p = nz(-5, 5), m = nz(-3, 3), d = nz(-3, 3), x1 = p + d, y1 = m * d;
    return { soal: `Garis bergradien ${tanda(m)} melalui (${tanda(x1)}, ${tanda(y1)}) memotong sumbu x di titik (p, 0). Nilai p adalah …`, jawab: p, satuan: '', label: 'p', salah: [[-p, 'Tanda terbalik saat menyelesaikan.'], [-m * p, 'Itu c, titik potong sumbu y.'], [x1 + d, 'Tanda −y₁ hilang saat dibagi m.']], petunjuk: ['Titik pada sumbu x punya y = 0.', `0 − ${kr(y1)} = ${tanda(m)} × (p − ${kr(x1)}).`], langkah: [tg('y', x1, y1, m), `0 − ${kr(y1)} = ${ko(m)}(p − ${kr(x1)})`, `p − ${kr(x1)} = ${tanda(-d)}`, `p = ${tanda(p)}`] }; } },
  { id: 'L2-G2', tag: 'titik', level: 2, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan c dari satu titik dan gradien pecahan', gen() { const q = P([2, 3]), s = P([1, -1]), x1 = q * nz(-3, 3), y1 = R(-5, 5), t = -s * x1 / q, c = y1 + t, fr = `${s < 0 ? '−' : ''}(1/${q})`;
    return { soal: `Garis bergradien ${s < 0 ? '−' : ''}1/${q} melalui (${tanda(x1)}, ${tanda(y1)}) ditulis y = ${fr}x + c. Nilai c adalah …`, jawab: c, satuan: '', label: 'c', salah: [[y1 - t, 'Tanda x₁ terbalik saat substitusi.'], [y1, 'c dikira y₁.'], [y1 - s * x1, `Lupa membagi dengan ${q}.`]], petunjuk: ['Mulai dari y − y₁ = m(x − x₁).', `${fr} × ${kr(-x1)} = ${tanda(t)}.`], langkah: [`y − ${kr(y1)} = ${fr}(x − ${kr(x1)})`, `y − ${kr(y1)} = ${fr}x ${t > 0 ? '+' : '−'} ${Math.abs(t)}`, `y = ${fr}x ${c > 0 ? '+ ' + c : c < 0 ? '− ' + -c : ''}`.trim(), `c = ${tanda(c)}`] }; } },
  { id: 'L3-G1', tag: 'titik', level: 3, tp: 'TP1', kognitif: 'C4', tipe: 'gen', indikator: 'Menulis persamaan dari titik dan gradien pecahan dalam bentuk ax + by = k', gen() { const [p, q] = P(PQ), sg = P([1, -1]), x1 = R(-4, 4), y1 = R(-4, 4), k = sg * p * x1 + q * y1, ms = `${sg > 0 ? '−' : ''}${p}/${q}`;
    return { soal: `Garis bergradien ${ms} melalui (${tanda(x1)}, ${tanda(y1)}). Bila ditulis dalam bentuk ${pk(sg * p, q, 0).replace(/ = 0$/, '')} = k, nilai k adalah …`, jawab: k, satuan: '', label: 'k', salah: [[sg * p * x1 - q * y1, 'Tanda suku y₁ terbalik saat dipindah.'], [q * y1, 'Suku x₁ belum dipindah.'], [-k, 'Semua tanda terbalik.']], petunjuk: [`Kalikan kedua ruas y − y₁ = m(x − x₁) dengan ${q}.`, `${q}(y − ${kr(y1)}) = ${ko(-sg * p)}(x − ${kr(x1)}).`], langkah: [`y − ${kr(y1)} = ${ms}(x − ${kr(x1)})`, `${q}(y − ${kr(y1)}) = ${ko(-sg * p)}(x − ${kr(x1)})`, pk(sg * p, q, k), `k = ${tanda(k)}`] }; } },

  { id: 'L1-G3', tag: 'dua', level: 1, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan gradien garis dari dua titik', gen() { const m = nz(-4, 4), c = nz(-6, 6), x2 = nz(-3, 3), y2 = c + m * x2;
    return { soal: `Garis melalui (0, ${tanda(c)}) dan (${tanda(x2)}, ${tanda(y2)}) ditulis y = mx + c. Nilai m adalah …`, jawab: m, satuan: '', label: 'm', salah: [[c, 'Itu c, titik potong sumbu y.'], [-m, 'Urutan pengurangan tidak sama.'], [Number.isInteger(y2 / x2) ? y2 / x2 : m + 3, 'y₁ belum dikurangkan.']], petunjuk: ['m = (y₂ − y₁) : (x₂ − x₁).', `(${tanda(y2)} − ${kr(c)}) : (${tanda(x2)} − 0).`], langkah: [`m = (${tanda(y2)} − ${kr(c)}) : (${tanda(x2)} − 0)`, `= ${tanda(y2 - c)} : ${kr(x2)}`, `= ${tanda(m)}`] }; } },
  { id: 'L1-G4', tag: 'dua', level: 1, tp: 'TP2', kognitif: 'C2', tipe: 'gen', indikator: 'Menentukan persamaan garis mendatar atau tegak dari dua titik', gen() { const v = P([true, false]), h = nz(-6, 6); let a, b; do { a = R(-5, 5); b = R(-5, 5); } while (a === b || a === h || b === h);
    return v ? { soal: `Persamaan garis yang melalui (${tanda(h)}, ${tanda(a)}) dan (${tanda(h)}, ${tanda(b)}) adalah x = …`, jawab: h, satuan: '', label: 'x', salah: [[a, 'Itu y titik pertama.'], [b, 'Itu y titik kedua.'], [0, 'Gradiennya tak terdefinisi, tetapi persamaannya x = ' + tanda(h) + '.']], petunjuk: ['Bandingkan koordinat kedua titik. Mana yang sama?', `Kedua titik punya x = ${tanda(h)}.`], langkah: [`Kedua titik punya x = ${tanda(h)}, jadi garisnya tegak.`, `x = ${tanda(h)}`] }
      : { soal: `Persamaan garis yang melalui (${tanda(a)}, ${tanda(h)}) dan (${tanda(b)}, ${tanda(h)}) adalah y = …`, jawab: h, satuan: '', label: 'y', salah: [[a, 'Itu x titik pertama.'], [b, 'Itu x titik kedua.'], [0, 'Gradiennya 0, tetapi persamaannya y = ' + tanda(h) + '.']], petunjuk: ['Bandingkan koordinat kedua titik. Mana yang sama?', `Kedua titik punya y = ${tanda(h)}.`], langkah: [`Kedua titik punya y = ${tanda(h)}, jadi garisnya mendatar.`, `y = ${tanda(h)}`] }; } },
  { id: 'L2-G3', tag: 'dua', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan c dari dua titik', gen() { const m = nz(-3, 3), c = nz(-6, 6), x1 = nz(-3, 3); let x2; do x2 = nz(-3, 4); while (x2 === x1); const y1 = m * x1 + c, y2 = m * x2 + c;
    return { soal: `Garis melalui (${tanda(x1)}, ${tanda(y1)}) dan (${tanda(x2)}, ${tanda(y2)}) ditulis y = mx + c. Nilai c adalah …`, jawab: c, satuan: '', label: 'c', salah: [[y1, 'c dikira y₁. c adalah y saat x = 0.'], [y1 + m * x1, 'Tanda terbalik saat memindah suku.'], [m, 'Itu gradiennya.']], petunjuk: ['Hitung dulu m = (y₂ − y₁) : (x₂ − x₁).', `m = ${tanda(m)}. Substitusi (${tanda(x1)}, ${tanda(y1)}) ke y = mx + c.`], langkah: [`m = (${tanda(y2)} − ${kr(y1)}) : (${tanda(x2)} − ${kr(x1)}) = ${tanda(m)}`, `${tanda(y1)} = ${tanda(m)} × ${kr(x1)} + c`, `c = ${tanda(c)}`] }; } },
  { id: 'L2-G4', tag: 'dua', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan titik ketiga yang segaris', gen() { const m = nz(-3, 3), c = R(-5, 5), xs = acak([-3, -2, -1, 0, 1, 2, 3, 4]).slice(0, 3), [x1, x2, x3] = xs, y = x => m * x + c, p = y(x3);
    return { soal: `Garis melalui A(${tanda(x1)}, ${tanda(y(x1))}) dan B(${tanda(x2)}, ${tanda(y(x2))}). Titik C(${tanda(x3)}, p) terletak pada garis AB. Nilai p adalah …`, jawab: p, satuan: '', label: 'p', salah: [[-m * x3 + c, 'Tanda gradien terbalik.'], [m * x3, 'c belum ditambahkan.'], [p + m, 'Periksa lagi substitusinya.']], petunjuk: ['Tentukan dulu persamaan garis AB.', `Garis AB: ${yl(m, c)}.`], langkah: [`m = (${tanda(y(x2))} − ${kr(y(x1))}) : (${tanda(x2)} − ${kr(x1)}) = ${tanda(m)}`, yl(m, c), `p = ${tanda(m)} × ${kr(x3)}${pc(c)}`, `p = ${tanda(p)}`] }; } },
  { id: 'L3-G2', tag: 'dua', level: 3, tp: 'TP2', kognitif: 'C4', tipe: 'gen', indikator: 'Menulis persamaan dari dua titik bergradien pecahan dalam bentuk ax + by = k', gen() { const [p, q] = P(PQ), sg = P([1, -1]), t = P([1, 2]), x1 = R(-4, 3), y1 = R(-4, 4), x2 = x1 + q * t, y2 = y1 - sg * p * t, k = sg * p * x1 + q * y1;
    return { soal: `Garis melalui (${tanda(x1)}, ${tanda(y1)}) dan (${tanda(x2)}, ${tanda(y2)}). Bila ditulis dalam bentuk ${pk(sg * p, q, 0).replace(/ = 0$/, '')} = k, nilai k adalah …`, jawab: k, satuan: '', label: 'k', salah: [[sg * p * x1 - q * y1, 'Tanda suku y₁ terbalik saat dipindah.'], [-k, 'Semua tanda terbalik.'], [sg * p * x2 + q * y2 + 1, 'Periksa lagi substitusinya.']], petunjuk: [`m = (${tanda(y2)} − ${kr(y1)}) : (${tanda(x2)} − ${kr(x1)}) = ${sg > 0 ? '−' : ''}${p}/${q}.`, `Kalikan y − y₁ = m(x − x₁) dengan ${q}.`], langkah: [`m = ${tanda(y2 - y1)} : ${q * t} = ${sg > 0 ? '−' : ''}${p}/${q}`, `${q}(y − ${kr(y1)}) = ${ko(-sg * p)}(x − ${kr(x1)})`, pk(sg * p, q, k), `k = ${tanda(k)}`] }; } },

  { id: 'L1-G5', tag: 'sejajar', level: 1, tp: 'TP3', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan persamaan garis sejajar melalui satu titik', gen() { const m = nz(-4, 4), c0 = R(-6, 6), x1 = nz(-3, 3); let y1; do y1 = R(-6, 6); while (y1 - m * x1 === c0); const c = y1 - m * x1;
    return { soal: `Garis melalui (${tanda(x1)}, ${tanda(y1)}) sejajar ${yl(m, c0)}. Persamaannya y = ${ko(m)}x + c. Nilai c adalah …`, jawab: c, satuan: '', label: 'c', salah: [[c0, 'Itu c garis acuan. Garis sejajar tidak berimpit.'], [y1 + m * x1, 'Tanda x₁ terbalik.'], [y1, 'c dikira y₁.']], petunjuk: [`Sejajar berarti gradiennya ${tanda(m)}.`, tg('y', x1, y1, m)], langkah: [`m = ${tanda(m)}`, tg('y', x1, y1, m), yl(m, c), `c = ${tanda(c)}`] }; } },
  { id: 'L1-G6', tag: 'sejajar', level: 1, tp: 'TP3', kognitif: 'C3', tipe: 'gen', indikator: 'Memakai syarat sejajar untuk menentukan titik pada garis', gen() { const m = nz(-3, 3), c0 = R(-5, 5); let k0; do k0 = R(-6, 6); while (k0 === c0); const x2 = nz(-4, 4), p = m * x2 + k0;
    return { soal: `Garis g sejajar ${yl(m, c0)} dan memotong sumbu y di (0, ${tanda(k0)}). Titik (${tanda(x2)}, p) terletak pada g. Nilai p adalah …`, jawab: p, satuan: '', label: 'p', salah: [[m * x2 + c0, 'Itu titik pada garis acuan, bukan pada g.'], [-m * x2 + k0, 'Tanda gradien terbalik.'], [m + k0, 'x belum disubstitusi.']], petunjuk: [`g bergradien ${tanda(m)} dan c = ${tanda(k0)}.`, `g: ${yl(m, k0)}.`], langkah: [`g: ${yl(m, k0)}`, `p = ${tanda(m)} × ${kr(x2)}${pc(k0)}`, `p = ${tanda(p)}`] }; } },
  { id: 'L2-G5', tag: 'sejajar', level: 2, tp: 'TP3', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan persamaan garis tegak lurus melalui satu titik', gen() { const k = P([-3, -2, 2, 3]), c0 = R(-5, 5), x1 = nz(-3, 3), y1 = R(-6, 6), c = y1 - k * x1, ac = `${k > 0 ? '−' : ''}(1/${Math.abs(k)})`;
    return { soal: `Garis melalui (${tanda(x1)}, ${tanda(y1)}) tegak lurus y = ${ac}x${pc(c0)}. Persamaannya y = ${ko(k)}x + c. Nilai c adalah …`, jawab: c, satuan: '', label: 'c', salah: [[y1 + k * x1, 'Tanda x₁ terbalik.'], [y1, 'c dikira y₁.'], [c0, 'Itu c garis acuan.']], petunjuk: [`Tegak lurus: ${ac} × m = −1, jadi m = ${tanda(k)}.`, tg('y', x1, y1, k)], langkah: [`m = ${tanda(k)}`, tg('y', x1, y1, k), yl(k, c), `c = ${tanda(c)}`] }; } },
  { id: 'L2-G6', tag: 'sejajar', level: 2, tp: 'TP3', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan garis sejajar dengan garis bentuk ax + by = d', gen() { const b = P([1, 2, -1]), m = nz(-3, 3), a = -m * b, d = nz(-9, 9), x1 = nz(-3, 3), y1 = R(-5, 5), c = y1 - m * x1;
    return { soal: `Garis melalui (${tanda(x1)}, ${tanda(y1)}) sejajar ${pk(a, b, d)}. Persamaannya y = ${ko(m)}x + c. Nilai c adalah …`, jawab: c, satuan: '', label: 'c', salah: [[y1 - a * x1, 'Gradien dikira koefisien x garis acuan.'], [y1 + m * x1, 'Tanda x₁ terbalik.'], [y1, 'c dikira y₁.']], petunjuk: ['Ubah garis acuan ke bentuk y = … untuk mendapat gradiennya.', `Gradiennya ${tanda(m)}.`], langkah: [`${b === 1 ? '' : b === -1 ? '−' : tanda(b)}y = ${ko(-a)}x${pc(d)}, jadi m = ${tanda(m)}`, tg('y', x1, y1, m), yl(m, c), `c = ${tanda(c)}`] }; } },
  { id: 'L3-G3', tag: 'sejajar', level: 3, tp: 'TP3', kognitif: 'C4', tipe: 'gen', indikator: 'Menulis garis tegak lurus dalam bentuk ax + by = e', gen() { const k = P([-3, -2, 2, 3]), c0 = R(-5, 5), x1 = R(-4, 4), y1 = R(-4, 4), e = x1 + k * y1, mg = `${k > 0 ? '−' : ''}1/${Math.abs(k)}`;
    return { soal: `Garis g melalui (${tanda(x1)}, ${tanda(y1)}) dan tegak lurus ${yl(k, c0)}. Bila g ditulis x ${k > 0 ? '+' : '−'} ${Math.abs(k)}y = e, nilai e adalah …`, jawab: e, satuan: '', label: 'e', salah: [[x1 - k * y1, 'Tanda suku y₁ terbalik.'], [k * x1 + y1, 'Peran x dan y tertukar.'], [-e, 'Semua tanda terbalik.']], petunjuk: [`Gradien g = ${mg}.`, `Kalikan y − y₁ = m(x − x₁) dengan ${tanda(k)}, lalu pindahkan suku x ke kiri.`], langkah: [`m_g = ${mg}`, `y − ${kr(y1)} = ${mg}(x − ${kr(x1)})`, `Kedua ruas dikali ${tanda(k)}, lalu suku x dipindah ke kiri.`, `x ${k > 0 ? '+' : '−'} ${Math.abs(k)}y = ${tanda(e)}`] }; } },

  { id: 'L1-G7', tag: 'cerita', level: 1, tp: 'TP4', kognitif: 'C3', tipe: 'gen', indikator: 'Memakai persamaan garis untuk menghitung nilai dalam cerita', gen() { const r = R(1, 3), h = r * R(6, 10), t = R(2, Math.floor(h / r) - 1), y = h - r * t;
    return { soal: `Lilin mula-mula setinggi ${h} cm dan memendek ${r} cm setiap jam, sehingga y = −${r === 1 ? '' : r}x + ${h}. Tinggi lilin setelah ${t} jam adalah … cm.`, jawab: y, satuan: 'cm', salah: [[h + r * t, 'Lilin memendek, jadi tingginya dikurangi.'], [h - r, `Belum dikali ${t} jam.`], [r * t, 'Itu panjang lilin yang terbakar.']], petunjuk: [`Substitusi x = ${t}.`, `y = −${r} × ${t} + ${h}.`], langkah: [`y = −${r} × ${t} + ${h}`, `y = ${y}`] }; } },
  { id: 'L1-G8', tag: 'cerita', level: 1, tp: 'TP4', kognitif: 'C3', tipe: 'gen', indikator: 'Menyelesaikan persamaan garis dalam cerita', gen() { const L = R(4, 10), k = R(2, 4), x = R(2, 6), Pj = L + k * x;
    return { soal: `Panjang pegas tanpa beban ${L} cm dan bertambah ${k} cm setiap 1 kg beban, sehingga y = ${k}x + ${L}. Beban yang membuat panjangnya ${Pj} cm adalah … kg.`, jawab: x, satuan: 'kg', salah: [[Pj - L, `Belum dibagi ${k}.`], [Number.isInteger(Pj / k) ? Pj / k : x + 2, 'Panjang awal belum dikurangkan.'], [k * Pj + L, 'Yang dicari x, bukan y.']], petunjuk: [`Substitusi y = ${Pj}.`, `${Pj} = ${k}x + ${L}.`], langkah: [`${Pj} = ${k}x + ${L}`, `${k}x = ${Pj - L}`, `x = ${x}`] }; } },
  { id: 'L2-G7', tag: 'cerita', level: 2, tp: 'TP4', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan nilai awal dari dua data', gen() { const r = R(1, 3), t1 = R(1, 3), t2 = t1 + R(2, 3), h = r * t2 + R(4, 12), h1 = h - r * t1, h2 = h - r * t2;
    return { soal: `Setelah ${t1} jam menyala, tinggi lilin ${h1} cm. Setelah ${t2} jam, tingginya ${h2} cm. Lilin memendek tetap. Tinggi lilin mula-mula adalah … cm.`, jawab: h, satuan: 'cm', salah: [[h1, `Itu tinggi setelah ${t1} jam, bukan saat x = 0.`], [h1 + r, 'Baru dikembalikan 1 jam.'], [h1 + (h1 - h2), `Selisih ${h1 - h2} cm adalah untuk ${t2 - t1} jam.`]], petunjuk: ['Ubah menjadi titik (jam, tinggi), lalu hitung m.', `m = (${h2} − ${h1}) : (${t2} − ${t1}) = ${tanda(-r)}.`], langkah: [`m = (${h2} − ${h1}) : (${t2} − ${t1}) = ${tanda(-r)}`, `y − ${h1} = ${tanda(-r)}(x − ${t1})`, `x = 0: y = ${h1} + ${r * t1} = ${h}`] }; } },
  { id: 'L2-G8', tag: 'cerita', level: 2, tp: 'TP4', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan kapan nilai menjadi nol dari dua data', gen() { const r = P([20, 25, 40, 50]), T = R(6, 12), V = r * T, t1 = R(1, 3), t2 = t1 + R(2, 3), v1 = V - r * t1, v2 = V - r * t2;
    return { soal: `Air tandon dikuras dengan laju tetap. Setelah ${t1} jam tersisa ${v1} liter, setelah ${t2} jam tersisa ${v2} liter. Tandon kosong setelah … jam.`, jawab: T, satuan: 'jam', salah: [[T - t1, `Itu sisa waktu setelah jam ke-${t1}.`], [T - t2, `Itu sisa waktu setelah jam ke-${t2}.`], [Math.round(v1 / r) === T ? T + 1 : Math.round(v1 / r), 'Periksa lagi titik awalnya.']], petunjuk: [`m = (${v2} − ${v1}) : (${t2} − ${t1}) = ${tanda(-r)}.`, 'Tandon kosong berarti y = 0.'], langkah: [`m = (${v2} − ${v1}) : (${t2} − ${t1}) = ${tanda(-r)}`, `y = −${r}x + ${V}`, `0 = −${r}x + ${V}`, `x = ${T}`] }; } },
  { id: 'L3-G4', tag: 'cerita', level: 3, tp: 'TP4', kognitif: 'C4', tipe: 'gen', indikator: 'Menyusun persamaan dari dua data lalu memperkirakan', gen() { const s = P([5, 10, 15, 20]), a = 10 * R(2, 6), w1 = R(1, 3), w2 = w1 + R(2, 4), n = R(w2 + 3, 15), y1 = a + s * w1, y2 = a + s * w2, Tt = a + s * n;
    return { soal: `Tabungan santri di koperasi pondok bertambah tetap setiap minggu. Pada minggu ke-${w1} saldonya Rp${y1} ribu dan pada minggu ke-${w2} Rp${y2} ribu. Saldo mencapai Rp${Tt} ribu pada minggu ke- …`, jawab: n, satuan: '', label: 'minggu ke-', salah: [[Number.isInteger(Tt / s) ? Tt / s : n + 2, 'Saldo awal belum dikurangkan.'], [(Tt - y2) / s, `Itu banyak minggu sesudah minggu ke-${w2}.`], [n - w1, 'Periksa lagi saldo awalnya.']], petunjuk: [`m = (${y2} − ${y1}) : (${w2} − ${w1}) = ${s}.`, `Saldo awal: ${y1} − ${s} × ${w1} = ${a}.`], langkah: [`m = (${y2} − ${y1}) : (${w2} − ${w1}) = ${s}`, `y = ${s}x + ${a}`, `${Tt} = ${s}x + ${a}`, `x = ${n}`] }; } },

  { id: 'L1-01', level: 1, tp: 'TP1', kognitif: 'C2', tipe: 'pg', indikator: 'Menentukan persamaan garis melalui titik asal', soal: 'Persamaan garis yang melalui (0, 0) dengan gradien −3 adalah …', opsi: ['y = −3x', 'y = 3x', 'y = x − 3', 'y = −3'], kunci: 0, pembahasan: 'y − 0 = −3(x − 0), jadi y = −3x.' },
  { id: 'L1-02', level: 1, tp: 'TP2', kognitif: 'C2', tipe: 'bs', indikator: 'Mengenali persamaan garis mendatar', soal: 'Garis yang melalui (2, 5) dan (7, 5) persamaannya x = 5.', kunci: false, pembahasan: 'Kedua titik punya y = 5, jadi persamaannya y = 5.' },
  { id: 'L1-03', level: 1, tp: 'TP3', kognitif: 'C2', tipe: 'pg', indikator: 'Mengenali garis sejajar', soal: 'Garis yang sejajar y = 4x − 1 adalah …', opsi: ['y = 4x + 7', 'y = −4x + 1', 'y = ¼x − 1', 'y = −¼x'], kunci: 0, pembahasan: 'Garis sejajar punya gradien sama, yaitu 4.' },
  { id: 'L2-01', level: 2, tp: 'TP1', kognitif: 'C3', tipe: 'pg', indikator: 'Mengubah bentuk titik-gradien ke y = mx + c', soal: 'Persamaan y − 2 = −3(x + 4) dalam bentuk y = mx + c adalah …', opsi: ['y = −3x − 10', 'y = −3x − 14', 'y = −3x + 14', 'y = 3x + 14'], kunci: 0, pembahasan: 'y − 2 = −3x − 12, jadi y = −3x − 10.' },
  { id: 'L2-02', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'pg', indikator: 'Menentukan persamaan garis dari dua titik', soal: 'Persamaan garis yang melalui (−2, 1) dan (2, 9) adalah …', opsi: ['y = 2x + 5', 'y = 2x + 1', 'y = ½x + 2', 'y = −2x − 3'], kunci: 0, pembahasan: 'm = 8 : 4 = 2. y − 1 = 2(x + 2), jadi y = 2x + 5.' },
  { id: 'L2-03', level: 2, tp: 'TP3', kognitif: 'C3', tipe: 'bs', indikator: 'Memeriksa dua garis tegak lurus dalam bentuk lain', soal: 'Garis 3x − y = 2 tegak lurus garis x + 3y = 9.', kunci: true, pembahasan: 'Gradiennya 3 dan −⅓. Hasil kalinya −1.' },
  { id: 'L3-01', level: 3, tp: 'TP4', kognitif: 'C4', tipe: 'pg', indikator: 'Menyusun persamaan dari dua data cerita', soal: 'Tinggi air kolam turun tetap: setelah 2 hari 70 cm, setelah 5 hari 55 cm. Persamaannya (x hari, y cm) adalah …', opsi: ['y = −5x + 80', 'y = −5x + 70', 'y = 5x + 60', 'y = −15x + 100'], kunci: 0, pembahasan: 'm = (55 − 70) : (5 − 2) = −5. 70 = −5(2) + c, jadi c = 80.' },
  { id: 'L3-02', level: 3, tp: 'TP3', kognitif: 'C4', tipe: 'pg', indikator: 'Memakai syarat sejajar untuk menentukan koordinat', soal: 'Garis melalui (1, k) dan (3, 7) sejajar garis 2x − y = 4. Nilai k adalah …', opsi: ['3', '11', '5', '−1'], kunci: 0, pembahasan: 'Gradien 2x − y = 4 adalah 2. (7 − k) : (3 − 1) = 2, jadi k = 3.' }
];
