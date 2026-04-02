<?php
require 'db.php';

// Check if we have at least one shop, if not, create one
$stmt = $pdo->query('SELECT id FROM shops LIMIT 1');
$shop = $stmt->fetch();
if (!$shop) {
    // Create dummy user and shop
    $pdo->query("INSERT INTO users (name, email, password_hash, role) VALUES ('Dummy Vendor', 'dummy@vendor.com', 'hash', 'vendor')");
    $userId = $pdo->lastInsertId();
    $pdo->query("INSERT INTO shops (user_id, name, description, category, city, state) VALUES ($userId, 'The Great Bazaar Shop', 'Lots of items', 'mixed', 'Delhi', 'Delhi')");
    $shopId = $pdo->lastInsertId();
} else {
    $shopId = $shop['id'];
}

$items = [
    ["Handwoven Woolen Shawl", "1499.00", "Handwoven"],
    ["Organic Turmeric Powder", "250.00", "Turmeric"],
    ["Bamboo Crafted Lamp", "899.00", "Bamboo+Lamp"],
    ["Clay Terracotta Pots (Set of 3)", "450.00", "Terracotta+Pots"],
    ["Kashmiri Saffron 1g", "350.00", "Saffron"],
    ["Handmade Neem Soap", "150.00", "Neem+Soap"],
    ["Copper Water Bottle 1L", "950.00", "Copper+Bottle"],
    ["Warli Art Canvas Painting", "1200.00", "Warli+Art"],
    ["Cold Pressed Coconut Oil", "399.00", "Coconut+Oil"],
    ["Wooden Carved Coasters", "300.00", "Wooden+Coasters"],
    ["Pure Pashmina Scarf", "2500.00", "Pashmina+Scarf"],
    ["Spicy Mango Pickle", "199.00", "Mango+Pickle"],
    ["Ayurvedic Hair Oil", "299.00", "Hair+Oil"],
    ["Jute Shopping Tote Bag", "350.00", "Jute+Bag"],
    ["Hand-painted Ceramic Plates", "750.00", "Ceramic+Plates"],
    ["Organic Cardamom", "450.00", "Cardamom"],
    ["Macrame Wall Hanging", "650.00", "Macrame"],
    ["Madhubani Silk Saree", "5500.00", "Silk+Saree"],
    ["Hand Block Printed Bedsheet", "1100.00", "Printed+Bedsheet"],
    ["Himalayan Pink Salt", "180.00", "Pink+Salt"],
    ["Wooden Spice Box (Masala Dabba)", "850.00", "Spice+Box"],
    ["Khadi Cotton Kurta", "799.00", "Khadi+Kurta"],
    ["Bronze Puja Thali Set", "1250.00", "Puja+Thali"],
    ["Tulsi Green Tea Leaves", "220.00", "Green+Tea"],
    ["Handmade Leather Mojari", "950.00", "Leather+Mojari"],
    ["Brass Antique Bell", "450.00", "Brass+Bell"]
];

$stmt = $pdo->prepare('INSERT INTO products (shop_id, name, price, image_url, description) VALUES (?, ?, ?, ?, ?)');

$count = 0;
foreach ($items as $index => $item) {
    $name = $item[0];
    $price = $item[1];
    // Generate a placeholder image URL using placehold.co
    $colorBg = dechex(rand(0xdddddd, 0xffffff));
    $colorText = "333333";
    $imgUrl = "https://placehold.co/400x300/$colorBg/$colorText?text=" . $item[2];
    $desc = "Authentic $name directly from the artisan.";
    
    $stmt->execute([$shopId, $name, $price, $imgUrl, $desc]);
    $count++;
}

echo "Successfully seeded $count products into shop ID $shopId.\n";
?>
