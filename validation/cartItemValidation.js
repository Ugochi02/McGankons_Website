const Joi = require("joi");


const addToCartValidation = (req, res, next) => {
  const schema = Joi.object({
    productId: Joi.number().integer().min(1).required().messages({
      "number.min": "Product ID must be a positive integer",
      "any.required": "Product ID is required",
      "string.empty": "Product ID cannot be empty",
      "string.pattern.base": "Product ID must be at least 1"
    }),
    quantity: Joi.number().integer().min(1).optional().messages({
      "number.min": "Quantity must be a positive integer",
      "any.required": "Quantity is required",
      "string.empty": "Quantity cannot be empty",
      "string.pattern.base": "Quantity must be at least 1",
      "number.base": "Quantity must be a number"
    })
  });

  const { error } = schema.validate(req.body);

  if (error) {
    return res.status(400).json({
      message: "Validation failed",
      errors: error.details.map((detail) => detail.message)
    });
  }

  next();
};


const updateCartItemValidation = (req, res, next) => {
  const schema = Joi.object({
    itemId: Joi.number().integer().min(1).required().messages({
      "number.min": "Cart item ID must be a positive integer"
    }),
    quantity: Joi.number().integer().min(1).optional().messages({
        "number.min": "Quantity must be a positive integer",
      "any.required": "Quantity is required",
      "string.empty": "Quantity cannot be empty",
      "string.pattern.base": "Quantity must be at least 1",
      "number.base": "Quantity must be a number"
    })
  });

  const { error } = schema.validate(req.body);

  if (error) {
    return res.status(400).json({
      message: "Validation failed",
      errors: error.details.map((detail) => detail.message)
    });
  }

  next();
};


const checkCartItemValidation = (req, res, next) => {
  const schema = Joi.object({
    itemId: Joi.number().integer().min(1).required().messages({
      "number.min": "Cart item ID must be a positive integer",
      "any.required": "Cart item ID is required",
      "string.empty": "Cart item ID cannot be empty",
      "string.pattern.base": "Cart item ID must be at least 1"
    }),
    quantity: Joi.number().integer().min(1).optional().messages({
      "number.min": "Quantity must be a positive integer",
      "any.required": "Quantity is required",
      "string.empty": "Quantity cannot be empty",
      "string.pattern.base": "Quantity must be at least 1",
      "number.base": "Quantity must be a number"
    })
  });

  const { error } = schema.validate(req.body);

  if (error) {
    return res.status(400).json({
      message: "Validation failed",
      errors: error.details.map((detail) => detail.message)
    });
  }

  next();
};

module.exports = {
  addToCartValidation,
  updateCartItemValidation,
  checkCartItemValidation
};

