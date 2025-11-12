# SIKABAYAN V2 - Development Instructions

## Project Type

Full-stack web application (React + Laravel)

## Technology Stack

- **Frontend:** React 18 + TypeScript + Vite + TailwindCSS
- **Backend:** Laravel 12 + MySQL
- **Authentication:** JWT with Laravel Sanctum
- **Deployment:** Frontend (Vercel) + Backend (Laravel Forge/VPS)

## Development Workflow

### Phase 1: Setup ✅

- [x] Create workspace structure
- [x] Initialize README.md
- [ ] Create frontend (React + Vite)
- [ ] Create backend (Laravel 12)
- [ ] Setup database migrations
- [ ] Configure environment files

### Phase 2: Core Features

- [ ] Authentication system
- [ ] User management
- [ ] Database schema
- [ ] API endpoints
- [ ] Frontend routing

### Phase 3: Game Features

- [ ] 20-level system
- [ ] Game components
- [ ] Progress tracking
- [ ] Scoring system

### Phase 4: CMS

- [ ] Content management
- [ ] File upload system
- [ ] Admin dashboard

### Phase 5: Polish

- [ ] Responsive design
- [ ] Performance optimization
- [ ] Security hardening
- [ ] PWA setup
- [ ] Testing

## Current Status

✅ Workspace created at: D:\Project\laragon\www\sikabayan-v2
✅ README.md created with comprehensive documentation
🔄 Next: Create frontend and backend structure

## Commands to Run

### Frontend Setup

```bash
cd D:\Project\laragon\www\sikabayan-v2
npm create vite@latest frontend -- --template react-ts
cd frontend
npm install
npm install -D tailwindcss postcss autoprefixer
npm install react-router-dom zustand @tanstack/react-query axios framer-motion react-hook-form zod
npx tailwindcss init -p
```

### Backend Setup

```bash
cd D:\Project\laragon\www\sikabayan-v2
composer create-project laravel/laravel:^12.0 backend
cd backend
composer require laravel/sanctum
php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"
```

## Next Steps

1. Create frontend with Vite + React + TypeScript
2. Create backend with Laravel 12
3. Setup database and migrations
4. Implement authentication
5. Build game components
