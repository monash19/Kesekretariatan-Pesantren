# SIM Santri Al-Hadi — Perbaikan Ekspor Modular

Paket ini KHUSUS untuk proyek SIM Santri Pondok Pesantren Mahasiswa Al-Hadi Yogyakarta.

## Perubahan
- Menghapus panel ekspor database raksasa dari Dashboard.
- Menambahkan ekspor XLSX modular sesuai menu:
  - Daftar Santri: MASTER_SANTRI, DATA_KELUARGA, DATA_AKADEMIK, DATA_KEPESANTRENAN.
  - Hunian & Kamar: MASTER_KOMPLEK, MASTER_GEDUNG, MASTER_KAMAR, RIWAYAT_KAMAR.
  - Monitoring: REKAM_KEAKTIFAN.
  - Data Keluarga dan Wali: DATA_KELUARGA.
  - Data Akademik: DATA_AKADEMIK.
  - Alumni: ARSIP_ALUMNI dan RIWAYAT_STATUS.
- Setiap ekspor hanya membaca tabel modul yang dipilih.
- Semua tombol ekspor hanya tampil untuk administrator/sekretariat.
- Menambahkan fungsi `authorizeExportServices()` untuk otorisasi satu kali.
- Database sumber tidak diubah. Spreadsheet sementara dihapus setelah ekspor.

## Pemasangan
1. Buat cadangan Google Sheets database Al-Hadi.
2. Di Apps Script, ganti isi Code.gs dengan Code.js dari paket ini.
3. Ganti isi Index.html, Scripts.html, dan Styles.html dengan file yang sesuai.
4. Pastikan `appsscript.json` memuat scope Spreadsheet, Drive, external_request, dan userinfo.email seperti pada paket. Pertahankan scope lain jika proyek Anda membutuhkannya.
5. Simpan seluruh file.
6. Pada dropdown fungsi editor, pilih `authorizeExportServices` lalu klik Jalankan.
7. Pilih akun kesekretariatan.ppmalhadi@gmail.com, tinjau izin, dan izinkan akses Spreadsheet serta Drive.
8. Jika berhasil, kembali ke deployment: Deploy > Manage deployments > Edit > New version > Deploy.
9. Buka ulang URL Web App.

**Jangan jalankan `setupDatabase()`**. Pembaruan ini tidak memerlukan perubahan struktur atau pengisian ulang database.

## Catatan penting
- Ekspor menghasilkan XLSX melalui spreadsheet sementara sehingga otorisasi Spreadsheet dan Drive memang diperlukan.
- Otorisasi dilakukan satu kali oleh pemilik/akun eksekutor. Jangan mengurangi scope jika fitur ekspor XLSX ingin digunakan.
- File hasil ekspor dibuat di Google Drive akun eksekutor. Jaga akses file karena data santri mengandung informasi pribadi.
- Tidak ada pengujian langsung pada akun Google Apps Script atau database produksi. Sintaks backend/frontend dan kecocokan tombol-handler-endpoint telah diperiksa secara statis.
