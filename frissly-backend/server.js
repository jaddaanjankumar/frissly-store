const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

app.use(express.json());

// Database
require("./config/db");

// Routes
const authRoutes = require("./routes/auth");
const productRoutes = require("./routes/products");

app.get("/", (req, res) => {
  res.send("Frissly Backend is Running!");
});

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);

// Start Server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Frissly Server running on http://localhost:${PORT}`);
});
