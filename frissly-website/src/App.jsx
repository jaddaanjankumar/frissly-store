import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Auth from "./components/Auth";

import Home from "./pages/Home";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import About from "./pages/About";
import Contact from "./pages/Contact";
import "./App.css";

function App() {
  const [cart, setCart] = useState([]);

  // Load logged-in user
  const [user, setUser] = useState(() => {
    return JSON.parse(localStorage.getItem("frisslyUser") || "null");
  });

  // Add to cart
  const addToCart = (product) => {
    setCart((previousCart) => {
      const existingProduct = previousCart.find(
        (item) => item.id === product.id,
      );

      if (existingProduct) {
        return previousCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [...previousCart, { ...product, quantity: 1 }];
    });
  };

  // Increase quantity
  const increaseQuantity = (id) => {
    setCart((previousCart) =>
      previousCart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  };

  // Decrease quantity
  const decreaseQuantity = (id) => {
    setCart((previousCart) =>
      previousCart
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  // Remove product
  const removeFromCart = (id) => {
    setCart((previousCart) => previousCart.filter((item) => item.id !== id));
  };

  // Login
  const handleLogin = (loggedInUser) => {
    setUser(loggedInUser);
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("frisslyUser");
    setUser(null);
    setCart([]);
  };

  // Cart count
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <div>
      <Navbar cartCount={cartCount} user={user} onLogout={handleLogout} />

      {user && <div className="user-greeting">Hi, {user.name}!</div>}

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/products"
          element={<Products onAddToCart={addToCart} />}
        />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              increaseQuantity={increaseQuantity}
              decreaseQuantity={decreaseQuantity}
              removeFromCart={removeFromCart}
            />
          }
        />

        <Route path="/login" element={<Auth onLogin={handleLogin} />} />

        <Route
          path="/register"
          element={<Auth onLogin={handleLogin} initialMode="register" />}
        />
      </Routes>
    </div>
  );
}

export default App;
