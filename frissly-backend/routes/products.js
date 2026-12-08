const express = require("express");
const db = require("../config/db");

const router = express.Router();

// GET ALL PRODUCTS
router.get("/", async (req, res) => {
  try {
    const [products] = await db.execute(
      "SELECT * FROM products ORDER BY id DESC",
    );

    res.json(products);
  } catch (error) {
    console.error("Products API Error:", error);

    res.status(500).json({
      message: "Cannot fetch products",
    });
  }
});

// GET SINGLE PRODUCT
router.get("/:id", async (req, res) => {
  try {
    const [products] = await db.execute("SELECT * FROM products WHERE id = ?", [
      req.params.id,
    ]);

    if (products.length === 0) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.json(products[0]);
  } catch (error) {
    console.error("Product Details Error:", error);

    res.status(500).json({
      message: "Cannot fetch product",
    });
  }
});

module.exports = router;
