// # 📌 Express Error Handling Flow (next vs next(err))

// ## 🧠 Middleware Types

// ### 1. Normal Middleware

// ```js
// (req, res, next)
// ```

// ### 2. Error Middleware

// ```js
// (err, req, res, next)
// ```

// 👉 Express पहचानता है error middleware by **4 parameters**

// ---

// ## 🔁 Example Code

// ```js
// app.use((req, res, next) => {
//   console.log('Middleware 1');
//   next();
// });

// app.get('/', (req, res, next) => {
//   console.log('Route handler');
//   next(new Error('Something broke'));
// });

// app.use((req, res, next) => {
//   console.log('Middleware 2'); //
// ❌ skipped
//   next();
// });

// app.use((err, req, res, next) => {
//   console.log('Error middleware');
//   res.send(err.message);
// });
// ```

// ---

// ## 🧾 Output

// ```
// Middleware 1
// Route handler
// Error middleware
// ```

// ---

// ## 🔍 Step-by-Step Flow

// 1. Request hits **Middleware 1**
//    → logs: `Middleware 1`
//    → calls `next()`

// 2. Goes to **Route Handler**
//    → logs: `Route handler`
//    → calls `next(error)` ❌

// 3. Express detects error passed to `next()`

// 4. Express **skips all normal middleware**
//    ❌ Middleware 2 is skipped

// 5. Express jumps to **Error Middleware**
//    → logs: `Error middleware`
//    → sends response

// ---

// ## ⚠️ Important Rules

// * `next()` → goes to next middleware
// * `next(err)` → skips normal middleware and jumps to error middleware
// * Error middleware must have **4 parameters**
// * Error middleware should be defined **at the end**

// ---

// ## 🧠 Key Concept

// 👉 Express has two flows:

// ### Normal Flow

// ```
// next() → next() → next()
// ```

// ### Error Flow

// ```
// next(err) → skip everything → error middleware
// ```

// ---

// ## 🔥 One-Line Summary

// > Passing an argument to `next()` tells Express to skip all remaining middleware and execute the error-handling middleware directly.

// ---
