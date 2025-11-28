// src/routes/authRoutes.js
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User } = require('../models');
const { requireAuth } = require('../middleware/auth');
const { loginSchema } = require('../validators/authValidator');

const router = express.Router();

// POST /auth/login
router.post('/login', async (req, res) => {
    try {
        const { error } = loginSchema.validate(req.body);
        if (error) return res.status(400).json({ message: error.message });

        const { email, password } = req.body;

        const user = await User.findOne({ where: { email, isActive: true } });

        if (!user)
            return res.status(400).json({ message: "Invalid credentials" });

        const passwordMatch = await bcrypt.compare(password, user.passwordHash);

        if (!passwordMatch)
            return res.status(400).json({ message: "Invalid credentials" });

        // Create JWT
        const token = jwt.sign(
            { id: user.id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        // Send token as HttpOnly cookie
        res.cookie("token", token, {
            httpOnly: true,
            secure: false, // change to true in production HTTPS
            sameSite: "lax"
        });

        res.json({
            message: "Login successful",
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (err) {
        console.error("Login error:", err);
        res.status(500).json({ message: "Server error" });
    }
});

// GET /auth/me
router.get('/me', requireAuth, async (req, res) => {
    const user = await User.findByPk(req.user.id, {
        attributes: ["id", "name", "email", "role"]
    });
    res.json({ user });
});

// POST /auth/logout
router.post('/logout', (req, res) => {
    res.clearCookie("token");
    res.json({ message: "Logged out successfully" });
});

module.exports = router;
