// src/components/admin/AdminService.js
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3130/api", // adjust if needed
});

// Vendors
export const getPendingVendors = () => api.get("/admins/pending/vendors");
export const approveVendor = (id) => api.put(`/admins/approve/vendor/${id}`);
export const rejectVendor = (id) => api.put(`/admins/reject/vendor/${id}`);

// Experts
export const getPendingExperts = () => api.get("/admins/pending/experts");
export const approveExpert = (id) => api.put(`/admins/approve/expert/${id}`);
export const rejectExpert = (id) => api.put(`/admins/reject/expert/${id}`);

export default api;
