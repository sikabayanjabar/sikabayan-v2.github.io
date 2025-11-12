# SIKABAYAN V2 - Modern Learning Platform

## 🎯 Project Overview

Interactive Sundanese Script (Aksara Sunda) learning platform with gamification, built with modern tech stack.

**Version:** 2.0  
**Status:** In Development  
**Created:** November 9, 2025

---

## 🏗️ Technology Stack

### Frontend

- **Framework:** React 18.3+ with TypeScript
- **Build Tool:** Vite 5+
- **Styling:** TailwindCSS 3+ (FIFA.com inspired design)
- **Routing:** React Router DOM v6
- **State Management:** Zustand
- **Data Fetching:** TanStack Query (React Query)
- **Animations:** Framer Motion
- **HTTP Client:** Axios
- **Forms:** React Hook Form + Zod validation

### Backend

- **Framework:** Laravel 12 (latest)
- **Database:** MySQL 8+
- **Authentication:** Laravel Sanctum (JWT)
- **API:** RESTful with API Resources
- **File Storage:** Laravel Storage (local/S3)
- **Queue:** Laravel Queue for async tasks
- **Cache:** Redis (optional)

### DevOps

- **Version Control:** Git
- **Package Manager:** npm/pnpm (frontend), Composer (backend)
- **Development:** Laragon (Windows)
- **API Testing:** Postman/Thunder Client

---

## 📁 Project Structure

```
sikabayan-v2/
├── frontend/                 # React application
│   ├── public/              # Static assets
│   ├── src/
│   │   ├── assets/          # Images, fonts, etc
│   │   ├── components/      # Reusable components
│   │   │   ├── common/     # Buttons, Inputs, Cards
│   │   │   ├── games/      # Game components
│   │   │   ├── layout/     # Header, Footer, Sidebar
│   │   │   └── auth/       # Login, Register forms
│   │   ├── pages/          # Page components
│   │   ├── hooks/          # Custom React hooks
│   │   ├── store/          # Zustand stores
│   │   ├── services/       # API services
│   │   ├── types/          # TypeScript types
│   │   ├── utils/          # Helper functions
│   │   ├── styles/         # Global styles
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   └── tailwind.config.js
│
├── backend/                 # Laravel application
│   ├── app/
│   │   ├── Http/
│   │   │   ├── Controllers/
│   │   │   │   ├── Api/
│   │   │   │   │   ├── AuthController.php
│   │   │   │   │   ├── GameController.php
│   │   │   │   │   ├── ContentController.php
│   │   │   │   │   └── ProgressController.php
│   │   │   ├── Middleware/
│   │   │   ├── Requests/
│   │   │   └── Resources/
│   │   ├── Models/
│   │   ├── Services/
│   │   └── Repositories/
│   ├── database/
│   │   ├── migrations/
│   │   ├── seeders/
│   │   └── factories/
│   ├── routes/
│   │   ├── api.php
│   │   └── web.php
│   ├── storage/
│   │   └── app/
│   │       └── public/
│   │           ├── games/
│   │           ├── exercises/
│   │           ├── videos/
│   │           └── materials/
│   ├── .env.example
│   ├── composer.json
│   └── artisan
│
├── docs/                    # Documentation
├── .github/
│   └── copilot-instructions.md
└── README.md
```

---

## 🚀 Setup Instructions

### Prerequisites

- Node.js 18+ and npm/pnpm
- PHP 8.2+
- Composer 2+
- MySQL 8+
- Git

### Initial Setup

1. **Clone Repository**

```bash
git clone <repository-url>
cd sikabayan-v2
```

2. **Frontend Setup**

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

3. **Backend Setup**

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate --seed
php artisan storage:link
php artisan serve
```

---

## 🎮 Features (V2)

### Core Features

- ✅ Modern authentication (JWT with Sanctum)
- ✅ 20-level progressive learning system
- ✅ Interactive games with animations
- ✅ Content Management System (CMS)
- ✅ Progress tracking & analytics
- ✅ Responsive design (mobile-first)
- ✅ PWA support
- ✅ Multi-language support

### New Features (V2)

- 🆕 Real-time progress updates
- 🆕 Social features (leaderboard, sharing)
- 🆕 AI-powered learning recommendations
- 🆕 Voice pronunciation guide
- 🆕 Collaborative learning (multiplayer games)
- 🆕 Achievement badges system
- 🆕 Personalized learning paths
- 🆕 Offline mode with sync

### Admin Features

- 📊 Content management dashboard
- 📊 User analytics & reports
- 📊 Game configuration
- 📊 Level management
- 📊 Bulk content import/export

---

## 🎨 Design System

### Colors (FIFA.com inspired)

```css
Primary: #0A1931 (Dark Navy)
Secondary: #185ADB (Royal Blue)
Accent: #FFC947 (Gold)
Success: #00D26A (Green)
Error: #FF003D (Red)
Background: #FFFFFF (Light mode)
Text: #1A1A1A (Dark)
```

### Typography

- **Headings:** Inter, SF Pro Display
- **Body:** Inter, system-ui
- **Monospace:** Fira Code

### Components

- Modern card designs with glassmorphism
- Smooth animations and transitions
- Interactive hover effects
- Accessible color contrast
- Loading skeletons

---

## 🔐 Security Features

1. **Authentication**

   - JWT tokens with refresh mechanism
   - HttpOnly cookies
   - CSRF protection
   - Rate limiting

2. **Authorization**

   - Role-based access control (RBAC)
   - Permission-based actions
   - API route protection

3. **Data Protection**

   - Input validation (Zod + Laravel Requests)
   - SQL injection prevention (Eloquent ORM)
   - XSS protection
   - Password hashing (bcrypt)

4. **API Security**
   - CORS configuration
   - Request throttling
   - API versioning
   - Secure file uploads

---

## 📊 Database Schema

### Core Tables

- `users` - User accounts
- `roles` - User roles
- `permissions` - Permissions
- `user_progress` - Overall learning progress
- `game_levels` - Game level definitions
- `game_progress` - Per-level progress
- `achievements` - Achievement definitions
- `user_achievements` - User achievements
- `content_items` - CMS content
- `learning_materials` - Educational materials
- `activity_logs` - User activity tracking

---

## 🧪 Testing

```bash
# Frontend tests
cd frontend
npm run test
npm run test:coverage
npm run dev

# Backend tests
cd backend
php artisan test
php artisan test --coverage

D:\Project\laragon\bin\php\php-8.3.16-Win32-vs16-x64\php.exe artisan serve
```

---

## 📦 Deployment

### Frontend (Vercel/Netlify)

```bash
cd frontend
npm run build
# Deploy dist/ folder
```

### Backend (Laravel Forge/VPS)

```bash
cd backend
composer install --no-dev
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

---

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

---

## 📝 License

This project is proprietary software for educational purposes.

---

## 👥 Team

- **Project Lead:** [Your Name]
- **Frontend Dev:** React Team
- **Backend Dev:** Laravel Team
- **UI/UX Design:** Design Team

---

## 📞 Support

For issues and questions:

- GitHub Issues: [Repository Issues]
- Email: support@sikabayan.com
- Documentation: [Link to docs]

---

**Last Updated:** November 9, 2025
