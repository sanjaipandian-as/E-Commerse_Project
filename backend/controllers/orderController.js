const Order = require('../models/Order');
const Product = require('../models/Product');

// create order (user)
exports.createOrder = async (req, res) => {
  const { items } = req.body;
  if (!items || !items.length) return res.status(400).json({ message: 'No items' });

  let total = 0;
  const populatedItems = [];
  for (const it of items) {
    const p = await Product.findById(it.product);
    if (!p) return res.status(400).json({ message: `Product ${it.product} not found` });
    if (p.stock < it.quantity) return res.status(400).json({ message: `Insufficient stock for ${p.title}` });

    p.stock -= it.quantity;
    await p.save();

    populatedItems.push({ product: p._id, quantity: it.quantity, priceAtPurchase: p.price });
    total += p.price * it.quantity;
  }

  const order = await Order.create({ user: req.user._id, items: populatedItems, total });
  res.status(201).json(order);
};

exports.getOrdersForUser = async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).populate('items.product');
  res.json(orders);
};

// admin: get all orders
exports.getAllOrders = async (req, res) => {
  const orders = await Order.find().populate('user items.product');
  res.json(orders);
};
