import React, { useEffect, useState } from "react";
import ProductImage from "./product/ProductImage";

const CartItem = ({ item, onUpdateQty, onRemove }) => {
  const [animateQty, setAnimateQty] = useState(false);

  const handleIncrement = () => {
    onUpdateQty(item.product.id, item.quantity + 1);
    setAnimateQty(true);
  };

  const handleDecrement = () => {
    if (item.quantity > 1) {
      onUpdateQty(item.product.id, item.quantity - 1);
      setAnimateQty(true);
    }
  };

  useEffect(() => {
    if (animateQty) {
      const timer = setTimeout(() => setAnimateQty(false), 300);
      return () => clearTimeout(timer);
    }
  }, [animateQty]);

  return (
    <div className="cart-item">
      <ProductImage src={item.product.image} alt={item.product.productName} className="cart-item-image" />

      <div className="cart-item-info">
        <h4>{item.product.productName}</h4>
        <p>₹{item.product.cost}</p>

        <div className="quantity-controls">
          <button onClick={handleDecrement} className="btn-qty">-</button>
          <span className={`quantity ${animateQty ? "pop" : ""}`}>{item.quantity}</span>
          <button onClick={handleIncrement} className="btn-qty">+</button>
        </div>

        <p>Total: ₹{(item.product.cost * item.quantity).toFixed(2)}</p>

        <button onClick={() => onRemove(item.product.id)} className="btn-remove">
          Remove
        </button>
        
      </div>
    </div>
  );
};

export default CartItem;
