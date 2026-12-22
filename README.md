# SIM Santri Al-Hadi — Paket Proyek Apps Script

Paket ini adalah starter project lengkap untuk dipasang sebagai Google Apps Script Web App yang terhubung ke Google Sheets.

## Keputusan sistem yang sudah dimasukkan
- Satu akun pengelola Sekretariat menggunakan password admin.
- Link DIVISI dan link PENGASUH terpisah dengan token masing-masing.
- DIVISI: direktori alfabetis putra/putri, kontak santri dan wali, jumlah santri, pemetaan kamar.
- PENGASUH: dashboard perkembangan dan seluruh informasi yang ditampilkan kepada divisi.
- Nomor induk 18 digit: 12 digit NSPP + 2 digit tahun masuk + 4 digit nomor urut. Disimpan sebagai teks.
- Nomor induk harus dimasukkan oleh sekretariat dan diperiksa agar tidak duplikat.
- Pengaturan kompleks, kamar, dan kapasitas melalui antarmuka admin.
- Struktur kompleks awal dari daftar kamar: Muhajirin, Anshor, Fathimah, As-Ashofah, Ar-Raudhah.
- Kode kamar yang terdeteksi pada file sumber dimasukkan sebagai master awal; kapasitas awal 3 dan dapat diubah.

## File dalam paket
- `Code.gs` — backend dan fungsi database.
- `Index.html` — halaman aplikasi.
- `Styles.html` — desain hijau tua dan emas, termasuk logo resmi.
- `Scripts.html` — interaksi antarmuka.\n- `PasswordSetup.html` — dialog aman untuk menetapkan password sekretariat.
- `Database_Schema.csv` — daftar 18 sheet dan kolom.
- `Template_Import_Santri.csv` — daftar nama awal untuk proses migrasi; nomor induk/kontak tetap kosong karena tidak tersedia pada file sumber.
- `Template_Master_Kamar.csv` — daftar kompleks dan kamar.
- `Logo_Resmi_AlHadi.webp` — aset logo.
- `Template_Migrasi_Data.xlsx` — lembar staging migrasi dari daftar aktif dan denah kamar yang Anda unggah.
- `Panduan_Pemasangan.md` — petunjuk instalasi.

## Cara pasang singkat
1. Buat Google Spreadsheet baru khusus database.
2. Extensions > Apps Script.
3. Tempel `Code.gs`.
4. Buat file HTML bernama persis `Index`, `Styles`, `Scripts`, dan `PasswordSetup`; tempel masing-masing isi.
5. Simpan lalu jalankan `setupDatabase()` sekali.
6. Jalankan `setInitialAdminPassword()` dari editor Apps Script. Dialog spreadsheet meminta password admin (minimal 14 karakter).
7. Deploy > New deployment > Web app. Execute as: Me. Untuk token viewer, pilih pengaturan akses yang memungkinkan link dibuka; tautan bersifat rahasia.
8. Jalankan `getViewerLinks()` setelah deploy dan ambil hasil pada Execution log.
9. Bagikan link DIVISI dan PENGASUH secara terpisah.

## Catatan keamanan
Viewer memakai bearer link/token, bukan login individual. Siapa pun yang mendapatkan link dapat melihat data yang disediakan oleh link tersebut. Simpan tautan secara terbatas dan gunakan `rotateViewerKeys()` untuk mencabut tautan lama. Jangan masukkan NIK, KK, alamat lengkap, atau data kesehatan ke tampilan publik. Database Spreadsheet hanya dibagikan kepada sekretariat/pengelola teknis.

## Batasan versi ini
Paket ini merupakan versi awal yang dapat dipasang dan diuji. Fitur edit seluruh detail santri, upload dokumen Drive, cetak presensi PDF, ekspor laporan, backup terjadwal, audit trail field-level, serta integrasi resmi EMIS dan Digdaya NU belum diaktifkan. Integrasi eksternal tidak boleh dibuat dengan scraping atau endpoint tidak resmi; diperlukan dokumentasi/API dan otorisasi lembaga.

## Data awal dari file Excel pengguna
Template migrasi berisi 111 entri nama santri dari sheet DAFTAR NAMA dan 36 kode kamar yang terbaca dari sheet DAFTAR KAMAR. Nama penghuni pada denah lama tidak dipindahkan otomatis karena sebagian berupa nama panggilan; pencocokan harus dilakukan sekretariat.
