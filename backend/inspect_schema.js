const mysql = require('mysql2');
const dotenv = require('dotenv');
const fs = require('fs');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '.env') });

const connection = mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'vilaura_shop'
});

connection.query('DESCRIBE orders', (err, results) => {
    if (err) {
        console.error('Error describing orders:', err);
        fs.writeFileSync(path.join(__dirname, 'schema_dump.txt'), 'Error: ' + err.message);
        process.exit(1);
    }
    console.log('Orders Columns:', JSON.stringify(results, null, 2));
    fs.appendFileSync(path.join(__dirname, 'schema_dump.txt'), '\nOrders Columns: ' + JSON.stringify(results, null, 2));
    connection.end();
});
