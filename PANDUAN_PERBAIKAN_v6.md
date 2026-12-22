# SIM Santri Al-Hadi — Perbaikan Operasional v6

Paket ini memperbaiki masalah yang terlihat pada dua screenshot terakhir:
1. CSS tambahan berada di luar tag `<style>` sehingga tampil sebagai teks di bagian atas halaman.
2. Form upload satu dokumen belum memiliki proses pembacaan dan penyimpanan file ke Google Drive.
3. Kartu kamar belum menampilkan daftar penghuni aktif.
4. Dashboard sekretariat belum menyediakan panel pembuat tautan viewer.
5. Inisialisasi event handler frontend dipastikan berjalan setelah DOM siap.

## File yang diganti
Pada proyek Apps Script yang SAMA dengan database yang sekarang, ganti seluruh isi:
- `Code.gs`
- `Index.html`
- `Styles.html`
- `Scripts.html`

Nama file di editor Apps Script: Code, Index, Styles, Scripts (tanpa ekstensi).

## Database dan izin
1. Buat salinan/backup Google Sheets database.
2. Jalankan `setupDatabase()` satu kali setelah mengganti Code.gs. Fungsi menambahkan kolom dokumen yang belum ada dan tidak menghapus baris data.
3. Berikan otorisasi Google Drive saat diminta. Dokumen yang diunggah disimpan di folder Drive `SIM Santri Al-Hadi - Dokumen Santri`, maksimal 10 MB per file, PDF/JPG/PNG.
4. Form hanya menyediakan satu unggahan dokumen gabungan. Gabungkan berkas sesuai kebijakan sekretariat sebelum mengunggah.
5. Deploy > Manage deployments > Edit > New version > Deploy.

## Fungsi kamar
- Dari menu Data Santri, pilih kamar pada baris santri lalu klik Simpan kamar.
- Menu Hunian & Kamar menampilkan nama penghuni aktif pada setiap kartu kamar.
- Kapasitas tetap divalidasi. Jika kapasitas tidak sesuai kondisi nyata, ubah melalui form kamar.

## Tautan divisi dan pengasuh
1. Buat deployment VIEWER terpisah: Execute as = Me; akses sesuai kebijakan organisasi.
2. Salin URL viewer yang berakhiran `/exec`.
3. Pada dashboard sekretariat, tempel URL tersebut pada panel Bagikan Akses Viewer.
4. Klik Buat tautan akses. Salin link Divisi dan Pengasuh masing-masing.
5. Jangan bagikan spreadsheet database. Tautan viewer adalah tautan rahasia; siapa pun yang menerimanya dapat melihat data yang ditampilkan. Jangan sebarkan daftar nomor HP di luar pengurus berwenang.

## Pengujian wajib
- Periksa tidak ada CSS/JavaScript tampil sebagai teks.
- Tambah satu data uji (jangan memakai data asli terlebih dahulu).
- Unggah satu PDF/JPG/PNG dan periksa file tersimpan di Drive.
- Tempatkan santri uji pada kamar, pastikan nama muncul pada kartu kamar.
- Buka link divisi dan pengasuh di browser privat/perangkat lain.
- Pastikan link divisi hanya menampilkan direktori dan denah; pengasuh menampilkan dashboard dan direktori.
- Uji edit data, ubah status, dan kapasitas kamar.

## Batas yang perlu diketahui
Saya telah melakukan pemeriksaan sintaks JavaScript backend/frontend, tetapi tidak dapat menjalankan deployment pada akun Google Anda dari lingkungan ini. Karena itu, paket belum boleh dianggap lulus uji produksi sampai semua checklist di atas berhasil pada spreadsheet dan akun Anda. Integrasi EMIS dan Digdaya NU tetap memerlukan spesifikasi/API resmi.
