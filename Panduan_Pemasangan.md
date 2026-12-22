# Panduan Pemasangan SIM Santri Al-Hadi

## A. Persiapan
1. Gunakan akun Google milik sekretariat/pengelola teknis.
2. Buat Google Spreadsheet baru bernama `DATABASE SIM SANTRI AL-HADI`.
3. Jangan gunakan spreadsheet daftar santri lama sebagai database langsung. Simpan sebagai sumber arsip/migrasi.

## B. Memasang Apps Script
1. Buka spreadsheet database.
2. Pilih Extensions > Apps Script.
3. Hapus kode contoh, lalu tempel isi `Code.gs`.
4. Klik tanda + > HTML. Buat file `Index`, `Styles`, dan `Scripts` (tanpa menulis ekstensi `.html` pada nama file di editor).
5. Salin isi file HTML yang sesuai.
6. Simpan project.

## C. Membuat database awal
1. Pilih fungsi `setupDatabase` di dropdown editor Apps Script.
2. Klik Run dan setujui otorisasi.
3. Fungsi membuat sheet database dan mengisi master awal kompleks serta kamar.
4. Kapasitas awal kamar diisi 3 orang. Sekretariat dapat mengubahnya pada menu Hunian & Kamar.
5. Nomor induk disimpan sebagai teks untuk mencegah perubahan angka 18 digit oleh Google Sheets.

PENTING: gunakan spreadsheet baru yang masih kosong. Jika Anda memasang ke database lama dengan header berbeda, setup akan berhenti agar tidak menimpa struktur lama.

## D. Menetapkan password sekretariat
1. Pilih fungsi `setInitialAdminPassword`.
2. Klik Run.
3. Dialog meminta password minimal 14 karakter.
4. Password disimpan sebagai hash pada Script Properties; jangan menaruh password pada sheet atau source code.
5. Catat password di tempat aman yang dikelola sekretariat.

## E. Deploy aplikasi
1. Klik Deploy > New deployment.
2. Pilih Web app.
3. Execute as: Me.
4. Atur akses agar tautan viewer dapat dibuka oleh penerima link. Pada konfigurasi Google Workspace tertentu, akses publik dapat dibatasi administrator domain.
5. Klik Deploy.
6. Salin URL Web App.

Karena viewer tidak menggunakan akun individual, link harus diperlakukan sebagai kunci rahasia. Jangan pasang di grup publik atau media sosial.

## F. Membuat link DIVISI dan PENGASUH
1. Setelah deployment berhasil, pilih fungsi `getViewerLinks`.
2. Klik Run.
3. Buka Execution log untuk melihat dua URL.
4. Bagikan URL `divisi` kepada pengurus divisi.
5. Bagikan URL `pengasuh` kepada pengasuh.
6. Bila tautan tersebar, jalankan `rotateViewerKeys()` dan bagikan ulang tautan baru.

## G. Pengelolaan kamar
1. Masuk sebagai sekretariat.
2. Buka menu Hunian & Kamar.
3. Tambah atau ubah kompleks.
4. Tambah atau ubah kode kamar.
5. Atur kapasitas sesuai kondisi aktual.
6. Pilih santri dan kamar tujuan pada formulir penempatan.
7. Perubahan kamar dicatat sebagai riwayat penempatan.

Kompleks awal yang disiapkan dari file sumber: Muhajirin, Anshor, Fathimah, As-Ashofah, dan Ar-Raudhah. Kode kamar awal diambil dari sheet `DAFTAR KAMAR`. Nama penghuni di denah lama sering berupa nama panggilan; cocokkan dengan nama lengkap dan nomor induk sebelum melakukan penempatan.

## H. Migrasi daftar santri
1. Gunakan `AlHadi_Template_Migrasi_Data.xlsx` yang disediakan terpisah.
2. File tersebut memuat 111 nama dari daftar aktif, kategori, dan jenis kelamin.
3. Nomor induk dan nomor kontak tidak tersedia pada file sumber sehingga kolom tersebut dibiarkan kosong.
4. Lengkapi nomor induk resmi, nomor HP santri, nama wali, dan nomor HP wali dari arsip administrasi yang sah.
5. Jangan menebak kecocokan nama panggilan di denah kamar dengan nama lengkap. Verifikasi manual oleh sekretariat.

## I. Uji sebelum dipakai
- Password salah ditolak.
- Link viewer salah/tidak valid ditolak.
- Link DIVISI dan PENGASUH berbeda.
- Direktori terpisah putra dan putri serta urut alfabetis.
- Link PENGASUH dapat melihat dashboard dan direktori.
- Nomor induk duplikat ditolak.
- Nomor induk 18 digit tetap utuh sebagai teks.
- Pengaturan kapasitas kamar bisa diubah.
- Jenis kelamin santri dan kamar sesuai.
- Perpindahan kamar tersimpan pada riwayat.
- Database hanya dapat dibuka oleh pengelola teknis yang berwenang.

## J. Laporan alumni insidentil\nMenu Laporan Alumni hanya untuk kebutuhan khusus seperti Haul Muassis atau Haflah Akhirussanah. Data diambil dari santri yang statusnya sudah ALUMNI; sekretariat dapat memfilter tahun status alumni dan mengunduh CSV. Tidak ada kewajiban melengkapi arsip alumni lama. Alumni lama yang belum pernah tercatat tidak otomatis ditambahkan.\n\n## K. Fitur pengembangan berikutnya
Edit lengkap data santri, upload KK/KTP/KTM ke Drive, cetak presensi, ekspor laporan, backup otomatis, audit perubahan per kolom, dan integrasi resmi EMIS/Digdaya NU. Integrasi menunggu dokumentasi API/otorisasi resmi dari masing-masing platform.
