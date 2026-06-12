// // BASIC QUERYING TILL LINE 120
// 127.0.0.1:3000/api/v1/tours?difficulty=easy&duration=5
// console.log(req.query)
// we could see this in terminal :
//  { difficulty: 'easy', duration: '5' }

// /////////////////////

// exports.getAllTours = async (req, res) => {
//   console.log(req.query);
//   try {
//     // two ways of writing query
//     // const tours = await Tour.find({
//     //   duration: 5,
//     //   difficulty : 'easy'
//     // });

//     const tours = await Tour.find()
//       .where('duration')
//       .equals(5)
//       .where('difficulty')
//       .equals('easy');
//     res.status(200).json({
//       status: 'success',
//       results: tours.length,
//       data: {
//         tours,
//       },
//     });
//   } catch (err) {
//     res.status(400).json({
//       status: 'fail',
//       message: err,
//     });
//   }
// };

// ///////////////////////////
//  exports.getAllTours = async (req, res) => {
//    console.log(req.query);
//    try {
//     // BUILD QUERY
//     // FILTERING
//     const queryObj = ( ...req.query)
//     const excludedFields = ['page' , 'sort', 'limit', 'fields'];
//     excludedFields.forEach(el => delete queryObj(el));
//      const query =  Tour.find(queryObj);
//      const tours = await query

//      res.status(200).json({
//        status: 'success',
//        results: tours.length,
//        data: {
//          tours,
//        },
//      });
//    } catch (err) {
//      res.status(400).json({
//        status: 'fail',
//        message: err,
//      });
//    }
//  };
//  explaination :
//  We are taking query parameters from the URL and using them to filter data from MongoDB.

// Example request:
// GET /api/v1/tours?duration=5&difficulty=easy

// 👉 req.query becomes:
// Everything after ? becomes an object in req.query.
// { duration: '5', difficulty: 'easy' }

// 🧠 Step-by-step (QUERY ONLY)
// 1. Get query params
// console.log(req.query);

// This gives you all filters coming from the URL.

// const queryObj = { ...req.query };
// 2. this copies the query object
// 👉 Why?
// Because we don’t want to modify req.query directly.

// 3. Remove special fields
// const excludedFields = ['page', 'sort', 'limit', 'fields'];
// excludedFields.forEach(el => delete queryObj[el]);
// this will delete the page limit etc from req.query and we will be left with only filters in queryObj
// 👉 Why?
// Because these are not filters, they are used for:

// pagination (page, limit)
// sorting (sort)
// field selection (fields)

// So we remove them to keep only filtering data.

// 4. Build MongoDB query
// const query = Tour.find(queryObj);

// 👉 This is the core step.

// It becomes something like:

// Tour.find({ duration: '5', difficulty: 'easy' })

// MongoDB will return:

// All tours where duration = 5 AND difficulty = easy

// 5. Execute query
// const tours = await query;

// 👉 Now database actually runs and returns data.
