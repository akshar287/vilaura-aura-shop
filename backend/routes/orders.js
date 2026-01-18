const express = require('express');
const router = express.Router();
const db = require('../db');

// Create Order Route
router.post('/', async (req, res) => {
    const { user_id, guest_email, total_amount, items, payment_method, shipping_address } = req.body;

    if (!total_amount || !items || items.length === 0) {
        return res.status(400).json({ message: 'Invalid order data' });
    }

    const connection = await db.getConnection();

    try {
        await connection.beginTransaction();

        // Insert Order
        // Determine if user_id is a number (local DB user) or string (Clerk/Email)
        let resolved_user_id = null;
        let resolved_guest_email = guest_email;

        if (typeof user_id === 'number' || (typeof user_id === 'string' && !isNaN(user_id))) {
            resolved_user_id = parseInt(user_id);
        } else if (typeof user_id === 'string') {
            // If it's a string and not a number, it's likely a Clerk ID or Email
            if (!resolved_guest_email) {
                resolved_guest_email = user_id;
            }
        }

        const [orderResult] = await connection.execute(
            'INSERT INTO orders (user_id, guest_email, total_amount, payment_method, shipping_address, status) VALUES (?, ?, ?, ?, ?, ?)',
            [
                resolved_user_id,
                resolved_guest_email,
                total_amount,
                payment_method,
                JSON.stringify(shipping_address),
                'paid'
            ]
        );

        const orderId = orderResult.insertId;

        // Insert Order Items
        for (const item of items) {
            await connection.execute(
                'INSERT INTO order_items (order_id, product_id, product_name, quantity, price) VALUES (?, ?, ?, ?, ?)',
                [orderId, item.product_id || item.id, item.name || item.product_name, item.quantity, item.price]
            );
        }

        await connection.commit();

        res.status(201).json({
            success: true,
            message: 'Order created',
            order_number: orderId
        });
    } catch (error) {
        await connection.rollback();
        console.error(error);
        res.status(500).json({ message: 'Order creation failed' });
    } finally {
        connection.release();
    }
});

// Get all orders (Admin)
router.get('/', async (req, res) => {
    try {
        const [orders] = await db.execute('SELECT * FROM orders ORDER BY created_at DESC');

        // Fetch items for each order
        for (let order of orders) {
            const [items] = await db.execute('SELECT * FROM order_items WHERE order_id = ?', [order.id]);
            order.items = items;
        }

        res.json(orders);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Failed to fetch orders' });
    }
});

module.exports = router;
