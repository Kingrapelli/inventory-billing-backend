const Joi = require('joi');

exports.customerSchema = Joi.object({
    name: Joi.string().required(),
    email: Joi.string().email().allow(null, ''),
    phone: Joi.string().allow(null, ''),
    address: Joi.string().allow(null, '')
});
