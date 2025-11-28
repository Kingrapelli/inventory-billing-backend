// src/routes/productRoutes.js
const express = require('express');
const { Product } = require('../models');
const { requireAuth, requireRole } = require('../middleware/auth');

const router = express.Router();

// GET /products - list all products
router.get('/', requireAuth, async (req, res) => {
    const { search } = req.query;

    let where = {};
    if (search) {
        where = {
            name: {
                [require('sequelize').Op.like]: `%${search}%`
            }
        };
    }

    const products = await Product.findAll({ where, order: [['createdAt', 'DESC']] });
    res.json(products);
});

// GET /products/:id
router.get('/:id', requireAuth, async (req, res) => {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
});

// POST /products - admin only
router.post('/', requireAuth, requireRole("ADMIN"), async (req, res) => {
    try {
        const { name, sku, category, unitPrice, stockQty } = req.body;

        const newProduct = await Product.create({
            name,
            sku,
            category,
            unitPrice,
            stockQty
        });

        res.json(newProduct);
    } catch (err) {
        console.error("Product create error:", err);
        res.status(500).json({ message: "Failed to create product" });
    }
});

// PUT /products/:id - admin only
router.put('/:id', requireAuth, requireRole("ADMIN"), async (req, res) => {
    try {
        const product = await Product.findByPk(req.params.id);

        if (!product)
            return res.status(404).json({ message: "Product not found" });

        const { name, category, unitPrice, stockQty, status } = req.body;

        await product.update({
            name: name ?? product.name,
            category: category ?? product.category,
            unitPrice: unitPrice ?? product.unitPrice,
            stockQty: stockQty ?? product.stockQty,
            status: status ?? product.status
        });

        res.json(product);
    } catch (err) {
        console.error("Product update error:", err);
        res.status(500).json({ message: "Failed to update product" });
    }
});

// DELETE /products/:id - admin only
router.delete('/:id', requireAuth, requireRole("ADMIN"), async (req, res) => {
    try {
        const product = await Product.findByPk(req.params.id);

        if (!product)
            return res.status(404).json({ message: "Product not found" });

        await product.destroy();

        res.json({ message: "Product deleted" });
    } catch (err) {
        console.error("Product delete error:", err);
        res.status(500).json({ message: "Failed to delete product" });
    }
});

module.exports = router;
