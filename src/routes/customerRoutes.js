// src/routes/customerRoutes.js
const express = require('express');
const { Customer } = require('../models');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

// GET /customers - list all customers
router.get('/', requireAuth, async (req, res) => {
    const { search } = req.query;

    let where = {};
    if (search) {
        const { Op } = require('sequelize');
        where = {
            name: { [Op.like]: `%${search}%` }
        };
    }

    const customers = await Customer.findAll({
        where,
        order: [['createdAt', 'DESC']]
    });

    res.json(customers);
});

// GET /customers/:id
router.get('/:id', requireAuth, async (req, res) => {
    const customer = await Customer.findByPk(req.params.id);

    if (!customer)
        return res.status(404).json({ message: "Customer not found" });

    res.json(customer);
});

// POST /customers
router.post('/', requireAuth, async (req, res) => {
    try {
        const { name, email, phone, address } = req.body;

        const newCustomer = await Customer.create({
            name,
            email,
            phone,
            address
        });

        res.json(newCustomer);
    } catch (err) {
        console.error("Customer create error:", err);
        res.status(500).json({ message: "Failed to create customer" });
    }
});

// PUT /customers/:id
router.put('/:id', requireAuth, async (req, res) => {
    try {
        const customer = await Customer.findByPk(req.params.id);

        if (!customer)
            return res.status(404).json({ message: "Customer not found" });

        const { name, email, phone, address } = req.body;

        await customer.update({
            name: name ?? customer.name,
            email: email ?? customer.email,
            phone: phone ?? customer.phone,
            address: address ?? customer.address
        });

        res.json(customer);
    } catch (err) {
        console.error("Customer update error:", err);
        res.status(500).json({ message: "Failed to update customer" });
    }
});

// DELETE /customers/:id
router.delete('/:id', requireAuth, async (req, res) => {
    try {
        const customer = await Customer.findByPk(req.params.id);

        if (!customer)
            return res.status(404).json({ message: "Customer not found" });

        await customer.destroy();

        res.json({ message: "Customer deleted" });
    } catch (err) {
        console.error("Customer delete error:", err);
        res.status(500).json({ message: "Failed to delete customer" });
    }
});

module.exports = router;
