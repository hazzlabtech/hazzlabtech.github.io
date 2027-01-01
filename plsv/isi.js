/* @file: plsv/isi.js. Seluruh isi materi ini. Mesinnya ada di folder mesin/. */
"use strict";
/* =====================================================================
   ===================  EDIT KONTEN DI SINI  ============================
   Teks boleh memakai HTML sederhana: <b>, <i>, <br>, <sup>, <sub>.
   Contoh isi: Persamaan Linear Satu Variabel (Matematika, Kelas VIII).
   WAKTU: jumlah semua nilai "waktu" (menit) pada SLIDES harus sama dengan
   CONFIG.pertemuan x CONFIG.jp x CONFIG.menitJP. Jika berbeda, jam di atas layar dan Panel guru
   (tab Rencana waktu) memberi peringatan.
   ===================================================================== */
const CONFIG = {
  judul: 'Persamaan Linear Satu Variabel (PLSV)', mapel: 'Matematika', kelas: 'VIII', fase: 'D',
  guru: 'Pak Hazz', sekolah: 'MTs An-Nawawi 01 Berjan', jenjang: 'mts', model: 'discovery',          // 'sd' | 'mts' | 'sma' mengubah warna dan sudut
  id: 'plsv', singkat: 'PLSV', pertemuan: 2, jp: 2, menitJP: 35, positif: true,   // 2 pertemuan x 2 JP x 35 menit = 140 menit (jam pelajaran madrasah 07.20 sampai 07.55). positif: semua jawaban hitungan > 0
  tp: { TP1: 'Memaknai variabel dan penyelesaian persamaan memakai model neraca.', TP2: 'Menyelesaikan PLSV dengan prinsip kesetaraan, lengkap dengan alasan tiap langkah.', TP3: 'Menyusun dan menyelesaikan model PLSV dari masalah sehari-hari, lalu memeriksa jawaban.' },
  kbc: { cinta: ['Cinta Allah Swt. dan Rasul-Nya', 'Cinta Diri dan Sesama Manusia'], dpl: ['Keimanan dan ketakwaan terhadap Tuhan Yang Maha Esa', 'Penalaran kritis'],
    integrasi: 'Neraca yang seimbang mengingatkan perintah menegakkan timbangan dengan adil dan tidak mengurangi takaran (QS. Ar-Rahman: 9). Jujur dalam menimbang dan berjual beli adalah bentuk cinta kepada Allah dan kepada sesama.',
    nilai: { t: 'Mengapa pedagang harus menimbang dengan adil? Sikap adil apa yang bisa kamu lakukan di asrama?', contoh: 'Mengurangi timbangan berarti mengambil hak orang lain. Di asrama, aku bisa membagi makanan kiriman atau giliran piket dengan adil.' } }
};

const SLIDES = [
  { tipe: 'judul', waktu: 2, n: 'Buka', p: 1, judul: CONFIG.judul,
    pasang: w => { adeganPasar(w).tampil(0); $('svg', w).setAttribute('preserveAspectRatio', 'xMidYMid meet'); }, sub: 'Dua kardus jeruk yang tertutup, satu timbangan, dan satu pertanyaan: berapa isinya?',
    catatan: 'Sambut siswa (2 menit). Tekan Mulai jam di atas layar tepat saat pelajaran dimulai, sebelum salam. Tanyakan: kalau kardusnya tertutup, bagaimana cara tahu isinya tanpa membukanya? Jangan dijawab dulu, biarkan rasa penasaran tumbuh.' },

  { tipe: 'materi', id: 'tujuan', waktu: 2, n: 'Buka', p: 1, label: 'Tujuan', judul: 'Apa yang akan kamu capai hari ini?', penanda: 'TP',
    poin: ['Memaknai variabel dan penyelesaian persamaan memakai model neraca.', 'Menyelesaikan PLSV (bentuk ax + b = c, variabel di dua ruas, dan bentuk kurung) dengan alasan tiap langkah.', 'Menyusun dan menyelesaikan model PLSV dari cerita sehari-hari, lalu memeriksa jawabannya.'],
    catatan: 'Baca tiga tujuan, minta siswa menyebutkan kata kerjanya (memaknai, menyelesaikan, menyusun). Di akhir pelajaran siswa menilai dirinya terhadap tiga tujuan ini. Sesuaikan rumusan dengan CP/ATP sekolah; kesesuaian dengan dokumen resmi belum dicocokkan.' },

  { tipe: 'cek', id: 'cek', waktu: 8, n: 'Buka', p: 1, label: 'Cek awal', judul: 'Seberapa isi gelasmu hari ini?', gelas: 'Gelas setiap orang tidak sama penuh, dan itu wajar. Kita lihat dulu isinya, lalu kita isi bersama.',
    soal: 'Kerjakan tiga soal ini di buku, sendiri, 3 menit. Tidak dinilai.',
    butir: [{ t: 'Isi titik-titik: … + 3 = 11', j: '8, karena 8 + 3 = 11' }, { t: 'Hitung 2 × 4 + 3', j: '11, kalikan dulu baru tambah' }, { t: 'Sederhanakan 5x − 2x', j: '3x, seperti 5 kardus diambil 2 kardus' }],
    jalur: ['Mulai dari soal dasar dengan petunjuk', 'Soal inti, dua ruas dan kurung', 'Soal cerita, lalu membantu teman'],
    catatan: 'Asesmen awal untuk diferensiasi menurut kesiapan. Siswa mengoreksi sendiri, lalu menulis nama jalurnya di buku. Hitung dengan angkat tangan dan masukkan jumlahnya; angkanya muncul lagi di slide Latihan bertingkat (tanpa nama siswa). Jalur bukan label tetap: siswa pindah jalur begitu siap. Jika lebih dari separuh kelas hanya benar 0 atau 1, ulas dulu operasi bilangan sebelum lanjut.' },

  { tipe: 'cerita', id: 'cerita', waktu: 6, n: 'Niteni', p: 1, label: 'Dunia nyata', judul: 'Di kios jeruk', adegan: adeganPasar, detik: 60,
    kisah: ['Pak Hazz membeli jeruk untuk para santri. Ada dua kardus yang isinya sama, dan keduanya masih tertutup.', 'Penjual menaruh kedua kardus itu di piringan kiri. Timbangan langsung turun.', 'Penjual menambahkan tiga jeruk sebagai bonus.', 'Di piringan kanan ia menaruh jeruk satu per satu, sampai timbangan rata.'],
    tanya: '<b>Berapa jeruk di dalam satu kardus?</b> Kardusnya tidak boleh dibuka. Tulis dugaanmu dan alasannya di buku.',
    catatan: 'Stimulus dunia nyata. Sengaja belum ada huruf x dan belum ada persamaan. Jalankan cerita satu langkah demi satu langkah, biarkan siswa berkomentar. Setelah pertanyaan muncul, beri 60 detik berpikir sendiri, lalu bandingkan dengan teman sebelah. Kumpulkan dugaan tanpa menyatakan benar atau salah.' },

  { tipe: 'jembatan', id: 'jembatan', waktu: 6, n: 'Niteni', p: 1, label: 'Dari nyata ke model', judul: 'Bagaimana cerita itu ditulis dengan matematika?',
    adegan: w => { adeganPasar(w).tampil(3); }, soal: 'Sebutkan bendanya, lalu ganti dengan lambang.',
    peta: [['2 kardus tertutup, isinya sama', '2x'], ['3 jeruk lepas ditambahkan', '+ 3'], ['Timbangan rata', '='], ['11 jeruk di kanan', '11']],
    model: (w, k) => { w.innerHTML = `<p class="jadi">${['2x', '+ 3', '=', '11'].map((t, i) => `<i class="${i < k ? 'ada' : ''}">${t}</i>`).join('')}</p><div class="svg"></div>`; if (k === 4) papanNeraca($('.svg', w), { L: { x: 2, c: 3 }, R: { x: 0, c: 11 }, x: 4 }); },
    anggap: 'kardus kosong tidak punya berat, dan semua jeruk sama berat.',
    catatan: 'Jembatan dari dunia nyata ke model. Sebelum tiap baris dibuka, tanyakan: benda ini kita ganti dengan apa? Tekankan bahwa x adalah banyak jeruk di dalam satu kardus, bukan kardusnya. Bahas anggapannya: di dunia nyata kardus punya berat, model matematika menyederhanakan.' },

  { tipe: 'simulasi', id: 'eks1', waktu: 8, n: 'Niteni', p: 1, label: 'Eksplorasi 1', judul: 'Kapan neraca seimbang?',
    soal: 'Uji dugaanmu di kios tadi. Geser isi 1 kardus, amati neracanya, dan catat minimal 3 percobaan. <b>Kapan kedua piringan sama berat?</b>', minCatat: 3,
    slider: [{ k: 'x', label: 'Isi 1 kardus (x)', min: 1, max: 8, val: 2 }],
    hasil: v => { const kiri = 2 * v.x + 3; return [['Neraca', kiri === 11 ? '✓ Seimbang' : kiri < 11 ? 'Miring ke kanan (kiri ringan)' : 'Miring ke kiri (kiri berat)']]; },
    kolom: ['x', 'Kiri: 2x + 3', 'Kanan', 'Neraca'], baris: v => { const kiri = 2 * v.x + 3; return [v.x, kiri, 11, kiri === 11 ? 'Seimbang' : kiri < 11 ? 'Kiri ringan' : 'Kiri berat']; },
    pasang: w => { const n = neracaPersamaan(w, { L: { x: 2, c: 3 }, R: { x: 0, c: 11 }, x: 2, isi: true, total: true }); return { tandai() {}, perbarui: v => n.setX(v.x) }; },
    temuan: 'Neraca hanya seimbang saat satu kardus berisi 4 jeruk. Nilai x yang membuat kedua ruas sama itulah penyelesaian persamaan 2x + 3 = 11.',
    catatan: 'Inti: siswa menemukan sendiri arti penyelesaian. Minta menebak sebelum menggeser. Pancing: adakah nilai x lain yang juga membuat seimbang? Mengapa kamu yakin hanya satu? Jika siswa sudah menemukan x = 4 sebelum 3 data, minta mereka mencatat data lain sebagai bukti.' },

  { tipe: 'flipcard', id: 'istilah', waktu: 4, n: 'Niteni', p: 1, label: 'Istilah', judul: 'Kenali istilahnya',
    kartu: [{ d: 'Variabel', b: 'Huruf (misalnya x) yang mewakili bilangan yang belum diketahui. Di neraca: isi satu kardus.' },
            { d: 'Koefisien', b: 'Angka di depan variabel. Pada 3x, koefisiennya 3 (ada 3 kardus).' },
            { d: 'Konstanta', b: 'Suku tanpa variabel. Pada 3x + 5, konstantanya 5 (jeruk lepas).' },
            { d: 'Ruas', b: 'Sisi kiri atau sisi kanan tanda sama dengan (piringan kiri atau kanan).' },
            { d: 'Penyelesaian', b: 'Nilai variabel yang membuat kedua ruas sama. Pada 2x + 3 = 11, penyelesaiannya x = 4.' },
            { d: 'Persamaan setara', b: 'Persamaan yang penyelesaiannya sama, misalnya 2x + 3 = 11 dan 2x = 8.' }],
    catatan: 'Minta siswa menebak arti tiap istilah dari gambar neraca sebelum kartu dibuka. Hubungkan setiap istilah dengan benda di neraca.' },

  { tipe: 'neraca', id: 'eks2', waktu: 10, n: 'Niteni', p: 1, label: 'Eksplorasi 2', judul: 'Apa yang boleh dilakukan pada neraca?', minCatat: 3,
    awal: { L: { x: 3, c: 5 }, R: { x: 1, c: 15 }, x: 5 },
    soal: 'Sisakan <b>satu kardus</b> sendirian di satu piringan dan jeruk saja di piringan lain, tetapi neraca harus tetap <b>seimbang</b>. Ketuk atau seret benda ke meja.',
    temuan: 'Selama jumlah yang diambil sama di kedua piringan, neraca tetap seimbang dan nilai x tidak berubah (akhirnya 2 kardus = 10 jeruk, jadi x = 5). Begitu satu piringan saja yang diubah, neraca miring dan persamaannya tidak lagi setara.',
    catatan: 'Prinsip kesetaraan ditemukan lewat manipulasi. Variasi: bentuk berbeda dari Eksplorasi 1, tetapi aturan neracanya sama. Minta satu siswa maju memindahkan benda; sesekali biarkan ia mengambil dari satu piringan saja supaya kelas melihat neraca miring. Daftar persamaan setara tertulis otomatis. Tombol Soal baru membuat neraca lain. Tanyakan: apa yang akan terjadi pada x yang kita cari jika kita curang?' },

  { tipe: 'konsep', id: 'konsep', waktu: 6, n: 'Niteni', p: 1, label: 'Konsep', judul: 'Bagaimana aturan menyelesaikan PLSV?',
    tab: [{ n: 'Definisi', h: '<p class="lead">Persamaan linear satu variabel (PLSV) adalah kalimat dengan tanda <b>=</b> yang memuat <b>satu variabel</b> berpangkat satu.</p><p class="formula">ax + b = c</p><p>dengan <b>a ≠ 0</b>. Variabel boleh ada di kedua ruas, yaitu <b>ax + b = cx + d</b> (asal a ≠ c). <b>Penyelesaian</b> adalah nilai x yang membuat kedua ruas sama.</p><p class="soft">Di neraca: a = banyak kardus, b = jeruk lepas, tanda = berarti seimbang.</p>' },
          { n: 'Prinsip kesetaraan', h: '<p class="lead">Neraca tetap seimbang jika kedua piringan diubah dengan cara yang sama.</p><p class="formula">A = B &nbsp;⇒&nbsp; A ± k = B ± k</p><p>Kedua ruas boleh <b>ditambah</b> atau <b>dikurangi</b> bilangan yang sama. Kedua ruas juga boleh <b>dikali</b> atau <b>dibagi</b> bilangan yang sama, <b>asal bukan nol</b>. Hasilnya persamaan setara, penyelesaiannya tidak berubah.</p>' },
          { n: 'Langkah baku', h: '<ol><li>Buka kurung bila ada.</li><li>Kumpulkan suku x di satu ruas (ambil kardus yang sama dari kedua ruas).</li><li>Kumpulkan angka di ruas lainnya.</li><li>Bagi kedua ruas dengan koefisien x.</li><li>Periksa: masukkan hasil ke persamaan awal.</li></ol><p class="soft">Di setiap langkah, tulis dulu apa yang dilakukan pada <b>kedua ruas</b>, baru hasilnya.</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Mengubah satu ruas saja.</b> Mengurangi 3 hanya di kiri membuat neraca miring.</li><li><b>Salah tanda saat memindah angka.</b> Dari x + 7 = 15, hasilnya x = 15 − 7, bukan 15 + 7.</li><li><b>Kurung tidak dibuka penuh.</b> 2(x + 3) = 2x + 6, bukan 2x + 3.</li><li><b>Membagi sebagian suku.</b> Dari 2x + 6 = 16, tidak boleh menulis x + 6 = 8.</li><li><b>Tidak memeriksa jawaban.</b> Substitusi hanya sebentar dan menangkap sebagian besar kesalahan.</li></ul>' }],
    catatan: 'Hubungkan temuan siswa di dua eksplorasi dengan bahasa formal (5 menit). Gunakan tab Salah kaprah untuk meluruskan miskonsepsi sebelum latihan. Tegaskan mengapa pembagi tidak boleh nol.' },

  { tipe: 'langkah', id: 'contoh', waktu: 8, n: 'Nirokke', p: 1,
    gambar: papanPersamaan([[0, '5x − 3', '2x + 9'], [2, '5x <u>− 2x</u> − 3', '2x <u>− 2x</u> + 9', 'asal', '− 2x'], [2, '3x − 3', '9'], [3, '3x − 3 <u>+ 3</u>', '9 <u>+ 3</u>', 'asal', '+ 3'], [3, '3x', '12'], [4, '3x <u>: 3</u>', '12 <u>: 3</u>', 'asal', ': 3'], [4, 'x', '4'], [5, '5(4) − 3 = 17', '2(4) + 9 = 17', '✓']], 'Salin juga baris merah. Baris itu menunjukkan asal-usul baris di bawahnya.'), label: 'Contoh', judul: 'Bagaimana langkah menyelesaikan 5x − 3 = 2x + 9?',
    soal: 'Selesaikan <b>5x − 3 = 2x + 9</b> dan tulis alasan tiap langkah. Perhatikan: ada tanda negatif di ruas kiri.',
    langkah: [['Kenali bentuk dan tujuan', 'Kardus x ada di kedua ruas dan ada −3 di kiri. Kumpulkan x dulu.'], ['Kurangi 2x di kedua ruas: 3x − 3 = 9', 'Kiri: 5x − 2x = 3x. Kanan: 2x − 2x = 0, tersisa 9.'], ['Tambah 3 di kedua ruas: 3x = 12', 'Kiri: −3 + 3 = 0, tersisa 3x. Kanan: 9 + 3 = 12.'],
              ['Bagi kedua ruas dengan 3: x = 4', 'Kiri: 3x : 3 = x. Kanan: 12 : 3 = 4.'], ['Periksa dengan substitusi', 'Kiri: 5(4) − 3 = 17. Kanan: 2(4) + 9 = 17. Sama, jadi x = 4 benar.']],
    catatan: 'Nirokke: guru mencontohkan, siswa menirukan di buku. Baris merah adalah asal-usul langkah; minta siswa menyalinnya juga supaya catatannya bisa dibaca ulang di rumah. Sebelum membuka tiap langkah, tanyakan: menurutmu langkah berikutnya apa, dan mengapa? Langkah terakhir (periksa) sering dilewati siswa; beri penekanan. Jika waktu mepet, buka dua langkah sekaligus tetapi jangan lewati alasan.' },

  { tipe: 'penentu', id: 'penentu1', waktu: 5, n: 'Nirokke', p: 1, label: 'Penentu', judul: 'Persamaan mana yang setara?', tp: ['TP1', 'TP2'], ulang: 'eks2',
    soal: [{ id: 'P-01', tp: 'TP2', soal: 'Persamaan mana yang setara dengan 3x + 6 = 18?', kunci: 0, alasan: 'Kedua ruas dikurangi 6, sehingga 3x = 12. Penyelesaian keduanya sama, x = 4.',
             opsi: [{ t: '3x = 12' }, { t: '3x = 24', s: 'Angka 6 dikurangkan di kiri, tetapi ditambahkan di kanan. Neracanya miring.' }, { t: 'x + 6 = 6', s: 'Yang dibagi 3 hanya 3x dan 18. Angka 6 juga harus dibagi 3.' }, { t: '9x = 18', s: 'Kardus dan jeruk lepas digabung. 3x dan 6 bukan suku sejenis.' }] },
           { id: 'P-02', tp: 'TP2', soal: 'Persamaan mana yang setara dengan 4x − 8 = 20?', kunci: 0, alasan: 'Kedua ruas ditambah 8, sehingga 4x = 28. Penyelesaian keduanya sama, x = 7.',
             opsi: [{ t: '4x = 28' }, { t: '4x = 12', s: 'Angka 8 dikurangkan lagi di kanan. Untuk menetralkan −8, kedua ruas ditambah 8.' }, { t: 'x − 8 = 5', s: 'Yang dibagi 4 hanya 4x dan 20. Angka 8 juga harus dibagi 4.' }, { t: '−4x = 20', s: '4x dan 8 digabung menjadi −4x. Keduanya bukan suku sejenis.' }] },
           { id: 'P-03', tp: 'TP1', soal: 'Lima kantong berisi kelereng sama banyak. Seluruhnya 30 kelereng, ditulis 5x = 30. Apa arti x?', kunci: 0, alasan: 'x mewakili banyak kelereng dalam satu kantong, yaitu 6.',
             opsi: [{ t: 'banyak kelereng dalam satu kantong' }, { t: 'banyak kantong kelereng', s: 'Banyak kantong sudah ditulis sebagai koefisien, yaitu 5.' }, { t: 'banyak kelereng seluruhnya', s: 'Banyak seluruhnya sudah ditulis di ruas kanan, yaitu 30.' }, { t: 'singkatan dari kata kelereng', s: 'Huruf x mewakili bilangan, bukan nama benda.' }] }],
    catatan: 'Pertanyaan penentu: hasilnya menentukan lanjut atau mengulang. 1 menit berpikir sendiri, angkat kartu bersama, hitung, buka jawaban. 80% ke atas: lanjut. 50 sampai 79%: murid saling menjelaskan alasan 2 menit, lalu soal lain. Di bawah 50%: kembali ke neraca (tombol Ulang). Setiap opsi salah mewakili satu salah paham, jadi yang dibahas adalah alasannya, bukan siapa yang salah. Tanpa kartu: jari 1 sampai 4.' },

  { tipe: 'ingat', id: 'tiket', waktu: 5, n: 'Tiket', p: 1, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP2', durasi: 180,
    ajakan: 'Kerjakan sendiri di selembar kertas. Hasilnya dipakai untuk menyiapkan pertemuan berikutnya.',
    soal: [{ t: 'Apakah x = 5 penyelesaian dari 4x − 7 = 13? Tunjukkan.', j: 'Ya, karena 4(5) − 7 = 13.' }, { t: 'Selesaikan 2x + 9 = 25.', j: '2x = 16, jadi x = 8.' }, { t: 'Selesaikan 5x − 4 = 2x + 11, lalu periksa.', j: '3x = 15, jadi x = 5. Kedua ruas bernilai 21.' }],
    catatan: 'Tiga menit mengerjakan, dua menit mencocokkan. Minta murid yang benar 2 atau 3 soal mengangkat tangan, lalu ketik jumlahnya. Bila di bawah 80%, tujuan ini ditandai "perlu diulang" saat pertemuan diakhiri lewat Ruang guru, dan soal pembuka berikutnya mengambil dari sana.' },

  { tipe: 'ingat', id: 'ingat', waktu: 5, n: 'Ingat', p: 2, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180,
    soal: [{ t: 'Dengan kata-katamu sendiri: apa artinya <b>penyelesaian</b> sebuah persamaan?', j: 'Nilai variabel yang membuat kedua ruas sama.' }, { t: 'Selesaikan 3x + 5 = 23. Tulis alasan tiap langkah.', j: '3x = 18 (kedua ruas dikurangi 5), x = 6 (kedua ruas dibagi 3).' }, { t: 'Mengapa 5x + 1 = 3x + 9 boleh ditulis 2x + 1 = 9?', j: 'Karena kedua ruas dikurangi 3x, jadi neraca tetap seimbang.' }, { t: 'Soal lama kelas VII: hitung −3 + 8 − 10.', j: '−5' }],
    catatan: 'Mengingat tanpa membuka catatan menguatkan ingatan lebih baik daripada membaca ulang. Tidak dinilai. Buku ditutup, 3 menit menulis, 2 menit mencocokkan. Nomor 4 sengaja dari materi lama.' },

  { tipe: 'lengkapi', id: 'lengkapi', waktu: 9, n: 'Nirokke', p: 2, label: 'Lengkapi langkah', judul: 'Bantuannya makin sedikit. Langkahmu makin banyak.',
    tahap: [{ n: 'Tinggal satu', kosong: 1, soal: 'Selesaikan 4x + 7 = 31.', baris: [['4x + 7 = 31', 'persamaan awal'], ['4x = 24', 'kedua ruas dikurangi 7'], ['x = 6', 'kedua ruas dibagi 4'], ['4(6) + 7 = 31', 'periksa pada persamaan awal']], tanya: 'mengapa 7 dikurangkan dulu, baru dibagi 4?' },
            { n: 'Tinggal dua', kosong: 2, soal: 'Selesaikan 7x − 4 = 3x + 16.', baris: [['7x − 4 = 3x + 16', 'persamaan awal'], ['4x − 4 = 16', 'kedua ruas dikurangi 3x'], ['4x = 20', 'kedua ruas ditambah 4'], ['x = 5', 'kedua ruas dibagi 4'], ['7(5) − 4 = 31 dan 3(5) + 16 = 31', 'periksa kedua ruas']], tanya: 'apa yang terjadi kalau 3x dikurangkan dari ruas kanan saja?' },
            { n: 'Mulai dari kurung', kosong: 4, soal: 'Selesaikan 3(x + 2) = x + 14.', baris: [['3(x + 2) = x + 14', 'persamaan awal'], ['3x + 6 = x + 14', 'kurung dibuka, 3 dikalikan ke x dan ke 2'], ['2x + 6 = 14', 'kedua ruas dikurangi x'], ['2x = 8', 'kedua ruas dikurangi 6'], ['x = 4', 'kedua ruas dibagi 2'], ['3(4 + 2) = 18 dan 4 + 14 = 18', 'periksa kedua ruas']], tanya: 'mengapa angka 2 di dalam kurung ikut dikalikan 3?' },
            { n: 'Sendiri', kosong: 5, soal: 'Lima kantong beras dan 4 kg beras lepas sama beratnya dengan dua kantong beras dan 25 kg beras lepas. Berapa berat satu kantong?', baris: [['5x + 4 = 2x + 25', 'x = berat satu kantong (kg)'], ['3x + 4 = 25', 'kedua ruas dikurangi 2x'], ['3x = 21', 'kedua ruas dikurangi 4'], ['x = 7', 'kedua ruas dibagi 3, jadi 7 kg'], ['5(7) + 4 = 39 dan 2(7) + 25 = 39', 'periksa kedua ruas']], tanya: 'bagian cerita mana yang menjadi 5x, dan mana yang menjadi 4?' }],
    catatan: 'Bantuan dikurangi sedikit demi sedikit. Murid menulis dulu di buku, baru baris dibuka. Bila tahap 2 sudah lancar untuk hampir semua murid, langsung lompat ke tahap 4. Bila masih banyak yang macet, ulangi slide Contoh dengan angka lain.' },

  { tipe: 'penentu', id: 'penentu2', waktu: 5, n: 'Nirokke', p: 2, label: 'Penentu', judul: 'Sesudah suku x dikumpulkan', tp: ['TP2'], ulang: 'lengkapi',
    soal: [{ id: 'P-04', tp: 'TP2', soal: 'Suku x pada 6x − 5 = 2x + 7 dikumpulkan di ruas kiri. Hasilnya …', kunci: 0, alasan: 'Kedua ruas dikurangi 2x: 6x − 2x = 4x, sehingga 4x − 5 = 7.',
             opsi: [{ t: '4x − 5 = 7' }, { t: '8x − 5 = 7', s: '2x di ruas kanan ditambahkan ke kiri. Yang benar dikurangkan dari kedua ruas.' }, { t: '4x − 5 = 2x + 7', s: 'Hanya ruas kiri yang dikurangi 2x. Ruas kanan juga harus dikurangi 2x.' }, { t: '4 − 5 = 7', s: 'Huruf x ikut hilang. 6x − 2x adalah 4x, seperti 6 kardus diambil 2 kardus.' }] },
           { id: 'P-05', tp: 'TP2', soal: 'Suku x pada 7x + 3 = 4x + 15 dikumpulkan di ruas kiri. Hasilnya …', kunci: 0, alasan: 'Kedua ruas dikurangi 4x: 7x − 4x = 3x, sehingga 3x + 3 = 15.',
             opsi: [{ t: '3x + 3 = 15' }, { t: '11x + 3 = 15', s: '4x di ruas kanan ditambahkan ke kiri. Yang benar dikurangkan dari kedua ruas.' }, { t: '3x + 3 = 4x + 15', s: 'Hanya ruas kiri yang dikurangi 4x. Ruas kanan juga harus dikurangi 4x.' }, { t: '3 + 3 = 15', s: 'Huruf x ikut hilang. 7x − 4x adalah 3x.' }] },
           { id: 'P-06', tp: 'TP2', soal: 'Persamaan mana yang setara dengan 3(x + 4) = 21?', kunci: 0, alasan: 'Angka 3 dikalikan ke x dan ke 4: 3x + 12 = 21.',
             opsi: [{ t: '3x + 12 = 21' }, { t: '3x + 4 = 21', s: 'Angka 3 hanya dikalikan ke x. Angka 4 di dalam kurung belum dikalikan.' }, { t: '3x + 7 = 21', s: 'Angka 3 dan 4 dijumlahkan. Di depan kurung, 3 berarti dikali.' }, { t: 'x + 12 = 21', s: 'Angka 3 hanya dikalikan ke 4. Variabel x juga harus dikalikan 3.' }] }],
    catatan: 'Penentu sebelum kerja mandiri. Bila di bawah 80%, murid di jalur Mengisi dan Menambah mulai dari tahap 2 pada slide Lengkapi langkah. Soal lain tersedia untuk mengecek ulang.' },

  { tipe: 'variasi', id: 'variasi', waktu: 8, n: 'Nirokke', p: 2, label: 'Satu soal diubah-ubah', judul: 'Soalnya berubah sedikit. Jawabannya?',
    soal: 'Setiap soal hanya diubah <b>satu bagian</b>. Tebak dulu akibatnya, baru hitung di buku.',
    butir: [{ q: '5x − 3 = 2x + 9', u: 'Soal contoh tadi', j: 'x = 4' }, { q: '5x <mark>+</mark> 3 = 2x + 9', u: 'Tanda di depan 3 berubah', j: '3x = 6, jadi x = 2' }, { q: '5x + 3 = 2x <mark>−</mark> 9', u: 'Tanda di depan 9 berubah', j: '3x = −12, jadi x = −4' }, { q: '<mark>2x − 9</mark> = <mark>5x + 3</mark>', u: 'Kedua ruas ditukar', j: 'x = −4, sama seperti sebelumnya' }, { q: '5<mark>(</mark>x − 3<mark>)</mark> = 2x + 9', u: 'Ada tanda kurung', j: '5x − 15 = 2x + 9, jadi x = 8' }],
    tetap: 'caranya. Kumpulkan x di satu ruas, kumpulkan angka di ruas lain, bagi, lalu periksa. Menukar kedua ruas tidak mengubah jawaban.',
    catatan: 'Bianshi, pembelajaran dengan variasi yang lazim di kelas matematika Tiongkok (satu soal banyak perubahan). Kuncinya satu bagian saja yang berubah, sehingga siswa melihat akibatnya. Alur tiap soal: baca, tebak, hitung di buku, cek. Jangan melompati tebakan. Baris ke-3 memberi jawaban negatif: tanyakan apakah x negatif masuk akal untuk kardus jeruk.' },

  { tipe: 'jalur', id: 'jalur', waktu: 14, n: 'Nirokke', p: 2, label: 'Latihan bertingkat', judul: 'Isi gelasmu dari tempatmu sekarang', durasi: 660, banyak: [3, 3, 2],
    soal: 'Kerjakan soal di jalurmu. <b>Tulis baris asal-usulnya</b>, seperti baris merah tadi.',
    tugas: ['Boleh memakai petunjuk dan gambar neraca. Dua benar tanpa petunjuk? Pindah ke Menambah.', 'Tulis alasan tiap langkah. Dua benar berturut-turut? Pindah ke Berbagi.', 'Selesaikan, lalu dampingi satu teman di jalur Mengisi. Beri pertanyaan, bukan jawaban.'],
    catatan: 'Diferensiasi proses: tujuan sama, titik mulai dan bantuannya berbeda. 11 menit kerja, 3 menit mencocokkan. Dampingi dulu kelompok Mengisi. Tombol Petunjuk dan Jawaban bekerja per jalur. Soal baru mengganti semua soal dengan angka lain.' },

  { tipe: 'tinjau', id: 'tinjau', waktu: 5, n: 'Nirokke', p: 2, label: 'Buku salah', judul: 'Di baris mana jawabannya mulai salah?',
    kasus: { soal: 'Seorang siswa menyelesaikan 2(x + 3) = 16.', s: '2(x + 3) = 16', baris: ['2(x + 3) = 16', '2x + 3 = 16', '2x = 13', 'x = 6,5'], salah: 1, sebab: 'Angka 2 harus dikalikan dengan x <b>dan</b> dengan 3: 2(x + 3) = 2x + 6.', singkat: '3 lupa dikalikan 2', benar: '2x + 6 = 16, lalu 2x = 10, jadi x = 5' },
    catatan: 'Cuoti ben (buku salah) adalah kebiasaan belajar siswa di Tiongkok: kesalahan dicatat beserta sebabnya, lalu dikerjakan ulang. Siswa mencari baris pertama yang salah, kemudian menulis satu kesalahannya sendiri dari latihan bertingkat dengan empat baris yang sama. Bila kuis pada bagian Tambahan dipakai, slide ini juga menampilkan soal yang salah dari kuis, benar-salah, dan latihan, lengkap dengan penyebab dan perbaikannya. Minta siswa memilih satu kesalahan, menjelaskan penyebabnya kepada teman, lalu mengerjakan ulang soal serupa di slide Latihan.' },

  { tipe: 'juara', id: 'juara', waktu: 9, n: 'Nambahi', p: 2, label: 'Soal juara', judul: 'Pilih satu soal, pikirkan sampai tuntas', durasi: 300,
    aturan: 'Lima menit tanpa petunjuk. Tulis yang sudah dicoba, termasuk yang gagal. Baru sesudah itu buka petunjuk pertama.',
    soal: [{ id: 'J-01', tp: 'TP3', judul: 'Dua tempat fotokopi', t: 'Tempat A meminta Rp250 per lembar dan ongkos jilid Rp2.000. Tempat B meminta Rp200 per lembar dan ongkos jilid Rp5.000.<br><br><b>a.</b> Pada berapa lembar biayanya sama?<br><b>b.</b> Untuk 90 lembar, mana yang lebih murah, dan berapa selisihnya?<br><b>c.</b> Tulis saran untuk temanmu: kapan memilih A, kapan memilih B?', petunjuk: ['Misalkan banyak lembar n. Tulis biaya di A dan di B sebagai bentuk aljabar.', 'Biaya sama berarti kedua bentuk itu dihubungkan dengan tanda sama dengan.'],
             jawab: '<b>a.</b> 250n + 2.000 = 200n + 5.000, jadi 50n = 3.000 dan n = 60 lembar. <b>b.</b> A: Rp24.500, B: Rp23.000. B lebih murah Rp1.500. <b>c.</b> Kurang dari 60 lembar pilih A, lebih dari 60 lembar pilih B.' },
           { id: 'J-02', tp: 'TP3', judul: 'Tiga bilangan genap', t: 'Tiga bilangan genap berurutan dijumlahkan. Hasilnya 10 kurangnya dari empat kali bilangan terkecil.<br><br><b>a.</b> Tentukan ketiga bilangan itu.<br><b>b.</b> Budi memisalkan bilangan yang di tengah sebagai x. Apakah jawabannya akan sama? Buktikan.', petunjuk: ['Bila bilangan terkecil n, dua bilangan genap berikutnya n + 2 dan n + 4.', '"10 kurangnya dari empat kali n" ditulis 4n − 10.'],
             jawab: '<b>a.</b> 3n + 6 = 4n − 10, jadi n = 16. Bilangannya 16, 18, 20. Jumlahnya 54 dan 4(16) − 10 = 54. <b>b.</b> Sama. 3x = 4(x − 2) − 10, jadi x = 18 dan bilangannya tetap 16, 18, 20.' },
           { id: 'J-03', tp: 'TP2', judul: 'Bilangan k yang hilang', t: 'Perhatikan persamaan 3(x + 2) + k = 3x + 10.<br><br><b>a.</b> Berapa k agar persamaan benar untuk <b>semua</b> nilai x?<br><b>b.</b> Bila k = 1, berapa penyelesaiannya? Jelaskan dengan gambar neraca.', petunjuk: ['Buka kurung dulu, lalu bandingkan ruas kiri dan kanan.', 'Banyak kardus di kedua piringan sama. Apa yang menentukan neraca itu seimbang?'],
             jawab: '<b>a.</b> 3x + 6 + k = 3x + 10, jadi 6 + k = 10 dan k = 4. <b>b.</b> 3x + 7 = 3x + 10 menjadi 7 = 10. Tidak pernah benar, jadi tidak ada penyelesaian: kardusnya sama banyak, jeruk lepasnya berbeda.' }],
    catatan: 'Soal bernalar setingkat seleksi. Harga pada soal 1 hanya ilustrasi. Semua murid mencoba, tidak hanya jalur Berbagi: yang belum selesai menuliskan langkah pertama yang masuk akal. Yang dihargai adalah usaha yang tertulis dan alasannya. Soal yang tidak terpakai menjadi tugas asrama.' },

  { tipe: 'diskusi', id: 'tantangan', waktu: 10, n: 'Nambahi', p: 2, label: 'Tantangan', judul: 'Dari cerita ke persamaan, lalu rancang soalmu', durasi: 420, pasang: w => { w.innerHTML = neraca({ x: 4, c: 3 }, { x: 0, c: 35 }, 8, {}) + '<p class=cap>Bulatan mewakili spidol lepas.</p>'; },
    soal: 'Pak Hazz membeli <b>4 kardus spidol</b> yang isinya sama dan <b>3 spidol lepas</b>. Seluruhnya ada <b>35 spidol</b>. Berapa isi satu kardus? <b>Lalu tambahkan karyamu sendiri.</b> Pilih satu:',
    langkah: ['<b>Soal cerita</b> dari pasar atau pondok, lengkap dengan kuncinya.', '<b>Soal ax + b = cx + d</b> yang jawabannya x = 6.', '<b>Penjelasan</b> untuk adik kelas: mengapa kedua ruas harus diubah bersama?'],
    jawab: 'x = 8 spidol per kardus (4(8) + 3 = 35). Contoh rancangan: 5x + 2 = 2x + 20. Saat x = 6, kiri 5(6) + 2 = 32 dan kanan 2(6) + 20 = 32. Tukarkan soalmu dengan teman dan selesaikan.',
    catatan: 'Nambahi dan diferensiasi produk: siswa memilih bentuk karyanya, penilaiannya sama (benar, jelas, ada alasan). 7 menit bekerja, 3 menit bertukar karya. Perluasan: siswa mengubah cerita menjadi model, lalu menjadi pembuat soal. Siswa yang cepat boleh merancang soal dengan kurung.' },

  { tipe: 'refleksi', id: 'refleksi', waktu: 4, n: 'Tutup', p: 2, label: 'Refleksi', judul: 'Sekarang, seberapa penuh gelasmu?',
    tujuan: [{ t: 'Aku bisa menjelaskan arti variabel dan penyelesaian persamaan memakai neraca.', ulang: 'eks1' }, { t: 'Aku bisa menyelesaikan PLSV dan menjelaskan alasan tiap langkah.', ulang: 'contoh' }, { t: 'Aku bisa mengubah cerita menjadi persamaan dan menyelesaikannya.', ulang: 'tantangan' }],
    tiket: 'Jelaskan kepada temanmu: <b>mengapa jeruk yang diambil dari satu piringan harus diambil sama banyak dari piringan lain?</b>',
    contoh: 'Tanda sama dengan berarti kedua ruas bernilai sama, seperti neraca yang seimbang. Jika hanya satu sisi yang diubah, neraca miring dan kedua ruas tidak lagi sama, sehingga nilai x yang kita hitung ikut salah. Mengubah kedua ruas dengan cara yang sama menjaga kesetaraan.',
    catatan: 'Tiga menit: penilaian diri 1 menit, tiket keluar 2 menit. Siswa yang menjawab Belum paham diarahkan mengulang slide terkait, lalu dicatat untuk remedial.' },

  { tipe: 'rekap', waktu: 1, n: 'Tutup', p: 2, label: 'Rekap', judul: 'Hasil belajarmu hari ini',
    catatan: 'Tutup dengan menunjukkan rekap poin dan lencana. Tanyakan satu hal yang paling mengubah cara berpikir siswa hari ini.' },

  { tipe: 'langkah', id: 'papan', waktu: 0, n: 'Tambahan', p: 0,
    gambar: papanPersamaan([[0, '4(x + 1)', '2x + 10'], [1, '4 × x + 4 × 1', '2x + 10', 'asal'], [1, '4x + 4', '2x + 10'], [2, '4x <u>− 2x</u> + 4', '2x <u>− 2x</u> + 10', 'asal', '− 2x'], [2, '2x + 4', '10'], [3, '2x + 4 <u>− 4</u>', '10 <u>− 4</u>', 'asal', '− 4'], [3, '2x', '6'], [4, '2x <u>: 2</u>', '6 <u>: 2</u>', 'asal', ': 2'], [4, 'x', '3'], [5, '4(3 + 1) = 16', '2(3) + 10 = 16', '✓']]), label: 'Ringkasan', judul: 'Papan tulis: langkah baku menyelesaikan PLSV',
    soal: 'Selesaikan <b>4(x + 1) = 2x + 10</b> bersama. Langkah yang sama berlaku untuk semua bentuk <b>ax + b = cx + d</b>.',
    langkah: [['1. Buka kurung', 'Jabarkan semua suku: 4(x + 1) = 4x + 4.'], ['2. Kumpulkan suku x', 'Ambil kardus yang sama dari kedua ruas sampai x tinggal di satu ruas.'], ['3. Kumpulkan angka', 'Ambil jeruk lepas yang sama dari kedua ruas.'],
              ['4. Bagi dengan koefisien x', 'Bagi kedua ruas dengan bilangan yang sama, bukan nol.'], ['5. Periksa', 'Masukkan hasil ke persamaan awal. Kedua ruas harus sama.']],
    catatan: 'Bangun ringkasan bertahap sambil bertanya: apa langkah berikutnya dan mengapa? Siswa menyalin ke buku.' },

  { tipe: 'urutkan', id: 'urut', waktu: 0, n: 'Tambahan', p: 0, label: 'Latihan', judul: 'Susun langkah menyelesaikan bentuk kurung',
    soal: 'Selesaikan <b>2(x + 3) = x + 9</b>. Susun langkahnya. <b>Awas, ada satu langkah pengecoh.</b>',
    langkah: ['Buka kurung: 2(x + 3) = 2x + 6, sehingga 2x + 6 = x + 9.', 'Kurangi kedua ruas dengan x: x + 6 = 9.', 'Kurangi kedua ruas dengan 6: x = 3.', 'Periksa: kiri 2(3 + 3) = 12, kanan 3 + 9 = 12. Sama.'],
    pengecoh: 'Kurangi ruas kiri saja dengan x: x + 6 = x + 9.', pesanPengecoh: 'Langkah itu hanya mengubah satu ruas, sehingga neraca miring dan persamaannya tidak lagi setara. Pengurangan harus dilakukan di kedua ruas.',
    pola: 'Pola berpikirnya: buka kurung, kumpulkan x, kumpulkan angka, lalu periksa.',
    catatan: 'Beri 3 menit kerja berpasangan, 1 menit pembahasan. Tanyakan mengapa pengecoh itu menggoda (kelihatan seperti langkah yang benar).' },

  { tipe: 'benar-salah', id: 'bs', waktu: 0, n: 'Tambahan', p: 0, label: 'Kuis cepat', judul: 'Benar atau salah?',
    pernyataan: [{ t: '2x + 3 = 11 dan 2x = 8 adalah persamaan yang setara.', j: true, a: 'Kedua ruas dikurangi 3, penyelesaiannya tetap x = 4.' },
                 { t: 'Pada 3x = 12, kedua ruas boleh dikali 0 supaya lebih mudah.', j: false, a: 'Dikali 0 membuat kedua ruas menjadi 0 dan informasi tentang x hilang. Yang boleh adalah dikali atau dibagi bilangan bukan nol.' },
                 { t: 'Penyelesaian 5x − 2 = 3x + 6 adalah x = 4.', j: true, a: 'Kiri: 5(4) − 2 = 18. Kanan: 3(4) + 6 = 18.' },
                 { t: 'Bentuk 2(x + 3) sama dengan 2x + 3.', j: false, a: 'Pengali 2 berlaku untuk kedua suku: 2(x + 3) = 2x + 6.' }],
    catatan: 'Siswa menjawab dulu di buku, baru ketuk jawaban. Minta satu siswa menjelaskan alasan setiap pernyataan.' },

  { tipe: 'pasangkan', id: 'pasang', waktu: 0, n: 'Tambahan', p: 0, label: 'Aktivitas', judul: 'Pasangkan persamaan dengan penyelesaiannya',
    instruksi: 'Ketuk satu persamaan di kiri, lalu penyelesaiannya di kanan.',
    pasangan: [{ k: 'x + 9 = 20', r: 'x = 11' }, { k: '4x = 28', r: 'x = 7' }, { k: '3x − 5 = 10', r: 'x = 5' }, { k: '2(x + 1) = 18', r: 'x = 8' }],
    catatan: 'Aktivitas cepat. Dorong siswa memeriksa dengan substitusi, bukan menebak.' },

  { tipe: 'kuis', id: 'kuis', waktu: 0, n: 'Tambahan', p: 0, label: 'Kuis', judul: 'Cek pemahamanmu', jumlah: { 1: 2, 2: 2, 3: 1 },
    catatan: 'Lima soal acak berjenjang dari bank soal. Soal salah otomatis masuk ke slide Buku salah. Matikan kunci jawaban di Panel guru sebelum siswa mengerjakan.' },

  { tipe: 'cara', id: 'cara', waktu: 0, n: 'Tambahan', p: 0, label: 'Satu soal, banyak cara', judul: 'Bisakah 3(x + 2) = 18 diselesaikan dengan cara lain?',
    soal: 'Selesaikan dulu dengan caramu sendiri. Setelah itu bandingkan.',
    cara: [{ n: 'buka kurung dulu', ket: 'Selalu bisa dipakai, langkahnya lebih banyak.', g: () => tulisBaris([[0, '3(x + 2)', '18'], [0, '3x + 6', '18'], [0, '3x + 6 <u>− 6</u>', '18 <u>− 6</u>', 'asal'], [0, '3x', '12'], [0, '3x <u>: 3</u>', '12 <u>: 3</u>', 'asal'], [0, 'x', '4']]) },
           { n: 'bagi 3 dulu', ket: 'Lebih pendek, enak dipakai kalau 18 habis dibagi 3.', g: () => tulisBaris([[0, '3(x + 2)', '18'], [0, '3(x + 2) <u>: 3</u>', '18 <u>: 3</u>', 'asal'], [0, 'x + 2', '6'], [0, 'x + 2 <u>− 2</u>', '6 <u>− 2</u>', 'asal'], [0, 'x', '4']]) }],
    banding: ['Keduanya benar.', 'Coba 3(x + 2) = 20. Cara 2 menghasilkan pecahan sejak awal, jadi Cara 1 lebih nyaman. Pilih cara setelah melihat angkanya.'],
    catatan: 'Yi ti duo jie (satu soal banyak cara), kebiasaan di kelas matematika Tiongkok. Minta dua siswa menulis caranya di papan tulis sebelum kartu dibuka. Bandingkan: mana lebih pendek, mana lebih aman, kapan cara itu tidak nyaman dipakai.' },

  { tipe: 'latihan', id: 'latihan', waktu: 0, n: 'Tambahan', p: 0, label: 'Latihan tambahan', judul: 'Soal selalu baru',
    levelNama: ['Satu dan dua langkah', 'Dua ruas, tanda negatif, kurung', 'Cerita dan bentuk c − ax'],
    catatan: 'Soal dibangkitkan acak dengan angka berbeda (bukan sekadar urutan). Ini rangkaian variasi: inti konsep tetap, bentuk dan konteks berubah. Umpan balik diagnostik menunjuk kesalahan seperti lupa membagi, salah tanda, atau kurung tidak dibuka penuh. Anjurkan siswa naik level setelah 2 jawaban benar tanpa petunjuk.' }
];

/* BANK SOAL (dipakai Kuis, Latihan, dan Generator paket soal)
   level 1|2|3 · kognitif 'C1'…'C6' · tp kode dari CONFIG.tp
   tipe 'pg'  : opsi[] + kunci (indeks opsi benar). Urutan opsi diacak otomatis.
   tipe 'bs'  : kunci true/false.
   tipe 'gen' : gen() mengembalikan { soal, jawab (bilangan bulat > 0), satuan, label (opsional, teks di kotak jawaban), salah:[[nilai,'pesan diagnosis'],…], petunjuk:[…], langkah:[…] }.
                Angka dibuat acak setiap kali; pengecoh dan pesan salah berasal dari kesalahan umum siswa. */
const BANK = [
  { id: 'L1-G1', level: 1, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menyelesaikan x + b = c', gen() { const x = R(2, 15), b = R(2, 12), c = x + b;
    return { soal: `Selesaikan <b>x + ${b} = ${c}</b>. Nilai x adalah …`, jawab: x, satuan: '', label: 'nilai x',
      salah: [[c + b, `Kamu menjumlahkan ${c} + ${b}. Untuk menghilangkan +${b} di kiri, kedua ruas dikurangi ${b}.`], [c, `${c} adalah isi seluruh ruas kanan. Ambil ${b} jeruk lepas dari kedua ruas lebih dulu.`]],
      petunjuk: [`Bayangkan neraca: 1 kardus dan ${b} jeruk lepas di kiri, ${c} jeruk di kanan.`, `Ambil ${b} jeruk dari kedua piringan.`],
      langkah: [`x + ${b} = ${c}`, `x + ${b} − ${b} = ${c} − ${b}`, `x = ${x}`, `Periksa: ${x} + ${b} = ${c}`] }; } },
  { id: 'L1-G2', level: 1, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menyelesaikan ax = c', gen() { const a = R(2, 9), x = R(2, 12), c = a * x;
    return { soal: `Selesaikan <b>${a}x = ${c}</b>. Nilai x adalah …`, jawab: x, satuan: '', label: 'nilai x',
      salah: [[c - a, `Kamu mengurangi ${a}. Pada ${a}x, ${a} adalah pengali, jadi kedua ruas dibagi ${a}.`], [c * a, `Kamu mengalikan dengan ${a}. Lawan dari kali adalah bagi.`]],
      petunjuk: [`${a}x berarti ${a} kardus berisi ${c} jeruk.`, `Bagi kedua ruas dengan ${a}.`],
      langkah: [`${a}x = ${c}`, `${a}x : ${a} = ${c} : ${a}`, `x = ${x}`, `Periksa: ${a} × ${x} = ${c}`] }; } },
  { id: 'L1-G3', level: 1, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menyelesaikan ax + b = c', gen() { const a = R(2, 6), x = R(2, 12), b = R(1, 15), c = a * x + b;
    return { soal: `Selesaikan <b>${a}x + ${b} = ${c}</b>. Nilai x adalah …`, jawab: x, satuan: '', label: 'nilai x',
      salah: [[c - b, `Langkah pertamamu benar (${a}x = ${c - b}), tetapi itu isi ${a} kardus. Bagi dengan ${a}.`], [(c + b) / a, `Kamu menambah ${b}. Untuk menghilangkan +${b}, kedua ruas dikurangi ${b}.`], [c / a - b, `Kamu membagi ${c} dengan ${a} sebelum mengurangi ${b}. Kurangi ${b} dulu, baru bagi seluruh ruas.`]],
      petunjuk: [`Ambil ${b} jeruk lepas dari kedua piringan.`, `Setelah itu tersisa ${a} kardus. Bagi kedua ruas dengan ${a}.`],
      langkah: [`${a}x + ${b} = ${c}`, `${a}x + ${b} − ${b} = ${c} − ${b}`, `${a}x = ${c - b}`, `${a}x : ${a} = ${c - b} : ${a}`, `x = ${x}`, `Periksa: ${a}(${x}) + ${b} = ${c}`] }; } },
  { id: 'L1-01', level: 1, tp: 'TP1', kognitif: 'C1', tipe: 'pg', indikator: 'Mengenali koefisien', soal: 'Pada 3x + 5 = 20, bilangan 3 disebut …',
    opsi: ['koefisien', 'konstanta', 'variabel', 'penyelesaian'], kunci: 0, pembahasan: 'Koefisien adalah angka di depan variabel. Di neraca, 3x berarti 3 kardus.' },
  { id: 'L1-02', level: 1, tp: 'TP1', kognitif: 'C2', tipe: 'bs', indikator: 'Memeriksa penyelesaian dengan substitusi', soal: 'x = 4 adalah penyelesaian dari 2x + 3 = 11.', kunci: true, pembahasan: 'Substitusi: 2(4) + 3 = 11, kedua ruas sama.' },
  { id: 'L1-03', level: 1, tp: 'TP2', kognitif: 'C2', tipe: 'pg', indikator: 'Memilih langkah pertama yang tepat', soal: 'Langkah pertama yang tepat untuk menyelesaikan x + 7 = 15 adalah …',
    opsi: ['mengurangi kedua ruas dengan 7', 'menambah kedua ruas dengan 7', 'mengurangi ruas kiri dengan 7 saja', 'membagi kedua ruas dengan 7'], kunci: 0, pembahasan: 'Untuk menghilangkan +7 di kiri, kurangi 7 di kedua ruas sehingga x = 8.' },

  { id: 'L2-G1', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menyelesaikan ax − b = c', gen() { const a = R(2, 6), x = R(3, 12), b = R(1, Math.min(9, a * x - 1)), c = a * x - b;
    return { soal: `Selesaikan <b>${a}x − ${b} = ${c}</b>. Nilai x adalah …`, jawab: x, satuan: '', label: 'nilai x',
      salah: [[c - b, `Kamu mengurangi ${b} lagi. Untuk menetralkan −${b}, kedua ruas ditambah ${b}.`], [c + b, `Langkah pertamamu benar (${a}x = ${c + b}), tetapi itu isi ${a} kardus. Bagi dengan ${a}.`], [(c - b) / a, `Tanda −${b} dinetralkan dengan menambah ${b}, bukan mengurangi.`]],
      petunjuk: [`Ruas kiri kurang ${b} jeruk. Netralkan dengan menambah ${b} di kedua ruas.`, `Setelah ditambah, bagi kedua ruas dengan ${a}.`],
      langkah: [`${a}x − ${b} = ${c}`, `${a}x − ${b} + ${b} = ${c} + ${b}`, `${a}x = ${c + b}`, `${a}x : ${a} = ${c + b} : ${a}`, `x = ${x}`, `Periksa: ${a}(${x}) − ${b} = ${c}`] }; } },
  { id: 'L2-G2', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menyelesaikan ax + b = cx + d', gen() { const c = R(1, 4), k = R(2, 4), a = c + k, x = R(2, 10), b = R(1, 10), d = k * x + b;
    return { soal: `Selesaikan <b>${suku(a, b)} = ${suku(c, d)}</b>. Nilai x adalah …`, jawab: x, satuan: '', label: 'nilai x',
      salah: [[(d - b) / (a + c), `Kamu menjumlahkan koefisien ${a} + ${c}. Kardus yang sama di dua ruas dikurangkan: ${a}x − ${c}x = ${k}x.`], [d - b, `Itu isi ${k} kardus (${k}x = ${d - b}). Bagi kedua ruas dengan ${k}.`], [(d + b) / k, `Kamu menjumlahkan ${b} dan ${d}. Untuk menghilangkan +${b} di kiri, kedua ruas dikurangi ${b}.`]],
      petunjuk: [`Kardus ada di kedua ruas. Ambil ${suku(c, 0)} dari kedua piringan.`, `Setelah itu ambil ${b} jeruk dari kedua piringan, lalu bagi dengan ${k}.`],
      langkah: [`${suku(a, b)} = ${suku(c, d)}`, `${a}x − ${suku(c, 0)} + ${b} = ${suku(c, 0)} − ${suku(c, 0)} + ${d}`, `${suku(k, b)} = ${d}`, `${k}x + ${b} − ${b} = ${d} − ${b}`, `${k}x = ${d - b}`, `${k}x : ${k} = ${d - b} : ${k}`, `x = ${x}`, `Periksa: kiri ${a * x + b}, kanan ${c * x + d}`] }; } },
  { id: 'L2-G3', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menyelesaikan bentuk kurung p(x + q) = c', gen() { const p = R(2, 5), q = R(1, 8), x = R(2, 10), c = p * (x + q);
    return { soal: `Selesaikan <b>${p}(x + ${q}) = ${c}</b>. Nilai x adalah …`, jawab: x, satuan: '', label: 'nilai x',
      salah: [[(c - q) / p, `Kamu hanya mengalikan ${p} dengan x. Kurung dibuka penuh: ${p}(x + ${q}) = ${p}x + ${p * q}.`], [c / p, `Itu nilai (x + ${q}), bukan x. Kurangi ${q} dari hasil bagi.`], [c - p * q, `Itu isi ${p} kardus (${p}x). Bagi kedua ruas dengan ${p}.`]],
      petunjuk: [`Ada ${p} paket, masing-masing berisi 1 kardus dan ${q} jeruk. Buka kurungnya dulu.`, `Hasilnya ${p}x + ${p * q} = ${c}. Lanjutkan seperti bentuk ax + b = c.`],
      langkah: [`${p}(x + ${q}) = ${c}`, `${p}x + ${p * q} = ${c}`, `${p}x + ${p * q} − ${p * q} = ${c} − ${p * q}`, `${p}x = ${c - p * q}`, `${p}x : ${p} = ${c - p * q} : ${p}`, `x = ${x}`, `Periksa: ${p}(${x} + ${q}) = ${c}`] }; } },
  { id: 'L2-01', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'pg', indikator: 'Menyelesaikan ax − b = c', soal: 'Penyelesaian dari 3x − 4 = 11 adalah …', opsi: ['x = 5', 'x = 15', 'x = 7', 'x = 3'], kunci: 0,
    pembahasan: '3x = 11 + 4 = 15, lalu x = 15 ÷ 3 = 5. Nilai 15 adalah isi 3 kardus, bukan 1 kardus.' },
  { id: 'L2-02', level: 2, tp: 'TP2', kognitif: 'C4', tipe: 'pg', indikator: 'Menentukan langkah efisien untuk variabel di dua ruas', soal: 'Pada 5x + 2 = 2x + 14, langkah awal yang paling efisien adalah …',
    opsi: ['mengurangi kedua ruas dengan 2x', 'menjumlahkan 5x dan 2x', 'mengurangi ruas kiri dengan 2 saja', 'membagi kedua ruas dengan 5'], kunci: 0, pembahasan: 'Kumpulkan suku x: 5x − 2x = 3x, sehingga 3x + 2 = 14. Pengurangan dilakukan di kedua ruas.' },
  { id: 'L2-03', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'bs', indikator: 'Membuka kurung', soal: 'Hasil membuka kurung 2(x + 3) adalah 2x + 3.', kunci: false, pembahasan: 'Pengali 2 berlaku untuk kedua suku: 2(x + 3) = 2x + 6.' },

  { id: 'L3-G1', level: 3, tp: 'TP2', kognitif: 'C4', tipe: 'gen', indikator: 'Menyelesaikan c − ax = d', gen() { const a = R(2, 5), x = R(2, 9), d = R(1, 10), c = a * x + d;
    return { soal: `Selesaikan <b>${c} − ${a}x = ${d}</b>. Nilai x adalah …`, jawab: x, satuan: '', label: 'nilai x',
      salah: [[c - d, `Itu isi ${a} kardus (${a}x = ${c - d}). Bagi kedua ruas dengan ${a}.`], [(c + d) / a, `Kamu menambah ${d}. Pindahkan ${a}x ke kanan dan ${d} ke kiri, sehingga ${c} − ${d} = ${a}x.`]],
      petunjuk: [`Dari ${c} diambil ${a} kardus, sisanya ${d}. Berarti ${a} kardus berisi berapa jeruk?`, `${a}x = ${c} − ${d}. Lanjutkan dengan membagi ${a}.`],
      langkah: [`${c} − ${a}x = ${d}`, `${c} − ${a}x + ${a}x = ${d} + ${a}x`, `${c} = ${d} + ${a}x`, `${c} − ${d} = ${d} − ${d} + ${a}x`, `${c - d} = ${a}x`, `x = ${c - d} : ${a} = ${x}`, `Periksa: ${c} − ${a}(${x}) = ${d}`] }; } },
  { id: 'L3-G2', level: 3, tp: 'TP3', kognitif: 'C4', tipe: 'gen', indikator: 'Memodelkan dan menyelesaikan cerita ax + b = c', gen() { const [w, o] = P([['kardus', 'spidol'], ['kotak', 'penghapus'], ['kantong', 'kelereng'], ['toples', 'permen']]), n = R(2, 6), x = R(3, 12), m = R(1, 9), T = n * x + m;
    return { soal: `Pak Hazz membeli ${n} ${w} ${o} yang isinya sama, ditambah ${m} ${o} lepas. Seluruhnya ada ${T} ${o}. Isi satu ${w} adalah …`, jawab: x, satuan: o,
      salah: [[T - m, `Itu isi seluruh ${n} ${w} (${n}x = ${T - m}). Bagi dengan ${n}.`], [(T + m) / n, `Kamu menambah ${m}. ${m} ${o} lepas harus dikurangkan dari total.`], [T / n, `Kamu membagi total dengan ${n}, padahal ${m} ${o} lepas bukan isi ${w}. Kurangi ${m} dulu.`]],
      petunjuk: [`Misalkan isi satu ${w} = x. Apa saja yang dijumlahkan hingga menjadi ${T}?`, `Modelnya ${n}x + ${m} = ${T}. Selesaikan seperti bentuk ax + b = c.`],
      langkah: [`Model: ${n}x + ${m} = ${T}`, `${n}x + ${m} − ${m} = ${T} − ${m}`, `${n}x = ${T - m}`, `x = ${T - m} : ${n} = ${x}`, `Jadi satu ${w} berisi ${x} ${o}.`] }; } },
  { id: 'L3-G3', level: 3, tp: 'TP3', kognitif: 'C4', tipe: 'gen', indikator: 'Memodelkan cerita dengan variabel di dua ruas', gen() { const [n1, n2] = P([['Ani', 'Budi'], ['Sari', 'Dimas'], ['Rina', 'Joko']]), [w, o] = P([['kotak', 'pensil'], ['kantong', 'kelereng'], ['toples', 'permen']]),
      c = R(1, 3), k = R(2, 4), a = c + k, x = R(3, 10), b = R(1, 9), d = k * x + b;
    return { soal: `${n1} memiliki ${a} ${w} ${o} dan ${b} ${o} lepas. ${n2} memiliki ${c} ${w} ${o} dan ${d} ${o} lepas. Isi tiap ${w} sama banyak, dan jumlah ${o} mereka sama. Isi satu ${w} adalah …`, jawab: x, satuan: o,
      salah: [[(d - b) / (a + c), `Kamu menjumlahkan banyak ${w} (${a} + ${c}). Karena jumlah ${o} sama, ${w} dikurangkan: ${a} − ${c} = ${k}.`], [d - b, `Itu isi ${k} ${w}. Bagi dengan ${k}.`], [(d + b) / k, `Kamu menambah ${b}. Untuk menyamakan, ${b} ${o} lepas dikurangkan dari ${d}.`]],
      petunjuk: [`Misalkan isi satu ${w} = x. Tulis jumlah ${o} ${n1} dan jumlah ${o} ${n2}, lalu samakan.`, `Modelnya ${suku(a, b)} = ${suku(c, d)}. Kumpulkan x di satu ruas.`],
      langkah: [`Model: ${suku(a, b)} = ${suku(c, d)}`, `${a}x − ${suku(c, 0)} + ${b} = ${d}`, `${k}x = ${d} − ${b} = ${d - b}`, `x = ${d - b} : ${k} = ${x}`, `Periksa: ${a * x + b} = ${c * x + d}`] }; } },
  { id: 'L3-01', level: 3, tp: 'TP2', kognitif: 'C5', tipe: 'pg', indikator: 'Mengevaluasi penyelesaian dengan koefisien negatif',
    soal: 'Dua siswa menyelesaikan 14 − 2x = 6. Ani menjawab x = 4, Budi menjawab x = −4. Pernyataan yang paling tepat adalah …',
    opsi: ['Ani benar, karena 14 − 2(4) = 6', 'Budi benar, karena (−8) ÷ 2 = −4', 'Keduanya salah, karena x harus 10', 'Keduanya benar, karena tanda tidak berpengaruh'], kunci: 0,
    pembahasan: 'Untuk x = 4: 14 − 8 = 6 (benar). Untuk x = −4: 14 + 8 = 22 (salah). Jangan lupa: (−8) ÷ (−2) = +4.' },
  { id: 'L3-02', level: 3, tp: 'TP3', kognitif: 'C5', tipe: 'pg', indikator: 'Mengevaluasi persamaan tanpa penyelesaian', soal: 'Persamaan 2x + 5 = 2x + 9 tidak mempunyai penyelesaian. Alasan yang paling tepat adalah …',
    opsi: ['Setelah kedua ruas dikurangi 2x diperoleh 5 = 9, yang tidak pernah benar', 'Nilai x harus negatif', 'Koefisien x di kedua ruas berbeda', 'Persamaan itu tidak linear'], kunci: 0,
    pembahasan: 'Kardus x di kedua ruas saling meniadakan sehingga tersisa 5 = 9. Karena itu syarat a ≠ c pada ax + b = cx + d penting.' }
];
