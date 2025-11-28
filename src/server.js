// src/server.js
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
require('dotenv').config();

const { testConnection } = require('./config/db');
const { sequelize } = require('./models');
const seedAdmin = require('./seed/seedAdmin');

const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const errorHandler = require('./middleware/errorHandler');

const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes');
const customerRoutes = require('./routes/customerRoutes');
const billRoutes = require('./routes/billRoutes');


const app = express();

// Middlewares
app.use(express.json());
app.use(cookieParser());
app.use(
    cors({
        origin: ["http://localhost:4200", "http://localhost:5173"], // React frontend
        methods: ["GET", "POST", "PUT", "DELETE"],
        credentials: true
    })
);

app.use(helmet());

app.use(
    rateLimit({
        windowMs: 1 * 60 * 1000, // 1 min
        max: 100, // 100 requests per minute
    })
);

// Routes
app.use('/auth', authRoutes);
app.use('/users', userRoutes);
app.use('/products', productRoutes);
app.use('/customers', customerRoutes);
app.use('/bills', billRoutes);


// Health route
app.get('/', (req, res) => res.json({ message: "API Running" }));

const PORT = process.env.PORT || 3000;

async function startServer() {
    await testConnection();

    await sequelize.sync({ alter: true });

    // Create admin automatically
    await seedAdmin();

    app.listen(PORT, () => {
        console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
}

app.use(errorHandler);

startServer();
