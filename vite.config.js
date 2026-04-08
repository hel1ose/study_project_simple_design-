import { resolve } from 'path';
import { defineConfig } from 'vite';
import handlebars from 'vite-plugin-handlebars';

export default defineConfig({
  root: 'pages',               // исходники лежат в src/
  publicDir: '../assets',     // статические файлы (favicon и т.д.)

  build: {
    outDir: '../dist',        // результат сборки
    emptyOutDir: true,
    rollupOptions: {
      input: {
        // Каждая страница — отдельный вход
        main: resolve(__dirname, 'pages/index.html'),
        services: resolve(__dirname, 'pages/services.html'),
        // Позже добавите:
        // catalog: resolve(__dirname, 'src/pages/catalog.html'),
        // about: resolve(__dirname, 'src/pages/about.html'),
      },
    },
  },

  plugins: [
    handlebars({
      // Папка с HTML-партиалами (header, footer)
      partialDirectory: resolve(__dirname, 'src/partials'),
    }),
  ],
});