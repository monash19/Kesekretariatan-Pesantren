# SIM Santri Al-Hadi — Paket Lengkap Revisi

Paket Google Apps Script + Google Sheets. Struktur formulir mengikuti Formulir Pendaftaran Santri Baru Pondok Pesantren Mahasiswa Al-Hadi.

## File
- `Code.gs`: backend, autentikasi sekretariat, database, statistik, pengelolaan kamar, status aktif/alumni, tautan viewer.
- `Index.html`: antarmuka aplikasi.
- `Styles.html`: CSS.
- `Scripts.html`: JavaScript antarmuka (seluruh fungsi berada di dalam tag script).
- `Template_Migrasi_Data.xlsx`: staging migrasi data santri/kamar.
- `Database_Schema.csv`: daftar tabel dan kolom.
- `PANDUAN_PEMASANGAN.md`: pemasangan dan pengujian.

## Ketentuan
- Akun sekretariat: `kesekretariatan.ppmalhadi@gmail.com`.
- Tidak menggunakan password aplikasi.
- Satu Google Sheet sebagai database.
- Admin harus dibuka dari akun Google sekretariat.
- Link divisi dan pengasuh terpisah, akses baca saja.
- Form digital mencakup seluruh bidang A–F formulir resmi, termasuk checklist KK dan KTP/KTM.
- Data santri lama boleh memiliki kolom kosong; jangan mengarang/mengisi data yang tidak tersedia.
- Nomor induk disimpan sebagai teks 18 digit: 12 digit NSPP + 2 digit tahun masuk + 4 digit nomor urut.
- Kompleks dan kapasitas kamar dikelola melalui menu Hunian & Kamar.
- Alumni bersifat opsional dan insidentil.

## Catatan keselamatan data
Jangan jalankan `setupDatabase()` pada spreadsheet yang belum dicadangkan. Fungsi ini membuat sheet yang belum ada dan menambahkan kolom baru yang diperlukan, tanpa menghapus baris lama. Buat salinan spreadsheet terlebih dahulu.
