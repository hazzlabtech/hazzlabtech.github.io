/* @file: blok-tekstual/isi.js. Seluruh isi materi ini. Mesinnya ada di folder mesin/. */
"use strict";
/* =====================================================================
   ===================  EDIT KONTEN DI SINI  ============================
   Isi: Pemrograman Visual Blok vs Pemrograman Tekstual (Informatika, Kelas IX). Mengikuti Bab II bagian B
   Buku Siswa Informatika Kelas IX Edisi Revisi (Kemendikbudristek 2025), aktivitas IX-BK-AP-B01-I sampai B06-I.
   Draf sebelum ada kesepakatan MGMP. Bahasa tekstual yang dipakai hanya Python; buku juga memuat bahasa C sebagai pembanding.
   WAKTU: tiap pertemuan 2 JP x 35 menit = 70 menit, seluruhnya 3 pertemuan = 210 menit.
   Pertemuan 1 di kelas (simulasi blok dan Python di layar). Pertemuan 2 dan 3 di lab komputer dengan Blockly yang menampilkan kode Python.
   Slide terjemah dan telusur dijelaskan di mesin/kode.js; slide praktik di mesin/blok.js.
   ===================================================================== */
const CONFIG = {
  judul: 'Pemrograman Visual Blok dan Tekstual', mapel: 'Informatika', kelas: 'IX', fase: 'D',
  guru: 'Pak Hazz', sekolah: 'MTs An-Nawawi 01 Berjan', jenjang: 'mts', model: 'langsung',
  id: 'blok-tekstual', singkat: 'Blok dan Tekstual', pertemuan: 3, jp: 2, menitJP: 35,
  tp: { TP1: 'Membandingkan pemrograman visual blok dan tekstual, lalu menerjemahkan konsep keluaran, masukan, variabel, percabangan, perulangan, dan modul dari blok ke kode Python.',
        TP2: 'Menelusuri flowchart dan pseudocode, lalu mentranslasikannya ke kode program visual blok dan kode Python.' },
  kbc: { cinta: ['Cinta Ilmu', 'Cinta Allah Swt. dan Rasul-Nya'], dpl: ['Penalaran kritis', 'Kemandirian'],
    integrasi: 'Wahyu pertama yang turun adalah perintah membaca: "Iqra\'" (QS. Al-\'Alaq: 1). Membaca tidak hanya tulisan; flowchart, blok, dan kode program juga dibaca dengan teliti agar maknanya dipahami.',
    nilai: { t: 'Programmu error hanya karena kurang satu tanda kurung. Apa yang kamu lakukan?', contoh: 'Aku membaca pesan error dengan tenang, memeriksa baris demi baris, lalu memperbaikinya. Teliti dan sabar adalah bagian dari belajar.' } }
};

const PENENTU_CAT = 'Pertanyaan penentu. 1 menit berpikir sendiri, angkat kartu bersama, hitung, buka jawaban. 80% ke atas: lanjut. 50 sampai 79%: murid saling menjelaskan alasan 2 menit, lalu soal lain. Di bawah 50%: tekan tombol Ulang. Yang dibahas adalah alasannya, bukan siapa yang salah. Tanpa kartu: jari 1 sampai 4.';
const TIKET_CAT = 'Tiga menit mengerjakan, dua menit mencocokkan. Minta murid yang benar 2 atau 3 soal mengangkat tangan, lalu ketik jumlahnya. Bila di bawah 80%, tujuan ini ditandai "perlu diulang" saat pertemuan diakhiri lewat Ruang guru.';
const JALUR_CAT = 'Diferensiasi proses: tujuan sama, titik mulai dan bantuannya berbeda. Dampingi dulu kelompok Mengisi. Tombol Petunjuk dan Jawaban bekerja per tingkat. Soal baru mengganti semua soal dengan angka lain.';
const JALUR_TUGAS = ['Tulis nilai setiap variabel baris demi baris, seperti lembar kerja penelusuran. Dua benar tanpa petunjuk? Pindah ke Menambah.', 'Tulis urutan baris yang dijalankan, lalu hitung. Dua benar berturut-turut? Pindah ke Berbagi.', 'Selesaikan, lalu dampingi satu teman di tingkat Mengisi. Beri pertanyaan, bukan jawaban.'];
const AJAK_TIKET = 'Kerjakan sendiri di selembar kertas. Hasilnya dipakai untuk menyiapkan pertemuan berikutnya.';
const LAB_CAT = 'Sesi lab, satu murid satu komputer. Tampilkan slide ini di proyektor; murid mengikuti langkah di komputer masing-masing. Ketuk nomor langkah untuk mundur. Tombol Cek hasil programmu menghitung keluaran yang benar untuk nilai yang dipilih murid.';
const LINK_CAT = ' [VERIFIKASI] Buku memberi tautan bukupusbuk.id/s/3ulcga untuk mengubah blok menjadi kode tekstual. Buka tautan itu di komputer lab sebelum pelajaran. Kode Python buatan Blockly bisa sedikit berbeda dari contoh di slide (misalnya ada baris global atau import math); yang dicocokkan adalah logikanya.';
const f = v => (Math.round(v * 1000) / 1000).toString().replace('.', ',');
const fTitik = v => (Math.round(v * 1000) / 1000).toString();
const ulangMeong = n => Array(n).fill('Meong').join('\n');

const SLIDES = [
  /* ===== PERTEMUAN 1 (KELAS): DARI BLOK KE PYTHON ===== */
  { tipe: 'judul', waktu: 3, n: 'Buka', p: 1, judul: 'Pemrograman Visual Blok dan Tekstual',
    pasang: w => { adeganResep(w).tampil(2); w.querySelector('svg').setAttribute('preserveAspectRatio', 'xMidYMid meet'); }, sub: 'Resep yang sama bisa ditulis dengan gambar atau dengan kalimat. Program juga begitu: bisa disusun dari blok, bisa ditulis sebagai teks.',
    catatan: 'Materi ini tiga pertemuan. Pertemuan 1 di kelas. Pertemuan 2 dan 3 di lab komputer dengan Blockly yang menampilkan kode Python. Buku membandingkan bahasa C dan Python; draf ini memakai Python saja, bahasa C cukup disebut sebagai contoh bahasa tekstual lain.' },
  { tipe: 'materi', id: 'tujuan', waktu: 2, n: 'Buka', p: 1, label: 'Tujuan', judul: 'Apa yang akan kamu capai di materi ini?', penanda: 'TP', poin: [CONFIG.tp.TP1, CONFIG.tp.TP2],
    catatan: 'Tujuan pembelajaran ini rumusan kerja dari buku; cocokkan dengan CP dan ATP resmi madrasah.' },

  { tipe: 'cek', id: 'cek', waktu: 6, n: 'Buka', p: 1, label: 'Cek awal', judul: 'Seberapa isi gelasmu hari ini?', gelas: 'Gelas setiap orang tidak sama penuh, dan itu wajar. Kita lihat dulu isinya, lalu kita isi bersama.',
    soal: 'Kerjakan tiga soal ini di buku, sendiri, 3 menit. Tidak dinilai.',
    butir: [{ t: 'Blok Scratch apa yang dipakai untuk mengulang perintah?', j: 'repeat (atau forever)' }, { t: 'Apa beda function dan procedure?', j: 'Function mengembalikan nilai (ada return); procedure tidak' }, { t: 'Luas lingkaran dengan r = 10 dan π = 3,14?', j: '314' }],
    jalur: ['Blok perulangan, dengan petunjuk', 'Function dan procedure dari materi sebelumnya', 'Rumus luas lingkaran, lalu membantu teman'],
    catatan: 'Nomor 1 mengulang Scratch kelas VII dan VIII. Nomor 2 mengulang materi modul. Nomor 3 dipakai di aktivitas B01 dan B03.' },

  { tipe: 'cerita', id: 'cerita1', waktu: 7, n: 'Niteni', p: 1, label: 'Dunia nyata', judul: 'Dua resep wedang jahe', adegan: adeganResep, detik: 60,
    kisah: ['Pengurus dapur pondok menempel resep wedang jahe untuk santri baru.', 'Satu resep berupa kartu bergambar bernomor. Satu lagi berupa langkah tertulis.', 'Keduanya menghasilkan wedang jahe yang sama.'],
    tanya: '<b>Resep mana yang lebih mudah untuk santri baru? Mana yang lebih mudah ditambah rincian</b>, misalnya "rebus 10 menit dengan api kecil"?',
    catatan: 'Kartu bergambar mudah dipahami pemula, mirip pemrograman visual blok. Resep tertulis lebih leluasa untuk rincian, mirip pemrograman tekstual. Arahkan ke Tabel 2.24 buku.' },

  { tipe: 'konsep', id: 'konsep1', waktu: 8, n: 'Niteni', p: 1, label: 'Konsep', judul: 'Visual blok dan tekstual',
    tab: [{ n: 'Visual blok', h: '<p>Program disusun dengan <b>menyeret dan menyambung blok</b>. Contoh: Scratch dan Blockly. Cocok untuk pemula karena tidak perlu menghafal sintaks, jadi jarang terjadi kesalahan sintaks.</p>' },
          { n: 'Tekstual', h: '<p>Program <b>ditulis sebagai teks</b> dengan aturan penulisan (sintaks) tertentu di editor teks atau IDE. Contoh: Python dan C. Lebih leluasa dan dipakai di industri, tetapi salah satu tanda saja bisa membuat program error.</p>' },
          { n: 'Perbandingan', h: '<ul><li><b>Antarmuka</b>: seret blok atau ketik kode.</li><li><b>Penggunaan</b>: pendidikan dan prototipe, atau aplikasi profesional dan proyek besar.</li><li><b>Belajar</b>: mudah memulai, atau fondasi kuat untuk berkarier.</li></ul>' },
          { n: 'Python', h: '<p>Dalam Python: <b>print()</b> menampilkan, <b>input()</b> menerima masukan, tanda <b>=</b> mengisi variabel, <b>if</b> untuk percabangan, <b>for</b> untuk perulangan, dan <b>def</b> untuk membuat modul. Isi if, for, dan def ditulis menjorok.</p>' },
          { n: 'Salah kaprah', h: '<ul><li><b>Blok itu mainan, teks itu pemrograman sungguhan.</b> Logikanya sama; yang berbeda cara menuliskannya.</li><li><b>Tanda × boleh dipakai di Python.</b> Python memakai * untuk kali dan / untuk bagi.</li><li><b>Jorokan hanya hiasan.</b> Di Python, jorokan menentukan baris mana yang termasuk if atau for.</li></ul>' }],
    catatan: 'Sesuai uraian buku bagian B.1.a dan Tabel 2.24. Pemilihan blok atau teks bergantung pada kebutuhan, pengalaman, dan tujuan.' },

  { tipe: 'terjemah', id: 'eks1', waktu: 17, n: 'Nirokke', p: 1, label: 'Simulasi', judul: 'Dari blok Scratch ke Python',
    soal: [{ n: 'Keluaran', vw: 340, vh: 140, tumpukan: [{ nama: 'a', label: 'Scratch', x: 20, y: 30, baris: ['evt:when flag clicked', 'say:say {Halo, salam informatika!}'] }], python: ['print("Halo, salam informatika!")'],
             langkah: [{ m: 'a', b: 0, py: [], t: 'Blok <b>when flag clicked</b> menandai awal program. Di Python, program langsung berjalan dari baris pertama.' }, { m: 'a', b: 1, py: [0], t: 'Blok <b>say</b> menjadi <b>print(…)</b>. Teks ditulis di antara tanda petik.' }],
             keluar: 'Halo, salam informatika!', tanya: 'Tekan Langkah dan cocokkan setiap blok dengan baris Python-nya.', a: 'Blok say di Scratch sama tugasnya dengan print di Python: menampilkan teks.' },
           { n: 'Masukan', vw: 360, vh: 180, tumpukan: [{ nama: 'a', label: 'Scratch', x: 20, y: 30, baris: ['evt:when flag clicked', 'sen:ask {Siapa namamu?} and wait', 'say:say join {Halo, } {answer}'] }], python: ['nama = input("Siapa namamu? ")', 'print("Halo, " + nama)'],
             langkah: [{ m: 'a', b: 0, py: [], t: 'Awal program.' }, { m: 'a', b: 1, py: [0], t: 'Blok <b>ask</b> menjadi <b>input(…)</b>. Jawabannya disimpan di variabel <b>nama</b> (di Scratch: answer).' }, { m: 'a', b: 2, py: [1], t: 'Blok <b>join</b> menjadi tanda <b>+</b> yang menyambung dua teks.' }],
             keluar: 'Siapa namamu? Anto\nHalo, Anto', tanya: 'Program bertanya, lalu menyapa. Cocokkan blok ask dan join dengan Python-nya.', a: 'input() menerima masukan, + menyambung teks, print() menampilkan hasil.' },
           { n: 'Variabel', vw: 320, vh: 220, tumpukan: v => [{ nama: 'a', label: 'Scratch', x: 20, y: 30, baris: ['evt:when flag clicked', `set:set jumlah to {${v[0]} + ${v[1]}}`, `set:set kali to {${v[0]} × ${v[1]}}`, 'say:say {kali}'] }],
             python: v => [`jumlah = ${v[0]} + ${v[1]}`, `kali = ${v[0]} * ${v[1]}`, 'print(kali)'], param: [{ n: 'a', v: 4, min: 1, max: 12 }, { n: 'b', v: 3, min: 1, max: 12 }],
             langkah: [{ m: 'a', b: 1, py: [0], t: 'Blok <b>set … to</b> menjadi tanda <b>=</b>: nama variabel di kiri, nilainya di kanan.' }, { m: 'a', b: 2, py: [1], t: 'Tanda kali di Python ditulis <b>*</b>, bukan ×.' }, { m: 'a', b: 3, py: [2], t: '<b>print(kali)</b> tanpa tanda petik karena yang dicetak isi variabel.' }],
             keluar: v => `${v[0] * v[1]}`, tanya: 'Jalankan, lalu ubah nilai a atau b dan jalankan lagi.', a: 'Variabel menyimpan nilai. print(kali) mencetak isinya; print("kali") akan mencetak tulisan kali.' },
           { n: 'Percabangan', samping: true, vw: 290, vh: 270, tumpukan: v => [{ nama: 'a', label: 'Scratch', x: 20, y: 22, baris: [`set:set x to {${v[0]}}`, `set:set y to {${v[1]}}`, 'ctl:if {x < y} then', 'say:>say {x kurang dari y}', 'ctl:else', 'say:>say {x tidak kurang dari y}'] }],
             python: v => [`x = ${v[0]}`, `y = ${v[1]}`, 'if x < y:', '    print("x kurang dari y")', 'else:', '    print("x tidak kurang dari y")'], param: [{ n: 'x', v: 3, min: 0, max: 9 }, { n: 'y', v: 5, min: 0, max: 9 }],
             langkah: v => [{ m: 'a', b: 0, py: [0, 1], t: `x diisi ${v[0]}, y diisi ${v[1]}.` }, { m: 'a', b: 2, py: [2], t: `<b>if … then</b> menjadi <b>if … :</b>. Syarat ${v[0]} < ${v[1]} bernilai ${v[0] < v[1] ? 'benar' : 'salah'}.` },
               v[0] < v[1] ? { m: 'a', b: 3, py: [3], t: 'Syarat benar, jadi isi if dijalankan. Isinya ditulis menjorok 4 spasi.' } : { m: 'a', b: 5, py: [4, 5], t: 'Syarat salah, jadi bagian <b>else:</b> yang dijalankan.' }],
             keluar: v => v[0] < v[1] ? 'x kurang dari y' : 'x tidak kurang dari y', tanya: 'Jalankan, lalu ubah x atau y agar bagian else yang berjalan.', a: 'if dan else di Python sama dengan blok if-else di Scratch. Titik dua dan jorokan menandai bagian yang dijalankan.' },
           { n: 'Perulangan', vw: 300, vh: 180, tumpukan: v => [{ nama: 'a', label: 'Scratch', x: 20, y: 30, baris: ['evt:when flag clicked', `ctl:repeat {${v[0]}}`, 'say:>say {Meong}'] }],
             python: v => [`for i in range(${v[0]}):`, '    print("Meong")'], param: [{ n: 'n', v: 3, min: 1, max: 5 }],
             langkah: v => [{ m: 'a', b: 1, py: [0], t: `<b>repeat</b> menjadi <b>for i in range(${v[0]}):</b>. range(${v[0]}) berisi ${Array.from({ length: v[0] }, (_, i) => i).join(', ')}: ${v[0]} putaran.` }, { m: 'a', b: 2, py: [1], t: 'Isi perulangan ditulis menjorok dan diulang setiap putaran.' }],
             keluar: v => ulangMeong(v[0]), tanya: 'Berapa kali Meong tercetak? Jalankan, lalu ubah n.', a: 'range(n) membuat for mengulang n kali, mulai dari 0. Python juga punya while untuk perulangan.' },
           { n: 'Modul', samping: true, vw: 220, vh: 280, tumpukan: [{ nama: 'm', label: 'modul meong', x: 20, y: 30, baris: ['def:define meong {n}', 'ctl:repeat {n}', 'say:>say {Meong}'] }, { nama: 'u', label: 'program utama', x: 20, y: 200, baris: ['evt:when flag clicked', 'call:meong {3}'] }],
             python: ['def meong(n):', '    for i in range(n):', '        print("Meong")', '', 'meong(3)'],
             langkah: [{ m: 'm', b: 0, py: [0], t: '<b>define</b> menjadi <b>def nama(parameter):</b>.' }, { m: 'm', b: 1, py: [1, 2], t: 'Isi modul ditulis menjorok; perulangan di dalamnya menjorok lagi.' }, { m: 'u', b: 1, py: [4], t: 'Memanggil modul cukup menulis namanya dengan nilai parameter: <b>meong(3)</b>.' }],
             keluar: ulangMeong(3), tanya: 'Procedure meong dari materi modul, kini dalam Python.', a: 'def membuat modul, pemanggilan menjalankannya. Konsepnya sama dengan My Blocks di Scratch.' }],
    catatan: 'Sesuai uraian buku bagian B.1.b (konsep keluaran, masukan, variabel, percabangan, perulangan, modul). Pilih 3 atau 4 contoh bila waktu sempit. Catatan untuk guru: di buku, contoh Python untuk masukan tertulis printf("Hallo, {nama}"). Itu bukan Python yang benar; yang benar print(f"Hallo, {nama}") atau print("Hallo, " + nama). Contoh modul di buku memakai if __name__ == "__main__":; di sini dipersingkat.' },

  { tipe: 'benar-salah', id: 'bs1', waktu: 4, n: 'Nirokke', p: 1, label: 'Kuis cepat', judul: 'Benar atau salah?',
    pernyataan: [{ t: 'Blok say di Scratch setara dengan print() di Python.', j: true, a: 'Keduanya menampilkan teks.' }, { t: 'Di Python, perkalian ditulis dengan tanda ×.', j: false, a: 'Python memakai tanda *.' }, { t: 'Pemrograman visual blok mengurangi kemungkinan kesalahan sintaks.', j: true, a: 'Blok sudah berbentuk perintah yang benar, jadi tidak ada salah ketik.' }, { t: 'Jorokan di Python hanya untuk hiasan agar rapi.', j: false, a: 'Jorokan menentukan baris mana yang termasuk if, for, atau def.' }],
    catatan: 'Murid menjawab dulu di buku, baru ketuk jawaban.' },

  { tipe: 'penentu', id: 'penentu1', waktu: 5, n: 'Nirokke', p: 1, label: 'Penentu', judul: 'Membaca kode Python', tp: ['TP1'], ulang: 'eks1',
    soal: [{ id: 'P-01', tp: 'TP1', soal: 'Kode Python berikut mencetak Meong berapa kali?<br><b>for i in range(4):</b><br><b>&nbsp;&nbsp;&nbsp;&nbsp;print("Meong")</b>', kunci: 0, alasan: 'range(4) berisi 0, 1, 2, 3: empat putaran.',
             opsi: [{ t: '4 kali' }, { t: '3 kali', s: 'range(4) dimulai dari 0, jadi tetap empat putaran.' }, { t: '5 kali', s: 'Angka 4 tidak ikut, tetapi 0 ikut: tetap empat.' }, { t: '1 kali', s: 'print berada di dalam for, jadi diulang.' }] },
           { id: 'P-02', tp: 'TP1', soal: 'Blok Scratch <b>ask [Siapa namamu?] and wait</b> setara dengan kode Python …', kunci: 0, alasan: 'input() menampilkan pertanyaan dan menyimpan jawaban di variabel.',
             opsi: [{ t: 'nama = input("Siapa namamu? ")' }, { t: 'print("Siapa namamu?")', s: 'print hanya menampilkan, tidak menerima jawaban.' }, { t: 'nama = "Siapa namamu?"', s: 'Itu mengisi variabel dengan teks pertanyaan.' }, { t: 'if nama:', s: 'Itu awal percabangan.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'jalur', id: 'jalur1', waktu: 13, n: 'Nirokke', p: 1, label: 'Latihan bertingkat', judul: 'Isi gelasmu dari tempatmu sekarang', durasi: 660, banyak: [2, 2, 1], tag: 'translasi', soal: 'Kerjakan soal di tingkatmu. <b>Tulis nilai setiap variabel baris demi baris.</b>', tugas: JALUR_TUGAS, catatan: '11 menit kerja, 2 menit mencocokkan. ' + JALUR_CAT },

  { tipe: 'ingat', id: 'tiket1', waktu: 5, n: 'Tiket', p: 1, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP1', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'Sebutkan satu kelebihan pemrograman visual blok dan satu kelebihan pemrograman tekstual.', j: 'Blok: mudah untuk pemula, jarang salah sintaks. Tekstual: lebih leluasa, dipakai di industri' }, { t: 'x = 6, y = 4, lalu print(x * y). Apa yang tercetak?', j: '24' }, { t: 'Tulis kode Python untuk blok say [Assalamualaikum].', j: 'print("Assalamualaikum")' }], catatan: TIKET_CAT + ' Pertemuan berikutnya di lab komputer; pastikan jadwal dan komputer siap.' },

  /* ===== PERTEMUAN 2 (LAB): FLOWCHART KE BLOK DAN PYTHON ===== */
  { tipe: 'ingat', id: 'ingat2', waktu: 5, n: 'Ingat', p: 2, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP1'],
    soal: [{ t: 'Apa yang ditampilkan print("Halo")?', j: 'Halo' }, { t: 'Tulis kode Python untuk blok repeat 5.', j: 'for i in range(5):' }, { t: 'Kata kunci Python untuk membuat modul?', j: 'def' }, { t: 'Soal lama: luasPersegiPanjang(7, 3) = p × l. Hasilnya?', j: '21' }],
    catatan: 'Nomor 1 sampai 3 mengulang pertemuan 1. Nomor 4 mengulang materi modul dan library. Kerjakan sebelum komputer dinyalakan.' },

  { tipe: 'konsep', id: 'konsep2', waktu: 5, n: 'Niteni', p: 2, label: 'Konsep', judul: 'Simbol flowchart',
    tab: [{ n: 'Alur', h: '<ul><li><b>Terminator</b> (lonjong): Mulai dan Selesai.</li><li><b>Garis alir</b> (panah): arah langkah.</li><li><b>Langkah atau proses</b> (persegi panjang): perintah yang dijalankan.</li></ul>' },
          { n: 'Data', h: '<ul><li><b>Masukan/keluaran</b> (jajar genjang): READ untuk menerima masukan, PRINT untuk menampilkan hasil.</li><li><b>Keputusan</b> (belah ketupat): percabangan Ya atau Tidak.</li></ul>' },
          { n: 'Subprogram', h: '<p>Persegi panjang bergaris dobel di kedua sisi: memanggil <b>subprogram atau modul</b> yang sudah dibuat, misalnya luasLingkaran(r). Ini penerapan dekomposisi dan abstraksi.</p>' },
          { n: 'Penghubung', h: '<p>Lingkaran kecil menghubungkan titik pada halaman yang sama; segi lima menghubungkan ke halaman lain bila flowchart terlalu panjang.</p>' }],
    catatan: 'Sesuai uraian buku bagian B.1.d tentang simbol flowchart.' },

  { tipe: 'telusur', id: 'eks2', waktu: 14, n: 'Nirokke', p: 2, label: 'Aktivitas', judul: 'Menelusuri flowchart',
    soal: [{ n: 'B01 Luas lingkaran', utama: [{ j: 'terminal', t: 'Mulai' }, { j: 'io', t: 'READ r' }, { j: 'sub', t: 'LuasLingkaran ← luasLingkaran(r)' }, { j: 'io', t: 'PRINT LuasLingkaran' }, { j: 'terminal', t: 'Selesai' }],
             sub: [{ j: 'terminal', t: 'luasLingkaran(r)' }, { j: 'proses', t: 'luas ← 3,14 × r × r' }, { j: 'terminal', t: 'return luas' }],
             param: [{ n: 'r', v: 4, min: 1, max: 20 }], isian: ['r', 'luas', 'LuasLingkaran'],
             langkah: v => { const r = v[0], L = f(3.14 * r * r); return [{ f: 'u', i: 0, t: 'Mulai dari terminator <b>Mulai</b>.' }, { f: 'u', i: 1, t: `Simbol masukan READ r: ambil masukan ${r}, simpan di r.`, isi: { r } }, { f: 'u', i: 2, t: 'Simbol subprogram: jalankan modul luasLingkaran dengan nilai r.' },
               { f: 's', i: 1, t: `luas = 3,14 × ${r} × ${r} = ${L}`, isi: { luas: L } }, { f: 's', i: 2, t: 'Subprogram mengembalikan nilai luas ke program utama.' }, { f: 'u', i: 2, t: 'Nilai kembalian disimpan di LuasLingkaran.', isi: { LuasLingkaran: L } },
               { f: 'u', i: 3, t: 'Simbol keluaran PRINT: tulis isi LuasLingkaran di bagian keluaran.', keluar: L }, { f: 'u', i: 4, t: 'Terminator <b>Selesai</b>: penelusuran berakhir.' }]; },
             tanya: 'Telusuri dengan r = 4 seperti contoh buku, lalu ubah r (Tabel 2.25: 9, 10, 11).', a: 'Setiap simbol dijalankan mengikuti panah, dan hasil baru muncul di keluaran setelah PRINT. Tabel 2.25: 254,34; 314; 379,94.' },
           { n: 'B02 Luas permukaan kubus', utama: [{ j: 'terminal', t: 'Mulai' }, { j: 'io', t: 'READ sisi' }, { j: 'sub', t: 'luas ← luasPersegi(sisi)' }, { j: 'proses', t: 'LuasPermukaan ← luas × 6' }, { j: 'io', t: 'PRINT LuasPermukaan' }, { j: 'terminal', t: 'Selesai' }],
             sub: [{ j: 'terminal', t: 'luasPersegi(sisi)' }, { j: 'proses', t: 'LuasPersegi ← sisi × sisi' }, { j: 'terminal', t: 'return LuasPersegi' }],
             param: [{ n: 'sisi', v: 20, min: 1, max: 30 }], isian: ['sisi', 'luas', 'LuasPermukaan'],
             langkah: v => { const s = v[0], P = s * s, K = P * 6; return [{ f: 'u', i: 0, t: 'Mulai.' }, { f: 'u', i: 1, t: `READ sisi: simpan ${s} di sisi.`, isi: { sisi: s } }, { f: 'u', i: 2, t: 'Subprogram: jalankan luasPersegi dengan nilai sisi.' },
               { f: 's', i: 1, t: `LuasPersegi = ${s} × ${s} = ${P}`, isi: { LuasPersegi: P } }, { f: 's', i: 2, t: 'Nilai LuasPersegi dikembalikan ke program utama.' }, { f: 'u', i: 2, t: 'Nilai kembalian disimpan di luas.', isi: { luas: P } },
               { f: 'u', i: 3, t: `LuasPermukaan = ${P} × 6 = ${K}, karena kubus punya 6 sisi persegi.`, isi: { LuasPermukaan: K } }, { f: 'u', i: 4, t: 'PRINT LuasPermukaan.', keluar: K }, { f: 'u', i: 5, t: 'Selesai.' }]; },
             tanya: 'Buku meminta luas permukaan kubus bersisi 20. Telusuri, lalu coba nilai lain.', a: 'Kubus bersisi 20: 400 × 6 = 2400. Modul luasPersegi yang sudah ada dipakai ulang, tidak ditulis lagi.' },
           { n: 'Nol, positif, negatif', utama: [{ j: 'terminal', t: 'Mulai' }, { j: 'io', t: 'READ bil' }, { j: 'keputusan', t: 'bil = 0?', ya: 'PRINT "NOL"' }, { j: 'keputusan', t: 'bil > 0?', ya: 'PRINT "Bilangan Positif"' }, { j: 'io', t: 'PRINT "Bilangan Negatif"' }, { j: 'terminal', t: 'Selesai' }],
             param: [{ n: 'bil', v: 5, min: -9, max: 9 }], isian: ['bil'],
             langkah: v => { const b = v[0], awal = [{ f: 'u', i: 0, t: 'Mulai.' }, { f: 'u', i: 1, t: `READ bil: simpan ${b} di bil.`, isi: { bil: b } }];
               if (b === 0) return [...awal, { f: 'u', i: 2, t: 'Apakah bil = 0? <b>Ya</b>, ikuti cabang Ya.' }, { f: 'y', i: 2, t: 'Tulis NOL.', keluar: 'NOL' }, { f: 'u', i: 5, t: 'Selesai.' }];
               if (b > 0) return [...awal, { f: 'u', i: 2, t: 'Apakah bil = 0? <b>Tidak</b>, turun ke keputusan berikutnya.' }, { f: 'u', i: 3, t: 'Apakah bil > 0? <b>Ya</b>.' }, { f: 'y', i: 3, t: 'Tulis Bilangan Positif.', keluar: 'Bilangan Positif' }, { f: 'u', i: 5, t: 'Selesai.' }];
               return [...awal, { f: 'u', i: 2, t: 'Apakah bil = 0? <b>Tidak</b>.' }, { f: 'u', i: 3, t: 'Apakah bil > 0? <b>Tidak</b>.' }, { f: 'u', i: 4, t: 'Tulis Bilangan Negatif.', keluar: 'Bilangan Negatif' }, { f: 'u', i: 5, t: 'Selesai.' }]; },
             tanya: 'Flowchart dengan simbol keputusan (Gambar 2.10). Telusuri untuk bilangan positif, nol, dan negatif.', a: 'Simbol keputusan membuat alur bercabang. Untuk satu masukan hanya satu PRINT yang dijalankan.' }],
    catatan: 'Sesuai Aktivitas B01, B02, dan Gambar 2.10 buku. Murid menyalin lembar kerja (masukan, nilai variabel, keluaran) di buku seperti Gambar 2.14, lalu mengisinya sambil guru menekan Langkah. Ketuk nomor percobaan di atas untuk berpindah.' },

  { tipe: 'praktik', id: 'lab1', waktu: 19, n: 'Nirokke', p: 2, label: 'Praktik B03', judul: 'Flowchart luas lingkaran ke Blockly dan Python',
    soal: [{ n: 'B03 Luas lingkaran', tanya: 'Terjemahkan flowchart luas lingkaran ke blok, lalu lihat kode Python-nya.',
             langkah: [{ t: 'Buka alat dari tautan buku: <b>bukupusbuk.id/s/3ulcga</b>.', layar: 'Flowchart yang akan diterjemahkan:<br>Mulai → READ r → <b>LuasLingkaran ← luasLingkaran(r)</b> → PRINT LuasLingkaran → Selesai' },
               { t: 'Terjemahkan subprogram dulu: function <b>luasLingkaran</b> dengan input r (seperti A03).', tumpukan: [{ nama: 'l', label: 'function luasLingkaran', x: 20, y: 60, inden: true, baris: ['fn:to luasLingkaran with: r', 'set:set luas to {3.14 × r × r}', 'ret:return {luas}'] }] },
               { t: 'Terjemahkan program utama. Untuk mencetak teks dan angka bersama, pakai blok <b>create text with</b>.', tumpukan: [{ nama: 'u', label: 'program utama', x: 20, y: 60, baris: ['set:set r to {4}', 'set:set Luas_Lingkaran to {luasLingkaran (r)}', 'say:print {"Luas Lingkaran " + Luas_Lingkaran}'] }] },
               { t: 'Klik tab <b>Python</b>. Salin kodenya ke buku dan cocokkan dengan contoh ini.', layar: preKode(['def luasLingkaran(r):', '    luas = 3.14 * (r * r)', '    return luas', '', 'r = 4', 'Luas_Lingkaran = luasLingkaran(r)', "print('Luas Lingkaran ' + str(Luas_Lingkaran))"], [], '', 'Python') },
               { t: 'Jalankan programnya. str(…) mengubah angka menjadi teks agar bisa disambung dengan tanda +.', layar: '<div class="out">▶ Luas Lingkaran 50.24</div>' },
               { t: 'Ganti r menjadi 9, 10, dan 11. Simpan pekerjaanmu, lalu tulis kesimpulan Tabel 2.27 di jurnal.', layar: 'Kesimpulan yang dicari: <b>blok dan kode Python menjalankan langkah yang sama</b>; yang berbeda cara menuliskannya.' }],
             uji: { param: [{ n: 'r', v: 9, min: 1, max: 30 }], hitung: v => 3.14 * v[0] * v[0], label: (v, h) => `Luas Lingkaran ${fTitik(h)}` },
             a: 'Setiap simbol flowchart punya pasangan blok dan baris Python. Subprogram menjadi def … return; READ diganti dengan nilai awal r.' }],
    catatan: LAB_CAT + ' Sesuai Aktivitas B03, Tabel 2.26 dan 2.27 buku. Buku memakai math.pi; di sini 3.14 agar hasilnya sama dengan hitungan manual.' + LINK_CAT },

  { tipe: 'penentu', id: 'penentu2', waktu: 4, n: 'Nirokke', p: 2, label: 'Penentu', judul: 'Membaca flowchart', tp: ['TP2'], ulang: 'eks2',
    soal: [{ id: 'P-03', tp: 'TP2', soal: 'Flowchart luas permukaan kubus memanggil luasPersegi(sisi) = sisi × sisi, lalu mengalikan hasilnya dengan 6. Untuk sisi 5, keluarannya …', kunci: 0, alasan: '5 × 5 = 25, lalu 25 × 6 = 150.',
             opsi: [{ t: '150' }, { t: '25', s: 'Itu baru luas satu persegi.' }, { t: '30', s: 'Itu 5 × 6; luas persegi dihitung dulu.' }, { t: '125', s: 'Itu volume kubus.' }] },
           { id: 'P-04', tp: 'TP2', soal: 'Dalam flowchart, simbol jajar genjang dipakai untuk …', kunci: 0, alasan: 'Jajar genjang adalah simbol masukan dan keluaran (READ dan PRINT).',
             opsi: [{ t: 'masukan atau keluaran' }, { t: 'proses perhitungan', s: 'Proses memakai persegi panjang.' }, { t: 'keputusan Ya atau Tidak', s: 'Keputusan memakai belah ketupat.' }, { t: 'Mulai dan Selesai', s: 'Itu terminator yang berbentuk lonjong.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'praktik', id: 'lab2', waktu: 18, n: 'Nirokke', p: 2, label: 'Praktik B04', judul: 'Luas persegi dan luas permukaan kubus',
    soal: [{ n: 'B04 Persegi dan kubus', tanya: 'Terjemahkan dua flowchart ke blok dan Python. Buku meminta sisi persegi 3 dan sisi kubus 20.',
             langkah: [{ t: 'Buat function <b>luasPersegi</b> dengan input sisi.', tumpukan: [{ nama: 'l', label: 'function luasPersegi', x: 20, y: 60, inden: true, baris: ['fn:to luasPersegi with: sisi', 'ret:return {sisi × sisi}'] }] },
               { t: 'Flowchart 1: program utama mencetak luas persegi bersisi 3.', tumpukan: [{ nama: 'u', label: 'program utama', x: 20, y: 60, baris: ['set:set sisi to {3}', 'say:print {luasPersegi (sisi)}'] }], keluar: '9' },
               { t: 'Flowchart 2: luas permukaan kubus bersisi 20 memakai luasPersegi lalu dikali 6.', tumpukan: [{ nama: 'u', label: 'program utama', x: 20, y: 60, baris: ['set:set sisi to {20}', 'set:set LuasPermukaan to {luasPersegi (sisi) × 6}', 'say:print {LuasPermukaan}'] }], keluar: '2400' },
               { t: 'Klik tab Python, salin, dan cocokkan.', layar: preKode(['def luasPersegi(sisi):', '    return sisi * sisi', '', 'sisi = 20', 'LuasPermukaan = luasPersegi(sisi) * 6', 'print(LuasPermukaan)'], [], '', 'Python') },
               { t: 'Simpan pekerjaanmu. Tulis langkah kerjamu di lembar kerja seperti contoh aktivitas.', layar: 'Pertanyaan untuk jurnal: modul mana yang dipakai di kedua flowchart?' }],
             uji: { param: [{ n: 'sisi', v: 3, min: 1, max: 30 }], hitung: v => [v[0] * v[0], v[0] * v[0] * 6], label: (v, h) => `persegi ${h[0]}, permukaan kubus ${h[1]}` },
             a: 'luasPersegi dipakai di dua program: untuk persegi langsung dicetak, untuk kubus dikali 6. Sisi 3 menghasilkan 9; kubus bersisi 20 menghasilkan 2400.' }],
    catatan: LAB_CAT + ' Sesuai Aktivitas B04 buku.' + LINK_CAT },

  { tipe: 'ingat', id: 'tiket2', waktu: 5, n: 'Tiket', p: 2, label: 'Tiket keluar', judul: 'Tiga soal sebelum pulang', hitung: true, tp: 'TP2', durasi: 180, ajakan: AJAK_TIKET,
    soal: [{ t: 'Apa arti simbol persegi panjang bergaris dobel di kedua sisi?', j: 'Subprogram atau modul' }, { t: 'Telusuri flowchart luas lingkaran untuk r = 10. Apa keluarannya?', j: '314' }, { t: 'Simbol READ diterjemahkan menjadi perintah Python apa?', j: 'input()' }], catatan: TIKET_CAT },

  /* ===== PERTEMUAN 3 (LAB): PSEUDOCODE KE BLOK DAN PYTHON ===== */
  { tipe: 'ingat', id: 'ingat3', waktu: 5, n: 'Ingat', p: 3, label: 'Ingat kembali', judul: 'Apa yang masih kamu ingat?', banyak: 4, durasi: 180, lembar: ['TP1', 'TP2'],
    soal: [{ t: 'Simbol flowchart untuk keputusan?', j: 'Belah ketupat' }, { t: 'Luas permukaan kubus bersisi 20?', j: '2400' }, { t: 'Perintah Python untuk menerima masukan?', j: 'input()' }, { t: 'Soal lama: apa yang dimaksud library?', j: 'Kumpulan modul siap pakai' }],
    catatan: 'Nomor 1 sampai 3 mengulang pertemuan 2. Nomor 4 mengulang materi modul dan library.' },

  { tipe: 'konsep', id: 'konsep3', waktu: 5, n: 'Niteni', p: 3, label: 'Konsep', judul: 'Pseudocode',
    tab: [{ n: 'Pengertian', h: '<p><b>Pseudocode</b> adalah algoritma yang ditulis mirip kode program tetapi disederhanakan agar mudah dibaca manusia. Pseudocode belum bisa dijalankan komputer; ia menjadi kerangka sebelum kode sungguhan ditulis.</p>' },
          { n: 'Ciri', h: '<ul><li>Kata kunci ditulis huruf kapital: BACA, CETAK, IF, THEN, FOR, RETURN.</li><li>Sisanya bahasa sehari-hari.</li><li>Tanda <b>←</b> berarti mengisi variabel.</li></ul>' },
          { n: 'Ke Python', h: '<ul><li>BACA r → <b>r = int(input())</b></li><li>x ← … → <b>x = …</b></li><li>CETAK x → <b>print(x)</b></li><li>Koma desimal 3,14 → <b>3.14</b></li></ul>' },
          { n: 'Tiga bentuk', h: '<p>Satu algoritma bisa ditulis sebagai <b>deskripsi naratif</b> (kalimat), <b>flowchart</b> (simbol), atau <b>pseudocode</b> (setengah kode). Ketiganya lalu bisa diterjemahkan ke blok atau kode tekstual.</p>' }],
    catatan: 'Sesuai uraian buku bagian B.2 Analisis Pseudocode. int(input()) mengubah jawaban menjadi bilangan bulat; untuk bilangan desimal pakai float(input()).' },

  { tipe: 'terjemah', id: 'eks3', waktu: 6, n: 'Nirokke', p: 3, label: 'Simulasi', judul: 'Dari pseudocode ke Python',
    soal: [{ n: 'Luas lingkaran', pseudo: ['Algoritma Menghitung Luas Lingkaran', 'BACA r', 'luasLingkaran ← 3,14 * r * r', 'CETAK luasLingkaran'], python: ['r = int(input("Jari-jari: "))', 'luasLingkaran = 3.14 * r * r', 'print(luasLingkaran)'], param: [{ n: 'r', v: 4, min: 1, max: 20 }],
             langkah: [{ ps: [0], py: [], t: 'Judul algoritma bukan perintah. Di Python boleh ditulis sebagai komentar dengan tanda #.' }, { ps: [1], py: [0], t: '<b>BACA</b> menjadi <b>input()</b>; int(…) mengubah jawaban menjadi bilangan bulat.' }, { ps: [2], py: [1], t: 'Tanda <b>←</b> menjadi <b>=</b>, dan 3,14 ditulis <b>3.14</b>.' }, { ps: [3], py: [2], t: '<b>CETAK</b> menjadi <b>print()</b>.' }],
             keluar: v => `Jari-jari: ${v[0]}\n${fTitik(3.14 * v[0] * v[0])}`, tanya: 'Cocokkan pseudocode B05 dengan Python baris demi baris. Ubah r dan jalankan lagi.', a: 'Setiap baris pseudocode punya pasangan baris Python. Yang berubah hanya cara menulis: ← menjadi =, BACA menjadi input, CETAK menjadi print.' },
           { n: 'Luas permukaan kubus', pseudo: ['Algoritma Menghitung Luas Permukaan Kubus', 'BACA sisi', 'luas_permukaan ← luas(sisi) * 6', 'CETAK luas_permukaan'], python: ['def luas(sisi):', '    return sisi * sisi', '', 'sisi = int(input("Sisi: "))', 'luas_permukaan = luas(sisi) * 6', 'print(luas_permukaan)'], param: [{ n: 'sisi', v: 3, min: 1, max: 30 }],
             langkah: [{ ps: [2], py: [0, 1], t: 'Pseudocode memakai modul <b>luas(sisi)</b>. Di Python, modul itu dibuat dulu dengan <b>def … return</b>.' }, { ps: [1], py: [3], t: 'BACA sisi menjadi input().' }, { ps: [2], py: [4], t: 'Hasil luas(sisi) dikali 6 karena kubus punya 6 sisi persegi.' }, { ps: [3], py: [5], t: 'CETAK menjadi print().' }],
             keluar: v => `Sisi: ${v[0]}\n${v[0] * v[0] * 6}`, tanya: 'Pseudocode B06 memakai modul luas. Perhatikan bagian Python yang tidak ada di pseudocode.', a: 'Pseudocode tidak menuliskan isi modul luas; di Python modul itu harus ditulis lengkap sebelum dipanggil.' }],
    catatan: 'Sesuai Aktivitas B05 dan B06 serta Tabel 2.28 dan 2.29 buku.' },

  { tipe: 'praktik', id: 'lab3', waktu: 12, n: 'Nirokke', p: 3, label: 'Praktik B05', judul: 'Pseudocode luas lingkaran ke Blockly',
    soal: [{ n: 'B05 Luas lingkaran', tanya: 'Kali ini program meminta masukan r dari pengguna.',
             langkah: [{ t: 'Baca pseudocode ini dan tulis deskripsi naratifnya di buku.', layar: preKode(['Algoritma Menghitung Luas Lingkaran', 'BACA r', 'luasLingkaran ← 3,14 * r * r', 'CETAK luasLingkaran'], [], 'ps', 'Pseudocode') },
               { t: 'Susun bloknya. Untuk BACA r, pakai blok <b>prompt for number with message</b> dari kategori Text.', tumpukan: [{ nama: 'u', label: 'program', x: 20, y: 60, baris: ['set:set r to {prompt for number: "Jari-jari"}', 'set:set luasLingkaran to {3.14 × r × r}', 'say:print {luasLingkaran}'] }] },
               { t: 'Klik tab Python dan cocokkan. Kode Blockly untuk masukan bisa berbeda bentuknya; yang penting r diisi dari masukan pengguna.', layar: preKode(['r = int(input("Jari-jari: "))', 'luasLingkaran = 3.14 * r * r', 'print(luasLingkaran)'], [], '', 'Python') },
               { t: 'Jalankan, isi r dengan 4, lalu dengan nilai lain. Simpan pekerjaanmu dan tulis kesimpulan di jurnal.', layar: '<div class="out">Jari-jari: 4<br>▶ 50.24</div>' }],
             uji: { param: [{ n: 'r', v: 4, min: 1, max: 30 }], hitung: v => 3.14 * v[0] * v[0], label: (v, h) => fTitik(h) },
             a: 'Pseudocode, blok, dan Python menjalankan langkah yang sama: baca r, hitung, cetak.' }],
    catatan: LAB_CAT + ' Sesuai Aktivitas B05 dan Tabel 2.28 dan 2.29 buku.' + LINK_CAT },

  { tipe: 'penentu', id: 'penentu3', waktu: 4, n: 'Nirokke', p: 3, label: 'Penentu', judul: 'Pseudocode ke Python', tp: ['TP2'], ulang: 'eks3',
    soal: [{ id: 'P-05', tp: 'TP2', soal: 'Baris pseudocode <b>luasLingkaran ← 3,14 * r * r</b> ditulis dalam Python menjadi …', kunci: 0, alasan: 'Tanda ← menjadi =, dan koma desimal menjadi titik.',
             opsi: [{ t: 'luasLingkaran = 3.14 * r * r' }, { t: 'luasLingkaran ← 3,14 * r * r', s: 'Python tidak mengenal tanda ← dan koma desimal.' }, { t: '3.14 * r * r = luasLingkaran', s: 'Nama variabel harus di kiri tanda =.' }, { t: 'print(3.14 * r * r)', s: 'Itu mencetak, tidak menyimpan ke variabel.' }] },
           { id: 'P-06', tp: 'TP2', soal: 'Pseudocode: BACA sisi; luas_permukaan ← luas(sisi) * 6; CETAK luas_permukaan. Dengan luas(sisi) = sisi × sisi dan masukan 4, yang tercetak …', kunci: 0, alasan: 'luas(4) = 16, lalu 16 × 6 = 96.',
             opsi: [{ t: '96' }, { t: '16', s: 'Itu baru luas(sisi), belum dikali 6.' }, { t: '24', s: 'Itu 4 × 6; luas(sisi) dihitung dulu.' }, { t: '64', s: 'Itu 4 × 4 × 4, volume kubus.' }] }],
    catatan: PENENTU_CAT },

  { tipe: 'praktik', id: 'lab4', waktu: 12, n: 'Nirokke', p: 3, label: 'Praktik B06', judul: 'Pseudocode persegi dan kubus, tanpa panduan blok',
    soal: [{ n: 'B06 Persegi dan kubus', tanya: 'Terjemahkan sendiri dua pseudocode ini ke blok dan Python.',
             langkah: [{ t: 'Pseudocode 1: luas persegi bersisi 3.', layar: preKode(['Algoritma Menghitung Luas Persegi', 'BACA sisi', 'luas ← sisi * sisi', 'CETAK luas'], [], 'ps', 'Pseudocode') },
               { t: 'Pseudocode 2: luas permukaan kubus bersisi 20.', layar: preKode(['Algoritma Menghitung Luas Permukaan Kubus', 'BACA sisi', 'luas_permukaan ← luas(sisi) * 6', 'CETAK luas_permukaan'], [], 'ps', 'Pseudocode') },
               { t: 'Susun blok dan tulis kode Python untuk keduanya di lembar kerja. Ingat: luas(sisi) harus dibuat dulu sebagai function.', layar: 'Petunjuk: lihat lagi simulasi tadi, lalu tutup dan tulis sendiri.' },
               { t: 'Simpan pekerjaanmu. Jawab refleksi buku di jurnal.', layar: 'Mana yang paling mudah untukmu: flowchart atau pseudocode? Blok atau tekstual?' }],
             uji: { param: [{ n: 'sisi', v: 3, min: 1, max: 30 }], hitung: v => [v[0] * v[0], v[0] * v[0] * 6], label: (v, h) => `persegi ${h[0]}, permukaan kubus ${h[1]}` },
             a: 'Sisi 3 menghasilkan luas persegi 9; kubus bersisi 20 menghasilkan luas permukaan 2400.' }],
    catatan: LAB_CAT + ' Sesuai Aktivitas B06 buku. Murid yang selesai cepat mendampingi teman sebelah.' + LINK_CAT },

  { tipe: 'jalur', id: 'jalur3', waktu: 6, n: 'Nirokke', p: 3, label: 'Latihan bertingkat', judul: 'Lanjutkan isi gelasmu', durasi: 240, banyak: [2, 2, 1], tag: 'telusur', soal: 'Kerjakan soal di tingkatmu. <b>Telusuri seperti lembar kerja: masukan, nilai variabel, keluaran.</b>', tugas: JALUR_TUGAS, catatan: '4 menit kerja, 2 menit mencocokkan. Murid mengerjakan di buku setelah komputer dimatikan. ' + JALUR_CAT },

  { tipe: 'juara', id: 'juara', waktu: 5, n: 'Nambahi', p: 3, label: 'Soal juara', judul: 'Pilih satu soal, pikirkan sampai tuntas', durasi: 240,
    aturan: 'Empat menit. Dua menit pertama tanpa petunjuk. Tulis yang sudah dicoba, termasuk yang gagal.',
    soal: [{ id: 'J-01', tp: 'TP1', judul: 'Kode yang error', t: 'Rafi menulis kode Python ini, tetapi muncul error:<br><b>nama = input("Siapa namamu? ")</b><br><b>printf("Halo, " + nama)</b><br><br><b>a.</b> Baris mana yang salah?<br><b>b.</b> Perbaiki kodenya.<br><b>c.</b> Mengapa kesalahan seperti ini tidak terjadi di Scratch?', petunjuk: ['Perintah menampilkan di Python adalah print.', 'Di Scratch, perintah sudah tersedia dalam bentuk blok.'],
             jawab: '<b>a.</b> Baris 2: printf bukan perintah Python. <b>b.</b> print("Halo, " + nama). <b>c.</b> Blok Scratch sudah berbentuk perintah yang benar, jadi tidak ada salah ketik nama perintah.' },
           { id: 'J-02', tp: 'TP2', judul: 'Flowchart ke Python', t: 'Terjemahkan flowchart nol, positif, negatif ke Python:<br>READ bil; bil = 0? Ya: PRINT "NOL"; Tidak: bil > 0? Ya: PRINT "Bilangan Positif"; Tidak: PRINT "Bilangan Negatif".<br><br><b>a.</b> Tulis kodenya dengan if, elif, else.<br><b>b.</b> Apa keluarannya untuk bil = −3?', petunjuk: ['Python menulis "sama dengan" sebagai ==.', 'elif berarti "jika tidak, periksa lagi".'],
             jawab: '<b>a.</b> bil = int(input()); if bil == 0: print("NOL"); elif bil > 0: print("Bilangan Positif"); else: print("Bilangan Negatif") (setiap print menjorok di bawah barisnya). <b>b.</b> Bilangan Negatif.' },
           { id: 'J-03', tp: 'TP2', judul: 'Keliling lingkaran', t: 'Tulis pseudocode dan kode Python untuk menghitung keliling lingkaran K = 2 × 3,14 × r dengan r dibaca dari pengguna. Berapa keluarannya untuk r = 10?', petunjuk: ['Ikuti pola pseudocode luas lingkaran: BACA, hitung, CETAK.'],
             jawab: 'BACA r; keliling ← 2 * 3,14 * r; CETAK keliling. Python: r = int(input()); keliling = 2 * 3.14 * r; print(keliling). Untuk r = 10: 62.8.' }],
    catatan: 'J-01 memakai kesalahan yang memang tercetak di buku (printf pada contoh Python); bisa dipakai untuk melatih ketelitian. J-02 memakai Gambar 2.10.' },

  { tipe: 'karya', id: 'karya', waktu: 7, n: 'Nambahi', p: 3, label: 'Karya', judul: 'Pilih bentuk karyamu', durasi: 300,
    soal: 'Tunjukkan pemahamanmu dengan cara yang paling kamu sukai. Kelompok 3 atau 4 santri, cukup setengah halaman buku.',
    pilihan: [
      { t: '<b>Flowchart</b> program yang menghitung luas persegi dari panjang sisinya.', c: 'Mulai → input s → luas = s × s → tampilkan luas → Selesai.' },
      { t: '<b>Program Python pendek</b> dengan satu kesalahan. Teman mencari kesalahannya.', c: 's = input("Sisi: ") lalu print(s * s). Kesalahannya: s masih berupa teks, seharusnya int(input("Sisi: ")).' },
      { t: 'Jelaskan <b>kapan memilih blok dan kapan memilih Python</b>, masing-masing satu alasan.', c: 'Blok cocok untuk pemula karena tidak perlu hafal aturan penulisan. Python cocok untuk program panjang karena lebih ringkas ditulis.' }],
    catatan: 'Nambahi dan diferensiasi produk: kelompok memilih menggambar, menulis, atau berbicara. Kriterianya sama untuk ketiganya: benar, jelas, ada alasan. 5 menit bekerja, 2 menit bertukar karya dengan kelompok sebelah; yang memilih berbicara menyampaikannya saat bertukar. Ketuk Contoh hanya bila kelompok buntu. Karya yang belum selesai diteruskan di asrama.' },

  { tipe: 'refleksi', id: 'refleksi', waktu: 3, n: 'Tutup', p: 3, label: 'Refleksi', judul: 'Sekarang, seberapa penuh gelasmu?',
    tujuan: [{ t: 'Aku bisa membandingkan pemrograman visual blok dan tekstual.', ulang: 'konsep1' }, { t: 'Aku bisa menerjemahkan blok ke kode Python.', ulang: 'eks1' }, { t: 'Aku bisa menelusuri flowchart dan pseudocode, lalu menerjemahkannya.', ulang: 'eks2' }],
    tiket: 'Jelaskan kepada temanmu: <b>mana yang paling mudah untukmu, pemrograman blok atau tekstual? Mengapa?</b>',
    contoh: 'Blok lebih mudah karena tidak perlu menghafal sintaks. Tekstual lebih leluasa, dan logikanya sama dengan blok yang sudah kupelajari.',
    catatan: 'Sesuai Ayo, Refleksi buku setelah Aktivitas B06. Penilaian diri 1 menit, penjelasan berpasangan 2 menit.' },

  { tipe: 'ingat', id: 'tiket3', waktu: 4, n: 'Tutup', p: 3, label: 'Tiket keluar', judul: 'Tiga soal penutup', hitung: true, tp: 'TP2', durasi: 180, ajakan: 'Kerjakan sendiri di selembar kertas. Hasilnya menentukan bagian yang diulang sebelum materi berikutnya.',
    soal: [{ t: 'Apa yang dimaksud pseudocode?', j: 'Algoritma yang ditulis mirip kode tetapi disederhanakan agar mudah dibaca manusia' }, { t: 'Tulis kode Python untuk CETAK luas.', j: 'print(luas)' }, { t: 'Luas permukaan kubus bersisi 3?', j: '54' }],
    catatan: TIKET_CAT },

  { tipe: 'rekap', waktu: 1, n: 'Tutup', p: 3, label: 'Rekap', judul: 'Hasil belajarmu di materi ini', catatan: 'Tutup dengan rekap. Tandai "Materi ini sudah selesai" saat mengakhiri pertemuan. Sesudah ini buku memuat Uji Kompetensi Bab II.' },

  /* ===== TAMBAHAN ===== */
  { tipe: 'kuis', id: 'kuis', waktu: 0, n: 'Tambahan', p: 0, label: 'Kuis', judul: 'Cek pemahamanmu', jumlah: { 1: 2, 2: 2, 3: 1 }, catatan: 'Lima soal acak dari seluruh materi, jadi dipakai sesudah pertemuan 3.' },
  { tipe: 'latihan', id: 'latihan', waktu: 0, n: 'Tambahan', p: 0, label: 'Latihan tambahan', judul: 'Soal selalu baru', levelNama: ['Satu langkah', 'Dua langkah', 'Bernalar'], catatan: 'Soal dibuat acak dengan angka berbeda dari seluruh materi.' }
];

/* BANK SOAL. tag: translasi, telusur. Jawaban berupa bilangan bulat positif. */
const beda = (o, ulang) => new Set([o.jawab, ...o.salah.map(s => s[0])]).size === o.salah.length + 1 && o.salah.every(s => Number.isInteger(s[0]) && s[0] > 0) && Number.isInteger(o.jawab) && o.jawab > 0 ? o : ulang();
const BANK = [
  { id: 'L1-T1', tag: 'translasi', level: 1, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menentukan keluaran kode Python dengan variabel dan perkalian', gen() { const a = R(3, 12), b = R(2, 9), jw = a * b;
    return beda({ soal: `p = ${a}<br>l = ${b}<br>print(p * l)<br>Apa yang tercetak?`, jawab: jw, label: '', salah: [[a + b, 'Tanda * berarti kali, bukan tambah.'], [2 * (a + b), 'Itu keliling; kodenya hanya p * l.'], [a * 10 + b, 'print mencetak hasil hitungan, bukan menempelkan angka.']], petunjuk: [`p = ${a}, l = ${b}.`, `Hitung ${a} × ${b}.`], langkah: [`p * l = ${a} × ${b} = ${jw}`] }, () => this.gen()); } },
  { id: 'L2-T1', tag: 'translasi', level: 2, tp: 'TP1', kognitif: 'C3', tipe: 'gen', indikator: 'Menelusuri perulangan for dengan range', gen() { const n = R(3, 7), k = R(2, 9), jw = n * k;
    return beda({ soal: `total = 0<br>for i in range(${n}):<br>&nbsp;&nbsp;&nbsp;&nbsp;total = total + ${k}<br>print(total)<br>Apa yang tercetak?`, jawab: jw, label: '', salah: [[k, 'Penambahan diulang, bukan sekali.'], [n + k, 'total ditambah ' + k + ' sebanyak ' + n + ' kali.'], [(n + 1) * k, 'range(' + n + ') berisi ' + n + ' putaran, mulai dari 0.']], petunjuk: [`range(${n}) berarti ${n} putaran.`, `Setiap putaran total bertambah ${k}.`], langkah: [`${n} putaran × ${k} = ${jw}`] }, () => this.gen()); } },
  { id: 'L3-T1', tag: 'translasi', level: 3, tp: 'TP1', kognitif: 'C4', tipe: 'gen', indikator: 'Menelusuri percabangan if-else di Python', gen() { const nilai = R(60, 95), p = R(3, 9), q = R(10, 20), jw = nilai >= 75 ? nilai + p : nilai + q, lain = nilai >= 75 ? nilai + q : nilai + p;
    return beda({ soal: `nilai = ${nilai}<br>if nilai >= 75: bonus = ${p}<br>else: bonus = ${q}<br>print(nilai + bonus)<br>Apa yang tercetak?`, jawab: jw, label: '', salah: [[lain, `Syarat ${nilai} >= 75 bernilai ${nilai >= 75 ? 'benar' : 'salah'}, jadi cabang lain yang dijalankan.`], [nilai, 'Nilai bonus belum ditambahkan.'], [nilai + p + q, 'Hanya satu cabang yang dijalankan.']], petunjuk: [`Periksa dulu: apakah ${nilai} >= 75?`, 'Hanya satu isi bonus yang dijalankan.'], langkah: [`${nilai} >= 75 → ${nilai >= 75 ? 'benar' : 'salah'}`, `bonus = ${nilai >= 75 ? p : q}`, `${nilai} + ${nilai >= 75 ? p : q} = ${jw}`] }, () => this.gen()); } },

  { id: 'L1-F1', tag: 'telusur', level: 1, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menelusuri flowchart luas persegi', gen() { const s = R(3, 15), jw = s * s;
    return beda({ soal: `Flowchart: Mulai → READ sisi → LuasPersegi ← sisi × sisi → PRINT LuasPersegi → Selesai. Masukannya ${s}. Apa keluarannya?`, jawab: jw, label: '', salah: [[4 * s, 'Itu keliling persegi.'], [2 * s, 'Luas persegi sisi × sisi, bukan sisi × 2.'], [s * s * 6, 'Itu luas permukaan kubus.']], petunjuk: [`READ sisi: sisi = ${s}.`, `${s} × ${s} = ?`], langkah: [`sisi = ${s}`, `LuasPersegi = ${s} × ${s} = ${jw}`] }, () => this.gen()); } },
  { id: 'L2-F1', tag: 'telusur', level: 2, tp: 'TP2', kognitif: 'C3', tipe: 'gen', indikator: 'Menelusuri flowchart bersubprogram luas permukaan kubus', gen() { const s = R(2, 12), jw = 6 * s * s;
    return beda({ soal: `Flowchart: READ sisi → luas ← luasPersegi(sisi) → LuasPermukaan ← luas × 6 → PRINT LuasPermukaan. Subprogram luasPersegi mengembalikan sisi × sisi. Masukannya ${s}. Apa keluarannya?`, jawab: jw, label: '', salah: [[s * s, 'Itu baru luas satu persegi, belum dikali 6.'], [6 * s, 'Luas persegi dihitung dulu: sisi × sisi.'], [s * s * s, 'Itu volume kubus.']], petunjuk: ['Jalankan subprogram lebih dulu.', `luasPersegi(${s}) = ${s * s}.`], langkah: [`luas = ${s} × ${s} = ${s * s}`, `LuasPermukaan = ${s * s} × 6 = ${jw}`] }, () => this.gen()); } },
  { id: 'L3-F1', tag: 'telusur', level: 3, tp: 'TP2', kognitif: 'C4', tipe: 'gen', indikator: 'Menelusuri pseudocode dengan percabangan', gen() { const a = R(3, 20), b = R(3, 20); if (a === b) return this.gen(); const sel = Math.abs(a - b), jw = sel * 2;
    return beda({ soal: `Pseudocode:<br>BACA a, b<br>IF a > b THEN hasil ← a − b<br>ELSE hasil ← b − a<br>CETAK hasil * 2<br>Masukannya a = ${a} dan b = ${b}. Apa yang tercetak?`, jawab: jw, label: '', salah: [[sel, 'hasil belum dikali 2.'], [(a + b) * 2, 'hasil adalah selisih, bukan jumlah.'], [sel + 2, 'Dikali 2, bukan ditambah 2.']], petunjuk: [`Apakah ${a} > ${b}?`, 'Pilih cabang yang sesuai, lalu kalikan 2.'], langkah: [`${a} > ${b} → ${a > b ? 'benar' : 'salah'}`, `hasil = ${sel}`, `${sel} × 2 = ${jw}`] }, () => this.gen()); } },

  { id: 'L1-01', level: 1, tp: 'TP1', kognitif: 'C1', tipe: 'pg', indikator: 'Mengenali pengertian pemrograman tekstual', soal: 'Pemrograman yang kodenya ditulis sebagai teks dengan aturan penulisan (sintaks) tertentu disebut pemrograman …', opsi: ['tekstual', 'visual blok', 'flowchart', 'pseudocode'], kunci: 0, pembahasan: 'Pemrograman tekstual menulis kode sebagai teks, misalnya Python dan C.' },
  { id: 'L1-02', level: 1, tp: 'TP1', kognitif: 'C1', tipe: 'bs', indikator: 'Mengenali kelebihan pemrograman visual blok', soal: 'Pemrograman visual blok mengurangi kemungkinan kesalahan sintaks.', kunci: true, pembahasan: 'Blok sudah berbentuk perintah yang benar, jadi tidak ada salah ketik.' },
  { id: 'L1-03', level: 1, tp: 'TP2', kognitif: 'C1', tipe: 'pg', indikator: 'Mengenali simbol masukan dan keluaran flowchart', soal: 'Simbol flowchart untuk READ dan PRINT berbentuk …', opsi: ['jajar genjang', 'belah ketupat', 'lonjong', 'persegi panjang bergaris dobel'], kunci: 0, pembahasan: 'Jajar genjang adalah simbol masukan dan keluaran.' },
  { id: 'L2-01', level: 2, tp: 'TP1', kognitif: 'C2', tipe: 'pg', indikator: 'Menerjemahkan blok perulangan ke Python', soal: 'Blok Scratch <b>repeat 3</b> setara dengan kode Python …', opsi: ['for i in range(3):', 'print(3)', 'if i < 3:', 'def repeat(3):'], kunci: 0, pembahasan: 'repeat menjadi for dengan range(3): tiga putaran.' },
  { id: 'L2-02', level: 2, tp: 'TP2', kognitif: 'C2', tipe: 'bs', indikator: 'Memahami sifat pseudocode', soal: 'Pseudocode bisa langsung dijalankan oleh komputer seperti kode Python.', kunci: false, pembahasan: 'Pseudocode masih berupa kerangka yang mudah dibaca manusia; harus diterjemahkan dulu ke bahasa pemrograman.' },
  { id: 'L2-03', level: 2, tp: 'TP1', kognitif: 'C2', tipe: 'pg', indikator: 'Menerjemahkan blok keluaran ke Python', soal: 'Blok Scratch <b>say [Halo]</b> setara dengan kode Python …', opsi: ['print("Halo")', 'input("Halo")', 'Halo = print', 'say("Halo")'], kunci: 0, pembahasan: 'print() menampilkan teks seperti blok say.' },
  { id: 'L3-01', level: 3, tp: 'TP1', kognitif: 'C4', tipe: 'pg', indikator: 'Menganalisis penyebab kesalahan sintaks', soal: 'Kode <b>print("Halo"</b> membuat program error. Penyebabnya …', opsi: ['tanda kurung tutup tidak ada', 'print harus ditulis huruf kapital', 'teks tidak boleh memakai tanda petik', 'Python tidak mengenal print'], kunci: 0, pembahasan: 'Kurang satu tanda saja sudah membuat kode tekstual error; inilah kesalahan sintaks.' },
  { id: 'L3-02', level: 3, tp: 'TP2', kognitif: 'C4', tipe: 'pg', indikator: 'Menganalisis fungsi simbol subprogram', soal: 'Flowchart luas permukaan kubus memanggil subprogram luasPersegi(sisi) alih-alih menulis ulang rumusnya. Hal ini menunjukkan penerapan …', opsi: ['dekomposisi dan abstraksi', 'percabangan', 'perulangan', 'kesalahan sintaks'], kunci: 0, pembahasan: 'Masalah besar dipecah dan memakai modul yang sudah ada tanpa perlu melihat isinya.' }
];
