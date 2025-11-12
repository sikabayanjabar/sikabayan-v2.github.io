<?php
/**
 * API untuk mendapatkan data profile user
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
    
    // Get user profile data
    $stmt = $conn->prepare("
        SELECT 
            id,
            username,
            email,
            full_name,
            phone,
            birth_date,
            education_level,
            bio,
            location,
            occupation,
            avatar,
            created_at,
            updated_at
        FROM users 
        WHERE id = ?
    ");
    
    $stmt->bind_param("i", $user_id);
    $stmt->execute();
    $result = $stmt->get_result();
    
    if ($result->num_rows === 0) {
        echo json_encode([
            'success' => false,
            'message' => 'User not found'
        ]);
        exit;
    }
    
    $user = $result->fetch_assoc();
    $stmt->close();
    
    // Split full_name into firstName and lastName
    $nameParts = explode(' ', $user['full_name'], 2);
    $firstName = $nameParts[0] ?? '';
    $lastName = $nameParts[1] ?? '';
    
    // Get user statistics
    $stats = [
        'total_lessons' => 0,
        'study_hours' => 0,
        'achievements' => 0,
        'streak_days' => 0
    ];
    
    // Get completed lessons
    $stmt = $conn->prepare("
        SELECT COUNT(DISTINCT emodule_id) as count
        FROM emodule_progress
        WHERE user_id = ? AND progress_percentage = 100
    ");
    $stmt->bind_param("i", $user_id);
    $stmt->execute();
    $result = $stmt->get_result();
    $row = $result->fetch_assoc();
    $stats['total_lessons'] = (int)$row['count'];
    $stmt->close();
    
    // Get study hours (from game sessions)
    $stmt = $conn->prepare("
        SELECT COUNT(*) as count
        FROM game_history
        WHERE user_id = ?
    ");
    $stmt->bind_param("i", $user_id);
    $stmt->execute();
    $result = $stmt->get_result();
    $row = $result->fetch_assoc();
    $game_sessions = (int)$row['count'];
    $stats['study_hours'] = max(0, (int)round($game_sessions * 7 / 60));
    $stmt->close();
    
    // Get achievements
    $stmt = $conn->prepare("
        SELECT COUNT(DISTINCT game_id) as count
        FROM game_history
        WHERE user_id = ? AND score >= 70
    ");
    $stmt->bind_param("i", $user_id);
    $stmt->execute();
    $result = $stmt->get_result();
    $row = $result->fetch_assoc();
    $stats['achievements'] = (int)$row['count'];
    $stmt->close();
    
    // Get streak days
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
    $stats['streak_days'] = max(0, (int)$streak);
    $stmt->close();
    
    // Prepare response
    $profileData = [
        'id' => (int)$user['id'],
        'username' => $user['username'],
        'email' => $user['email'],
        'full_name' => $user['full_name'],
        'first_name' => $firstName,
        'last_name' => $lastName,
        'phone' => $user['phone'] ?? '',
        'birth_date' => $user['birth_date'] ?? '',
        'education' => $user['education_level'] ?? '',
        'bio' => $user['bio'] ?? '',
        'location' => $user['location'] ?? '',
        'occupation' => $user['occupation'] ?? '',
        'avatar' => $user['avatar'] ?? '',
        'created_at' => $user['created_at'],
        'updated_at' => $user['updated_at'],
        'stats' => $stats
    ];
    
    echo json_encode([
        'success' => true,
        'data' => $profileData
    ]);

} catch (Exception $e) {
    echo json_encode([
        'success' => false,
        'message' => 'Error: ' . $e->getMessage()
    ]);
}

$conn->close();
?>
