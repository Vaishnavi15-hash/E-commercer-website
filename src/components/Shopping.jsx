import React, { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import "./Shopping.css";

const Shopping = () => {
  const [apiData, setApiData] = useState([]);
  const [searchInput, setSearchInput] = useState("");

  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const selectedCategory = queryParams.get("category");

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((res) => setApiData(res))
      .catch((err) => console.log(err));
  }, []);

  const addToCart = (product) => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    const exists = storedCart.find((item) => item.id === product.id);

    let updatedCart;
    if (exists) {
      updatedCart = storedCart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    } else {
      updatedCart = [...storedCart, { ...product, quantity: 1 }];
    }

    localStorage.setItem("cart", JSON.stringify(updatedCart));
    alert("Product added to cart!");
  };

  return (
    <div className="body">
      <h1>🛍️ Shopping Page</h1>

      <Link to="/cart" className="cart-link">
        🛒 Go to Cart
      </Link>

      <div className="search-wrapper">
        <input
          type="text"
          placeholder="Search products"
          className="search-input"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
        />
      </div>

      <div className="product-wrapper">
        {apiData.length > 0 ? (
          apiData
            .filter((item) => {
              const matchesCategory = selectedCategory
                ? item.category === selectedCategory
                : true;
              const matchesSearch =
                searchInput === ""
                  ? true
                  : item.title.toLowerCase().includes(searchInput.toLowerCase());
              return matchesCategory && matchesSearch;
            })
            .map((data) => (
              <div key={data.id} className="product-card">
                <p>#{data.id}</p>
                <div className="image-wrapper">
                  <img src={data.image} alt={data.title} />
                </div>
                <h3 className="product-name">{data.title}</h3>
                <div className="catprice-wrapper">
                  <p className="product-category">{data.category}</p>
                  <p className="product-price">₹{data.price}</p>
                </div>
                <button onClick={() => addToCart(data)}>Add to Cart</button>
              </div>
            ))
        ) : (
          <p>Loading...</p>
        )}
      </div>
    </div>
  );
};

export default Shopping;
