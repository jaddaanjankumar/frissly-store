function Cart({ cart, increaseQuantity, decreaseQuantity, removeFromCart }) {
  // Calculate total quantity
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  // Calculate total price
  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const deliveryCharge = subtotal > 0 ? 40 : 0;
  const totalPrice = subtotal + deliveryCharge;

  // Empty Cart
  if (cart.length === 0) {
    return (
      <div className="empty-cart">
        <h1>Your Cart is Empty!</h1>
        <p>Please add some fresh products.</p>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1>Shopping Cart</h1>

      <p className="cart-count">You have {totalItems} items in your cart</p>

      <div className="cart-container">
        {/* Cart Products */}

        <div className="cart-products">
          {cart.map((item) => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} />

              <div className="cart-item-info">
                <h3>{item.name}</h3>

                <p>₹{item.price} per item</p>

                <h4>₹{item.price * item.quantity}</h4>
              </div>

              {/* Quantity Controls */}

              <div className="quantity-controls">
                <button onClick={() => decreaseQuantity(item.id)}>-</button>

                <span>{item.quantity}</span>

                <button onClick={() => increaseQuantity(item.id)}>+</button>
              </div>

              <button
                className="remove-btn"
                onClick={() => removeFromCart(item.id)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        {/* Order Summary */}

        <div className="cart-summary">
          <h2>Order Summary</h2>

          <div className="summary-row">
            <span>Total Items</span>
            <span>{totalItems}</span>
          </div>

          <div className="summary-row">
            <span>Subtotal</span>
            <span>₹{subtotal}</span>
          </div>

          <div className="summary-row">
            <span>Delivery Charge</span>
            <span>₹{deliveryCharge}</span>
          </div>

          <hr />

          <div className="summary-total">
            <h3>Total</h3>
            <h3>₹{totalPrice}</h3>
          </div>

          <button
            className="checkout-btn"
            onClick={() => alert("Checkout feature coming soon!")}
          >
            Proceed to Checkout
          </button>
          <section className="about-bottom">
            <h2>Eat Fresh. Live Healthy.</h2>
            <p>Thank you for choosing Frissly!</p>
          </section>
        </div>
      </div>
    </div>
  );
}

export default Cart;
