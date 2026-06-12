// sorting , field limiting

// exports.getAllTours = async (req, res) => {
//   console.log(req.query);
//   try {
//     // BUILD QUERY
//     // 1A FILTERING
//     const queryObj = { ...req.query };
//     const excludedFields = ["page", "sort", "limit", "fields"];
//     excludedFields.forEach((el) => delete queryObj([el]);

//     // 1B ADVANCED FILTERING
//     let queryStr = JSON.stringify(queryObj);

//     // replace gte, gt, lte, lt with $gte, $gt...
//     queryStr = queryStr.replace(/\b(gte|gt|lte|lt)\b/g, (match) => `$${match}`);

//     let query = Tour.find(JSON.parse(queryStr));

//     // 2 SORTING
//     // url will look like this :
//     // /api/v1/tours?sort=price,ratingsAverage
//     if (req.query.sort) {
//       const sortBy = req.query.sort.split(",").join(" ");
//       query = query.sort(sortBy);
// It takes the existing Mongoose query object stored in query, adds a sorting instruction to it, and then stores the updated query object back into query.
//     } else {
//       query = query.sort("-createdAt");
//     }

//     // 3 FIELD LIMITING
//     // url will look like this :
//     // /api/v1/tours?fields=name,price,ratingsAverage
//     if (req.query.fields) {
//       const fields = req.query.fields.split(",").join(" ");
//       query = query.select(fields);
//     } else {
//       query = query.select("-__v");
//     }

//     // EXECUTE QUERY
//     const tours = await query;

//     res.status(200).json({
//       status: "success",
//       results: tours.length,
//       data: {
//         tours,
//       },
//     });
//   } catch (err) {
//     res.status(400).json({
//       status: "fail",
//       message: err,
//     });
//   }
// };

// //////////////////////////////
// easy-peasy
// explaination of :
//   // 2 SORTING
//     if (req.query.sort) {
//       const sortBy = req.query.sort.split(',').join(' ');
//       query = query.sort(sortBy);
//     } else {
//       query = query.sort('-createdAt');
//     }

// Let’s break it down clearly — this is sorting using query params 👇

// 🎯 Goal

// Allow user to sort results from URL like:

// ?sort=price
// ?sort=-price
// ?sort=price,ratingsAverage
// 🧠 Code Explanation
// if (req.query.sort) {

// 👉 Check if user provided sorting in URL

// 🔹 Case 1: User provides sort
// const sortBy = req.query.sort.split(',').join(' ');
// Why this?

// URL:

// ?sort=price,ratingsAverage

// 👉 req.query.sort:

// "price,ratingsAverage"

// 👉 .split(','):

// ["price", "ratingsAverage"]

// 👉 .join(' '):

// "price ratingsAverage"
// 🔹 Why space?

// Because Mongoose sort syntax uses space-separated fields:

// query.sort("price ratingsAverage");
// 🔹 Apply sorting
// query = query.sort(sortBy);
// It takes the existing Mongoose query object stored in query, adds a sorting instruction to it, and then stores the updated query object back into query.

// 👉 This modifies the MongoDB query

// 🔥 Important: Ascending vs Descending
// "price" → ascending (low → high)
// "-price" → descending (high → low)
// Example:
// ?sort=-price,ratingsAverage

// 👉 becomes:

// query.sort("-price ratingsAverage");

// Meaning:

// Sort by price (high → low)
// Then by ratings (low → high)
// 🔹 Case 2: No sort provided
// } else {
//   query = query.sort('-createdAt');
// }

// 👉 Default behavior:

// Show latest tours first
// 🧠 Final Mental Model
// URL sort → convert to mongoose format → apply query.sort()

// //////////////////////////////////////
// if (req.query.fields) {
//       const fields = req.query.fields.split(",").join(" ");
//       query = query.select(fields);
//     } else {
//       query = query.select("-__v");
//     }
// This is field limiting (projection) — controlling which fields to return 👇

// 🎯 Goal

// Let user choose what data they want:

// ?fields=name,price,duration

// 👉 Instead of sending full document, send only selected fields.

// 🧠 Code Breakdown
// if (req.query.fields) {

// 👉 Check if user requested specific fields

// 🔹 Convert query param
// const fields = req.query.fields.split(",").join(" ");
// Example:
// ?fields=name,price

// 👉 req.query.fields:

// "name,price"

// 👉 after split + join:

// "name price"
// 🔹 Why space?

// Because Mongoose uses space-separated fields:

// query.select("name price");
// 🔹 Apply field selection
// query = query.select(fields);

// 👉 Only these fields will be returned from DB

// 🔹 Case 2: No fields provided
// } else {
//   query = query.select("-__v");
// }

// 👉 Default behavior:

// Exclude __v field
// 🧠 What does this mean?

// 👉 It means:

// “If user didn’t ask for specific fields, return everything except __v”
