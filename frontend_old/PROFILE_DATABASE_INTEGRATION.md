# Profile Database Integration

## Overview

Profile.html sekarang **100% terintegrasi dengan database** untuk load dan save data user.

## API Endpoints

### 1. **GET Profile Data**

**File:** `frontend/api/get-profile-data.php`

**Request:**

```http
GET /api/get-profile-data.php
Credentials: include (session)
```

**Response:**

```json
{
  "success": true,
  "data": {
    "id": 1,
    "username": "john_doe",
    "email": "john@example.com",
    "full_name": "John Doe",
    "first_name": "John",
    "last_name": "Doe",
    "phone": "081234567890",
    "birth_date": "1990-01-15",
    "education": "sarjana",
    "bio": "Saya seorang pembelajar aksara Sunda",
    "location": "Bandung, Jawa Barat",
    "occupation": "Developer",
    "avatar": "uploads/avatars/avatar_1_1234567890.jpg",
    "created_at": "2025-01-01 10:00:00",
    "updated_at": "2025-11-04 15:30:00",
    "stats": {
      "total_lessons": 3,
      "study_hours": 12,
      "achievements": 5,
      "streak_days": 7
    }
  }
}
```

**Stats Calculation:**

- **total_lessons**: COUNT emodule_progress WHERE progress = 100
- **study_hours**: (game_sessions × 7 min) / 60
- **achievements**: COUNT DISTINCT games WHERE score >= 70
- **streak_days**: Consecutive days from game_history

### 2. **UPDATE Profile**

**File:** `frontend/api/update-profile.php`

**Request:**

```http
POST /api/update-profile.php
Content-Type: application/json
Credentials: include
```

**Body:**

```json
{
  "first_name": "John",
  "last_name": "Doe",
  "phone": "081234567890",
  "birth_date": "1990-01-15",
  "education": "sarjana",
  "bio": "Bio text...",
  "location": "Bandung, Jawa Barat",
  "occupation": "Developer"
}
```

**Response:**

```json
{
  "success": true,
  "message": "Profil berhasil diperbarui",
  "data": {
    // Updated user data (same structure as GET)
  }
}
```

**Validation:**

- ✅ first_name + last_name combined to full_name
- ✅ full_name cannot be empty
- ✅ birth_date format: YYYY-MM-DD
- ✅ phone: sanitized (only numbers, +, -, (), space)
- ✅ All fields optional except name

### 3. **UPLOAD Avatar**

**File:** `frontend/api/upload-avatar.php`

**Request:**

```http
POST /api/upload-avatar.php
Content-Type: multipart/form-data
Credentials: include
```

**Body:**

```
FormData with 'avatar' file field
```

**Response:**

```json
{
  "success": true,
  "message": "Avatar berhasil diupload",
  "data": {
    "avatar": "uploads/avatars/avatar_1_1234567890.jpg",
    "avatar_url": "/uploads/avatars/avatar_1_1234567890.jpg"
  }
}
```

**Validation:**

- ✅ Allowed types: JPG, JPEG, PNG, GIF, WEBP
- ✅ Max size: 5MB
- ✅ Auto delete old avatar
- ✅ Unique filename: avatar*{user_id}*{timestamp}.{ext}
- ✅ Upload directory: uploads/avatars/

## Database Schema

### Users Table Updates

```sql
ALTER TABLE users
ADD COLUMN phone VARCHAR(20) NULL,
ADD COLUMN birth_date DATE NULL,
ADD COLUMN education_level VARCHAR(50) NULL,
ADD COLUMN bio TEXT NULL,
ADD COLUMN location VARCHAR(100) NULL,
ADD COLUMN occupation VARCHAR(100) NULL,
ADD COLUMN avatar VARCHAR(255) NULL;
```

**Migration File:** `database/update_users_profile.sql`

### Columns:

| Column          | Type         | Description       |
| --------------- | ------------ | ----------------- |
| id              | INT          | Primary key       |
| username        | VARCHAR(50)  | Username (unique) |
| email           | VARCHAR(100) | Email (unique)    |
| password_hash   | VARCHAR(255) | Hashed password   |
| full_name       | VARCHAR(100) | Full name         |
| phone           | VARCHAR(20)  | Phone number      |
| birth_date      | DATE         | Birth date        |
| education_level | VARCHAR(50)  | Education level   |
| bio             | TEXT         | Biography         |
| location        | VARCHAR(100) | City, Province    |
| occupation      | VARCHAR(100) | Job/Profession    |
| avatar          | VARCHAR(255) | Avatar file path  |
| created_at      | TIMESTAMP    | Registration date |
| updated_at      | TIMESTAMP    | Last update       |

## Frontend Changes

### profile.html Updates

#### 1. **Load Profile from Database**

```javascript
async function loadUserProfile() {
  const response = await fetch("./api/get-profile-data.php", {
    credentials: "include",
  });

  const result = await response.json();

  if (result.success) {
    currentUserData = result.data;
    updateProfileUI(currentUserData);
  }
}
```

#### 2. **Update UI with Data**

```javascript
function updateProfileUI(data) {
  // Update avatar
  if (data.avatar) {
    avatarEl.innerHTML = `<img src="/${data.avatar}" ...>`;
  } else {
    avatarEl.innerHTML = data.first_name[0].toUpperCase();
  }

  // Update stats
  document.getElementById("totalLessons").textContent =
    data.stats.total_lessons;

  // Update form fields
  document.getElementById("firstName").value = data.first_name;
  // ... etc
}
```

#### 3. **Save Profile to Database**

```javascript
document.getElementById("profileForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const profileData = {
    first_name: formData.get("firstName"),
    last_name: formData.get("lastName"),
    // ... etc
  };

  const response = await fetch("./api/update-profile.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(profileData),
  });

  if (result.success) {
    showMessage("successMessage", "Profil berhasil diperbarui!");
    updateProfileUI(result.data);
  }
});
```

#### 4. **Upload Avatar**

```javascript
document.getElementById("avatarInput").addEventListener("change", async (e) => {
  const file = e.target.files[0];

  // Validate type and size
  if (!allowedTypes.includes(file.type)) {
    showMessage("errorMessage", "Format tidak valid");
    return;
  }

  const formData = new FormData();
  formData.append("avatar", file);

  const response = await fetch("./api/upload-avatar.php", {
    method: "POST",
    credentials: "include",
    body: formData,
  });

  if (result.success) {
    await loadUserProfile(); // Reload to show new avatar
  }
});
```

## Features Implemented

### ✅ Load Profile Data

- Fetch from database on page load
- Display avatar (image or initial)
- Show statistics (lessons, hours, achievements, streak)
- Populate form fields with current data

### ✅ Update Profile

- Save all profile fields to database
- Real-time validation
- Success/error messages
- Auto-reload data after save

### ✅ Upload Avatar

- Drag & drop or click to upload
- File type validation
- File size validation (5MB max)
- Auto delete old avatar
- Preview new avatar immediately

### ✅ Form Controls

- **Save Button**: Updates database
- **Cancel Button**: Resets form to current data
- **Change Password**: Prompt for new password (basic)
- **Quick Links**: Dashboard, Settings, Logout

### ⚙️ Statistics

Real-time from database:

- Materi Selesai (completed e-modules)
- Jam Belajar (study hours estimate)
- Pencapaian (achievements)
- Hari Beruntun (streak days)

## Education Levels

```javascript
const educationLevels = {
  sd: "SD/Sederajat",
  smp: "SMP/Sederajat",
  sma: "SMA/Sederajat",
  diploma: "Diploma",
  sarjana: "Sarjana (S1)",
  magister: "Magister (S2)",
  doktor: "Doktor (S3)",
};
```

## Error Handling

### Profile Load Errors:

- Session invalid → Redirect to login
- Database error → Show error message
- Network error → Show error message

### Profile Update Errors:

- Empty name → "Nama tidak boleh kosong"
- Invalid date → "Format tanggal tidak valid"
- Database error → Show error message

### Avatar Upload Errors:

- Invalid type → "Format file tidak valid"
- File too large → "Ukuran file terlalu besar (max 5MB)"
- Upload failed → Show error message

## Security Features

### ✅ Authentication Required

- Session check on page load
- Redirect to login if not authenticated
- All API calls require valid session

### ✅ Input Validation

- Client-side validation (type, format, length)
- Server-side validation (sanitization, format check)
- SQL injection prevention (prepared statements)

### ✅ File Upload Security

- MIME type validation
- File size limit
- Unique filename generation
- Secure directory permissions (0755)

## Upload Directory Structure

```
public_html/
├── uploads/
│   └── avatars/
│       ├── avatar_1_1234567890.jpg
│       ├── avatar_2_1234567891.png
│       └── ...
```

**Note:** Create `.htaccess` in uploads folder if needed:

```apache
# uploads/.htaccess
Options -Indexes
<FilesMatch "\.(jpg|jpeg|png|gif|webp)$">
  Allow from all
</FilesMatch>
```

## Testing Checklist

### Initial Load

1. ✅ Login dengan user
2. ✅ Buka profile.html
3. ✅ Check console: "📊 Loading user profile..."
4. ✅ Verify data loaded from database
5. ✅ Verify avatar shown (or initial)
6. ✅ Verify stats populated

### Update Profile

1. ✅ Edit form fields
2. ✅ Click "Simpan Perubahan"
3. ✅ Verify success message
4. ✅ Verify data saved to database
5. ✅ Verify UI updated with new data

### Upload Avatar

1. ✅ Click camera icon
2. ✅ Select image file
3. ✅ Verify upload success
4. ✅ Verify new avatar shown
5. ✅ Verify old avatar deleted
6. ✅ Test file type validation
7. ✅ Test file size validation

### Cancel Changes

1. ✅ Edit form fields
2. ✅ Click "Batal"
3. ✅ Confirm dialog
4. ✅ Verify form reset to original data

### Change Password

1. ✅ Click "Ubah Password"
2. ✅ Enter new password
3. ✅ Confirm password
4. ✅ Verify validation (min 6 chars)
5. ✅ Verify match validation

## Next Steps

### To Implement:

1. ⏳ Change password API endpoint
2. ⏳ Email verification
3. ⏳ Two-factor authentication
4. ⏳ Account deletion
5. ⏳ Export profile data (GDPR)
6. ⏳ Activity log
7. ⏳ Privacy settings

### Enhancements:

1. ⏳ Avatar cropping tool
2. ⏳ Image optimization (resize, compress)
3. ⏳ Profile completeness indicator
4. ⏳ Social media links
5. ⏳ Custom themes
6. ⏳ Notification preferences

---

**Created:** November 4, 2025  
**Status:** ✅ Fully Implemented and Ready  
**Related:**

- DASHBOARD_DATABASE_INTEGRATION.md
- PORTFOLIO_DATABASE_INTEGRATION.md
