//    const page = req.query.page * 1 || 1;
//     const limit = req.query.limit * 1 || 100;
//     const skip = (page - 1) * limit;
//     query = query.skip(skip).limit(limit);

//     if (req.query.page) {
//       const numTours = await Tour.countDocuments();
//       if (skip >= numTours) throw new Error('This page does not exist');
//     }

// explaination :

// This is pagination — controlling how many results you get and from where 👇

// 🎯 Goal

// Instead of sending ALL tours, send small chunks (pages)

// Example:

// ?page=2&limit=10

// 👉 Means:

// Page 2
// 10 results per page
// 🧠 Step-by-step
// 1. Convert query params to numbers
// const page = req.query.page * 1 || 1;
// const limit = req.query.limit * 1 || 100;

// 👉 Why * 1?

// Because req.query values are strings
// "2" * 1 = 2 (number)
// Defaults:
// page = 1 (if not provided)
// limit = 100 (max 100 results)
// 2. Calculate how many to skip
// const skip = (page - 1) * limit;

// 👉 This is the core logic

// 🧪 Example
// Request:
// ?page=2&limit=10

// 👉 Values:

// page = 2
// limit = 10

// 👉 skip:

// (2 - 1) * 10 = 10

// 👉 Meaning:

// Skip first 10 results, start from 11th

// 3. Apply to query
// query = query.skip(skip).limit(limit);

// 👉 MongoDB will:

// Skip first skip documents
// Return next limit documents
// 🔥 Visual Understanding

// Imagine data like this:

// [1,2,3,4,5,6,7,8,9,10,11,12,...]
// Page 1 (limit 5)
// skip = 0 → [1,2,3,4,5]
// Page 2
// skip = 5 → [6,7,8,9,10]
// ⚠️ Edge Case Handling
// if (req.query.page) {
//   const numTours = await Tour.countDocuments();
//   if (skip >= numTours) throw new Error('This page does not exist');
// }
// What’s happening here?

// 👉 Count total documents:

// const numTours = await Tour.countDocuments();
// Check if page is valid
// if (skip >= numTours)

// 👉 Example:

// total tours = 20
// page = 5, limit = 10
// skip = (5 - 1) * 10 = 40

// 👉 But only 20 tours exist ❌

// So we throw error:
// throw new Error('This page does not exist');
// throw new Error means that we are creating a new error object and throwing it. This will cause the program to stop executing and jump to the nearest catch block that can handle this error. In this case, it will be caught by the catch block in the getAllTours function, which will then send a response with status 400 and a message indicating that the page does not exist.
// 🧠 Final Mental Model
// page + limit → calculate skip → skip old data → return next chunk
