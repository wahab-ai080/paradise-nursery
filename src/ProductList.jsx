import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { addItem } from './CartSlice';
import { plantsArray } from './plantsData';

const ProductList = () => {
  const dispatch = useDispatch();
  
  // Get cart items and total quantity from Redux
  const cartItems = useSelector((state) => state.cart.items);
  const totalQuantity = useSelector((state) => state.cart.totalQuantity);
  
  const [addedToCart, setAddedToCart] = useState({});

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
    setAddedToCart((prev) => ({ ...prev, [plant.name]: true }));
  };

  return (
    <div>
      {/* 1. NAVBAR WITH NAVIGATION AND CART QUANTITY */}
      <nav className="navbar">
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/plants">Plants</Link>
          <Link to="/cart">
            <span className="cart-icon">
              🛒 <span className="cart-badge">{totalQuantity}</span>
            </span>
          </Link>
        </div>
      </nav>

      <div className="product-list">
        {plantsArray.map((category, index) => (
          <div key={index} className="category-section">
            <h2 className="category-title">{category.category}</h2>
            <div className="plants-grid">
              {category.plants.map((plant, plantIndex) => {
                const isAdded = addedToCart[plant.name] || cartItems.some(item => item.name === plant.name);
                return (
                  <div key={plantIndex} className="plant-card">
                    <img src={plant.image} alt={plant.name} className="plant-image" />
                    <h3>{plant.name}</h3>
                    <p>{plant.description}</p>
                    <p className="plant-price">${plant.cost}</p>
                    <button 
                      onClick={() => handleAddToCart(plant)} 
                      disabled={isAdded}
                      className={isAdded ? "add-btn disabled" : "add-btn"}
                    >
                      {isAdded ? "Added" : "Add to Cart"}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
