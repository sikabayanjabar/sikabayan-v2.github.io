<?php
/**
 * API untuk upload avatar user
 * SIKABAYAN - Literasi Kebudayaan Aksara Sunda
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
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
    
    // Check if file was uploaded
    if (!isset($_FILES['avatar']) || $_FILES['avatar']['error'] !== UPLOAD_ERR_OK) {
        echo json_encode([
            'success' => false,
            'message' => 'No file uploaded or upload error'
        ]);
        exit;
    }
    
    $file = $_FILES['avatar'];
    
    // Validate file type
    $allowed_types = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
    $file_type = mime_content_type($file['tmp_name']);
    
    if (!in_array($file_type, $allowed_types)) {
        echo json_encode([
            'success' => false,
            'message' => 'Invalid file type. Only JPG, PNG, GIF, and WEBP are allowed'
        ]);
        exit;
    }
    
    // Validate file size (max 5MB)
    $max_size = 5 * 1024 * 1024; // 5MB
    if ($file['size'] > $max_size) {
        echo json_encode([
            'success' => false,
            'message' => 'File size too large. Maximum size is 5MB'
        ]);
        exit;
    }
    
    // Create upload directory if not exists
    $upload_dir = '../../uploads/avatars/';
    if (!is_dir($upload_dir)) {
        mkdir($upload_dir, 0755, true);
    }
    
    // Generate unique filename
    $extension = pathinfo($file['name'], PATHINFO_EXTENSION);
    $filename = 'avatar_' . $user_id . '_' . time() . '.' . $extension;
    $filepath = $upload_dir . $filename;
    
    // Move uploaded file
    if (move_uploaded_file($file['tmp_name'], $filepath)) {
        // Get old avatar to delete
        $stmt = $conn->prepare("SELECT avatar FROM users WHERE id = ?");
        $stmt->bind_param("i", $user_id);
        $stmt->execute();
        $result = $stmt->get_result();
        $user = $result->fetch_assoc();
        $old_avatar = $user['avatar'] ?? '';
        $stmt->close();
        
        // Delete old avatar if exists
        if (!empty($old_avatar) && file_exists('../../' . $old_avatar)) {
            unlink('../../' . $old_avatar);
        }
        
        // Update database with new avatar path
        $avatar_path = 'uploads/avatars/' . $filename;
        $stmt = $conn->prepare("UPDATE users SET avatar = ?, updated_at = NOW() WHERE id = ?");
        $stmt->bind_param("si", $avatar_path, $user_id);
        
        if ($stmt->execute()) {
            $stmt->close();
            
            echo json_encode([
                'success' => true,
                'message' => 'Avatar berhasil diupload',
                'data' => [
                    'avatar' => $avatar_path,
                    'avatar_url' => '/' . $avatar_path
                ]
            ]);
        } else {
            // Delete uploaded file if database update fails
            unlink($filepath);
            throw new Exception('Failed to update database');
        }
    } else {
        throw new Exception('Failed to move uploaded file');
    }

} catch (Exception $e) {
    echo json_encode([
        'success' => false,
        'message' => 'Error: ' . $e->getMessage()
    ]);
}

$conn->close();
?>
