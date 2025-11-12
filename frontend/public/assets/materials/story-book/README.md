# Story Book Materials

## Lokasi File PDF

Letakkan file PDF buku cerita di folder ini.

## Format Penamaan File

Gunakan format: `nama-buku.pdf` (lowercase, pisahkan dengan tanda hubung)

Contoh:

- `misteri-batu-di-situ-gede.pdf`
- `sangkuriang.pdf`
- `lutung-kasarung.pdf`
- `sejarah-pajajaran.pdf`
- `budaya-sunda.pdf`
- `ciung-wanara.pdf`

## Catatan

- File PDF akan diakses melalui URL: `/assets/materials/story-book/nama-file.pdf`
- Pastikan nama file di database/data sesuai dengan nama file fisik
- Ukuran file sebaiknya tidak terlalu besar untuk performa loading yang baik (maksimal 10MB per file)

## Troubleshooting IDM (Internet Download Manager)

Jika PDF tidak muncul di viewer karena IDM otomatis mendownload file:

### Solusi 1: Disable IDM untuk localhost

1. Buka IDM
2. Klik **Downloads** → **Options** (atau tekan Alt+O)
3. Pergi ke tab **File Types**
4. Tambahkan `localhost` ke daftar **Site exceptions** atau **URLs**
5. Atau tambahkan pattern: `http://localhost:*`

### Solusi 2: Disable IDM Integration untuk Browser

1. Buka IDM
2. Klik **Downloads** → **Options**
3. Pergi ke tab **General**
4. Uncheck **Use advanced browser integration**
5. Restart browser

### Solusi 3: Temporary Disable IDM

1. Right-click icon IDM di system tray
2. Pilih **Enable/Disable IDM integration**
3. Refresh halaman viewer

### Solusi Teknis (Sudah Diterapkan)

Aplikasi sudah menggunakan:

- **Fetch API dengan ArrayBuffer** - PDF dimuat sebagai data binary, bukan URL direct
- **CORS headers** - Memberitahu browser untuk tidak trigger download manager
- **Content-Type headers** - Memastikan browser tahu ini adalah content untuk viewing
- **noopener, noreferrer** - Window features untuk isolate context

Dengan teknik ini, PDF akan di-render langsung di canvas tanpa trigger download manager.
