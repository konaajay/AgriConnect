import React, { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import ProductImage from "../components/product/ProductImage";
import { getImageUrl } from "../utils/imageUrl"; // ✅ import helper
import "./CartPage.css";

// CartItem component
const CartItem = ({ item, onRemove, onUpdateQty }) => {
  const handleIncrement = () => onUpdateQty(item.id, item.quantity + 1);
  const handleDecrement = () => {
    if (item.quantity > 1) onUpdateQty(item.id, item.quantity - 1);
  };
  const handleRemove = () => onRemove(item.id);

  return (
    <div className="cart-item">
      <ProductImage
        src={getImageUrl(item.image)} // ✅ use helper
        alt={item.name}
      />
      <div className="cart-item-info">
        <h4>{item.name}</h4>
        <p>₹{item.price}</p>
        <div className="quantity-controls">
          <button onClick={handleDecrement}>-</button>
          <span>{item.quantity}</span>
          <button onClick={handleIncrement}>+</button>
        </div>
      </div>
      <button onClick={handleRemove}>Remove</button>
    </div>
  );
};

// CartPage component
const CartPage = () => {
  const { cart, removeFromCart, updateQuantity, clearCart } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }
    localStorage.setItem("checkoutItems", JSON.stringify(cart));
    navigate("/checkout");
  };

  const validCart = useMemo(() => cart.filter(item => item.product), [cart]);

  const totalAmount = useMemo(() => {
    return validCart.reduce((acc, item) => {
      const price = item.product.cost ?? item.price ?? 0;
      return acc + price * (item.quantity ?? 1);
    }, 0);
  }, [validCart]);

  return (
    <div className="cart-page">
      <h1>My Cart</h1>

      {validCart.length === 0 ? (
        <p>
          Your cart is empty. Go to{" "}
          <span
            onClick={() => navigate("/products")}
            style={{ cursor: "pointer", textDecoration: "underline" }}
          >
            Products
          </span>{" "}
          to add items.
        </p>
      ) : (
        <>
          {validCart.map(item => (
            <CartItem
              key={item.product.id}
              item={{
                id: item.product.id,
                name: item.product.productName ?? "Unknown Product",
                price: item.product.cost ?? item.price ?? 0,
                quantity: item.quantity ?? 1,
                image: item.product.image ?? "",
              }}
              onRemove={removeFromCart}
              onUpdateQty={updateQuantity}
            />
          ))}

          <h3>Total: ₹{totalAmount}</h3>
          <button onClick={clearCart}>Clear Cart</button>
          <button onClick={handleCheckout}>Proceed to Checkout</button>
        </>
      )}
    </div>
  );
};

export default CartPage;
