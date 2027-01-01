/* @file: mindfulness-digital/isi.js. Seluruh isi materi ini. Mesinnya ada di folder mesin/. */
"use strict";
/* =====================================================================
   ===================  EDIT KONTEN DI SINI  ============================
   Isi: Perilaku dan Kesadaran Penuh (Mindfulness) pada Dunia Digital (Informatika, Kelas IX). Mengikuti Bab IV bagian E
   Buku Siswa Informatika Kelas IX Edisi Revisi (Kemendikdasmen 2025): perilaku digital (konten positif, dampak, cara
   mengevaluasi), mindfulness dunia digital (sembilan cara melindungi data), pola hidup sehat (Intention, Attention,
   Attitude), Aktivitas IX-KD-E01-I. Draf sebelum ada kesepakatan MGMP.
   Penyesuaian: murid tidak membawa HP, jadi Aktivitas E01 memakai profil rekaan, dan panduan privasi ditulis di Word.
   WAKTU: 2 pertemuan, masing-masing 2 JP x 35 menit = 70 menit. P1 di kelas dengan proyektor, P2 di lab komputer.
   ===================================================================== */
const CONFIG = {
  judul: 'Mindfulness Dunia Digital', mapel: 'Informatika', kelas: 'IX', fase: 'D',
  guru: 'Pak Hazz', sekolah: 'MTs An-Nawawi 01 Berjan', jenjang: 'mts', model: 'pbl',
  id: 'mindfulness-digital', singkat: 'Mindfulness Digital', pertemuan: 2, jp: 2, menitJP: 35,
  tp: { TP1: 'Mengenali konten positif dan dampak perilaku digital, lalu mengevaluasi perilaku digital diri sendiri dan lingkungan.',
        TP2: 'Menerapkan sikap mindfulness untuk melindungi data privat dan menjaga kesehatan mental saat memakai teknologi.' },
  kbc: { cinta: ['Cinta Diri dan Sesama Manusia', 'Cinta Allah Swt. dan Rasul-Nya'], dpl: ['Kewargaan', 'Kesehatan'],
    integrasi: 'Allah melarang suatu kaum mengolok-olok kaum yang lain dan saling mencela (QS. Al-Hujurat: 11). Larangan itu juga berlaku di kolom komentar. Sebelum menulis atau membagikan sesuatu, berhenti sejenak dan tanyakan: apakah ini bermanfaat dan tidak menyakiti?',
    nilai: { t: 'Ada video teman sekelas yang terjatuh. Teman-teman mengajakmu membagikannya ke grup karena lucu. Apa yang kamu lakukan?', contoh: 'Aku tidak ikut membagikan. Video itu bisa membuatnya malu. Aku mengajak teman-teman menghapusnya dan menanyakan keadaannya.' } }
};

const PENENTU_CAT = 'Pertanyaan penentu. 1 menit berpikir sendiri, angkat kartu bersama, hitung, buka jawaban. 80% ke atas: lanjut. 50 sampai 79%: murid saling menjelaskan alasan 2 menit, lalu soal lain. Di bawah 50%: tekan tombol Ulang. Yang dibahas adalah alasannya, bukan siapa yang salah. Tanpa kartu: jari 1 sampai 4.';
const TIKET_CAT = 'Dua menit mengerjakan, satu menit mencocokkan. Minta murid yang benar 2 atau 3 soal mengangkat tangan, lalu ketik jumlahnya. Bila di bawah 80%, tujuan ini ditandai "perlu diulang" saat pertemuan diakhiri lewat Ruang guru.';
const JALUR_CAT = 'Diferensiasi proses: tujuan sama, titik mulai dan bantuannya berbeda. Dampingi dulu kelompok Mengisi. Tombol Petunjuk dan Jawaban bekerja per tingkat. Soal baru mengganti semua soal dengan daftar dan angka lain.';
const JALUR_TUGAS = ['Tandai, lalu hitung. Dua benar tanpa petunjuk? Pindah ke Menambah.', 'Tulis alasan tiap tanda. Dua benar? Pindah ke Berbagi.', 'Tulis langkahnya ke bawah, lalu dampingi teman di Mengisi.'];

/* Kartu untuk slide yang memakai panel kanan. Ubah kalimatnya di sini. */
const kartuDaftar = (judul, isi, warna = '#1f4e79') => w => { w.innerHTML = `<div style="display:grid;gap:.5em;align-content:start;width:100%;text-align:left"><b style="color:${warna}">${judul}</b>${isi.map((t, i) => `<div class="kartu" style="margin:0;text-align:left"><b>${i + 1}.</b> ${t}</div>`).join('')}</div>`; };
const KASUS = ['<b>Fajar</b> meneruskan pesan berantai: "Besok sekolah libur karena badai!" tanpa sumber.', '<b>Salsa</b> mengunggah video cara membuat kaligrafi digital dari karyanya sendiri.', '<b>Doni</b> menulis "payah, malu-maluin kelas" di foto teman yang kalah lomba.'];
const FORMAT = ['Satu pengaturan privasi yang paling penting bagimu, dan alasannya.', 'Satu jenis informasi yang tidak akan kamu bagikan.', 'Satu tips untuk teman-teman agar data pribadinya aman.'];
function napas(w) {
  w.innerHTML = `<style>@keyframes jnps{0%,100%{transform:scale(.55)}50%{transform:scale(1)}}@keyframes jtrk{0%,49%{opacity:1}50%,100%{opacity:0}}@keyframes jhmb{0%,49%{opacity:0}50%,100%{opacity:1}}
    .jn-l{width:clamp(6em,30%,11em);flex:none;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,#cfe8e0,#2f7d6d);animation:jnps 8s ease-in-out infinite}.jn-t{position:relative;height:2.6em;width:9em;font-size:1.15em;font-weight:800;color:#1f4e79}.jn-t span{position:absolute;inset:0;text-align:center}
    .jn-t span:first-child{animation:jtrk 8s step-end infinite}.jn-t span:last-child{animation:jhmb 8s step-end infinite}@media (prefers-reduced-motion:reduce){.jn-l{animation:none;transform:scale(.8)}.jn-t span{animation:none}.jn-t span:last-child{opacity:0}}</style>
    <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:1em;width:100%;min-height:100%"><div class="jn-l" aria-hidden="true"></div><div class="jn-t" aria-live="off"><span>Tarik napas<br>(4 hitungan)</span><span>Hembuskan<br>(4 hitungan)</span></div></div>`;
}

const SLIDES = [
  /* ===== PERTEMUAN 1 (di kelas): perilaku digital ===== */
  { tipe: 'judul', waktu: 3, n: 'Buka', p: 1, judul: 'Mindfulness Dunia Digital',
    pasang: w => { adeganKomentar(w).tampil(2); w.querySelector('svg').setAttribute('preserveAspectRatio', 'xMidYMid meet'); }, sub: 'Satu komentar jahat di antara banyak komentar baik bisa merusak suasana hati seharian. Bagaimana kita tetap tenang dan bijak di dunia digital?',
    catatan: 'Pertemuan 1 di kelas: perilaku digital dan evaluasinya. Pertemuan 2 di lab komputer: mindfulness untuk melindungi data, panduan privasi, dan latihan IAA. Ini Bab IV bagian E, bagian terakhir buku.' },
  { tipe: 'materi', id: 'tujuan', waktu: 2, n: 'Buka', p: 1, label: 'Tujuan', judul: 'Apa yang akan kamu capai?', penanda: 'TP', poin: [CONFIG.tp.TP1, CONFIG.tp.TP2],
    catatan: 'TP1 di pertemuan 1, TP2 di pertemuan 2. Rumusan kerja dari buku; cocokkan dengan CP dan ATP resmi madrasah.' },

  { tipe: 'cek', id: 'cek', waktu: 4, n: 'Buka', p: 1, label: 'Cek awal', judul: 'Seberapa isi gelasmu hari ini?', gelas: 'Gelas setiap orang tidak sama penuh, dan itu wajar. Kita lihat dulu isinya, lalu kita isi bersama.',
    soal: 'Kerjakan tiga soal ini di buku, sendiri, 2 menit. Tidak dinilai.',
    butir: [{ t: 'Apa itu hoaks?', j: 'Informasi bohong yang disebarkan seolah-olah benar' }, { t: 'Ingat Bab III: apa arti mindfulness?', j: 'Hadir sepenuhnya dan sadar akan apa yang sedang dilakukan' }, { t: 'Hitung (6 − 2) × 7.', j: '28' }],
    jalur: ['Hoaks, dengan petunjuk', 'Mindfulness dari Bab III', 'Hitungan, lalu membantu teman'],
    catatan: 'Nomor 2 mengulang mindfulness di Bab III buku. Nomor 3 menyiapkan hitungan waktu memakai HP di latihan bertingkat.' },

  { tipe: 'cerita', id: 'cerita1', waktu: 8, n: 'Niteni', p: 1, label: 'Dunia nyata', judul: 'Satu komentar di video hafalan', adegan: adeganKomentar, detik: 60,
    kisah: ['Saat liburan, kakak Azka mengunggah video setoran hafalan juz 30 milik Azka. Banyak komentar baik dan doa yang masuk.', 'Ada satu komentar dari akun tanpa nama: "Suaramu jelek, berhenti saja." Azka kesal sampai kepikiran terus, bahkan saat berkumpul dengan keluarga.', 'Azka berhenti sejenak dan menarik napas. Ia memilih tidak membalas, menyembunyikan komentar itu, lalu bercerita kepada ustadznya.'],
    tanya: '<b>Mengapa satu komentar bisa terasa lebih berat daripada banyak komentar baik?</b> Apa yang membuat Azka bisa tenang kembali?',
    catatan: 'Kisah rekaan, sejalan dengan contoh kreator konten di buku. Hargai jawaban murid tentang perasaan; tidak ada jawaban salah. Bila ada murid yang pernah mengalami perundungan daring, ajak bicara secara pribadi sesudah pelajaran.' },

  { tipe: 'konsep', id: 'konsep1', waktu: 11, n: 'Niteni', p: 1, label: 'Konsep', judul: 'Perilaku digital',
    tab: [{ n: 'Perilaku digital', h: '<p><b>Perilaku digital</b> adalah segala tindakan kita di dunia digital: mengunggah, membagikan, menonton, berkomentar, dan memberi like.</p><p><b>Mindfulness</b> di dunia digital berarti berpikir jernih dan tidak tergesa-gesa saat memakai teknologi, misalnya mengkaji ulang konten sebelum dibagikan.</p>' },
          { n: 'Konten positif', h: '<ul><li><b>Edukasi</b>: video pelajaran, tips belajar, info beasiswa dan lomba.</li><li><b>Inspiratif</b>: kisah perjuangan, kutipan penyemangat.</li><li><b>Kreatif dan produktif</b>: gambar digital, puisi, cerpen, vlog yang mendidik.</li><li><b>Sosial dan empati</b>: kampanye peduli sampah, penggalangan dana.</li><li><b>Religi dan moral</b>: kutipan kitab suci, ceramah yang menyejukkan.</li></ul>' },
          { n: 'Dampak', h: '<table><tr><th>Positif</th><th>Negatif</th></tr><tr><td>Menambah wawasan</td><td>Cyberbullying (perundungan daring)</td></tr><tr><td>Menjalin relasi positif</td><td>Membagikan data pribadi berlebihan</td></tr><tr><td>Menyalurkan kreativitas</td><td>Kecanduan digital</td></tr><tr><td>Mendukung pendidikan dan karier</td><td>Penyebaran hoaks</td></tr></table>' },
          { n: 'Evaluasi', h: '<p><b>Tanyakan pada diri sendiri:</b></p><ol><li>Apakah yang kubagikan bermanfaat?</li><li>Apakah ini bisa menyakiti orang lain, atau hanya melampiaskan emosi?</li><li>Sudahkah aku mengecek faktanya?</li><li>Apakah aku menghargai pendapat yang berbeda?</li></ol><p><b>Amati sekitar</b>: apakah temanmu menyebarkan hoaks atau semangat positif? Apakah kamu merasa aman dan dihargai?</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Cuma komentar, tidak berdampak.</b> Komentar kasar bisa melukai dan terbawa ke dunia nyata.</li><li><b>Kalau sudah banyak yang membagikan, pasti benar.</b> Banyaknya yang membagikan bukan bukti kebenaran.</li><li><b>Akun tanpa nama bebas berkomentar apa saja.</b> Etika tetap berlaku, dan akun bisa dilacak serta dilaporkan.</li></ul>' }],
    catatan: 'Tab 1 sampai 4 sesuai buku. Tab Salah kaprah adalah tambahan.' },

  { tipe: 'pilah', id: 'eks1', waktu: 6, n: 'Nirokke', p: 1, label: 'Aktivitas', judul: 'Konten positif jenis apa?',
    soal: [{ n: 'Delapan konten', salah: 'Tanyakan: konten ini terutama memberi pengetahuan, semangat, karya, kepedulian, atau nilai agama?', tanya: 'Ketuk kartu, lalu pilih <b>jenis kontennya</b>.', a: 'Edukasi menambah pengetahuan, inspiratif membangkitkan semangat, kreatif menampilkan karya, sosial menunjukkan kepedulian, religi menguatkan nilai agama dan moral.',
             pilihan: [['edu', 'Edukasi'], ['ins', 'Inspiratif'], ['kre', 'Kreatif'], ['sos', 'Sosial'], ['rel', 'Religi']],
             kartu: [{ t: 'Video pembahasan soal pecahan', jawab: 'edu', alasan: 'Membantu orang belajar.' },
                     { t: 'Kisah santri dari keluarga sederhana yang menjuarai olimpiade', jawab: 'ins', alasan: 'Membangkitkan semangat pantang menyerah.' },
                     { t: 'Puisi karya sendiri tentang ibu', jawab: 'kre', alasan: 'Menampilkan hasil karya.' },
                     { t: 'Ajakan kerja bakti membersihkan sungai', jawab: 'sos', alasan: 'Menunjukkan kepedulian pada lingkungan.' },
                     { t: 'Kutipan hadis tentang senyum sebagai sedekah', jawab: 'rel', alasan: 'Berisi nilai agama yang mendorong kebaikan.' },
                     { t: 'Tips menghafal kosakata bahasa Arab', jawab: 'edu', alasan: 'Memberi pengetahuan dan cara belajar.' },
                     { t: 'Penggalangan dana untuk korban banjir', jawab: 'sos', alasan: 'Mengajak peduli pada sesama.' },
                     { t: 'Gambar digital kaligrafi buatan sendiri', jawab: 'kre', alasan: 'Menampilkan bakat dan karya.', salah: 'Lihat siapa pembuatnya: ini hasil karya sendiri.' }] }],
    catatan: 'Satu konten bisa masuk lebih dari satu jenis. Terima jawaban lain bila murid memberi alasan yang masuk akal, misalnya kaligrafi juga bernilai religi.' },

  { tipe: 'pilah', id: 'eks2', waktu: 6, n: 'Nirokke', p: 1, label: 'Aktivitas', judul: 'Bijak atau tidak bijak?',
    soal: [{ n: 'Delapan perilaku', salah: 'Pakai empat pertanyaan evaluasi diri: bermanfaat, tidak menyakiti, sudah dicek, menghargai.', tanya: 'Ketuk kartu, lalu pilih <b>bijak</b> atau <b>tidak bijak</b>.', a: 'Perilaku bijak bermanfaat, tidak menyakiti, sudah dicek kebenarannya, dan menghargai orang lain.',
             pilihan: [['bijak', 'Bijak'], ['tidak', 'Tidak bijak']],
             kartu: [{ t: 'Mengecek berita ke sumber resmi sebelum membagikannya', jawab: 'bijak', alasan: 'Mencegah hoaks.' },
                     { t: 'Membalas komentar menghina dengan hinaan', jawab: 'tidak', alasan: 'Menambah luka dan memperpanjang pertengkaran.' },
                     { t: 'Menulis alamat rumah teman di kolom komentar', jawab: 'tidak', alasan: 'Membuka data pribadi orang lain.' },
                     { t: 'Memakai HP sampai lupa waktu belajar dan istirahat', jawab: 'tidak', alasan: 'Tanda kecanduan digital.' },
                     { t: 'Bergabung dengan komunitas belajar daring', jawab: 'bijak', alasan: 'Memakai media sosial untuk hal produktif.' },
                     { t: 'Menanggapi pendapat berbeda dengan sopan', jawab: 'bijak', alasan: 'Menjaga etika digital.' },
                     { t: 'Menyebarkan tangkapan layar aib teman ke grup', jawab: 'tidak', alasan: 'Mempermalukan dan termasuk perundungan.' },
                     { t: 'Menulis komentar yang menyemangati teman', jawab: 'bijak', alasan: 'Menyebarkan kebaikan.' }] }],
    catatan: 'Sejalan dengan tips meningkatkan perilaku digital positif di buku.' },

  { tipe: 'diskusi', id: 'evaluasi', waktu: 13, n: 'Nambahi', p: 1, label: 'Evaluasi perilaku', judul: 'Cermin perilaku digital', durasi: 660,
    soal: 'Berpasangan. Nilai tiga unggahan rekaan dengan <b>empat pertanyaan evaluasi diri</b>.',
    langkah: ['Untuk setiap kasus, jawab: bermanfaat? menyakiti? sudah dicek? menghargai?', 'Putuskan: boleh dibagikan, perlu diperbaiki, atau jangan dibagikan.', 'Tulis satu saran untuk pemilik unggahan itu.', 'Tiga pasangan membacakan hasilnya, satu kasus per pasangan.'],
    jawab: '1 Fajar: belum dicek; jangan dibagikan sebelum ada pengumuman resmi madrasah. 2 Salsa: bermanfaat dan kreatif; boleh dibagikan. 3 Doni: menyakiti; hapus komentarnya dan minta maaf. Teman yang melihat bisa mengingatkan secara pribadi.',
    pasang: kartuDaftar('Tiga unggahan rekaan', KASUS),
    catatan: 'Penerapan "Cara Mengevaluasi Perilaku Digital" di buku. Murid juga bisa diminta menilai kebiasaannya sendiri di buku catatan, tanpa harus dibacakan.' },

  { tipe: 'penentu', id: 'penentu1', waktu: 4, n: 'Nirokke', p: 1, label: 'Penentu', judul: 'Perilaku digital', tp: ['TP1'], ulang: 'konsep1',
    soal: [{ id: 'P-01', tp: 'TP1', soal: 'Kamu menerima pesan "Besok libur nasional, sebarkan!". Langkah yang paling tepat adalah …', kunci: 0, alasan: 'Evaluasi diri dimulai dengan mengecek fakta sebelum membagikan.',
             opsi: [{ t: 'mengecek kebenarannya ke sumber resmi' }, { t: 'membagikannya cepat agar teman tahu', s: 'Kecepatan bukan ukuran; bisa ikut menyebarkan hoaks.' }, { t: 'membagikannya dengan tambahan "katanya"', s: 'Tetap menyebarkan informasi yang belum pasti.' }, { t: 'percaya karena sudah banyak yang membagikan', s: 'Banyaknya yang membagikan bukan bukti.' }] },
           { id: 'P-02', tp: 'TP1', soal: 'Konten yang termasuk konten sosial dan empati adalah …', kunci: 0, alasan: 'Konten sosial dan empati menunjukkan kepedulian kepada sesama.',
             opsi: [{ t: 'ajakan menggalang bantuan untuk korban banjir' }, { t: 'video tips belajar efektif', s: 'Itu konten edukasi.' }, { t: 'cerpen karya sendiri', s: 'Itu konten kreatif dan produktif.' }, { t: 'kutipan ayat tentang kejujuran', s: 'Itu konten religi dan moral.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur1', waktu: 9, n: 'Nirokke', p: 1, label: 'Latihan bertingkat', judul: 'Isi gelasmu dari tempatmu sekarang', durasi: 480, banyak: [2, 2, 1], tag: 'konten', soal: '<b>Tandai atau tulis langkahnya dulu, baru hitung.</b>', tugas: JALUR_TUGAS, catatan: '8 menit kerja, 1 menit mencocokkan. Mengisi: menghitung konten positif. Menambah: menghitung dampak negatif. Berbagi: menghitung waktu yang bisa dipakai untuk kegiatan lain bila pemakaian HP dikurangi. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket1', waktu: 4, n: 'Tutup', p: 1, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP1', durasi: 180, ajakan: 'Kerjakan sendiri di selembar kertas. Hasilnya menentukan bagian yang diulang di awal pertemuan 2.',
    soal: [{ t: 'Sebutkan tiga jenis konten positif.', j: 'Tiga dari: edukasi, inspiratif, kreatif dan produktif, sosial dan empati, religi dan moral' }, { t: 'Apa yang harus dilakukan sebelum membagikan informasi?', j: 'Mengecek kebenarannya' }, { t: 'Sebutkan satu dampak negatif perilaku digital.', j: 'Satu dari: cyberbullying, membagikan data pribadi berlebihan, kecanduan digital, penyebaran hoaks' }],
    catatan: TIKET_CAT + ' Ingatkan: pertemuan 2 di lab komputer.' },

  /* ===== PERTEMUAN 2 (di lab komputer): mindfulness untuk melindungi data dan kesehatan mental ===== */
  { tipe: 'ingat', id: 'ingat2', waktu: 4, n: 'Ingat', p: 2, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 3, durasi: 150, lembar: ['TP1'],
    soal: [{ t: 'Sebutkan dua jenis konten positif.', j: 'Dua dari: edukasi, inspiratif, kreatif, sosial, religi' }, { t: 'Sebutkan dua dampak negatif perilaku digital.', j: 'Dua dari: cyberbullying, data pribadi berlebihan, kecanduan digital, hoaks' }, { t: 'Soal lama: mengapa kode OTP tidak boleh diberikan?', j: 'Siapa pun yang memegangnya bisa masuk ke akunmu' }],
    catatan: 'Nomor 1 dan 2 mengulang pertemuan 1. Nomor 3 mengulang Perlindungan Data Pribadi.' },

  { tipe: 'cerita', id: 'cerita2', waktu: 6, n: 'Niteni', p: 2, label: 'Dunia nyata', judul: 'Profil yang terlalu terbuka', adegan: adeganProfil, detik: 60,
    kisah: ['Ini profil rekaan milik "nadia.ceria". Sekilas tidak ada yang aneh: foto, nama, dan hobi.', 'Bionya ternyata memuat nama sekolah dan kelas, alamat rumah, dan nomor HP.', 'Unggahan terbarunya menandai lokasi bandara dengan tulisan "rumah kosong seminggu". Lalu datang permintaan teman dari akun tanpa foto.'],
    tanya: '<b>Data apa saja yang bisa dipakai orang jahat?</b> Apa yang sebaiknya diubah Nadia?',
    catatan: 'Profil rekaan; nama sekolah dan nomor HP sengaja tidak nyata. Ini pengganti langkah 2 dan 3 Aktivitas IX-KD-E01-I, karena murid tidak membawa HP.' },

  { tipe: 'konsep', id: 'konsep2', waktu: 11, n: 'Niteni', p: 2, label: 'Konsep', judul: 'Mindfulness untuk melindungi data',
    tab: [{ n: 'Atur dan batasi', h: '<ul><li><b>Atur opsi privasi</b>: pilih siapa yang bisa melihat unggahan dan story.</li><li><b>Batasi informasi</b>: lokasi, alamat, dokumen, dan kebiasaan harian jangan diumbar.</li><li><b>Hati-hati penanda lokasi</b>, terutama saat rumah sedang kosong.</li><li><b>Periksa kembali</b> foto, video, dan keterangan sebelum diunggah.</li></ul>' },
          { n: 'Waspada', h: '<ul><li><b>Selektif menerima teman</b>: hanya akun yang kamu kenal.</li><li><b>Jangan klik tautan atau lampiran mencurigakan</b>, apalagi yang menjanjikan hadiah.</li><li><b>Bio seperlunya</b>: tanpa alamat, nama sekolah, atau pekerjaan orang tua.</li><li><b>Hapus unggahan lama</b> yang memuat alamat atau nomor telepon.</li></ul>' },
          { n: 'Belajar dan lapor', h: '<ul><li><b>Edukasi diri</b>: ikuti kabar ancaman digital terbaru dan perbarui perangkat.</li><li><b>Laporkan</b> akun palsu, pesan yang meminta data, atau konten berbahaya ke platform atau pihak berwenang.</li></ul><p class="soft">Semakin sedikit data pribadi yang dibagikan, semakin kecil risikonya.</p>' },
          { n: 'Pola hidup sehat', h: '<p>Terlalu banyak informasi bisa membuat <b>overthinking</b>, lelah, dan sulit berpikir jernih. Latih mindfulness dengan <b>IAA</b>:</p><ul><li><b>Intention</b> (niat): berniat menjadi lebih baik dan bijak.</li><li><b>Attention</b> (perhatian): hadir sepenuhnya pada saat ini.</li><li><b>Attitude</b> (sikap): terbuka, ingin tahu, dan menerima diri.</li></ul>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Akunku dikunci, jadi semua aman dibagikan.</b> Teman di daftar pun bisa menyebarkan tangkapan layar.</li><li><b>Unggahan lama sudah tenggelam.</b> Unggahan lama tetap bisa dicari dan dibaca.</li><li><b>Mindfulness berarti berhenti memakai teknologi.</b> Mindfulness berarti memakainya dengan sadar dan secukupnya.</li></ul>' }],
    catatan: 'Tab 1 sampai 4 merangkum sembilan cara dan IAA di buku. Tab Salah kaprah adalah tambahan.' },

  { tipe: 'praktik', id: 'lab2', waktu: 12, n: 'Nirokke', p: 2, label: 'Praktik lab', judul: 'Panduan Privasi Pribadiku',
    soal: [{ n: 'Panduan di Word', tanya: 'Nyalakan komputer, buka Microsoft Word, lalu ikuti langkahnya.',
             langkah: [{ t: 'Tulis judul <b>Panduan Privasi Pribadiku</b>, lalu nama dan kelasmu.', layar: '<b>Panduan Privasi Pribadiku</b><br>Nama: …<br>Kelas: …' },
                       { t: 'Tulis lima aturan untuk dirimu sendiri saat memakai media sosial.', layar: '<table><tr><th>No</th><th>Aturan</th></tr><tr><td>1</td><td>Pengaturan akun: …</td></tr><tr><td>2</td><td>Data yang tidak akan kubagikan: …</td></tr><tr><td>3</td><td>Permintaan teman: …</td></tr><tr><td>4</td><td>Tautan dan lampiran: …</td></tr><tr><td>5</td><td>Autentikasi dua faktor: …</td></tr></table>' },
                       { t: 'Tambahkan satu kebiasaan sehat, misalnya batas waktu memakai HP saat liburan.', layar: 'Contoh: "Aku memakai HP paling lama 2 jam sehari dan berhenti saat azan."' },
                       { t: 'Simpan di folder yang ditentukan guru.', layar: 'Contoh nama berkas: <b>9A_Hasan_Privasi.docx</b>' }],
             a: 'Contoh aturan: akun dikunci untuk teman yang dikenal; tidak menulis alamat, nomor HP, dan nama sekolah; hanya menerima teman yang dikenal; tidak mengklik tautan hadiah; 2FA aktif dan kode OTP tidak dibagikan.' }],
    catatan: 'Sesuai langkah 4 Aktivitas IX-KD-E01-I. Bila mau, guru dapat memperagakan menu privasi sebuah aplikasi dengan akun guru di proyektor. Murid tidak perlu masuk ke akun media sosial di komputer lab. Hasil cukup disimpan, tidak dipublikasikan.' },

  { tipe: 'diskusi', id: 'presentasi', waktu: 7, n: 'Nambahi', p: 2, label: 'Bagikan tips', judul: 'Presentasi satu menit', durasi: 360,
    soal: 'Lima murid maju bergantian, masing-masing <b>satu menit</b>, membacakan bagian terbaik panduannya.',
    langkah: ['Ikuti tiga isi presentasi di sebelah.', 'Teman yang mendengar mencatat satu tips baru di bukunya.', 'Guru menutup dengan merangkum tips yang paling sering disebut.'],
    jawab: 'Tips yang sering muncul: kunci akun, jangan umbar alamat dan lokasi, tolak teman tak dikenal, jangan klik tautan hadiah, aktifkan 2FA, dan jangan bagikan kode OTP.',
    pasang: kartuDaftar('Isi presentasi', FORMAT, '#2f7d6d'),
    catatan: 'Sesuai langkah 5 Aktivitas IX-KD-E01-I. Pilih murid secara acak dengan tombol R atau bergiliran per baris.' },

  { tipe: 'diskusi', id: 'jeda', waktu: 5, n: 'Nambahi', p: 2, label: 'Latihan IAA', judul: 'Jeda sadar tiga menit', durasi: 180,
    soal: 'Matikan monitor. Duduk tegak dan nyaman; mata boleh terpejam atau menatap satu titik.',
    langkah: ['<b>Intention</b>: niatkan, "Aku ingin lebih tenang."', '<b>Attention</b>: ikuti lingkaran dan rasakan napas.', 'Pikiran melayang? Sadari, kembali ke napas.', '<b>Attitude</b>: terima perasaanmu tanpa menghakimi.'],
    jawab: 'Tidak ada jawaban benar atau salah. Tanyakan: apa yang kamu rasakan sebelum dan sesudah jeda? Kapan jeda seperti ini berguna, misalnya sebelum membalas komentar yang membuat kesal?',
    pasang: napas,
    catatan: 'Praktik IAA dari buku. Lingkaran membesar: tarik napas; mengecil: hembuskan. Murid yang tidak nyaman memejamkan mata boleh menatap satu titik atau cukup duduk tenang. Bacakan langkahnya pelan dengan jeda.' },

  { tipe: 'penentu', id: 'penentu2', waktu: 4, n: 'Nirokke', p: 2, label: 'Penentu', judul: 'Mindfulness dan data privat', tp: ['TP2'], ulang: 'konsep2',
    soal: [{ id: 'P-03', tp: 'TP2', soal: 'Mengunggah foto dengan penanda lokasi bandara saat keluarga pergi berlibur berisiko karena …', kunci: 0, alasan: 'Orang jahat jadi tahu rumah sedang kosong dan kebiasaan keluarga.',
             opsi: [{ t: 'orang lain tahu rumah sedang kosong' }, { t: 'kuota internet cepat habis', s: 'Kuota bukan risiko keamanan dari penanda lokasi.' }, { t: 'jumlah like menjadi berkurang', s: 'Like tidak berhubungan dengan keamanan.' }, { t: 'akun langsung terkunci otomatis', s: 'Penanda lokasi tidak mengunci akun.' }] },
           { id: 'P-04', tp: 'TP2', soal: 'Akun tak dikenal berfoto artis meminta berteman, lalu langsung menanyakan nama sekolahmu. Tindakan paling tepat adalah …', kunci: 0, alasan: 'Akun palsu sering dipakai untuk mengumpulkan data pribadi.',
             opsi: [{ t: 'menolak, lalu melaporkannya bila mencurigakan' }, { t: 'menerima karena pengikutnya banyak', s: 'Banyak pengikut bukan bukti akun asli.' }, { t: 'menerima, tetapi hanya memberi nama sekolah', s: 'Nama sekolah termasuk data yang sebaiknya tidak dibagikan.' }, { t: 'menerima, lalu menyembunyikan story', s: 'Data di profil dan unggahan lain tetap terlihat.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur2', waktu: 7, n: 'Nirokke', p: 2, label: 'Latihan bertingkat', judul: 'Isi gelasmu dari tempatmu sekarang', durasi: 360, banyak: [2, 2, 1], tag: 'privasi', soal: '<b>Tandai atau tulis langkahnya dulu, baru hitung.</b>', tugas: JALUR_TUGAS, catatan: '6 menit kerja, 1 menit mencocokkan. Mengisi: menghitung data pribadi di profil. Menambah: menghitung tindakan yang mindful. Berbagi: menghitung permintaan teman yang sebaiknya ditolak. ' + JALUR_CAT },

  { tipe: 'karya', id: 'karya', waktu: 7, n: 'Nambahi', p: 2, label: 'Karya', judul: 'Pilih bentuk karyamu', durasi: 300,
    soal: 'Tunjukkan pemahamanmu dengan cara yang paling kamu sukai. Kelompok 3 atau 4 santri, cukup setengah halaman buku.',
    pilihan: [
      { t: '<b>Poster "Jeda sebelum mengirim"</b> berisi langkah sebelum menulis komentar.', c: 'Berhenti, tarik napas, lalu tanyakan: benarkah, bermanfaatkah, menyakitikah? Baru putuskan.' },
      { t: '<b>Kartu kasus</b> unggahan rekaan. Teman menilainya dengan pertanyaan evaluasi diri.', c: '"Foto teman yang tertidur diberi tulisan mengejek." Menyakiti orang? Ya. Keputusan: jangan diunggah.' },
      { t: 'Sampaikan <b>nasihat satu menit</b> untuk teman yang sedih karena komentar.', c: 'Dengarkan dulu. Ajak berhenti membaca komentar sejenak, lalu sarankan bercerita kepada ustaz, guru, atau orang tua.' }],
    catatan: 'Nambahi dan diferensiasi produk: kelompok memilih menggambar, menulis, atau berbicara. Kriterianya sama untuk ketiganya: benar, jelas, ada alasan. 5 menit bekerja, 2 menit bertukar karya dengan kelompok sebelah; yang memilih berbicara menyampaikannya saat bertukar. Ketuk Contoh hanya bila kelompok buntu. Karya yang belum selesai diteruskan di asrama.' },

  { tipe: 'refleksi', id: 'refleksi', waktu: 3, n: 'Tutup', p: 2, label: 'Refleksi', judul: 'Sekarang, seberapa penuh gelasmu?',
    tujuan: [{ t: 'Aku bisa mengenali konten positif dan dampak perilaku digital.', ulang: 'eks1' }, { t: 'Aku bisa menentukan data yang sebaiknya tidak kubagikan.', ulang: 'eks3' }, { t: 'Aku bisa memakai IAA untuk tetap tenang saat memakai teknologi.', ulang: 'jeda' }],
    tiket: 'Ceritakan kepada temanmu: <b>aktivitas apa yang membuatmu bisa menikmati momen sepenuhnya, dan apakah mindfulness bisa membuat kesehatan mental lebih baik?</b>',
    contoh: 'Saat murojaah sesudah subuh aku bisa fokus penuh. Menurutku mindfulness membantu, karena aku jadi tidak mudah terbawa emosi saat membaca komentar.',
    catatan: 'Pertanyaan ini mengikuti Ayo, Refleksi! nomor 1 dan 4 di buku.' },

  { tipe: 'ingat', id: 'tiket2', waktu: 3, n: 'Tutup', p: 2, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP2', durasi: 150, ajakan: 'Kerjakan sendiri di selembar kertas. Hasilnya menentukan bagian yang diulang sebelum Uji Kompetensi.',
    soal: [{ t: 'Sebutkan dua data yang sebaiknya tidak ditulis di bio.', j: 'Dua dari: alamat rumah, nomor HP, nama sekolah, pekerjaan orang tua' }, { t: 'Mengapa tidak menandai lokasi saat rumah kosong?', j: 'Orang lain tahu rumah sedang kosong' }, { t: 'Apa kepanjangan IAA?', j: 'Intention, Attention, Attitude' }],
    catatan: TIKET_CAT },

  { tipe: 'rekap', waktu: 1, n: 'Tutup', p: 2, label: 'Rekap', judul: 'Hasil belajarmu hari ini', catatan: 'Tutup dengan rekap. Tandai "Materi ini sudah selesai" saat mengakhiri pertemuan 2. Ini bagian terakhir Bab IV dan bagian terakhir buku Informatika IX. Berikutnya: Uji Kompetensi Bab IV.' },

  /* ===== TAMBAHAN ===== */
  { tipe: 'pilah', id: 'eks3', waktu: 0, n: 'Tambahan', p: 0, label: 'Aktivitas E01', judul: 'Aman dibagikan atau sebaiknya disembunyikan?',
    soal: [{ n: 'Delapan isi profil', salah: 'Tanyakan: bila orang asing tahu ini, bisakah ia menemukan, menipu, atau menyamar sebagai pemiliknya?', tanya: 'Ketuk kartu dari profil Nadia, lalu pilih <b>aman</b> atau <b>sembunyikan</b>.', a: 'Data yang bisa dipakai untuk menemukan, menipu, atau menyamar sebaiknya disembunyikan. Hobi dan karya yang tidak menunjukkan identitas umumnya aman.',
             pilihan: [['aman', 'Aman dibagikan'], ['sembunyi', 'Sembunyikan']],
             kartu: [{ t: 'Alamat rumah: Jl. Melati No. 7', jawab: 'sembunyi', alasan: 'Orang asing bisa menemukan rumahnya.' },
                     { t: 'Hobi membaca dan menggambar', jawab: 'aman', alasan: 'Tidak menunjukkan di mana ia berada.' },
                     { t: 'Nomor WA di bio', jawab: 'sembunyi', alasan: 'Bisa dipakai untuk menipu atau meminta kode OTP.' },
                     { t: 'Nama sekolah dan kelas', jawab: 'sembunyi', alasan: 'Memudahkan orang asing menemukan dan mendekatinya.' },
                     { t: 'Foto pemandangan gunung tanpa penanda lokasi', jawab: 'aman', alasan: 'Tidak membuka data pribadi.' },
                     { t: 'Penanda lokasi bandara dan "rumah kosong seminggu"', jawab: 'sembunyi', alasan: 'Memberi tahu bahwa rumahnya kosong.' },
                     { t: 'Kutipan motivasi belajar', jawab: 'aman', alasan: 'Konten positif tanpa data pribadi.' },
                     { t: 'Foto tiket pesawat yang memperlihatkan kode pemesanan', jawab: 'sembunyi', alasan: 'Kode pemesanan bisa disalahgunakan.', salah: 'Perhatikan kode di tiketnya.' }] }],
    catatan: 'Pengganti langkah 3 Aktivitas IX-KD-E01-I. Untuk murid yang punya akun, minta mereka mengingat apakah ada data serupa di profilnya, tanpa perlu menyebutkannya di kelas.' },

  { tipe: 'kuis', id: 'kuis', waktu: 0, n: 'Tambahan', p: 0, label: 'Kuis', judul: 'Cek pemahamanmu', jumlah: { 1: 2, 2: 2, 3: 1 }, catatan: 'Lima soal acak dari seluruh materi.' },
  { tipe: 'latihan', id: 'latihan', waktu: 0, n: 'Tambahan', p: 0, label: 'Latihan tambahan', judul: 'Soal selalu baru', levelNama: ['Satu langkah', 'Dua langkah', 'Bernalar'], catatan: 'Soal dibuat acak dengan daftar dan angka yang berbeda.' }
];

/* BANK SOAL. tag: konten, privasi. Jawaban berupa bilangan bulat positif. */
const beda = (o, ulang) => new Set([o.jawab, ...o.salah.map(s => s[0])]).size === o.salah.length + 1 && o.salah.every(s => Number.isInteger(s[0]) && s[0] > 0) && Number.isInteger(o.jawab) && o.jawab > 0 ? o : ulang();
const ambil = (ya, tidak, k, n) => { const pilih = acak(ya).slice(0, k), sisa = acak(tidak).slice(0, n - k); return { daftar: acak(pilih.concat(sisa)), pilih }; };
const POSITIF = ['video bahas soal', 'kisah juara', 'puisi sendiri', 'ajakan kerja bakti', 'kutipan hadis', 'tips belajar', 'galang dana banjir'];
const NEGATIF = ['hoaks', 'komentar menghina', 'ujaran kebencian', 'foto alamat teman', 'aib teman', 'tantangan berbahaya'];
const D_POS = ['tambah wawasan', 'relasi positif', 'salurkan kreativitas', 'dukung pendidikan'];
const D_NEG = ['cyberbullying', 'data diumbar', 'kecanduan', 'hoaks'];
const PRIBADI = ['alamat rumah', 'nomor HP', 'sekolah dan kelas', 'tanggal lahir', 'lokasi saat ini', 'foto tiket berkode'];
const UMUM = ['hobi', 'kutipan motivasi', 'foto pemandangan', 'makanan favorit', 'cita-cita'];
const MINDFUL = ['atur privasi story', 'tolak teman asing', 'cek sebelum unggah', 'hapus unggahan beralamat', 'laporkan akun palsu', 'aktifkan 2FA'];
const CEROBOH = ['klik tautan hadiah', 'tandai lokasi rumah', 'nomor HP di bio', 'terima semua teman', 'bagikan OTP'];
const BANK = [
  { id: 'L1-K1', tag: 'konten', level: 1, tp: 'TP1', kognitif: 'C2', tipe: 'gen', indikator: 'Menghitung konten positif dalam sebuah daftar', gen() {
    const k = R(2, 4), { daftar, pilih } = ambil(POSITIF, NEGATIF, k, 6);
    return beda({ soal: `<b>${daftar.join(', ')}</b>. Berapa yang positif?`, jawab: k, label: 'konten', salah: [[6 - k, 'Itu banyak konten yang negatif.'], [k + 1, 'Ada konten negatif yang ikut kamu hitung.'], [k - 1, 'Ada konten positif yang terlewat.']], petunjuk: ['Konten positif: edukasi, inspiratif, kreatif, sosial, religi.', 'Tanyakan: apakah konten ini bermanfaat dan tidak menyakiti?'], langkah: [`positif: ${pilih.join(', ')}`, `jadi ${k} konten`] }, () => this.gen()); } },
  { id: 'L2-K1', tag: 'konten', level: 2, tp: 'TP1', kognitif: 'C2', tipe: 'gen', indikator: 'Menghitung dampak negatif perilaku digital dalam sebuah daftar', gen() {
    const k = R(2, 4), { daftar, pilih } = ambil(D_NEG, D_POS, k, 6);
    return beda({ soal: `Dampak: <b>${daftar.join(', ')}</b>. Berapa yang negatif?`, jawab: k, label: 'dampak', salah: [[6 - k, 'Itu banyak dampak yang positif.'], [k + 1, 'Ada dampak positif yang ikut kamu hitung.'], [k - 1, 'Ada dampak negatif yang terlewat.']], petunjuk: ['Dampak negatif menurut buku: cyberbullying, data pribadi diumbar, kecanduan digital, hoaks.', 'Beri tanda + atau − pada setiap dampak, lalu hitung tanda −.'], langkah: [`negatif: ${pilih.join(', ')}`, `jadi ${k} dampak`] }, () => this.gen()); } },
  { id: 'L3-K1', tag: 'konten', level: 3, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menghitung waktu yang bisa dipakai untuk kegiatan lain bila pemakaian HP dikurangi', gen() {
    const a = R(4, 7), b = R(1, 3), d = P([7, 10, 14]);
    return beda({ soal: `Rafi memakai HP <b>${a} jam</b> sehari, lalu menguranginya menjadi <b>${b} jam</b>. Berapa jam terhemat dalam <b>${d} hari</b>?`, jawab: (a - b) * d, label: 'jam', salah: [[a - b, 'Itu selisih sehari; kalikan dengan banyak hari.'], [a * d, 'Itu total waktu memakai HP sebelum dikurangi.'], [b * d, 'Itu total waktu memakai HP sesudah dikurangi.']], petunjuk: [`Sehari: ${a} − ${b} jam.`, `Kalikan dengan ${d} hari.`], langkah: [`sehari: ${a} − ${b} = ${a - b} jam`, `${d} hari: ${a - b} × ${d} = ${(a - b) * d} jam`] }, () => this.gen()); } },
  { id: 'L1-P1', tag: 'privasi', level: 1, tp: 'TP2', kognitif: 'C2', tipe: 'gen', indikator: 'Menghitung data pribadi yang sebaiknya disembunyikan dari profil', gen() {
    const k = R(2, 4), { daftar, pilih } = ambil(PRIBADI, UMUM, k, 6);
    return beda({ soal: `Profil: <b>${daftar.join(', ')}</b>. Berapa yang disembunyikan?`, jawab: k, label: 'isi profil', salah: [[6 - k, 'Itu banyak isi yang aman dibagikan.'], [k + 1, 'Ada isi yang aman ikut kamu hitung.'], [k - 1, 'Ada data pribadi yang terlewat.']], petunjuk: ['Sembunyikan data yang membuat orang asing bisa menemukan atau menipumu.', 'Tanyakan pada setiap isi: bisakah dipakai untuk mencariku?'], langkah: [`disembunyikan: ${pilih.join(', ')}`, `jadi ${k} isi profil`] }, () => this.gen()); } },
  { id: 'L2-P1', tag: 'privasi', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menghitung tindakan yang mencerminkan mindfulness dalam melindungi data', gen() {
    const k = R(2, 4), { daftar, pilih } = ambil(MINDFUL, CEROBOH, k, 6);
    return beda({ soal: `<b>${daftar.join(', ')}</b>. Berapa yang mindful?`, jawab: k, label: 'tindakan', salah: [[6 - k, 'Itu banyak tindakan yang ceroboh.'], [k + 1, 'Ada tindakan ceroboh yang ikut kamu hitung.'], [k - 1, 'Ada tindakan mindful yang terlewat.']], petunjuk: ['Mindful: berpikir dulu, membatasi data, waspada, dan melapor.', 'Tanyakan: apakah tindakan ini melindungi data atau membukanya?'], langkah: [`mindful: ${pilih.join(', ')}`, `jadi ${k} tindakan`] }, () => this.gen()); } },
  { id: 'L3-P1', tag: 'privasi', level: 3, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menghitung permintaan pertemanan yang sebaiknya ditolak', gen() {
    const k = P([2, 3, 4]), m = R(3, 8), T = k * m;
    return beda({ soal: `Ada <b>${T} permintaan teman</b>; hanya <b>1/${k}</b> dari orang yang dikenal. Berapa yang sebaiknya ditolak?`, jawab: T - m, label: 'permintaan', salah: [[m, 'Itu permintaan dari orang yang dikenal.'], [T, 'Itu semua permintaan.'], [T - k, `Hitung dulu 1/${k} dari ${T}.`]], petunjuk: [`Yang dikenal: ${T} : ${k}.`, 'Yang ditolak: semua dikurangi yang dikenal.'], langkah: [`dikenal: ${T} : ${k} = ${m}`, `ditolak: ${T} − ${m} = ${T - m}`] }, () => this.gen()); } },

  { id: 'L1-01', level: 1, tp: 'TP1', kognitif: 'C1', tipe: 'pg', indikator: 'Mengenali contoh konten edukasi', soal: 'Contoh konten edukasi adalah …', opsi: ['video pembahasan soal Matematika', 'ajakan menggalang dana', 'puisi karya sendiri', 'kutipan motivasi'], kunci: 0, pembahasan: 'Konten edukasi bertujuan memberi pengetahuan atau membantu belajar.' },
  { id: 'L1-02', level: 1, tp: 'TP2', kognitif: 'C1', tipe: 'bs', indikator: 'Menilai kebiasaan menandai lokasi rumah', soal: 'Menandai lokasi rumah setiap kali mengunggah foto aman karena hanya teman yang melihat.', kunci: false, pembahasan: 'Lokasi yang sering dipublikasi memudahkan orang jahat menandai kebiasaanmu.' },
  { id: 'L1-03', level: 1, tp: 'TP2', kognitif: 'C1', tipe: 'pg', indikator: 'Mengingat tiga langkah dasar mindfulness', soal: 'Tiga langkah dasar mindfulness yang disebut IAA adalah …', opsi: ['Intention, Attention, Attitude', 'Internet, Akun, Aplikasi', 'Informasi, Akses, Aman', 'Ingat, Amati, Atur'], kunci: 0, pembahasan: 'IAA: niat, perhatian penuh pada saat ini, dan sikap terbuka serta menerima.' },
  { id: 'L2-01', level: 2, tp: 'TP1', kognitif: 'C2', tipe: 'pg', indikator: 'Mengenali dampak negatif perilaku digital', soal: 'Yang termasuk dampak negatif perilaku digital adalah …', opsi: ['cyberbullying', 'menambah wawasan', 'menyalurkan kreativitas', 'menjalin relasi positif'], kunci: 0, pembahasan: 'Cyberbullying adalah komentar negatif, hinaan, atau serangan verbal di internet.' },
  { id: 'L2-02', level: 2, tp: 'TP1', kognitif: 'C2', tipe: 'bs', indikator: 'Memahami akibat membagikan informasi tanpa cek fakta', soal: 'Membagikan informasi tanpa mengecek kebenarannya bisa ikut menyebarkan hoaks.', kunci: true, pembahasan: 'Karena itu, verifikasi informasi sebelum membagikannya.' },
  { id: 'L2-03', level: 2, tp: 'TP2', kognitif: 'C2', tipe: 'pg', indikator: 'Menentukan informasi yang tidak dicantumkan di bio', soal: 'Informasi yang sebaiknya tidak dicantumkan di bio media sosial adalah …', opsi: ['alamat rumah', 'hobi membaca', 'kutipan motivasi', 'cita-cita'], kunci: 0, pembahasan: 'Alamat rumah bisa dimanfaatkan untuk penipuan atau kejahatan.' },
  { id: 'L3-01', level: 3, tp: 'TP1', kognitif: 'C4', tipe: 'pg', indikator: 'Menentukan tanggapan bijak terhadap komentar kasar teman', soal: 'Temanmu menulis komentar kasar di foto teman sekelas. Tanggapan yang paling bijak adalah …', opsi: ['mengingatkannya secara pribadi dan tidak ikut berkomentar kasar', 'ikut menyukai komentar itu', 'membalas dengan hinaan yang lebih keras', 'menyebarkan tangkapan layarnya ke grup kelas'], kunci: 0, pembahasan: 'Mengingatkan dengan baik menghentikan perundungan tanpa menambah masalah.' },
  { id: 'L3-02', level: 3, tp: 'TP2', kognitif: 'C4', tipe: 'pg', indikator: 'Menentukan langkah mindful saat menerima pesan mencurigakan', soal: 'Dina menerima pesan: "Akunmu akan diblokir, klik tautan ini untuk verifikasi." Langkah mindful yang paling tepat adalah …', opsi: ['tidak mengklik, memeriksa lewat aplikasi resmi, lalu melaporkan pesan itu', 'mengklik tautan agar akun tidak diblokir', 'mengirim tautan itu ke teman untuk dicoba', 'membalas pesan dengan kata sandi lama'], kunci: 0, pembahasan: 'Pesan yang mendesak dan meminta klik tautan adalah ciri phishing; periksa lewat jalur resmi dan laporkan.' }
];
