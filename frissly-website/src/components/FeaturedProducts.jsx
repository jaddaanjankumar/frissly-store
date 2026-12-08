import React from "react";
import { FaStar, FaShoppingCart } from "react-icons/fa";

const products = [
  {
    id: 1,
    name: "Fresh Red Tomatoes",
    price: 40,
    unit: "500 g",
    image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=500",
  },
  {
    id: 2,
    name: "Fresh Broccoli",
    price: 65,
    unit: "500 g",
    image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=500",
  },
  {
    id: 3,
    name: "Fresh Apples",
    price: 120,
    unit: "1 kg",
    image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=500",
  },
  {
    id: 4,
    name: "Fresh Carrots",
    price: 45,
    unit: "500 g",
    image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=500",
  },
];

function FeaturedProducts() {
  return (
    <section className="products-section">
      <div className="section-heading">
        <span>OUR PRODUCTS</span>
        <h2>Featured Products</h2>
        <p>Freshness and quality in every product.</p>
      </div>

      <div className="product-grid">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <div className="product-image">
              <img src={product.image} alt={product.name} />
              <span className="product-badge">Fresh</span>
            </div>

            <div className="product-info">
              <div className="rating">
                <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaStar />
              </div>

              <h3>{product.name}</h3>

              <p>{product.unit}</p>

              <div className="product-bottom">
                <h3>₹{product.price}</h3>

                <button aria-label={`Add ${product.name} to cart`}>
                  <FaShoppingCart />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FeaturedProducts;
