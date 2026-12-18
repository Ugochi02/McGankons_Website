const router = require('express').Router();

const { addToCart, getCartItems, updateCartItem, deleteCartItem } = require("../controllers/cartItemsController");

const { addToCartValidation, updateCartItemValidation, checkCartItemValidation} = require("../validations/cartItemValidation");

const { authenticate } = require('../middlewares/authentication');


router.post('/cart-items', authenticate, addToCartValidation, checkCartItemValidation, addToCart);

router.get('/cart-items', authenticate, getCartItems);

router.patch( '/cart-items/:itemId', authenticate, updateCartItemValidation, checkCartItemValidation, updateCartItem);

router.delete('/cart-items/:itemId', authenticate, deleteCartItem);

module.exports = router;
