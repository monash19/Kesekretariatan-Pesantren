# Perbaikan tampilan Web App SIM Santri Al-Hadi

Screenshot menunjukkan dua kesalahan teknis yang jelas:
1. Isi `Scripts.html` tampil sebagai teks biasa karena include JavaScript berada di luar elemen `<script>` dan bahkan setelah `</html>`.
2. Logo rusak karena data URI logo yang tertanam tidak cocok/utuh. Fungsi `logoData_()` kini dibuat ulang langsung dari file `Logo_Resmi_AlHadi.webp`.

## Terapkan pada proyek Apps Script yang sudah ada
Jangan jalankan `setupDatabase()` lagi dan jangan membuat spreadsheet baru.

1. Buka Apps Script proyek yang terhubung ke Spreadsheet database saat ini.
2. Buka `Index.html`, ganti seluruh isinya dengan file `Index.html` dari paket perbaikan.
3. Buka `Code.gs`, cari fungsi `logoData_()` lalu ganti fungsi tersebut dengan fungsi `logoData_()` dari `Code.gs` paket perbaikan. Alternatifnya, ganti seluruh Code.gs hanya jika Anda yakin file proyek belum mengalami perubahan lokal lain.
4. Pastikan `Scripts.html` dan `Styles.html` ada dan isinya sesuai paket perbaikan.
5. Simpan.
6. Deploy > Manage deployments > Edit (ikon pensil) > Version: New version > Deploy.
7. Buka ulang URL `/exec` dengan hard refresh (Ctrl+Shift+R).

## Catatan
- Perbaikan ini tidak menyentuh data Google Sheets.
- `Scripts.html` berisi JavaScript polos, bukan file HTML lengkap; karena itu harus dipanggil di dalam `<script> ... </script>`.
- `Styles.html` sudah berisi tag `<style> ... </style>` sehingga include di dalam `<head>` sudah benar.
