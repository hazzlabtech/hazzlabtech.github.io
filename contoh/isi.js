/* @file: contoh/isi.js. KERANGKA MATERI BARU. Salin folder contoh, lalu ganti isinya.
   Teks boleh memakai HTML sederhana: <b>, <i>, <br>, <sup>, <sub>.
   WAKTU: jumlah semua "waktu" (menit) harus sama dengan pertemuan x jp x menitJP. Bila berbeda, layar memberi peringatan.
   Slide boleh dihapus, ditambah, atau diulang. Yang wajib ada pada setiap slide: tipe, waktu, n (tahap), p (pertemuan ke-), judul.
   Tahap n: 'Buka' | 'Niteni' | 'Nirokke' | 'Nambahi' | 'Tutup'. Waktu 0 = slide tambahan.
   Contoh tipe lain: jembatan, cerita, neraca (plsv/isi.js); kartesius, lkpd (translasi/isi.js). */
"use strict";
const CONFIG = {
  judul: 'Contoh: Keliling Persegi Panjang', mapel: 'Matematika', kelas: 'VIII', fase: 'D',
  guru: 'Pak Hazz', sekolah: 'MTs An-Nawawi 01 Berjan', jenjang: 'mts', model: 'discovery',
  id: 'contoh', singkat: 'Contoh', pertemuan: 1, jp: 2, menitJP: 35, positif: true,   // id harus sama dengan id di materi.js. positif: hapus bila ada jawaban negatif
  tp: { TP1: 'Menjelaskan arti keliling persegi panjang.', TP2: 'Menghitung keliling persegi panjang.' },
  kbc: { cinta: ['Cinta Lingkungan', 'Cinta Ilmu'], dpl: ['Penalaran kritis', 'Kreativitas'],
    integrasi: 'Memagari kebun madrasah menjaga tanaman dari kerusakan; merawat kebun adalah bentuk cinta lingkungan.',
    nilai: { t: 'Tanaman apa yang ingin kamu tanam di kebun madrasah, dan bagaimana merawatnya?', contoh: 'Cabai, karena mudah dirawat: disiram pagi dan sore serta dibersihkan dari rumput liar.' } }
};

/* Gambar kecil khusus materi ini. Bila gambarnya banyak, pindahkan ke adegan.js. */
const persegiPanjang = (p, l) => `<svg viewBox="0 0 400 260" role="img" aria-label="Persegi panjang ${p} kali ${l} meter" style="color:var(--ink)">
  <rect x="${200 - p * 15}" y="${125 - l * 15}" width="${p * 30}" height="${l * 30}" fill="var(--accw)" stroke="var(--acc)" stroke-width="5"/>
  <text x="200" y="${125 + l * 15 + 28}" text-anchor="middle" font-size="20" font-weight="700" fill="currentColor">${p} m</text>
  <text x="${200 + p * 15 + 12}" y="132" font-size="20" font-weight="700" fill="currentColor">${l} m</text></svg>`;

const SLIDES = [
  { tipe: 'judul', waktu: 3, n: 'Buka', p: 1, judul: CONFIG.judul, sub: 'Tulis satu kalimat yang membuat murid penasaran.',
    pasang: w => { w.innerHTML = persegiPanjang(8, 5); },
    catatan: 'Catatan ini hanya tampil di Panel guru.' },

  { tipe: 'materi', id: 'tujuan', waktu: 2, n: 'Buka', p: 1, label: 'Tujuan', judul: 'Apa yang akan kamu capai hari ini?', penanda: 'TP',
    poin: ['Menjelaskan arti keliling persegi panjang.', 'Menghitung keliling persegi panjang.'], catatan: 'Sesuaikan dengan CP dan ATP madrasah.' },

  { tipe: 'cek', id: 'cek', waktu: 8, n: 'Buka', p: 1, label: 'Cek awal', judul: 'Seberapa isi gelasmu hari ini?', gelas: 'Kita lihat dulu isinya, lalu kita isi bersama.',
    soal: 'Kerjakan tiga soal ini di buku, sendiri, 3 menit. Tidak dinilai.',
    butir: [{ t: 'Hitung 8 + 5', j: '13' }, { t: 'Hitung 2 × 13', j: '26' }, { t: 'Berapa banyak sisi persegi panjang?', j: '4 sisi' }],   // harus tepat tiga butir
    jalur: ['Mulai dari soal dasar dengan petunjuk', 'Soal inti', 'Soal cerita, lalu membantu teman'], catatan: 'Tiga soal prasyarat. Murid mengoreksi sendiri.' },

  { tipe: 'simulasi', id: 'eks1', waktu: 12, n: 'Niteni', p: 1, label: 'Eksplorasi', judul: 'Apa yang terjadi pada kelilingnya?', minCatat: 3,
    soal: 'Ubah panjang dan lebar. Catat minimal 3 percobaan, lalu cari polanya.',
    slider: [{ k: 'p', label: 'Panjang (m)', min: 1, max: 10, val: 8 }, { k: 'l', label: 'Lebar (m)', min: 1, max: 6, val: 5 }],
    gambar: v => persegiPanjang(v.p, v.l), hasil: v => [['Keliling', 2 * (v.p + v.l) + ' m']],
    kolom: ['Panjang', 'Lebar', 'Keliling'], baris: v => [v.p, v.l, 2 * (v.p + v.l)],
    temuan: 'Keliling selalu dua kali jumlah panjang dan lebar.', catatan: 'Minta murid menebak sebelum menggeser.' },

  { tipe: 'konsep', id: 'konsep', waktu: 7, n: 'Niteni', p: 1, label: 'Konsep', judul: 'Bagaimana aturannya?',
    tab: [{ n: 'Definisi', h: '<p class="lead">Keliling adalah jumlah panjang semua sisi.</p><p class="formula">K = 2 × (p + l)</p>' }, { n: 'Salah kaprah', h: '<p>p × l adalah <b>luas</b>, bukan keliling.</p>' }], catatan: 'Hubungkan dengan temuan murid.' },

  { tipe: 'langkah', id: 'contoh', waktu: 8, n: 'Nirokke', p: 1, label: 'Contoh', judul: 'Berapa meter pagar yang dibutuhkan?',
    soal: 'Kebun berbentuk persegi panjang, panjangnya 9 m dan lebarnya 4 m.', gambar: k => persegiPanjang(9, 4),
    langkah: [['Tulis yang diketahui', 'p = 9 m dan l = 4 m.'], ['Jumlahkan panjang dan lebar', '9 + 4 = 13.'], ['Kalikan dua', '2 × 13 = 26, jadi pagarnya 26 m.']], catatan: 'Tanyakan alasan sebelum tiap langkah dibuka.' },

  { tipe: 'benar-salah', id: 'bs', waktu: 5, n: 'Nirokke', p: 1, label: 'Kuis cepat', judul: 'Benar atau salah?',
    pernyataan: [{ t: 'Keliling persegi panjang 6 m × 2 m adalah 16 m.', j: true, a: '2 × (6 + 2) = 16.' }, { t: 'Keliling persegi panjang 5 m × 3 m adalah 15 m.', j: false, a: '15 adalah luasnya. Kelilingnya 2 × (5 + 3) = 16 m.' }], catatan: 'Jawab di buku dulu.' },

  { tipe: 'kuis', id: 'kuis', waktu: 10, n: 'Nirokke', p: 1, label: 'Kuis', judul: 'Cek pemahamanmu', jumlah: { 1: 2, 2: 1, 3: 1 }, catatan: 'Soal diambil acak dari BANK.' },

  { tipe: 'diskusi', id: 'tantangan', waktu: 10, n: 'Nambahi', p: 1, label: 'Tantangan', judul: 'Rancang kebunmu sendiri', durasi: 420,
    pasang: w => { w.innerHTML = persegiPanjang(7, 3); },
    soal: 'Pagar yang tersedia 20 m. Rancang dua kebun persegi panjang yang berbeda.', langkah: ['Gambar kedua kebun beserta ukurannya.', 'Periksa kelilingnya.', 'Tukar dengan teman.'],
    jawab: 'Contoh: 7 m × 3 m dan 6 m × 4 m. Keduanya berkeliling 20 m.', catatan: 'Banyak jawaban benar.' },

  { tipe: 'refleksi', id: 'refleksi', waktu: 4, n: 'Tutup', p: 1, label: 'Refleksi', judul: 'Sekarang, seberapa penuh gelasmu?',
    tujuan: [{ t: 'Aku bisa menjelaskan arti keliling.', ulang: 'eks1' }, { t: 'Aku bisa menghitung keliling persegi panjang.', ulang: 'contoh' }],   // ulang = id slide yang perlu diulangi
    tiket: 'Apa beda keliling dan luas?', contoh: 'Keliling mengukur panjang tepinya, luas mengukur daerah di dalamnya.', catatan: 'Tiket keluar 2 menit.' },

  { tipe: 'rekap', waktu: 1, n: 'Tutup', p: 1, label: 'Rekap', judul: 'Hasil belajarmu hari ini', catatan: 'Tutup pelajaran.' },

  { tipe: 'latihan', id: 'latihan', waktu: 0, n: 'Tambahan', p: 0, label: 'Latihan tambahan', judul: 'Soal selalu baru',
    levelNama: ['Bilangan kecil', 'Mencari lebar', 'Soal cerita'], catatan: 'Tiap level butuh minimal satu soal bertipe gen.' },

  /* Dua slide di bawah ini hanya contoh bentuk (waktu 0). Pindahkan ke tempat yang sesuai, lalu isi waktunya. */
  { tipe: 'lengkapi', id: 'lengkapi', waktu: 0, n: 'Tambahan', p: 0, label: 'Lengkapi langkah', judul: 'Lengkapi langkah yang kosong',
    tahap: [{ n: 'Tinggal satu', kosong: 1, soal: 'Hitung luas persegi panjang 6 × 4.', baris: [['luas = panjang × lebar', 'tulis rumusnya'], ['luas = 6 × 4', 'masukkan ukurannya'], ['luas = 24', 'hitung hasilnya']], tanya: 'mengapa panjang dikalikan lebar?' }],
    catatan: 'kosong = banyak baris terakhir yang dikerjakan murid. Tambah tahap berikutnya dengan kosong yang lebih besar.' },

  { tipe: 'penentu', id: 'penentu', waktu: 0, n: 'Tambahan', p: 0, label: 'Penentu', judul: 'Sudah siap lanjut?', tp: ['TP1'], ulang: 'lengkapi',
    soal: [{ id: 'P-01', tp: 'TP1', soal: 'Persegi panjang 7 × 3. Berapa luasnya?', kunci: 0, alasan: '7 × 3 = 21.', opsi: [{ t: '21' }, { t: '20', s: 'Yang dihitung kelilingnya.' }, { t: '10', s: 'Panjang dan lebar dijumlahkan.' }] }],
    catatan: 's pada tiap opsi salah adalah salah paham yang diwakilinya. Urutan opsi diacak otomatis.' }
];

/* BANK SOAL untuk kuis, latihan, dan generator paket soal. Penjelasan lengkap tiap kolom ada di plsv/isi.js.
   tipe 'gen' = angka acak; 'pg' = pilihan ganda (kunci = nomor opsi mulai dari 0); 'bs' = benar-salah. */
/* Ukuran 6 × 3 dilewati: luas dan kelilingnya sama-sama 18, jadi kesalahan murid tidak terbaca. */
const ukuran = () => { let p, l; do { l = R(2, 8); p = l + R(1, 6); } while (p === 6 && l === 3); return [p, l]; };
const BANK = [
  { id: 'L1-G1', level: 1, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menghitung keliling', gen() { const [p, l] = ukuran(), K = 2 * (p + l);
    return { soal: `Panjang ${p} m dan lebar ${l} m. Kelilingnya adalah …`, jawab: K, satuan: 'm', label: 'keliling (m)',
      salah: [[p * l, 'Itu luasnya. Keliling adalah jumlah semua sisi.'], [p + l, 'Itu baru dua sisi. Kalikan dua.']],
      petunjuk: ['Jumlahkan panjang dan lebar.', 'Kalikan hasilnya dengan 2.'], langkah: [`K = 2 × (${p} + ${l})`, `K = 2 × ${p + l}`, `K = ${K} m`] }; } },
  { id: 'L1-01', level: 1, tp: 'TP1', kognitif: 'C1', tipe: 'bs', indikator: 'Mengenali arti keliling', soal: 'Keliling adalah jumlah panjang semua sisi.', kunci: true, pembahasan: 'Itulah arti keliling bangun datar bersisi lurus.' },
  { id: 'L2-G1', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Mencari lebar dari keliling', gen() { const l = R(2, 8), p = l + R(1, 6), K = 2 * (p + l);
    return { soal: `Keliling ${K} m dan panjang ${p} m. Lebarnya adalah …`, jawab: l, satuan: 'm', label: 'lebar (m)',
      salah: [[K - p, `Keliling memuat dua panjang dan dua lebar. Bagi ${K} dengan 2 dulu.`], [K / 2, 'Itu panjang ditambah lebar. Kurangi panjangnya.']],
      petunjuk: ['Bagi keliling dengan 2.', 'Kurangi hasilnya dengan panjang.'], langkah: [`p + l = ${K} : 2 = ${K / 2}`, `l = ${K / 2} − ${p}`, `l = ${l} m`] }; } },
  { id: 'L3-G1', level: 3, tp: 'TP2', kognitif: 'C4', tipe: 'gen', indikator: 'Menyelesaikan soal cerita keliling', gen() { const [p, l] = ukuran(), n = R(2, 4), J = 2 * (p + l) * n;
    return { soal: `Seorang santri berlari ${n} kali mengelilingi lapangan ${p} m × ${l} m. Jarak larinya adalah …`, jawab: J, satuan: 'm', label: 'jarak (m)',
      salah: [[2 * (p + l), `Itu satu putaran. Ia berlari ${n} putaran.`], [p * l * n, 'Kamu memakai luas. Lari mengelilingi berarti memakai keliling.']],
      petunjuk: ['Hitung keliling satu putaran.', `Kalikan dengan ${n}.`], langkah: [`Satu putaran: 2 × (${p} + ${l}) = ${2 * (p + l)} m`, `${n} putaran: ${n} × ${2 * (p + l)} = ${J} m`] }; } }
];
