// Importing custom error class
const AppError = require("../utils/appError");

/*
  🔴 Handles MongoDB Cast Errors
  Example: Invalid ObjectId (e.g., /api/tours/123)
*/
const handleCastErrorDB = (err) => {
  const message = `Invalid ${err.path}: ${err.value}.`;

  // Create operational error
  return new AppError(message, 400);
};

/*
  🟡 Handles Duplicate Field Errors
  Example: unique field (email/name) duplicated
*/
const handleDuplicateFieldsDB = (err) => {
  // Extract duplicate value directly from keyValue object
  const value = Object.values(err.keyValue)[0];

  const message = `Duplicate field value: ${value}. Please use another value!`;

  return new AppError(message, 400);
};

/*
  🟢 Handles Validation Errors
  Example: Missing required fields, invalid formats
*/
const handleValidationErrorDB = (err) => {
  // Extract all error messages from validation object
  const errors = Object.values(err.errors).map((el) => el.message);

  // Join all messages into single string
  const message = `Invalid input data. ${errors.join(". ")}`;

  return new AppError(message, 400);
};

/*
  🧑‍💻 DEVELOPMENT MODE ERROR RESPONSE
  Sends full error details (for debugging)
*/
const sendErrorDev = (err, res) => {
  res.status(err.statusCode).json({
    status: err.status,
    message: err.message,

    // Extra debugging info
    stack: err.stack,
    error: err,
  });
};

/*
  🚀 PRODUCTION MODE ERROR RESPONSE
  Sends limited info (for security)
*/
const sendErrorProd = (err, res) => {
  // ✅ If error is operational (trusted)
  if (err.isOperational) {
    res.status(err.statusCode).json({
      status: err.status,
      message: err.message,
    });
  } else {
    // ❌ Unknown / programming error
    console.error("ERROR 💥", err);

    res.status(500).json({
      status: "error",
      message: "Something went very wrong!",
    });
  }
};

/*
  🌍 GLOBAL ERROR HANDLING MIDDLEWARE
  Automatically called when next(err) is used
*/
module.exports = (err, req, res, next) => {
  console.log(err.stack); // Log error in console

  // Set default values if not defined
  err.statusCode = err.statusCode || 500;
  err.status = err.status || "error";

  /*
    🧑‍💻 DEVELOPMENT MODE
    Show full error details
  */
  if (process.env.NODE_ENV === "development") {
    sendErrorDev(err, res);
  } else if (process.env.NODE_ENV === "production") {
    /*
    🚀 PRODUCTION MODE
    Hide sensitive info
  */
    // ⚠️ Important: copy error
    let error = err;

    /*
      🔄 Transform known MongoDB errors
      into user-friendly messages
    */

    // Invalid ObjectId
    if (error.name === "CastError") error = handleCastErrorDB(error);

    // Duplicate field
    if (error.code === 11000) error = handleDuplicateFieldsDB(error);

    // Validation error
    if (error.name === "ValidationError")
      error = handleValidationErrorDB(error);

    // Send final response
    sendErrorProd(error, res);
  }
};

////////////////////////////////////////////
// to handle errors outside of Express (e.g., DB connection errors, unhandled promise rejections)
process.on("unhandledRejection", (err) => {
  console.log("UNHANDLED REJECTION! 💥 Shutting down...");
  // console.log(err.name, err.message);
  console.log(err);
  server.close(() => {
    process.exit(1);
  });
});
