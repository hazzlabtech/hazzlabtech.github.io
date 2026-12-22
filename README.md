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

## Tipe slide untuk kelas tanpa HP

| Tipe | Kegunaan |
| --- | --- |
| `penentu` | Pertanyaan A-B-C-D yang dijawab dengan kartu atau jari. Persentasenya menentukan lanjut atau mengulang. |
| `lengkapi` | Contoh yang langkahnya makin banyak dikerjakan murid |
| `ingat` | Mengingat tanpa membuka catatan. Dengan `hitung: true` menjadi tiket keluar. |
| `juara` | Soal bernalar dengan petunjuk bertahap |
| `relasi` | Diagram panah, pasangan, dan diagram Cartesius yang saling mengikuti. Muat `../mesin/relasi.js` sebelum `isi.js` |
| `kelompokkan` | Kartu dipilah ke dua wadah. Memakai berkas yang sama |

Pintasan: R undian nama, W waktu, G panel guru, M daftar slide, J jam pelajaran, F layar penuh.

## Dipakai tanpa internet

Salin seluruh folder situs ke laptop, lalu klik ganda `index.html` di folder utama. Satu folder materi saja tidak bisa jalan, karena mesinnya ada di folder `mesin`.

## Jangan diunggah

Repositori ini bisa dilihat siapa saja. Jangan mengunggah daftar nama murid, alamat dan kunci sambungan spreadsheet, berkas cadangan Ruang guru, soal ulangan, atau PDF buku.
