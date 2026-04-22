const express = require("express");
const router = express.Router();
const Product = require("../models/Product");

//* Get all products
router.get("/", async (req, res) => {
  try {
    const products = await Product.find();
    res.json({ msg: "All Products details", data: products });
  } catch (err) {
    res.json({ msg: "Server error", err });
  }
});

//* Get single product
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    res.json({ msg: "Single Product details", data: product });
  } catch (err) {
    res.json({ msg: "Server error", error: err.message });
  }
});

//* Add the products
router.post("/", async (req, res) => {
  try {
    const {name, price, stock, description} = req.body;
    if (!name || !price || !stock) {
      return res.json({ msg: "Please provide all required fields" });
    }
    const product = await Product.create({name:name, price:price, stock:stock, description:description});
    res.json({msg:"Products added successfully", data: product});
  } catch (err) {
    res.json({ msg: "Server error", error: err.message });
  }
});

module.exports = router;
