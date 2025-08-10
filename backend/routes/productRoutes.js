const express = require('express');

const auth = require('../middleware/authMiddleware');
const requireRole = require('../middleware/roleMiddleware');
// const productController =require('../controllers/productController')
const productController=require("../controllers/productController")
const router = express.Router();

router.get('/', productController.getProducts);
router.get('/:id', productController.getProductById);

// protected create/update/delete
router.post('/', auth, requireRole('seller','admin'), productController.createProduct);
router.put('/:id', auth, requireRole('seller','admin'), productController.updateProduct);
router.delete('/:id', auth, requireRole('seller','admin'), productController.deleteProduct);

module.exports = router;
