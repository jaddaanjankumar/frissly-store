import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaEnvelope,
  FaPhone,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-about">
          <h2>
            Frissly<span>.</span>
          </h2>

          <p>
            Fresh organic food for a healthy lifestyle. Bringing nature's
            goodness to your home.
          </p>

          <div className="social-icons">
            <FaFacebook />
            <FaInstagram />
            <FaTwitter />
          </div>
        </div>

        <div>
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/products">Shop</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div>
          <h3>Categories</h3>
          <a href="/products">Vegetables</a>
          <a href="/products">Fruits</a>
          <a href="/products">Dairy</a>
          <a href="/products">Groceries</a>
        </div>

        <div>
          <h3>Contact Us</h3>
          <p>
            <FaEnvelope /> support@frissly.com
          </p>
          <p>
            <FaPhone /> +91 98765 43210
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Frissly. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
