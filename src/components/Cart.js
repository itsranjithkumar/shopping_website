import React, { useState } from 'react';
import './Cart.css';

function Cart({ cart, removeFromCart, updateQuantity, clearCart, totalPrice }) {
  const [showCheckout, setShowCheckout] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: ''
  });
  const [orderSuccess, setOrderSuccess] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handlePurchase = (e) => {
    e.preventDefault();
    
    if (formData.name && formData.email && formData.address) {
      console.log('Order placed:', {
        items: cart,
        total: totalPrice,
        customer: formData
      });
      
      setOrderSuccess(true);
      
      clearCart();
      
      setFormData({ name: '', email: '', address: '' });
      
      setTimeout(() => {
        setShowCheckout(false);
        setOrderSuccess(false);
      }, 3000);
    }
  };

  if (cart.length === 0 && !orderSuccess) {
    return (
      <div className="cart">
        <h2>Your Cart</h2>
        <p className="empty-cart">Your cart is empty</p>
      </div>
    );
  }

  return (
    <div className="cart">
      <h2>Your Cart</h2>
      
      {orderSuccess && (
        <div className="success-message">
          🎉 Order placed successfully! Thank you for your purchase.
        </div>
      )}
      
      <div className="cart-items">
        {cart.map((item) => (
          <div key={item.id} className="cart-item">
            <img 
              src={item.image} 
              alt={item.title} 
              className="cart-item-image"
            />
            <div className="cart-item-details">
              <h4 className="cart-item-title">{item.title}</h4>
              <p className="cart-item-price">${item.price.toFixed(2)}</p>
              
              <div className="quantity-controls">
                <button 
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="quantity-btn"
                >
                  -
                </button>
                <span className="quantity">{item.quantity}</span>
                <button 
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="quantity-btn"
                >
                  +
                </button>
              </div>
              
              <p className="cart-item-total">
                ${(item.price * item.quantity).toFixed(2)}
              </p>
            </div>
            
            <button 
              onClick={() => removeFromCart(item.id)}
              className="remove-btn"
            >
              Remove
            </button>
          </div>
        ))}
      </div>
      
      <div className="cart-summary">
        <div className="cart-total">
          <strong>Total: ${totalPrice.toFixed(2)}</strong>
        </div>
        
        {!showCheckout && !orderSuccess && (
          <button 
            className="checkout-btn"
            onClick={() => setShowCheckout(true)}
          >
            Proceed to Checkout
          </button>
        )}
      </div>
      
      {showCheckout && !orderSuccess && (
        <div className="checkout-form">
          <h3>Checkout</h3>
          <form onSubmit={handlePurchase}>
            <div className="form-group">
              <label htmlFor="name">Name:</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                placeholder="Enter your name"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="email">Email:</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                placeholder="Enter your email"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="address">Address:</label>
              <textarea
                id="address"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                required
                placeholder="Enter your address"
                rows="3"
              />
            </div>
            
            <div className="checkout-buttons">
              <button type="submit" className="purchase-btn">
                Complete Purchase
              </button>
              <button 
                type="button" 
                className="cancel-btn"
                onClick={() => setShowCheckout(false)}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default Cart;
