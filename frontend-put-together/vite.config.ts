import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],

  server: {
    proxy: {
      "/api": {
        target: "http://localhost:8080",
        changeOrigin: true,
        secure: false,
      },
    },
  },

  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) return;

          // Shared editor utilities and icons.
          if (
            id.includes("@ckeditor/ckeditor5-utils/") ||
            id.includes("@ckeditor/ckeditor5-icons/")
          ) {
            return "editor-utils";
          }

          // Document model and editing engine.
          if (id.includes("@ckeditor/ckeditor5-engine/")) {
            return "editor-engine";
          }

          // Keep the remaining editor framework and features together.
          if (
            id.includes("@ckeditor/") ||
            id.includes("/ckeditor5/")
          ) {
            return "editor-features";
          }
        },
      },
    },
  },
});