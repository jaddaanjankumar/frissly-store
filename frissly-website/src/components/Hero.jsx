import React from "react";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <span className="hero-tag">100% FRESH & ORGANIC</span>

        <h1>
          Eat Fresh.
          <br />
          Live Healthy.
          <br />
          Choose Organic.
        </h1>

        <p>
          Discover fresh fruits, vegetables and organic groceries delivered
          straight to your doorstep.
        </p>

        <div className="hero-buttons">
          <Link to="/products" className="primary-btn">
            Shop Now
          </Link>

          <Link to="/about" className="secondary-btn">
            Explore More
          </Link>
        </div>

        <div className="hero-stats">
          <div>
            <h3>100%</h3>
            <span>Fresh Products</span>
          </div>

          <div>
            <h3>Daily</h3>
            <span>Fresh Delivery</span>
          </div>
        </div>
      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=1000"
          alt="Fresh organic vegetables"
        />
      </div>
    </section>
  );
}

export default Hero;
