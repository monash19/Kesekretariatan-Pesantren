# SIM Santri Al-Hadi v9.3 — Optimasi Lazy Loading

## Tujuan
Mengatasi viewer yang lama berhenti pada "Menghubungkan ke database santri".

## Perubahan teknis
1. `getPublicData()` hanya memuat data inti direktori dan ringkasan dashboard.
2. Pembacaan denah kamar dipindahkan ke endpoint `getPublicRooms()` dan hanya dilakukan saat halaman Daftar Santri dibuka.
3. Ringkasan monitoring dipindahkan ke endpoint `getPublicMonitoring()` dan hanya diminta untuk role pengasuh.
4. Cache data inti dan denah kamar menjadi 60 detik.
5. Viewer divisi tidak memuat data monitoring sama sekali.
6. Pengunjung pengasuh tidak memuat denah kamar sampai membuka direktori.
7. Data inti tetap berisi nama, NIS, jenis kelamin, nomor HP santri/wali, dan kompleks/kamar; bidang identitas sensitif lain tidak ditambahkan.

## File yang diganti
Ganti empat file pada project Apps Script yang sama:
- Code.gs
- Index.html
- Scripts.html
- Styles.html

## Cara memasang
1. Simpan backup project dan spreadsheet.
2. Ganti empat file tersebut.
3. Simpan.
4. Deploy → Manage deployments → pilih deployment VIEWER → Edit → New version → Deploy.
5. Uji link divisi dan pengasuh.
6. Jika admin juga menggunakan file yang sama, perbarui deployment ADMIN dengan New version.

Tidak perlu menjalankan setupDatabase(), tidak perlu membuat spreadsheet baru, dan tidak perlu membuat ulang token/link viewer.

## Pengujian
- Link divisi: harus memuat direktori lebih dahulu tanpa monitoring atau denah.
- Ketika Daftar Santri dibuka, denah kamar dimuat secara terpisah.
- Link pengasuh: dashboard dan direktori dimuat; monitoring diminta terpisah.
- Buka ulang dalam 60 detik: data inti seharusnya dilayani dari cache.
- Jika masih tertahan lebih dari 30 detik, catat teks pesan yang tampil setelah indikator timeout dan kirimkan screenshot.

## Catatan
Pemeriksaan sintaks JavaScript backend dan frontend berhasil. Kecepatan aktual pertama kali tetap dipengaruhi cold start Google Apps Script, latensi Google, dan ukuran sheet. Optimasi ini mengurangi pekerjaan yang harus selesai sebelum halaman pertama tampil; ini bukan jaminan waktu tertentu.
