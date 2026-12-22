# Panduan Pemasangan SIM Santri Al-Hadi v5

## A. Perbarui kode tanpa menghapus database
1. Buka Spreadsheet database yang sudah dipakai.
2. Extensions > Apps Script.
3. Ganti isi Code.gs, Index.html, Styles.html, Scripts.html menggunakan file dari paket v5.
4. Simpan.
5. Jangan jalankan setupDatabase() lagi. Jangan hapus sheet atau data yang sudah ada.

## B. Hapus password aplikasi
Versi ini tidak menggunakan password aplikasi. Sekretariat diverifikasi melalui akun Google `kesekretariatan.ppmalhadi@gmail.com`.

## C. Buat deployment ADMIN
1. Deploy > New deployment > Web app.
2. Execute as: User accessing the web app.
3. Who has access: pilih akun Google/organisasi yang sesuai dengan kebijakan Google Anda.
4. Deploy dan salin URL.
5. Pastikan Spreadsheet database dibagikan kepada `kesekretariatan.ppmalhadi@gmail.com` dengan hak Editor.
6. Buka URL admin saat login sebagai `kesekretariatan.ppmalhadi@gmail.com`.
7. Backend memeriksa email Google aktif. Akun lain ditolak.

## D. Buat deployment VIEWER
1. Deploy > New deployment > Web app.
2. Execute as: Me.
3. Who has access: Anyone atau Anyone with Google account, sesuai opsi yang tersedia dan kebijakan Google.
4. Deploy dan salin URL viewer.
5. Dari editor Apps Script jalankan `getViewerLinks()` untuk menghasilkan URL divisi dan pengasuh.
6. Salin URL deployment VIEWER. Jalankan `getViewerLinksForBase('TEMPEL_URL_VIEWER_DI_SINI')` dari editor Apps Script untuk membangun dua tautan yang memakai deployment viewer. Ambil hasil dari Execution log.

## E. Pengujian wajib
- Buka URL admin menggunakan akun sekretariat yang ditentukan.
- Coba URL admin dari akun Google lain; harus ditolak.
- Buka URL viewer divisi; hanya data baca yang tampil.
- Buka URL viewer pengasuh; dashboard dan direktori tampil.
- Pastikan database Spreadsheet tidak dibagikan ke viewer.
- Uji input dan perubahan data setelah akses admin berhasil.

## F. Catatan penting
Email aktif pada Apps Script bisa tidak tersedia pada konfigurasi tertentu. Jika admin ditolak walau sudah memakai email yang benar, periksa pilihan Execute as dan kebijakan akun Google Workspace. Jangan menurunkan keamanan dengan membagikan spreadsheet ke semua viewer.
