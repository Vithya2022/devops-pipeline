const http = require('http');
http.createServer((req, res) => {
  res.end('Hello from DevOps Pipeline! v2\n');
}).listen(3000);
