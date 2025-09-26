import React from "react";
import ProductImage from "./ProductImage";

const ProductCard = ({ product, onAddToCart, onBuyNow }) => {
  return (
    <div className="product-card">
      <ProductImage
        src={product.image}
        alt={product.productName}
        style={{ width: "200px", height: "150px", objectFit: "cover" }}
      />
      <h3>{product.productName}</h3>
      <p>{product.description?.substring(0, 80) || "No description"}...</p>
      <p>
        <b>₹{product.cost}</b> ({product.stockQuantity} {product.unit})
      </p>
      <p>
        <b>Vendor:</b> {product.vendor?.vendorName || "Unknown Vendor"} (
        {product.state}, {product.district}, {product.subLocation})
      </p>
      {onAddToCart && (
        <button onClick={() => onAddToCart(product)}>Add to Cart</button>
      )}
      {onBuyNow && <button onClick={() => onBuyNow(product)}>Buy Now</button>}
    </div>
  );
};

export default ProductCard;
