const mysql = require('mysql2');
const dotenv = require('dotenv');

dotenv.config();

const connection = mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'vilaura_shop'
});

const alterTableQuery = `
ALTER TABLE order_items 
ADD COLUMN product_name VARCHAR(255) AFTER product_id;
`;

connection.query(alterTableQuery, (err, results) => {
    if (err) {
        if (err.errno === 1060) {
            console.log('Column already exists, skipping migration.');
        } else {
            console.error('Error migrating order_items table:', err);
            process.exit(1);
        }
    } else {
        console.log('Successfully added product_name to order_items table');
    }
    connection.end();
});
