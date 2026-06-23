import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // GitHub Pages:
  // - For a user/organization site such as https://username.github.io, keep base as '/'.
  // - For a project site such as https://username.github.io/repository-name,
  //   change this to '/repository-name/' before running npm run build or npm run deploy.
  base: '/hayat/',
});
