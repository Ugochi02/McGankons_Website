const { Cart, CartItem, Product } = require("../models/cart.js");

exports.createCart = async (req, res) => {
  try {
    const userId = req.user.id;

    const existingCart = await Cart.findOne({
      where: { userId }
    });

    if (existingCart) {
      return res.status(400).json({
        message: "You already have a cart"
      });
    }

    const cart = await Cart.create({ userId });

    return res.status(201).json({
      message: "Cart created successfully",
      cart
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};



exports.getCart = async (req, res) => {
  try {
    const userId = req.user.id;

    const cart = await Cart.findOne({
      where: { userId },
      include: [{
        model: CartItem,
        as: "items",
        include: [{
          model: Product,
          as: "product"
        }]
      }]
    });

    if (!cart) {
      return res.status(404).json({
        message: "Cart not found"
      });
    }

    return res.status(200).json({
      message: "Cart retrieved successfully",
      cart
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};


exports.deleteCart = async (req, res) => {
  try {
    const userId = req.user.id;

    const cart = await Cart.findOne({
      where: { userId }
    });

    if (!cart) {
      return res.status(404).json({
        message: "Cart not found"
      });
    }

    await cart.destroy();

    return res.status(200).json({
      message: "Cart deleted successfully"
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};
