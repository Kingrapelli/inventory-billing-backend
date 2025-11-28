// src/models/Bill.js
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const Bill = sequelize.define(
        'Bill',
        {
            id: {
                type: DataTypes.INTEGER.UNSIGNED,
                primaryKey: true,
                autoIncrement: true
            },
            invoiceNumber: {
                type: DataTypes.STRING(50),
                allowNull: false,
                unique: true
            },
            totalAmount: {
                type: DataTypes.DECIMAL(10, 2),
                allowNull: false,
                defaultValue: 0
            },
            status: {
                type: DataTypes.ENUM('PAID', 'DUE'),
                allowNull: false,
                defaultValue: 'PAID'
            }
        },
        {
            tableName: 'bills',
            timestamps: true
        }
    );

    return Bill;
};
