import React, { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';
import { getAllProducts } from '../api/makeupApi';
import '../styles/ShopPage.css';

function ShopPage({ searchTerm }) {
  const [productList, setProductList] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [maxPrice, setMaxPrice] = useState("");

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
}, []);;

  useEffect(() => {
    const filtered = productList.filter(product => {
      const title = product.title || '';
      const category = product.category || '';
      const price = parseFloat(product.price) || 0;

      const matchesSearch = searchTerm 
        ? title.toLowerCase().includes(searchTerm.toLowerCase()) 
        : true;

      const matchesCategory = selectedCategory === 'All' || category === selectedCategory;
      const matchesPrice = !maxPrice || price <= parseFloat(maxPrice);

      return matchesSearch && matchesCategory && matchesPrice;
    });

    setFilteredProducts(filtered);
  }, [searchTerm, selectedCategory, maxPrice, productList]);

  if (loading) return <div>Loading products...</div>;

  const categories = [...new Set(productList.map(p => p.category || ''))].filter(c => c);

  return (
    <div className="shop-page">
      <h2>Shop All Products</h2>

      <div className="filters">
        <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
          <option value="All">All Categories</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Max Price"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
        />
      </div>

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
  );
}

export default ShopPage;
