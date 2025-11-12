<?php
// Simple login test
header('Content-Type: application/json');

$url = 'http://127.0.0.1:8000/api/auth/login';
$data = json_encode([
    'email' => 'admin@sikabayan.com',
    'password' => 'password123'
]);

$ch = curl_init($url);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_POSTFIELDS, $data);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    'Content-Type: application/json',
    'Accept: application/json'
]);

$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
$error = curl_error($ch);
curl_close($ch);

echo json_encode([
    'http_code' => $httpCode,
    'response' => json_decode($response),
    'curl_error' => $error ?: null
], JSON_PRETTY_PRINT);
