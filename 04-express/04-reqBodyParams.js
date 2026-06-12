// req.body
// when we post something like we are sending post request which means the client is sending something to server most probably some data and we found or we could say we could access that data in req object (req.body)
// express doesnt put that body data in req automatically , in order to have that data we are going to use middleware :
// app.use(express.json());
// express.json() : is a middleware
// app.use is how we use middleware

// req.params
// app.get("/api/v1/tours/:x/:y/:id" , (req, res) => {
//   console.log(req.params);
//   res.status(200).json({
//     status: "success"
//   })
// })
// and we go on the same api "/api/v1/tours/4/7/2"
// output in terminal :
// { x : 4 , y : 7 , id :2 }
// and if we add ques mark "/api/v1/tours/4/7/2?" in the end that means we dont need to give value of each x y and id while visiting url and if we dont then we have to give values of each

// app.get('/api/v1/tours/:id/:x/:y?', (req, res) => {
//   console.log(req.params);
// });

// then the ? makes only the parameter immediately before it optional.

// Without ?

// Route:

// /api/v1/tours/:id/:x/:y

// You must provide all values:

// /api/v1/tours/4/7/2   ✅
// /api/v1/tours/4/7     ❌
// With ?

// Route:

// /api/v1/tours/:id/:x/:y?

// y becomes optional:

// /api/v1/tours/4/7/2   ✅
// /api/v1/tours/4/7     ✅

// If y is not provided:

// req.params
// // { id: '4', x: '7' }

// If y is provided:

// req.params
// // { id: '4', x: '7', y: '2' }
// Important

// The ? does not make all parameters optional. It only affects the parameter right before it.

// For example:

// /api/v1/tours/:id?/:x?/:y?

// would make all three parameters optional.
