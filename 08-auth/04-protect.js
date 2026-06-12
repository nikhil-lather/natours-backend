// 1) Getting token and check of it's there
let token;
if (
  req.headers.authorization &&
  req.headers.authorization.startsWith("Bearer")
) {
  token = req.headers.authorization.split(" ")[1];
}
if (!token) {
  return next(
    new AppError("You are not logged in! Please log in to get access.", 401),
  );
}
// we will use this header to send the token to the server, and then we will check if the token is valid or not in the protect middleware. and if the token is valid, then we will allow the user to access the protected route. like get all tours etc

// We ourselves set the header in Postman to test the protect route, and we could see that using console.log(req.headers) in the protect middleware
// log will look like this:
// {
//  authorization: 'Bearer eyJjkdjvfaajlnvsdjsnv' ,
//   host: 'localhost:3000',
//  and few more header that express automatically set}


 // 3) Check if user still exists
 w const currentUser = await User.findById(decoded.id);
Even if the token is valid, the user might:
Be deleted
Be deactivated
decoded.id → comes from your JWT token (after verifying it).
👉 It contains the user’s ID that was stored when the token was created.
User.findById(decoded.id) → asks MongoDB:
👉 “Give me the user whose _id equals this ID”

// 4) Check if user changed password after the token was issued

userSchema.methods.changedPasswordAfter = function (JWTTimestamp) {
  if (this.passwordChangedAt) {
    // console.log(this.passwordChangedAt, JWTTimestamp);
    // to convert the passwordChangedAt to a timestamp, we need to use getTime() method and then divide it by 1000 to convert it to seconds, because the JWTTimestamp is in seconds and getTime() returns milliseconds
    const changedTimestamp = parseInt(this.passwordChangedAt.getTime() / 1000);
    return JWTTimestamp < changedTimestamp;
  }
    // False means password NOT changed
  return false;
};