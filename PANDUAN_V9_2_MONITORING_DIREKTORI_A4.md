# SIM Santri Al-Hadi v9.2 — Monitoring, Direktori dan Unduhan A4

## Perubahan sesuai revisi
1. Diagram lingkaran di tampilan publik dihapus. Diagram batang perbandingan putra/putri hanya ditampilkan pada bagian Monitoring Keaktifan.
2. Direktori pengurus dan pengasuh menampilkan NIS setelah nama santri.
3. Tombol unduh data disatukan: satu file berisi data putra dan putri, tanpa perlu pencarian nama.
4. File daftar santri memuat nomor urut, nama, NIS, jenis kelamin, HP santri, nama wali, HP wali, kompleks/kamar, serta jumlah total, putra, dan putri.
5. Unduhan daftar menggunakan format Excel-compatible `.xls`, font Times New Roman 12 pt, ukuran halaman A4 landscape.
6. Ditambahkan unduhan denah kamar berdasarkan kelompok kompleks. Setiap kamar ditampilkan sebagai kartu berisi nama kamar, kapasitas, jumlah penghuni, dan nama penghuni. Format Excel-compatible `.xls`, Times New Roman 12 pt, A4 landscape.
7. NIS ditambahkan pada payload viewer. Field identitas sensitif lainnya tetap tidak dikirim.

## File yang diperbarui
Ganti empat file berikut pada proyek Apps Script yang sama:
- `Code.gs`
- `Index.html`
- `Scripts.html`
- `Styles.html`

Tidak ada perubahan skema database. Jangan jalankan `setupDatabase()`.

## Deployment
1. Backup spreadsheet seperti biasa.
2. Ganti isi empat file di atas.
3. Simpan.
4. Deploy → Manage deployments → Edit deployment ADMIN → New version → Deploy.
5. Edit deployment VIEWER → New version → Deploy.
6. URL viewer dan token versi 9 tetap digunakan; tidak perlu membuat link baru.
7. Refresh browser dengan Ctrl+Shift+R.

## Cara penggunaan viewer
- Daftar Santri: klik tombol `Unduh Data Santri (Putra & Putri)` untuk mengunduh satu file lengkap.
- Pemetaan Kompleks dan Kamar: klik `Unduh Denah Kamar A4`.
- Pengasuh: bagian Monitoring Keaktifan menampilkan diagram batang komparatif putra dan putri berdasarkan rekaman bulanan yang tersedia.

## Catatan format
Unduhan `.xls` menggunakan HTML table yang kompatibel dibuka di Excel/LibreOffice. Pengaturan cetak A4 landscape, Times New Roman 12 pt ditanamkan pada file. Untuk hasil cetak, pilih A4 dan landscape bila aplikasi spreadsheet tidak membaca pengaturan halaman otomatis.
