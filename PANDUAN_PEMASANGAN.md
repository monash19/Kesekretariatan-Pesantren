# Panduan Pemasangan SIM Santri Al-Hadi

## 1. Siapkan database
1. Buka Google Sheets yang akan menjadi database induk.
2. Buat salinan/backup sebelum pemasangan.
3. Dari spreadsheet: Extensions → Apps Script.
4. Ganti isi file `Code.gs`, `Index.html`, `Styles.html`, dan `Scripts.html` dengan file pada paket ini. Nama file HTML Apps Script tetap `Index`, `Styles`, dan `Scripts` (tanpa ekstensi `.html` bila editor meminta nama file).

## 2. Jalankan inisialisasi satu kali
1. Simpan seluruh file.
2. Pilih fungsi `setupDatabase` lalu Run.
3. Setujui izin Google.
4. Fungsi membuat sheet yang belum ada dan menambahkan header yang belum ada. Fungsi tidak menghapus baris lama.
5. Jangan menjalankan berulang kali tanpa alasan. Jangan hapus sheet yang sudah berisi data.

## 3. Deployment admin
1. Deploy → New deployment → Web app.
2. Execute as: **User accessing the web app**.
3. Who has access: akun Google yang sesuai kebijakan organisasi.
4. Deploy.
5. Bagikan Google Sheet database sebagai Editor kepada `kesekretariatan.ppmalhadi@gmail.com`.
6. Buka URL admin ketika login memakai email tersebut. Akun lain harus ditolak.

## 4. Deployment viewer
Buat deployment kedua dari proyek yang sama:
1. Deploy → New deployment → Web app.
2. Execute as: **Me**.
3. Who has access: sesuai kebijakan berbagi Google Workspace/akun Google.
4. Deploy dan salin URL `/exec`.
5. Di editor Apps Script pilih `getViewerLinks()` lalu Run. Ambil key viewer dari Execution log (atau jalankan `getViewerLinksForBase('URL_DEPLOYMENT_VIEWER')` jika tersedia di project).
6. Pastikan link divisi dan pengasuh menggunakan URL deployment viewer.

## 5. Fungsi utama
- Dashboard: jumlah santri, status, jenis kelamin dan tren pendaftaran.
- Data Santri: tambah, cari, edit, ubah status.
- Hunian & Kamar: tambah/ubah kompleks, tambah/ubah kamar, kapasitas, penempatan kamar.
- Divisi: daftar nama putra/putri urut alfabet, nomor HP santri, kontak wali, jumlah, pemetaan kamar.
- Pengasuh: dashboard perkembangan dan direktori data seperti akses divisi.
- Alumni: arsip opsional untuk laporan insidentil.

## 6. Uji sebelum dipakai
Uji menggunakan satu data percobaan (bukan data santri sebenarnya):
1. Buka URL admin memakai email sekretariat.
2. Tambah data uji dengan nomor induk valid 18 digit.
3. Pastikan data tampil dan dashboard berubah.
4. Edit data uji dan pastikan perubahan tersimpan.
5. Atur kamar uji, tempatkan santri, pastikan pemetaan kamar berubah.
6. Buka link divisi pada jendela privat/perangkat lain; pastikan hanya informasi yang direncanakan terlihat.
7. Buka link pengasuh; pastikan dashboard dan direktori tampil.
8. Hapus data uji hanya jika ada prosedur penghapusan yang aman; lebih baik ubah menjadi status KELUAR dengan alasan uji dan lakukan setelah backup.

## 7. Batas integrasi EMIS dan Digdaya NU
Paket ini menyiapkan database induk internal. Sinkronisasi langsung ke EMIS/Digdaya NU belum diaktifkan karena membutuhkan akses resmi, format impor/API, dan kredensial/otorisasi dari masing-masing platform. Jangan mengirim data pribadi ke platform eksternal tanpa prosedur dan persetujuan yang sesuai.
