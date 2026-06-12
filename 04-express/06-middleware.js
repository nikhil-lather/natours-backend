// middleware is a function that can modify the incoming request data and the outgoing response data and also can end the request-response cycle.
// we can use middleware to do some operations on the request data before sending it to the route handler and we can also use it to modify the response data before sending it to the client.

// in express we can use middleware in three ways :
// 1. application level middleware
// 2. router level middleware
// 3. error handling middleware

// app.use((req, res, next) => {
//   console.log('Hello from the middleware');
//   next();
// }

// third party middleware
// morgan : is a third party middleware which is used to log the details of the request and response in the console and it also helps us to debug our application and it also helps us to monitor our application in production environment
// app.use(morgan('dev'));
// will show  the details of the request and response in the console like this :
// GET /api/v1/tours 200 3.456 ms - 1234
// POST /api/v1/tours 201 4.567 ms - 9012
// PATCH /api/v1/tours/5 200 1.234 ms - 3456
// DELETE /api/v1/tours/5 204 0.123 ms - -
