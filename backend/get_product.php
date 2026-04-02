<?php
require 'db.php';

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

$id = $_GET['id'] ?? null;

if (!$id) {
    echo json_encode(["status" => "error", "message" => "Product ID is required"]);
    exit;
}

$stmt = $pdo->prepare('
    SELECT p.id, p.name, p.price, p.image_url, p.description, s.name as shop_name, s.city, s.state 
    FROM products p 
    JOIN shops s ON p.shop_id = s.id
    WHERE p.id = ?
');
$stmt->execute([$id]);

$product = $stmt->fetch();

if ($product) {
    echo json_encode(["status" => "success", "product" => $product]);
} else {
    echo json_encode(["status" => "error", "message" => "Product not found"]);
}
?>
