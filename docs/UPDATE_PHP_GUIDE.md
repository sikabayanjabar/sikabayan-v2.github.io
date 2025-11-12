# Update PHP di Laragon untuk Laravel 12

## Masalah

Laravel 12 membutuhkan PHP ^8.2, tapi Laragon Anda menggunakan PHP 8.0.30

## Solusi: Download & Install PHP 8.3

### Step 1: Download PHP 8.3 untuk Windows

1. Buka: https://windows.php.net/download/
2. Download **PHP 8.3 (x64 Thread Safe)** - pilih versi terbaru (8.3.x)
3. Format file: `php-8.3.x-Win32-vs16-x64.zip`

### Step 2: Extract ke Folder Laragon

1. Extract file zip yang sudah didownload
2. Rename folder hasil extract menjadi `php-8.3.x` (misal: `php-8.3.13`)
3. Copy folder tersebut ke: `C:\laragon\bin\php\`
4. Struktur akhir: `C:\laragon\bin\php\php-8.3.13\`

### Step 3: Switch PHP Version di Laragon

**Cara 1: Via Laragon UI**

1. Buka Laragon
2. Klik kanan icon Laragon di system tray
3. Pilih **PHP** > **Version**
4. Pilih **php-8.3.x** yang baru Anda install
5. Klik **Stop All** lalu **Start All**

**Cara 2: Via Menu (jika Laragon terbuka)**

1. Klik menu **Menu** di Laragon
2. Pilih **PHP** > **Version**
3. Pilih **php-8.3.x**
4. Restart Laragon

### Step 4: Verifikasi

Buka PowerShell baru dan cek:

```powershell
php -v
```

Harusnya muncul:

```
PHP 8.3.x (cli) (built: xxx) ( ZTS Visual C++ 2019 x64 )
```

### Step 5: Install Laravel 12

Setelah PHP 8.3 aktif:

```powershell
cd D:\Project\laragon\www\sikabayan-v2\backend
composer create-project laravel/laravel:^12.0 . --prefer-dist
```

## Alternatif: Download PHP via Laragon Auto-Download

Jika Laragon mendukung auto-download (versi Laragon terbaru):

1. Klik kanan icon Laragon
2. Pilih **PHP** > **Version** > **Download More**
3. Pilih PHP 8.3.x dari list
4. Tunggu download selesai
5. Switch ke PHP 8.3.x
6. Restart Laragon

## Catatan Penting

**Sebelum Update:**

- Backup project Anda (sudah aman, project V2 belum ada database)
- Pastikan Laragon di-stop dulu

**Setelah Update:**

- Semua terminal PowerShell lama harus ditutup dan dibuka lagi
- VS Code terminal juga perlu direstart (close terminal, buka baru)
- Cek `php -v` di terminal baru untuk memastikan versi sudah berubah

## Troubleshooting

### PHP version masih 8.0 setelah switch

- Tutup semua terminal PowerShell
- Tutup VS Code
- Restart Laragon (Stop All > Start All)
- Buka VS Code baru
- Test `php -v` lagi

### Extension PHP tidak lengkap

Install extension yang dibutuhkan Laravel 12:

- mbstring
- openssl
- pdo_mysql
- curl
- fileinfo
- gd
- intl
- zip

Biasanya sudah include di PHP 8.3 Thread Safe version.

## Next Steps

Setelah PHP 8.3 aktif:

1. Install Laravel 12:

```powershell
cd D:\Project\laragon\www\sikabayan-v2\backend
composer create-project laravel/laravel:^12.0 . --prefer-dist
```

2. Install Sanctum:

```powershell
composer require laravel/sanctum
```

3. Configure database di `.env`

4. Run migrations:

```powershell
php artisan migrate
```

---

**Beri tahu saya setelah Anda update PHP, lalu saya lanjutkan setup Laravel 12!**
