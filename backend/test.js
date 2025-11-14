import http from 'http';
const server = http.createServer((req, res) => {
  res.end(' Test server working');
});
server.listen(9090, '127.0.0.1', () => {
  console.log(' Test HTTP server running at http://127.0.0.1:9090');
});
