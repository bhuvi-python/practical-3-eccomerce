import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [query, setQuery] = useState("");
  const [products, setProducts] = useState([]);

  useEffect(() => {
    if (query.length > 0) {
      const delay = setTimeout(() => {
        axios
          .get(`http://127.0.0.1:8000/api/search/?q=${query}`)
          .then((res) => setProducts(res.data))
          .catch((err) => console.log(err));
      }, 500);

      return () => clearTimeout(delay);
    } else {
      setProducts([]);
    }
  }, [query]);

  return (
    <div className="container">
      
      {/* 🛒 Header */}
      <h1>🛒 ShopEase</h1>
      <p className="subtitle">Search your favorite products instantly</p>

      {/* 🔍 Search Bar */}
      <input
        type="text"
        placeholder="Search products (mobile, laptop, sony...)"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="search"
      />

      {/* 📦 Product Grid */}
      <div className="grid">
        {products.length > 0 ? (
          products.map((item) => (
            <div key={item.id} className="card">
              
              {item.image && (
                <img
                  src={`http://127.0.0.1:8000${item.image}`}
                  alt={item.name}
                />
              )}

              <h3>{item.name}</h3>
              <p>₹{item.price}</p>
              <span>{item.category}</span>
            </div>
          ))
        ) : (
          query && (
            <p className="empty">
              🔍 No products found for "{query}"
            </p>
          )
        )}
      </div>
    </div>
  );
}

export default App;