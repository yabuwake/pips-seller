const express = require('express');
const router = express.Router();
const upload = require('../middleware/multer');
const { getProducts, createProduct } = require('../controllers/productController');

router.get('/', getProducts);
router.post('/', upload.array('images', 5), createProduct);

module.exports = router;