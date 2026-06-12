// Express : express is a web application framework for Node.js, designed for building web applications and APIs. It provides a robust set of features for web and mobile applications, making it easier to manage routes, handle requests and responses
// Postman : Postman is a popular API development and testing tool that allows developers to create, test, and document APIs. It provides a user-friendly interface for sending HTTP requests, inspecting responses, and organizing API workflows.

// commands in terminal: node app.js vs nodemon app.js
// 🟢 node app.js
// Runs file once
// Stops after execution
// node app.js
// 👉 If you change code → must restart manually
// 🔵 nodemon app.js
// Watches file for changes 👀
// Auto restarts server when changes detected
// nodemon app.js

// 🚀 What is Express.js?

// Express.js is a minimal web framework for Node.js used to build:

// APIs (REST APIs)
// Web servers
// Backend logic

// 👉 Think of it like:

// Node.js = engine
// Express = steering wheel (makes things easy)

// 📦 Installing Express
// npm init -y
// npm install express

// Basic server:

// const express = require("express");

// const app = express();

// app.listen(3000, () => {
//   console.log("Server running on port 3000");
// });
// 🌐 What is app?
// const app = express();

// 👉 app is your server object

// You use it to:

// Handle requests
// Define routes
// Use middleware
// 🔁 Request → Response Cycle

// Every backend works like this:

// Client → Request → Server → Response → Client

// Example:

// app.get("/", (req, res) => {
//   res.send("Hello World");
// });
// req → incoming request
// res → outgoing response
// 🛣️ Routing (VERY IMPORTANT)

// Routing = defining URLs

// GET request
// app.get("/about", (req, res) => {
//   res.send("About page");
// });

// POST request
// app.post("/user", (req, res) => {
//   res.send("User created");
// });

// Other methods
// app.put() → update
// app.delete() → delete
// 📥 Understanding req (Request)

// Important properties:

// req.url        // route
// req.method     // GET, POST
// req.params     // route params
// req.query      // query string
// req.body       // data from frontend
