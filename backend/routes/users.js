const express = require('express');
const router = express.Router();
const db = require('../db');

// Signup Route
router.post('/signup', async (req, res) => {
    const { email, password, firstName, lastName } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required' });
    }

    try {
        // Check if user exists
        const [existingUsers] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);

        if (existingUsers.length > 0) {
            return res.status(400).json({ message: 'User already exists' });
        }

        // Insert new user
        // NOTE: In production, password MUST be hashed (e.g., using bcrypt)
        const [result] = await db.execute(
            'INSERT INTO users (email, password, first_name, last_name) VALUES (?, ?, ?, ?)',
            [email, password, firstName, lastName]
        );

        const newUser = {
            id: result.insertId,
            email,
            firstName,
            lastName
        };

        res.status(201).json({ message: 'User created successfully', user: newUser });
    } catch (error) {
        const fs = require('fs');
        const path = require('path');
        fs.writeFileSync(path.join(__dirname, '../signup_error.txt'), error.message + '\n' + error.stack);
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Login Route
router.post('/login', async (req, res) => {
    const { email: rawEmail, password: rawPassword } = req.body;
    const email = rawEmail ? rawEmail.trim() : '';
    const password = rawPassword ? rawPassword.trim() : '';

    console.log(`Login attempt: email="${email}", password="${password}"`);

    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required' });
    }

    try {
        // Special Admin Login Check
        const lowerEmail = email.toLowerCase();
        if (lowerEmail === 'akshar2109@gmail.com' && password === '2111') {
            console.log('Admin login detected');
            return res.json({
                message: 'Login successful',
                user: {
                    id: 'admin',
                    email: 'akshar2109@gmail.com',
                    firstName: 'Admin',
                    lastName: 'Akshar',
                    role: 'admin'
                }
            });
        }
        console.log('Not an admin login, checking database...');

        // Find user
        const [users] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);

        if (users.length === 0) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        const user = users[0];

        // Verify password (plain text check for now per instructions)
        if (user.password !== password) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        // Return user info (excluding password)
        const userInfo = {
            id: user.id,
            email: user.email,
            firstName: user.first_name,
            lastName: user.last_name
        };

        res.json({ message: 'Login successful', user: userInfo });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
