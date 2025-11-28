// src/models/Product.js
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const Product = sequelize.define(
        'Product',
        {
            id: {
                type: DataTypes.INTEGER.UNSIGNED,
                primaryKey: true,
                autoIncrement: true
            },
            name: {
                type: DataTypes.STRING(150),
                allowNull: false
            },
            sku: {
                type: DataTypes.STRING(100),
                allowNull: false,
                unique: true
            },
            category: {
                type: DataTypes.STRING(100),
                allowNull: true
            },
            unitPrice: {
                type: DataTypes.DECIMAL(10, 2),
                allowNull: false
            },
            stockQty: {
                type: DataTypes.INTEGER,
                allowNull: false,
                defaultValue: 0
            },
            status: {
                type: DataTypes.ENUM('ACTIVE', 'INACTIVE'),
                allowNull: false,
                defaultValue: 'ACTIVE'
            }
        },
        {
            tableName: 'products',
            timestamps: true
        }
    );

    return Product;
};
