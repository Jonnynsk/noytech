import vitePugPlugin from "vite-plugin-pug-transformer";

import { resolve } from "path";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [vitePugPlugin()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "src/index.html"),
        services: resolve(__dirname, "src/services.html"),
        about: resolve(__dirname, "src/about.html"),
        serviceCategory: resolve(__dirname, "src/serviceCategory.html"),
        ourTeam: resolve(__dirname, "src/ourTeam.html"),
        serviceDetail: resolve(__dirname, "src/serviceDetail.html"),
        newsDetail: resolve(__dirname, "src/newsDetail.html"),
        reviewsClients: resolve(__dirname, "src/reviews-clients.html"),
        contacts: resolve(__dirname, "src/contacts.html"),
        career: resolve(__dirname, "src/career.html"),
        ["404"]: resolve(__dirname, "src/404.html"),
        news: resolve(__dirname, "src/news.html"),
        markup: resolve(__dirname, "src/markup.html"),
        text: resolve(__dirname, "src/text.html"),
        cases: resolve(__dirname, "src/cases.html"),
        casesDetail: resolve(__dirname, "src/casesDetail.html"),
        calculator: resolve(__dirname, "src/calculator.html"),
      },
      output: {
        entryFileNames: `assets/[name].js`,
        chunkFileNames: `assets/[name]-[hash].js`,
        assetFileNames: `assets/[name].[ext]`,
      },
    },
    outDir: resolve(__dirname, "dist"),
    modulePreload: false,
    emptyOutDir: true,
  },
  root: resolve(__dirname, "src"),
  publicDir: resolve(__dirname, "public"),
});
