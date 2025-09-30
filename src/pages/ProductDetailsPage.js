import React, { useState, useEffect } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import { getAllProducts } from '../api/makeupApi';
import { useCart } from '../context/CartContext'; 
import '../styles/ProductDetailsPage.css';

function ProductDetailsPage() {
  const { id } = useParams();
  const location = useLocation();
  const { addToCart } = useCart(); 

  const [product, setProduct] = useState(location.state?.product || null);
  const [loading, setLoading] = useState(!product);
  const [showConfirmation, setShowConfirmation] = useState(false);

  useEffect(() => {
    if (!product) {
      const fetchProduct = async () => {
        setLoading(true);
        try {
          const allProducts = await getAllProducts();
          const found = allProducts.find((p) => p.id.toString() === id);
          setProduct(found || null);
        } catch (error) {
          console.error('Failed to fetch product:', error);
        } finally {
          setLoading(false);
        }
      };
      fetchProduct();
    }
  }, [id, product]);

  const handleAddToCart = () => {
    addToCart(product); 
    setShowConfirmation(true);
    setTimeout(() => setShowConfirmation(false), 3000);
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (!product) return <div className="not-found">Product not found.</div>;

  const price = product.price ? parseFloat(product.price).toFixed(2) : 'N/A';

  return (
    <div className="product-details-container">
      <div className="product-details-card">
        <div className="image-container">
          <img
            src={product.image_link}
            alt={product.name}
            className="details-image"
          />
        </div>
        <div className="info-container">
          <h1 className="details-title">{product.name}</h1>
          <p className="details-brand">Brand: {product.brand || 'Unknown'}</p>
          <p className="details-price">Price: ${price}</p>
          <p className="details-description">
            {product.description || 'No description available.'}
          </p>
          <div className="details-actions">
            <button className="add-to-cart-btn" onClick={handleAddToCart}>
            <div>Add to Cart</div>  
            </button>
            <Link to="/" className="back-btn">Back to Home</Link>
          </div>
        </div>
      </div>
      {showConfirmation && (
        <div className="cart-confirmation-message">
          Product added successfully! 🎉
        </div>
      )}
    </div>
  );
}

export default ProductDetailsPage;
