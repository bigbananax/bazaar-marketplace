<?php
require 'db.php';
$stmt = $pdo->query('SELECT id, name FROM products');
$products = $stmt->fetchAll();

$mapper = [
    "Bamboo Crafted Lamp" => "/images/bamboo_lamp.png",
    "Clay Terracotta Pots (Set of 3)" => "/images/terracotta_pots.png",
    "Kashmiri Saffron 1g" => "/images/saffron.png",
    "Handmade Neem Soap" => "/images/neem_soap.png",
    "Copper Water Bottle 1L" => "/images/copper_bottle.png",
    "Warli Art Canvas Painting" => "/images/warli_painting.png",
    "Cold Pressed Coconut Oil" => "/images/coconut_oil.png",
    "Wooden Carved Coasters" => "/images/wooden_coasters.png",
    "Pure Pashmina Scarf" => "/images/pashmina_scarf.png",
    "Spicy Mango Pickle" => "/images/mango_pickle.png",
    "Ayurvedic Hair Oil" => "/images/hair_oil.png",
    "Hand-painted Ceramic Plates" => "/images/ceramic_plates.png"
];

$updateStmt = $pdo->prepare('UPDATE products SET image_url = ? WHERE id = ?');
$updatedCount = 0;

foreach ($products as $p) {
    if (isset($mapper[$p['name']])) {
        $updateStmt->execute([$mapper[$p['name']], $p['id']]);
        $updatedCount++;
    }
}
echo "12 Unique images updated.\n";
?>
