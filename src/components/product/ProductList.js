import React from "react";
import ProductImage from "./ProductImage";

const ProductList = ({ products, onAddToCart, onBuyNow }) => {
  if (!products.length) return <p>No products found.</p>;

  return (
    <div className="product-grid">
      {products.map((p) => (
        <div key={p.id} className="product-card">
          <ProductImage src={p.image} alt={p.productName} style={{ width: "200px", height: "150px", objectFit: "cover" }} />
          <h3>{p.productName}</h3>
          <p>{p.description}</p>
          <p>
            <strong>{p.cost} Rs</strong> ({p.stockQuantity} {p.unit})
          </p>
          {onAddToCart && <button onClick={() => onAddToCart(p)}>Add to Cart</button>}
          {onBuyNow && <button onClick={() => onBuyNow(p)}>Buy Now</button>}
        </div>
      ))}
    </div>
  );
};

export default ProductList;
