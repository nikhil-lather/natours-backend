//   What is JSON?

// JSON stands for JavaScript Object Notation.

// It’s a lightweight format used to store and exchange data, especially between a server and a client (like frontend ↔ backend).

// 🔹 Simple Definition

// JSON is just a text format that looks like a JavaScript object and is used to send data.

// 🔹 Example of JSON
// {
//   "name": "Nikhil",
//   "age": 22,
//   "isStudent": true,
//   "skills": ["JavaScript", "React", "Node.js"]
// }
// 🔹 Key Rules of JSON
// Data is in key-value pairs
// Keys must be in double quotes
// Values can be:
// string → "Nikhil"
// number → 22
// boolean → true / false
// array → []
// object → {}
// null → null
// 🔹 JSON vs JavaScript Object

// Looks same, but important differences:
// keys in
//   JSON	                              JavaScript Object
//   Keys MUST be in double quotes	      Quotes optional
//   Only data (no functions)	          Can have functions
//   Used for data transfer	            Used in code

// 🔹 Why JSON is Important (for you as MERN dev)
// Used in APIs (backend sends data in JSON)
// Used in Node.js & Express
// Used in MongoDB (documents are JSON-like)
// Used in frontend (React) to handle data

// 🔹 In JavaScript (Very Important)
// Convert JSON → Object
// const data = '{"name": "Nikhil"}';
// const obj = JSON.parse(data);
// console.log(obj.name);

// Convert Object → JSON
// const obj = { name: "Nikhil" };
// const json = JSON.stringify(obj);
// console.log(json);

// 🔹 Real Life Example (API Response)
// {
//   "status": "success",
//   "data": {
//     "user": {
//       "name": "Nikhil",
//       "email": "nikhil@gmail.com"
//     }
//   }
// }
// 🔹 One Line Summary

// 👉 JSON = a standard way to send and store data in text format
