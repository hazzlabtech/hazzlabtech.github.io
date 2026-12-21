# Pak Hazz Mengajar

Media interaktif Matematika kelas VIII dan IX serta Informatika kelas IX.

Situs: https://hazzlabtech.github.io/ · MTs An-Nawawi 01 Berjan

Satu mesin untuk semua materi. Tiap materi hanya berisi pelajarannya sendiri.

| Berkas | Isi | Kapan diubah |
| --- | --- | --- |
| `mesin/` | Mesin slide, alat gambar, dan tampilan | Saat memperbaiki atau menambah fitur untuk semua materi |
| `plsv/`, `translasi/` | Satu folder untuk satu materi: `index.html`, `isi.js`, `adegan.js` | Saat mengubah isi pelajaran |
| `contoh/` | Kerangka materi baru, tidak muncul di halaman depan | Disalin, tidak perlu diubah |
| `materi.js` | Daftar dan urutan materi, ditambah soal pembuka | Setiap menambah materi |
| `index.html`, `ruang-guru.html` | Halaman depan dan Ruang guru | Jarang |

## Menambah materi

1. Salin folder `contoh`, lalu beri nama baru dengan huruf kecil tanpa spasi, misalnya `relasi-fungsi`.
2. Di `isi.js`, isi `CONFIG`, `SLIDES`, dan `BANK`. `CONFIG.id` disamakan dengan nama folder.
3. Di `index.html`, ganti `title` dan `description`, lalu hapus baris `robots`.
4. Di `materi.js`, tambahkan satu blok baru dengan `id` yang sama dan `url: 'relasi-fungsi/index.html'`.
5. Klik ganda `index.html` di folder baru untuk mencoba. Setelah itu unggah folder baru dan `materi.js`.

Mesin tidak perlu disalin. Tidak perlu membuat repositori baru.

## Dipakai tanpa internet

Salin seluruh folder situs ke laptop, lalu klik ganda `index.html` di folder utama. Satu folder materi saja tidak bisa jalan, karena mesinnya ada di folder `mesin`.

## Jangan diunggah

Repositori ini bisa dilihat siapa saja. Jangan mengunggah daftar nama murid, berkas cadangan Ruang guru, soal ulangan, atau PDF buku.
