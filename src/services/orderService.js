// import axios from "axios";
// import { getCurrentUser } from "./authService";

// const API_BASE = "http://localhost:3130/api/orders";
// const PAYMENT_BASE = "http://localhost:3130/api/payments";

// export const placeOrder = async (items) => {
//   const user = getCurrentUser();
//   if (!user) throw new Error("User not logged in");

//   const res = await axios.post(`${API_BASE}/place?userId=${user.id}`, items);
//   return res.data;
// };

// export const getUserOrders = async () => {
//   const user = getCurrentUser();
//   if (!user) throw new Error("User not logged in");

//   // Corrected URL
//   const res = await axios.get(`${API_BASE}/my-orders?userId=${user.id}`);
//   return res.data;
// };

// export const createOrder = async (amount) => {
//   const user = getCurrentUser();
//   if (!user) throw new Error("User not logged in");

//   const res = await axios.post(`${PAYMENT_BASE}/create-order`, { userId: user.id, amount });
//   return res.data;
// };

// export const verifyPayment = async (payload) => {
//   const res = await axios.post(`${PAYMENT_BASE}/verify-payment`, payload);
//   return res.data;
// };
import axios from "axios";
import { getCurrentUser } from "./authService";

const API_BASE = "http://localhost:3130/api/orders";
const PAYMENT_BASE = "http://localhost:3130/api/payments";

/**
 * Place an order (Buy Now or custom items)
 * @param {Array} items - Array of products to order [{ productId, productName, price, quantity }]
 * @param {Object|null} deliveryDto - Optional delivery information
 */
export const placeOrder = async (items, deliveryDto = null) => {
  const user = getCurrentUser();
  if (!user?.id) throw new Error("User not logged in");

  const payload = {
    items,
    deliveryDto,
  };

  const res = await axios.post(`${API_BASE}/place?userId=${user.id}`, payload);
  return res.data;
};

/**
 * Checkout the current cart
 * @param {Object|null} deliveryDto - Optional delivery info
 */
export const checkoutCart = async (deliveryDto = null) => {
  const user = getCurrentUser();
  if (!user?.id) throw new Error("User not logged in");

  const res = await axios.post(`${API_BASE}/checkout?userId=${user.id}`, deliveryDto || {});
  return res.data;
};

/**
 * Get orders for current logged-in user
 */
export const getUserOrders = async () => {
  const user = getCurrentUser();
  if (!user?.id) throw new Error("User not logged in");

  const res = await axios.get(`${API_BASE}/my-orders?userId=${user.id}`);
  return res.data;
};

/**
 * Create a payment order (Razorpay)
 * @param {Number} amount - Total amount in smallest currency unit (e.g., paise)
 */
export const createOrder = async (amount) => {
  const user = getCurrentUser();
  if (!user?.id) throw new Error("User not logged in");

  const res = await axios.post(`${PAYMENT_BASE}/create-order`, { userId: user.id, amount });
  return res.data;
};

/**
 * Verify payment after successful transaction
 * @param {Object} payload - Payment verification payload from Razorpay
 */
export const verifyPayment = async (payload) => {
  const res = await axios.post(`${PAYMENT_BASE}/verify-payment`, payload);
  return res.data;
};
