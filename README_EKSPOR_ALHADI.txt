# SIM Santri Al-Hadi — Pembaruan Fitur Ekspor

Paket ini KHUSUS untuk proyek SIM Santri Pondok Pesantren Mahasiswa Al-Hadi Yogyakarta. Ini bukan Generic Edition untuk publik GitHub.

## Pembaruan
- Menambahkan panel **Pusat Ekspor Data** pada Dashboard administrator/sekretariat.
- Menambahkan **Unduh Database Lengkap** dalam satu workbook XLSX multi-sheet. Semua tabel sesuai skema `APP.sheets` dan seluruh kolom yang tersimpan disertakan, termasuk data pribadi sensitif dan seluruh riwayat monitoring.
- Menambahkan **Unduh Direktori Santri Aktif** dalam satu workbook XLSX dengan sheet Ringkasan, Santri Putra, dan Santri Putri.
- Ekspor hanya dapat dijalankan oleh administrator yang lolos pemeriksaan `requireAdmin_`.
- Ekspor meminta konfirmasi sebelum memproses data sensitif.
- File XLSX hasil ekspor disimpan privat di Google Drive akun eksekutor. Spreadsheet sementara dibuang setelah ekspor.
- Database sumber tidak diubah oleh proses ekspor.

## Cara memasang
1. Cadangkan Google Sheets database Al-Hadi.
2. Buka proyek Apps Script yang saat ini digunakan oleh SIM Santri Al-Hadi.
3. Ganti isi `Code.js`, `Index.html`, `Scripts.html`, dan `Styles.html` dengan file dalam ZIP ini. Nama file di Apps Script tetap `Code`, `Index`, `Scripts`, dan `Styles` sesuai jenis file.
4. Periksa `appsscript.json`. Paket ini menambahkan scope Google Sheets, Google Drive, UrlFetch, dan email pengguna untuk proses ekspor.
5. Simpan proyek.
6. Deploy → Manage deployments → Edit deployment ADMIN → pilih New version → Deploy.
7. Jangan mengubah atau menjalankan `setupDatabase()` karena fitur ekspor tidak memerlukan perubahan struktur database.
8. Uji kedua tombol terlebih dahulu dengan akun sekretariat.

## Catatan otorisasi
Pada penggunaan pertama, Google dapat meminta otorisasi Drive dan external request. Tinjau izin dan berikan hanya melalui akun sekretariat resmi. File hasil ekspor bersifat privat; akun yang mengunduh harus memiliki akses Google Drive yang sesuai.

## Keamanan
Ekspor Database Lengkap memuat NIK, nomor KK, alamat, riwayat penyakit, data keluarga, metadata dokumen, riwayat perubahan, data alumni, log, konfigurasi, dan seluruh monitoring sesuai kolom database. Simpan hasilnya secara aman. Jangan unggah ZIP ini, file database, file hasil ekspor, `.clasp.json`, Script ID, atau URL deployment privat ke repositori publik.

## Pemeriksaan yang telah dilakukan
- Sintaks JavaScript backend diperiksa.
- Sintaks JavaScript frontend diperiksa.
- Kesesuaian ID tombol, handler frontend, dan endpoint backend diperiksa secara statis.

Pengujian langsung Google Apps Script, izin Drive, dan proses unduhan pada akun sekretariat tetap harus dilakukan setelah pemasangan.
