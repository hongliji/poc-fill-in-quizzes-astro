import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  output: 'static',
  base: '/poc-fill-in-quizzes-astro',
  vite: {
    plugins: [tailwindcss()],
  },
});
