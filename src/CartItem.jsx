import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';
import { Link } from 'react-router-dom';

const CartItem = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const totalAmount = useSelector((state) => state.cart.totalAmount);
  const totalQuantity = useSelector((state) => state.cart.totalQuantity);

  const handleIncrease = (name) => {
    dispatch(updateQuantity({ name, type: 'increase' }));
  };

  const handleDecrease = (name) => {
    dispatch(updateQuantity({ name, type: 'decrease' }));
  };

  const handleRemove = (name) => {
    dispatch(removeItem(name));
  };

  return (
    <div className="cart-container">
      <h1>Shopping Cart</h1>
      <p>Total Plants: {totalQuantity}</p>
      
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="cart-items">
          {cartItems.map((item, index) => (
            <div key={index} className="cart-item">
              <img src={item.image} alt={item.name} className="cart-img" />
              <div className="cart-details">
                <h3>{item.name}</h3>
                <p>Unit Price: ${item.cost}</p>
                <p>Total: ${item.totalPrice}</p>
                <div className="quantity-controls">
                  <button onClick={() => handleDecrease(item.name)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => handleIncrease(item.name)}>+</button>
                </div>
                <button onClick={() => handleRemove(item.name)} className="delete-btn">Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="cart-summary">
        <h2>Total Cost: ${totalAmount}</h2>
        <Link to="/plants">
          <button className="continue-btn">Continue Shopping</button>
        </Link>
        <button className="checkout-btn" onClick={() => alert('Coming Soon!')}>Checkout</button>
      </div>
    </div>
  );
};

export default CartItem;
