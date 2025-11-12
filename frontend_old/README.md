# Frontend - Sikabayan

Folder ini berisi semua file frontend untuk aplikasi Sikabayan.

## Struktur Folder

```
frontend/
├── audio/              # File audio untuk pembelajaran
├── css/                # Stylesheet
├── emodule-latihan/    # Modul latihan e-learning
├── exercises/          # Latihan-latihan interaktif
├── games/              # Game edukasi
├── img/                # Gambar dan assets
├── js/                 # JavaScript files
├── materials/          # Materi pembelajaran
├── video/              # Video pembelajaran
└── *.html              # Halaman-halaman HTML
```

## File HTML Utama

- `index.html` - Halaman utama
- `dashboard.html` - Dashboard pengguna
- `games.html` - Daftar game/latihan
- `e-module.html` - E-Module pembelajaran
- `latihan.html` - Halaman latihan
- `materi.html` - Halaman materi
- `profile.html` - Profil pengguna
- `progress.html` - Progress pembelajaran
- `settings.html` - Pengaturan

## Path Referensi

### Untuk file di folder `frontend/`:

- API: `../api/`
- CSS: `./css/`
- JS: `./js/`
- Images: `./img/`
- Audio: `./audio/`
- Video: `./video/`

### Untuk file di subfolder (games, exercises, dll):

- API: `../../api/`
- CSS: `../css/`
- JS: `../js/`
- Images: `../img/`
- Halaman utama: `../index.html`

## Catatan Penting

1. Semua file frontend sudah dipindahkan ke folder ini
2. Referensi API sudah disesuaikan ke `../api/`
3. Service worker (`sw.js`) sudah diupdate untuk path baru
4. File `index.html` di root akan redirect ke `frontend/index.html`
