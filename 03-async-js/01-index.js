// ✅ callback hell

// const fs = require("fs");
// console.log("print one ");
// fs.readFile(`${__dirname}/file1.txt`, "utf-8", (err, data1) => {
//   console.log("File 1:", data1);

//   fs.readFile(`${__dirname}/file2.txt`, "utf-8", (err, data2) => {
//     console.log("File 2:", data2);
//     console.log("in bw files");
//     fs.readFile(`${__dirname}/file3.txt`, "utf-8", (err, data3) => {
//       console.log("File 3:", data3);

//       console.log(" print two : done reading files");
//     });
//   });
// });
// console.log("print three ");

// Output:
// print one
// print three
// File 1: Hello from file 1
// in bw files
// File 2: Hello from file 2
// File 3: Hello from file 3
// print two : done reading files

//✅ Same Code with Promises
// const fs = require("fs").promises;
// console.log("print one ");
// fs.readFile(`${__dirname}/file1.txt`, "utf-8").then((data1) => {
//   console.log("File 1:", data1);
//   return fs.readFile(`${__dirname}/file2.txt`, "utf-8");
// });
// console
//   .log("in bw files")
//   .then((data2) => {
//     console.log("File 2:", data2);
//     return fs.readFile(`${__dirname}/file3.txt`, "utf-8");
//   })
//   .then((data3) => {
//     console.log("File 3:", data3);
//   })
//   .catch((err) => {
//     console.log("Error:", err);
//     console.log(" print two : done reading files");
//   });
// console.log("print three ");

// Output:
// print one
// print three
// File 1: Hello from file 1
// in bw files
// File 2: Hello from file 2
// File 3: Hello from file 3
// print two : done reading files

// ✅ Same Code with Async/Await
const fs = require("fs").promises;
console.log("print one ");
async function readFiles() {
  try {
    console.log("Start reading files ");
    const data1 = await fs.readFile(`${__dirname}/file1.txt`, "utf-8");
    console.log("File 1:", data1);
    console.log("in bw files");
    const data2 = await fs.readFile(`${__dirname}/file2.txt`, "utf-8");
    console.log("File 2:", data2);
    const data3 = await fs.readFile(`${__dirname}/file3.txt`, "utf-8");
    console.log("File 3:", data3);

    console.log("End reading files");
  } catch (err) {
    console.log("Error:", err);
  }
}

readFiles();
console.log("print two ");

// Important Interview Question
// Does await stop the program?

// ❌ No

// It pauses only the current async function.

// Does code after await execute immediately?

// ❌ No

// It executes only after the Promise resolves.

// Output:
// print one
// print two
// Start reading files
// File 1: Hello from file 1
// in bw files
// File 2: Hello from file 2
// File 3: Hello from file 3
// End reading files

// ✅ if we want to return something from the function we can do like this
// const fs = require("fs").promises;
// async function readFiles() {
//   try {
//     console.log("Start");

//     const data1 = await fs.readFile(`${__dirname}/file1.txt`, "utf-8");
//     console.log("File 1:", data1);

//     const data2 = await fs.readFile(`${__dirname}/file2.txt`, "utf-8");
//     console.log("File 2:", data2);

//     const data3 = await fs.readFile(`${__dirname}/file3.txt`, "utf-8");
//     console.log("File 3:", data3);

//     console.log("End");

//     return "SUCCESS ✅";   // 👈 return
//   } catch (err) {
//     console.log("Error caught:", err.message);

//     return "FAILED ❌";   // 👈 return from catch
//   }
// }

// const result = readFiles();

// console.log("Result:", result);
// 🧠 2. Output
// Start
// Result: Promise { <pending> }
// File 1: ...
// File 2: ...
// File 3: ...
// End

// 👉 You still don’t see "SUCCESS" because:
// async function returns Promise

// not the actual value

// ✅ 3. Getting Returned Value
// readFiles().then((res) => {
//   console.log("Final Result:", res);
// });
// 🧠 Output:
// Start
// File 1: ...
// File 2: ...
// File 3: ...
// End
// Final Result: SUCCESS ✅
