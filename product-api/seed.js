require("dotenv").config({ quiet: true });
const mongoose = require("mongoose");
const Product = require("./models/Product");
const Category = require("./models/Category");

const run = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Connected:", mongoose.connection.name);

  await Product.deleteMany({});
  await Category.deleteMany({});

  const categories = await Category.insertMany([
    { name: "Electronics", description: "Laptop, mouse, keyboard wagairah" },
    { name: "Clothing", description: "Kapde aur jootay" },
    { name: "Food", description: "Khane peene ka saamaan" },
  ]);

  const [electronics, clothing, food] = categories;

  await Product.insertMany([
    { name: "Laptop", price: 85000, category: "electronics", categoryId: electronics._id, stock: 3, sku: "LAP-001" },
    { name: "Mouse", price: 1500, category: "electronics", categoryId: electronics._id, stock: 25, sku: "MOU-001" },
    { name: "Keyboard", price: 3500, category: "electronics", categoryId: electronics._id, stock: 10, sku: "KEY-001" },
    { name: "Monitor", price: 25000, category: "electronics", categoryId: electronics._id, stock: 0, sku: "MON-001" },
    { name: "T-Shirt", price: 1200, category: "clothing", categoryId: clothing._id, stock: 40, sku: "TSH-001" },
    { name: "Jeans", price: 3200, category: "clothing", categoryId: clothing._id, stock: 15, sku: "JEA-001" },
    { name: "Basmati Rice 5kg", price: 1800, category: "food", categoryId: food._id, stock: 60, sku: "RIC-001" },
    { name: "Cooking Oil 1L", price: 650, category: "food", categoryId: food._id, stock: 4, sku: "OIL-001" },
  ]);

  console.log("Seed complete: 3 categories, 8 products");
  await mongoose.disconnect();
};

run().catch((err) => {
  console.error("Seed error:", err.message);
  process.exit(1);
});