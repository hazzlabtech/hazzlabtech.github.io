/* @file: dilatasi/isi.js. Seluruh isi materi ini. Mesinnya ada di folder mesin/. */
"use strict";
/* =====================================================================
   ===================  EDIT KONTEN DI SINI  ============================
   Isi: Transformasi Geometri: Dilatasi atau perkalian (Matematika, Kelas IX).
   WAKTU: tiap pertemuan 2 JP x 35 menit = 70 menit, seluruhnya 2 pertemuan = 140 menit.
   Banyak pertemuan disamakan dengan Refleksi dan Rotasi (2 pertemuan); cocokkan dengan Promes dan ATP madrasah.
   Pertemuan 1: faktor skala positif. Pertemuan 2: faktor skala negatif, sifat, dan luas. Pusat selain O menjadi pengayaan.
   Cerita wayang disederhanakan: lampu dianggap satu titik, jadi tinggi bayangan sebanding dengan jarak ke lampu.
   ===================================================================== */
const CONFIG = {
  judul: 'Dilatasi (Perkalian)', mapel: 'Matematika', kelas: 'IX', fase: 'D',
  guru: 'Pak Hazz', sekolah: 'MTs An-Nawawi 01 Berjan', jenjang: 'mts', model: 'discovery',
  id: 'dilatasi', singkat: 'Dilatasi', pertemuan: 2, jp: 2, menitJP: 35,
  tp: { TP1: 'Menentukan koordinat bayangan titik dan bangun datar hasil dilatasi dengan pusat O(0, 0) dan faktor skala positif, serta menjelaskan arti diperbesar dan diperkecil.', TP2: 'Menentukan bayangan hasil dilatasi dengan faktor skala negatif dan menjelaskan sifat dilatasi, termasuk perubahan panjang dan luas.', TP3: 'Menyelesaikan masalah yang berkaitan dengan dilatasi, termasuk menentukan faktor skala dari titik dan bayangannya.' },
  kbc: { cinta: ['Cinta Tanah Air', 'Cinta Diri dan Sesama Manusia'], dpl: ['Penalaran kritis', 'Komunikasi'],
    integrasi: 'Wayang kulit, warisan budaya Nusantara, dikenal luas dalam cerita dakwah Walisongo, terutama Sunan Kalijaga. Bayangan wayang di kelir bisa jauh lebih besar dari wayangnya, seperti kabar yang dibesar-besarkan. Santri belajar memeriksa kabar (tabayun) sebelum menyebarkannya.',
    nilai: { t: 'Bayangan wayang bisa jauh lebih besar dari wayangnya. Bagaimana menjaga agar cerita tentang teman tidak kita besar-besarkan?', contoh: 'Memeriksa dulu kebenarannya, tidak menambah-nambah, dan tidak menceritakan aib teman.' } }
};

const PENENTU_CAT = 'Pertanyaan penentu. 1 menit berpikir sendiri, angkat kartu bersama, hitung, buka jawaban. 80% ke atas: lanjut. 50 sampai 79%: murid saling menjelaskan alasan 2 menit, lalu soal lain. Di bawah 50%: tekan tombol Ulang. Yang dibahas adalah alasannya, bukan siapa yang salah. Tanpa kartu: jari 1 sampai 4.';
const TIKET_CAT = 'Tiga menit mengerjakan, dua menit mencocokkan. Minta murid yang benar 2 atau 3 soal mengangkat tangan, lalu ketik jumlahnya. Bila di bawah 80%, tujuan ini ditandai "perlu diulang" saat pertemuan diakhiri lewat Ruang guru.';
const JALUR_CAT = 'Diferensiasi proses: tujuan sama, titik mulai dan bantuannya berbeda. Dampingi dulu kelompok Mengisi. Tombol Petunjuk dan Jawaban bekerja per tingkat. Soal baru mengganti semua soal dengan angka lain.';
const JALUR_TUGAS = ['Boleh memakai petunjuk dan menggambar titiknya di bidang berpetak. Dua benar tanpa petunjuk? Pindah ke Menambah.', 'Tulis aturannya dulu, lalu kalikan kedua koordinat. Dua benar berturut-turut? Pindah ke Berbagi.', 'Selesaikan, lalu dampingi satu teman di tingkat Mengisi. Beri pertanyaan, bukan jawaban.'];
const AJAK_TIKET = 'Kerjakan sendiri di selembar kertas. Hasilnya dipakai untuk menyiapkan pertemuan berikutnya.';
const gbr = (k, titik, nama, buka, R = [-6, 6, -6, 6]) => bidangCermin(R, { cermin: dilatasiDari(k), titik, nama, buka });
const RINGKAS = `<table class="tb-m"><tbody><tr><th scope="col">Faktor skala k</th><th scope="col">Bayangan</th></tr><tr><td>k &gt; 1</td><td>diperbesar, sepihak dengan benda</td></tr><tr><td>0 &lt; k &lt; 1</td><td>diperkecil, sepihak dengan benda</td></tr><tr><td>k = 1</td><td>tetap</td></tr><tr><td>k &lt; 0</td><td>di seberang pusat, terbalik</td></tr></tbody></table>`;

const SLIDES = [
  /* ===== PERTEMUAN 1: DILATASI DENGAN FAKTOR SKALA POSITIF ===== */
  { tipe: 'judul', waktu: 3, n: 'Buka', p: 1, judul: 'Dilatasi (Perkalian)',
    pasang: w => { adeganWayang(w).tampil(1); w.querySelector('svg').setAttribute('preserveAspectRatio', 'xMidYMid meet'); }, sub: 'Bayangan wayang di kelir bisa tiga kali lebih tinggi dari wayangnya. Bagaimana aturan pembesaran itu pada bidang Kartesius?',
    catatan: 'Materi ini dua pertemuan: dilatasi dengan faktor skala positif; lalu faktor skala negatif, sifat dilatasi, panjang dan luas. Pusat selain O menjadi pengayaan. Tekan Mulai jam saat pelajaran dimulai.' },

  { tipe: 'materi', id: 'tujuan', waktu: 2, n: 'Buka', p: 1, label: 'Tujuan', judul: 'Apa yang akan kamu capai di materi ini?', penanda: 'TP', poin: [CONFIG.tp.TP1, CONFIG.tp.TP2, CONFIG.tp.TP3],
    catatan: 'Tujuan pembelajaran ini rumusan kerja; cocokkan dengan CP dan ATP resmi madrasah.' },

  { tipe: 'cek', id: 'cek', waktu: 7, n: 'Buka', p: 1, label: 'Cek awal', judul: 'Seberapa isi gelasmu hari ini?', gelas: 'Gelas setiap orang tidak sama penuh, dan itu wajar. Kita lihat dulu isinya, lalu kita isi bersama.',
    soal: 'Kerjakan tiga soal ini di buku, sendiri, 3 menit. Tidak dinilai.',
    butir: [{ t: 'Berapa 3 × (−2)?', j: '−6' }, { t: 'Berapa setengah dari 8? Setengah dari −6?', j: '4 dan −3' }, { t: 'Persegi A bersisi 2 cm, persegi B bersisi 6 cm. Sisi B berapa kali sisi A?', j: '3 kali' }],
    jalur: ['Perkalian bilangan bulat, dengan petunjuk', 'Mengalikan dengan ½', 'Perbandingan panjang, lalu membantu teman'],
    catatan: 'Ketiganya menyiapkan perkalian koordinat dengan faktor skala bulat, pecahan, dan perbandingan ukuran. Masukkan jumlah murid tiap tingkat.' },

  { tipe: 'cerita', id: 'cerita1', waktu: 6, n: 'Niteni', p: 1, label: 'Dunia nyata', judul: 'Gunungan di depan kelir', adegan: adeganWayang, detik: 60,
    kisah: ['Pada pentas wayang kulit, lampu blencong menyinari wayang sehingga bayangannya jatuh di kelir.', 'Gunungan setinggi 30 cm dipegang 1 m dari lampu. Kelir berada 3 m dari lampu.', 'Sinar dari lampu melewati ujung atas dan bawah gunungan, lalu sampai di kelir.'],
    tanya: '<b>Berapa tinggi bayangan gunungan di kelir?</b> Apa hubungannya dengan jarak 1 m dan 3 m?',
    catatan: 'Jawaban: 90 cm. Jarak kelir 3 kali jarak gunungan, jadi bayangannya 3 kali lebih tinggi. Lampu berperan sebagai pusat, 3 adalah faktor skala. Arahkan ke istilah dilatasi. Cerita ini disederhanakan: lampu dianggap satu titik.' },

  { tipe: 'skala', id: 'eks1', waktu: 13, n: 'Niteni', p: 1, label: 'Eksplorasi', judul: 'Di mana bayangan titik P setelah didilatasi?',
    soal: [{ n: 'k = 2', k: 2, titik: [[2, 1]], nama: ['P'], R: [-6, 6, -6, 6], gerak: true, tebak: true, rumus: true, t: 'Dilatasi dengan pusat O dan faktor skala <b>k = 2</b>. <b>Ketuk titik tempat bayangan P</b> menurutmu, lalu tekan Cek. Geser P dan ulangi tiga kali.', a: 'Jarak ke O menjadi 2 kali. Kedua koordinat dikali 2.' },
           { n: 'k = 3', k: 3, titik: [[1, 2]], nama: ['P'], R: [-6, 6, -6, 6], gerak: true, tebak: true, rumus: true, t: 'Sekarang <b>k = 3</b>, seperti gunungan dan kelir tadi. Tebak dulu, cek, lalu geser P.', a: 'Jarak ke O menjadi 3 kali. Kedua koordinat dikali 3.' },
           { n: 'k = ½', k: 0.5, langkah: 2, titik: [[4, 2]], nama: ['P'], R: [-6, 6, -6, 6], gerak: true, tebak: true, rumus: true, t: 'Faktor skala <b>k = ½</b>. Apakah bayangannya lebih jauh atau lebih dekat ke O? Tebak dulu. Tombol panah menggeser 2 petak.', a: 'Bayangan lebih dekat ke O: jaraknya setengah. Kedua koordinat dikali ½.' }],
    catatan: 'Satu murid maju mengetuk tebakan, yang lain menulis di buku. Garis putus-putus dari O melewati P dan P′: pusat, benda, dan bayangan selalu segaris. Minta murid menemukan pola di tabel sebelum aturan ditampilkan.' },

  { tipe: 'konsep', id: 'konsep1', waktu: 8, n: 'Niteni', p: 1, label: 'Konsep', judul: 'Dilatasi dengan pusat O',
    tab: [{ n: 'Dilatasi', h: '<p class="lead"><b>Dilatasi</b> (perkalian) memperbesar atau memperkecil bangun dari satu titik tetap, yaitu <b>pusat dilatasi</b>, dengan <b>faktor skala k</b>.</p><ul><li>Pusat, titik, dan bayangannya selalu segaris.</li><li>Jarak bayangan ke pusat = k × jarak titik ke pusat.</li></ul>' },
          { n: 'Aturan', h: '<p class="formula">(x, y) → (kx, ky)</p><p>Kedua koordinat dikali k. Contoh k = 2: (2, 1) → (4, 2).</p>' },
          { n: 'Besar atau kecil', h: '<ul><li><b>k &gt; 1</b>: diperbesar. (1, 2) dengan k = 3 → (3, 6).</li><li><b>0 &lt; k &lt; 1</b>: diperkecil. (4, 2) dengan k = ½ → (2, 1).</li><li><b>k = 1</b>: tidak berubah.</li></ul>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Menambah, bukan mengali.</b> (2, 1) dengan k = 2 bukan (4, 3).</li><li><b>Hanya satu koordinat dikali.</b> Absis dan ordinat sama-sama dikali k.</li><li><b>k = ½ dikira memperbesar.</b> Mengali dengan ½ sama dengan membagi 2.</li></ul>' }],
    catatan: 'Hubungkan dengan cerita: lampu = pusat, 3 = faktor skala, gunungan = benda, bayangan di kelir = bayangan.' },

  { tipe: 'langkah', id: 'contoh1', waktu: 8, n: 'Nirokke', p: 1, label: 'Contoh', judul: 'Memperbesar segitiga dengan k = 2',
    soal: 'Segitiga ABC dengan A(1, 1), B(3, 1), dan C(1, 2) didilatasi dengan pusat O dan faktor skala 2. Tentukan koordinat bayangannya dan bandingkan panjang AB dengan A′B′.',
    langkah: [['Aturan', 'k = 2: (x, y) → (2x, 2y)'], ['A′', runtut('A(1, 1) → A′(2, 2)')], ['B′', runtut('B(3, 1) → B′(6, 2)')], ['C′', runtut('C(1, 2) → C′(2, 4)')], ['Panjang', 'AB = 3 − 1 = 2, A′B′ = 6 − 2 = 4. A′B′ = 2 × AB.']],
    gambar: k => gbr(2, [[1, 1], [3, 1], [1, 2]], ['A', 'B', 'C'], k >= 4),
    catatan: 'Cukup kalikan titik-titik sudutnya, lalu hubungkan. Tunjukkan garis putus-putus dari O ke setiap titik sudut dan bayangannya. Bentuknya sama, ukurannya 2 kali.' },

  { tipe: 'benar-salah', id: 'bs1', waktu: 4, n: 'Nirokke', p: 1, label: 'Kuis cepat', judul: 'Benar atau salah?',
    pernyataan: [{ t: 'Dilatasi dengan pusat O dan k = 3 mengubah (2, −1) menjadi (6, −3).', j: true, a: 'Kedua koordinat dikali 3.' }, { t: 'Dilatasi dengan k = 2 mengubah (3, 4) menjadi (5, 6).', j: false, a: 'Itu menambah 2. Yang benar (6, 8).' }, { t: 'Dilatasi dengan k = ½ memperkecil bangun.', j: true, a: 'Jarak ke pusat menjadi setengah.' }, { t: 'Titik O tidak berpindah bila didilatasi dengan pusat O.', j: true, a: 'k × 0 = 0: pusat adalah titik tetap.' }],
    catatan: 'Murid menjawab dulu di buku, baru ketuk jawaban.' },

  { tipe: 'penentu', id: 'penentu1', waktu: 5, n: 'Nirokke', p: 1, label: 'Penentu', judul: 'Dilatasi dengan faktor skala positif', tp: ['TP1'], ulang: 'eks1',
    soal: [{ id: 'P-01', tp: 'TP1', soal: 'Bayangan titik (−3, 2) oleh dilatasi dengan pusat O dan faktor skala 2 adalah …', kunci: 0, alasan: '(x, y) → (2x, 2y) = (−6, 4).',
             opsi: [{ t: '(−6, 4)' }, { t: '(−1, 4)', s: 'Itu menambah 2, bukan mengali 2.' }, { t: '(−6, 2)', s: 'Ordinat juga harus dikali 2.' }, { t: '(6, −4)', s: 'Itu faktor skala −2.' }] },
           { id: 'P-02', tp: 'TP1', soal: 'Bayangan titik (8, −4) oleh dilatasi dengan pusat O dan faktor skala ½ adalah …', kunci: 0, alasan: 'Dikali ½ sama dengan dibagi 2: (4, −2).',
             opsi: [{ t: '(4, −2)' }, { t: '(16, −8)', s: 'Itu dikali 2. Faktor skala ½ berarti dibagi 2.' }, { t: '(4, −4)', s: 'Ordinat juga dikali ½.' }, { t: '(−4, 2)', s: 'Itu faktor skala −½.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur1', waktu: 9, n: 'Nirokke', p: 1, label: 'Latihan bertingkat', judul: 'Isi gelasmu dari tempatmu sekarang', durasi: 420, banyak: [2, 2, 1], tag: 'positif', soal: 'Kerjakan soal di tingkatmu. <b>Kalikan kedua koordinat dengan k.</b>', tugas: JALUR_TUGAS, catatan: '7 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket1', waktu: 5, n: 'Tiket', p: 1, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP1', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'Bayangan (3, −2) oleh dilatasi pusat O, k = 3?', j: '(9, −6)' }, { t: 'Bayangan (−6, 4) oleh dilatasi pusat O, k = ½?', j: '(−3, 2)' }, { t: 'A(2, 5) didilatasi dengan pusat O menjadi A′(6, 15). Faktor skalanya?', j: '3' }], catatan: TIKET_CAT },

  /* ===== PERTEMUAN 2: FAKTOR SKALA NEGATIF, SIFAT, PANJANG DAN LUAS ===== */
  { tipe: 'ingat', id: 'ingat2', waktu: 5, n: 'Ingat', p: 2, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP1'],
    soal: [{ t: 'Bayangan (4, −1) oleh dilatasi pusat O, k = 2?', j: '(8, −2)' }, { t: 'Bayangan (−10, 6) oleh dilatasi pusat O, k = ½?', j: '(−5, 3)' }, { t: '(2, 3) menjadi (8, 12). Faktor skalanya?', j: '4' }, { t: 'Soal lama: bayangan (3, 1) oleh rotasi 90° berlawanan arah jarum jam, pusat O?', j: '(−1, 3)' }],
    catatan: 'Nomor 4 mengingatkan bahwa rotasi tidak mengubah ukuran, sedangkan dilatasi mengubahnya.' },

  { tipe: 'skala', id: 'eks2', waktu: 12, n: 'Niteni', p: 2, label: 'Eksplorasi', judul: 'Faktor skala negatif, panjang, dan luas',
    soal: [{ n: 'k = −1', k: -1, titik: [[3, 2]], nama: ['P'], R: [-6, 6, -6, 6], gerak: true, tebak: true, rumus: true, t: 'Faktor skala <b>k = −1</b>. Bayangan berada di seberang O. Tebak dulu, cek, lalu geser P. Hasil ini sama dengan transformasi apa yang sudah kamu pelajari?', a: 'Sama jauh di seberang O: sama dengan rotasi 180° atau refleksi terhadap titik asal.' },
           { n: 'k = −2', k: -2, titik: [[2, 1]], nama: ['P'], R: [-6, 6, -6, 6], gerak: true, tebak: true, rumus: true, t: 'Faktor skala <b>k = −2</b>. Di sisi mana bayangannya, dan seberapa jauh dari O? Tebak dulu.', a: 'Di seberang O, dua kali lebih jauh. Kedua koordinat dikali −2.' },
           { n: 'Luas segitiga', k: 2, titik: [[1, 1], [3, 1], [1, 3]], nama: ['A', 'B', 'C'], R: [-6, 6, -6, 6], t: 'Segitiga ABC didilatasi dengan k = 2. Hitung luas ABC dengan petak. Perkirakan dulu: luas bayangannya 2 kali atau berapa kali?', a: 'Luas ABC = ½ × 2 × 2 = 2 satuan luas. Luas A′B′C′ = ½ × 4 × 4 = 8, yaitu 4 kali. Panjang dikali k, luas dikali k².' }],
    catatan: 'Soal 1 menghubungkan dengan rotasi 180°. Soal 3: minta murid menghitung petak di dalam kedua segitiga sebelum tombol ditekan. Banyak murid menebak "2 kali"; biarkan, lalu buktikan dengan petak.' },

  { tipe: 'konsep', id: 'konsep2', waktu: 6, n: 'Niteni', p: 2, label: 'Konsep', judul: 'Faktor skala negatif dan sifat dilatasi',
    tab: [{ n: 'k negatif', h: '<p class="formula">(x, y) → (kx, ky), k &lt; 0</p><p>Bayangan berada di seberang pusat dan terbalik. Contoh k = −2: (2, 1) → (−4, −2).</p>' },
          { n: 'Sifat', h: '<ul><li>Bentuk bangun tetap; ukurannya berubah bila k ≠ 1 dan k ≠ −1.</li><li>Panjang sisi bayangan = |k| × panjang sisi asal.</li><li>Luas bayangan = k² × luas asal.</li><li>Pusat dilatasi tidak berpindah.</li></ul>' },
          { n: 'Ringkasan', h: RINGKAS },
          { n: 'Mencari k', h: '<p class="formula">k = x′ : x = y′ : y</p><p>Contoh: (2, −3) → (−6, 9). k = −6 : 2 = −3. Cek: 9 : (−3) = −3.</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Luas dikali k.</b> Luas dikali k²: k = 3 membuat luas 9 kali.</li><li><b>Tanda negatif dilupakan.</b> k negatif membuat bayangan di seberang pusat.</li><li><b>Mencari k dengan mengurangkan.</b> Faktor skala adalah hasil bagi, bukan selisih.</li></ul>' }],
    catatan: 'Ringkasan ini boleh disalin ke buku di samping kartu aturan refleksi dan rotasi.' },

  { tipe: 'langkah', id: 'contoh2', waktu: 8, n: 'Nirokke', p: 2, label: 'Contoh', judul: 'Dilatasi segitiga dengan k = −½',
    soal: 'Segitiga PQR dengan P(2, 2), Q(4, 2), dan R(2, 4) didilatasi dengan pusat O dan faktor skala −½. Tentukan koordinat bayangannya dan bandingkan ukurannya.',
    langkah: [['Aturan', 'k = −½: (x, y) → (−½x, −½y)'], ['P′', runtut('P(2, 2) → P′(−1, −1)')], ['Q′', runtut('Q(4, 2) → Q′(−2, −1)')], ['R′', runtut('R(2, 4) → R′(−1, −2)')], ['Ukuran', 'PQ = 2, P′Q′ = 1: setengahnya. Bayangan kecil dan terbalik di seberang O.']],
    gambar: k => gbr(-0.5, [[2, 2], [4, 2], [2, 4]], ['P', 'Q', 'R'], k >= 4),
    catatan: 'Hitung pelan: bagi 2, lalu ganti tanda. Segitiga di kuadran I berpindah ke kuadran III dan menjadi lebih kecil.' },

  { tipe: 'lengkapi', id: 'lengkapi2', waktu: 7, n: 'Nirokke', p: 2, label: 'Lengkapi langkah', judul: 'Bantuannya makin sedikit. Langkahmu makin banyak.',
    tahap: [{ n: 'Tinggal satu', kosong: 1, soal: 'Tentukan bayangan B(−3, 5) oleh dilatasi dengan pusat O dan k = 3.', baris: [['(x, y) → (3x, 3y)', 'aturan'], ['3 × (−3) = −9, 3 × 5 = 15', 'kalikan'], ['B′(−9, 15)', 'tulis bayangan']], tanya: 'berapa kali jarak B′ ke O dibanding jarak B ke O?' },
            { n: 'Tinggal dua', kosong: 2, soal: 'Tentukan bayangan C(6, −4) oleh dilatasi dengan pusat O dan k = −½.', baris: [['(x, y) → (−½x, −½y)', 'aturan'], ['−½ × 6 = −3, −½ × (−4) = 2', 'kalikan'], ['C′(−3, 2)', 'tulis bayangan']], tanya: 'apa jadinya bila tanda negatif dilupakan?' },
            { n: 'Sendiri', kosong: 3, soal: 'Titik D(4, −2) didilatasi dengan pusat O dan bayangannya D′(−12, 6). Tentukan faktor skalanya.', baris: [['k = x′ : x', 'rumus'], ['k = −12 : 4 = −3', 'hitung'], ['cek: 6 : (−2) = −3', 'periksa ordinat']], tanya: 'di sisi mana D′ terhadap O, dan mengapa?' }],
    catatan: 'Tahap 3 membalik arah soal: dari titik dan bayangan ke faktor skala. D′ di seberang O karena k negatif.' },

  { tipe: 'penentu', id: 'penentu2', waktu: 5, n: 'Nirokke', p: 2, label: 'Penentu', judul: 'Luas dan mencari faktor skala', tp: ['TP2', 'TP3'], ulang: 'eks2',
    soal: [{ id: 'P-03', tp: 'TP2', soal: 'Segitiga dengan luas 5 cm² didilatasi dengan faktor skala 3. Luas bayangannya adalah …', kunci: 0, alasan: 'Luas dikali k² = 9: 5 × 9 = 45 cm².',
             opsi: [{ t: '45 cm²' }, { t: '15 cm²', s: 'Luas dikali k², bukan k.' }, { t: '8 cm²', s: 'Dilatasi mengali, bukan menambah.' }, { t: '5 cm²', s: 'Dilatasi dengan k = 3 mengubah ukuran.' }] },
           { id: 'P-04', tp: 'TP3', soal: 'Titik (−2, 6) didilatasi dengan pusat O dan bayangannya (1, −3). Faktor skalanya adalah …', kunci: 0, alasan: 'k = 1 : (−2) = −½. Cek: −3 : 6 = −½.',
             opsi: [{ t: '−½' }, { t: '½', s: 'Bayangan di seberang pusat, jadi k negatif.' }, { t: '−2', s: 'Itu kebalikannya: −2 × (−2) = 4, bukan 1.' }, { t: '3', s: 'Itu selisih absis, bukan hasil bagi.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur2', waktu: 6, n: 'Nirokke', p: 2, label: 'Latihan bertingkat', judul: 'Lanjutkan isi gelasmu', durasi: 300, banyak: [2, 2, 1], tag: 'lanjut', soal: 'Kerjakan soal di tingkatmu. <b>Perhatikan tanda k, lalu kalikan.</b>', tugas: JALUR_TUGAS, catatan: '5 menit kerja, 1 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'juara', id: 'juara', waktu: 6, n: 'Nambahi', p: 2, label: 'Soal juara', judul: 'Pilih satu soal, pikirkan sampai tuntas', durasi: 300,
    aturan: 'Lima menit. Tiga menit pertama tanpa petunjuk. Tulis yang sudah dicoba, termasuk yang gagal.',
    soal: [{ id: 'J-01', tp: 'TP1', judul: 'Memperbesar jadwal piket', t: 'Kertas jadwal piket digambar sebagai persegi panjang A(0, 0), B(4, 0), C(4, 3), D(0, 3), lalu diperbesar dengan pusat O dan faktor skala 2.<br><br><b>a.</b> Tentukan koordinat bayangannya.<br><b>b.</b> Bandingkan keliling dan luas sebelum dan sesudah diperbesar.', petunjuk: ['Kalikan setiap koordinat dengan 2.', 'Keliling memakai panjang sisi; luas memakai panjang kali lebar.'],
             jawab: '<b>a.</b> A′(0, 0), B′(8, 0), C′(8, 6), D′(0, 6). <b>b.</b> Keliling 14 menjadi 28 (2 kali). Luas 12 menjadi 48 (4 kali).' },
           { id: 'J-02', tp: 'TP2', judul: 'Gunungan dan kelir', t: 'Gunungan setinggi 30 cm dipegang 1 m dari lampu blencong. Kelir berada 3 m dari lampu.<br><br><b>a.</b> Berapa tinggi bayangannya?<br><b>b.</b> Dalang ingin bayangan setinggi 150 cm dengan kelir tetap 3 m dari lampu. Berapa jauh gunungan dari lampu?', petunjuk: ['Faktor skala = jarak kelir : jarak gunungan.', 'Pada b, faktor skala = 150 : 30.'],
             jawab: '<b>a.</b> k = 3 : 1 = 3, tinggi bayangan 3 × 30 = 90 cm. <b>b.</b> k = 150 : 30 = 5, jadi jarak gunungan = 3 m : 5 = 0,6 m.' },
           { id: 'J-03', tp: 'TP3', judul: 'Pusat bukan O', t: 'Titik P(5, 3) didilatasi dengan pusat (1, 1) dan faktor skala 2.<br><br><b>a.</b> Tentukan P′.<br><b>b.</b> Titik Q(4, −2) didilatasi dengan pusat (2, 1) dan faktor skala −1. Tentukan Q′.', petunjuk: ['Dari pusat (1, 1), P berjarak 4 ke kanan dan 2 ke atas. Kalikan jarak itu dengan 2.', 'Pada b, Q′ berada di seberang pusat dengan jarak yang sama.'],
             jawab: '<b>a.</b> P′ = (1 + 2 × 4, 1 + 2 × 2) = (9, 5). <b>b.</b> Dari pusat, Q berjarak (2, −3); dikali −1 menjadi (−2, 3); Q′ = (2 − 2, 1 + 3) = (0, 4).' }],
    catatan: 'J-03 adalah pengayaan pusat selain O. Slide Tambahan "Pengayaan: pusat bukan O" bisa dipakai untuk membahasnya. Soal yang tidak terpakai menjadi tugas asrama.' },

  { tipe: 'karya', id: 'karya', waktu: 7, n: 'Nambahi', p: 2, label: 'Karya', judul: 'Pilih bentuk karyamu', durasi: 300,
    soal: 'Tunjukkan pemahamanmu dengan cara yang paling kamu sukai. Kelompok 3 atau 4 santri, cukup setengah halaman buku.',
    pilihan: [
      { t: '<b>Segitiga dan bayangannya</b> oleh dilatasi berpusat di O dengan faktor skala 2.', c: 'A(1, 1), B(3, 1), C(1, 2) menjadi A′(2, 2), B′(6, 2), C′(2, 4).' },
      { t: '<b>Satu soal</b> mencari faktor skala yang jawabannya −2, lengkap dengan kuncinya.', c: 'P(2, −3) bayangannya P′(−4, 6). Kunci: −4 : 2 = −2 dan 6 : (−3) = −2.' },
      { t: 'Jelaskan <b>mengapa luasnya menjadi 9 kali</b> bila faktor skalanya 3.', c: 'Panjang dan lebarnya masing-masing menjadi 3 kali, jadi luasnya 3 × 3 = 9 kali.' }],
    catatan: 'Nambahi dan diferensiasi produk: kelompok memilih menggambar, menulis, atau berbicara. Kriterianya sama untuk ketiganya: benar, jelas, ada alasan. 5 menit bekerja, 2 menit bertukar karya dengan kelompok sebelah; yang memilih berbicara menyampaikannya saat bertukar. Ketuk Contoh hanya bila kelompok buntu. Karya yang belum selesai diteruskan di asrama.' },

  { tipe: 'refleksi', id: 'refleksi', waktu: 3, n: 'Tutup', p: 2, label: 'Refleksi', judul: 'Sekarang, seberapa penuh gelasmu?',
    tujuan: [{ t: 'Aku bisa menentukan bayangan dilatasi dengan pusat O dan faktor skala positif.', ulang: 'eks1' }, { t: 'Aku bisa memakai faktor skala negatif dan menjelaskan perubahan panjang dan luas.', ulang: 'eks2' }, { t: 'Aku bisa menentukan faktor skala bila titik dan bayangannya diketahui.', ulang: 'penentu2' }],
    tiket: 'Jelaskan kepada temanmu: <b>apa beda dilatasi dengan k = 2 dan dengan k = −2?</b>',
    contoh: 'Keduanya membuat jarak ke pusat dua kali lipat. Dengan k = 2 bayangan sepihak dengan benda; dengan k = −2 bayangan berada di seberang pusat dan terbalik.',
    catatan: 'Penilaian diri 1 menit, penjelasan berpasangan 2 menit.' },

  { tipe: 'ingat', id: 'tiket2', waktu: 4, n: 'Tutup', p: 2, label: 'Tiket keluar', judul: 'Tiga soal penutup', hitung: true, tp: 'TP2', durasi: 180, ajakan: 'Kerjakan sendiri di selembar kertas. Hasilnya menentukan bagian yang diulang sebelum materi berikutnya.',
    soal: [{ t: 'Bayangan (−3, 4) oleh dilatasi pusat O, k = −2?', j: '(6, −8)' }, { t: 'Persegi panjang dengan luas 6 cm² didilatasi dengan k = 2. Luas bayangannya?', j: '24 cm²' }, { t: '(6, −9) menjadi (2, −3). Faktor skalanya?', j: '1/3' }],
    catatan: TIKET_CAT },

  { tipe: 'rekap', waktu: 1, n: 'Tutup', p: 2, label: 'Rekap', judul: 'Hasil belajarmu di materi ini', catatan: 'Tutup dengan rekap. Tandai "Materi ini sudah selesai" saat mengakhiri pertemuan.' },

  /* ===== TAMBAHAN ===== */
  { tipe: 'benar-salah', id: 'bs2', waktu: 0, n: 'Tambahan', p: 0, label: 'Kuis cepat', judul: 'Benar atau salah?',
    pernyataan: [{ t: 'Dilatasi dengan k = −1 sama dengan rotasi 180° dengan pusat O.', j: true, a: 'Keduanya (x, y) → (−x, −y).' }, { t: 'Segitiga dengan luas 4 cm² didilatasi dengan k = 3. Luas bayangannya 12 cm².', j: false, a: 'Luas dikali k² = 9, jadi 36 cm².' }, { t: 'Dilatasi tidak mengubah bentuk bangun.', j: true, a: 'Sudut-sudutnya tetap; hanya ukurannya yang berubah.' }, { t: 'Dilatasi dengan k = −2 menghasilkan bayangan yang lebih kecil.', j: false, a: 'Panjangnya dikali |−2| = 2, jadi lebih besar dan terbalik.' }],
    catatan: 'Murid menjawab dulu di buku, baru ketuk jawaban.' },

  { tipe: 'skala', id: 'pengayaan', waktu: 0, n: 'Tambahan', p: 0, label: 'Pengayaan', judul: 'Pengayaan: pusat bukan O',
    soal: [{ n: 'Pusat (1, 1), k = 2', k: 2, pusat: [1, 1], titik: [[3, 2]], nama: ['P'], R: [-6, 6, -6, 6], gerak: true, tebak: true, rumus: true, t: 'Pusatnya titik emas (1, 1). Dilatasi P dengan k = 2. Hitung dulu letak P dari pusat, lalu tebak.', a: 'Dari pusat, P berjarak (2, 1). Dikali 2 menjadi (4, 2), jadi P′ = (1 + 4, 1 + 2).' },
           { n: 'Pusat (2, 1), k = −1', k: -1, pusat: [2, 1], titik: [[4, -2]], nama: ['P'], R: [-6, 6, -6, 6], gerak: true, tebak: true, rumus: true, t: 'Pusatnya (2, 1) dan k = −1. Bayangan berada di seberang pusat dengan jarak yang sama.', a: 'Dengan k = −1, pusat tepat di tengah P dan P′.' }],
    catatan: 'Pengayaan untuk murid yang sudah mahir, atau pembahasan soal juara J-03. Aturan umum pusat (a, b): (x, y) → (a + k(x − a), b + k(y − b)).' },
  { tipe: 'kuis', id: 'kuis', waktu: 0, n: 'Tambahan', p: 0, label: 'Kuis', judul: 'Cek pemahamanmu', jumlah: { 1: 2, 2: 2, 3: 1 }, catatan: 'Lima soal acak dari seluruh materi, jadi dipakai sesudah pertemuan 2.' },
  { tipe: 'latihan', id: 'latihan', waktu: 0, n: 'Tambahan', p: 0, label: 'Latihan tambahan', judul: 'Soal selalu baru', levelNama: ['Satu langkah', 'Dua langkah', 'Bernalar'], catatan: 'Soal dibuat acak dengan angka berbeda dari seluruh materi.' }
];

/* BANK SOAL. tag: positif (faktor skala positif), lanjut (faktor skala negatif, luas, dilatasi berurutan). Bentuk butirnya dijelaskan di plsv/isi.js. */
const N3 = [-3, -2, -1, 1, 2, 3], GENAP = [-6, -4, -2, 2, 4, 6];
/* Membuat ulang soal bila jawaban dan pengecohnya ada yang sama. */
const beda = (o, ulang) => new Set([o.jawab, ...o.salah.map(s => s[0])]).size === o.salah.length + 1 ? o : ulang();
const BANK = [
  { id: 'L1-G1', tag: 'positif', level: 1, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan absis bayangan dilatasi dengan faktor skala bulat positif', gen() { const x = P(N3), y = P(N3), k = P([2, 3]);
    return beda({ soal: `Titik A${ko(x, y)} didilatasi dengan pusat O dan faktor skala ${k}. Absis bayangannya adalah …`, jawab: k * x, label: 'absis A′', salah: [[x + k, 'Dilatasi mengali koordinat, bukan menambah.'], [x, 'Itu absis asal; kalikan dengan k.'], [k * y, 'Itu ordinat bayangan.']], petunjuk: [`k = ${k}: (x, y) → (${k}x, ${k}y).`, `Absis bayangan = ${k} × (${tanda(x)}).`], langkah: [`A${ko(x, y)} → A′${ko(k * x, k * y)}`, `Absis A′ = ${tanda(k * x)}`] }, () => this.gen()); } },
  { id: 'L1-G2', tag: 'positif', level: 1, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan ordinat bayangan dilatasi dengan faktor skala ½', gen() { const x = P(GENAP), y = P(GENAP);
    return beda({ soal: `Titik B${ko(x, y)} didilatasi dengan pusat O dan faktor skala ½. Ordinat bayangannya adalah …`, jawab: y / 2, label: 'ordinat B′', salah: [[2 * y, 'Faktor skala ½ memperkecil: dibagi 2, bukan dikali 2.'], [y, 'Itu ordinat asal.'], [x / 2, 'Itu absis bayangan.']], petunjuk: ['k = ½: (x, y) → (½x, ½y).', `Ordinat bayangan = ${tanda(y)} : 2.`], langkah: [`B${ko(x, y)} → B′${ko(x / 2, y / 2)}`, `Ordinat B′ = ${tanda(y / 2)}`] }, () => this.gen()); } },
  { id: 'L2-G1', tag: 'positif', level: 2, tp: 'TP3', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan faktor skala positif dari titik dan bayangannya', gen() { const x = P(N3), y = P(N3), k = P([2, 3, 4]);
    return beda({ soal: `Titik C${ko(x, y)} didilatasi dengan pusat O dan bayangannya C′${ko(k * x, k * y)}. Faktor skalanya adalah …`, jawab: k, label: 'k', salah: [[k * x - x, 'Itu selisih absis. Faktor skala adalah hasil bagi.'], [k * x, 'Itu absis bayangan, bukan faktor skala.'], [-k, 'Bayangan sepihak dengan benda, jadi k positif.']], petunjuk: ['k = absis bayangan : absis asal.', `k = ${tanda(k * x)} : ${tanda(x)}.`], langkah: [`k = ${tanda(k * x)} : ${tanda(x)} = ${k}`, `Cek: ${tanda(k * y)} : ${tanda(y)} = ${k}`] }, () => this.gen()); } },
  { id: 'L2-G2', tag: 'positif', level: 2, tp: 'TP3', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan titik asal dari bayangan dilatasi', gen() { const x = P(N3), y = P(N3), k = P([2, 3]);
    return beda({ soal: `Titik D didilatasi dengan pusat O dan faktor skala ${k}, bayangannya D′${ko(k * x, k * y)}. Absis titik D adalah …`, jawab: x, label: 'absis D', salah: [[k * k * x, `Itu bila dikali ${k} lagi. Untuk kembali, bagi dengan ${k}.`], [k * x, 'Itu absis D′.'], [y, 'Itu ordinat D.']], petunjuk: [`D′ = ${k} × D, jadi D = D′ : ${k}.`, `Absis D = ${tanda(k * x)} : ${k}.`], langkah: [`D = D′ : ${k} = ${ko(x, y)}`, `Absis D = ${tanda(x)}`] }, () => this.gen()); } },
  { id: 'L3-G1', tag: 'positif', level: 3, tp: 'TP3', kognitif: 'C4', tipe: 'gen', indikator: 'Menentukan panjang ruas garis hasil dilatasi', gen() { const a = R(1, 3), b = R(a + 1, a + 3), k = P([2, 3]), d = b - a;
    return beda({ soal: `Ruas garis AB dengan A(${a}, 0) dan B(${b}, 0) didilatasi dengan pusat O dan faktor skala ${k}. Panjang A′B′ adalah … satuan.`, jawab: k * d, label: 'panjang A′B′', salah: [[d, 'Itu panjang AB. Panjang bayangan dikali k.'], [d + k, 'Panjang dikali k, bukan ditambah k.'], [k * k * d, 'k² dipakai untuk luas, bukan panjang.']], petunjuk: [`Panjang AB = ${b} − ${a} = ${d}.`, 'Panjang bayangan = k × panjang asal.'], langkah: [`A′(${k * a}, 0), B′(${k * b}, 0)`, `A′B′ = ${k * b} − ${k * a} = ${k * d}`] }, () => this.gen()); } },

  { id: 'L1-G3', tag: 'lanjut', level: 1, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan ordinat bayangan dilatasi dengan faktor skala negatif', gen() { const x = P(N3), y = P(N3), k = P([-1, -2, -3]);
    return beda({ soal: `Titik E${ko(x, y)} didilatasi dengan pusat O dan faktor skala ${tanda(k)}. Ordinat bayangannya adalah …`, jawab: k * y, label: 'ordinat E′', salah: [[-k * y, 'k negatif: tanda koordinat ikut berganti.'], [y + k, 'Dilatasi mengali, bukan menambah.'], [k * x, 'Itu absis bayangan.']], petunjuk: [`(x, y) → (${tanda(k)}x, ${tanda(k)}y).`, `Ordinat bayangan = ${tanda(k)} × (${tanda(y)}).`], langkah: [`E${ko(x, y)} → E′${ko(k * x, k * y)}`, `Ordinat E′ = ${tanda(k * y)}`] }, () => this.gen()); } },
  { id: 'L1-G4', tag: 'lanjut', level: 1, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan luas bangun hasil dilatasi', gen() { const L0 = R(2, 9), k = P([2, 3]);
    return beda({ soal: `Sebuah segitiga dengan luas ${L0} satuan luas didilatasi dengan faktor skala ${k}. Luas bayangannya adalah … satuan luas.`, jawab: L0 * k * k, label: 'luas', salah: [[L0 * k, 'Luas dikali k², bukan k.'], [L0 + k * k, 'Luas dikali, bukan ditambah.'], [L0, 'Dilatasi dengan k ≠ 1 mengubah luas.']], petunjuk: ['Panjang dikali k, luas dikali k².', `k² = ${k * k}.`], langkah: [`k² = ${k}² = ${k * k}`, `Luas = ${L0} × ${k * k} = ${L0 * k * k}`] }, () => this.gen()); } },
  { id: 'L2-G3', tag: 'lanjut', level: 2, tp: 'TP3', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan faktor skala negatif dari titik dan bayangannya', gen() { const x = P(N3), y = P(N3), k = P([-1, -2, -3]);
    return beda({ soal: `Titik F${ko(x, y)} didilatasi dengan pusat O dan bayangannya F′${ko(k * x, k * y)}. Faktor skalanya adalah …`, jawab: k, label: 'k', salah: [[-k, 'Bayangan di seberang pusat, jadi k negatif.'], [k * x, 'Itu absis bayangan, bukan faktor skala.'], [k * x - x, 'Itu selisih absis. Faktor skala adalah hasil bagi.']], petunjuk: ['k = absis bayangan : absis asal.', `k = ${tanda(k * x)} : ${tanda(x)}.`], langkah: [`k = ${tanda(k * x)} : ${tanda(x)} = ${tanda(k)}`, `Cek: ${tanda(k * y)} : ${tanda(y)} = ${tanda(k)}`] }, () => this.gen()); } },
  { id: 'L2-G4', tag: 'lanjut', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan absis bayangan dilatasi dengan faktor skala −½', gen() { const x = P(GENAP), y = P(GENAP);
    return beda({ soal: `Titik G${ko(x, y)} didilatasi dengan pusat O dan faktor skala −½. Absis bayangannya adalah …`, jawab: -x / 2, label: 'absis G′', salah: [[x / 2, 'k negatif: tanda koordinat ikut berganti.'], [-2 * x, 'Faktor skala −½ memperkecil: dibagi 2, bukan dikali 2.'], [-y / 2, 'Itu ordinat bayangan.']], petunjuk: ['k = −½: bagi 2, lalu ganti tanda.', `Absis bayangan = −(${tanda(x)} : 2).`], langkah: [`G${ko(x, y)} → G′${ko(-x / 2, -y / 2)}`, `Absis G′ = ${tanda(-x / 2)}`] }, () => this.gen()); } },
  { id: 'L3-G2', tag: 'lanjut', level: 3, tp: 'TP3', kognitif: 'C4', tipe: 'gen', indikator: 'Menentukan bayangan dua dilatasi berurutan dengan pusat O', gen() { const x = P(N3), y = P(N3), k1 = P([2, -2, 3]), k2 = P([2, -1, -2]), k = k1 * k2;
    return beda({ soal: `Titik H${ko(x, y)} didilatasi dengan pusat O dan faktor skala ${tanda(k1)}, lalu hasilnya didilatasi lagi dengan pusat O dan faktor skala ${tanda(k2)}. Absis bayangan akhirnya adalah …`, jawab: k * x, label: 'absis H″', salah: [[(k1 + k2) * x, 'Faktor skala dua dilatasi berurutan dikalikan, bukan dijumlahkan.'], [k1 * x, 'Itu absis setelah dilatasi pertama saja.'], [-k * x, `Periksa tanda: ${tanda(k1)} × ${tanda(k2)} = ${tanda(k)}.`]], petunjuk: [`Dilatasi pertama: H′${ko(k1 * x, k1 * y)}.`, `Dua dilatasi berurutan sama dengan satu dilatasi berfaktor ${tanda(k1)} × ${tanda(k2)}.`], langkah: [`H${ko(x, y)} → H′${ko(k1 * x, k1 * y)}`, `H′ → H″${ko(k * x, k * y)}`, `Absis H″ = ${tanda(k * x)}`] }, () => this.gen()); } },

  { id: 'L1-01', level: 1, tp: 'TP1', kognitif: 'C3', tipe: 'pg', indikator: 'Menentukan bayangan dilatasi dengan faktor skala positif', soal: 'Bayangan titik A(2, −3) oleh dilatasi dengan pusat O dan faktor skala 3 adalah …', opsi: ['(6, −9)', '(5, 0)', '(6, −3)', '(−6, 9)'], kunci: 0, pembahasan: '(x, y) → (3x, 3y) = (6, −9).' },
  { id: 'L1-02', level: 1, tp: 'TP1', kognitif: 'C2', tipe: 'bs', indikator: 'Memahami arti faktor skala', soal: 'Dilatasi dengan faktor skala ½ memperbesar bangun.', kunci: false, pembahasan: 'Faktor skala antara 0 dan 1 memperkecil bangun; jaraknya ke pusat menjadi setengah.' },
  { id: 'L1-03', level: 1, tp: 'TP1', kognitif: 'C1', tipe: 'pg', indikator: 'Mengenali aturan dilatasi dengan pusat O', soal: 'Dilatasi dengan pusat O dan faktor skala k mengubah titik (x, y) menjadi …', opsi: ['(kx, ky)', '(x + k, y + k)', '(kx, y)', '(x, ky)'], kunci: 0, pembahasan: 'Kedua koordinat dikali k.' },
  { id: 'L2-01', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'pg', indikator: 'Menentukan bayangan dilatasi dengan faktor skala negatif', soal: 'Bayangan titik P(4, −6) oleh dilatasi dengan pusat O dan faktor skala −½ adalah …', opsi: ['(−2, 3)', '(2, −3)', '(−8, 12)', '(8, −12)'], kunci: 0, pembahasan: 'Bagi 2, lalu ganti tanda: (−2, 3).' },
  { id: 'L2-02', level: 2, tp: 'TP2', kognitif: 'C2', tipe: 'bs', indikator: 'Memahami sifat dilatasi', soal: 'Dilatasi tidak mengubah bentuk bangun, tetapi dapat mengubah ukurannya.', kunci: true, pembahasan: 'Sudut-sudutnya tetap; panjang sisinya dikali |k|.' },
  { id: 'L2-03', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'pg', indikator: 'Menentukan luas bangun hasil dilatasi', soal: 'Persegi bersisi 3 cm didilatasi dengan faktor skala 2. Luas bayangannya adalah …', opsi: ['36 cm²', '18 cm²', '12 cm²', '9 cm²'], kunci: 0, pembahasan: 'Sisi bayangan 6 cm, luasnya 36 cm². Atau 9 × 2² = 36.' },
  { id: 'L3-01', level: 3, tp: 'TP3', kognitif: 'C4', tipe: 'pg', indikator: 'Menentukan faktor skala dari titik dan bayangannya', soal: 'Titik A(3, −1) didilatasi dengan pusat O dan bayangannya A′(−6, 2). Faktor skalanya adalah …', opsi: ['−2', '2', '−½', '½'], kunci: 0, pembahasan: 'k = −6 : 3 = −2. Cek: 2 : (−1) = −2.' },
  { id: 'L3-02', level: 3, tp: 'TP3', kognitif: 'C3', tipe: 'pg', indikator: 'Menerapkan dilatasi pada masalah sehari-hari', soal: 'Foto berukuran 4 cm × 6 cm diperbesar dengan faktor skala 3. Ukuran hasilnya adalah …', opsi: ['12 cm × 18 cm', '7 cm × 9 cm', '12 cm × 6 cm', '36 cm × 54 cm'], kunci: 0, pembahasan: 'Panjang dan lebar sama-sama dikali 3.' }
];
