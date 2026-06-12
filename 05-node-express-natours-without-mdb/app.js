const express = require('express');
const app = express();
const morgan = require('morgan');

const tourRouter = require('./routes/tourRoutes');
const userRouter = require('./routes/userRoutes');

// 1. Middleware
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}
app.use(express.json());
// ➡️ This middleware receives JSON data sent from the frontend (or Postman) and converts it into a JavaScript object available in req.body.
// Without express.json(), req.body would be undefined.
app.use(express.static(`${__dirname}/public`));
// ➡️ Serves static files (HTML, CSS, JS, images, etc.) from the public folder.

app.use((req, res, next) => {
  console.log('Hello from the middleware');
  next();
});

app.use((req, res, next) => {
  req.requestTime = new Date().toISOString();
  next();
});

app.use('/api/v1/tours', tourRouter);
app.use('/api/v1/users', userRouter);
// ➡️ Any request starting with /api/v1/tours goes to tourRouter.
// ➡️ Any request starting with /api/v1/users goes to userRouter.
// 4. Start server

module.exports = app;
// ➡️ Exports the Express app so it can be imported into server.js and started there.
