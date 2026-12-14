import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';

const png = readFileSync(process.argv[2]);
const counts = new Map();
createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const run = url.searchParams.get('run');
  const count = counts.get(run) ?? 0;
  res.setHeader('Cache-Control', 'no-store');
  if (url.pathname === '/count') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(count));
  } else if (url.pathname === '/icon.png') {
    counts.set(run, count + 1);
    setTimeout(() => {
      res.writeHead(200, { 'Content-Type': 'image/png' });
      res.end(png);
    }, 600);
  } else {
    res.writeHead(404).end();
  }
}).listen(18766, '127.0.0.1');
