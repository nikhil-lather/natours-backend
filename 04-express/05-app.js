// basic node-express server without refactoring and without using any controller or router
// CRUD operations : PUT POST GET PATCH DELETE

// const fs = require('fs');
// const express = require('express');
// const app = express();

// app.use(express.json());

// // app.get('/', (req, res) => {
// //   res.status(200).send('hello from the server');
// // });

// const tours = JSON.parse(fs.readFileSync('./dev-data/data/tours-simple.json'));

// // to get all tours
// app.get('/api/v1/tours', (req, res) => {
//   res.status(200).json({
//     status: 'success',
//     // results: tours.length,
//     data: {
//       tours,
//     },
//   });
// });

// // to get/search  a specific tour
// app.get('/api/v1/tours/:id', (req, res) => {
//   // console.log(req.params);
//   const id = req.params.id * 1;
//   // to convert string to number "5" into 5
//   const tour = tours.find((el) => el.id === id);
//   // if (id > tours.length) {
//   if (!tour) {
//     return res.status(404).json({
//       status: 'fail',
//       message: 'Tour not found , invalid id',
//     });
//   }

//   res.status(200).json({
//     status: 'success',
//     data: {
//       tour,
//     },
//   });
// });

// // create a new tour
// app.post('/api/v1/tours', (req, res) => {
//   // console.log(req.body);
//   const newId = tours[tours.length - 1].id + 1;
// gets the id of the last tour and add 1 to it to get the id of the new tour
//   const newTour = Object.assign({ id: newId }, req.body);
//   // object.assign() add the properties of the new object to the first object and return the first object
//   // modern and better way to do the same thing is to use the spread operator
//   // const newTour = { id: newId, ...req.body };

//   tours.push(newTour);
//   fs.writeFileSync('./dev-data/data/tours-simple.json', JSON.stringify(tours));
//   res.status(201).json({
//     status: 'success',
//     data: {
//       tour: newTour,
//     },
//   });
// });

// // update a tour
// app.patch('/api/v1/tours/:id', (req, res) => {
//   if (req.params.id * 1 > tours.length) {
//     return res.status(404).json({
//       status: 'fail',
//       message: 'Tour not found , invalid id',
//     });
//   } else {
//     res.status(200).json({
//       status: 'success',
//       data: {
//         tour: '<Updated tour here...>',
//       },
//     });
//   }
// });

// app.delete('/api/v1/tours/:id', (req, res) => {
//   if (req.params.id * 1 > tours.length) {
//     return res.status(404).json({
//       status: 'fail',
//       message: 'Tour not found , invalid id',
//     });
//   } else {
//     res.status(204).json({
//       status: 'success',
//       data: null,
//     });
//   }
// });

// const port = 3000;
// app.listen(port, () => {
//   console.log(`App is running on port ${port}`);
// });

//////////////////////////////////////////

// two ways to define route
// ONE WAY
// // to get all tours
// app.get('/api/v1/tours', getAllTours);
// // to get/search  a specific tour
// app.get('/api/v1/tours/:id', getTour);
// // create a new tour
// app.post('/api/v1/tours', createTour);
// // update a tour
// app.patch('/api/v1/tours/:id', updateTour);
// app.delete('/api/v1/tours/:id', deleteTour);

// OR

// ANOTHER AND THE BEST WAY
// app.route('/api/v1/tours').get(getAllTours).post(createTour);
// app
//   .route('/api/v1/tours/:id')
//   .get(getTour)
//   .patch(updateTour)
//   .delete(deleteTour);

// these mthds are directly used in app.js
