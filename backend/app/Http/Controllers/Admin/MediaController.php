<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Content;
use App\Models\Media;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ContentController extends Controller
{
    /**
     * Get all contents with pagination
     */
    public function index(Request $request)
    {
        $perPage = $request->input('per_page', 15);
        $type = $request->input('type', '');
        $level = $request->input('level', '');

        $query = Content::with('media');

        if ($type) {
            $query->where('type', $type);
        }

        if ($level) {
            $query->where('level', $level);
        }

        $contents = $query->orderBy('level', 'asc')->paginate($perPage);

        return response()->json($contents);
    }

    /**
     * Get single content
     */
    public function show($id)
    {
        $content = Content::with('media')->findOrFail($id);
        return response()->json($content);
    }

    /**
     * Create new content
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'type' => 'required|string|in:huruf,kata,kalimat,cerita,materi',
            'level' => 'required|integer|min:1|max:20',
            'description' => 'nullable|string',
            'content' => 'required|json',
            'media_ids' => 'nullable|array',
            'media_ids.*' => 'exists:media,id',
        ]);

        $content = Content::create([
            'title' => $validated['title'],
            'type' => $validated['type'],
            'level' => $validated['level'],
            'description' => $validated['description'] ?? '',
            'content' => $validated['content'],
        ]);

        // Attach media if provided
        if (isset($validated['media_ids'])) {
            $content->media()->attach($validated['media_ids']);
        }

        return response()->json([
            'message' => 'Content created successfully',
            'content' => $content->load('media'),
        ], 201);
    }

    /**
     * Update content
     */
    public function update(Request $request, $id)
    {
        $content = Content::findOrFail($id);

        $validated = $request->validate([
            'title' => 'sometimes|string|max:255',
            'type' => 'sometimes|string|in:huruf,kata,kalimat,cerita,materi',
            'level' => 'sometimes|integer|min:1|max:20',
            'description' => 'nullable|string',
            'content' => 'sometimes|json',
            'media_ids' => 'nullable|array',
            'media_ids.*' => 'exists:media,id',
        ]);

        $content->update($validated);

        // Sync media if provided
        if (isset($validated['media_ids'])) {
            $content->media()->sync($validated['media_ids']);
        }

        return response()->json([
            'message' => 'Content updated successfully',
            'content' => $content->load('media'),
        ]);
    }

    /**
     * Delete content
     */
    public function destroy($id)
    {
        $content = Content::findOrFail($id);
        $content->media()->detach();
        $content->delete();

        return response()->json([
            'message' => 'Content deleted successfully',
        ]);
    }

    /**
     * Get content statistics
     */
    public function statistics()
    {
        $totalContents = Content::count();
        $hurufCount = Content::where('type', 'huruf')->count();
        $kataCount = Content::where('type', 'kata')->count();
        $kalimatCount = Content::where('type', 'kalimat')->count();
        $ceritaCount = Content::where('type', 'cerita')->count();
        $materiCount = Content::where('type', 'materi')->count();

        return response()->json([
            'total' => $totalContents,
            'huruf' => $hurufCount,
            'kata' => $kataCount,
            'kalimat' => $kalimatCount,
            'cerita' => $ceritaCount,
            'materi' => $materiCount,
        ]);
    }
}
