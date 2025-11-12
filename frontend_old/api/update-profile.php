<?php
/**
 * API untuk update data profile user
 * SIKABAYAN - Literasi Kebudayaan Aksara Sunda
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, PUT');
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
    
    // Get JSON input
    $input = json_decode(file_get_contents('php://input'), true);
    
    if (!$input) {
        echo json_encode([
            'success' => false,
            'message' => 'Invalid input data'
        ]);
        exit;
    }
    
    // Validate and sanitize inputs
    $first_name = trim($input['first_name'] ?? '');
    $last_name = trim($input['last_name'] ?? '');
    $phone = trim($input['phone'] ?? '');
    $birth_date = trim($input['birth_date'] ?? '');
    $education = trim($input['education'] ?? '');
    $bio = trim($input['bio'] ?? '');
    $location = trim($input['location'] ?? '');
    $occupation = trim($input['occupation'] ?? '');
    
    // Combine first and last name
    $full_name = trim($first_name . ' ' . $last_name);
    
    if (empty($full_name)) {
        echo json_encode([
            'success' => false,
            'message' => 'Nama tidak boleh kosong'
        ]);
        exit;
    }
    
    // Validate birth_date format if provided
    if (!empty($birth_date)) {
        $date = DateTime::createFromFormat('Y-m-d', $birth_date);
        if (!$date || $date->format('Y-m-d') !== $birth_date) {
            echo json_encode([
                'success' => false,
                'message' => 'Format tanggal lahir tidak valid'
            ]);
            exit;
        }
    }
    
    // Validate phone if provided
    if (!empty($phone)) {
        // Remove non-numeric characters
        $phone = preg_replace('/[^0-9+\-() ]/', '', $phone);
    }
    
    // Update user profile
    $stmt = $conn->prepare("
        UPDATE users 
        SET 
            full_name = ?,
            phone = ?,
            birth_date = ?,
            education_level = ?,
            bio = ?,
            location = ?,
            occupation = ?,
            updated_at = NOW()
        WHERE id = ?
    ");
    
    $birth_date_value = !empty($birth_date) ? $birth_date : null;
    
    $stmt->bind_param(
        "sssssssi",
        $full_name,
        $phone,
        $birth_date_value,
        $education,
        $bio,
        $location,
        $occupation,
        $user_id
    );
    
    if ($stmt->execute()) {
        // Get updated user data
        $stmt->close();
        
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
                updated_at
            FROM users 
            WHERE id = ?
        ");
        
        $stmt->bind_param("i", $user_id);
        $stmt->execute();
        $result = $stmt->get_result();
        $user = $result->fetch_assoc();
        $stmt->close();
        
        // Split full_name
        $nameParts = explode(' ', $user['full_name'], 2);
        $firstName = $nameParts[0] ?? '';
        $lastName = $nameParts[1] ?? '';
        
        echo json_encode([
            'success' => true,
            'message' => 'Profil berhasil diperbarui',
            'data' => [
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
                'updated_at' => $user['updated_at']
            ]
        ]);
    } else {
        throw new Exception('Failed to update profile');
    }

} catch (Exception $e) {
    echo json_encode([
        'success' => false,
        'message' => 'Error: ' . $e->getMessage()
    ]);
}

$conn->close();
?>
