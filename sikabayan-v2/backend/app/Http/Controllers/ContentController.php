<?php

namespace App\Http\Controllers;

use App\Models\Content;
use Illuminate\Http\Request;

class ContentController extends Controller
{
    /**
     * Get all contents with optional filters
     */
    public function index(Request $request)
    {
        $query = Content::query()->where('is_active', true);

        // Filter by type
        if ($request->has('type')) {
            $query->where('type', $request->type);
        }

        // Filter by level
        if ($request->has('level')) {
            $query->where('level', $request->level);
        }

        $contents = $query->orderBy('level', 'asc')
            ->orderBy('order', 'asc')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $contents,
        ]);
    }

    /**
     * Get single content by ID
     */
    public function show($id)
    {
        $content = Content::with('media')->findOrFail($id);

        return response()->json([
            'success' => true,
            'data' => $content,
        ]);
    }

    /**
     * Get contents by type
     */
    public function byType($type)
    {
        $validated = in_array($type, ['huruf', 'kata', 'kalimat', 'cerita', 'video', 'audio']);
        
        if (!$validated) {
            return response()->json([
                'success' => false,
                'message' => 'Invalid content type',
            ], 400);
        }

        $contents = Content::where('type', $type)
            ->where('is_active', true)
            ->orderBy('level', 'asc')
            ->orderBy('order', 'asc')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $contents,
        ]);
    }

    /**
     * Get contents by level
     */
    public function byLevel($level)
    {
        $contents = Content::where('level', $level)
            ->where('is_active', true)
            ->orderBy('type', 'asc')
            ->orderBy('order', 'asc')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $contents,
        ]);
    }
}
