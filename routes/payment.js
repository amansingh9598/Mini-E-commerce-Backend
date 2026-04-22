const express = require("express");
const router = express.Router();
const Order = require("../models/Order");
const auth = require("../middleware/authMiddleware");

router.post("/:orderId", auth, async (req, res) => {
  try {
    const { success } = req.body;
    const order = await Order.findById(req.params.orderId);
    if (success) {
      order.status = "paid";
    } else {
      order.status = "failed";
    }
    await order.save();
    res.json({mgs:"Payment status", data:order});
  } catch (err) {
    res.json({ msg: "Server error", error: err.message });
  }
});

module.exports = router;
