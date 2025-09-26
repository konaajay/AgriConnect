import axios from "axios";

const API_BASE = "http://localhost:3130/api/experts";

const ExpertService = {
  // Auth
  login: (credentials) => axios.post(`${API_BASE}/login`, credentials),
  register: (data) => axios.post(`${API_BASE}/register`, data),

  // Admin actions
  getPendingExperts: () => axios.get(`${API_BASE}/pending`),
  approveExpert: (id) => axios.put(`${API_BASE}/approve/${id}`),
  rejectExpert: (id) => axios.put(`${API_BASE}/reject/${id}`),

  // Queries
  getAllQueries: () => axios.get(`${API_BASE}/queries`),
  respondToQuery: (expertId, responseDTO) =>
    axios.post(`${API_BASE}/responses?expertId=${expertId}`, responseDTO),

  // Submit query with optional images
  submitQuery: (payload, files, token) => {
    const formData = new FormData();
    formData.append("query", new Blob([JSON.stringify(payload)], { type: "application/json" }));

    if (files && files.length > 0) {
      files.forEach((file) => formData.append("images", file));
    }

    return axios.post(`${API_BASE}/queries`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    });
  },
};

export default ExpertService;
