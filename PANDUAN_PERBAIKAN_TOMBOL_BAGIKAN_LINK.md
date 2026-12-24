# Perbaikan tombol Bagikan Link — SIM Santri Al-Hadi v9

## Penyebab
Pada source sebelumnya, tombol sidebar memanggil `openSharePanel()` tetapi fungsi tersebut belum tersedia. Akibatnya klik tombol tidak menjalankan aksi. Selain itu, URL deployment viewer belum disimpan untuk digunakan kembali oleh tombol sidebar.

## Perbaikan
- Fungsi `openSharePanel()` ditambahkan untuk membawa sekretariat ke pengaturan tautan.
- URL deployment viewer disimpan di Script Properties setelah tombol **Buat tautan akses** berhasil digunakan.
- Tombol **Bagikan link pengurus** mengambil link divisi tersimpan dan langsung menyalinnya.
- Tombol **Bagikan link pengasuh** mengambil link pengasuh tersimpan dan langsung menyalinnya.
- Jika URL belum pernah disimpan, tombol akan membuka panel konfigurasi dan meminta URL viewer diatur satu kali.
- Jika token diperbarui, sekretariat perlu menekan **Buat tautan akses** sekali lagi agar tautan tersimpan menggunakan token terbaru.
- Fallback salin disediakan untuk browser yang tidak mendukung Clipboard API; bila salin otomatis diblokir, tautan ditampilkan untuk disalin manual.

## File yang diganti
Pada proyek Apps Script versi 9 yang sama, ganti:
1. `Code.gs`
2. `Scripts.html`

File `Index.html`, `Styles.html`, database, dan deployment URL tidak perlu diganti.

## Langkah pemasangan
1. Backup proyek Apps Script.
2. Ganti isi `Code.gs` dan `Scripts.html` dengan file dari paket ini.
3. Simpan.
4. Deploy > Manage deployments > Edit deployment ADMIN > New version > Deploy.
5. Buka aplikasi ADMIN menggunakan akun sekretariat.
6. Jika belum pernah disimpan pada versi ini, masukkan URL deployment VIEWER pada panel Bagikan Akses Viewer, lalu klik **Buat tautan akses** satu kali.
7. Setelah itu, uji tombol sidebar **Bagikan link pengurus** dan **Bagikan link pengasuh**. Masing-masing seharusnya langsung menyalin tautan yang sesuai.

## Penting
- Jangan jalankan `setupDatabase()`.
- Jangan klik **Perbarui token tautan** kecuali memang ingin mencabut link lama.
- Tidak perlu membuat deployment VIEWER baru jika deployment viewer yang sekarang masih benar dan dapat dibuka.
