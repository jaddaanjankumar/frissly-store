import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Checkout({ cart, clearCart }) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("Cash on Delivery");

  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");
  const [completedTotal, setCompletedTotal] = useState(0);

  // Calculate subtotal
  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  // Calculate delivery charge
  const deliveryCharge = subtotal === 0 || subtotal >= 500 ? 0 : 40;

  // Calculate final amount
  const totalAmount = subtotal + deliveryCharge;

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Place order
  const handlePlaceOrder = (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      alert("Your cart is empty!");
      navigate("/products");
      return;
    }

    // Save total before clearing cart
    setCompletedTotal(totalAmount);

    // Generate demo order number
    const generatedOrderNumber = "FR" + Date.now().toString().slice(-8);

    setOrderNumber(generatedOrderNumber);

    // Show success page
    setOrderPlaced(true);

    // Clear shopping cart
    clearCart();
  };

  // Order success page
  if (orderPlaced) {
    return (
      <div className="order-success">
        <div className="success-icon">✓</div>

        <h1>Order Placed Successfully!</h1>

        <p>Thank you for shopping with Frissly Organic.</p>

        <h3>Order Number: {orderNumber}</h3>

        <h2>Amount: ₹{completedTotal}</h2>

        <p>Payment Method: {paymentMethod}</p>

        <p>Your order confirmation is displayed here.</p>

        <button onClick={() => navigate("/products")}>Continue Shopping</button>
      </div>
    );
  }

  // Empty cart
  if (cart.length === 0) {
    return (
      <div className="empty-checkout">
        <h2>Your Cart is Empty!</h2>

        <p>Please add products before checkout.</p>

        <button onClick={() => navigate("/products")}>Shop Now</button>
      </div>
    );
  }

  return (
    <div className="checkout-container">
      <h1>Checkout</h1>

      <form onSubmit={handlePlaceOrder}>
        <div className="checkout-layout">
          {/* Customer Details */}
          <div className="checkout-form">
            <h2>Delivery Information</h2>

            <label>Full Name</label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
            />

            <label>Email Address</label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
            />

            <label>Phone Number</label>

            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter 10-digit phone number"
              pattern="[0-9]{10}"
              maxLength="10"
              required
            />

            <label>Delivery Address</label>

            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Enter your complete address"
              rows="4"
              required
            />

            <label>City</label>

            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              placeholder="Enter your city"
              required
            />

            <label>PIN Code</label>

            <input
              type="text"
              name="pincode"
              value={formData.pincode}
              onChange={handleChange}
              placeholder="Enter 6-digit PIN code"
              pattern="[0-9]{6}"
              maxLength="6"
              required
            />

            {/* Payment Method */}
            <h2 className="payment-heading">Payment Method</h2>

            <label className="payment-option">
              <input
                type="radio"
                name="payment"
                value="Cash on Delivery"
                checked={paymentMethod === "Cash on Delivery"}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              Cash on Delivery
            </label>

            <label className="payment-option">
              <input
                type="radio"
                name="payment"
                value="UPI"
                checked={paymentMethod === "UPI"}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              UPI (Demo Only)
            </label>

            <label className="payment-option">
              <input
                type="radio"
                name="payment"
                value="Card"
                checked={paymentMethod === "Card"}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              Debit / Credit Card (Demo Only)
            </label>

            <button className="place-order-btn" type="submit">
              Place Order – ₹{totalAmount}
            </button>
          </div>

          {/* Order Summary */}
          <div className="checkout-summary">
            <h2>Your Order</h2>

            {cart.map((item) => (
              <div className="checkout-product" key={item.id}>
                <img src={item.image} alt={item.name} />

                <div>
                  <h4>{item.name}</h4>

                  <p>Quantity: {item.quantity}</p>
                </div>

                <strong>₹{item.price * item.quantity}</strong>
              </div>
            ))}

            <hr />

            <div className="checkout-total">
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>

            <div className="checkout-total">
              <span>Delivery Charge</span>

              <span>
                {deliveryCharge === 0 ? "FREE" : `₹${deliveryCharge}`}
              </span>
            </div>

            <hr />

            <div className="checkout-total final-total">
              <strong>Total Amount</strong>

              <strong>₹{totalAmount}</strong>
            </div>

            <button
              type="button"
              className="back-cart-btn"
              onClick={() => navigate("/cart")}
            >
              Back to Cart
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default Checkout;
