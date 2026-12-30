require("dotenv").config();
const PORT = process.env.PORT || 5000;

const express = require("express");

const app = express();

app.use(express.json());

const products = [
        {
            id:1,
            name:"laptop",
            price:50000
        },
        {
            id: 2,
            name: "Smartphone",
            price: 20000
        },
         {
            id: 3,
            name: "keyboard",
            price: 20000
        }
];

app.get("/", (req, res) => {
    res.send("Welcome to Vishal's E-Commerce Website!");
});

app.get("/api/products",(req, res) =>{
    res.json({
        success: true,
        totalProduct: products.length,
        data: products
    });
});

app.get("/api/products/:id",(req, res) =>{
    const productId = Number(req.params.id);
    const product = products.find(p => p.id === productId);

    if(!product){
        return res.status(404).json({
            message: "Product not found"
        });
    }

    res.json(product);
});

app.post("/api/products", (req, res) => {
    const newProduct = {
        id:products.length+1,
        name:req.body.name,
        price:req.body.price
    };

    products.push(newProduct);

    res.status(200).json({
        message: "Product created successfully",
        data:newProduct
    });
});

app.put("/api/products/:id",(req, res) => {
    const productId = Number(req.params.id);
    const product = products.find(p => p.id === productId);

    if(!product){
        return res.status(404).json({
            message: "product not found"
        });
    }

    product.name = req.body.name;
    product.price = req.body.price;

    res.json({
        message: "Product updated successfully",
        data: product
    });
});

app.delete("/api/products/:id", (req, res) => {
    const productId = Number(req.params.id);
    const productIndex = products.findIndex(p => p.id === productId);

    if(productIndex === -1){
        return res.status(404).json({
            message: "Product not found"
        });
    }

    products.splice(productIndex, 1);
    res.json({
        message: "product delete successfully"
    });
});

app.listen(PORT, () =>{
    console.log(`Server running on port ${PORT} `);
});