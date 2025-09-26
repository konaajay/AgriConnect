import React, { useState, useMemo, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import ProductImage from "../components/product/ProductImage";
import { createOrder, verifyPayment } from "../services/PaymentService";
import { getImageUrl } from "../utils/imageUrl"; // ✅ Import helper

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { cart, clearCart } = useCart();
  const { user } = useAuth();

  const storedItems = cart.map(item => ({
    id: item.product.id,
    name: item.product.productName,
    price: item.product.cost ?? 0,
    quantity: item.quantity,
    image: item.product.image
  }));

  const [shipping, setShipping] = useState({
    name: "", address: "", city: "", state: "", zip: "", phone: "", email: ""
  });

  const [debugInfo, setDebugInfo] = useState({});

  const totalAmount = useMemo(
    () => storedItems.reduce((acc, item) => acc + item.price * item.quantity, 0),
    [storedItems]
  );

  useEffect(() => {
    const localStorageUser = JSON.parse(localStorage.getItem("currentUser"));
    const authContextUser = user;
    
    setDebugInfo({
      'AuthContext User': authContextUser,
      'LocalStorage User': localStorageUser
    });
  }, [user]);

  const handleChange = (e) =>
    setShipping({ ...shipping, [e.target.name]: e.target.value });

  const handlePayment = async () => {
    for (let key in shipping) if (!shipping[key]) { alert("Fill all shipping details!"); return; }
    if (storedItems.length === 0) { alert("Cart empty!"); return; }

    const localStorageUser = JSON.parse(localStorage.getItem("currentUser"));
    let userId = localStorageUser?.id || localStorageUser?._id || user?.id || user?._id;

    if (!userId) { 
      alert("User not logged in or user ID not found!"); 
      return; 
    }

    const amountPaise = totalAmount * 100;

    try {
      const orderResp = await createOrder(amountPaise, userId);
      const orderData = orderResp.data;

      const options = {
        key: process.env.REACT_APP_RAZORPAY_KEY,
        amount: orderData.amount,
        currency: orderData.currency || "INR",
        order_id: orderData.id,
        name: "AgriConnect",
        description: "Order Payment",
        prefill: {
          name: shipping.name,
          email: shipping.email,
          contact: shipping.phone
        },
        handler: async (response) => {
          try {
            const verifyResp = await verifyPayment(response);
            if (verifyResp.data.status === "success") {
              clearCart();
              navigate("/paymentsuccess", { state: { order: { items: storedItems, totalAmount } } });
            } else {
              alert("Payment verification failed!");
            }
          } catch (err) {
            console.error(err);
            alert("Payment verification request failed!");
          }
        },
        modal: { ondismiss: () => console.log("Payment popup closed") },
        theme: { color: "#4CAF50" }
      };

      new window.Razorpay(options).open();
    } catch (err) {
      console.error(err);
      alert("Could not initiate payment. Check console.");
    }
  };

  if (storedItems.length === 0) return <p>Your cart is empty.</p>;

  return (
    <div className="checkout-page container">
      <h1>Checkout</h1>

      {/* Debug info */}
      <div style={{ background: '#f5f5f5', padding: '10px', marginBottom: '20px', border: '1px solid #ccc' }}>
        <h4>Debug Information:</h4>
        <pre>{JSON.stringify(debugInfo, null, 2)}</pre>
      </div>

      <h2>Shipping Details</h2>
      <form className="shipping-form">
        {Object.keys(shipping).map(key => (
          <input
            key={key}
            type={key === "email" ? "email" : "text"}
            name={key}
            placeholder={key}
            value={shipping[key]}
            onChange={handleChange}
          />
        ))}
      </form>

      <h2>Order Summary</h2>
      {storedItems.map(item => (
        <div key={item.id} className="order-item d-flex align-items-center mb-2">
          {/* ✅ Use getImageUrl here */}
          <ProductImage
            src={getImageUrl(item.image)}
            alt={item.name}
            style={{ width: 80, height: 80, marginRight: 10 }}
          />
          <div>
            <p>{item.name}</p>
            <p>Qty: {item.quantity}</p>
            <p>Price: ₹{item.price}</p>
          </div>
        </div>
      ))}

      <h3>Total: ₹{totalAmount}</h3>
      <button className="btn btn-success my-3" onClick={handlePayment}>
        Proceed to Payment
      </button>
    </div>
  );
};

export default CheckoutPage;
