import { defineConfig } from 'astro/config';
import tailwind from "@tailwindcss/vite";
import react from "@astrojs/react";

// https://astro.build/config
export default defineConfig({
  site: 'https://maracuyan.github.io',
  base: '/mptb',
  integrations: [react()],
  vite: {
    plugins: [tailwind()]
  }
});
