<?php
require 'db.php';

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

$stmt = $pdo->query('
    SELECT p.id, p.name, p.price, p.image_url, s.name as shop_name 
    FROM products p 
    JOIN shops s ON p.shop_id = s.id
');

$products = $stmt->fetchAll();

echo json_encode(["status" => "success", "products" => $products]);
?>
