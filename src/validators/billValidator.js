const Joi = require('joi');

exports.billSchema = Joi.object({
    customerId: Joi.number().required(),
    items: Joi.array()
        .items(
            Joi.object({
                productId: Joi.number().required(),
                quantity: Joi.number().min(1).required()
            })
        )
        .min(1)
        .required()
});
