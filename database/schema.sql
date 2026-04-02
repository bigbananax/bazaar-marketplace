CREATE DATABASE IF NOT EXISTS bazaar;
USE bazaar;

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255),
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('buyer', 'vendor') DEFAULT 'buyer',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS shops (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    category VARCHAR(100) NOT NULL,
    icon VARCHAR(50),
    city VARCHAR(100) NOT NULL,
    state VARCHAR(100) NOT NULL,
    gst_number VARCHAR(15),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    shop_id INT NOT NULL,
    name VARCHAR(255) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    image_url VARCHAR(255),
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (shop_id) REFERENCES shops(id) ON DELETE CASCADE
);

-- Insert dummy products
INSERT INTO users (email, password_hash, role) VALUES ('priya@bazaar.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'vendor');
SET @user_id = LAST_INSERT_ID();
INSERT INTO shops (user_id, name, description, category, icon, city, state) VALUES (@user_id, 'Priya''s Handlooms', 'Authentic handwoven fabrics', 'handmade', 'pottery', 'Jaipur', 'Rajasthan');
SET @shop_id = LAST_INSERT_ID();
INSERT INTO products (shop_id, name, price, image_url) VALUES 
(@shop_id, 'Kanchipuram Silk', 4500.00, 'kanchi.jpg'),
(@shop_id, 'Blue Pottery Set', 1200.00, 'pottery.jpg'),
(@shop_id, 'Kerala Masalas', 650.00, 'masalas.jpg'),
(@shop_id, 'Block Print Dupatta', 650.00, 'dupatta.jpg');
