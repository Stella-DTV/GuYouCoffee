import path from "path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    host: "localhost", // Cố định localhost
    port: 5175, // Bạn có thể thay đổi cổng nếu cần
    open: true, // Tùy chọn để tự động mở trình duyệt
  },
});
