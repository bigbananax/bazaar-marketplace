<?php
require 'db.php';

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

$data = json_decode(file_get_contents('php://input'), true);

if (!isset($data['shopName']) || !isset($data['category']) || !isset($data['city']) || !isset($data['state'])) {
    echo json_encode(["status" => "error", "message" => "Missing required fields"]);
    exit;
}

// For demo purposes, we will try to get a user ID, or create a dummy user to link the shop to.
$email = "demo" . time() . "@vendor.com";
$password_hash = password_hash("demo", PASSWORD_DEFAULT);

$stmtUser = $pdo->prepare('INSERT INTO users (email, password_hash, role) VALUES (?, ?, ?)');
$stmtUser->execute([$email, $password_hash, 'vendor']);
$userId = $pdo->lastInsertId();

$stmt = $pdo->prepare('INSERT INTO shops (user_id, name, description, category, icon, city, state, gst_number) VALUES (?, ?, ?, ?, ?, ?, ?, ?)');
$success = $stmt->execute([
    $userId,
    $data['shopName'],
    $data['shopDescription'] ?? '',
    $data['category'],
    $data['shopIcon'] ?? 'pottery',
    $data['city'],
    $data['state'],
    $data['gstNumber'] ?? ''
]);

if ($success) {
    echo json_encode(["status" => "success", "message" => "Shop created successfully"]);
} else {
    echo json_encode(["status" => "error", "message" => "Failed to create shop"]);
}
?>
