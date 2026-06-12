// after this we create route folder then controller folder

// const getAllTours = (req, res) => {
//   res.status(200).json({
//     status: "success",
//     results: tours.length,
//     data: {
//       tours,
//     },
//   });
// };
// module.exports = getAllTours;

// instead we could do

// export.getAllTours = (req, res) => {
//   res.status(200).json({
//     status: 'success',
//     results: tours.length,
//     data: {
//       tours,
//     },
//   });
// };

// one way to import the controller and use it
// const express = require('express');
// const {
//   getAllTours,
//   getTour,
//   createTour,
//   updateTour,
//   deleteTour,
// } = require('../controller/tourControllers');

// // const tourRouter = express.Router();
// const router = express.Router();
// router.route('/').get(getAllTours).post(createTour);
// router.route('/:id').get(getTour).patch(updateTour).delete(deleteTour);
// module.exports = router;
// When you do:

// module.exports = router;

// you're exporting the value stored in router, not the variable name itself.

// So in another file, you can import it with any name:

// another way to import the controller and use it
// const express = require('express');
// const userController = require('./../controller/userController');
// // const userRouter = express.Router();
// const router = express.Router();
// router.route('/').get(userController.getAllUser).post(userController.createUser);
// router.route('/:id').get(userController.getUser).patch(userController.updateUser).delete(userController.deleteUser);
// module.exports = router;
