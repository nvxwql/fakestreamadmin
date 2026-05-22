const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js':   'application/javascript',
  '.css':  'text/css',
  '.json': 'application/json',
};

http.createServer((req, res) => {
  // /admin or /admin.html or / → serve admin.html
  let filePath = req.url === '/' || req.url === '/admin' || req.url === '/admin.html'
    ? './admin.html'
    : '.' + req.url;

  const ext = path.extname(filePath);
  const contentType = MIME[ext] || 'text/html; charset=utf-8';

  fs.readFile(filePath, (err, data) => {
    if (err) {
      fs.readFile('./admin.html', (e2, d2) => {
        if (e2) { res.writeHead(404); res.end('Not found'); return; }
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(d2);
      });
      return;
    }
    res.writeHead(200, { 'Content-Type': contentType });
    res.end(data);
  });
}).listen(PORT, () => {
  console.log('FakeStream Admin running on port ' + PORT);
});
