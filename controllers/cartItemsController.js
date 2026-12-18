const { Cart, CartItem, Product } = require("../models/cartitems");


exports.addToCart = async (req, res) => {
  try {
    const userId = req.user;
    const { productId, quantity } = req.body;

    const product = await Product.findByPk(productId);

    if (!product) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    const cart = await Cart.findOne({
      where: { userId }
    });

    if (!cart) {
      return res.status(404).json({
        message: "Please create your cart first"
      });
    }

    const existingItem = await CartItem.findOne({
      where: {
        cartId: cart.id,
        productId
      }
    });

    if (existingItem) {
      existingItem.quantity += Number(quantity);
      existingItem.productId.productPrice = existingItem.productId.price * existingItem.quantity;
      await existingItem.save();
      return res.status(200).json({
        message: "Cart item quantity updated",
        cartItem: existingItem
      });
    }

    const productPrice = product.price * quantity;

    const data = {
      cartId: cart.id,
      productId,
      quantity,
      productPrice
    };

     const cartItem = await CartItem.create(data);

     const response = {
        productImage: product.productImages,
        productName: product.productName,
        productPrice: product.price,
        quantity: cartItem.quantity
    }
    return res.status(201).json({
      message: "Product added to cart successfully",
      data: response
    });

    
  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};


exports.getCartItems = async (req, res) => {
  try {
    const userId = req.user;

    const cart = await Cart.findOne({
      where: { userId }
    });

    if (!cart) {
      return res.status(404).json({
        message: "Cart not found"
      });
    }

    const cartItems = await CartItem.findAll({
      where: { cartId: cart.id },
      include: [{
        model: Product,
        as: "product"
      }]
    });

    return res.status(200).json({
      message: "Cart items retrieved successfully",
      data: cartItems
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};


exports.updateCartItem = async (req, res) => {
  try {
    const userId = req.user.id;
    const { itemId } = req.params;
    const { quantity } = req.body;

    const existingCartItem = await CartItem.findOne({
      where: { userId }
    });

    if (!existingCartItem) {
      return res.status(404).json({
        message: "Cart item not found"
      });
    }

    const product = await product.findOne({
      where: {
        id: itemId,
        cartId: existingCartItem.ProductId
      }
    });
    const increament = CartItem.quantity + quantity;

    if (product) {
        if (increament) {
            product.price *= increament;
            await product.save();
        }
    }

    const data = {
        increament
    }

    if (!cartItem) {
      return res.status(404).json({
        message: "Cart item not found"
      });
    }

    cartItem.quantity = quantity;
    await cartItem.save();

    return res.status(200).json({
      message: "Cart item updated successfully",
      cartItem
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};


// DELETE ONE CART ITEM
exports.deleteCartItem = async (req, res) => {
  try {
    const userId = req.user.id;
    const { itemId } = req.params;

    const existingCartItem = await Cart.findOne({
      where: { userId }
    });

    if (!existingCartItem) {
      return res.status(404).json({
        message: "Cart not found"
      });
    }

    const cartItem = await CartItem.findOne({
      where: {
        id: itemId,
        cartId: existingCartItem.id
      }
    });

    if (!cartItem) {
      return res.status(404).json({
        message: "Cart item not found"
      });
    }

    await cartItem.destroy();

    return res.status(200).json({
      message: "Cart item deleted successfully"
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};




// const {
//   Cart,
//   CartItem,
//   Product
// } = require("../models/associations");

// // 1. ADD PRODUCT TO CART
// exports.addToCart = async (req, res) => {
//   try {
//     const { productId, quantity = 1 } = req.body;

//     // Get the logged-in user's ID
//     const userId = req.user.id;

//     // Check if the product exists
//     const product = await Product.findByPk(productId);

//     if (!product) {
//       return res.status(404).json({
//         message: "Product not found"
//       });
//     }

//     // Find the user's cart or create a new one
//     const [cart] = await Cart.findOrCreate({
//       where: { userId },
//       defaults: { userId }
//     });

//     // Check if the product is already in the cart
//     const existingItem = await CartItem.findOne({
//       where: {
//         cartId: cart.id,
//         productId
//       }
//     });

//     if (existingItem) {
//       // Increase the existing quantity
//       existingItem.quantity += Number(quantity);

//       await existingItem.save();

//       return res.status(200).json({
//         message: "Cart item quantity updated",
//         cartItem: existingItem
//       });
//     }

//     // Create a new cart item
//     const cartItem = await CartItem.create({
//       cartId: cart.id,
//       productId,
//       quantity
//     });

//     return res.status(201).json({
//       message: "Product added to cart successfully",
//       cartItem
//     });

//   } catch (error) {
//     return res.status(500).json({
//       message: error.message
//     });
//   }
// };


// // 2. GET USER CART
// exports.getCart = async (req, res) => {
//   try {
//     const userId = req.user.id;

//     const cart = await Cart.findOne({
//       where: { userId },

//       include: [
//         {
//           model: CartItem,
//           as: "items",

//           include: [
//             {
//               model: Product,
//               as: "product"
//             }
//           ]
//         }
//       ]
//     });

//     if (!cart) {
//       return res.status(404).json({
//         message: "Your cart is empty"
//       });
//     }

//     return res.status(200).json({
//       message: "Cart retrieved successfully",
//       cart
//     });

//   } catch (error) {
//     return res.status(500).json({
//       message: error.message
//     });
//   }
// };


// // 3. UPDATE CART ITEM
// exports.updateCartItem = async (req, res) => {
//   try {
//     const { itemId } = req.params;
//     const { quantity } = req.body;
//     const userId = req.user.id;

//     // Find the user's cart
//     const cart = await Cart.findOne({
//       where: { userId }
//     });

//     if (!cart) {
//       return res.status(404).json({
//         message: "Cart not found"
//       });
//     }

//     // Find the item inside the user's cart
//     const cartItem = await CartItem.findOne({
//       where: {
//         id: itemId,
//         cartId: cart.id
//       }
//     });

//     if (!cartItem) {
//       return res.status(404).json({
//         message: "Cart item not found"
//       });
//     }

//     // Update quantity
//     cartItem.quantity = quantity;

//     await cartItem.save();

//     return res.status(200).json({
//       message: "Cart item updated successfully",
//       cartItem
//     });

//   } catch (error) {
//     return res.status(500).json({
//       message: error.message
//     });
//   }
// };


// // 4. REMOVE ONE ITEM FROM CART
// exports.removeCartItem = async (req, res) => {
//   try {
//     const { itemId } = req.params;
//     const userId = req.user.id;

//     const cart = await Cart.findOne({
//       where: { userId }
//     });

//     if (!cart) {
//       return res.status(404).json({
//         message: "Cart not found"
//       });
//     }

//     const cartItem = await CartItem.findOne({
//       where: {
//         id: itemId,
//         cartId: cart.id
//       }
//     });

//     if (!cartItem) {
//       return res.status(404).json({
//         message: "Cart item not found"
//       });
//     }

//     await cartItem.destroy();

//     return res.status(200).json({
//       message: "Cart item removed successfully"
//     });

//   } catch (error) {
//     return res.status(500).json({
//       message: error.message
//     });
//   }
// };


// // 5. CLEAR ENTIRE CART
// exports.clearCart = async (req, res) => {
//   try {
//     const userId = req.user.id;

//     const cart = await Cart.findOne({
//       where: { userId }
//     });

//     if (!cart) {
//       return res.status(404).json({
//         message: "Cart not found"
//       });
//     }

//     await CartItem.destroy({
//       where: {
//         cartId: cart.id
//       }
//     });

//     return res.status(200).json({
//       message: "Your cart has been cleared successfully"
//     });

//   } catch (error) {
//     return res.status(500).json({
//       message: error.message
//     });
//   }
// };
