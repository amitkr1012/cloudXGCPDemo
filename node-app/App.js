const http = require('http');
const server = http.createServer((req, res) => {
  res.end('Hello from GCP DevOps!');
});
server.listen(8080);