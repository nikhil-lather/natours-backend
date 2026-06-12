// exports.getTourStats = async (req, res) => {
//   try {
//     const stats = await Tour.aggregate([
//       {
//         $match: { ratingsAverage: { $gte: 4.5 } },
//       },
//       {
//         $group: {
//           _id: null,
//           numTours: { $sum: 1 },
//           numRatings: { $sum: '$ratingsQuantity' },
//           avgRating: { $avg: '$ratingsAverage' },
//           avgPrice: { $avg: '$price' },
//           minPrice: { $min: '$price' },
//           maxPrice: { $max: '$price' },
//         },
//       },
//       {
//         $sort: { avgPrice: 1 },
//       },
//     ]);
//     res.status(200).json({
//       status: 'success',
//       data: {
//         stats,
//       },
//     });
//   } catch (err) {
//     res.status(400).json({
//       status: 'fail',
//       message: err,
//     });
//   }
// };
// //////////////////////////////////////////// Explanation of the Aggregation Pipeline /////////////////////////////////////////////////////

// 🔹 $match

// 👉 Filters documents based on a condition

// Here: only tours with ratingsAverage ≥ 4.5 are selected
// 🔹 $group

// 👉 Groups documents and performs calculations

// _id: null
// → No grouping field → all documents treated as one group (overall stats)
// 📊 Operators used:
// $sum: 1
// → Counts total documents (number of tours)
// $sum: '$ratingsQuantity'
// → Adds all ratings → gives total number of ratings
// $avg: '$ratingsAverage'
// → Calculates average rating
// $avg: '$price'
// → Calculates average price
// $min: '$price'
// → Finds lowest price
// $max: '$price'
// → Finds highest price
// 🔹 $sort

// 👉 Sorts the result

// avgPrice: 1 → ascending order (low → high)
// (Not very impactful here since only one group)
// 🧠 Final Summary:

// Filters high-rated tours, groups them into one dataset, calculates overall stats (count, sum, avg, min, max), and returns the result.
