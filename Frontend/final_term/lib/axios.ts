// lib/axios.ts
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000", 
  headers: {
    'Content-Type': 'application/json',
  }
});

// No interceptors needed for a "normal" unprotected login
export default api;