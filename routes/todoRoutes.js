const { readTodos, writeTodos } = require("../utils/fileService");

function handleTodoRoutes(req, res) {
  // =======================
  // DELETE /todo/:id
  // =======================
  if (req.method === "DELETE" && req.url.match(/\/todo\/(\d+)/)) {
    const [, id] = req.url.match(/\/todo\/(\d+)/);

    readTodos((err, todos) => {
      if (err) {
        res.writeHead(500, { "Content-Type": "application/json" });
        res.end(
          JSON.stringify({ message: "Internal server error", error: err }),
        );
        return;
      }

      const filtered = todos.filter((item) => item.id != id);

      if (filtered.length === todos.length) {
        res.writeHead(404, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ message: "Requested Todo id not found" }));
        return;
      }

      writeTodos(filtered, (err) => {
        if (err) {
          res.writeHead(500, { "Content-Type": "application/json" });
          res.end(
            JSON.stringify({ message: "Could not update file", error: err }),
          );
          return;
        }

        res.writeHead(204, { "Content-Type": "application/json" });
        res.end(JSON.stringify(filtered));
      });
    });

    return true;
  }

  // =======================
  // POST /todo
  // =======================
  if (req.method === "POST" && req.url.match(/\/todo\b/)) {
    const chunks = [];

    req.on("data", (chunk) => chunks.push(chunk));

    req.on("end", () => {
      const body = Buffer.concat(chunks).toString();
      const input = JSON.parse(body);

      if (!input?.title?.trim()) {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ message: "Title is required" }));
        return;
      }

      readTodos((err, todos) => {
        if (err) {
          res.writeHead(500, { "Content-Type": "application/json" });
          res.end(
            JSON.stringify({ message: "Internal server error", error: err }),
          );
          return;
        }

        // Add new todo
        input.id = todos.length + 1;

        const updated = [...todos, input];

        writeTodos(updated, (err) => {
          if (err) {
            res.writeHead(500, { "Content-Type": "application/json" });
            res.end(
              JSON.stringify({ message: "Could not write file", error: err }),
            );
            return;
          }

          res.writeHead(201, { "Content-Type": "application/json" });
          res.end(JSON.stringify(updated));
        });
      });
    });

    return true;
  }

  // =======================
  // PUT /todo/:id
  // =======================
  if (req.method === "PUT" && req.url.match(/\/todo\/(\d+)/)) {
    const [, id] = req.url.match(/\/todo\/(\d+)/);
    const chunks = [];

    req.on("data", (chunk) => chunks.push(chunk));

    req.on("end", () => {
      const body = Buffer.concat(chunks).toString();
      const updateFields = JSON.parse(body);

      readTodos((err, todos) => {
        if (err) {
          res.writeHead(500, { "Content-Type": "application/json" });
          res.end(
            JSON.stringify({ message: "Internal server error", error: err }),
          );
          return;
        }

        let found = false;

        const updated = todos.map((item) => {
          if (item.id == id) {
            found = true;
            return { ...item, ...updateFields };
          }
          return item;
        });

        if (!found) {
          res.writeHead(404, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ message: "Todo id not found" }));
          return;
        }

        writeTodos(updated, (err) => {
          if (err) {
            res.writeHead(500, { "Content-Type": "application/json" });
            res.end(
              JSON.stringify({ message: "Could not write file", error: err }),
            );
            return;
          }

          res.writeHead(200, { "Content-Type": "application/json" });
          res.end(JSON.stringify(updated));
        });
      });
    });

    return true;
  }

  // =======================
  // GET /todo/:id
  // =======================
  if (req.method === "GET" && req.url.match(/\/todo\/(\d+)/)) {
    const [, id] = req.url.match(/\/todo\/(\d+)/);

    readTodos((err, todos) => {
      if (err) {
        res.writeHead(500, { "Content-Type": "application/json" });
        res.end(
          JSON.stringify({ message: "Internal server error", error: err }),
        );
        return;
      }

      const found = todos.find((item) => item.id == id);

      if (!found) {
        res.writeHead(404, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ message: `Todo id ${id} not found` }));
        return;
      }

      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(found));
    });

    return true;
  }

  // =======================
  // GET /todos
  // =======================
  if (req.method === "GET" && req.url === "/todos") {
    readTodos((err, todos) => {
      if (err) {
        res.writeHead(500, { "Content-Type": "application/json" });
        res.end(
          JSON.stringify({ message: "Internal server error", error: err }),
        );
        return;
      }

      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(todos));
    });

    return true;
  }

  return false; // not handled
}

module.exports = handleTodoRoutes;
