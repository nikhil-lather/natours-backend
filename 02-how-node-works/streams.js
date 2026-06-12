// A stream is a way to process data piece-by-piece (chunks) instead of loading everything into memory at once.
// 👉 Think like this:
// ❌ Without streams → load entire file → then process
// ✅ With streams → process file while it’s being read

// 🧠 Why Streams Matter (VERY IMPORTANT)
// Example:
// Reading a 1GB file
// ❌ fs.readFile() → loads full 1GB into memory → slow + crash risk
// ✅ Streams → read in chunks → memory efficient ⚡

// 👉 This is why streams are used in: File uploads/downloads, Video streaming (like YouTube), APIs handling large data
// 🔥 Types of Streams :
// readable streams, writable streams, duplex streams, transform streams

const fs = require("fs");
const server = require("http").createServer();

server.on("request", (req, res) => {
  // soln 1
  fs.readFile("test-file.js", (err, data) => {
    if (err) {
      res.end("File not found");
    } else {
      res.end(data);
    }
  });

  // soln 2
  // const readable = fs.createReadStream("test-file.js");
  // readable.on("data", (chunk) => {
  //   res.write(chunk);
  // });
  // readable.on("end", () => {
  //   res.end();
  // });

  // soln 3 (best solution)
  // const readable = fs.createReadStream("test-file.js");
  // readable.pipe(res);
});

server.listen(8000, () => console.log("Server running on port 8000"));
