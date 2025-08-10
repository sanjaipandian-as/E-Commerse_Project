const Product = require('../models/Product');

// create product (seller or admin)
exports.createProduct = async (req, res) => {
  const { title, description, price, stock, category, images } = req.body;
  const product = await Product.create({
    seller: req.user._id,
    title,
    description,
    price,
    stock,
    category,
    images
  });
  res.status(201).json(product);
};

exports.updateProduct = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });

  // if seller, allow only own products
  if (req.user.role === 'seller' && product.seller?.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: 'Not allowed' });
  }

  Object.assign(product, req.body);
  await product.save();
  res.json(product);
};

exports.deleteProduct = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });

  if (req.user.role === 'seller' && product.seller?.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: 'Not allowed' });
  }

  await product.remove();
  res.json({ message: 'Deleted' });
};

exports.getProducts = async (req, res) => {
  const q = {};
  if (req.query.category) q.category = req.query.category;
  if (req.query.q) q.title = { $regex: req.query.q, $options: 'i' };
  const products = await Product.find(q).limit(100);
  res.json(products);
};

exports.getProductById = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: 'Not found' });
  res.json(product);
};
