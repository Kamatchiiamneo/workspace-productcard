import React from "react";

const ProductCard = ({ productInfo }) => {
  // check price
  const category =
    productInfo.price >= 1000 ? "Premium Product" : "Regular Product";

  return (
    <div>
      <h2>{productInfo.name}</h2>
      <p>Price: ₹{productInfo.price}</p>
      <p>Availability: {productInfo.available ? "In Stock" : "Out of Stock"}</p>
      <p>{productInfo.description}</p>
      <p>Category: {category}</p>
    </div>
  );
};

export default ProductCard;
