const http = require('node:http');

const student = { name: 'Abdul Wasay', id: 'SE241073' };

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify({ message: 'DevOps assignment app is running', ...student }));
});

const port = Number(process.env.PORT) || 3000;
server.listen(port, '0.0.0.0', () => {
  console.log(`App listening on port ${port}`);
});
