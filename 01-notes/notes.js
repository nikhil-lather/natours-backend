// const myFirstNodeCode = 'hello world '
// console.log(myFirstNodeCode)
// to run this file, use the command: node notes.js

// File System (fs) module in Node.js
// synchronous/blocking code
const fs = require("fs");
// fs stands for file system, and it is a built-in module in Node.js that allows you to work with the file system on your computer
// const textIn =  fs.readFileSync('./read-this.txt', 'utf-8')
// this will read the file and return the content as a string
// the first argument is the file name, and the second argument is the encoding type (utf-8 is a common encoding type for text files)
// console.log(textIn)
// const addText = `This is what we knw about the avocado: ${textIn}.\nCreated on ${new Date().toDateString()}`
// fs.writeFileSync('./write-this.txt', addText)
// this will write the content to a new file called write-this.txt
// the first argument is the file name, and the second argument is the content to be written to the file

// asynchronous/non-blocking code
// fs.readFile('./read-this.txt', 'utf-8', (err, data) => {
//     if (err) return console.log('Error reading file:', err);
//     console.log(data);
//     const addText = `This is what we knw about the avocado: ${data}.\nCreated on ${new Date().toDateString()}`
//     fs.writeFileSync('./write-this.txt', addText)
// }
// )
// console.log('This will run before the file is read')

// Server module in Node.js
const http = require("http");
// const server = http.createServer((req,res) => {
//   console.log(req.url)
//   res.end('Hello from the server!')
// })
// server.listen(8000, '127.0.0.1', () => {
//   console.log('Server is listening on port 8000')
// })

//routing in node
// fs.readFile('./dev-data/data.json')  // alternative way to read this file

const replaceTemplate = require("./modules/replaceTemplate");

const tempOverview = fs.readFileSync(
  `${__dirname}/templates/template-overview.html`,
  "utf-8",
);
const tempProduct = fs.readFileSync(
  `${__dirname}/templates/template-product.html`,
  "utf-8",
);
const tempCard = fs.readFileSync(
  `${__dirname}/templates/template-card.html`,
  "utf-8",
);
const data = fs.readFileSync(`${__dirname}/dev-data/data.json`, "utf-8");

const dataObj = JSON.parse(data); // this will convert the JSON string into a JavaScript object
const url = require("url");
const server = http.createServer((req, res) => {
  // console.log(req.url);
  // console.log(url.parse(req.url, true));
  const { query, pathname } = url.parse(req.url, true);
  const pathName = req.url;

  // overview page
  if (pathname === "/" || pathname === "/overview") {
    // writeHead() is used when you want to set headers or status codes. It should be called before you send any data to the client.
    // "Content-type" → tells browser what type of data is coming
    res.writeHead(200, {
      "Content-type": "text/html",
    });

    const cardsHtml = dataObj
      .map((el) => replaceTemplate(tempCard, el))
      .join("");
    const output = tempOverview.replace("{%PRODUCT_CARDS%}", cardsHtml);
    res.end(output);

    // product page
  } else if (pathname === "/product") {
    // console.log(query);
    res.writeHead(200, {
      "Content-type": "text/html",
    });
    const product = dataObj[query.id];
    const output = replaceTemplate(tempProduct, product);
    res.end(output);
  }

  // api page
  else if (pathname === "/api") {
    res.writeHead(200, {
      "Content-type": "application/json",
    });
    res.end(data);
  }
  // not found page
  else {
    res.writeHead(404, {
      "Content-type": "text/html",
      "my-own-header": "hello world",
    });
    res.end("<h1>Page not found!</h1>");
  }
});
server.listen(8000, "127.0.0.1", () => {
  console.log("Server is listening on port 8000");
});

// after making this project we made modules foldeer and then moved the replaceTemolate funtion there and imported it here using require() function. This is how we can use modules in Node.js to keep our code organized and reusable.

// npm is a package manager for JavaScript that allows you to install and manage third-party libraries and tools for your projects. It is the default package manager for Node.js and is used to install packages from the npm registry, which is a large collection of open-source packages that can be used in your projects. You can use npm to install packages globally or locally, and it also provides a way to manage dependencies and scripts for your project.

// npm init -y → this will create a package.json file with default values

// package.json is a file that contains metadata about your project, such as the name, version, description, dependencies, and scripts. It is used by npm to manage your project and its dependencies. You can manually edit the package.json file to add or update the information about your project, or you can use npm commands to do it for you.
// npm install nodemon --save-dev → this will install nodemon as a development dependency in your project. Nodemon is a tool that automatically restarts your Node.js application when it detects changes in the source code.

// npm i nodemon -g or -global → this will install nodemon globally on your system, which means you can use it in any project without having to install it locally.

// now we can use nodemon notes.js to run our server instead of node notes.js, and it will automatically restart whenever we make changes to the code. As we don't have to manually stop and restart the server each time we make a change.

// we will add a start script in our package.json file to make it easier to run our server with nodemon :
// "start": "nodemon notes.js" to run the server, we can now use npm start instead of nodemon notes.js,

// const nameOfPackage = require('package-name'); → this is how you import and use these third party packages
// const express = require('express');  which is a popular web framework for Node.js that makes it easier to build web applications and APIs.

// npm outdated → this command will check for outdated packages, newer versions available, current version of each package and the latest version available in your project
