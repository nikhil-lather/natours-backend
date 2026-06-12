// then we connect the atlas cluster on mdb website to mdb compass using compass string with replacing <db password > with actual password..... Now we could manipulate the cluster on mdb website in the  mdb compass

///////////////////////////
// now we will connect the shell in terminal using shell uri and paste it in our terminal

// NOW everything is interconnected , we have mongoshell and compass both connected to our remote database hosted on atlas
// and replace the db_password and /test with natours
// and then install mongoose

/////////////////////////////////////////////////
// which connections are important
// 🎯 The ONLY important connection
// ✅ 1. Your Node.js app ↔ MongoDB Atlas

// This is the core connection:

// mongoose.connect(DB)

// 👉 This is what:

// saves data
// fetches tours
// powers your API

// 🔥 Without this → your project is useless

// 🟡 Secondary (optional) connections
// 🔹 2. MongoDB Compass

// 👉 Use it for:

// viewing data
// editing documents
// debugging

// But:

// ❌ NOT required for your app to run

// 🔹 3. mongosh

// 👉 Use it for:

// manual queries
// testing MongoDB commands

// But:

// ❌ Also NOT required

// Real-world breakdown
// Connection	       Important?	        Why
// Node → Atlas	     ✅ CRITICAL      	App depends on it
// Compass → Atlas	   🟡 Optional	     Just GUI
// mongosh → Atlas	   🟡 Optional	     Just CLI
// 🔥 What YOU should focus on now

// Forget everything else and focus on:

// ✅ This flow:
// Client (Postman / browser)
//         ↓
// Express (routes/controllers)
//         ↓
// Mongoose
//         ↓
// MongoDB Atlas

// 👉 This is your real backend pipeline

// ⚡ Daily workflow (simple)

// When you start coding:

// Run:
// npm start
// Test API (Postman / browser)
// (Optional) Check data in MongoDB Compass
// 💡 Pro Insight

// Many beginners waste time on:

// Compass ❌
// mongosh ❌

// Real devs focus on:

// “Is my API correctly talking to the database?”

// 👍 Final Answer

// 👉 Only ONE connection matters:

// Your Node.js app ↔ MongoDB Atlas

// Everything else = tools for convenience
