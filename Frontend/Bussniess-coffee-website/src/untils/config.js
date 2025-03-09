import axios from "axios";

// Tạo instance của axios với baseURL
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL, // Thay bằng API của bạn
  headers: {
    "Content-Type": "application/json",
  },
});
