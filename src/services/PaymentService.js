import axios from "axios";

const API_BASE = "http://localhost:3130/api/payments";

// Create order on backend
export const createOrder = (amount, userId) => axios.post(`${API_BASE}/create-order`, { amount, userId });

export const verifyPayment = (payload) =>axios.post(`${API_BASE}/verify-payment`, payload);
