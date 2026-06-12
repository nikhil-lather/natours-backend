use pdf too

const signToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });
};

exports.signup = cathchAsync(async (req, res, next) => {
  const newUser = await User.create({
    name: req.body.name,
    email: req.body.email,
    password: req.body.password,
    passwordConfirm: req.body.passwordConfirm,
  });

  // const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET, {
  //   expiresIn: process.env.JWT_EXPIRES_IN,
  // });
  const token = signToken(newUser._id);

  res.status(201).json({
    status: 'success',
    token,
    data: {
      user: newUser,
    },
  });
});

/////////////////////////////////
explaination of the code above :
🚪 /signup → creates a new user
🔄 COMPLETE FLOW (end-to-end)
1. 📤 Request starts from client

Client can be:

Postman
Your React app
Mobile app

User fills a form → clicks submit

🧍 Signup Flow (New User)
Step 1: Request hits server
POST /signup

👉 Data travels over the internet → reaches your Express server

Step 2: Controller handles it

Your signup function receives:

req.body = {
  name,
  email,
  password,
  passwordConfirm
}
Step 3: Database interaction

👉 Server talks to MongoDB via Mongoose

Creates a new document in users collection
Password gets hashed (usually via middleware)

So now:
✔ User is stored in DB

Step 4: Token generation

👉 Server creates a JWT token

It contains: { id: user._id }
It is signed using a secret
It has expiry time

So now:
✔ User exists
✔ Token is created

Step 5: Response goes back

Server sends:

{
  "status": "success",
  "token": "...",
  "data": {
    "user": {...}
  }
}
Step 6: Client stores token

Frontend usually:

Stores token in localStorage or cookies
🔐 What just happened?

👉 User is now:

Registered ✅
Logged in automatically ✅
Has a token (can access protected routes) ✅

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