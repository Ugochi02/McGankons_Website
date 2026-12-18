const router = require('express').Router();
const { createProduct, getAllProducts, getOneProduct, updateProduct, deleteProduct } = require('../controllers/productController');

const upload = require('../middleware/upload');const upload = require('../middleware/upload');

router.post('create-product/', upload.single('productImage'), createProduct);
router.get('get-all-products/', getAllProducts);
router.get('get-one-product/:id', getOneProduct);
router.put('update-product/:id', updateProduct);
router.delete('delete-product/:id', deleteProduct);

module.exports = router;