// use pdf for definition of error handling in express

// operational errors: these are errors that we can predict and handle in a nice way. For example, if the user tries to access a tour that doesn't exist, we can send a nice message to the client saying that the tour doesn't exist. These are called operational errors because they are part of the normal operation of the application.
// programming errors: these are errors that we cannot predict and handle in a nice way. For example, if there is a bug in our code that causes an error, we cannot predict when this will happen and we cannot handle it in a nice way. These are called programming errors because they are caused by bugs in the code.

// we will make a middleware function that will handle all the operational errors that happen in our application and send a nice response to the client

// app.all("*", (req, res, next) => {
// res.status(404).json({
//   status: 'fail',
//   message: `Can't find ${req.originalUrl} on this server!`,
// });

// const err = new Error(`Can't find ${req.originalUrl} on this server!`);
// err.status = 'fail';
// err.statusCode = 404;

//   next(new AppError(`Can't find ${req.originalUrl} on this server!`, 404));
// });

// app.use(globalErrorHandler);
