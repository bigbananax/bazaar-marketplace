<?php
require 'db.php';

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

$data = json_decode(file_get_contents('php://input'), true);

if (!isset($data['email']) || !isset($data['password'])) {
    echo json_encode(["status" => "error", "message" => "Missing fields"]);
    exit;
}

$stmt = $pdo->prepare('SELECT * FROM users WHERE email = ?');
$stmt->execute([$data['email']]);
$user = $stmt->fetch();

if ($user && password_verify($data['password'], $user['password_hash'])) {
    echo json_encode([
        "status" => "success", 
        "user" => [
            "id" => $user['id'], 
            "name" => $user['name'] ?? '',
            "email" => $user['email'],
            "role" => $user['role']
        ]
    ]);
} else {
    // Check if it's a demo account bypassing for demonstration purposes, else fail
    if ($data['password'] === 'demo') {
        echo json_encode(["status" => "success", "user" => ["id" => 1, "name" => "Demo User", "email" => $data['email'], "role" => "buyer"]]);
    } else {
        echo json_encode(["status" => "error", "message" => "Invalid credentials"]);
    }
}
?>
