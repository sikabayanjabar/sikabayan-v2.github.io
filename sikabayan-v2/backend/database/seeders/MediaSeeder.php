<?php

namespace Database\Seeders;

use App\Models\Media;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\File;

class MediaSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Path to frontend assets (relative to backend folder)
        $publicPath = base_path('../frontend/public/assets');
        
        $this->command->info('Scanning media files...');
        $this->command->info("Looking in: $publicPath");
        
        // Scan and seed audio files
        $this->seedMediaFiles($publicPath . '/audio', 'audio');
        
        // Scan and seed video files
        $this->seedMediaFiles($publicPath . '/video', 'video');
        
        // Scan and seed image files
        $this->seedMediaFiles($publicPath . '/images', 'image');
        
        $total = Media::count();
        $this->command->info("✅ Total media files in database: $total");
    }

    /**
     * Seed media files from directory
     */
    private function seedMediaFiles(string $directory, string $type): void
    {
        if (!File::exists($directory)) {
            $this->command->warn("⚠️  Directory not found: $directory");
            return;
        }

        $files = File::allFiles($directory);
        $count = 0;

        foreach ($files as $file) {
            // Skip hidden files and thumbnails
            if (str_starts_with($file->getFilename(), '.')) {
                continue;
            }

            // Get relative path from assets folder
            $assetsPath = base_path('../frontend/public/assets');
            $relativePath = str_replace(
                $assetsPath,
                '/assets',
                $file->getPathname()
            );
            $relativePath = str_replace('\\', '/', $relativePath);

            // Get file info
            $filename = $file->getFilename();
            $mimeType = $this->getMimeType($file->getExtension());
            $size = $file->getSize();

            // Get dimensions for images
            $width = null;
            $height = null;
            if ($type === 'image') {
                try {
                    [$width, $height] = getimagesize($file->getPathname());
                } catch (\Exception $e) {
                    // Skip if not a valid image
                }
            }

            // Get duration for audio/video (optional, requires ffmpeg)
            $duration = null;

            // Check if media already exists
            $exists = Media::where('path', $relativePath)->exists();
            
            if (!$exists) {
                Media::create([
                    'type' => $type,
                    'filename' => $filename,
                    'path' => $relativePath,
                    'mime_type' => $mimeType,
                    'size' => $size,
                    'width' => $width,
                    'height' => $height,
                    'duration' => $duration,
                    'content_id' => null,
                    'uploaded_by' => 1, // Admin user
                ]);
                
                $count++;
            }
        }

        $this->command->info("   ✅ Seeded $count new $type files");
    }

    /**
     * Get MIME type from extension
     */
    private function getMimeType(string $extension): string
    {
        $mimeTypes = [
            // Audio
            'mp3' => 'audio/mpeg',
            'wav' => 'audio/wav',
            'ogg' => 'audio/ogg',
            'm4a' => 'audio/mp4',
            
            // Video
            'mp4' => 'video/mp4',
            'webm' => 'video/webm',
            'avi' => 'video/x-msvideo',
            'mov' => 'video/quicktime',
            
            // Images
            'jpg' => 'image/jpeg',
            'jpeg' => 'image/jpeg',
            'png' => 'image/png',
            'gif' => 'image/gif',
            'webp' => 'image/webp',
            'svg' => 'image/svg+xml',
        ];

        return $mimeTypes[strtolower($extension)] ?? 'application/octet-stream';
    }
}
