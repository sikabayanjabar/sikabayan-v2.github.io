# Fix: Terminal Masih Menggunakan PHP Lama

## Masalah

- Laragon sudah pilih PHP 8.3.16
- Tapi terminal masih pakai PHP 8.0.30 dari XAMPP (`C:\xampp\php\php.exe`)

## Penyebab

Terminal PowerShell masih menggunakan PATH environment variable yang lama, yang mengarah ke XAMPP bukan Laragon.

## Solusi

### Step 1: Stop Laragon Sepenuhnya

1. Klik kanan icon Laragon di system tray
2. Klik **Stop All**
3. Tunggu sampai semua service berhenti

### Step 2: Start Laragon Lagi

1. Klik **Start All**
2. Pastikan PHP 8.3.16 terpilih (sudah benar di screenshot)

### Step 3: Restart VS Code

**PENTING:** Harus restart VS Code agar environment variables ter-refresh

1. **Tutup VS Code sepenuhnya** (File > Exit atau Alt+F4)
2. **Buka VS Code baru**
3. **Buka folder project:** `D:\Project\laragon\www\sikabayan-v2`

### Step 4: Test di Terminal Baru

Buka terminal baru di VS Code (Ctrl+`):

```powershell
# Test PHP version
php -v

# Harus muncul:
# PHP 8.3.16 (cli) (built: xxx) ( ZTS Visual C++ 2019 x64 )
```

### Step 5: Check Path

```powershell
# Cek lokasi PHP yang digunakan
Get-Command php | Select-Object -ExpandProperty Source

# Harus muncul:
# D:\Project\laragon\bin\php\php-8.3.16-Win32-vs16-x64\php.exe
```

## Jika Masih Gagal

### Opsi A: Force Path di Terminal

Tambahkan PHP Laragon ke PATH untuk session ini:

```powershell
$env:Path = "D:\Project\laragon\bin\php\php-8.3.16-Win32-vs16-x64;" + $env:Path
php -v
```

### Opsi B: Gunakan PHP Laragon Langsung

Gunakan full path PHP Laragon:

```powershell
cd D:\Project\laragon\www\sikabayan-v2\backend

# Install Laravel dengan full path
D:\Project\laragon\bin\php\php-8.3.16-Win32-vs16-x64\php.exe D:\Project\laragon\bin\composer\composer.phar create-project laravel/laravel:^12.0 . --prefer-dist
```

### Opsi C: Prioritaskan Laragon di PATH (Permanent)

1. Buka **Environment Variables** Windows:
   - Windows + R → ketik `sysdm.cpl` → Enter
   - Tab **Advanced** → **Environment Variables**
2. Di **System Variables**, cari **Path**
3. **Edit** → Pindahkan `D:\Project\laragon\bin\php\php-8.3.16-Win32-vs16-x64` ke **paling atas**
4. **OK** → **OK**
5. **Restart semua terminal dan VS Code**

## Yang Harus Dilakukan Sekarang

**LANGKAH CEPAT:**

1. **Tutup VS Code** (Alt+F4)
2. **Stop & Start Laragon** (klik kanan icon Laragon → Stop All → Start All)
3. **Buka VS Code baru**
4. **Buka terminal baru** (Ctrl+`)
5. **Test:** `php -v`

Jika masih PHP 8.0, gunakan **Opsi A** atau **Opsi B** di atas.

---

**Setelah PHP 8.3 terdeteksi, beri tahu saya untuk lanjut install Laravel 12!**
