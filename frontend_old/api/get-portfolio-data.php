<?php
/**
 * API untuk mendapatkan data portfolio user
 * SIKABAYAN - Literasi Kebudayaan Aksara Sunda
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET');
header('Access-Control-Allow-Headers: Content-Type');

require_once '../../api/config.php';

// Start session
session_start();

try {
    // Check if user is logged in
    if (!isset($_SESSION['user_id'])) {
        echo json_encode([
            'success' => false,
            'message' => 'User not logged in'
        ]);
        exit;
    }

    $user_id = $_SESSION['user_id'];
    
    // Initialize portfolio data
    $portfolio = [
        'stats' => [
            'total_achievements' => 0,
            'total_works' => 0,
            'completion_rate' => 0,
            'total_points' => 0
        ],
        'achievements' => [],
        'works' => [],
        'certificates' => []
    ];

    // 1. Get Achievements (based on game progress and e-module completion)
    
    // Achievement: Pemula - Complete first e-module
    $stmt = $conn->prepare("
        SELECT COUNT(*) as count 
        FROM emodule_progress 
        WHERE user_id = ? AND progress_percentage >= 50
    ");
    $stmt->bind_param("i", $user_id);
    $stmt->execute();
    $result = $stmt->get_result();
    $row = $result->fetch_assoc();
    $emodule_progress_count = (int)$row['count'];
    $stmt->close();
    
    // Achievement: Master Aksara - Complete all e-modules
    $stmt = $conn->prepare("
        SELECT COUNT(*) as count 
        FROM emodule_progress 
        WHERE user_id = ? AND progress_percentage = 100
    ");
    $stmt->bind_param("i", $user_id);
    $stmt->execute();
    $result = $stmt->get_result();
    $row = $result->fetch_assoc();
    $completed_modules = (int)$row['count'];
    $stmt->close();
    
    // Achievement: Juara Game - High scores in games
    $stmt = $conn->prepare("
        SELECT COUNT(DISTINCT game_id) as count 
        FROM game_history 
        WHERE user_id = ? AND score >= 80
    ");
    $stmt->bind_param("i", $user_id);
    $stmt->execute();
    $result = $stmt->get_result();
    $row = $result->fetch_assoc();
    $high_score_games = (int)$row['count'];
    $stmt->close();
    
    // Achievement: Konsisten - 7 day streak
    $stmt = $conn->prepare("
        SELECT DISTINCT DATE(played_at) as activity_date
        FROM game_history
        WHERE user_id = ?
        ORDER BY activity_date DESC
        LIMIT 30
    ");
    $stmt->bind_param("i", $user_id);
    $stmt->execute();
    $result = $stmt->get_result();
    
    $dates = [];
    while ($row = $result->fetch_assoc()) {
        $dates[] = $row['activity_date'];
    }
    
    $streak = 0;
    $today = new DateTime();
    $today->setTime(0, 0, 0);
    
    if (!empty($dates)) {
        $lastDate = new DateTime($dates[0]);
        $lastDate->setTime(0, 0, 0);
        
        $diff = $today->diff($lastDate)->days;
        if ($diff <= 1) {
            $streak = 1;
            for ($i = 1; $i < count($dates); $i++) {
                $currentDate = new DateTime($dates[$i]);
                $previousDate = new DateTime($dates[$i-1]);
                $daysDiff = $previousDate->diff($currentDate)->days;
                
                if ($daysDiff == 1) {
                    $streak++;
                } else {
                    break;
                }
            }
        }
    }
    $stmt->close();
    
    // Build achievements array
    $achievements = [
        [
            'id' => 'pemula',
            'icon' => '🎯',
            'title' => 'Pemula',
            'desc' => 'Menyelesaikan materi dasar pertama',
            'progress' => min(100, ($emodule_progress_count > 0 ? 100 : 0)),
            'unlocked' => $emodule_progress_count > 0
        ],
        [
            'id' => 'pembaca',
            'icon' => '📚',
            'title' => 'Pembaca Aktif',
            'desc' => 'Membaca 3 modul pembelajaran',
            'progress' => min(100, round(($emodule_progress_count / 3) * 100)),
            'unlocked' => $emodule_progress_count >= 3
        ],
        [
            'id' => 'master',
            'icon' => '🏆',
            'title' => 'Master Aksara',
            'desc' => 'Menyelesaikan semua modul pembelajaran',
            'progress' => min(100, round(($completed_modules / 6) * 100)),
            'unlocked' => $completed_modules >= 6
        ],
        [
            'id' => 'juara',
            'icon' => '⭐',
            'title' => 'Juara Game',
            'desc' => 'Mendapat skor tinggi di 5 game berbeda',
            'progress' => min(100, round(($high_score_games / 5) * 100)),
            'unlocked' => $high_score_games >= 5
        ],
        [
            'id' => 'konsisten',
            'icon' => '🔥',
            'title' => 'Konsisten',
            'desc' => 'Belajar 7 hari berturut-turut',
            'progress' => min(100, round(($streak / 7) * 100)),
            'unlocked' => $streak >= 7
        ],
        [
            'id' => 'penulis',
            'icon' => '✍️',
            'title' => 'Penulis Handal',
            'desc' => 'Membuat 10 karya tulis',
            'progress' => 0, // Will be updated from works
            'unlocked' => false
        ]
    ];
    
    $portfolio['achievements'] = $achievements;
    
    // 2. Get Works/Karya (from game_history - writing exercises)
    $stmt = $conn->prepare("
        SELECT 
            game_id,
            level,
            score,
            played_at,
            game_data
        FROM game_history
        WHERE user_id = ? 
            AND game_id LIKE '%writing%'
        ORDER BY played_at DESC
        LIMIT 20
    ");
    $stmt->bind_param("i", $user_id);
    $stmt->execute();
    $result = $stmt->get_result();
    
    $works = [];
    while ($row = $result->fetch_assoc()) {
        $works[] = [
            'title' => 'Latihan Menulis Level ' . $row['level'],
            'date' => date('d M Y', strtotime($row['played_at'])),
            'type' => 'Latihan',
            'desc' => 'Skor: ' . $row['score'] . ' - ' . ($row['score'] >= 80 ? 'Excellent!' : ($row['score'] >= 60 ? 'Good!' : 'Keep practicing!')),
            'link' => '#',
            'score' => (int)$row['score']
        ];
    }
    $stmt->close();
    
    // If no writing works, get from completed e-modules as "works"
    if (empty($works)) {
        $stmt = $conn->prepare("
            SELECT 
                emodule_id,
                progress_percentage,
                updated_at
            FROM emodule_progress
            WHERE user_id = ? AND progress_percentage = 100
            ORDER BY updated_at DESC
            LIMIT 10
        ");
        $stmt->bind_param("i", $user_id);
        $stmt->execute();
        $result = $stmt->get_result();
        
        $emodule_names = [
            1 => 'Pengenalan Aksara Sunda',
            2 => 'Menulis Kata Dasar',
            3 => 'Sejarah Aksara Sunda',
            4 => 'Latihan Menulis Lanjutan',
            5 => 'Membaca Kalimat',
            6 => 'Evaluasi Akhir'
        ];
        
        while ($row = $result->fetch_assoc()) {
            $works[] = [
                'title' => $emodule_names[$row['emodule_id']] ?? 'Modul ' . $row['emodule_id'],
                'date' => date('d M Y', strtotime($row['updated_at'])),
                'type' => 'E-Module',
                'desc' => 'Modul pembelajaran yang telah diselesaikan dengan sempurna',
                'link' => 'e-module.html',
                'score' => 100
            ];
        }
        $stmt->close();
    }
    
    $portfolio['works'] = $works;
    
    // Update penulis achievement based on works count
    $works_count = count($works);
    $portfolio['achievements'][5]['progress'] = min(100, round(($works_count / 10) * 100));
    $portfolio['achievements'][5]['unlocked'] = $works_count >= 10;
    
    // 3. Calculate Stats
    $unlocked_achievements = array_filter($achievements, function($a) {
        return $a['unlocked'];
    });
    
    $total_achievements = count($unlocked_achievements);
    $avg_progress = 0;
    
    if (count($achievements) > 0) {
        $total_progress = array_reduce($achievements, function($sum, $a) {
            return $sum + $a['progress'];
        }, 0);
        $avg_progress = round($total_progress / count($achievements));
    }
    
    $portfolio['stats'] = [
        'total_achievements' => $total_achievements,
        'total_works' => $works_count,
        'completion_rate' => $avg_progress,
        'total_points' => $total_achievements * 100
    ];
    
    // 4. Certificates (if completion rate >= 80%)
    if ($avg_progress >= 80) {
        $portfolio['certificates'][] = [
            'title' => 'Sertifikat Kelulusan Aksara Sunda',
            'date' => date('d M Y'),
            'level' => 'Dasar'
        ];
    }
    
    // Return success response
    echo json_encode([
        'success' => true,
        'data' => $portfolio
    ], JSON_NUMERIC_CHECK);

} catch (Exception $e) {
    echo json_encode([
        'success' => false,
        'message' => 'Error: ' . $e->getMessage()
    ]);
}

$conn->close();
?>
