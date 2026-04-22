const express = require("express");
const router = express.Router();
const Order = require("../models/Order");
const Cart = require("../models/Cart");
const Product = require("../models/Product");
const auth = require("../middleware/authMiddleware");

//* Create order
router.post("/", auth, async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.userId });
    let total = 0;
    for (let item of cart.items) {
      const product = await Product.findById(item.productId);
      product.stock -= item.quantity;
      await product.save();
      total += product.price * item.quantity;
    }
    const order = await Order.create({
      userId: req.userId,
      items: cart.items,
      totalAmount: total,
    });

    cart.items = [];
    await cart.save();

    res.json({msg:"Order created successfully", data:order});
  } catch (err) {
    res.json({ msg: "Server error", error: err.message });
  }
});

// Get orders
router.get("/", auth, async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.userId });
    res.json({msg:"All Order of user", data:orders});
  } catch (err) {
    res.json({ msg: "Server error", error: err.message });
  }
});

module.exports = router;
