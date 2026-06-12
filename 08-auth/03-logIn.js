
exports.login = cathchAsync(async (req, res, next) => {
  const { email, password } = req.body;
  // 1) Check if email and password exist
  if (!email || !password) {
    return next(new AppError('Please provide email and password!', 400));
  }
  // 2) Check if user exists && password is correct
  const user = await User.findOne({ email }).select('+password');
  // const correct = await user.correctPassword(password, user.password);

  // if (!user || !correct) {
  //   return next(new AppError('Incorrect email or password', 401));
  // }
  if (!user || !(await user.correctPassword(password, user.password))) {
    return next(new AppError('Incorrect email or password', 401));
  }
  // 3) If everything ok, send token to client
  // const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
  //   expiresIn: process.env.JWT_EXPIRES_IN,
  // });
  const token = signToken(user._id);

  res.status(200).json({
    status: 'success',
    token,
  });
});

//////////////////////////
explaination :
✅
🧍 Login Flow (Existing User)
Step 1: Request
POST /login

User sends:

{
  "email": "...",
  "password": "..."
}
Step 2: Server checks credentials

👉 Backend does 2 important checks:

✔ Check 1: User exists?
Query DB using email
✔ Check 2: Password correct?
Compare entered password with hashed password
Step 3: If valid → create token

Same as signup:

Generate JWT
Contains user ID
Step 4: Send response
{
  "status": "success",
  "token": "..."
}
❌ If invalid

Server sends error like:

Incorrect email or password
🔑 The Most Important Concept: JWT Token
What is it really?

👉 A JWT is:

A signed string that proves "this user is authenticated"

What does it contain?
User ID
Signature (to prevent tampering)
Expiry time
🔁 How it's used later

After login/signup:

Client sends future requests like:
GET /api/v1/tours
Authorization: Bearer TOKEN
Backend flow for protected routes (preview)
Token is extracted
Verified using secret
User ID is decoded
User is fetched from DB
Access is granted
🧩 Where everything fits
Frontend (React/Postman)
        ↓
   HTTP Request
        ↓
   Express Route
        ↓
   Controller (signup/login)
        ↓
   Mongoose → MongoDB
        ↓
   JWT created
        ↓
   Response sent
        ↓
Frontend stores token
        ↓
Used for future requests
⚙️ Role of utilities (important)
🔹 signToken

👉 Central place to generate JWT
(reusable → clean code)

🔹 catchAsync

👉 Wraps async functions
→ prevents app from crashing
→ forwards errors to global handler

🔹 AppError

👉 Standard way to send errors
→ consistent error responses

⚡ Real-world analogy

Think of it like a club:

Signup:
You register → get an entry card (token)
Login:
You show credentials → get entry card again
Token:
Guards check this card for entry (protected routes)
🔥 Final Summary

👉 This code is handling:

Receiving user credentials from client
Talking to database to create/find users
Verifying passwords
Generating a JWT token
Sending that token back to client
Enabling authentication for future requests