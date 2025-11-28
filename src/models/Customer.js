// src/models/Customer.js
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const Customer = sequelize.define(
        'Customer',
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
            email: {
                type: DataTypes.STRING(150),
                allowNull: true,
                validate: {
                    isEmail: true
                }
            },
            phone: {
                type: DataTypes.STRING(20),
                allowNull: true
            },
            address: {
                type: DataTypes.TEXT,
                allowNull: true
            }
        },
        {
            tableName: 'customers',
            timestamps: true
        }
    );

    return Customer;
};
