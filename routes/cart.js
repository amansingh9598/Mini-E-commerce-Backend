const express = require("express");
const router = express.Router();
const Cart = require("../models/Cart");
const Product = require("../models/Product");
const auth = require("../middleware/authMiddleware");

//* Add to cart
router.post("/", auth, async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    const product = await Product.findById(productId);
    if (product.stock < quantity) {
      return res.json({ msg: "Not enough stock" });
    }

    let cart = await Cart.findOne({ userId: req.userId });

    if (!cart) {
      cart = await Cart.create({ userId: req.userId, items: [] });
    }

    cart.items.push({ productId, quantity });
    await cart.save();

    res.json({ msg: "Product added in cart", data: cart });
  } catch (err) {
    res.json({ msg: "Server error", error: err.message });
  }
});

//* Get cart
router.get("/", auth, async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.userId });
    res.json({ msg: "Cart products details", data: cart });
  } catch (err) {
    res.json({ msg: "Server error", error: err.message });
  }
});

//* Remove item
router.delete("/:productId", auth, async (req, res) => {
  try {
    const cart = await Cart.findOneAndUpdate(
      { userId: req.userId },
      {
        $pull: {
          items: { productId: req.params.productId },
        },
      },
      { new: true },
    );

    res.json({msg:"Items deleted successfully", data:cart});
  } catch (err) {
    res.json({ msg: "Server error", error: err.message });
  }
});

module.exports = router;
