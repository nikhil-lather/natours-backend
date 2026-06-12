// mounting router is a way to organize our routes in a separate file and then we can use that file in our main app file and we can also use that file in other files if we want to use the same routes in multiple files.

// this method is used to define the routes in separate file bcoz as your app grows, app.js becomes huge and messy.

// const tourRouter = express.Router();
// const userRouter = express.Router();

// tourRouter.route('/').get(getAllTours).post(createTour);
// tourRouter.route('/:id').get(getTour).patch(updateTour).delete(deleteTour);

// userRouter.route('/').get(getAllUser).post(createUser);

// userRouter.route('/:id').get(getUser).patch(updateUser).delete(deleteUser);

// Then in app.js:
// app.use('/api/v1/tours', tourRouter);
// app.use('/api/v1/users', userRouter);
