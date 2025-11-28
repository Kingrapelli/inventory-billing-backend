// src/models/BillItem.js
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const BillItem = sequelize.define(
        'BillItem',
        {
            id: {
                type: DataTypes.INTEGER.UNSIGNED,
                primaryKey: true,
                autoIncrement: true
            },
            quantity: {
                type: DataTypes.INTEGER,
                allowNull: false,
                defaultValue: 1
            },
            unitPrice: {
                type: DataTypes.DECIMAL(10, 2),
                allowNull: false
            },
            lineTotal: {
                type: DataTypes.DECIMAL(10, 2),
                allowNull: false
            }
        },
        {
            tableName: 'bill_items',
            timestamps: true
        }
    );

    return BillItem;
};
