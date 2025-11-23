# Node.js Todo API (No Frameworks)

A simple CRUD (Create, Read, Update, Delete) Todo API built using **core Node.js**, without any Express or frameworks.  
This project demonstrates manual routing, manual request body parsing, and file-based data storage.

---

## 🚀 Features
- Pure Node.js HTTP server
- CRUD operations for todos
- Manual routing using Regex
- Body parsing without middleware
- File-based database (todos.json)
- Modular route structure

---

## 📁 Project Structure
#project/
server.js # Main HTTP server
routes/
todoRoutes.js # All Todo routes
data/
todos.json # File-based database# 📁 Project Structure

## 📦 Installation
git clone <repo-url>
cd project
npm init -y # optional
node server.js

---

## 🔥 API Endpoints

### GET /todos  
Returns all todos.

### GET /todo/:id  
Returns a single todo.

### POST /todo  
Creates a new todo.  
Example body:
{ "title": "Learn Node" }

### PUT /todo/:id  
Updates a todo.

### DELETE /todo/:id  
Deletes a todo.

---

## 📝 Notes
- No external libraries used  
- Focuses on understanding Node.js internals  
- Great learning project before Express.js  

