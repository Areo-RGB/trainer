import path from 'path';

import tailwindcss from '@tailwindcss/vite'; // eslint-disable-line import/no-unresolved
import react from '@vitejs/plugin-react'; // eslint-disable-line import/no-unresolved
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      react: path.resolve(process.cwd(), 'node_modules/react'),
      'react-dom': path.resolve(process.cwd(), 'node_modules/react-dom'),
    },
  },
});
