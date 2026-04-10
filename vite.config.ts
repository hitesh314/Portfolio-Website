import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Allow Vite behind ngrok (any *.ngrok-free.app tunnel)
    allowedHosts: [".ngrok-free.app", "localhost"],
  },
});
