// src/middleware/auth.js
const jwt = require('jsonwebtoken');
require('dotenv').config();

// Verify JWT & attach user to req
function requireAuth(req, res, next) {
    const token = req.cookies.token;

    if (!token)
        return res.status(401).json({ message: "Unauthorized: No token" });

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded; // { id, role }
        next();
    } catch (err) {
        return res.status(401).json({ message: "Unauthorized: Invalid token" });
    }
}

// Role-based protection
function requireRole(...allowedRoles) {
    return (req, res, next) => {
        if (!req.user)
            return res.status(401).json({ message: "Unauthorized" });

        if (!allowedRoles.includes(req.user.role))
            return res.status(403).json({ message: "Forbidden: No permission" });

        next();
    };
}

module.exports = {
    requireAuth,
    requireRole
};
