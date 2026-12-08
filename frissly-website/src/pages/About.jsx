import React from "react";
import { FaLeaf, FaHeart, FaTruck, FaSeedling } from "react-icons/fa";

function About() {
  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="about-hero-content">
          <h1>About Frissly</h1>
          <p>Freshness You Can Trust, Quality You Can Taste.</p>
        </div>
      </section>

      <section className="about-intro">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=900"
            alt="Fresh organic vegetables"
          />
        </div>

        <div className="about-text">
          <h2>Welcome to Frissly</h2>
          <p>
            Frissly is your online destination for fresh fruits, vegetables,
            dairy products and organic groceries.
          </p>

          <p>
            Our mission is to make healthy food easily accessible to every
            family. We focus on freshness, quality and customer satisfaction.
          </p>

          <p>
            From farm to your doorstep, we work to deliver fresh and quality
            products every day.
          </p>
        </div>
      </section>

      <section className="about-mission">
        <h2>Why Choose Frissly?</h2>

        <div className="about-cards">
          <div className="about-card">
            <FaLeaf />
            <h3>Fresh Products</h3>
            <p>Fresh fruits and vegetables selected with care.</p>
          </div>

          <div className="about-card">
            <FaHeart />
            <h3>Quality First</h3>
            <p>We focus on quality and customer satisfaction.</p>
          </div>

          <div className="about-card">
            <FaTruck />
            <h3>Fast Delivery</h3>
            <p>Convenient delivery directly to your doorstep.</p>
          </div>

          <div className="about-card">
            <FaSeedling />
            <h3>Healthy Living</h3>
            <p>Helping families make healthier food choices.</p>
          </div>
        </div>
      </section>

      <section className="about-bottom">
        <h2>Eat Fresh. Live Healthy.</h2>
        <p>Thank you for choosing Frissly!</p>
      </section>
    </div>
  );
}

export default About;
