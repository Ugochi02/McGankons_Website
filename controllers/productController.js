const { Product } = require('../models/product');
const fs = require('fs');


exports.createProduct = async (req, res) => {
    try {
        const { productName, description, price, quantity } = req.body;
         const file = req.file.path;

        if (!productName || !price) {
            return res.status(400).json({
                message: 'Product name and price are required'
            });
        }

        // const productImages = req.files ? req.files.map(file => `/uploads/${file.filename}`) : [];

        const newProduct = await Product.create({
            productName,
            description,
            price,
            quantity: quantity || 0,
            productImages: file
        });

        res.status(201).json({
            message: 'Product created successfully',
            data: newProduct
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


exports.getAllProducts = async (req, res) => {
    try {
        const products = await Product.findAll();

        res.status(200).json({
            message: 'Products retrieved successfully',
            data: products
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


exports.getOneProduct = async (req, res) => {
    try {
        const { id } = req.params;

        const product = await Product.findByPk(id);

        if (!product) {
            return res.status(404).json({
                message: 'Product not found'
            });
        }

        res.status(200).json({
            message: 'Product retrieved successfully',
            data: product
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


exports.updateProduct = async (req, res) => {
    try {
        const { id } = req.params;

        const product = await Product.findByPk(id);

        if (!product) {
            return res.status(404).json({
                message: 'Product not found'
            });
        }

        const { productName, description, price, quantity } = req.body;

        let productImages = product.productImages || [];

        if (req.files && req.files.length > 0) {
            productImages = req.files.map(file => `/uploads/${file.filename}`);
        }

        await product.update({
            productName: productName ?? product.productName,
            description: description ?? product.description,
            price: price ?? product.price,
            quantity: quantity ?? product.quantity,
            productImages
        });

        res.status(200).json({
            message: 'Product updated successfully',
            data: product
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

exports.deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;

        const product = await Product.findByPk(id);

        if (!product) {
            return res.status(404).json({
                message: 'Product not found'
            });
        }

        if (product.productImage) {
            const oldFilePath = product.productImage;
            fs.unlinkSync(oldFilePath);
        }

        await product.destroy();

        res.status(200).json({
            message: 'Product deleted successfully'
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


const deleteImages = (images) => {

    images.forEach((image) => {

        const fileName = path.basename(image);

        const imagePath = path.join(
            __dirname,
            '..',
            'uploads',
            fileName
        );

        if (fs.existsSync(imagePath)) {
            fs.unlinkSync(imagePath);
        }
    });
};