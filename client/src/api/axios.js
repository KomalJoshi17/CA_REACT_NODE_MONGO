import axios from "axios";

const API_BASE_URL = "http://localhost:5000";

export const api = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  withCredentials: false
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("ewaste_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
