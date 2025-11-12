# Portfolio Database Integration

## Overview

Portfolio (portopolio.html) sekarang mengambil data **REAL** dari database, bukan hardcoded lagi.

## API Endpoint Baru

**File:** `frontend/api/get-portfolio-data.php`

### Response Data:

```json
{
  "success": true,
  "data": {
    "stats": {
      "total_achievements": 3,
      "total_works": 5,
      "completion_rate": 65,
      "total_points": 300
    },
    "achievements": [
      {
        "id": "pemula",
        "icon": "🎯",
        "title": "Pemula",
        "desc": "Menyelesaikan materi dasar pertama",
        "progress": 100,
        "unlocked": true
      },
      ...
    ],
    "works": [
      {
        "title": "Latihan Menulis Level 3",
        "date": "04 Nov 2025",
        "type": "Latihan",
        "desc": "Skor: 85 - Excellent!",
        "link": "#",
        "score": 85
      },
      ...
    ],
    "certificates": []
  }
}
```

## Data Sources & Achievements

### 1. **Pemula** 🎯

- **Criteria:** Menyelesaikan materi dasar pertama
- **Query:** `emodule_progress` WHERE progress_percentage >= 50
- **Progress:** 100% if any e-module started
- **Unlocked:** When any e-module has progress >= 50%

### 2. **Pembaca Aktif** 📚

- **Criteria:** Membaca 3 modul pembelajaran
- **Query:** Count e-modules with progress >= 50
- **Progress:** (count / 3) × 100%
- **Unlocked:** When count >= 3

### 3. **Master Aksara** 🏆

- **Criteria:** Menyelesaikan semua modul pembelajaran
- **Query:** Count e-modules with progress = 100
- **Progress:** (completed / 6) × 100%
- **Unlocked:** When all 6 e-modules completed

### 4. **Juara Game** ⭐

- **Criteria:** Mendapat skor tinggi di 5 game berbeda
- **Query:** `game_history` COUNT DISTINCT game_id WHERE score >= 80
- **Progress:** (high_score_games / 5) × 100%
- **Unlocked:** When >= 5 different games scored 80+

### 5. **Konsisten** 🔥

- **Criteria:** Belajar 7 hari berturut-turut
- **Query:** Calculate streak from `game_history` dates
- **Progress:** (streak_days / 7) × 100%
- **Unlocked:** When streak >= 7 days
- **Logic:**
  - Get unique activity dates (last 30 days)
  - Check consecutive days from today/yesterday
  - Count backward until gap found

### 6. **Penulis Handal** ✍️

- **Criteria:** Membuat 10 karya tulis
- **Query:** Count works (writing exercises + completed modules)
- **Progress:** (works_count / 10) × 100%
- **Unlocked:** When works_count >= 10

## Works/Karya Sources

### Primary Source: Writing Exercises

- **Table:** `game_history`
- **Filter:** `game_id LIKE '%writing%'`
- **Data:**
  - Title: "Latihan Menulis Level {level}"
  - Date: played_at
  - Type: "Latihan"
  - Description: Score with rating
  - Score ratings:
    - ≥ 80: "Excellent!"
    - ≥ 60: "Good!"
    - < 60: "Keep practicing!"

### Fallback Source: Completed E-Modules

If no writing exercises found:

- **Table:** `emodule_progress`
- **Filter:** `progress_percentage = 100`
- **Data:**
  - Title: E-module name (mapped from ID)
  - Date: updated_at
  - Type: "E-Module"
  - Description: "Modul pembelajaran yang telah diselesaikan dengan sempurna"
  - Link: "e-module.html"

## Stats Calculation

### Total Achievements

```php
$total_achievements = count(array_filter($achievements, function($a) {
    return $a['unlocked'];
}));
```

### Total Works

```php
$total_works = count($works);
```

### Completion Rate

```php
$avg_progress = round(
    array_sum(array_column($achievements, 'progress')) / count($achievements)
);
```

### Total Points

```php
$total_points = $total_achievements × 100;
```

## Certificates

### Criteria:

- Completion rate >= 80%

### Data:

```php
[
    'title' => 'Sertifikat Kelulusan Aksara Sunda',
    'date' => date('d M Y'),
    'level' => 'Dasar'
]
```

## Frontend Changes

### Files Modified:

1. **portopolio.html**
   - Data variables: Changed from `const` to `let` (mutable)
   - Added: `loadPortfolioData()` function
   - Added: `showEmptyState()` function
   - Updated: `renderAchievements()` with empty state
   - Updated: `updateStats()` to use portfolioStats object
   - Updated: DOMContentLoaded to call `loadPortfolioData()`

### Key Functions:

#### `loadPortfolioData()`

```javascript
async function loadPortfolioData() {
  const response = await fetch("./api/get-portfolio-data.php", {
    method: "GET",
    credentials: "include",
  });

  const result = await response.json();

  if (result.success) {
    achievementsData = data.achievements;
    worksData = data.works;
    portfolioStats = data.stats;

    renderAchievements();
    renderWorks();
    updateStats();
  }
}
```

#### Empty State Handling

- **Achievements:** Shows "Mulai Belajar" button if no data
- **Works:** Already has empty state template
- **Stats:** Shows 0 for all values

## Database Requirements

Required tables:

- ✅ `emodule_progress` (user_id, emodule_id, progress_percentage, updated_at)
- ✅ `game_history` (user_id, game_id, level, score, played_at, game_data)

## Achievement Progress Bars

All progress values are clamped:

- **Min:** 0%
- **Max:** 100%
- **Formula:** `min(100, calculated_percentage)`

## E-Module Name Mapping

```php
$emodule_names = [
    1 => 'Pengenalan Aksara Sunda',
    2 => 'Menulis Kata Dasar',
    3 => 'Sejarah Aksara Sunda',
    4 => 'Latihan Menulis Lanjutan',
    5 => 'Membaca Kalimat',
    6 => 'Evaluasi Akhir'
];
```

## Testing Checklist

1. ✅ Login dengan user
2. ✅ Buka portopolio.html
3. ✅ Check browser console:
   - "📊 Loading portfolio data from database..."
   - "✅ Portfolio data loaded: {data}"
4. ✅ Verify stats cards show real numbers
5. ✅ Verify achievements show correct progress
6. ✅ Verify works list populated
7. ✅ Test with user that has:
   - No data (empty state)
   - Partial data (some achievements)
   - Complete data (all achievements)

## Error Handling

### API Fails:

- Shows empty state
- Console error logged
- User can still navigate

### No Data:

- Achievements: Shows "Mulai Belajar" prompt
- Works: Shows "Mulai Menulis" prompt
- Stats: All show 0

### Session Invalid:

- Redirects to index.html
- Shows login alert

## Next Steps

1. Add loading animation while fetching data
2. Add refresh button to reload portfolio
3. Add badge/achievement notification system
4. Generate actual PDF certificates
5. Add share portfolio feature
6. Add download portfolio as PDF

---

**Created:** November 4, 2025  
**Status:** ✅ Implemented and Ready for Testing  
**Related:** DASHBOARD_DATABASE_INTEGRATION.md
