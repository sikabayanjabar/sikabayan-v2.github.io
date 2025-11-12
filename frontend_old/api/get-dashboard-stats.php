<?php
/**
 * API untuk mendapatkan statistik dashboard user
 * SIKABAYAN - Literasi Kebudayaan Aksara Sunda
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET');
header('Access-Control-Allow-Headers: Content-Type');

require_once '../../api/config.php';

// Start session untuk mendapatkan user_id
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
    
    // Initialize stats with guaranteed integer values
    $stats = [
        'completed_lessons' => 0,
        'study_time' => 0,
        'achievements' => 0,
        'streak_days' => 0,
        'progress_items' => [],
        'recent_activities' => []
    ];

    // 1. Get Completed E-Modules (Materi Selesai)
    $stmt = $conn->prepare("
        SELECT COUNT(DISTINCT emodule_id) as completed_count
        FROM emodule_progress
        WHERE user_id = ? AND progress_percentage = 100
    ");
    $stmt->bind_param("i", $user_id);
    $stmt->execute();
    $result = $stmt->get_result();
    $row = $result->fetch_assoc();
    $stats['completed_lessons'] = isset($row['completed_count']) ? max(0, (int)$row['completed_count']) : 0;
    $stmt->close();

    // 2. Calculate Study Time (from game_history)
    $stmt = $conn->prepare("
        SELECT COUNT(*) as game_count
        FROM game_history
        WHERE user_id = ?
    ");
    $stmt->bind_param("i", $user_id);
    $stmt->execute();
    $result = $stmt->get_result();
    $row = $result->fetch_assoc();
    $game_sessions = isset($row['game_count']) ? (int)$row['game_count'] : 0;
    // Estimate: each session = 7 minutes average, convert to hours
    $stats['study_time'] = max(0, (int)round($game_sessions * 7 / 60));
    $stmt->close();

    // 3. Get Achievements (unique games completed with high score)
    $stmt = $conn->prepare("
        SELECT COUNT(DISTINCT game_id) as achievements_count
        FROM game_history
        WHERE user_id = ? AND score >= 70
    ");
    $stmt->bind_param("i", $user_id);
    $stmt->execute();
    $result = $stmt->get_result();
    $row = $result->fetch_assoc();
    $stats['achievements'] = isset($row['achievements_count']) ? max(0, (int)$row['achievements_count']) : 0;
    $stmt->close();

    // 4. Calculate Streak Days (consecutive days with activity)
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
    
    // Calculate streak
    $streak = 0;
    $today = new DateTime();
    $today->setTime(0, 0, 0);
    
    if (!empty($dates)) {
        $lastDate = new DateTime($dates[0]);
        $lastDate->setTime(0, 0, 0);
        
        // Check if last activity was today or yesterday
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
    $stats['streak_days'] = max(0, (int)$streak);
    $stmt->close();

    // 5. Get Progress Items (E-Module progress by category)
    $progress_categories = [
        ['name' => 'Materi Dasar Aksara Sunda', 'emodule_ids' => [1, 2]],
        ['name' => 'Sejarah Aksara Sunda', 'emodule_ids' => [3]],
        ['name' => 'Latihan Menulis', 'emodule_ids' => [4, 5]],
        ['name' => 'Quiz dan Evaluasi', 'emodule_ids' => [6]]
    ];

    foreach ($progress_categories as $category) {
        $ids = implode(',', $category['emodule_ids']);
        $stmt = $conn->prepare("
            SELECT AVG(progress_percentage) as avg_progress
            FROM emodule_progress
            WHERE user_id = ? AND emodule_id IN ($ids)
        ");
        $stmt->bind_param("i", $user_id);
        $stmt->execute();
        $result = $stmt->get_result();
        $row = $result->fetch_assoc();
        
        $progress = isset($row['avg_progress']) && $row['avg_progress'] !== null 
            ? max(0, min(100, (int)round($row['avg_progress']))) 
            : 0;
        
        $stats['progress_items'][] = [
            'title' => $category['name'],
            'percentage' => (int)$progress
        ];
        $stmt->close();
    }

    // 6. Get Recent Activities (last 4 activities)
    $activities = [];
    
    // Get recent e-module completions
    $stmt = $conn->prepare("
        SELECT 'emodule' as type, emodule_id, updated_at, progress_percentage
        FROM emodule_progress
        WHERE user_id = ?
        ORDER BY updated_at DESC
        LIMIT 2
    ");
    $stmt->bind_param("i", $user_id);
    $stmt->execute();
    $result = $stmt->get_result();
    while ($row = $result->fetch_assoc()) {
        $emodule_names = [
            1 => 'Materi Dasar Bab 1',
            2 => 'Materi Dasar Bab 2',
            3 => 'Sejarah Aksara Sunda',
            4 => 'Latihan Menulis Level 1',
            5 => 'Latihan Menulis Level 2',
            6 => 'Quiz dan Evaluasi'
        ];
        
        $title = $row['progress_percentage'] == 100 
            ? "Menyelesaikan " . ($emodule_names[$row['emodule_id']] ?? "Materi")
            : "Membaca " . ($emodule_names[$row['emodule_id']] ?? "Materi");
            
        $activities[] = [
            'type' => 'emodule',
            'icon' => $row['progress_percentage'] == 100 ? 'check' : 'book-open',
            'title' => $title,
            'time' => $row['updated_at']
        ];
    }
    $stmt->close();
    
    // Get recent game sessions
    $stmt = $conn->prepare("
        SELECT game_id, level, score, played_at
        FROM game_history
        WHERE user_id = ?
        ORDER BY played_at DESC
        LIMIT 2
    ");
    $stmt->bind_param("i", $user_id);
    $stmt->execute();
    $result = $stmt->get_result();
    while ($row = $result->fetch_assoc()) {
        $game_names = [
            'word-match' => 'Tebak Kata',
            'memory-game' => 'Memory Game',
            'quiz' => 'Quiz',
            'writing-practice' => 'Latihan Menulis'
        ];
        
        $icon = $row['score'] >= 80 ? 'star' : 'edit';
        $title = ($game_names[$row['game_id']] ?? 'Game') . " Level " . $row['level'];
        if ($row['score'] >= 80) {
            $title = "Mendapat Skor Tinggi - " . $title;
        }
        
        $activities[] = [
            'type' => 'game',
            'icon' => $icon,
            'title' => $title,
            'time' => $row['played_at']
        ];
    }
    $stmt->close();
    
    // Sort activities by time and limit to 4
    usort($activities, function($a, $b) {
        return strtotime($b['time']) - strtotime($a['time']);
    });
    $activities = array_slice($activities, 0, 4);
    
    // Format time to "X jam/hari yang lalu"
    foreach ($activities as &$activity) {
        $activity['time'] = formatTimeAgo($activity['time']);
    }
    
    $stats['recent_activities'] = $activities;

    // Ensure all numeric values are integers
    $stats['completed_lessons'] = (int)$stats['completed_lessons'];
    $stats['study_time'] = (int)$stats['study_time'];
    $stats['achievements'] = (int)$stats['achievements'];
    $stats['streak_days'] = (int)$stats['streak_days'];

    // Return success response
    echo json_encode([
        'success' => true,
        'data' => $stats
    ], JSON_NUMERIC_CHECK);

} catch (Exception $e) {
    echo json_encode([
        'success' => false,
        'message' => 'Error: ' . $e->getMessage()
    ]);
}

$conn->close();

/**
 * Format timestamp to relative time
 */
function formatTimeAgo($timestamp) {
    $time = strtotime($timestamp);
    $diff = time() - $time;
    
    if ($diff < 60) {
        return 'Baru saja';
    } elseif ($diff < 3600) {
        $minutes = floor($diff / 60);
        return $minutes . ' menit yang lalu';
    } elseif ($diff < 86400) {
        $hours = floor($diff / 3600);
        return $hours . ' jam yang lalu';
    } elseif ($diff < 604800) {
        $days = floor($diff / 86400);
        return $days . ' hari yang lalu';
    } else {
        $weeks = floor($diff / 604800);
        return $weeks . ' minggu yang lalu';
    }
}
?>
