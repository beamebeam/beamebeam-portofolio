import { defineConfig } from "astro/config";

// SITE_URL = alamat final website, misalnya https://namamu.pages.dev
// Dipakai untuk link absolut (pratinjau saat link dibagikan).
export default defineConfig({
  site: process.env.SITE_URL || "http://localhost:4321",
  output: "static",
});
