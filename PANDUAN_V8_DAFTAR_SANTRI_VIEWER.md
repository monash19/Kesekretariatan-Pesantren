# SIM Santri Al-Hadi v8 — Daftar Santri & Viewer Publik

## Perubahan versi 8
- Menu "Presensi Santri" dihapus dan menu "Data Santri" diganti menjadi "Daftar Santri".
- Viewer pengurus dan pengasuh memiliki direktori santri aktif.
- Daftar dipisah Putra dan Putri, urut alfabetis.
- Menampilkan nama, jenis kelamin, HP santri, nama wali, HP wali, kompleks, dan kamar.
- Ringkasan jumlah total, putra, dan putri.
- Unduh Excel-compatible `.xls`: seluruh santri, putra saja, atau putri saja.
- Denah/pemetaan kamar tetap ditampilkan kepada pengurus dan pengasuh.
- Endpoint viewer hanya mengirim bidang yang dibutuhkan; NIK, nomor KK, tanggal lahir, alamat, dokumen, riwayat penyakit, dan nomor induk tidak dikirim ke browser viewer.

## PENTING: alasan tautan sebelumnya meminta akun sekretariat
Pada screenshot, URL yang ditempel di kolom "URL deployment Web App viewer" sama dengan URL yang sedang dibuka pada address bar. Itu adalah deployment yang sedang digunakan (kemungkinan deployment ADMIN), bukan deployment VIEWER terpisah.
Deployment admin memang dibatasi untuk akun sekretariat. Menyalin URL admin lalu menambahkan parameter `?view=divisi` tidak mengubah kebijakan akses deployment.

## Cara membuat viewer agar semua orang dapat membuka tanpa login
Lakukan satu kali saja:
1. Buka proyek Apps Script yang sama dengan database Al-Hadi.
2. Klik Deploy → New deployment → pilih Web app.
3. Description: `SIM Al-Hadi - Viewer Publik`.
4. Execute as: **Me**.
5. Who has access: **Anyone**.
6. Klik Deploy dan selesaikan izin Google.
7. Salin URL Web app yang baru. URL ini harus berbeda dari URL deployment ADMIN.
8. Kembali ke dashboard ADMIN, tempel URL baru itu ke kolom URL deployment Web App viewer.
9. Klik Buat tautan akses. Bagikan link Divisi dan Pengasuh yang dihasilkan.

Jangan mengubah deployment ADMIN yang sudah berfungsi. Jangan tempel URL admin pada kolom viewer. URL viewer adalah deployment kedua yang menjalankan aplikasi sebagai pemilik sehingga pengunjung tidak diminta login dan tetap membaca spreadsheet yang sama.

Jika pilihan "Anyone" tidak tersedia, kemungkinan kebijakan akun Google Workspace membatasi akses publik; pengaturan itu harus diizinkan oleh administrator Workspace. Jangan mengganti deployment admin menjadi Anyone.

## Pembaruan source
Ganti empat file pada proyek Apps Script yang sekarang:
- Code.gs
- Index.html
- Styles.html
- Scripts.html

Simpan, lalu Deploy → Manage deployments → Edit pada deployment ADMIN → New version → Deploy.
Buat deployment VIEWER baru dengan konfigurasi di atas. Database tidak dibuat ulang. Jangan jalankan setupDatabase().

## Format unduhan
Tombol unduh menghasilkan file Excel-compatible `.xls` yang dapat dibuka di Microsoft Excel atau LibreOffice. Kolom yang disertakan: nomor urut, nama santri, jenis kelamin, HP santri, nama wali, HP wali, kompleks, kamar. File terpisah untuk putra, putri, atau gabungan.

## Catatan penggunaan data
Link Anyone dapat dibuka siapa pun yang memperoleh link dan dapat diteruskan. Bagikan hanya kepada pengurus yang berwenang. Viewer hanya menampilkan bidang yang disepakati untuk kebutuhan divisi; database lengkap tetap berada di spreadsheet sekretariat.
