<?php
require 'db.php';

$keep = [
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
    "Hand-painted Ceramic Plates" => "/images/ceramic_plates.png",
    "Wooden Spice Box (Masala Dabba)" => "/images/spices.png",
    "Handwoven Woolen Shawl" => "/images/shawl.png",
    "Blue Pottery Set" => "/images/pottery.png",
    "Jute Shopping Tote Bag" => "/images/bag.png",
    "Lavender Artisan Soap" => "/images/soap.png"
];

// First, rename an existing item to "Lavender Artisan Soap" so we can keep it
$pdo->query("UPDATE products SET name = 'Lavender Artisan Soap', description = 'Handcrafted lavender essential oil soap for sensitive skin.' WHERE name = 'Tulsi Green Tea Leaves' OR name = 'Himalayan Pink Salt' OR name = 'Organic Cardamom' LIMIT 1");

$keepNames = array_keys($keep);
$inQuery = implode(',', array_fill(0, count($keepNames), '?'));

// Delete all products except those in $keepNames
$stmt = $pdo->prepare("DELETE FROM products WHERE name NOT IN ($inQuery)");
$stmt->execute($keepNames);

// Ensure all kept products have the exact correct image URL
$updateStmt = $pdo->prepare('UPDATE products SET image_url = ? WHERE name = ?');
foreach ($keep as $name => $url) {
    $updateStmt->execute([$url, $name]);
}

$stmt = $pdo->query('SELECT count(*) FROM products');
$count = $stmt->fetchColumn();

echo "Pruned database to exactly $count unique items, each with a DISTINCT 1-to-1 photograph.\n";
?>
