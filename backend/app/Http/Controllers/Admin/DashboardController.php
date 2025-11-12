<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\GameProgress;
use App\Models\User;
use App\Models\Content;
use App\Models\Media;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    /**
     * Get admin dashboard statistics
     */
    public function index()
    {
        // User statistics
        $totalUsers = User::count();
        $newUsersThisWeek = User::where('created_at', '>=', now()->subDays(7))->count();
        $usersByRole = User::select('role', DB::raw('count(*) as count'))
            ->groupBy('role')
            ->pluck('count', 'role')
            ->toArray();

        // Content statistics
        $totalContents = Content::count();
        $contentsByType = Content::select('type', DB::raw('count(*) as count'))
            ->groupBy('type')
            ->pluck('count', 'type')
            ->toArray();

        // Media statistics
        $totalMedia = Media::count();
        $totalMediaSize = Media::sum('file_size');
        $mediaByType = Media::select('type', DB::raw('count(*) as count'))
            ->groupBy('type')
            ->pluck('count', 'type')
            ->toArray();

        // Game progress statistics
        $totalGamesPlayed = GameProgress::count();
        $completedGames = GameProgress::where('is_completed', true)->count();
        $averageScore = GameProgress::where('is_completed', true)->avg('score');
        
        // Popular levels
        $popularLevels = GameProgress::select('level', DB::raw('count(*) as plays'))
            ->groupBy('level')
            ->orderBy('plays', 'desc')
            ->limit(5)
            ->get();

        // Recent activity
        $recentProgress = GameProgress::with('user:id,name,email')
            ->orderBy('created_at', 'desc')
            ->limit(10)
            ->get();

        // Level completion rates
        $levelStats = [];
        for ($i = 1; $i <= 20; $i++) {
            $total = GameProgress::where('level', $i)->count();
            $completed = GameProgress::where('level', $i)->where('is_completed', true)->count();
            $levelStats[] = [
                'level' => $i,
                'total_plays' => $total,
                'completed' => $completed,
                'completion_rate' => $total > 0 ? round(($completed / $total) * 100, 1) : 0,
            ];
        }

        return response()->json([
            'users' => [
                'total' => $totalUsers,
                'new_this_week' => $newUsersThisWeek,
                'by_role' => $usersByRole,
            ],
            'contents' => [
                'total' => $totalContents,
                'by_type' => $contentsByType,
            ],
            'media' => [
                'total' => $totalMedia,
                'total_size_mb' => round($totalMediaSize / 1024 / 1024, 2),
                'by_type' => $mediaByType,
            ],
            'games' => [
                'total_plays' => $totalGamesPlayed,
                'completed' => $completedGames,
                'average_score' => round($averageScore ?? 0, 1),
                'completion_rate' => $totalGamesPlayed > 0 ? round(($completedGames / $totalGamesPlayed) * 100, 1) : 0,
            ],
            'popular_levels' => $popularLevels,
            'recent_activity' => $recentProgress,
            'level_statistics' => $levelStats,
        ]);
    }

    /**
     * Get leaderboard
     */
    public function leaderboard(Request $request)
    {
        $type = $request->input('type', 'all');
        $limit = $request->input('limit', 10);

        $query = GameProgress::select('user_id', DB::raw('SUM(score) as total_score'), DB::raw('COUNT(*) as total_games'))
            ->where('is_completed', true)
            ->with('user:id,name,email')
            ->groupBy('user_id');

        if ($type !== 'all') {
            $query->where('game_type', $type);
        }

        $leaderboard = $query->orderBy('total_score', 'desc')
            ->limit($limit)
            ->get();

        return response()->json($leaderboard);
    }
}
