# SIM Santri Al-Hadi — Penyempurnaan v7

## Perubahan
1. Proses pembaruan baris database diubah dari banyak `setValue()` per sel menjadi satu `setValues()` per baris.
2. Pencarian nomor induk duplikat membaca hanya kolom NOMOR_INDUK, bukan seluruh tabel master.
3. Tombol simpan menampilkan status "Menyimpan data..." dan dinonaktifkan sementara agar tidak terjadi klik ganda.
4. Sidebar kiri memiliki:
   - Bagikan link pengurus divisi
   - Bagikan link pengasuh
   - Presensi Santri
5. Presensi menampilkan santri aktif putra dan putri secara alfabetis, menyediakan centang kehadiran, tanggal, hitung hadir/belum dicentang, dan ekspor Excel-compatible `.xls` serta Word `.doc`.
6. Ukuran huruf utama, tabel, label dan tombol ditingkatkan ke 14 px; teks sekunder minimal 13 px.

## File yang diperbarui
Ganti empat file berikut pada project Apps Script yang sama:
- `Code.gs`
- `Index.html`
- `Styles.html`
- `Scripts.html`

File lainnya adalah template dan dokumentasi pendukung.

## Cara menerapkan
1. Buat backup Google Sheets database.
2. Buka project Apps Script yang saat ini sudah berjalan.
3. Ganti seluruh isi empat file di atas dari paket v7.
4. Simpan.
5. Tidak perlu menjalankan `setupDatabase()` lagi karena versi ini tidak menambah struktur tabel.
6. Deploy → Manage deployments → Edit → New version → Deploy.
7. Muat ulang Web App (Ctrl+Shift+R).

## Cara menggunakan fitur baru
### Link pengurus dan pengasuh
- Klik Bagikan link pengurus atau Bagikan link pengasuh pada sidebar.
- Masukkan URL deployment VIEWER yang dibuat dengan Execute as: Me.
- Klik Buat tautan akses di panel dashboard, lalu salin link sesuai kebutuhan.
- Tautan pengurus menampilkan direktori presensi dan pemetaan kamar; tautan pengasuh menampilkan dashboard dan direktori.
- Jika token belum tersedia, jalankan `getViewerLinks()` dari editor Apps Script sekali; setelah itu buat tautan melalui panel dashboard.

### Presensi
- Klik Presensi Santri.
- Daftar santri aktif dipisahkan putra dan putri, diurutkan alfabetis.
- Pilih tanggal, centang yang hadir.
- Klik Unduh Excel atau Unduh Word.
- File `.xls` menggunakan format HTML yang kompatibel dibuka oleh Microsoft Excel/LibreOffice. File `.doc` berisi tabel yang kompatibel dibuka oleh Microsoft Word/LibreOffice.

## Pengujian
- Periksa data simpan dan update pada spreadsheet.
- Uji presensi dengan beberapa data aktif putra/putri.
- Uji hasil unduhan pada Excel/Word.
- Uji kedua link viewer dari browser/perangkat lain.
- Pengoptimalan kode sudah diperiksa sintaksnya, tetapi waktu respons aktual tetap bergantung pada latensi Google Apps Script, ukuran spreadsheet, jaringan, dan izin Google.
