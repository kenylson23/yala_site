import { createServer } from 'vite';
import path from 'path';

async function createViteServer() {
  const vite = await createServer({
    configFile: path.resolve(import.meta.dirname, '../vite.config.ts'),
    root: path.resolve(import.meta.dirname, '../client'),
    server: {
      host: '0.0.0.0',
      port: 5000,
      allowedHosts: "all"
    }
  });

  await vite.listen();
  vite.printUrls();
}

createViteServer().catch(console.error);