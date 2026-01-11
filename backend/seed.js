require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./models/Product");

mongoose.connect(process.env.MONGO_URI);

const products = [
  {
    name: "iPhone 15",
    price: 799,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400",
    description: "Latest iPhone",
  },
  {
    name: "MacBook Pro",
    price: 1299,
    image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400",
    description: "M2 Pro chip",
  },
  {
    name: "T-Shirt",
    price: 29,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400",
    description: "Cotton T-Shirt",
  },
];

Product.insertMany(products).then(() => {
  console.log("Products seeded ✅");
  process.exit();
});
