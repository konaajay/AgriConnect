import axios from "axios";

const API_URL = "http://localhost:8080/users";

// Register new user
export const registerUser = (user) => {
  return axios.post(API_URL, user);
};

// Get all users
export const getAllUsers = () => {
  return axios.get(API_URL);
};
