// src/seed/seedAdmin.js
const bcrypt = require('bcryptjs');
const { User } = require('../models');

async function seedAdmin() {
    const exists = await User.findOne({ where: { email: "admin@system.com" } });

    if (exists) {
        console.log("✔ Admin user already exists");
        return;
    }

    const passwordHash = await bcrypt.hash("admin123", 10);

    await User.create({
        name: "System Admin",
        email: "admin@system.com",
        passwordHash,
        role: "ADMIN"
    });

    console.log("🔥 Default admin created → admin@system.com / admin123");
}

module.exports = seedAdmin;
