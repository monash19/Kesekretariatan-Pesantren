# SIM Santri Al-Hadi v9 — Monitoring Keaktifan 2027

## Ketentuan
- Sistem rekam jejak disiapkan pada Desember 2026; pencatatan resmi dimulai Januari 2027.
- Tidak ada migrasi otomatis data Excel 2026.
- Setiap periode disimpan sebagai snapshot pada sheet REKAM_KEAKTIFAN. Perubahan master santri setelah snapshot tidak mengubah rekaman bulan terdahulu.
- Status bulanan: AKTIF, BARU, CUTI, NONAKTIF, KELUAR.
- Statistik tahunan memakai rekaman bulan terakhir yang tersedia pada tahun tersebut. Grafik menampilkan setiap bulan yang sudah direkam; bulan tanpa rekaman tidak dianggap nol.

## Pemasangan
1. Backup spreadsheet.
2. Ganti empat file Code.gs, Index.html, Scripts.html, Styles.html pada proyek Apps Script yang sama.
3. Simpan dan deploy New version.
4. Tidak perlu menjalankan setupDatabase(); sheet REKAM_KEAKTIFAN dibuat otomatis saat menu monitoring pertama kali dipakai.
5. Untuk pengasuh, perbarui deployment viewer ke New version agar ringkasan monitoring muncul.

## Prosedur bulanan
1. Sekretariat buka Monitoring Keaktifan.
2. Pilih periode (mulai 2027-01).
3. Klik Muat daftar santri.
4. Pastikan status setiap santri. Status BARU dipakai untuk santri baru pada bulan tersebut; status AKTIF untuk santri yang aktif.
5. Klik Simpan rekaman bulanan.
6. Koreksi bulan yang sudah direkam dengan memuat periode yang sama dan menyimpan ulang.

## Catatan interpretasi
- Status bulan lalu tidak otomatis diwariskan ke bulan berikutnya. Setiap bulan perlu dimuat, diverifikasi, lalu disimpan.
- Statistik bulanan menghitung status pada periode tersebut. Semester/tahunan diringkas dari snapshot yang sudah tersimpan; nilai tahunan menggunakan periode terakhir yang sudah direkam.
- Bila satu bulan belum direkam, sistem menampilkan ketiadaan rekaman, bukan angka nol.
