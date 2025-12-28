import React from "react";

export default function ProductList({ products, onProductSelect }) {
  console.log("📦 ProductList re-render");

  return (
    <div>
      <h3>Products</h3>
      {products.slice(0, 5).map((product) => (
        <div key={product.id}>
          {product.name} - ${product.price}
          <button onClick={() => onProductSelect(product)}>
            Select
          </button>
        </div>
      ))}
    </div>
  );
}
