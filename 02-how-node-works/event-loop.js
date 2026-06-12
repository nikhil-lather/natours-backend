const fs = require("fs");
const start = Date.now();
const crypto = require("crypto");
const { nextTick } = require("process");

// setTimeout(() => console.log("timer 1 finished"), 0);
// setImmediate(() => console.log("immediate 1 finished"));
// fs.readFile("test-file.js", () => {
//   console.log("file read finished");
//   setTimeout(() => console.log("timer 2 finished"), 0);
//   setTimeout(() => console.log("timer 3 finished"), 2000);
//   setImmediate(() => console.log("immediate 2 finished"));
// });
// console.log("Hi from top-level code");
/***************** OUTPUT *****************
Hi from top-level code
timer 1 finished
immediate 1 finished
file read finished
immediate 2 finished
timer 2 finished
timer 3 finished
********************************************/
// setImmediate executed befone setTieout 2 becuse setTimeout 2 has timer whether it is 0 second or 2000 second

setTimeout(() => console.log("timer 1 finished"), 0);
setImmediate(() => console.log("immediate 1 finished"));
fs.readFile("test-file.js", () => {
  console.log("file read finished");
  setTimeout(() => console.log("timer 2 finished"), 0);
  setTimeout(() => console.log("timer 3 finished"), 2000);
  setImmediate(() => console.log("immediate 2 finished"));
  nextTick(() => console.log("process.nextTick"));
  crypto.pbkdf2("password", "salt", 100000, 1024, "sha512", () => {
    console.log(Date.now() - start, "Password encrypted");
  });
});

console.log("Hi from top-level code");

/***************** OUTPUT *****************
 * Hi from top-level code
timer 1 finished
immediate 1 finished
file read finished
process.nextTick
immediate 2 finished
timer 2 finished
timer 3 finished
2077 Password encrypted
********************************************/

// there are 4 total threads in node js due to which we could execute 4 crypto.pbkdf2 functions in parallel.
// we could change the number of threads by setting env variable
//  process.env.UV_THREADPOOL_SIZE = 2; // default is 4
