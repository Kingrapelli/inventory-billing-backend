// src/routes/billRoutes.js
const express = require('express');
const { Bill, BillItem, Customer, Product, User } = require('../models');
const { requireAuth } = require('../middleware/auth');
const generateInvoiceNumber = require('../utils/generateInvoiceNumber');
const generateInvoicePdf = require('../utils/pdfGenerator');

const { Op } = require('sequelize');
const router = express.Router();

// POST /bills
router.post('/', requireAuth, async (req, res) => {
    const { customerId, items } = req.body;

    if (!items || items.length === 0) {
        return res.status(400).json({ message: "No items provided" });
    }

    try {
        // Get last invoice
        const lastBill = await Bill.findOne({
            order: [['createdAt', 'DESC']],
        });

        const invoiceNumber = generateInvoiceNumber(
            lastBill?.invoiceNumber || null
        );

        let totalAmount = 0;

        // Validate and get product details
        const productIds = items.map((i) => i.productId);
        const products = await Product.findAll({
            where: { id: productIds },
        });

        if (products.length !== items.length) {
            return res.status(400).json({ message: "Invalid product(s)" });
        }

        // Stock check + totals
        for (let item of items) {
            const product = products.find((p) => p.id === item.productId);

            if (product.stockQty < item.quantity) {
                return res.status(400).json({
                    message: `Insufficient stock for ${product.name}`,
                });
            }

            item.unitPrice = product.unitPrice;
            item.lineTotal = product.unitPrice * item.quantity;

            totalAmount += item.lineTotal;
        }

        // Create Bill
        const bill = await Bill.create({
            invoiceNumber,
            customerId,
            totalAmount,
            createdByUserId: req.user.id,
        });

        // Create Bill Items
        for (let item of items) {
            await BillItem.create({
                billId: bill.id,
                productId: item.productId,
                quantity: item.quantity,
                unitPrice: item.unitPrice,
                lineTotal: item.lineTotal,
            });

            // Decrement stock
            const product = products.find((p) => p.id === item.productId);
            await product.update({
                stockQty: product.stockQty - item.quantity,
            });
        }

        res.json({ billId: bill.id, invoiceNumber });

    } catch (err) {
        console.error("Bill create error:", err);
        res.status(500).json({ message: "Failed to create bill" });
    }
});

// GET /bills
router.get('/', requireAuth, async (req, res) => {
    const bills = await Bill.findAll({
        order: [['createdAt', 'DESC']],
        include: [
            { model: Customer, as: 'customer' },
            { model: User, as: 'createdBy', attributes: ['id', 'name', 'email'] }
        ],
    });

    res.json(bills);
});


// GET /bills/:id
router.get('/:id', requireAuth, async (req, res) => {
    const bill = await Bill.findByPk(req.params.id, {
        include: [
            { model: Customer, as: 'customer' },
            { model: BillItem, as: 'items', include: ['product'] },
        ],
    });

    if (!bill) return res.status(404).json({ message: "Bill not found" });

    res.json(bill);
});

// GET /bills/:id/pdf
router.get('/:id/pdf', requireAuth, async (req, res) => {
    const bill = await Bill.findByPk(req.params.id, {
        include: [
            { model: Customer, as: 'customer' },
            { model: BillItem, as: 'items', include: ['product'] },
        ],
    });

    if (!bill) return res.status(404).json({ message: "Bill not found" });

    generateInvoicePdf(res, bill, bill.customer, bill.items);
});

module.exports = router;