const Joi = require('joi');

exports.productSchema = Joi.object({
    name: Joi.string().required(),
    sku: Joi.string().required(),
    category: Joi.string().allow(null, ''),
    unitPrice: Joi.number().positive().required(),
    stockQty: Joi.number().integer().min(0).required()
});
