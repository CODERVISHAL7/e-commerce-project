require("dotenv").config();

const express = require("express");
const app = express();

app.use(express.json());

const productRoutes = require("./src/routes/product.routes");

app.use("/api/products", productRoutes);

app.get("/", (req, res) => {
  res.send("Welcome to Vishal's E-Commerce Website!");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});