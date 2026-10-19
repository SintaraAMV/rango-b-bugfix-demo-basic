import http from 'node:http';
import { pathToFileURL } from 'node:url';
import { createOrder } from './orderService.js';

async function readJson(req) {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  return JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
}

export function buildServer() {
  return http.createServer(async (req, res) => {
    if (req.method === 'POST' && req.url === '/orders') {
      try {
        const payload = await readJson(req);
        const order = createOrder(payload);
        res.writeHead(201, { 'content-type': 'application/json' });
        res.end(JSON.stringify(order));
      } catch (error) {
        res.writeHead(500, { 'content-type': 'application/json' });
        res.end(JSON.stringify({ error: error.message }));
      }
      return;
    }

    res.writeHead(404, { 'content-type': 'application/json' });
    res.end(JSON.stringify({ error: 'not found' }));
  });
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = Number(process.env.PORT || 3000);
  buildServer().listen(port, () => {
    console.log(`Bugfix Express demo listening on http://localhost:${port}`);
  });
}
