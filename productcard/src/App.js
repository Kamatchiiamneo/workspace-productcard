import React from "react";
import ProductCard from "./components/ProductCard";

function App() {
  const productInfo = {
    name: "Wireless Headphones",
    price: 1200,
    available: true,
    description: "Noise-cancelling over-ear headphones with 20h battery life",
  };

  return (
    <div>
      <h1>Product Details</h1>
      <ProductCard productInfo={productInfo} />
    </div>
  );
}

export default App;
