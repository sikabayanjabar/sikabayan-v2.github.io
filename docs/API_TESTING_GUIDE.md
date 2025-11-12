# API Integration Testing Guide

## ✅ Status: Backend & Frontend Running

- **Backend**: http://127.0.0.1:8000 ✅
- **Frontend**: http://localhost:3000 ✅
- **Test Page**: http://localhost:3000/test-integration.html

## 🧪 Testing Checklist

### 1. Authentication API (/api/auth/\*)

- [x] **POST /api/auth/login** - Login dengan admin@sikabayan.com
  - Expected: 200 OK, returns `user` object + `token`
  - Token disimpan otomatis di halaman test
- [ ] **GET /api/auth/user** - Get authenticated user info
  - Expected: 200 OK, returns user data
  - Requires: Token dari login
- [ ] **POST /api/auth/logout** - Logout user
  - Expected: 200 OK
  - Token akan di-clear
- [ ] **POST /api/auth/register** - Register new user
  - Input: name, email, password, password_confirmation
  - Expected: 201 Created, returns user + token

### 2. Game API (/api/games/\*)

- [ ] **GET /api/games** - Get all 20 game levels
  - Expected: Array of 20 games with level, type, title, difficulty
- [ ] **GET /api/games/{level}/{type}** - Get user progress for specific game
  - Example: /api/games/1/huruf
  - Expected: User's progress or null if not played yet
- [ ] **POST /api/games/progress** - Save game progress
  - Input: level, game_type, score, time_spent, is_completed
  - Expected: 200 OK, returns saved progress + updated user stats
- [ ] **GET /api/games/history** - Get play history
  - Expected: Array of all games played by user
- [ ] **GET /api/games/leaderboard** - Get top players
  - Expected: Top 10 players sorted by total_score

### 3. Progress API (/api/progress/\*)

- [ ] **GET /api/progress** - Get overall user progress
  - Expected: UserProgress object with completion stats
- [ ] **GET /api/progress/dashboard** - Get dashboard data
  - Expected: Complete dashboard with user, progress, stats, recent games
- [ ] **GET /api/progress/type/huruf** - Get progress by type
  - Expected: Progress filtered by game type

### 4. Content API (/api/contents/\*) - PUBLIC

- [ ] **GET /api/contents** - Get all learning materials
  - No auth required
  - Expected: Array of contents
- [ ] **GET /api/contents/{id}** - Get single content
  - Expected: Content with media relationships
- [ ] **GET /api/contents/type/huruf** - Filter by type
  - Expected: Contents filtered by type
- [ ] **GET /api/contents/level/1** - Filter by level
  - Expected: Contents for specific level

## 🎯 Test Scenarios

### Scenario 1: Complete Game Flow

1. Login as admin
2. Get all games (20 levels)
3. Get progress for Level 1 Huruf (should be empty)
4. Save progress with score 95, time 120s, completed=true
5. Get progress again (should show saved data)
6. Check dashboard stats (should update)
7. Check leaderboard (should appear)

### Scenario 2: Multiple Games

1. Play Level 1 Huruf (score: 95)
2. Play Level 1 Kata (score: 88)
3. Play Level 2 Huruf (score: 92)
4. Check game history (should show 3 entries)
5. Check progress by type "huruf" (should show 2 completed)
6. Check overall progress (should calculate completion %)

### Scenario 3: User Registration & Login

1. Register new user (testuser@example.com)
2. Verify token received
3. Get user info with token
4. Logout
5. Login again with same credentials
6. Verify new token received

## 🐛 Common Issues & Fixes

### CSRF Token Mismatch

✅ **Fixed**: Added CSRF bypass for /api/\* routes in bootstrap/app.php

### 500 Error - personal_access_tokens table not found

✅ **Fixed**: Published and ran Sanctum migrations

### 401 Unauthorized

- Cause: Token not sent or expired
- Fix: Login again to get fresh token

### CORS Errors

- Cause: Frontend (localhost:3000) → Backend (127.0.0.1:8000)
- Fix: Already configured in .env SANCTUM_STATEFUL_DOMAINS

## 📊 Expected Results

After testing all endpoints, you should see:

1. ✅ All auth endpoints working
2. ✅ Token-based authentication functional
3. ✅ Game progress saving/loading works
4. ✅ Dashboard shows real-time stats
5. ✅ Leaderboard updates correctly
6. ✅ Content API accessible without auth

## 🚀 Next Steps After Testing

1. **Migrate V1 Content** - Copy audio/video/images
2. **Build Game Components** - Convert 20 levels to React
3. **Build Admin Panel** - CRUD for content management
4. **Integrate Real Frontend** - Connect React pages to API
5. **Deploy** - Push to production

## 📝 Notes

- Test users: admin@sikabayan.com / password123
- Test users: student@sikabayan.com / password123
- Database: sikabayan_v2 (16 tables)
- API Routes: 16 endpoints total
- Models: 6 models with relationships
