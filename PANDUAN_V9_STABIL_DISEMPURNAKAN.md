# SIM Santri Al-Hadi — Versi 9 Stabil Disempurnakan

## Arah revisi
Paket ini kembali ke struktur dan tampilan keluarga versi 9 (bukan arsitektur lazy-loading v9.3). Navigasi, direktori, monitoring, pembagian viewer, unduhan, dan denah dipertahankan.

## Penyempurnaan teknis yang dibatasi
1. Data inti viewer tetap dimuat melalui alur versi 9 yang sama.
2. Ringkasan monitoring pengasuh dipisahkan dari permintaan data inti. Dengan demikian, halaman utama tidak perlu menunggu pembacaan riwayat bulanan.
3. Data ringkasan monitoring memiliki cache 45 detik.
4. Payload direktori viewer memiliki cache 45 detik.
5. Perhitungan ringkasan dashboard memakai satu lintasan data untuk menghitung status dan jenis kelamin.
6. Tidak ada perubahan skema spreadsheet atau pembuatan database baru.

## Fitur yang dipertahankan
- Dashboard sekretariat.
- Direktori santri putra dan putri.
- NIS pada direktori.
- Hunian dan kamar.
- Alumni sebagai fitur insidentil.
- Monitoring keaktifan bulanan, semester, dan tahunan.
- Diagram batang monitoring putra dan putri.
- Tautan viewer pengurus dan pengasuh.
- Unduhan daftar santri gabungan dan denah kamar A4.

## Pemasangan
1. Backup proyek Apps Script dan spreadsheet.
2. Pada proyek Apps Script yang sama, ganti isi empat file: `Code.gs`, `Index.html`, `Scripts.html`, `Styles.html`.
3. Simpan.
4. Deploy → Manage deployments → Edit deployment ADMIN → New version → Deploy.
5. Edit deployment VIEWER → New version → Deploy.
6. Gunakan URL viewer yang sama; tidak perlu membuat ulang token atau tautan.
7. Refresh browser dengan Ctrl+Shift+R.

Jangan menjalankan `setupDatabase()` dan jangan membuat spreadsheet baru.

## Pengujian
- Buka viewer divisi: direktori harus tampil; monitoring tidak diminta.
- Buka viewer pengasuh: dashboard/direktori tampil terlebih dahulu, lalu ringkasan monitoring dimuat pada permintaan terpisah.
- Periksa unduhan direktori dan denah.
- Periksa monitoring setelah ada rekaman bulanan.

## Batas klaim
Pemeriksaan sintaks JavaScript backend dan frontend berhasil. Waktu respons aktual belum dapat diukur tanpa menjalankan deployment pada akun Google pemilik. Jika masih lambat, langkah berikutnya adalah mengukur durasi fungsi `getPublicData` dan `getPublicMonitoring` dari menu Executions Apps Script, bukan menambah patch secara acak.
