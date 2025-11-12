# SIKABAYAN V2 - Setup Guide

## ✅ Frontend Setup (SELESAI)

Semua file konfigurasi dan source code sudah dibuat!

### Quick Start Frontend

```powershell
# 1. Masuk ke folder frontend
cd D:\Project\laragon\www\sikabayan-v2\frontend

# 2. Install dependencies (ini akan butuh 2-3 menit)
npm install

# 3. Copy environment file
cp .env.example .env

# 4. Jalankan dev server
npm run dev
```

Dev server akan jalan di: **http://localhost:3000**

### Struktur Frontend Yang Sudah Dibuat

```
frontend/
├── src/
│   ├── main.tsx              ✅ Entry point
│   ├── App.tsx               ✅ Root component + routing
│   ├── index.css             ✅ TailwindCSS imports
│   ├── components/
│   │   ├── Layout.tsx        ✅ Main layout wrapper
│   │   ├── Header.tsx        ✅ Navigation bar
│   │   └── Footer.tsx        ✅ Footer
│   ├── pages/
│   │   ├── HomePage.tsx      ✅ Landing page
│   │   ├── DashboardPage.tsx ✅ User dashboard
│   │   ├── ProfilePage.tsx   ✅ User profile
│   │   ├── auth/
│   │   │   ├── LoginPage.tsx     ✅ Login form
│   │   │   └── RegisterPage.tsx  ✅ Register form
│   │   ├── games/
│   │   │   └── GamesPage.tsx     ✅ Games list
│   │   ├── learning/
│   │   │   └── LearningPage.tsx  ✅ Learning materials
│   │   └── admin/
│   │       └── AdminPage.tsx     ✅ Admin panel
│   ├── store/
│   │   └── authStore.ts      ✅ Zustand auth state
│   ├── lib/
│   │   └── api.ts            ✅ Axios instance + interceptors
│   └── vite-env.d.ts         ✅ TypeScript types
│
├── package.json              ✅ Dependencies (React 18, Vite 5, TailwindCSS)
├── vite.config.ts            ✅ Vite config + proxy
├── tsconfig.json             ✅ TypeScript config
├── tailwind.config.js        ✅ Custom theme (primary blue, sunda orange)
├── postcss.config.js         ✅ PostCSS
├── .eslintrc.cjs             ✅ ESLint
├── index.html                ✅ HTML entry
├── .env.example              ✅ Environment template
└── README.md                 ✅ Frontend docs
```

### Fitur Yang Sudah Diimplementasi

**Auth System:**

- ✅ Login page dengan form validation
- ✅ Register page dengan password confirmation
- ✅ Protected routes (redirect ke login jika belum auth)
- ✅ Zustand store untuk manage auth state
- ✅ Axios interceptor untuk auto-attach token
- ✅ Auto-logout pada 401 response

**UI Components:**

- ✅ Responsive header dengan mobile menu
- ✅ Footer dengan social links
- ✅ Custom TailwindCSS theme (primary blue + sunda orange)
- ✅ Custom animations (fade-in, slide-up, scale-in)
- ✅ Button components (primary, secondary)
- ✅ Input components dengan icons
- ✅ Card components

**Pages:**

- ✅ Homepage dengan hero section
- ✅ Dashboard placeholder
- ✅ Games page placeholder
- ✅ Learning page placeholder
- ✅ Profile page placeholder
- ✅ Admin panel placeholder

**Routing:**

- ✅ React Router v6 setup
- ✅ Public routes (/, /login, /register)
- ✅ Protected routes (/dashboard, /games, /learning, /profile, /admin)
- ✅ 404 handling

**State Management:**

- ✅ Zustand untuk auth state
- ✅ Persist auth state ke localStorage
- ✅ React Query untuk server state (configured)

**API Integration:**

- ✅ Axios configured dengan baseURL
- ✅ Request interceptor (auto-attach token)
- ✅ Response interceptor (handle 401)
- ✅ CORS ready untuk Laravel backend

---

## ⏳ Backend Setup (BELUM)

### Langkah Berikutnya: Laravel 12

```powershell
# 1. Masuk ke folder backend
cd D:\Project\laragon\www\sikabayan-v2\backend

# 2. Install Laravel 12 via Composer
composer create-project laravel/laravel="^12.0" .

# 3. Install Sanctum untuk auth
composer require laravel/sanctum

# 4. Publish Sanctum config
php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"

# 5. Setup .env (database, etc)
# Edit .env sesuai config database Laragon

# 6. Jalankan migrations
php artisan migrate

# 7. Jalankan server
php artisan serve
```

Backend akan jalan di: **http://localhost:8000**

### Yang Perlu Dibuat di Backend

**Auth API:**

- POST /api/auth/register
- POST /api/auth/login
- POST /api/auth/logout
- GET /api/auth/user

**Game Progress API:**

- GET /api/games
- GET /api/games/{id}
- POST /api/game-progress
- GET /api/game-progress

**Learning API:**

- GET /api/learning/materials
- GET /api/learning/materials/{id}
- POST /api/learning/progress

**Admin API:**

- CRUD endpoints untuk content management
- Upload endpoints untuk media
- User management

**Database Tables:**

- users (dari V1 + improvements)
- game_progress
- user_progress
- contents (master content table)
- media (file registry)
- sessions
- session_blacklist

---

## 🗄️ Database Migration (BELUM)

### Migrate dari V1 Schema

1. Export data dari V1:

```sql
-- Export dari database SIKABAYAN V1
mysqldump -u root sikabayan > v1_data.sql
```

2. Create V2 migrations:

```powershell
php artisan make:migration create_users_table
php artisan make:migration create_game_progress_table
php artisan make:migration create_user_progress_table
# dst...
```

3. Run migrations:

```powershell
php artisan migrate
```

4. Seed initial data:

```powershell
php artisan db:seed
```

---

## 📋 Progress Checklist

### ✅ Completed

- [x] Project structure
- [x] Frontend config (Vite, TypeScript, TailwindCSS)
- [x] React components (Layout, Header, Footer)
- [x] Page components (Home, Login, Register, etc)
- [x] Auth store (Zustand)
- [x] API service (Axios)
- [x] Routing (React Router)
- [x] Custom TailwindCSS theme
- [x] Documentation

### ⏳ Next Steps

1. **Install frontend dependencies** (`npm install`)
2. **Test frontend** (`npm run dev`)
3. **Setup Laravel backend** (composer create-project)
4. **Configure Sanctum** for SPA auth
5. **Create API routes**
6. **Database migrations**
7. **Implement API controllers**
8. **Connect frontend to backend**
9. **Migrate content from V1**
10. **Build 20 game levels**

---

## 🚀 Test Sekarang

Kamu sudah bisa test frontend sekarang:

```powershell
cd D:\Project\laragon\www\sikabayan-v2\frontend
npm install
npm run dev
```

Buka browser: **http://localhost:3000**

Kamu akan lihat:

- ✅ Homepage dengan hero section
- ✅ Responsive navigation
- ✅ Login/Register pages (UI only, belum connect ke backend)
- ✅ Beautiful TailwindCSS styling
- ✅ Smooth animations

**Note:** Auth belum berfungsi karena backend belum dibuat. Tapi UI-nya sudah siap!

---

## 🎯 Kesimpulan

**Status saat ini:**

- **Frontend:** 90% SELESAI (UI + routing + state management)
- **Backend:** 0% (belum dibuat)
- **Database:** 0% (belum dibuat)
- **Integration:** 0% (menunggu backend)

**Bisa dicoba sekarang:**

- ✅ Visual design
- ✅ Navigation
- ✅ Responsive layout
- ✅ Form UI (belum connect ke API)

**Menunggu backend:**

- ⏳ Authentication (login/register)
- ⏳ Data fetching
- ⏳ Game progress
- ⏳ Content management

Mau lanjut ke **setup backend (Laravel 12)** atau **test frontend dulu**?
