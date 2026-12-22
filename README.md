# SIM Santri Al-Hadi v5 — Paket Apps Script

Versi ini menghapus password aplikasi. Akses sekretariat dibatasi dengan akun Google `kesekretariatan.ppmalhadi@gmail.com`.

## Isi
- Code.gs, Index.html, Styles.html, Scripts.html
- Database_Schema.csv
- Template_Import_Santri.csv dan Template_Master_Kamar.csv
- Logo_Resmi_AlHadi.webp
- Panduan_Pemasangan.md

## Penting: dua deployment terpisah
Google Apps Script hanya punya satu pilihan identitas eksekusi per deployment. Karena sekretariat perlu diverifikasi dengan email Google sementara viewer perlu membaca data tanpa diberi akses langsung ke spreadsheet, buat DUA deployment dari project yang sama:

1. Deployment ADMIN: Execute as = User accessing the web app; Who has access = Google account(s) yang diizinkan. Bagikan Spreadsheet database hanya kepada `kesekretariatan.ppmalhadi@gmail.com`. Buka URL deployment ini untuk dashboard sekretariat. Backend memeriksa `Session.getActiveUser().getEmail()` terhadap email tersebut.
2. Deployment VIEWER: Execute as = Me (pemilik script); Who has access = Anyone / Anyone with Google account sesuai kebijakan akun. Gunakan URL deployment viewer dengan parameter `?view=divisi&key=...` atau `?view=pengasuh&key=...`. Jalankan `getViewerLinksForBase('URL_DEPLOYMENT_VIEWER')` untuk membentuk link viewer berdasarkan deployment VIEWER.

Jangan memakai deployment viewer sebagai halaman admin. Jangan memakai deployment admin untuk tautan publik divisi/pengasuh.

## Instalasi awal
1. Buat/siapkan Spreadsheet database yang sudah digunakan.
2. Buka Extensions > Apps Script.
3. Perbarui Code.gs, Index.html, Styles.html, Scripts.html dari paket.
4. Simpan.
5. Jangan jalankan setupDatabase() lagi bila sheet database sudah terbentuk.
6. Buat dua deployment sesuai instruksi di atas.
7. Jalankan getViewerLinks() dari editor untuk memperoleh link viewer.

## Batasan identitas Google
Pada deployment ADMIN, Apps Script harus dijalankan sebagai user yang mengakses agar email Google aktif bisa diperiksa. Jika akun Google/Workspace atau kebijakan administrator tidak menyediakan email aktif, pembatasan email tidak dapat diverifikasi dan deployment perlu disesuaikan. Pastikan email yang diizinkan benar-benar akun yang digunakan saat membuka URL.

## Keamanan
Viewer link adalah bearer link: siapa pun yang memiliki URL dan token dapat melihat data viewer yang disediakan. Token harus dijaga dan dapat dirotasi dengan rotateViewerKeys(). Spreadsheet database jangan dibagikan kepada divisi/pengasuh.
