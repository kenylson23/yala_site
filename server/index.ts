import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import apiRoutes from './routes';

const isProduction = process.env.NODE_ENV === 'production';
const PORT = Number(process.env.PORT) || 5000;

async function createServer() {
  const app = express();

  // Middleware for parsing JSON
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // API routes
  app.use(apiRoutes);

  if (!isProduction) {
    // Development: Use Vite's dev server with middleware mode
    const vite = await createViteServer({
      configFile: path.resolve(import.meta.dirname, '../vite.config.ts'),
      root: path.resolve(import.meta.dirname, '../client'),
      server: { middlewareMode: true },
      appType: 'spa'
    });

    // Use vite's connect instance as middleware
    app.use(vite.middlewares);
  } else {
    // Production: Serve static files
    const distPath = path.resolve(import.meta.dirname, '../client/dist');
    app.use(express.static(distPath));
    
    // Fallback to index.html for SPA routes
    app.get('*', (req, res) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`\n  ➜  Local:   http://localhost:${PORT}/`);
    console.log(`  ➜  Network: http://0.0.0.0:${PORT}/\n`);
  });
}

createServer().catch(console.error);