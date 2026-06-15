const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

// --- Schemas ---
const productSchema = new mongoose.Schema({
  name:  { type: String, required: true },
  price: { type: Number, required: true },
  image: { type: String, required: true },
});

const adminSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
});

const Product = mongoose.model("Product", productSchema);
const Admin   = mongoose.model("Admin", adminSchema);

// --- Connect & Seed ---
const connectDB = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("MongoDB connected");

  // Seed products
  const productCount = await Product.countDocuments();
  if (productCount === 0) {
    await Product.insertMany([
      { name: "T-Shirt", price: 499,  image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80" },
      { name: "Jeans",   price: 999,  image: "https://images.unsplash.com/photo-1521334884684-d80222895322?auto=format&fit=crop&w=800&q=80" },
      { name: "Jacket",  price: 1499, image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80" },
    ]);
    console.log("Products seeded");
  }

  // Seed admin
  const adminExists = await Admin.findOne({ username: "admin" });
  if (!adminExists) {
    const hash = await bcrypt.hash("admin123", 10);
    await Admin.create({ username: "admin", password: hash });
    console.log("Admin seeded");
  }
};

module.exports = { connectDB, Product, Admin };
