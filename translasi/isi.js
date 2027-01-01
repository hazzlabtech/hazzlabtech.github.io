/* @file: translasi/isi.js. Seluruh isi materi ini. Mesinnya ada di folder mesin/. */
"use strict";
/* =====================================================================
   ===================  EDIT KONTEN DI SINI  ============================
   Teks boleh memakai HTML sederhana: <b>, <i>, <br>, <sup>, <sub>.
   Isi: Transformasi Geometri: Translasi (Matematika, Kelas IX).
   WAKTU: jumlah semua nilai "waktu" (menit) pada SLIDES harus sama dengan
   CONFIG.pertemuan x CONFIG.jp x CONFIG.menitJP. Jika berbeda, jam di atas layar dan Panel guru
   (tab Rencana waktu) memberi peringatan.
   Koordinat denah madrasah pada slide adalah ILUSTRASI, bukan ukuran sebenarnya.
   ===================================================================== */
const CONFIG = {
  judul: 'Translasi (Pergeseran)', mapel: 'Matematika', kelas: 'IX', fase: 'D',
  guru: 'Pak Hazz', sekolah: 'MTs An-Nawawi 01 Berjan', jenjang: 'mts', model: 'discovery',          // 'sd' | 'mts' | 'sma' mengubah warna dan sudut
  id: 'translasi', singkat: 'Translasi', pertemuan: 2, jp: 2, menitJP: 35,   // 2 pertemuan x 2 JP x 35 menit = 140 menit (jam pelajaran madrasah 07.20 sampai 07.55)
  tp: { TP1: 'Menentukan koordinat bayangan titik hasil translasi T(a, b) pada bidang Kartesius.', TP2: 'Menentukan bayangan garis dan bangun datar hasil translasi serta menjelaskan sifatnya.', TP3: 'Menyelesaikan masalah kontekstual yang berkaitan dengan translasi.' },
  kbc: { cinta: ['Cinta Diri dan Sesama Manusia', 'Cinta Lingkungan'], dpl: ['Kolaborasi', 'Penalaran kritis'],
    integrasi: 'Memindahkan lemari bersama melatih gotong royong, dan menata kelas agar rapi dan nyaman adalah bentuk cinta pada lingkungan madrasah.',
    nilai: { t: 'Apa yang bisa kamu lakukan bersama teman agar kelas tetap rapi dan nyaman dipakai?', contoh: 'Membagi tugas merapikan meja dan lemari, lalu mengembalikan barang ke tempatnya setelah dipakai.' } }
};

/* ---- LKPD (dicetak dari Panel guru). Nama sekolah, kelas, dan mapel diambil dari CONFIG. ----
   soal[]: judul, teks[] (paragraf), bidang {nama:[…], titik:[[x,y],…]} bila perlu bidang berpetak,
   akhir (teks di bawah bidang), baris (banyak garis jawaban) dipakai untuk cetak.
   buku[] = kerangka yang disalin murid ke buku tugas, tips = petunjuk di layar, cocok = jawaban yang boleh
   dibuka untuk dicocokkan bersama. kunci hanya tampil di catatan guru. */
const LKPD = {
  judul: 'LKPD: Translasi (Pergeseran)',
  soal: [
    { judul: 'Gambar bayangannya', teks: ['Segitiga DEF ditranslasi oleh T(8, −4). Gambar segitiga D′E′F′ pada bidang berikut.'],
      buku: ['1. T(8, −4)', 'D(−6, 1) → D′( … , … )', 'E(−3, 1) → E′( … , … )', 'F(−6, 5) → F′( … , … )', 'Gambar:'],
      tips: 'Sumbu x dari −7 sampai 6 dan sumbu y dari −4 sampai 6. 1 satuan = 1 cm (buku kotak-kotak: 1 petak).',
      cocok: 'D′(2, −3), E′(5, −3), F′(2, 1)',
      bidang: { nama: ['D', 'E', 'F'], titik: [[-6, 1], [-3, 1], [-6, 5]] }, akhir: 'D′( …… , …… ) &nbsp;&nbsp; E′( …… , …… ) &nbsp;&nbsp; F′( …… , …… )' },
    { judul: 'Memindahkan tenda', teks: ['Pada denah (ilustrasi), meja pendaftaran dipindah dari M(−4, −3) ke N(2, 1). Tenda di K(−1, 2) harus dipindah dengan translasi yang sama. Satu satuan mewakili 5 meter.',
      'a. Tentukan translasinya. &nbsp; b. Di mana posisi baru tenda? &nbsp; c. Jika tenda dibawa mendatar dulu lalu tegak, berapa meter jaraknya?'], baris: 4,
      buku: ['2. M(−4, −3) → N(2, 1); K(−1, 2); 1 satuan = 5 m', 'a. T = …', 'b. K′ = …', 'c. Jarak = …'] },
    { judul: 'Tiket keluar', teks: ['Mengapa segitiga yang ditranslasi tidak berubah bentuk dan ukurannya?'], baris: 3,
      buku: ['3. Bentuk dan ukuran tetap karena …'], tips: 'Dikerjakan saat refleksi.' }
  ],
  rubrik: [   // [soal, skor 3, skor 2, skor 1]
    ['Soal 1', 'Ketiga koordinat dan gambar benar', 'Ada satu kekeliruan', 'Dua kekeliruan atau lebih'],
    ['Soal 2', 'Bagian a, b, c benar disertai cara', 'Dua bagian benar, atau semua benar tanpa cara', 'Satu bagian benar'],
    ['Soal 3', 'Semua titik bergeser sama jauh dan searah, sehingga panjang sisi dan sudut tetap', 'Menyebut geseran sama, belum mengaitkan dengan bentuk', 'Hanya menyatakan bentuknya tetap']
  ],
  kunci: '1) D′(2, −3), E′(5, −3), F′(2, 1). 2a) T(6, 4). 2b) K′(5, 6). 2c) (6 + 4) × 5 = 50 meter.'
};

const A0 = [-3, 2], SEG = [[1, 1], [4, 1], [1, 4]];
const SLIDES = [
  { tipe: 'judul', waktu: 3, n: 'Buka', p: 1, judul: CONFIG.judul,
    pasang: w => { adeganLantai(w).tampil(0); $('svg', w).setAttribute('preserveAspectRatio', 'xMidYMid meet'); }, sub: 'Lemari digeser, meja dipindah, kita berjalan ke gedung lain. Hari ini kita menuliskan perpindahan itu dengan matematika.',
    catatan: 'Pendahuluan (3 menit). Tekan Mulai jam saat pelajaran dimulai. Salam, doa, lalu ajak murid menarik napas dalam-dalam sebentar. Bila waktunya longgar, ice breaking clue panas dan dingin memakai nama daerah asal murid (di luar slide). Tanyakan: berapa langkah kalian berjalan dari asrama ke kelas ini?' },

  { tipe: 'materi', id: 'tujuan', waktu: 2, n: 'Buka', p: 1, label: 'Tujuan', judul: 'Apa yang akan kamu capai hari ini?', penanda: 'TP',
    poin: [CONFIG.tp.TP1, CONFIG.tp.TP2, CONFIG.tp.TP3],
    catatan: 'Baca tiga tujuan, minta murid menyebutkan kata kerjanya (menentukan, menjelaskan, menyelesaikan). Di akhir pelajaran murid menilai dirinya terhadap tiga tujuan ini. Rumusan diturunkan dari TP madrasah; cocokkan dengan ATP resmi.' },

  { tipe: 'cek', id: 'cek', waktu: 7, n: 'Buka', p: 1, label: 'Cek awal', judul: 'Seberapa isi gelasmu hari ini?', gelas: 'Gelas setiap orang tidak sama penuh, dan itu wajar. Kita lihat dulu isinya, lalu kita isi bersama.',
    soal: 'Kerjakan tiga soal ini di buku, sendiri, 3 menit. Tidak dinilai.',
    butir: [{ t: 'Hitung −3 + 5', j: '2' }, { t: 'Hitung 4 − (−2)', j: '6, karena 4 − (−2) = 4 + 2' }, { t: 'Dari titik O(0, 0), ke mana kamu berjalan untuk sampai di (3, −2)?', j: '3 satuan ke kanan, lalu 2 satuan ke bawah' }],
    jalur: ['Satu titik, dengan petunjuk', 'Titik dan arah, lalu mencari T', 'Soal denah, lalu membantu teman'],
    catatan: 'Asesmen awal untuk diferensiasi menurut kesiapan. Murid mengoreksi sendiri, lalu menulis nama jalurnya di buku. Hitung dengan angkat tangan dan masukkan jumlahnya; angkanya muncul lagi di slide Latihan bertingkat (tanpa nama murid). Jalur bukan label tetap: murid pindah jalur begitu siap. Jika banyak yang salah di nomor 2, ulas dulu pengurangan bilangan negatif.' },

  { tipe: 'cerita', id: 'cerita', waktu: 6, n: 'Niteni', p: 1, label: 'Dunia nyata', judul: 'Memindahkan lemari kelas', adegan: adeganLantai, detik: 60,
    kisah: ['Kelas akan dipakai lomba. Lemari buku harus pindah ke tempat yang diberi tanda merah. Kita melihat kelas dari atas.', 'Dua santri mendorong lemari ke kanan, lurus mengikuti garis ubin.', 'Lalu mereka mendorongnya ke depan, ke arah papan tulis.'],
    tanya: '<b>Berapa ubin ke kanan, dan berapa ubin ke depan?</b> Setelah dipindah, apakah lemarinya membesar, berputar, atau tetap sama? Tulis di buku.',
    catatan: 'Stimulus dunia nyata. Sengaja belum ada sumbu, koordinat, dan istilah translasi. Jalankan cerita satu langkah demi satu langkah. Setelah pertanyaan muncul, beri 60 detik. Murid menghitung ubin dari bekas lemari (kotak samar) ke posisi baru: 8 ke kanan dan 5 ke depan. Boleh diperagakan dengan menggeser meja di kelas.' },

  { tipe: 'jembatan', id: 'jembatan', waktu: 6, n: 'Niteni', p: 1, label: 'Dari nyata ke model', judul: 'Bagaimana perpindahan itu ditulis dengan matematika?',
    adegan: w => { adeganLantai(w).tampil(2); $('svg', w).setAttribute('preserveAspectRatio', 'xMidYMid meet'); }, soal: 'Sebutkan yang kamu lihat, lalu ganti dengan lambang.',
    peta: [['Garis-garis ubin', 'bidang Kartesius'], ['Empat pojok lemari', 'A, B, C, D'], ['8 ubin ke kanan', 'a = 8'], ['5 ubin ke depan', 'b = 5'], ['Seluruh perpindahan', 'T(8, 5)']],
    model: modelLemari, anggap: 'lantainya rata, ubinnya sama besar, dan lemari hanya digeser tanpa diputar.',
    catatan: 'Jembatan dari dunia nyata ke model. Sebelum tiap baris dibuka, tanyakan: yang ini kita ganti dengan apa? Tunjukkan bahwa keempat pojok bergeser sama jauh. Istilah translasi diperkenalkan setelah eksplorasi.' },

  { tipe: 'simulasi', id: 'eks1', waktu: 8, n: 'Niteni', p: 1, label: 'Eksplorasi 1', judul: 'Ke mana titik P berpindah?',
    soal: 'Titik <b>P(−3, 2)</b> digeser oleh T(a, b). Pilih a dan b, lalu <b>geser tanda “?”</b> ke tempat P′ menurut tebakanmu. Tekan <b>Cek tebakan</b>.', minCatat: 3, tebak: v => [A0[0] + v.a, A0[1] + v.b],
    slider: [{ k: 'a', label: 'a (mendatar)', min: -6, max: 12, val: 3 }, { k: 'b', label: 'b (tegak)', min: -9, max: 5, val: 1 }],
    hasil: v => [['Translasi', 'T' + koord(v.a, v.b)], ['Arah', arah(v.a, v.b)], ['Bayangan', 'P′' + koord(A0[0] + v.a, A0[1] + v.b)]],
    kolom: ['a', 'b', 'P', 'P′'], baris: v => [tanda(v.a), tanda(v.b), koord(...A0), koord(A0[0] + v.a, A0[1] + v.b)],
    pasang: (w, api) => papanTebak(w, A0, api),
    temuan: 'Titik (x, y) yang ditranslasi oleh T(a, b) berpindah ke (x + a, y + b). Nilai a positif berarti ke kanan, negatif ke kiri. Nilai b positif berarti ke atas, negatif ke bawah.',
    catatan: 'Sistem among: murid menemukan aturan sendiri, guru menuntun dengan pertanyaan. Pancing: apa hubungan absis P dengan absis P′? Bagaimana kalau a negatif? Minta satu murid maju menggeser tanda tanya, murid lain menulis tebakan di buku. Bayangan baru muncul setelah tombol Cek tebakan ditekan. Kotak tebakan boleh dikosongkan jika murid menjawab lisan.' },

  { tipe: 'flipcard', id: 'istilah', waktu: 4, n: 'Niteni', p: 1, label: 'Istilah', judul: 'Kenali istilahnya',
    kartu: [{ d: 'Translasi', b: 'Pergeseran: setiap titik dipindahkan dengan jarak dan arah yang sama.' },
            { d: 'Objek', b: 'Titik, garis, atau bangun sebelum digeser, misalnya P.' },
            { d: 'Bayangan', b: 'Hasil pergeseran, diberi tanda aksen, misalnya P′ (dibaca P aksen).' },
            { d: 'T(a, b)', b: 'Aturan translasi. Di buku sering ditulis sebagai vektor kolom ' + vk('a', 'b') + ': a di atas, b di bawah.' },
            { d: 'Komponen a', b: 'Pergeseran mendatar. Positif ke kanan, negatif ke kiri.' },
            { d: 'Komponen b', b: 'Pergeseran tegak. Positif ke atas, negatif ke bawah.' }],
    catatan: 'Minta murid menebak arti tiap istilah dari eksplorasi tadi sebelum kartu dibuka.' },

  { tipe: 'simulasi', id: 'eks2', waktu: 8, n: 'Niteni', p: 1, label: 'Eksplorasi 2', judul: 'Apakah bentuk segitiga ikut berubah?',
    soal: 'Segitiga <b>ABC</b> bisa dipindah ke mana saja. <b>Geser segitiga hijau</b> itu. <b>Hitung petak</b> pada tiap sisi: bandingkan AB dengan A′B′ dan AC dengan A′C′. Apa yang berubah, dan apa yang tetap? Catat minimal 3 posisi.', minCatat: 3,
    slider: [{ k: 'a2', label: 'a (mendatar)', min: -10, max: 5, val: -5 }, { k: 'b2', label: 'b (tegak)', min: -8, max: 4, val: -3 }],
    hasil: v => { const Q = SEG.map(([x, y]) => koord(x + v.a2, y + v.b2)); return [['Translasi', 'T' + koord(v.a2, v.b2)], ['A′, B′, C′', Q.join(', ')]]; },
    kolom: ['a', 'b', 'A′', 'B′', 'C′'], baris: v => [tanda(v.a2), tanda(v.b2), ...SEG.map(([x, y]) => koord(x + v.a2, y + v.b2))],
    pasang: (w, api) => { const p = papanGeser(w, { P: SEG, nama: ['A', 'B', 'C'], batas: [-10, 5, -8, 4], onGeser: (a2, b2) => api.ubah({ a2, b2 }) }); return { tandai() {}, perbarui: v => p.set(v.a2, v.b2) }; },
    temuan: 'Semua titik sudut bergeser dengan jarak dan arah yang sama. Bentuk, ukuran, dan arah hadap segitiga tidak berubah; yang berubah hanya letaknya.',
    catatan: 'Tanyakan: apakah ada titik sudut yang bergeser lebih jauh dari titik lain? Apakah segitiganya terbalik atau berputar? Bandingkan dengan pindah gedung: tubuh kita tidak berubah ukuran.' },

  { tipe: 'konsep', id: 'konsep', waktu: 6, n: 'Niteni', p: 1, label: 'Konsep', judul: 'Bagaimana aturan translasi?',
    tab: [{ n: 'Definisi', h: '<p class="lead"><b>Translasi</b> (pergeseran) memindahkan setiap titik pada bidang dengan <b>jarak dan arah yang sama</b>.</p><p class="formula">T(a, b): (x, y) → (x + a, y + b)</p><p>Bentuk vektor kolom: <b>T = ' + vk('a', 'b') + '</b>, sehingga ' + vk('x′', 'y′') + ' = ' + vk('x', 'y') + ' + ' + vk('a', 'b') + '. Contoh: ' + vk(2, -1) + ' + ' + vk(-4, 3) + ' = ' + vk(-2, 2) + '.</p><p>a menggeser mendatar (positif ke kanan), b menggeser tegak (positif ke atas).</p>' },
          { n: 'Mencari bayangan', h: '<p class="formula">A(x, y) → A′(x + a, y + b)</p><p>Tambahkan a pada absis dan b pada ordinat. Untuk bangun datar, geser setiap titik sudutnya, lalu hubungkan kembali.</p><p class="soft">Contoh: A(2, −1) oleh T(−4, 3) menjadi A′(−2, 2).</p>' },
          { n: 'Mencari translasi', h: '<p>Jika titik awal dan bayangannya diketahui:</p><p class="formula">a = x′ − x &nbsp;·&nbsp; b = y′ − y</p><p class="soft">Contoh: U(−5, −2) ke K(3, 2): a = 3 − (−5) = 8, b = 2 − (−2) = 4, jadi T(8, 4).</p>' },
          { n: 'Mencari titik asal', h: '<p>Jika bayangan dan translasinya diketahui, geser balik bayangan:</p><p class="formula">x = x′ − a &nbsp;·&nbsp; y = y′ − b</p><p class="soft">Contoh: P′(1, 3) hasil T(4, −2): x = 1 − 4 = −3, y = 3 − (−2) = 5, jadi P(−3, 5).</p>' },
          { n: 'Sifat', h: '<ul><li>Bentuk dan ukuran bangun tetap (bayangan kongruen dengan objek).</li><li>Arah hadap bangun tetap, tidak terbalik dan tidak berputar.</li><li>Setiap titik bergeser sama jauh dan searah.</li><li>Sisi bayangan sejajar atau segaris dengan sisi objek.</li></ul>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Tanda a atau b.</b> T(−3, 2) berarti 3 ke kiri, bukan ke kanan.</li><li><b>Komponen tertukar.</b> a untuk absis, b untuk ordinat.</li><li><b>Mengurangi, bukan menambah.</b> Bayangan selalu (x + a, y + b), termasuk saat a negatif.</li><li><b>Mencari translasi terbalik.</b> a = x′ − x (bayangan dikurangi asal), bukan x − x′.</li><li><b>Mengira ukuran berubah.</b> Translasi hanya memindahkan letak.</li></ul>' }],
    catatan: 'Hubungkan temuan dua eksplorasi dengan bahasa formal. Gunakan tab Salah kaprah sebelum latihan.' },

  { tipe: 'langkah', id: 'contoh', waktu: 9, n: 'Nirokke', p: 1, label: 'Contoh', judul: 'Bagaimana menentukan bayangan segitiga PQR?',
    soal: 'Segitiga PQR dengan P(−2, 1), Q(1, 1), R(−1, 4) ditranslasi oleh <b>T(3, −2)</b>. Tentukan koordinat P′, Q′, dan R′.',
    langkah: [['Baca translasinya', 'T(3, −2): 3 satuan ke kanan dan 2 satuan ke bawah.'], ['P(−2, 1) → P′(−2 + 3, 1 + (−2)) = P′(1, −1)', 'Absis ditambah 3, ordinat ditambah −2.'], ['Q(1, 1) → Q′(4, −1)', '1 + 3 = 4 dan 1 − 2 = −1.'],
              ['R(−1, 4) → R′(2, 2)', '−1 + 3 = 2 dan 4 − 2 = 2.'], ['Periksa ketiga sisi', 'PQ dan P′Q′: 3 mendatar. PR dan P′R′: 1 ke kanan, 3 ke atas. QR dan Q′R′: 2 ke kiri, 3 ke atas. Ketiga sisi sama panjang, jadi bentuk dan ukurannya tetap.']],
    coba: w => papanGeser(w, { P: [[-2, 1], [1, 1], [-1, 4]], nama: ['P', 'Q', 'R'], batas: [-8, 9, -9, 4], cap: 'Coba dulu: geser segitiga hijau ke posisi bayangannya, baru buka langkahnya.' }),
    gambar: k => bertahapSVG([[-2, 1], [1, 1], [-1, 4]], 3, -2, ['P', 'Q', 'R'], Math.max(0, Math.min(3, k - 1))),
    catatan: 'Nirokke (menirukan): guru mencontohkan, murid menirukan di buku. Sebelum membuka tiap langkah, tanyakan langkah berikutnya dan alasannya. Langkah periksa sering dilewati; beri penekanan.' },

  { tipe: 'penentu', id: 'penentu1', waktu: 6, n: 'Nirokke', p: 1, label: 'Penentu', judul: 'Di mana bayangannya?', tp: ['TP1'], ulang: 'eks1',
    soal: [{ id: 'P-01', tp: 'TP1', soal: 'Titik A(−3, 4) ditranslasi oleh T(5, −6). Bayangannya …', kunci: 0, alasan: '−3 + 5 = 2 dan 4 + (−6) = −2, jadi A′(2, −2).',
             opsi: [{ t: 'A′(2, −2)' }, { t: 'A′(−8, 10)', s: 'Koordinatnya dikurangi. Pada translasi, a dan b ditambahkan.' }, { t: 'A′(−9, 9)', s: 'a dan b tertukar. Angka pertama untuk x, angka kedua untuk y.' }, { t: 'A′(2, 10)', s: 'Tanda negatif pada −6 terlewat. 4 + (−6) berarti turun 6 satuan.' }] },
           { id: 'P-02', tp: 'TP1', soal: 'Titik B(2, −5) ditranslasi oleh T(−4, 3). Bayangannya …', kunci: 0, alasan: '2 + (−4) = −2 dan −5 + 3 = −2, jadi B′(−2, −2).',
             opsi: [{ t: 'B′(−2, −2)' }, { t: 'B′(6, −8)', s: 'Koordinatnya dikurangi. Pada translasi, a dan b ditambahkan.' }, { t: 'B′(5, −9)', s: 'a dan b tertukar. Angka pertama untuk x, angka kedua untuk y.' }, { t: 'B′(6, −2)', s: 'Tanda negatif pada −4 terlewat. 2 + (−4) berarti 4 satuan ke kiri.' }] },
           { id: 'P-03', tp: 'TP1', soal: 'Titik P(4, −1) berpindah ke P′(−2, 3). Translasinya …', kunci: 0, alasan: 'a = −2 − 4 = −6 dan b = 3 − (−1) = 4, jadi T(−6, 4).',
             opsi: [{ t: 'T(−6, 4)' }, { t: 'T(6, −4)', s: 'Dikurangkan terbalik. Yang benar bayangan dikurangi titik asal.' }, { t: 'T(2, 2)', s: 'Kedua titik dijumlahkan. Translasi adalah selisih letaknya.' }, { t: 'T(−6, 2)', s: 'Tanda negatif pada −1 terlewat: 3 − (−1) = 4.' }] }],
    catatan: 'Pertanyaan penentu: hasilnya menentukan lanjut atau mengulang. 1 menit berpikir sendiri, angkat kartu bersama, hitung, buka jawaban. 80% ke atas: lanjut. 50 sampai 79%: murid saling menjelaskan alasan 2 menit, lalu soal lain. Di bawah 50%: kembali menggeser titik (tombol Ulang). Setiap opsi salah mewakili satu salah paham, jadi yang dibahas adalah alasannya, bukan siapa yang salah. Tanpa kartu: jari 1 sampai 4.' },

  { tipe: 'ingat', id: 'tiket', waktu: 5, n: 'Tiket', p: 1, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP1', durasi: 180,
    ajakan: 'Kerjakan sendiri di selembar kertas. Hasilnya dipakai untuk menyiapkan pertemuan berikutnya.',
    soal: [{ t: 'Titik D(3, −2) ditranslasi oleh T(−5, 6). Tentukan D′.', j: 'D′(−2, 4)' }, { t: 'E(−1, 4) berpindah ke E′(4, 1). Tentukan translasinya.', j: 'T(5, −3)' }, { t: 'Sebuah segitiga luasnya 12 satuan luas, lalu ditranslasi oleh T(7, 2). Berapa luas bayangannya? Beri alasan.', j: 'Tetap 12 satuan luas, karena semua titik bergeser sama jauh dan searah.' }],
    catatan: 'Tiga menit mengerjakan, dua menit mencocokkan. Minta murid yang benar 2 atau 3 soal mengangkat tangan, lalu ketik jumlahnya. Bila di bawah 80%, tujuan ini ditandai "perlu diulang" saat pertemuan diakhiri lewat Ruang guru, dan soal pembuka berikutnya mengambil dari sana.' },

  { tipe: 'ingat', id: 'ingat', waktu: 5, n: 'Ingat', p: 2, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180,
    soal: [{ t: 'Titik (x, y) ditranslasi oleh T(a, b). Tulis bayangannya.', j: '(x + a, y + b)' }, { t: 'Titik C(−6, 2) ditranslasi oleh T(4, −7). Tentukan C′.', j: 'C′(−2, −5)' }, { t: 'Sebutkan tiga hal yang tidak berubah ketika bangun datar ditranslasi.', j: 'Misalnya panjang sisi, besar sudut, luas, atau arah hadapnya.' }, { t: 'Soal lama kelas VIII: selesaikan 3x − 5 = x + 9.', j: 'x = 7. Kedua ruas bernilai 16.' }],
    catatan: 'Mengingat tanpa membuka catatan menguatkan ingatan lebih baik daripada membaca ulang. Tidak dinilai. Buku ditutup, 3 menit menulis, 2 menit mencocokkan. Nomor 4 sengaja dari materi lama.' },

  { tipe: 'langkah', id: 'garis', waktu: 5, n: 'Nirokke', p: 2, label: 'Garis', judul: 'Bagaimana kalau yang digeser sebuah garis?',
    soal: 'Garis <b>g</b> melalui <b>A(0, 1)</b> dan <b>B(2, 5)</b> ditranslasi oleh <b>T(3, −2)</b>. Di mana garis bayangannya?',
    langkah: [['Cukup geser dua titik', 'Sebuah garis ditentukan oleh dua titik.'], ['A(0, 1) → A′(3, −1)', '0 + 3 = 3 dan 1 − 2 = −1.'], ['B(2, 5) → B′(5, 3)', '2 + 3 = 5 dan 5 − 2 = 3.'], ['Tarik garis g′ melalui A′ dan B′', 'g′ sejajar g. Jika arah geserannya searah dengan garis, bayangannya berimpit dengan g.']],
    coba: w => papanGeser(w, { P: [[0, 1], [2, 5]], nama: ['A', 'B'], batas: [-8, 8, -8, 3], cap: 'Coba dulu: geser garis hijau ke posisi bayangannya, baru buka langkahnya.' }),
    gambar: k => garisSVG(k),
    catatan: 'Sebelum membuka langkah 1, tanyakan: berapa titik yang perlu digeser untuk menggambar bayangan garis? Pancing: kapan g′ berimpit dengan g? Contohnya T(1, 2).' },

  { tipe: 'lengkapi', id: 'lengkapi', waktu: 8, n: 'Nirokke', p: 2, label: 'Lengkapi langkah', judul: 'Bantuannya makin sedikit. Langkahmu makin banyak.',
    tahap: [{ n: 'Tinggal satu', kosong: 1, soal: 'Tentukan bayangan A(−4, 3) oleh T(6, −5).', baris: [['T(6, −5)', '6 ke kanan, 5 ke bawah'], ['x′ = −4 + 6 = 2', 'a ditambahkan ke x'], ['y′ = 3 + (−5) = −2', 'b ditambahkan ke y'], ['A′(2, −2)', 'tulis bayangannya, cocokkan dengan arah geser']], tanya: 'bagaimana kamu tahu A′ harus berada di sebelah kanan bawah A?' },
            { n: 'Tinggal dua', kosong: 2, soal: 'B(5, −2) berpindah ke B′(1, 4). Tentukan translasinya.', baris: [['a = x′ − x dan b = y′ − y', 'bayangan dikurangi titik asal'], ['a = 1 − 5 = −4', 'bergeser 4 ke kiri'], ['b = 4 − (−2) = 6', 'bergeser 6 ke atas'], ['(5 − 4, −2 + 6) = (1, 4)', 'periksa, jadi T(−4, 6)']], tanya: 'mengapa bayangan yang dikurangi titik asal, bukan sebaliknya?' },
            { n: 'Tinggal tiga', kosong: 3, soal: 'Segitiga KLM: K(−1, 0), L(2, 0), M(−1, 4). Setelah digeser, K′(3, −2). Tentukan L′ dan M′.', baris: [['a = 3 − (−1) = 4, b = −2 − 0 = −2', 'translasi dicari dari K ke K′'], ['L′(2 + 4, 0 − 2) = L′(6, −2)', 'L digeser dengan translasi yang sama'], ['M′(−1 + 4, 4 − 2) = M′(3, 2)', 'M digeser dengan translasi yang sama'], ['KL = K′L′ = 3 dan KM = K′M′ = 4', 'periksa panjang sisinya']], tanya: 'mengapa cukup satu pasang titik untuk mengetahui translasinya?' },
            { n: 'Sendiri', kosong: 3, soal: 'Pada denah, rak buku dipindah dari (−5, 2) ke (1, −1). Meja di (−2, 4) dipindah dengan cara yang sama. Di mana meja itu sekarang?', baris: [['a = 1 − (−5) = 6, b = −1 − 2 = −3', 'perpindahan rak buku'], ['(−2 + 6, 4 − 3) = (4, 1)', 'perpindahan meja'], ['rak dan meja: 6 ke kanan, 3 ke bawah', 'periksa arah keduanya']], tanya: 'apa yang berbeda bila meja dan rak ditukar perannya?' }],
    catatan: 'Bantuan dikurangi sedikit demi sedikit. Murid menulis dulu di buku, baru baris dibuka. Bila tahap 2 sudah lancar untuk hampir semua murid, langsung lompat ke tahap 4. Bila masih banyak yang macet, ulangi slide Contoh dengan angka lain.' },

  { tipe: 'penentu', id: 'penentu2', waktu: 5, n: 'Nirokke', p: 2, label: 'Penentu', judul: 'Apa yang berubah pada bangunnya?', tp: ['TP2', 'TP3'], ulang: 'eks2',
    soal: [{ id: 'P-04', tp: 'TP2', soal: 'Segitiga ABC dengan A(1, 2), B(5, 2), C(1, 5) ditranslasi oleh T(−4, 1). Panjang A′B′ adalah …', kunci: 0, alasan: 'AB = 5 − 1 = 4 satuan. Translasi memindahkan letak, panjang sisinya tetap.',
             opsi: [{ t: '4 satuan' }, { t: '0 satuan', s: 'Panjang sisi ikut ditambah a: 4 + (−4). Yang digeser adalah titiknya, bukan panjangnya.' }, { t: '5 satuan', s: 'Panjang sisi ikut ditambah b: 4 + 1. Yang digeser adalah titiknya, bukan panjangnya.' }, { t: '8 satuan', s: 'Jarak geser dijumlahkan dengan panjang sisi. Keduanya hal yang berbeda.' }] },
           { id: 'P-05', tp: 'TP2', soal: 'Persegi dengan sisi 3 satuan ditranslasi oleh T(2, 5). Keliling bayangannya …', kunci: 0, alasan: 'Sisinya tetap 3 satuan, jadi kelilingnya 4 × 3 = 12 satuan.',
             opsi: [{ t: '12 satuan' }, { t: '14 satuan', s: 'Keliling ditambah a. Translasi tidak mengubah ukuran.' }, { t: '17 satuan', s: 'Keliling ditambah b. Translasi tidak mengubah ukuran.' }, { t: '19 satuan', s: 'Keliling ditambah a dan b. Translasi tidak mengubah ukuran.' }] },
           { id: 'P-06', tp: 'TP3', soal: 'Pada denah, 1 satuan mewakili 5 meter. Ali berjalan dari gerbang (−2, −3) ke masjid (4, 1), mendatar dulu lalu tegak. Jaraknya …', kunci: 0, alasan: 'Mendatar 6 satuan dan tegak 4 satuan, seluruhnya 10 satuan. 10 × 5 = 50 meter.',
             opsi: [{ t: '50 meter' }, { t: '10 meter', s: 'Skalanya terlewat. 10 satuan pada denah masih harus dikali 5 meter.' }, { t: '30 meter', s: 'Baru jalan mendatarnya, 6 × 5. Jalan tegaknya belum dihitung.' }, { t: '20 meter', s: 'Baru jalan tegaknya, 4 × 5. Jalan mendatarnya belum dihitung.' }] }],
    catatan: 'Penentu sebelum kerja mandiri. Bila di bawah 80%, geser lagi segitiga pada Eksplorasi 2 dan minta murid mengukur sisinya. Soal denah dipakai bila dua soal pertama sudah lancar.' },

  { tipe: 'jalur', id: 'jalur', waktu: 12, n: 'Nirokke', p: 2, label: 'Latihan bertingkat', judul: 'Isi gelasmu dari tempatmu sekarang', durasi: 540, banyak: [3, 3, 2],
    soal: 'Kerjakan soal di jalurmu. <b>Tulis hitungannya</b>, jangan hanya hasilnya.',
    tugas: ['Boleh memakai petunjuk dan gambar di buku kotak. Dua benar tanpa petunjuk? Pindah ke Menambah.', 'Tulis alasan tiap langkah. Dua benar berturut-turut? Pindah ke Berbagi.', 'Selesaikan, lalu dampingi satu teman di jalur Mengisi. Beri pertanyaan, bukan jawaban.'],
    catatan: 'Diferensiasi proses: tujuan sama, titik mulai dan bantuannya berbeda. 9 menit kerja, 3 menit mencocokkan. Dampingi dulu kelompok Mengisi. Tombol Petunjuk dan Jawaban bekerja per jalur.' },

  { tipe: 'lkpd', id: 'lkpd', waktu: 7, n: 'Nirokke', p: 2, label: 'LKPD · Buku tugas', judul: 'Kerjakan di buku tugasmu',
    catatan: 'Soal tampil satu per satu; murid menyalin kerangka jawaban saja, bukan teks soal. Nomor 1 dan 2 dalam 7 menit, termasuk 1 menit tukar buku untuk mencocokkan nomor 1. Nomor 3 saat refleksi. Kunci: ' + LKPD.kunci + ' Skor diisi saat memeriksa buku di akhir materi.' },

  { tipe: 'tinjau', id: 'tinjau', waktu: 5, n: 'Nirokke', p: 2, label: 'Buku salah', judul: 'Di baris mana jawabannya mulai salah?',
    kasus: { soal: 'Seorang murid mencari bayangan A(4, −1) oleh T(−3, 5).', s: 'A(4, −1), T(−3, 5)', baris: ['x′ = 4 + (−3)', 'x′ = 7', 'y′ = −1 + 5 = 4', 'Jadi A′(7, 4)'], salah: 1, sebab: 'Menambah −3 sama dengan mengurangi 3: 4 + (−3) = 1. Artinya titik bergeser ke <b>kiri</b>.', singkat: 'tanda negatif pada −3 diabaikan', benar: 'x′ = 1, jadi A′(1, 4)' },
    catatan: 'Cuoti ben (buku salah) adalah kebiasaan belajar siswa di Tiongkok: kesalahan dicatat beserta sebabnya, lalu dikerjakan ulang. Murid mencari baris pertama yang salah, kemudian menulis satu kesalahannya sendiri dari latihan bertingkat atau LKPD dengan empat baris yang sama. Bila kuis pada bagian Tambahan dipakai, slide ini juga menampilkan soal yang salah dari kuis, benar-salah, dan latihan. Beri apresiasi dulu, baru luruskan. Minta murid memilih satu kesalahan dan menjelaskan penyebabnya kepada teman.' },

  { tipe: 'juara', id: 'juara', waktu: 8, n: 'Nambahi', p: 2, label: 'Soal juara', judul: 'Pilih satu soal, pikirkan sampai tuntas', durasi: 300,
    aturan: 'Lima menit tanpa petunjuk. Tulis yang sudah dicoba, termasuk yang gagal. Baru sesudah itu buka petunjuk pertama.',
    soal: [{ id: 'J-01', tp: 'TP3', judul: 'Robot yang pulang', t: 'Sebuah robot berpindah tiga kali, lalu kembali tepat ke tempat semula. Perpindahan pertama T<sub>1</sub>(4, −2) dan perpindahan kedua T<sub>2</sub>(−7, 5).<br><br><b>a.</b> Tentukan perpindahan ketiga.<br><b>b.</b> Tempat semula robot tidak diberitahukan. Mengapa soal ini tetap bisa dijawab?', petunjuk: ['Setelah dua perpindahan, robot berada di mana bila dihitung dari tempat semula?', 'Perpindahan ketiga harus membatalkan gabungan dua perpindahan pertama.'],
             jawab: '<b>a.</b> Gabungan dua perpindahan (4 − 7, −2 + 5) = (−3, 3). Jadi T<sub>3</sub>(3, −3). <b>b.</b> Translasi menggeser semua titik sama jauh dan searah, jadi gabungannya sama dari titik mana pun robot mulai.' },
           { id: 'J-02', tp: 'TP2', judul: 'Garis yang digeser', t: 'Garis y = 2x + 1 ditranslasi oleh T(3, −2).<br><br><b>a.</b> Tentukan persamaan garis bayangannya.<br><b>b.</b> Cari satu translasi selain T(0, 0) yang membuat bayangannya berimpit dengan garis semula.', petunjuk: ['Pilih dua titik pada garis, misalnya untuk x = 0 dan x = 1. Geser keduanya.', 'Garis bayangan sejajar dengan garis asal. Apa artinya untuk gradiennya?'],
             jawab: '<b>a.</b> (0, 1) menjadi (3, −1) dan (1, 3) menjadi (4, 1). Gradiennya tetap 2, jadi y = 2x − 7. <b>b.</b> Geser searah garis, misalnya T(1, 2) atau T(−3, −6). Syaratnya b = 2a.' },
           { id: 'J-03', tp: 'TP2', judul: 'Titik keempat', t: 'ABCD adalah jajargenjang dengan A(−2, −1), B(3, −1), dan C(5, 3).<br><br><b>a.</b> Gunakan translasi untuk menentukan titik D, tanpa menggambar.<br><b>b.</b> Hitung luas jajargenjang itu.<br><b>c.</b> Bila seluruhnya ditranslasi oleh T(−6, 2), apakah luasnya berubah?', petunjuk: ['Pada jajargenjang, sisi AD sejajar dan sama panjang dengan sisi BC.', 'Cari translasi dari B ke C, lalu terapkan pada A.'],
             jawab: '<b>a.</b> Dari B ke C: T(2, 4). Jadi D(−2 + 2, −1 + 4) = D(0, 3). <b>b.</b> Alas AB = 5 dan tingginya 3 − (−1) = 4, jadi luasnya 20 satuan luas. <b>c.</b> Tidak, tetap 20.' }],
    catatan: 'Soal bernalar setingkat seleksi. Semua murid mencoba, tidak hanya jalur Berbagi: yang belum selesai menuliskan langkah pertama yang masuk akal. Yang dihargai adalah usaha yang tertulis dan alasannya. Soal yang tidak terpakai menjadi tugas asrama.' },

  { tipe: 'diskusi', id: 'tantangan', waktu: 10, n: 'Nambahi', p: 2, label: 'Tantangan', judul: 'Rancang soal translasimu sendiri', durasi: 420, pasang: w => papanDenah(w, 'A', 'M'),
    soal: 'Pada denah ilustrasi, kamar asrama di <b>A(−6, 1)</b> dan masjid di <b>M(5, −4)</b>. Tentukan translasi dari A ke M. <b>Lalu tambahkan karya kelompokmu.</b> Pilih satu:',
    langkah: ['<b>Soal denah</b> dari dua tempat di madrasah atau daerah asalmu, lengkap dengan kuncinya.', '<b>Motif</b> dari satu bangun yang digeser berulang, tulis translasinya.', '<b>Penjelasan</b> untuk adik kelas: mengapa bentuknya tidak berubah?'],
    jawab: 'a = 5 − (−6) = 11 dan b = −4 − 1 = −5, jadi T(11, −5): 11 ke kanan dan 5 ke bawah. Periksa: (−6 + 11, 1 + (−5)) = (5, −4). Contoh rancangan: rumah di Kebumen di (−4, 0), alun-alun di (1, 2). Translasinya T(5, 2). Koordinat hanya ilustrasi; yang dinilai ketepatan hitungan dan kejelasan soal.',
    catatan: 'Nambahi dan diferensiasi produk: kelompok memilih bentuk karyanya, penilaiannya sama (benar, jelas, ada alasan). 7 menit kerja kelompok, 3 menit bertukar karya. Jaga kerja sama tanpa egois: setiap anggota menyumbang satu tempat.' },

  { tipe: 'refleksi', id: 'refleksi', waktu: 4, n: 'Tutup', p: 2, label: 'Refleksi', judul: 'Sekarang, seberapa penuh gelasmu?',
    tujuan: [{ t: 'Aku bisa menentukan bayangan titik hasil translasi.', ulang: 'eks1' }, { t: 'Aku bisa menentukan bayangan bangun datar dan menjelaskan mengapa bentuknya tetap.', ulang: 'eks2' }, { t: 'Aku bisa menyelesaikan soal cerita translasi pada denah.', ulang: 'tantangan' }],
    tiket: 'Tulis di buku tugas, nomor 3: <b>mengapa segitiga yang ditranslasi tidak berubah bentuk dan ukurannya?</b>',
    contoh: 'Pada translasi, setiap titik sudut digeser dengan jarak dan arah yang sama. Karena semua titik berpindah bersama-sama, jarak antartitik tidak berubah, sehingga panjang sisi dan besar sudutnya tetap. Yang berubah hanya letaknya.',
    catatan: 'Penilaian diri 1 menit, tiket keluar 2 menit. Murid yang menjawab Belum paham diarahkan mengulang slide terkait, lalu dicatat untuk pendampingan.' },

  { tipe: 'rekap', waktu: 1, n: 'Tutup', p: 2, label: 'Rekap', judul: 'Hasil belajarmu hari ini',
    catatan: 'Tunjukkan rekap poin dan lencana. Tutup dengan doa.' },

  { tipe: 'variasi', id: 'variasi', waktu: 0, n: 'Tambahan', p: 0, label: 'Satu soal diubah-ubah', judul: 'Soalnya berubah sedikit. Jawabannya?',
    soal: 'Setiap soal hanya diubah <b>satu bagian</b> dari soal pertama. Tebak dulu akibatnya, baru hitung di buku.',
    butir: [{ q: 'P(−2, 1) oleh T(3, −2)', u: 'Soal contoh tadi. Cari P′', j: 'P′(−2 + 3, 1 − 2) = P′(1, −1)' }, { q: 'P(−2, 1) oleh T(<mark>−3</mark>, −2)', u: 'Tanda a berubah. Cari P′', j: 'P′(−2 − 3, 1 − 2) = P′(−5, −1)' }, { q: 'P(−2, 1) oleh T(<mark>−2, 3</mark>)', u: 'a dan b ditukar. Cari P′', j: 'P′(−2 − 2, 1 + 3) = P′(−4, 4)' }, { q: 'P(−2, 1) menjadi P′(1, −1)', u: 'Yang dicari: <mark>T</mark>', j: 'T(1 − (−2), −1 − 1) = T(3, −2)' }, { q: 'P(… , …) menjadi P′(1, −1)', u: 'Oleh T(3, −2). Yang dicari: <mark>P</mark>', j: 'P(1 − 3, −1 − (−2)) = P(−2, 1)' }],
    tetap: 'hubungannya, yaitu titik asal + translasi = bayangan. Kalau dua diketahui, yang ketiga bisa dicari.',
    catatan: 'Bianshi, pembelajaran dengan variasi yang lazim di kelas matematika Tiongkok (satu soal banyak perubahan). Satu bagian saja yang berubah, sehingga murid melihat akibatnya. Alur tiap soal: baca, tebak, hitung di buku, cek. Baris 4 dan 5 membalik logika soal.' },

  { tipe: 'kartesius', id: 'studi', waktu: 0, n: 'Tambahan', p: 0, label: 'Studi kasus', judul: 'Coba sendiri di bidang Kartesius',
    awal: { x: -3, y: 2, a: 5, b: -4, xx: 2, yy: -2 },        // angka awal saat slide dibuka; boleh diubah
    catatan: 'Tiga studi kasus dalam satu bidang. (1) Isi titik asal dan translasi, bayangan muncul otomatis. (2) Isi titik asal dan bayangan, translasi muncul otomatis. (3) Isi bayangan dan translasi, titik asal muncul otomatis. Centang Tebak dulu agar hasil tersembunyi sampai murid menjawab di buku; minta murid maju mengetik angka. Batas bidang: x dari −10 sampai 10, y dari −8 sampai 8 (ubah di BIDANG).' },

  { tipe: 'urutkan', id: 'urut', waktu: 0, n: 'Tambahan', p: 0, label: 'Latihan', judul: 'Susun langkah mencari translasinya',
    soal: 'Titik <b>A(2, −1)</b> digeser menjadi <b>A′(−1, 3)</b>. Tentukan T(a, b). <b>Awas, ada satu langkah pengecoh.</b>',
    langkah: ['Tulis aturan: (2 + a, −1 + b) = (−1, 3).', 'Bandingkan absis dan ordinat: 2 + a = −1 dan −1 + b = 3, jadi a = −3 dan b = 4.', 'Periksa: (2 + (−3), −1 + 4) = (−1, 3). Jadi T(−3, 4).'],
    pengecoh: 'Hitung a = 2 − (−1) = 3.', pesanPengecoh: 'Langkah itu mengurangkan terbalik (asal dikurangi bayangan). Yang benar a = x′ − x = −1 − 2 = −3, karena titik bergeser ke kiri.',
    pola: 'Pola berpikirnya: tulis aturan, bandingkan koordinat yang sejenis, lalu periksa.',
    catatan: 'Kerja berpasangan 1,5 menit, pembahasan 30 detik. Tanyakan mengapa pengecoh itu menggoda.' },

  { tipe: 'benar-salah', id: 'bs', waktu: 0, n: 'Tambahan', p: 0, label: 'Kuis cepat', judul: 'Benar atau salah?',
    pernyataan: [{ t: 'Bayangan A(4, −2) oleh T(−1, 5) adalah A′(3, 3).', j: true, a: '4 + (−1) = 3 dan −2 + 5 = 3.' },
                 { t: 'T(2, −3) berarti digeser 2 satuan ke kanan dan 3 satuan ke atas.', j: false, a: 'b = −3 berarti 3 satuan ke bawah.' },
                 { t: 'Translasi dapat mengubah ukuran bangun.', j: false, a: 'Translasi hanya memindahkan letak. Bentuk dan ukuran tetap.' },
                 { t: 'Jika B(−1, 0) bayangannya B′(2, 0), translasinya T(3, 0).', j: true, a: 'a = 2 − (−1) = 3 dan b = 0 − 0 = 0.' }],
    catatan: 'Murid menjawab dulu di buku, baru ketuk jawaban. Pilih murid secara acak (tombol R) untuk menjelaskan alasan.' },

  { tipe: 'kuis', id: 'kuis', waktu: 0, n: 'Tambahan', p: 0, label: 'Kuis', judul: 'Cek pemahamanmu', jumlah: { 1: 2, 2: 2, 3: 1 },
    catatan: 'Lima soal acak berjenjang dari bank soal, selalu memuat bangun datar dan soal cerita denah. Soal salah otomatis masuk ke slide Buku salah. Matikan kunci jawaban di Panel guru sebelum murid mengerjakan.' },

  { tipe: 'cara', id: 'cara', waktu: 0, n: 'Tambahan', p: 0, label: 'Satu soal, banyak cara', judul: 'Berapa cara untuk mencari A′?',
    soal: 'Titik <b>A(−2, 3)</b> digeser <b>5 ke kanan dan 4 ke bawah</b>. Selesaikan dulu dengan caramu sendiri, lalu bandingkan.',
    cara: [{ n: 'hitung petak', ket: 'Mudah dilihat, repot kalau angkanya besar.', g: () => bidang(h => `<line x1="${h.X(-2)}" y1="${h.Y(3)}" x2="${h.X(3)}" y2="${h.Y(3)}" style="stroke:var(--gold);stroke-width:4"/><line x1="${h.X(3)}" y1="${h.Y(3)}" x2="${h.X(3)}" y2="${h.Y(-1)}" style="stroke:var(--gold);stroke-width:4" marker-end="${h.mk}"/>` + titik(h, -2, 3, 'A', 'var(--soft)') + titik(h, 3, -1, 'A′')).replace(/viewBox="[^"]*"/, 'viewBox="167 89 273 234"') },
           { n: 'aturan', ket: 'Cepat untuk angka berapa pun.', g: () => '<p style="text-align:center;font:800 1.35em/1.7 var(--fd)">T(5, −4)<br>x′ = −2 + 5 = 3<br>y′ = 3 + (−4) = −1<br>A′(3, −1)</p>' },
           { n: 'vektor kolom', ket: 'Ringkas, dan dipakai lagi di SMA.', g: () => '<p style="text-align:center;font:800 1.6em/1.6 var(--fd)">' + vk(-2, 3) + ' + ' + vk(5, -4) + ' = ' + vk(3, -1) + '<br>A′(3, −1)</p>' }],
    banding: ['Ketiganya menghasilkan A′(3, −1).', 'Coba A(−120, 45) oleh T(80, −60). Cara mana yang masih nyaman dipakai?'],
    catatan: 'Yi ti duo jie (satu soal banyak cara), kebiasaan di kelas matematika Tiongkok. Minta murid mencoba dulu, lalu buka kartu satu per satu. Jawaban pertanyaan akhir: A′(−40, −15), lebih nyaman dengan aturan atau vektor.' },

  { tipe: 'latihan', id: 'latihan', waktu: 0, n: 'Tambahan', p: 0, label: 'Latihan tambahan', judul: 'Soal selalu baru',
    levelNama: ['Bayangan satu titik', 'Translasi dan bangun datar', 'Soal cerita denah', 'Dua translasi'],
    catatan: 'Soal dibangkitkan acak, jawabannya bisa negatif. Murid yang sudah paham naik level setelah 2 jawaban benar tanpa petunjuk. Tombol Pengayaan (dua translasi berurutan) di luar capaian wajib, untuk murid yang cepat selesai.' }
];

/* BANK SOAL (dipakai Kuis, Latihan, dan Generator paket soal)
   level 1|2|3 wajib, level 4 = pengayaan · kognitif 'C1'…'C6' · tp kode dari CONFIG.tp
   tipe 'pg'  : opsi[] + kunci (indeks opsi benar). Urutan opsi diacak otomatis.
   tipe 'bs'  : kunci true/false.
   tipe 'gen' : gen() mengembalikan { soal, jawab (bilangan bulat, boleh negatif), satuan, label, positif (true bila jawaban pasti > 0), gambar, salah:[[nilai,'pesan diagnosis'],…], petunjuk:[…], langkah:[…] }.
   inti: true : satu butir bertanda ini pada tiap level selalu masuk kuis. */
const NZ = [-4, -3, -2, -1, 1, 2, 3, 4];
const kur = (p, q) => `${tanda(p)} − (${tanda(q)})`, tam = (p, q) => `${tanda(p)} + (${tanda(q)})`;
const BEDA = [-3, -2, -1, 1, 2, 3];
const BANK = [
  { id: 'L1-G1', level: 1, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan absis bayangan titik', gen() { const x = R(-4, 4), a = P(NZ), X = x + a, y = R(-4, 4), b = P(NZ);
    return { soal: `Titik P${koord(x, y)} ditranslasi oleh T${koord(a, b)}. Absis (koordinat x) bayangannya adalah …`, jawab: X, label: 'absis P′',
      salah: [[x - a, `Kamu mengurangi a. Aturannya x′ = x + a = ${tam(x, a)}.`], [-X, 'Angkanya sudah dekat, periksa tandanya.'], [x + b, `Kamu memakai b. Absis diubah oleh komponen pertama, a = ${tanda(a)}.`], [y + b, 'Itu ordinat bayangan (y + b). Yang ditanya absis.']],
      petunjuk: [`a = ${tanda(a)} berarti ${Math.abs(a)} satuan ke ${a > 0 ? 'kanan' : 'kiri'}.`, `x′ = x + a = ${tam(x, a)}.`],
      langkah: [`P${koord(x, y)}, T${koord(a, b)}`, `x′ = ${tam(x, a)} = ${tanda(X)}`, `Bayangan lengkap: P′${koord(X, y + b)}`] }; } },
  { id: 'L1-G2', level: 1, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan ordinat bayangan titik', gen() { const y = R(-3, 3), b = P(NZ), Y = y + b, x = R(-4, 4), a = P(NZ);
    return { soal: `Titik Q${koord(x, y)} ditranslasi oleh T${koord(a, b)}. Ordinat (koordinat y) bayangannya adalah …`, jawab: Y, label: 'ordinat Q′',
      salah: [[y - b, `Kamu mengurangi b. Aturannya y′ = y + b = ${tam(y, b)}.`], [-Y, 'Angkanya sudah dekat, periksa tandanya.'], [y + a, `Kamu memakai a. Ordinat diubah oleh komponen kedua, b = ${tanda(b)}.`], [x + a, 'Itu absis bayangan (x + a). Yang ditanya ordinat.']],
      petunjuk: [`b = ${tanda(b)} berarti ${Math.abs(b)} satuan ke ${b > 0 ? 'atas' : 'bawah'}.`, `y′ = y + b = ${tam(y, b)}.`],
      langkah: [`Q${koord(x, y)}, T${koord(a, b)}`, `y′ = ${tam(y, b)} = ${tanda(Y)}`, `Bayangan lengkap: Q′${koord(x + a, Y)}`] }; } },
  { id: 'L1-01', level: 1, tp: 'TP2', kognitif: 'C1', tipe: 'pg', indikator: 'Mengenali pengertian translasi', soal: 'Translasi adalah transformasi yang …',
    opsi: ['memindahkan setiap titik dengan jarak dan arah yang sama', 'memutar bangun terhadap satu titik pusat', 'mencerminkan bangun terhadap sebuah garis', 'memperbesar atau memperkecil bangun'], kunci: 0, pembahasan: 'Translasi adalah pergeseran. Memutar adalah rotasi, mencerminkan adalah refleksi, memperbesar adalah dilatasi.' },
  { id: 'L1-02', level: 1, tp: 'TP2', kognitif: 'C2', tipe: 'bs', indikator: 'Menjelaskan sifat translasi', soal: 'Translasi tidak mengubah bentuk dan ukuran bangun.', kunci: true, pembahasan: 'Semua titik bergeser sama jauh dan searah, sehingga bentuk dan ukuran tetap.' },
  { id: 'L1-03', level: 1, tp: 'TP1', kognitif: 'C2', tipe: 'pg', indikator: 'Menafsirkan arah translasi', soal: 'Translasi T(−3, 2) berarti titik digeser …',
    opsi: ['3 satuan ke kiri dan 2 satuan ke atas', '3 satuan ke kanan dan 2 satuan ke atas', '2 satuan ke kiri dan 3 satuan ke atas', '3 satuan ke kiri dan 2 satuan ke bawah'], kunci: 0, pembahasan: 'a = −3: ke kiri 3 satuan. b = 2: ke atas 2 satuan.' },
  { id: 'L1-04', level: 1, tp: 'TP2', kognitif: 'C2', tipe: 'pg', indikator: 'Menjelaskan sifat translasi pada bangun datar', soal: 'Persegi panjang ABCD berukuran 4 × 3 satuan ditranslasi oleh T(5, −2). Luas bayangannya adalah …',
    opsi: ['12 satuan luas', '20 satuan luas', '6 satuan luas', '14 satuan luas'], kunci: 0, pembahasan: 'Translasi tidak mengubah ukuran, jadi luasnya tetap 4 × 3 = 12 satuan luas.' },

  { id: 'L2-G1', level: 2, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan komponen translasi dari titik dan bayangannya', gen() { const a = P(NZ), x = R(-4, 4), xx = x + a, y = R(-3, 3), b = P(NZ), yy = y + b;
    return { soal: `Titik A${koord(x, y)} digeser sehingga bayangannya A′${koord(xx, yy)}. Jika translasinya T(a, b), nilai a adalah …`, jawab: a, label: 'nilai a',
      salah: [[-a, `Pengurangannya terbalik. a = x′ − x = ${kur(xx, x)}.`], [xx + x, 'Kamu menjumlahkan absis. a = x′ − x, bukan x′ + x.'], [xx, `${tanda(xx)} adalah absis bayangan. a = x′ − x = ${kur(xx, x)}.`], [b, 'Itu nilai b (pergeseran tegak). Yang ditanya a.']],
      petunjuk: ['Bandingkan absis titik awal dan bayangannya.', `a = x′ − x = ${kur(xx, x)}.`],
      langkah: [`x + a = x′ → ${tanda(x)} + a = ${tanda(xx)}`, `a = ${kur(xx, x)} = ${tanda(a)}`, `Translasi lengkap: T${koord(a, b)}`] }; } },
  { id: 'L2-G2', level: 2, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan ordinat bayangan dari arah pergeseran', gen() { const y = R(-3, 3), b = P(NZ), Y = y + b, x = R(-4, 4), a = P(NZ);
    return { soal: `Titik B${koord(x, y)} digeser ${arah(a, b)}. Ordinat bayangannya adalah …`, jawab: Y, label: 'ordinat B′',
      salah: [[y - b, `Ke ${b > 0 ? 'atas berarti b positif' : 'bawah berarti b negatif'}: y′ = ${tam(y, b)}.`], [y + a, 'Kamu memakai pergeseran mendatar. Ordinat hanya dipengaruhi pergeseran tegak.'], [-Y, 'Angkanya sudah dekat, periksa tandanya.']],
      petunjuk: [`Tulis translasinya: T${koord(a, b)}.`, `y′ = y + b = ${tam(y, b)}.`],
      langkah: [`Translasi: T${koord(a, b)}`, `y′ = ${tam(y, b)} = ${tanda(Y)}`, `Bayangan lengkap: B′${koord(x + a, Y)}`] }; } },
  { id: 'L2-G3', level: 2, gambarPerlu: true, inti: true, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan koordinat bayangan titik sudut segitiga', gen() { const x = R(-3, 1), y = R(-2, 0), a = P(NZ), b = P([-3, -2, -1, 1, 2, 3]), T3 = [[x, y], [x + 3, y], [x, y + 3]], X = x + 3 + a;
    return { soal: `Segitiga ABC dengan A${koord(...T3[0])}, B${koord(...T3[1])}, C${koord(...T3[2])} ditranslasi oleh T${koord(a, b)}. Absis titik B′ adalah …`, jawab: X, label: 'absis B′', gambar: gambarObjek(T3, ['A', 'B', 'C']),
      salah: [[x + 3 - a, `Kamu mengurangi a. x′ = x + a = ${tam(x + 3, a)}.`], [x + a, 'Itu absis A′. Yang ditanya B′.'], [y + b, 'Itu ordinat B′. Yang ditanya absisnya.'], [-X, 'Angkanya sudah dekat, periksa tandanya.']],
      petunjuk: [`Lihat absis titik B saja: ${tanda(x + 3)}.`, `x′ = ${tam(x + 3, a)}.`],
      langkah: [`B${koord(...T3[1])}, T${koord(a, b)}`, `x′ = ${tam(x + 3, a)} = ${tanda(X)}`, `B′${koord(X, y + b)}`] }; } },
  { id: 'L2-01', level: 2, tp: 'TP1', kognitif: 'C3', tipe: 'pg', indikator: 'Menentukan bayangan titik dengan vektor kolom', soal: 'Bayangan titik A(−2, 5) oleh translasi ' + vk(4, -3) + ' adalah …', opsi: ['A′(2, 2)', 'A′(−6, 8)', 'A′(2, 8)', 'A′(−6, 2)'], kunci: 0,
    pembahasan: '−2 + 4 = 2 dan 5 + (−3) = 2. Pilihan (−6, 8) muncul jika komponen dikurangkan.' },
  { id: 'L2-02', level: 2, tp: 'TP1', kognitif: 'C3', tipe: 'pg', indikator: 'Menentukan translasi dari titik dan bayangannya', soal: 'Titik P(3, −1) digeser menjadi P′(−2, 4). Translasi yang digunakan adalah …',
    opsi: ['T(−5, 5)', 'T(5, −5)', 'T(1, 3)', 'T(−5, 3)'], kunci: 0, pembahasan: 'a = −2 − 3 = −5 dan b = 4 − (−1) = 5. T(5, −5) muncul jika asal dikurangi bayangan.' },
  { id: 'L2-03', level: 2, tp: 'TP2', kognitif: 'C2', tipe: 'bs', indikator: 'Menjelaskan sifat translasi', soal: 'Jika panjang AB = 5 satuan, panjang A′B′ hasil translasi bisa lebih dari 5 satuan.', kunci: false, pembahasan: 'Translasi tidak mengubah panjang sisi. A′B′ tetap 5 satuan.' },
  { id: 'L2-04', level: 2, inti: true, tp: 'TP2', kognitif: 'C3', tipe: 'pg', indikator: 'Menentukan bayangan segitiga', soal: 'Segitiga KLM dengan K(−4, 1), L(−1, 1), M(−4, 3) ditranslasi oleh T(5, −4). Koordinat K′, L′, M′ adalah …', gambar: gambarObjek([[-4, 1], [-1, 1], [-4, 3]], ['K', 'L', 'M']),
    opsi: ['(1, −3), (4, −3), (1, −1)', '(−9, 5), (−6, 5), (−9, 7)', '(1, −3), (−1, 1), (−4, 3)', '(−8, 6), (−5, 6), (−8, 8)'], kunci: 0, pembahasan: 'Setiap titik sudut ditambah (5, −4). Menggeser satu titik saja, mengurangkan, atau menukar a dan b menghasilkan pilihan yang salah.' },
  { id: 'L2-05', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'pg', indikator: 'Menentukan bayangan garis', soal: 'Garis g melalui A(0, 1) dan B(2, 5) ditranslasi oleh T(−1, 2). Garis bayangannya melalui titik …',
    opsi: ['(−1, 3) dan (1, 7)', '(1, −1) dan (3, 3)', '(−1, 3) dan (2, 5)', '(2, 0) dan (4, 4)'], kunci: 0, pembahasan: 'Geser kedua titik: A′(0 − 1, 1 + 2) = (−1, 3) dan B′(2 − 1, 5 + 2) = (1, 7).' },

  { id: 'L3-G1', level: 3, tp: 'TP3', kognitif: 'C3', tipe: 'gen', indikator: 'Menghitung panjang jalan pada denah dari dua komponen translasi', gen() { const s = P([5, 10]), a = P(NZ), x = R(-3, 3), y = R(-2, 2), b = P(BEDA.filter(n => Math.abs(n) !== Math.abs(a))), pj = (Math.abs(a) + Math.abs(b)) * s;
    return { soal: `Pada denah (ilustrasi), 1 satuan mewakili ${s} meter. Rombongan pindah dari A${koord(x, y)} ke B${koord(x + a, y + b)} lewat jalan yang mengikuti garis petak: mendatar dulu, lalu tegak, tanpa memutar. Berapa meter mereka berjalan?`, jawab: pj, satuan: 'meter', positif: true,
      salah: [[Math.abs(a) * s, 'Itu baru bagian mendatarnya. Tambahkan bagian tegak.'], [Math.abs(b) * s, 'Itu baru bagian tegaknya. Tambahkan bagian mendatar.'], [Math.abs(a) + Math.abs(b), `Itu dalam satuan denah. Kalikan dengan ${s} meter.`]],
      petunjuk: ['Cari a = x′ − x dan b = y′ − y.', `Jumlahkan banyak petak (tanpa tanda), lalu kalikan ${s}.`],
      langkah: [`Translasi: T${koord(a, b)}`, `Petak yang dilalui: ${Math.abs(a)} + ${Math.abs(b)} = ${Math.abs(a) + Math.abs(b)}`, `Jarak jalan: ${Math.abs(a) + Math.abs(b)} × ${s} = ${pj} meter`] }; } },
  { id: 'L3-G2', level: 3, tp: 'TP3', kognitif: 'C4', tipe: 'gen', indikator: 'Menerapkan translasi yang sama pada benda lain', gen() { const x = R(-3, 2), y = R(-2, 2), a = P(NZ), b = P(BEDA), kx = R(-3, 3), ky = R(-2, 2), tegak = R(0, 1), J = tegak ? ky + b : kx + a, nm = tegak ? 'ordinat' : 'absis';
    return { soal: `Pada denah (ilustrasi), meja panitia dipindah dari M${koord(x, y)} ke N${koord(x + a, y + b)}. Tenda di K${koord(kx, ky)} harus dipindah dengan translasi yang sama. ${tegak ? 'Ordinat' : 'Absis'} posisi baru tenda adalah …`, jawab: J, label: nm + ' K′',
      salah: [[tegak ? ky - b : kx - a, 'Pengurangan translasinya terbalik. Hitung bayangan dikurangi asal.'], [tegak ? kx + a : ky + b, `Itu ${tegak ? 'absis' : 'ordinat'}. Yang ditanya ${nm}.`], [tegak ? y + b : x + a, 'Itu koordinat meja di N, bukan tenda.'], [-J, 'Angkanya sudah dekat, periksa tandanya.']],
      petunjuk: ['Cari dulu translasi dari M ke N.', `Terapkan translasi itu pada K${koord(kx, ky)}.`],
      langkah: [`a = ${kur(x + a, x)} = ${tanda(a)}, b = ${kur(y + b, y)} = ${tanda(b)}`, `K′ = (${tam(kx, a)}, ${tam(ky, b)})`, `K′${koord(kx + a, ky + b)}`] }; } },
  { id: 'L3-01', level: 3, tp: 'TP3', kognitif: 'C4', tipe: 'pg', indikator: 'Menyelesaikan masalah pemindahan bangun pada denah', soal: 'Panggung persegi panjang pada denah bersudut (−4, −1), (−1, −1), (−1, 1), dan (−4, 1). Panggung digeser sehingga sudut (−4, −1) pindah ke (2, 2). Sudut yang semula di (−1, 1) sekarang berada di …',
    opsi: ['(5, 4)', '(−7, −2)', '(2, 7)', '(2, 2)'], kunci: 0, pembahasan: 'a = 2 − (−4) = 6 dan b = 2 − (−1) = 3. Maka (−1 + 6, 1 + 3) = (5, 4).' },

  { id: 'L4-G1', level: 4, tp: 'TP1', kognitif: 'C4', tipe: 'gen', indikator: 'Pengayaan: bayangan hasil dua translasi berurutan', gen() { const a1 = P(NZ), a2 = P(NZ), x = R(-4, 4), y = R(-3, 3), b1 = P(NZ), b2 = P(NZ), X = x + a1 + a2;
    return { soal: `Titik C${koord(x, y)} ditranslasi oleh T₁${koord(a1, b1)}, lalu hasilnya ditranslasi lagi oleh T₂${koord(a2, b2)}. Absis bayangan akhirnya adalah …`, jawab: X, label: 'absis C″',
      salah: [[x + a1, 'Itu absis setelah translasi pertama saja. Lanjutkan dengan T₂.'], [x + a2, 'Kamu hanya memakai T₂. Kedua translasi harus dipakai.'], [x - a1 - a2, 'Kamu mengurangkan komponen a. Absis selalu ditambah a.']],
      petunjuk: ['Kerjakan T₁ dulu, lalu pakai hasilnya untuk T₂.', `Absis akhir = ${tanda(x)} + (${tanda(a1)}) + (${tanda(a2)}).`],
      langkah: [`Setelah T₁: x′ = ${tam(x, a1)} = ${tanda(x + a1)}`, `Setelah T₂: x″ = ${tam(x + a1, a2)} = ${tanda(X)}`, `Cara cepat: dua translasi sama dengan satu translasi T(a₁ + a₂, b₁ + b₂).`] }; } },
  { id: 'L4-01', level: 4, tp: 'TP2', kognitif: 'C4', tipe: 'pg', indikator: 'Pengayaan: dua translasi yang saling meniadakan',
    soal: 'Rina mentranslasi titik K oleh T(2, 3), lalu hasilnya ditranslasi lagi oleh T(−2, −3). Pernyataan yang paling tepat adalah …',
    opsi: ['K kembali ke posisi awal karena kedua translasi saling meniadakan', 'K bergeser 4 satuan ke kanan', 'K bergeser 6 satuan ke atas', 'Posisi akhir K tidak dapat ditentukan tanpa koordinat K'], kunci: 0,
    pembahasan: 'Gabungannya T(2 + (−2), 3 + (−3)) = T(0, 0), jadi K tidak berpindah dari posisi awal, berapa pun koordinatnya.' }
];
