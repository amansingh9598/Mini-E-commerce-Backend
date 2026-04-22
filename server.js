const express = require("express");
const core = require("cors");
const dotenv = require("dotenv");
dotenv.config();
const mongoDB = require("./config/db");
const authRoute = require("./routes/auth");
const productRoute = require("./routes/product");
const cartRoute = require("./routes/cart");
const orderRoute = require("./routes/order");
const paymentRoute = require("./routes/payment");


const app = express();
mongoDB();

app.use(core());
app.use(express.json());

//* All Routes

//* User API
app.use("/api/auth",authRoute);

//* Product API
app.use("/api/products", productRoute);

//* Cart API
app.use("/api/cart", cartRoute);

//* Order API
app.use("/api/orders", orderRoute);

//* Payment API
app.use("/api/payments", paymentRoute);



app.listen(process.env.PORT, ()=>{
    console.log("Server running sucessfully.");
})