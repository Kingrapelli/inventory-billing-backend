// src/routes/userRoutes.js
const express = require('express');
const bcrypt = require('bcryptjs');
const { User } = require('../models');
const { requireAuth, requireRole } = require('../middleware/auth');

const router = express.Router();

// GET /users - admin only
router.get('/', requireAuth, requireRole("ADMIN"), async (req, res) => {
    const users = await User.findAll({
        attributes: ["id", "name", "email", "role", "isActive", "createdAt"]
    });
    res.json(users);
});

// POST /users - create user
router.post('/', requireAuth, requireRole("ADMIN"), async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

        const passwordHash = await bcrypt.hash(password, 10);

        const newUser = await User.create({
            name,
            email,
            passwordHash,
            role: role || "STAFF"
        });

        res.json(newUser);
    } catch (err) {
        console.error("User creation error:", err);
        res.status(500).json({ message: "Error creating user" });
    }
});

// PUT /users/:id
router.put('/:id', requireAuth, requireRole("ADMIN"), async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id);

        if (!user)
            return res.status(404).json({ message: "User not found" });

        const { name, email, role, isActive } = req.body;

        await user.update({
            name: name ?? user.name,
            email: email ?? user.email,
            role: role ?? user.role,
            isActive: isActive ?? user.isActive
        });

        res.json(user);
    } catch (err) {
        console.error("User update error:", err);
        res.status(500).json({ message: "Error updating user" });
    }
});

// DELETE /users/:id
router.delete('/:id', requireAuth, requireRole("ADMIN"), async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id);

        if (!user)
            return res.status(404).json({ message: "User not found" });

        await user.destroy();
        res.json({ message: "User deleted" });

    } catch (err) {
        console.error("User delete error:", err);
        res.status(500).json({ message: "Error deleting user" });
    }
});

module.exports = router;
