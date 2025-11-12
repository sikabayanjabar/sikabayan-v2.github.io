<?php

namespace App\Http\Controllers;

use App\Models\UserProgress;
use App\Models\GameProgress;
use Illuminate\Http\Request;

class ProgressController extends Controller
{
    /**
     * Get user's overall progress
     */
    public function index(Request $request)
    {
        $progress = UserProgress::where('user_id', $request->user()->id)->first();

        if (!$progress) {
            // Create initial progress if not exists
            $progress = UserProgress::create([
                'user_id' => $request->user()->id,
                'current_level' => 1,
                'total_levels_completed' => 0,
                'total_score' => 0,
                'total_time_spent' => 0,
                'completion_percentage' => 0,
                'huruf_completed' => 0,
                'kata_completed' => 0,
                'kalimat_completed' => 0,
            ]);
        }

        return response()->json([
            'success' => true,
            'data' => $progress,
        ]);
    }

    /**
     * Get dashboard stats
     */
    public function dashboard(Request $request)
    {
        $user = $request->user();
        $progress = UserProgress::where('user_id', $user->id)->first();

        $recentGames = GameProgress::where('user_id', $user->id)
            ->orderBy('updated_at', 'desc')
            ->limit(5)
            ->get();

        $totalGamesPlayed = GameProgress::where('user_id', $user->id)->count();

        $averageScore = GameProgress::where('user_id', $user->id)
            ->where('is_completed', true)
            ->avg('score');

        // Get latest score for each level (grouped by level, latest attempt)
        $levels = GameProgress::where('user_id', $user->id)
            ->select('level', 'score')
            ->orderBy('level', 'asc')
            ->orderBy('updated_at', 'desc')
            ->get()
            ->groupBy('level')
            ->map(function ($items, $level) {
                // Get the latest score for this level
                $latest = $items->first();
                return [
                    'level' => (int) $level,
                    'score' => $latest ? (int) $latest->score : null,
                ];
            })
            ->values()
            ->toArray();

        // Attach levels array to progress (as 'levels' key)
        $progressArr = $progress ? $progress->toArray() : [];
        $progressArr['levels'] = $levels;

        return response()->json([
            'success' => true,
            'data' => [
                'user' => [
                    'id' => $user->id,
                    'name' => $user->name,
                    'email' => $user->email,
                    'avatar' => $user->avatar,
                    'level' => $user->level,
                    'role' => $user->role,
                ],
                'progress' => $progressArr,
                'stats' => [
                    'total_games_played' => $totalGamesPlayed,
                    'average_score' => round($averageScore ?? 0, 2),
                    'recent_games' => $recentGames,
                ],
            ],
        ]);
    }

    /**
     * Get progress by game type
     */
    public function byType(Request $request, $type)
    {
        $validated = in_array($type, ['huruf', 'kata', 'kalimat', 'cerita']);
        
        if (!$validated) {
            return response()->json([
                'success' => false,
                'message' => 'Invalid game type',
            ], 400);
        }

        $progress = GameProgress::where('user_id', $request->user()->id)
            ->where('game_type', $type)
            ->orderBy('level', 'asc')
            ->get();

        $completed = $progress->where('is_completed', true)->count();
        $total = $progress->count();
        $totalScore = $progress->sum('score');

        return response()->json([
            'success' => true,
            'data' => [
                'type' => $type,
                'completed' => $completed,
                'total' => $total,
                'total_score' => $totalScore,
                'progress' => $progress,
            ],
        ]);
    }
}
