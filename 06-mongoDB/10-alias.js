// define alias and explain this exports.aliasTopTours = (req, res, next) => {
//   req.query.limit = '5';
//   req.query.sort = '-ratingsAverage,price';
//   req.query.fields = 'name,price,ratingsAverage,summary,difficulty';
//   next();
// };
// 🔹 What is “alias” here?

// 👉 Alias = predefined query

// Instead of writing a long query in URL, we create a shortcut route that automatically sets query values.

// 🎯 Example

// Instead of user writing:

// /api/v1/tours?limit=5&sort=-ratingsAverage,price&fields=name,price,ratingsAverage,summary,difficulty

// 👉 They can just call:

// /api/v1/tours/top-5-cheap

// 💥 That’s the alias

// 🧠 Now your code
// exports.aliasTopTours = (req, res, next) => {
//   req.query.limit = '5';
//   req.query.sort = '-ratingsAverage,price';
//   req.query.fields = 'name,price,ratingsAverage,summary,difficulty';
//   next();
// };
// 🔍 Line-by-line
// 1. Set limit
// req.query.limit = '5';

// 👉 Only return 5 tours

// 2. Set sorting
// req.query.sort = '-ratingsAverage,price';

// 👉 Means:

// First → sort by ratingsAverage (high → low)
// Then → sort by price (low → high)
// 3. Select fields
// req.query.fields = 'name,price,ratingsAverage,summary,difficulty';

// 👉 Only return these fields:

// name
// price
// ratings
// summary
// difficulty
// 4. Call next middleware
// next();

// 👉 Pass control to:

// getAllTours
// 🔥 How it works together
// router.route('/top-5-cheap')
//   .get(aliasTopTours, getAllTours);
// Flow:
// Request → aliasTopTours → modifies req.query → getAllTours → DB query runs

// ⚡ One-line answer (interview)

// “Alias is a middleware that predefines query parameters to create custom routes like top-5 tours.”
