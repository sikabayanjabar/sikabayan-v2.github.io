# Setup Instructions (Sikabayan V2)

This file lists the high-level steps to bootstrap the workspace.

1) Frontend (React + Vite)
- cd frontend
- npm create vite@latest . -- --template react-ts
- npm install
- npm install -D tailwindcss postcss autoprefixer
- npx tailwindcss init -p

2) Backend (Laravel 12)
- cd backend
- composer create-project laravel/laravel="^12.0" .
- composer require laravel/sanctum
- php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"
- configure .env database credentials
- php artisan migrate

3) Database
- Import existing schema or run Laravel migrations in backend

4) Content migration
- Copy media from original project (images/audio/video) into backend storage/public or frontend public
- Create seeders or admin import tool to register media paths

5) Run
- Frontend: npm run dev
- Backend: php artisan serve

---

If you want, I can now run the frontend and backend scaffolding commands here (it will take time). Do you want me to continue with scaffolding now?