<?php
require 'db.php';
$stmt = $pdo->query('SELECT id, name FROM products');
$products = $stmt->fetchAll();

// Mapping logic
$mapper = [
    "Handwoven Woolen Shawl" => "/images/shawl.png",
    "Organic Turmeric Powder" => "/images/spices.png",
    "Bamboo Crafted Lamp" => "/images/bag.png",
    "Clay Terracotta Pots (Set of 3)" => "/images/pottery.png",
    "Kashmiri Saffron 1g" => "/images/spices.png",
    "Handmade Neem Soap" => "/images/soap.png",
    "Copper Water Bottle 1L" => "/images/pottery.png",
    "Warli Art Canvas Painting" => "/images/pottery.png",
    "Cold Pressed Coconut Oil" => "/images/soap.png",
    "Wooden Carved Coasters" => "/images/pottery.png",
    "Pure Pashmina Scarf" => "/images/shawl.png",
    "Spicy Mango Pickle" => "/images/spices.png",
    "Ayurvedic Hair Oil" => "/images/soap.png",
    "Jute Shopping Tote Bag" => "/images/bag.png",
    "Hand-painted Ceramic Plates" => "/images/pottery.png",
    "Organic Cardamom" => "/images/spices.png",
    "Macrame Wall Hanging" => "/images/shawl.png",
    "Madhubani Silk Saree" => "/images/shawl.png",
    "Hand Block Printed Bedsheet" => "/images/shawl.png",
    "Himalayan Pink Salt" => "/images/spices.png",
    "Wooden Spice Box (Masala Dabba)" => "/images/spices.png",
    "Khadi Cotton Kurta" => "/images/shawl.png",
    "Bronze Puja Thali Set" => "/images/pottery.png",
    "Tulsi Green Tea Leaves" => "/images/soap.png",
    "Handmade Leather Mojari" => "/images/bag.png",
    "Brass Antique Bell" => "/images/pottery.png",
    
    // Original 4
    "Kanchipuram Silk" => "/images/shawl.png",
    "Blue Pottery Set" => "/images/pottery.png",
    "Kerala Masalas" => "/images/spices.png",
    "Block Print Dupatta" => "/images/shawl.png"
];

$updateStmt = $pdo->prepare('UPDATE products SET image_url = ? WHERE id = ?');
$updatedCount = 0;

foreach ($products as $p) {
    if (isset($mapper[$p['name']])) {
        $updateStmt->execute([$mapper[$p['name']], $p['id']]);
        $updatedCount++;
    } else {
        // Fallback guess based on substring
        $n = strtolower($p['name']);
        if (strpos($n, 'spice') !== false || strpos($n, 'masala') !== false) {
             $updateStmt->execute(['/images/spices.png', $p['id']]);
        } else if (strpos($n, 'shawl') !== false || strpos($n, 'silk') !== false || strpos($n, 'cotton') !== false) {
             $updateStmt->execute(['/images/shawl.png', $p['id']]);
        } else {
             $updateStmt->execute(['/images/pottery.png', $p['id']]); // Default fallback
        }
        $updatedCount++;
    }
}
echo "Images fixed and neatly assigned for $updatedCount products.\n";
?>
