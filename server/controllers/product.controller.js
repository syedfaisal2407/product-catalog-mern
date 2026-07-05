const Product = require('../models/product.model.js');

const createProduct = async (req, res) => {
    try {
        const lastProduct = await Product.findOne().sort({ _id: -1 });
        const newId = lastProduct ? lastProduct._id + 1 : 1;
        const image = req.file ? `http://localhost:4000/uploads/${req.file.filename}` : req.body.image || '';
        const product = await Product.create({ _id: newId, ...req.body, image });
        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getProducts = async (req, res) => {
    try {
        const products = await Product.find();
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const searchProductByName = async (req, res) => {
    try {
        const { name } = req.query;
        const products = await Product.find({ name: { $regex: name, $options: 'i' } });
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getProductById = async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const product = await Product.findById(id);
        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateProduct = async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const updateData = { ...req.body };
        if (req.file) {
            updateData.image = `http://localhost:4000/uploads/${req.file.filename}`;
        }
        const product = await Product.findByIdAndUpdate(id, updateData);
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        const updatedProduct = await Product.findById(id);
        res.status(200).json(updatedProduct);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteProduct = async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const product = await Product.findByIdAndDelete(id);
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.status(200).json({ message: "Product deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createProduct,
    getProducts,
    searchProductByName,
    getProductById,
    updateProduct,
    deleteProduct
};
