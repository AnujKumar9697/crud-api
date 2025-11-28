require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

const productRoute = require("./routes/product.route");

// Routes
app.use("/api/products", productRoute);


// Default route
app.get("/", (req, res) => {
  res.send("Hello from MY Node API!");
});

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to database!");
    app.listen(process.env.PORT, () => {
      console.log(`Server running on port ${process.env.PORT}`);
    });
  })
  .catch((err) => {
    console.error("Connection failed:", err.message);
  });
