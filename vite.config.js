import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // base оставлен по умолчанию ("/") — для локального запуска и Vercel.
  // Для GitHub Pages внутри подкаталога собирайте так:
  //   npm run build -- --base=/el-papel-shop/
});
