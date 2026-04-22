const express = require("express");
const router = express.Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

//* Signup Route
router.post("/signup", async (req, res) => {
  try {
    const { email, password } = req.body;
    const a = await User.findOne({ email });
    if (a) {
      res.json({ msg: "Email already existed, Please use another email" });
    }
    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({ email, password: hash });

    res.json({ msg: "User registered successfully", data: user });
  } catch (err) {
    res.json({ msg: "Server error", error: err.message});
  }
});

//* Login Route
router.post("/login", async (req, res) => {
  try {
    const user = await User.findOne({ email: req.body.email });

    if (!user) return res.json({ msg: "User not found" });

    const isMatch = await bcrypt.compare(req.body.password, user.password);
    if (!isMatch) return res.json({ msg: "Wrong password" });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "3h",
    });
    res.json({ msg: "User login successfully", id: user._id, token: token });
  } catch (err) {
    res.json({ msg: "Server error", error: err.message });
  }
});

module.exports = router;
