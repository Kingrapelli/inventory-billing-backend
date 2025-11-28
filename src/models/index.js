// src/models/index.js
const { sequelize } = require('../config/db');

const UserModel = require('./User');
const ProductModel = require('./Product');
const CustomerModel = require('./Customer');
const BillModel = require('./Bill');
const BillItemModel = require('./BillItem');

const User = UserModel(sequelize);
const Product = ProductModel(sequelize);
const Customer = CustomerModel(sequelize);
const Bill = BillModel(sequelize);
const BillItem = BillItemModel(sequelize);

// Associations

// User 1 - M Bills (createdBy)
User.hasMany(Bill, {
    foreignKey: 'createdByUserId',
    as: 'createdBills'
});
Bill.belongsTo(User, {
    foreignKey: 'createdByUserId',
    as: 'createdBy'
});

// Customer 1 - M Bills
Customer.hasMany(Bill, {
    foreignKey: 'customerId',
    as: 'bills'
});
Bill.belongsTo(Customer, {
    foreignKey: 'customerId',
    as: 'customer'
});

// Bill 1 - M BillItems
Bill.hasMany(BillItem, {
    foreignKey: 'billId',
    as: 'items',
    onDelete: 'CASCADE'
});
BillItem.belongsTo(Bill, {
    foreignKey: 'billId',
    as: 'bill'
});

// Product 1 - M BillItems
Product.hasMany(BillItem, {
    foreignKey: 'productId',
    as: 'billItems'
});

BillItem.belongsTo(Product, {
    foreignKey: 'productId',
    as: 'product'
});

module.exports = {
    sequelize,
    User,
    Product,
    Customer,
    Bill,
    BillItem
};
