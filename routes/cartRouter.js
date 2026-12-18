const router = require('express').Router();

const { createCart, getCart, deleteCart} = require("../controllers/cartController");

const { authenticate } = require('../middlewares/authentication');

router.post('/cart', authenticate, createCart);

router.get('/cart', authenticate, getCart);

router.delete('/cart', authenticate, deleteCart);

module.exports = router;
