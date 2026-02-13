import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  server: {
    port: 5173,
  },

  plugins: [react(),
    {
    name: 'shutdown-server',
    configureServer(server) {
      server.middlewares.use('/shutdown', async (req, res) => {
        if (req.method === 'POST') {
          res.end('Shutting down...');
          console.log('Shutting down Vite dev server...');

          // Proper shutdown
          await server.close();
          process.exit(0);
        }
      });
  }
}
    ],
})
