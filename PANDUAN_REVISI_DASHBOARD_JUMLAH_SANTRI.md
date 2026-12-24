# SIM Santri Al-Hadi — Penyempurnaan Dashboard v9

## Perubahan
1. Judul grafik dashboard diubah dari **Perkembangan Pendaftaran** menjadi **Perkembangan Santri**.
2. Grafik dashboard kini menampilkan jumlah santri aktif per bulan berdasarkan snapshot pada sheet `REKAM_KEAKTIFAN` (status `AKTIF` dan `BARU`). Grafik memakai sumber rekaman yang sama dengan fitur Monitoring Keaktifan sehingga keduanya konsisten.
3. Jika belum ada rekaman bulanan, dashboard menampilkan keterangan bahwa rekaman keaktifan perlu dibuat terlebih dahulu. Sistem tidak membuat atau mengisi data historis secara otomatis.
4. Unduhan Excel daftar santri menampilkan ringkasan total santri aktif, jumlah putra, dan jumlah putri di bagian atas. Jika memilih unduh semua, data putra dan putri disajikan dalam satu file dan dua kelompok.
5. Tampilan direktori viewer menampilkan jumlah putra, putri, dan total pada kartu ringkasan serta baris jumlah di akhir tabel.
6. Link pengasuh tetap menampilkan ringkasan jumlah pada dashboard. Link divisi tetap langsung menampilkan direktori beserta jumlahnya.
7. Field NIS disertakan pada data viewer dan file unduhan.

## Pemasangan
1. Buat salinan cadangan project Apps Script dan spreadsheet.
2. Ganti empat file project dengan file dalam paket ini: `Code.gs`, `Index.html`, `Scripts.html`, `Styles.html`.
3. Simpan project.
4. Deploy > Manage deployments > Edit deployment ADMIN > New version > Deploy.
5. Ulangi New version untuk deployment VIEWER.
6. URL dan token viewer yang sudah dibagikan tetap sama selama deployment yang sama diedit, bukan membuat deployment baru.
7. Refresh halaman dengan Ctrl+Shift+R.

**Jangan jalankan `setupDatabase()` dan jangan membuat spreadsheet baru.**

## Catatan data bulanan
Grafik dashboard membaca snapshot dari `REKAM_KEAKTIFAN`, bukan tanggal pendaftaran. Untuk mengisi bulan tertentu, sekretariat membuka menu Monitoring Keaktifan, memilih periode, memuat daftar santri, lalu menyimpan rekaman. Bulan yang belum direkam tidak akan direka atau dihitung mundur.
