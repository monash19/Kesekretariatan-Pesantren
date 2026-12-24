# SIM Santri Al-Hadi v9.2 — Patch Percepatan Viewer

## Masalah yang ditemukan
Viewer sebelumnya membaca beberapa sheet berulang kali dan melakukan pencarian berulang di dalam perulangan:
- `dashboard_()` membaca MASTER_SANTRI lagi setelah getPublicData membacanya.
- Pencocokan keluarga, kamar, dan kompleks memakai `.find()` untuk setiap santri.
- Pemetaan penghuni kamar memindai seluruh daftar santri untuk setiap kamar.
Hal tersebut memperlambat pemuatan, terutama ketika data bertambah.

## Perbaikan
- getPublicData membaca setiap sheet satu kali per permintaan.
- Pencocokan relasi memakai Map (lookup langsung), bukan pencarian berulang.
- Penghuni kamar dikelompokkan sekali, lalu disisipkan ke kamar.
- Payload viewer disimpan sementara di CacheService selama 30 detik agar kunjungan berulang lebih cepat.
- Viewer divisi tidak menjalankan perhitungan monitoring bulanan yang hanya diperlukan pengasuh.
- Layar loading menampilkan status, dan bila lebih dari 15 detik memberi petunjuk bahwa koneksi Google masih diproses.

## File yang diganti
Ganti empat file ini pada proyek Apps Script yang sama:
1. Code.gs
2. Index.html
3. Scripts.html
4. Styles.html

## Deployment
Perubahan ini terutama untuk viewer:
1. Ganti empat file, simpan.
2. Deploy → Manage deployments → pilih deployment VIEWER → Edit → New version → Deploy.
3. Deployment ADMIN tidak perlu diperbarui jika tidak ada perubahan yang digunakan admin, tetapi karena file proyek bersifat bersama, memperbaruinya juga aman bila admin memakai versi baru.
4. Tautan viewer dan token yang sudah ada tidak perlu dibuat ulang.
5. Buka tautan viewer, tekan Ctrl+Shift+R.

## Catatan cache
Data viewer dapat tertinggal maksimal sekitar 30 detik setelah sekretariat mengubah data. Ini disengaja agar halaman lebih cepat dan beban baca spreadsheet berkurang. Setelah masa cache habis, viewer membaca data terbaru otomatis. Untuk uji perubahan yang baru disimpan, tunggu 30 detik lalu refresh.

## Batas pengujian
Sintaks backend dan frontend sudah diperiksa. Kecepatan aktual perlu diuji pada deployment Google Apps Script dan spreadsheet milik pesantren; performa juga dipengaruhi jaringan dan kondisi layanan Google.
