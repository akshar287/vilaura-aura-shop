const mysql = require('mysql2/promise');
const dotenv = require('dotenv');

dotenv.config();

const dbConfig = {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'vilaura_shop',
    multipleStatements: true
};

async function initializeDatabase() {
    let connection;
    try {
        console.log('Connecting to database...');
        connection = await mysql.createConnection(dbConfig);

        const createTablesQuery = `
        CREATE TABLE IF NOT EXISTS users (
            id INT AUTO_INCREMENT PRIMARY KEY,
            email VARCHAR(191) UNIQUE NOT NULL,
            password VARCHAR(255) NOT NULL,
            first_name VARCHAR(100),
            last_name VARCHAR(100),
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );

        CREATE TABLE IF NOT EXISTS products (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            price DECIMAL(10, 2) NOT NULL,
            image VARCHAR(255),
            description TEXT,
            category VARCHAR(100),
            is_active BOOLEAN DEFAULT TRUE,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );

        CREATE TABLE IF NOT EXISTS orders (
            id INT AUTO_INCREMENT PRIMARY KEY,
            user_id INT NULL,
            guest_email VARCHAR(191),
            total_amount DECIMAL(10, 2) NOT NULL,
            payment_method VARCHAR(50),
            shipping_address JSON,
            status VARCHAR(50) DEFAULT 'pending',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );

        CREATE TABLE IF NOT EXISTS order_items (
            id INT AUTO_INCREMENT PRIMARY KEY,
            order_id INT NOT NULL,
            product_id INT NOT NULL,
            product_name VARCHAR(255),
            quantity INT NOT NULL,
            price DECIMAL(10, 2) NOT NULL,
            FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
        );
        `;

        await connection.query(createTablesQuery);
        console.log('Tables verified/created successfully');

        // Seed initial products if empty
        const [rows] = await connection.query('SELECT COUNT(*) as count FROM products');
        if (rows[0].count === 0) {
            const seedProducts = [
                ['CAFFÉSKIN', 50.00, '/lovable-uploads/a470358d-bb23-48cf-a954-95f37d24b288.png', 'Energizing coffee-infused herbal soap that exfoliates and revitalizes your skin with natural caffeine.', 'Herbal Soap'],
                ['LIMDA LEAF', 40.00, '/lovable-uploads/c7e1058d-8c4d-472d-83a4-c54be24bc175.png', 'Refreshing mint and herbal blend that cleanses deeply while providing a cooling sensation.', 'Herbal Soap'],
                ['GOLDEN GLOW', 50.00, '/lovable-uploads/728515e7-8052-4f9d-8823-fab8ceceaee9.png', 'Luxurious turmeric and honey infusion for radiant, glowing skin with natural brightening properties.', 'Herbal Soap'],
                ['KESUDA SOAP', 40.00, '/lovable-uploads/3a5b3e62-ac14-4900-905d-4ca03f4d7a1e.png', 'Gentle glycerine-based soap perfect for sensitive skin, providing deep moisture and care.', 'Glycerine Soap'],
                ['KAPOOR COOL', 40.00, '/lovable-uploads/cdc16f79-2a11-4850-9d70-df631954c1ac.png', 'Cooling camphor-infused soap that soothes and refreshes, perfect for hot weather relief.', 'Herbal Soap']
            ];

            await connection.query(
                'INSERT INTO products (name, price, image, description, category) VALUES ?',
                [seedProducts]
            );
            console.log('Seeded initial products');
        }

    } catch (err) {
        console.error('Error initializing database:', err);
    } finally {
        if (connection) {
            await connection.end();
        }
    }
}

initializeDatabase();
