import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import { getAllProducts } from '../api/makeupApi';
import '../styles/HomePage.css';

function HomePage() {
  const [productList, setProductList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filteredProducts, setFilteredProducts] = useState([]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [maxPrice, setMaxPrice] = useState('');

useEffect(() => {
  const fetchProducts = async () => {
    try {
      const data = await getAllProducts();

      
      const cleanedData = (data || []).filter(product => {
        const price = parseFloat(product.price);

        return (
          product.name &&              
          product.category &&          
          product.image_link &&        
          !isNaN(price) && price > 0   
        );
      });

      setProductList(cleanedData);
    } catch (error) {
      console.error("Failed to fetch products:", error);
    } finally {
      setLoading(false);
    }
  };
  fetchProducts();
}, []);


  useEffect(() => {
    const filtered = productList.filter(product => {
      const productName = product.name || product.title || ''; 
      const matchesSearch = productName.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      const matchesPrice = !maxPrice || product.price <= parseFloat(maxPrice);
      return matchesSearch && matchesCategory && matchesPrice;
    });
    setFilteredProducts(filtered);
  }, [productList, searchTerm, selectedCategory, maxPrice]);

  if (loading) return <div className="loading">Loading...</div>;

  const categories = ['All', ...new Set(productList.map(p => p.category).filter(Boolean))];

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('All');
    setMaxPrice('');
  };

  return (
    <div className="home-page">
            <div className="search-filter-section">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          className="filter-input"
        />
        <select
          value={selectedCategory}
          onChange={e => setSelectedCategory(e.target.value)}
          className="filter-select"
        >
          {categories.map((cat, idx) => (
            <option key={idx} value={cat}>{cat}</option>
          ))}
        </select>
        <input
          type="number"
          placeholder="Max Price"
          value={maxPrice}
          onChange={e => setMaxPrice(e.target.value)}
          className="filter-input"
        />
        <button className="reset-button" onClick={resetFilters}>Reset Filters</button>
      </div>
      <div className="hero-section">
        <div className="hero-content">
          <h2>Discover The Secrets<br />Of Beauty</h2>
          <p>Explore our wide range of organic and natural beauty products.</p>
          <button className="btn">
            <span className="btn__visible">Shop Now</span>
            <span className="btn__invisible">Only 2 Left</span>
          </button>
        </div>
      </div>


      <div className="two-images-section">
        <div className="small-image-card natural-beauty">
          <h3>Natural Beauty Collection</h3>
          <button className="btn">
            <span className="btn__visible">Shop Now</span>
            <span className="btn__invisiblel">Only 2 Left</span>
          </button>
        </div>
        <div className="small-image-card hair-mask">
          <h3>Hair Mask</h3>
          <button className="btn">
            <span className="btn__visible">Shop Now</span>
            <span className="btn__invisiblel">Only 2 Left</span>
          </button>
        </div>
      </div>

      <div className="featured-products-section">
        <h2>Featured Products</h2>
        <div className="products-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <p>No products found.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default HomePage;
