const Product = require('../models/Product');

exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find({ expiresAt: { $gt: new Date() } })
      .sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.createProduct = async (req, res) => {
  try {
    const { title, description, price, category, sellerName, phone, location, whatsapp } = req.body;
    const imagePaths = req.files.map(file => `/uploads/${file.filename}`);

    const product = new Product({
      title, description, price: parseFloat(price), category,
      images: imagePaths, sellerName, phone, location, whatsapp
    });

    await product.save();
    res.status(201).json(product);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};