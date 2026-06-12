// ✅ (1) Create emitter
// const EventEmitter = require("events");
// const emitter = new EventEmitter();
// ✅ (2) Listen to event → .on()
// emitter.on("greet", () => {
//   console.log("Hello!");
// });

// 👉 “When greet happens, run this”

// ✅ (3) Trigger event → .emit()
// emitter.emit("greet");
// 👉 Output:Hello

// ⚡ 3. Passing Data (VERY IMPORTANT)
// emitter.on("greet", (name, age) => {
//   console.log(`Hello ${name}, age ${age}`);
// });
// emitter.emit("greet", "Nikhil", 22);

// 👉 Output:/Hello Nikhil, age 22

// 🔥 4. Multiple listeners (interview question)
// emitter.on("greet", () => console.log("Hello 1"));
// emitter.on("greet", () => console.log("Hello 2"));
// emitter.emit("greet");

// 👉 Output:
// Hello 1
// Hello 2

// 👉 One event → multiple responses

// 💡 One-line memory trick
// emit = event happens
// on = event listener

// creating server using event emitter
// const http = require("http");
// const server = http.createServer();
// server.on("request", (req, res) => {
//   res.end("Hello World");
// });
// server.listen(8000);

// event loop
// The event loop becomes much easier to understand if you stop thinking about it as something magical.

// Think of Node.js as having one worker (the main JavaScript thread).

// That worker can do only one thing at a time.

// Without Event Loop

// Imagine this code:

// console.log("A");
// console.log("B");
// console.log("C");

// The worker does:

// A
// B
// C

// Simple.

// Now add a timer
// console.log("A");

// setTimeout(() => {
//   console.log("Timer");
// }, 0);

// console.log("B");

// Many beginners expect:

// A
// Timer
// B

// But output is:
// A
// B
// Timer

// Why?

// What actually happens?
// Step 1

// Node executes:

// console.log("A");

// Output:
// A

// Step 2
// Node sees:

// setTimeout(...)

// It does NOT execute the callback now.
// Instead it tells the timer system:

// "Hey, run this callback after 0 ms"

// Then Node continues.

// Step 3
// Node executes:
// console.log("B");

// Output:

// A
// B

// Step 4

// Main thread is now free.

// The timer callback is waiting.

// () => {
//   console.log("Timer");
// }

// Step 5

// The Event Loop notices:

// Main thread free? YES
// Callback waiting? YES

// So it pushes the callback onto the main thread.

// Output:
// Timer

// Final output:
// A
// B
// Timer

// So what exactly is the Event Loop?
// You can think of it as an infinite loop doing this:

// while(true) {

//   Is main thread free?

//   If yes:
//       take next callback
//       execute it
// }

// That's the core idea.
