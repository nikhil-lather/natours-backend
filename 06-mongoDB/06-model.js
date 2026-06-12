model in mongoode;

// 🔹 The Code
// const Tour = mongoose.model('Tour', tourSchema);

// 🔹 What this line does (in one sentence)

// 👉 It creates a Model called Tour based on tourSchema, which you will use to interact with the MongoDB collection.

// 🔹 Step-by-step Breakdown
// 1. mongoose

// This is the Mongoose library you imported:

// const mongoose = require('mongoose');

// 👉 It provides methods to:

// define schemas
// create models
// interact with MongoDB
// 2. .model()

// This is a Mongoose function used to create a model.

// 👉 Syntax:

// mongoose.model(modelName, schema)
// 3. 'Tour' (Model Name)
// 'Tour'

// This is the name of the model.

// 👉 Important behavior:

// Mongoose converts this to a collection name
// It automatically:
// converts to lowercase
// pluralizes it

// 👉 So:

// 'Tour' → 'tours' (collection in MongoDB)

// 📦 In MongoDB, your data will be stored in:

// tours collection
// 4. tourSchema

// This is the structure of your data.

// Example:

// const tourSchema = new mongoose.Schema({
//   name: String,
//   price: Number,
//   rating: Number
// });

// 👉 It defines:

// fields
// data types
// validations
// 🔹 What is a Model?

// 👉 A Model is like a class/blueprint with database powers

// When you create:

// const Tour = mongoose.model('Tour', tourSchema);

// You get a Model object (Tour) that can:

// ✅ Create documents
// Tour.create({ name: 'Goa Tour', price: 5000 });
// ✅ Read documents
// Tour.find();
// ✅ Update documents
// Tour.findByIdAndUpdate(id, data);
// ✅ Delete documents
// Tour.findByIdAndDelete(id);

////////////////////////////////////

// basic crud setup using mdb :

// const Tour = require('../models/tourModel');

// exports.getAllTours = async (req, res) => {
//   try {
//     const tours = await Tour.find();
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

// exports.getTour = async (req, res) => {
//   try {
//     const tour = await Tour.findById(req.params.id);
//     // the upper line works like Tour.findOne({ _id: req.param.id})
//     res.status(200).json({
//       status: 'success',

//       data: {
//         tour,
//       },
//     });
//   } catch (err) {
//     res.status(400).json({
//       status: 'fail',
//       message: err,
//     });
//   }
// };

// exports.createTour = async (req, res) => {
//   try {
//     const newTour = await Tour.create(req.body);
//     res.status(201).json({
//       status: 'success',
//       data: {
//         newTour,
//       },
//     });
//   } catch (err) {
//     res.status(400).json({
//       status: 'fail',
//       message: err,
//     });
//   }
// };

// exports.updateTour = async (req, res) => {
//   try {
//     const tour = await Tour.findByIdAndUpdate(req.params.id, req.body, {
//       new: true,
//       // new : true returns the updated document instead of original one
//       runValidators: true,
//     });
//     res.status(200).json({
//       status: 'success',
//       data: {
//         tour,
//       },
//     });
//   } catch (err) {
//     res.status(400).json({
//       status: 'fail',
//       message: 'invalid data sent',
//     });
//   }
// };

// exports.deleteTour = async (req, res) => {
//   try {
//     await Tour.findByIdAndDelete(req.params.id);
//     res.status(204).json({
//       status: 'success',
//       data: null,
//     });
//   } catch (err) {
//     res.status(400).json({
//       status: 'fail',
//       message: err,
//     });
//   }
// };

// and after this we are going to create import-dev-data.js to import json data into db using : node dev-data/data/import-dev-data.js --import

// ////////////////////////////////////////////////////////////
// virtual properties in mongoose :
// toJson: { virtuals: true },
//   toObject: { virtuals: true },
// });

// // Virtual property: it is not stored in the database but it is calculated on the fly when we get the data from the database
// tourSchema.virtual('durationWeeks').get(function () {
//   return this.duration / 7;
// });
// 📌 What this code does overall

// 👉 It creates a virtual field (durationWeeks) that is:

// calculated from duration
// not stored in the database
// included in API responses
// 🔹 1. toJSON and toObject
// toJSON: { virtuals: true },
// toObject: { virtuals: true },
// 👉 What they do:

// When Mongoose converts a document:

// to JSON (e.g., when sending API response)
// to object (e.g., console.log() or manual conversion)

// 👉 These options tell Mongoose:

// “Also include virtual fields in the output”

// ❌ Without this:
// {
//   "duration": 14
// }
// ✅ With this:
// {
//   "duration": 14,
//   "durationWeeks": 2
// }
// 🔹 2. Virtual Field
// tourSchema.virtual('durationWeeks')
// 👉 What it means:
// Creates a virtual property
// Not saved in database
// Only computed when needed
// 🔹 3. Getter Function
// .get(function () {
//   return this.duration / 7;
// });
// 👉 What it does:
// Runs when you access durationWeeks
// Uses this.duration (actual field)
// Returns value in weeks
// 🧠 Example

// If document is:

// {
//   "duration": 14
// }

// 👉 Virtual will give:

// {
//   "durationWeeks": 2
// }
// ⚠️ Important Detail
// function () { ... } ✅

// NOT:

// () => { ... } ❌

// 👉 Because:

// this must refer to the document
// Arrow functions don’t have their own this
// 🧠 Final Summary (Notes)

// toJSON and toObject with virtuals: true ensure virtual fields are included in output.
// virtual() defines a computed field (durationWeeks) using a getter that calculates value from existing data (duration / 7) without storing it in the database.
