# 📦 Content Migration Guide - V1 to V2

## Overview

Migrate audio, video, and image files from SIKABAYAN V1 to V2

## 🎯 What to Migrate

### From V1 (public_html/frontend):

- `/audio/*` → Audio files (mp3, wav, ogg)
- `/video/*` → Video files (mp4, webm)
- `/img/*` or `/images/*` → Image files (jpg, png, gif, webp)

### To V2 (sikabayan-v2/frontend/public):

- `/assets/audio/*`
- `/assets/video/*`
- `/assets/images/*`

## 📋 Step-by-Step Instructions

### Step 1: Run Migration Script

```powershell
# Navigate to project root
cd D:\Project\laragon\www\sikabayan-v2

# Run PowerShell migration script
.\scripts\migrate-content.ps1
```

**Script Features:**

- ✅ Auto-creates directory structure
- ✅ Shows copy progress with percentages
- ✅ Calculates total file size
- ✅ Preserves folder structure
- ✅ Summary report at the end

**Expected Output:**

```
========================================
  SIKABAYAN V2 - Content Migration
========================================

✅ Source (V1): D:\Project\laragon\www\public_html\frontend
✅ Target (V2): D:\Project\laragon\www\sikabayan-v2\frontend\public\assets

1️⃣  AUDIO FILES
================================
📁 Copying Audio files...
   ✅ Copied 45 files (12.5 MB)

2️⃣  VIDEO FILES
================================
📁 Copying Video files...
   ✅ Copied 20 files (85.3 MB)

3️⃣  IMAGE FILES
================================
📁 Copying Images files...
   ✅ Copied 120 files (25.8 MB)

========================================
  MIGRATION SUMMARY
========================================
📊 Audio Files: 45
📊 Video Files: 20
📊 Image Files: 120
📊 Total Files: 185

✅ Content migration completed!
```

### Step 2: Verify Files Copied

```powershell
# Check audio files
Get-ChildItem "D:\Project\laragon\www\sikabayan-v2\frontend\public\assets\audio" -Recurse

# Check video files
Get-ChildItem "D:\Project\laragon\www\sikabayan-v2\frontend\public\assets\video" -Recurse

# Check image files
Get-ChildItem "D:\Project\laragon\www\sikabayan-v2\frontend\public\assets\images" -Recurse
```

### Step 3: Populate Database (Media Registry)

```bash
# Navigate to backend
cd D:\Project\laragon\www\sikabayan-v2\backend

# Set PHP path
$env:Path = "D:\Project\laragon\bin\php\php-8.3.16-Win32-vs16-x64;" + $env:Path

# Run media seeder
php artisan db:seed --class=MediaSeeder
```

**Expected Output:**

```
Scanning media files...
   ✅ Seeded 45 new audio files
   ✅ Seeded 20 new video files
   ✅ Seeded 120 new image files
✅ Total media files in database: 185
```

### Step 4: Verify Database

```bash
# Check media count
php artisan tinker --execute="echo App\Models\Media::count()"

# Check by type
php artisan tinker --execute="echo 'Audio: ' . App\Models\Media::where('type', 'audio')->count()"
php artisan tinker --execute="echo 'Video: ' . App\Models\Media::where('type', 'video')->count()"
php artisan tinker --execute="echo 'Image: ' . App\Models\Media::where('type', 'image')->count()"
```

### Step 5: Test Media Access

**Test from Browser:**

1. Open: http://localhost:3000/assets/audio/huruf-a.mp3
2. Open: http://localhost:3000/assets/images/logo.png
3. Open: http://localhost:3000/assets/video/intro.mp4

**Test from API:**

```bash
# Get all media
curl http://127.0.0.1:8000/api/media

# Get audio only
curl http://127.0.0.1:8000/api/media?type=audio

# Get images only
curl http://127.0.0.1:8000/api/media?type=image
```

## 🔧 Troubleshooting

### Issue 1: Script Error "V1 path not found"

**Solution:**
Edit `scripts/migrate-content.ps1` line 16:

```powershell
$V1_PATH = "YOUR_ACTUAL_PATH_HERE"
```

### Issue 2: Permission Denied

**Solution:**
Run PowerShell as Administrator:

```powershell
Start-Process powershell -Verb runAs
```

### Issue 3: Files Not Showing in Database

**Causes:**

- Media table empty
- Seeder path incorrect
- Files not copied

**Solution:**

```bash
# Re-run seeder
php artisan db:seed --class=MediaSeeder --force

# Check logs
php artisan tinker --execute="var_dump(App\Models\Media::all()->toArray())"
```

### Issue 4: Media Not Accessible from Frontend

**Causes:**

- Vite not serving `/assets` folder
- CORS issue
- Files in wrong location

**Solution:**
Check `vite.config.ts`:

```typescript
export default defineConfig({
  publicDir: "public", // Should serve /public folder
  server: {
    port: 3000,
  },
});
```

## 📊 Expected File Structure After Migration

```
sikabayan-v2/
├── frontend/
│   └── public/
│       └── assets/
│           ├── audio/
│           │   ├── huruf/
│           │   │   ├── a.mp3
│           │   │   ├── b.mp3
│           │   │   └── ...
│           │   ├── kata/
│           │   └── kalimat/
│           ├── video/
│           │   ├── intro.mp4
│           │   ├── tutorial-level-1.mp4
│           │   └── ...
│           └── images/
│               ├── huruf/
│               ├── backgrounds/
│               ├── icons/
│               └── logo.png
└── backend/
    └── database/
        └── seeders/
            └── MediaSeeder.php
```

## 🎯 Media Table Schema

```sql
media:
- id (bigint)
- type (enum: audio, video, image, document)
- filename (varchar)
- path (text) - e.g., '/assets/audio/huruf/a.mp3'
- mime_type (varchar) - e.g., 'audio/mpeg'
- size (bigint) - in bytes
- width (int) - for images only
- height (int) - for images only
- duration (int) - for audio/video, in seconds
- content_id (FK) - linked content (nullable)
- uploaded_by (FK) - user who uploaded
- timestamps
```

## 📝 Sample Media Records

```json
{
  "id": 1,
  "type": "audio",
  "filename": "a.mp3",
  "path": "/assets/audio/huruf/a.mp3",
  "mime_type": "audio/mpeg",
  "size": 245760,
  "width": null,
  "height": null,
  "duration": 3,
  "content_id": null,
  "uploaded_by": 1,
  "created_at": "2025-11-09 10:30:00"
}
```

## ✅ Success Checklist

- [ ] PowerShell script runs without errors
- [ ] All files copied to `/assets` folder
- [ ] MediaSeeder runs successfully
- [ ] Database has correct media count
- [ ] Media accessible from browser (localhost:3000/assets/\*)
- [ ] API returns media list
- [ ] No CORS errors in console

## 🚀 Next Steps

After successful migration:

1. **Update Content Seeder** - Link media to content records
2. **Build Media API** - Create MediaController for file management
3. **Create Media Component** - Build React component for media display
4. **Test in Games** - Verify audio/video works in game levels
5. **Optimize** - Compress large files, generate thumbnails

## 💡 Tips

- Keep original V1 files as backup
- Test media playback in different browsers
- Optimize large video files (use HandBrake)
- Consider CDN for production deployment
- Add lazy loading for images
- Implement audio preloading for games

## 📞 Support

If migration fails, check:

1. File paths in script
2. Folder permissions
3. Database connection
4. PHP file_uploads enabled
5. Laravel storage permissions
