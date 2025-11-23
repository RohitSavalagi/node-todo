const http = require("node:http");
const handleTodoRoutes = require("./routes/todoRoutes");

// Create a local server to receive data from
const server = http.createServer((req, res) => {
  if (req.method === "GET" && req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: "ok" }));
    return;
  }

  const handeled = handleTodoRoutes(req, res);
  if (handeled) return;
  res.writeHead(404, { "Content-Type": "application/json" });
  res.end("route not found");
});

server.listen(8000);
