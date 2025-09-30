import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Navbar.css';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import CartModal from './CartModal';
import 'bootstrap-icons/font/bootstrap-icons.css';

function Navbar() {
  const { cartItems } = useCart();
  const { user, logout } = useAuth();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const totalItems = cartItems.reduce((total, item) => total + (item.quantity || 1), 0);

  return (
    <nav className="navbar">
      <div className="navbar-content">
        
        <div className="navbar-logo">
          <Link to="/">
            <span className="logo-text">Écl</span>
            <svg
              className="logo-graphic"
              xmlns="http://www.w3.org/2000/svg"
              width="1em"
              height="1em"
              viewBox="0 0 24 24"
              strokeWidth="0"
              fill="currentColor"
              stroke="currentColor"
            >
              <path d="M10.97 18.067L12 22l1.03-3.933L17 18.067L15.97 14.133L12 15.267L8.03 14.133L7 18.067L10.97 18.067zM12 1.34L13.88 7.37L20.48 7.37L15.34 10.94L17.22 16.97L12 13.4L6.78 16.97L8.66 10.94L3.52 7.37L10.12 7.37L12 1.34z"></path>
            </svg>
            <span className="logo-text">t</span>
          </Link>
        </div>



        <div className={`navbar-links ${isMenuOpen ? "open" : ""}`}>
          <Link to="/" className="nav-link"><i className="bi bi-house-fill"></i> Home</Link>
          <Link to="/shop" className="nav-link"><i className="bi bi-shop"></i> Shop</Link>
          <Link to="/contact" className="nav-link"><i className="bi bi-emoji-wink-fill"></i> Contact Us</Link>
          {user && <Link to="/blog" className="nav-link"><i className="bi bi-chat-left-text-fill"></i> Blog</Link>}

          {user ? (
            <>
              <span className="nav-link">Hi, {user.username}</span>
              <button onClick={logout} className="nav-link logout-btn">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">Login</Link>
              <Link to="/signup" className="nav-link">SignUp</Link>
            </>
          )}
        </div>

        <div className="button-container">
          <button className="button" onClick={() => setIsCartOpen(true)}>
            <i className="bi bi-cart3 icon"></i>
            <span className="cart-count">{totalItems}</span>
          </button>
          
        </div>
                
               <Link to="/blog">
                  <img 
                    src="https://i.postimg.cc/0N4w3RXx/Congrats-You-have-found-this-cute-rare-pfp.jpg" 
                    alt="profile" 
                    className="profile-pic "
                  />
                </Link>
           
      </div>

      {isCartOpen && <CartModal isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />}
        <button 
          className="burger-toggle" 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <i className="bi bi-list"></i>
        </button>
   
    </nav>
  );
}

export default Navbar;
