// Stonebrooke website server.
// Development: Express + Vite middleware (HMR) on PORT.
// Production: serves the pre-rendered static build from dist/ with no database.
import express from 'express';
import { createServer } from 'node:http';
import { existsSync } from 'node:fs';
import { join, resolve, sep } from 'node:path';
import { createServer as createViteServer } from 'vite';

const isProduction = process.env.NODE_ENV === 'production';
const root = resolve(import.meta.dirname, '..');
const distDir = join(root, 'dist');
const notFoundPage = join(distDir, '404.html');
const port = Number(process.env.PORT) || 3000;
const host = process.env.HOST || '0.0.0.0';

const app = express();
app.disable('x-powered-by');

app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  if (isProduction) {
    res.setHeader(
      'Content-Security-Policy',
      "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; " +
        "font-src 'self' https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self'; " +
        "base-uri 'self'; form-action 'self'; frame-ancestors 'none'",
    );
  }
  next();
});

const api = express.Router();
api.use((_req, res, next) => {
  res.setHeader('Cache-Control', 'no-store');
  next();
});
api.get('/health', (_req, res) => res.json({ ok: true, service: 'stonebrooke-website' }));
api.use((_req, res) => res.status(404).json({ error: 'not_found' }));
app.use('/api', api);

async function start() {
  const httpServer = createServer(app);
  let vite;

  if (isProduction) {
    if (!existsSync(join(distDir, 'index.html'))) {
      throw new Error('No production build found. Run "pnpm build" before starting in production.');
    }

    app.use(
      express.static(distDir, {
        index: false,
        redirect: false,
        setHeaders(res, filePath) {
          if (filePath.startsWith(join(distDir, 'assets') + sep)) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          } else if (filePath.endsWith('.html')) {
            res.setHeader('Cache-Control', 'no-cache');
          } else if (/[\\/](media|preprints|data|code)[\\/]/.test(filePath.slice(distDir.length))) {
            res.setHeader('Cache-Control', 'public, max-age=86400');
          }
        },
      }),
    );

    // Each pre-rendered route is a directory with its own index.html. The
    // fallback below serves those without redirects and answers unknown paths
    // with the real 404 page and an HTTP 404 status.
    app.get(/.*/, (req, res, next) => {
      let pathname;
      try {
        pathname = decodeURIComponent(new URL(req.originalUrl, 'http://localhost').pathname);
      } catch {
        return next();
      }
      if (pathname.includes('\0')) return next();
      const candidate = resolve(distDir, `.${pathname}`, 'index.html');
      if (candidate.startsWith(distDir + sep) && existsSync(candidate)) {
        res.setHeader('Cache-Control', 'no-cache');
        return res.sendFile(candidate);
      }
      return res.status(404).type('html').sendFile(notFoundPage);
    });
  } else {
    vite = await createViteServer({
      root,
      configFile: resolve(root, 'vite.config.ts'),
      server: { middlewareMode: { server: httpServer }, ws: { server: httpServer } },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  httpServer.listen(port, host, () => {
    console.log(
      `Stonebrooke website (${isProduction ? 'production' : 'development'}) listening on http://localhost:${port}`,
    );
  });

  const shutdown = () => {
    httpServer.close(async () => {
      await vite?.close();
      process.exit(0);
    });
  };
  process.once('SIGINT', shutdown);
  process.once('SIGTERM', shutdown);
}

start().catch((error) => {
  console.error('Server failed to start:', error?.message ?? error);
  process.exitCode = 1;
});
