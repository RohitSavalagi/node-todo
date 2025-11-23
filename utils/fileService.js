// utils/fileService.js
const fs = require("node:fs");
const path = require("node:path");

// Full path to todos.json
const filePath = path.join(__dirname, "..", "data", "todos.json");

/**
 * Reads todos.json and returns parsed JSON data.
 * callback(err, todos)
 */
function readTodos(callback) {
  fs.readFile(filePath, "utf8", (err, data) => {
    if (err) return callback(err);

    try {
      const todos = JSON.parse(data);
      callback(null, todos);
    } catch (parseError) {
      callback(parseError);
    }
  });
}

/**
 * Writes updated todo list into todos.json
 * callback(err)
 */
function writeTodos(todos, callback) {
  const json = JSON.stringify(todos, null, 2); // pretty print

  fs.writeFile(filePath, json, "utf8", (err) => {
    if (err) return callback(err);
    callback(null);
  });
}

module.exports = { readTodos, writeTodos };
