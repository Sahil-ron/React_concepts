import React from "react";
import Tshirt from "../assets/Tshirt.avif"
const Products = () => {
    
  const items = [
    { id: 1, name: Tshirt, price: 499 },
    { id: 2, name: "Jeans", price: 1299 },
    { id: 3, name: "Sneakers", price: 1999 },
  ];

  return (
    <div className="page">
      <h1>Products</h1>
      <div className="products">
        {items.map((item) => (
          <div key={item.id} className="product-card">
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>
            <button>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
