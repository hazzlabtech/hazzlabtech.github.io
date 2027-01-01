# Pak Hazz Mengajar

Media interaktif Matematika kelas VIII dan IX serta Informatika kelas IX.

Situs: https://hazzlabtech.github.io/ · MTs An-Nawawi 01 Berjan

Satu mesin untuk semua materi. Tiap materi hanya berisi pelajarannya sendiri.

| Berkas | Isi | Kapan diubah |
| --- | --- | --- |
| `mesin/` | Mesin slide, alat gambar, dan tampilan | Saat memperbaiki atau menambah fitur untuk semua materi |
| `plsv/`, `relasi/`, `translasi/` | Satu folder untuk satu materi: `index.html`, `isi.js`, `adegan.js` | Saat mengubah isi pelajaran |
| `contoh/` | Kerangka materi baru, tidak muncul di halaman depan | Disalin, tidak perlu diubah |
| `materi.js` | Daftar dan urutan materi, ditambah soal pembuka | Setiap menambah materi |
| `spreadsheet/Kode.gs` | Penghubung spreadsheet (Google Apps Script), tanpa alamat dan kunci | Saat kolom spreadsheet berubah |
| `kartu.html` | Kartu jawaban A-B-C-D untuk dicetak | Tidak perlu |
| `index.html`, `ruang-guru.html` | Halaman depan dan Ruang guru | Jarang |

## Menambah materi

1. Salin folder `contoh`, lalu beri nama baru dengan huruf kecil tanpa spasi, misalnya `relasi-fungsi`.
2. Di `isi.js`, isi `CONFIG`, `SLIDES`, dan `BANK`. `CONFIG.id` disamakan dengan nama folder.
   Isi juga `CONFIG.kbc` untuk Kurikulum Berbasis Cinta (Kepdirjen Pendis Nomor 6077 Tahun 2025): `cinta` (2 topik Panca Cinta), `dpl` (2 dimensi profil lulusan), `integrasi` (materi integrasi KBC, satu sampai dua kalimat), dan `nilai` (`t` pertanyaan renungan, `contoh` jawaban). Panca Cinta dan profil lulusan tampil di slide Tujuan, renungan di slide Refleksi, dan rinciannya di catatan guru slide Tujuan.
   Isi `CONFIG.model` dengan model pembelajaran yang sesuai alur slidenya: `discovery`, `pbl`, `pjbl`, atau `langsung`. Namanya tampil di slide Tujuan; sintaks, nomor slide, dan diferensiasinya disusun otomatis di Panel guru, tab Model dan diferensiasi.
3. Di `index.html`, ganti `title` dan `description`, lalu hapus baris `robots`.
4. Di `materi.js`, tambahkan satu blok baru dengan `id` yang sama dan `url: 'relasi-fungsi/index.html'`.
5. Klik ganda `index.html` di folder baru untuk mencoba. Setelah itu unggah folder baru dan `materi.js`.

Mesin tidak perlu disalin. Tidak perlu membuat repositori baru.

## Daftar murid dan bank soal dari spreadsheet

1. Unggah `Bank Pak Hazz Mengajar.xlsx` ke Google Drive, buka dengan Google Spreadsheet, lalu pilih File, Simpan sebagai Google Spreadsheet. Atau buat spreadsheet kosong dan pakai menu "Siapkan lembar kosong" sesudah langkah 2.
2. Buka Ekstensi, Apps Script. Hapus isinya, tempel `spreadsheet/Kode.gs`, lalu simpan.
3. Pilih Terapkan, Penerapan baru, Aplikasi web. Jalankan sebagai: Saya. Yang memiliki akses: Siapa saja. Setujui izinnya, lalu salin alamat yang diakhiri `/exec`.
4. Muat ulang spreadsheet. Pilih menu "Pak Hazz Mengajar", lalu "Tampilkan kunci sambungan".
5. Di Ruang guru pada laptop mengajar, tekan "Spreadsheet", isi alamat dan kunci, lalu "Ambil data".

Data disimpan di laptop, jadi mengajar tidak membutuhkan internet. Tekan "Ambil data" lagi setiap spreadsheet berubah. Soal dengan ID yang sama menggantikan soal bawaan, ID baru menambah soal, dan `tidak` di kolom Aktif menyembunyikannya. Bila `Kode.gs` diubah, buat versi baru lewat Terapkan, Kelola penerapan.

Alamat dan kunci tidak boleh ditulis di repositori ini.

## Asesmen (penilaian harian) dengan PIN

Menu Asesmen di halaman depan membuka `asesmen/`. Soal asesmen hanya ada di spreadsheet, tidak di repositori ini.

| Lembar | Kolom |
| --- | --- |
| `Asesmen` | ID, Judul, Sub, Mapel, Kelas, PIN, Aktif |
| `SoalAsesmen` | Asesmen (berisi ID), Paket (A atau B), No, Level, Skor, Menit, Stimulus, Tanya a, Tanya b, Tanya c, Kunci a, Kunci b, Kunci c |

- Spreadsheet mengirim soal hanya bila kunci sambungan dan PIN cocok. PIN tidak pernah dikirim ke laptop. Daftar asesmen (tanpa PIN dan soal) ikut terambil saat "Ambil data".
- Kolom Menit adalah bobot waktu tiap soal. Tayangan menskalakannya ke 60 atau 65 menit yang dipilih guru.
- Stimulus, Tanya, dan Kunci boleh memakai tag `<b> <i> <u> <sup> <sub> <br> <table> <tr> <th> <td>`, serta `<big>` untuk baris data yang ditulis besar. Tulis tabel dalam satu baris sel.
- Setelah dibuka saat online, soal disimpan di laptop dalam keadaan terkunci dengan PIN, sehingga bisa dibuka lagi tanpa internet dengan PIN yang sama. PIN yang ditolak spreadsheet menghapus salinan itu.
- Mengganti PIN atau menulis `tidak` di kolom Aktif cukup dilakukan di spreadsheet.

## Tipe slide untuk kelas tanpa HP

| Tipe | Kegunaan |
| --- | --- |
| `penentu` | Pertanyaan A-B-C-D yang dijawab dengan kartu atau jari. Persentasenya menentukan lanjut atau mengulang. |
| `lengkapi` | Contoh yang langkahnya makin banyak dikerjakan murid |
| `ingat` | Mengingat tanpa membuka catatan. Dengan `hitung: true` menjadi tiket keluar. |
| `juara` | Soal bernalar dengan petunjuk bertahap |
| `karya` | Diferensiasi produk: tiga pilihan karya (menggambar, menulis, berbicara) dengan kriteria yang sama. `pilihan: [{t, c}]`, `t` tugas dan `c` contoh |
| `relasi` | Diagram panah, pasangan, dan diagram Cartesius yang saling mengikuti. Muat `../mesin/relasi.js` sebelum `isi.js` |
| `kelompokkan` | Kartu dipilah ke dua wadah. Memakai berkas yang sama |

Pintasan: R undian nama, W waktu, G panel guru, M daftar slide, J jam pelajaran, F layar penuh.

## Dipakai tanpa internet

Salin seluruh folder situs ke laptop, lalu klik ganda `index.html` di folder utama. Satu folder materi saja tidak bisa jalan, karena mesinnya ada di folder `mesin`.

## Jangan diunggah

Repositori ini bisa dilihat siapa saja. Jangan mengunggah daftar nama murid, alamat dan kunci sambungan spreadsheet, berkas cadangan Ruang guru, soal ulangan, atau PDF buku.

## Kata murid dan santri

Pakai **murid** untuk kegiatan di kelas, madrasah, lab, ekskul, lapangan, dan ulangan. Pakai **santri** hanya untuk kehidupan di asrama atau pondok, misalnya kamar, lemari, piket asrama, dapur, koperasi pondok, dan mengaji.
