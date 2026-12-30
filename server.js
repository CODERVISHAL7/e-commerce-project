require("dotenv").config();
const PORT = process.env.PORT || 5000;

const express = require("express");

const app = express();

const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Welcome to Vishal's E-Commerce Website!");
});

app.get("/api/products", async (req, res) =>{
    try{
        const products = await prisma.product.findMany();
        
        res.json({
        success: true,
        totalProduct: products.length,
        data: products
    });
    } catch (error) {
        res.status(400).json({
            message: "Error fetching products",
            error: error.message
        });
    }
});

app.get("/api/products/:id", async (req, res) => {
    try{
        const productId = Number(req.params.id);
        const product = await prisma.product.findUnique({
            where: {id: productId}
        })
    
    if(!product){
        return res.status(404).json({
            success: false,
            message: "product not found"
        });
    }

    res.json({
        success: true,
        message: "Product updated successfully",
        data: product
    });

} catch(error){
    res.status(500).json({
        success: false,
        message: " Error fetching product",
        error: error.message
    });
}
});

app.post("/api/products", async (req, res) => {
    try{
        const { name, description, price, stock } = req.body;

        const newProduct = await prisma.product.create({
            data: {
                name,
                description,
                price: Number(price),
                stock: Number(stock)
            }
        });

        res.status(200).json({
            success:true,
            message: "Product created successfully",
            data:newProduct
        });
        
    } catch(error){
        res.status(500).json({
            success: false,
            message: "Error creating product",
            error: error.message
        });
    }
});

app.put("/api/products/:id", async (req, res) => {
  try {
    const productId = Number(req.params.id);
    const { name, description, price, stock } = req.body;

    const updatedProduct = await prisma.product.update({
      where: { id: productId },
      data: {
        name,
        description,
        price: price !== undefined ? Number(price) : undefined,
        stock: stock !== undefined ? Number(stock) : undefined
      }
    });

    res.json({
      success: true,
      message: "Product updated successfully",
      data: updatedProduct
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error updating product",
      error: error.message
    });
  }
});



app.delete("/api/products/:id", async (req, res) => {
  try {
    const productId = Number(req.params.id);

    const deletedProduct = await prisma.product.delete({
      where: { id: productId }
    });

    res.json({
      success: true,
      message: "Product deleted successfully",
      data: deletedProduct
    });

  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    res.status(500).json({
      success: false,
      message: "Error deleting product",
      error: error.message
    });
  }
});

app.listen(PORT, () =>{
    console.log(`Server running on port ${PORT} `);
});