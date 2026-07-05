const express = require('express');
const router = express.Router();
const path = require('path');
const multer = require('multer');

const { createProduct, getProducts, searchProductByName, getProductById, updateProduct, deleteProduct } = require('../controllers/product.controller');

const storage = multer.diskStorage({
    destination: './uploads/',
    filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname)),
});
const upload = multer({ storage });

router.post('/', upload.single('image'), createProduct);
router.get('/', getProducts);
router.get('/search', searchProductByName);
router.get('/:id', getProductById);
router.put('/:id', upload.single('image'), updateProduct);
router.delete('/:id', deleteProduct);

module.exports = router;
