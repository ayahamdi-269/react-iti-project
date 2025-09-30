import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import '../styles/ProductCard.css';

function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [showConfirmation, setShowConfirmation] = useState(false);

  if (!product) return null;

  const handleAddToCart = () => {
    addToCart(product);
    setShowConfirmation(true);
    setTimeout(() => setShowConfirmation(false), 3000);
  };

  const renderStars = (rating) => {
    const stars = [];
    const roundedRating = Math.round(rating || 0);
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span key={i} className={i <= roundedRating ? "star filled" : "star"}>
          ★
        </span>
      );
    }
    return stars;
  };

  return (
    <div className="product-card">
      <img
        src={product.image_link}
        alt={product.name}
        className="product-image"
      />

      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-price">${product.price}</p>
        <div className="product-rating">
          {renderStars(product.rating)}
          <span className="rating-number">({product.rating || 0})</span>
        </div>
      </div>

      <div className="product-actions">
        <Link
          to={`/product/${product.id}`}  
          state={{ product }}
          className="details-btn"
        >
          Details
        </Link>

        <button className="btn add-to-cart" onClick={handleAddToCart}>
          <span className="btn__visible">Add to Cart</span>
          <span className="btn__invisible">In Stock</span>
        </button>
      </div>

      {showConfirmation && (
        <div className="cart-confirmation-message">
         Product added successfully! 🎉
        </div>
      )}
    </div>
  );
}

export default ProductCard;
