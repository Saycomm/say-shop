const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB ulanish
mongoose.connect("mongodb://127.0.0.1:27017/shopDB")
.then(() => console.log("MongoDB ulandi"))
.catch(err => console.log(err));

// Schema
const ProductSchema = new mongoose.Schema({
    name: String,
    price: String,
    image: String
});

const Product = mongoose.model("Product", ProductSchema);

// GET - barcha tovarlar
app.get("/products", async (req, res) => {
    const products = await Product.find();
    res.json(products);
});

// POST - yangi tovar qo‘shish
app.post("/products", async (req, res) => {
    const newProduct = new Product(req.body);
    await newProduct.save();
    res.json(newProduct);
});

// DELETE - o‘chirish
app.delete("/products/:id", async (req, res) => {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "O‘chirildi" });
});

app.listen(5000, () => console.log("Server 5000 portda ishlayapti"));