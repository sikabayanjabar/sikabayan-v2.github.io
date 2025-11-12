<?php

namespace App\Http\Controllers;

use App\Models\GameProgress;
use App\Models\UserProgress;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class GameController extends Controller
{
    /**
     * Get all available games/levels
     */
    public function index()
    {
        $games = [
            ['id' => 1, 'type' => 'huruf', 'title' => 'Level 1 - Huruf A', 'level' => 1, 'difficulty' => 'easy'],
            ['id' => 2, 'type' => 'huruf', 'title' => 'Level 2 - Huruf B', 'level' => 2, 'difficulty' => 'easy'],
            ['id' => 3, 'type' => 'huruf', 'title' => 'Level 3 - Huruf C', 'level' => 3, 'difficulty' => 'easy'],
            ['id' => 4, 'type' => 'huruf', 'title' => 'Level 4 - Huruf D', 'level' => 4, 'difficulty' => 'easy'],
            ['id' => 5, 'type' => 'huruf', 'title' => 'Level 5 - Huruf E', 'level' => 5, 'difficulty' => 'medium'],
            ['id' => 6, 'type' => 'kata', 'title' => 'Level 6 - Kata Dasar', 'level' => 6, 'difficulty' => 'medium'],
            ['id' => 7, 'type' => 'kata', 'title' => 'Level 7 - Kata Majemuk', 'level' => 7, 'difficulty' => 'medium'],
            ['id' => 8, 'type' => 'kata', 'title' => 'Level 8 - Kata Kerja', 'level' => 8, 'difficulty' => 'medium'],
            ['id' => 9, 'type' => 'kata', 'title' => 'Level 9 - Kata Sifat', 'level' => 9, 'difficulty' => 'medium'],
            ['id' => 10, 'type' => 'kata', 'title' => 'Level 10 - Kata Benda', 'level' => 10, 'difficulty' => 'hard'],
            ['id' => 11, 'type' => 'kalimat', 'title' => 'Level 11 - Kalimat Sederhana', 'level' => 11, 'difficulty' => 'hard'],
            ['id' => 12, 'type' => 'kalimat', 'title' => 'Level 12 - Kalimat Tanya', 'level' => 12, 'difficulty' => 'hard'],
            ['id' => 13, 'type' => 'kalimat', 'title' => 'Level 13 - Kalimat Perintah', 'level' => 13, 'difficulty' => 'hard'],
            ['id' => 14, 'type' => 'kalimat', 'title' => 'Level 14 - Kalimat Berita', 'level' => 14, 'difficulty' => 'hard'],
            ['id' => 15, 'type' => 'kalimat', 'title' => 'Level 15 - Kalimat Majemuk', 'level' => 15, 'difficulty' => 'expert'],
            ['id' => 16, 'type' => 'cerita', 'title' => 'Level 16 - Cerita Pendek 1', 'level' => 16, 'difficulty' => 'expert'],
            ['id' => 17, 'type' => 'cerita', 'title' => 'Level 17 - Cerita Pendek 2', 'level' => 17, 'difficulty' => 'expert'],
            ['id' => 18, 'type' => 'cerita', 'title' => 'Level 18 - Cerita Panjang 1', 'level' => 18, 'difficulty' => 'expert'],
            ['id' => 19, 'type' => 'cerita', 'title' => 'Level 19 - Cerita Panjang 2', 'level' => 19, 'difficulty' => 'expert'],
            ['id' => 20, 'type' => 'cerita', 'title' => 'Level 20 - Ujian Akhir', 'level' => 20, 'difficulty' => 'master'],
        ];

        return response()->json([
            'success' => true,
            'data' => $games,
        ]);
    }

    /**
     * Get user's progress for specific game/level
     */
    public function show(Request $request, $level, $type)
    {
        $progress = GameProgress::where('user_id', $request->user()->id)
            ->where('level', $level)
            ->where('game_type', $type)
            ->first();

        return response()->json([
            'success' => true,
            'data' => $progress,
        ]);
    }

    /**
     * Save game progress
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'level' => 'required|integer|min:1|max:20',
            'game_type' => 'required|string|in:huruf,kata,kalimat,cerita',
            'score' => 'required|integer|min:0',
            'time_spent' => 'required|integer|min:0',
            'detailed_stats' => 'nullable|array',
            'is_completed' => 'boolean',
        ]);

        $user = $request->user();

        DB::beginTransaction();
        try {
            // Update or create game progress
            $progress = GameProgress::updateOrCreate(
                [
                    'user_id' => $user->id,
                    'level' => $validated['level'],
                    'game_type' => $validated['game_type'],
                ],
                [
                    'score' => $validated['score'],
                    'max_score' => max($validated['score'], GameProgress::where('user_id', $user->id)
                        ->where('level', $validated['level'])
                        ->where('game_type', $validated['game_type'])
                        ->value('max_score') ?? 0),
                    'time_spent' => $validated['time_spent'],
                    'attempts' => DB::raw('attempts + 1'),
                    'detailed_stats' => $validated['detailed_stats'] ?? null,
                    'is_completed' => $validated['is_completed'] ?? false,
                    // Always update completed_at if completed, otherwise keep previous value
                    'completed_at' => $validated['is_completed'] ? now() : null,
                    // updated_at will be handled by Eloquent automatically
                ]
            );

            // Force updated_at to refresh
            $progress->touch();

            // Update user overall progress
            $this->updateUserProgress($user->id);

            DB::commit();

            return response()->json([
                'success' => true,
                'message' => 'Progress saved successfully',
                'data' => $progress,
            ]);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'success' => false,
                'message' => 'Failed to save progress: ' . $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Get user's game history
     */
    public function history(Request $request)
    {
        $history = GameProgress::where('user_id', $request->user()->id)
            ->orderBy('level', 'asc')
            ->orderBy('game_type', 'asc')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $history,
        ]);
    }

    /**
     * Get leaderboard
     */
    public function leaderboard(Request $request)
    {
        $type = $request->query('type', 'all');
        $limit = $request->query('limit', 10);

        $query = DB::table('users')
            ->select('users.id', 'users.name', 'users.avatar', 'users.level')
            ->selectRaw('COALESCE(SUM(game_progress.score), 0) as total_score')
            ->leftJoin('game_progress', 'users.id', '=', 'game_progress.user_id');

        if ($type !== 'all') {
            $query->where('game_progress.game_type', $type);
        }

        $leaderboard = $query->groupBy('users.id', 'users.name', 'users.avatar', 'users.level')
            ->orderBy('total_score', 'desc')
            ->limit($limit)
            ->get();

        return response()->json([
            'success' => true,
            'data' => $leaderboard,
        ]);
    }

    /**
     * Update user's overall progress
     */
    private function updateUserProgress($userId)
    {
        $stats = GameProgress::where('user_id', $userId)
            ->selectRaw('
                COUNT(DISTINCT level) as total_levels_completed,
                SUM(score) as total_score,
                SUM(time_spent) as total_time_spent,
                MAX(level) as current_level,
                SUM(CASE WHEN game_type = "huruf" AND is_completed = 1 THEN 1 ELSE 0 END) as huruf_completed,
                SUM(CASE WHEN game_type = "kata" AND is_completed = 1 THEN 1 ELSE 0 END) as kata_completed,
                SUM(CASE WHEN game_type = "kalimat" AND is_completed = 1 THEN 1 ELSE 0 END) as kalimat_completed
            ')
            ->where('is_completed', true)
            ->first();

        $completionPercentage = ($stats->total_levels_completed / 20) * 100;

        UserProgress::updateOrCreate(
            ['user_id' => $userId],
            [
                'current_level' => $stats->current_level ?? 1,
                'total_levels_completed' => $stats->total_levels_completed ?? 0,
                'total_score' => $stats->total_score ?? 0,
                'total_time_spent' => $stats->total_time_spent ?? 0,
                'completion_percentage' => round($completionPercentage, 2),
                'huruf_completed' => $stats->huruf_completed ?? 0,
                'kata_completed' => $stats->kata_completed ?? 0,
                'kalimat_completed' => $stats->kalimat_completed ?? 0,
            ]
        );
    }
}
