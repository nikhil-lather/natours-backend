// console.log(app.get("env"));
// console.log(process.env);
// // enviroment variables are used to store data that is not meant to be public such as database password, api keys, etc.

// dotenc.config({ path: './confing.env' });
// what this does is it reads the variables from confing.env file and adds or save them node env variables ( process.env ). Now we can access the variables using process.env.VARIABLE_NAME

// 🔹 1. What is dotenv?
// 👉 dotenv is a package that lets you store environment variables in a .env file and load them into your app.

// Instead of writing this 👇
// const DB_PASSWORD = 'mySuperSecretPassword';

// 👉 You do this 👇

// DB_PASSWORD=mySuperSecretPassword
// 🔹 2. Why we use dotenv (VERY IMPORTANT)
// ❌ Problems without dotenv
// Secrets exposed in code
// Can’t change config easily for dev/prod
// Bad practice for real apps
// ✅ With dotenv
// Keep secrets safe
// Easy config change
// Clean code
// 🔹 3. Install dotenv
// npm install dotenv
// 🔹 4. Basic Setup
// Step 1: Create .env file
// PORT=3000
// DATABASE_PASSWORD=abc123
// NODE_ENV=development
// Step 2: Import dotenv (VERY IMPORTANT POSITION ⚠️)
// require('dotenv').config();

// 👉 This MUST be at the top of your entry file (server.js or app.js)

// Step 3: Use variables
// const port = process.env.PORT;

// app.listen(port, () => {
//   console.log(`Server running on port ${port}`);
// });
// 🔥 Important Rule

// 👉 Always use:

// process.env.VARIABLE_NAME
// 🔹 5. Example (Real Express App)
// require('dotenv').config();
// const express = require('express');

// const app = express();

// app.get('/', (req, res) => {
//   res.send('Hello World');
// });

// app.listen(process.env.PORT, () => {
//   console.log(`Running on port ${process.env.PORT}`);
// });
// 🔹 6. Common Variables You’ll Use
// PORT=5000
// NODE_ENV=development
// DATABASE_URL=mongodb+srv://...
// JWT_SECRET=mysecretkey
// JWT_EXPIRES_IN=90d
// 🔹 7. .env File Rules ⚠️

// No spaces:

// PORT = 3000 ❌
// PORT=3000 ✅

// No quotes needed:

// NAME=nikhil ✅
// One variable per line
// 🔹 8. VERY IMPORTANT (Security 🔐)

// 👉 Add .env to .gitignore

// .env

// 👉 Otherwise:

// Your secrets go to GitHub ❌
// Anyone can see them ❌
// 🔹 9. dotenv Behind the Scenes

// 👉 dotenv reads .env file
// 👉 Adds variables to:
// process.env

// 🔹 10. NODE_ENV (VERY IMPORTANT FOR INTERVIEWS)
// NODE_ENV=development

// Use it like:

// if (process.env.NODE_ENV === 'development') {
//   console.log('Debugging...');
// }
// 🔹 11. Multiple Environments (Advanced)

// You can have:

// .env.development
// .env.production

// And load manually (advanced usage)

// 🔹 12. Common Mistakes 🚨
// ❌ 1. Not calling config()
// require('dotenv'); // ❌ wrong

// ✅

// require('dotenv').config();
// ❌ 2. Using before config
// const port = process.env.PORT;
// require('dotenv').config(); // ❌ too late
