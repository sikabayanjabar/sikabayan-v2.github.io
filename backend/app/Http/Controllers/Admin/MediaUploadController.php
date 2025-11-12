<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Media;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class MediaUploadController extends Controller
{
    /**
     * Get all media files with pagination
     */
    public function index(Request $request)
    {
        $perPage = $request->input('per_page', 20);
        $type = $request->input('type', '');

        $query = Media::query();

        if ($type) {
            $query->where('type', $type);
        }

        $media = $query->orderBy('created_at', 'desc')->paginate($perPage);

        return response()->json($media);
    }

    /**
     * Upload new media file
     */
    public function upload(Request $request)
    {
        $validated = $request->validate([
            'file' => 'required|file|max:51200', // 50MB max
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'type' => 'required|in:audio,video,image,document',
        ]);

        $file = $request->file('file');
        $extension = $file->getClientOriginalExtension();
        $filename = Str::slug($validated['title']) . '-' . time() . '.' . $extension;
        
        // Store file in public/media directory
        $path = $file->storeAs('media/' . $validated['type'], $filename, 'public');
        
        $media = Media::create([
            'title' => $validated['title'],
            'description' => $validated['description'] ?? '',
            'type' => $validated['type'],
            'file_path' => $path,
            'file_size' => $file->getSize(),
            'mime_type' => $file->getMimeType(),
        ]);

        return response()->json([
            'message' => 'Media uploaded successfully',
            'media' => $media,
        ], 201);
    }

    /**
     * Delete media file
     */
    public function destroy($id)
    {
        $media = Media::findOrFail($id);
        
        // Delete file from storage
        if (Storage::disk('public')->exists($media->file_path)) {
            Storage::disk('public')->delete($media->file_path);
        }

        // Detach from any contents
        $media->contents()->detach();
        
        $media->delete();

        return response()->json([
            'message' => 'Media deleted successfully',
        ]);
    }

    /**
     * Get media statistics
     */
    public function statistics()
    {
        $totalMedia = Media::count();
        $audioCount = Media::where('type', 'audio')->count();
        $videoCount = Media::where('type', 'video')->count();
        $imageCount = Media::where('type', 'image')->count();
        $documentCount = Media::where('type', 'document')->count();
        
        $totalSize = Media::sum('file_size');
        $totalSizeMB = round($totalSize / 1024 / 1024, 2);

        return response()->json([
            'total' => $totalMedia,
            'audio' => $audioCount,
            'video' => $videoCount,
            'image' => $imageCount,
            'document' => $documentCount,
            'total_size_mb' => $totalSizeMB,
        ]);
    }
}
