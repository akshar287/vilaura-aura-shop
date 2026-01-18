const express = require('express');
const router = express.Router();
const db = require('../db');
const multer = require('multer');
const path = require('path');

// Multer configuration for image uploads
const uploadDir = path.join(__dirname, '../uploads');
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({
    storage: storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
    fileFilter: (req, file, cb) => {
        const filetypes = /jpeg|jpg|png|webp|gif/;
        const mimetype = filetypes.test(file.mimetype);
        const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
        if (mimetype && extname) {
            return cb(null, true);
        }
        cb(new Error('Only images (jpeg, jpg, png, webp, gif) are allowed'));
    }
});

// Get all products
router.get('/', async (req, res) => {
    try {
        const [rows] = await db.execute('SELECT * FROM products ORDER BY created_at DESC');
        res.json(rows);
    } catch (error) {
        console.error('Error fetching products:', error);
        res.status(500).json({ message: 'Failed to fetch products' });
    }
});

// Add a new product with image upload
router.post('/', upload.any(), async (req, res) => {
    try {
        console.log('--- Product Addition Attempt ---');
        console.log('Body:', req.body);
        console.log('Files:', req.files ? req.files.length : 0);

        const { name, price, description, category, image } = req.body;

        // Find the image file if it exists
        const imageFile = req.files ? req.files.find(f => f.fieldname === 'imageFile') : null;
        const imagePath = imageFile ? `/uploads/${imageFile.filename}` : (image || '');

        if (!name) {
            console.log('Validation failed: Missing name');
            return res.status(400).json({ message: 'Product name is required' });
        }
        if (!price) {
            console.log('Validation failed: Missing price');
            return res.status(400).json({ message: 'Product price is required' });
        }

        console.log('Inserting into database:', { name, price, imagePath });

        const [result] = await db.execute(
            'INSERT INTO products (name, price, image_url, description, category) VALUES (?, ?, ?, ?, ?)',
            [name, price, imagePath, description || '', category || 'General']
        );

        res.status(201).json({
            success: true,
            id: result.insertId,
            message: 'Product added successfully',
            imagePath: imagePath
        });
    } catch (error) {
        console.error('Error in product route:', error);
        res.status(500).json({
            message: 'Failed to add product',
            error: error.message
        });
    }
});

// Delete a product
router.delete('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        // Option: Delete the image file from uploads folder too if you want
        await db.execute('DELETE FROM products WHERE id = ?', [id]);
        res.json({ success: true, message: 'Product deleted successfully' });
    } catch (error) {
        console.error('Error deleting product:', error);
        res.status(500).json({ message: 'Failed to delete product' });
    }
});

module.exports = router;
