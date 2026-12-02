const http = require("http");
const port = process.env.PORT || 3000;
http.createServer((req, res) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.url}`);
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("hello from bt-sample\n");
}).listen(port, "0.0.0.0", () => console.log(`listening on ${port}`));
