// // first we will create the userModel and then we will create the authController and then we will create the signup fn and then we hash the pass

// // exports.signup = cathchAsync(async (req, res, next) => {
// //   const newUser = await User.create(req.body);

// //   res.status(201).json({
// //     status: 'success',
// //     data: {
// //       user: newUser,
// //     },
// //   });
// // });

// // userSchema.pre('save', async function (next) {
// //   if (!this.isModified('password')) return; //next();
// //   // Hash the password with cost of 12
// //   this.password = await bcrypt.hash(this.password, 12);
// //   // Delete passwordConfirm field , as it is not needed in the database so it will not be stored in the database
// //   this.passwordConfirm = undefined;
// //   // next();
// // });

//  const newUser = await User.create(req.body);
//  this is not safe because we are allowing the user to send any data that they want and we are directly creating a new user with that data so we need to specify the fields that we want to allow the user to send and we will only allow the user to send name, email, password and passwordConfirm fields and we will not allow the user to send any other fields like role or anything else because that can cause security issues so we will specify the fields that we want to allow the user to send and we will only allow those fields to be created in the database so we will change the code to this:

//  so we replace this line with
//   const newUser = await User.create({
//     name: req.body.name,
//     email: req.body.email,
//     password: req.body.password,
//     passwordConfirm: req.body.passwordConfirm,
//   });

//   ///////////////////////////////////////////
//   login
//   exports.login = cathchAsync(async (req, res, next) => {
//   const { email, password } = req.body;
//   // 1) Check if email and password exist
//   if (!email || !password) {
//     return next(new AppError('Please provide email and password!', 400));
//   }
//   // 2) Check if user exists && password is correct
//   const user = await User.findOne({ email }).select('+password');
//   // const correct = await user.correctPassword(password, user.password);

//   // if (!user || !correct) {
//   //   return next(new AppError('Incorrect email or password', 401));
//   // }
//   if (!user || !(await user.correctPassword(password, user.password))) {
//     return next(new AppError('Incorrect email or password', 401));
//   }
//   // 3) If everything ok, send token to client
//   const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
//     expiresIn: process.env.JWT_EXPIRES_IN,
//   });

//   res.status(200).json({
//     status: 'success',
//     token,
//   });
// });
