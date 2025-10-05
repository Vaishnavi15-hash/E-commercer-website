import React, { useEffect, useState } from "react";
import "./home.css";
import { Link, useNavigate } from "react-router-dom";

const Home = () => {
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch categories dynamically from Fake Store API
    fetch("https://fakestoreapi.com/products/categories")
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch((err) => console.log(err));
  }, []);

  const handleCategoryClick = (category) => {
    // Navigate to shopping page with selected category as query param
    navigate(`/shopping?category=${category}`);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>🛍️ Home</h1>
      <p>Select a category to browse products</p>

      <div className="link-wrapper">
        {categories.length > 0 ? (
          categories.map((cat) => (
            <div
              key={cat}
              onClick={() => handleCategoryClick(cat)}
              style={{ cursor: "pointer" }}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </div>
          ))
        ) : (
          <p>Loading categories...</p>
        )}
      </div>

      {/* Optional direct link to all products */}
      <div className="link-wrapper" style={{ marginTop: "30px" }}>
  <div>
    <Link to="/shopping">
      All Products
    </Link>
  </div>
</div>
    </div>
  );
};

export default Home;
