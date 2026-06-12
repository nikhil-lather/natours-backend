// in document middleware this refers to the document that is currently being saved to the database and in query middleware this refers to the current query that is being executed and in aggregation middleware this refers to the current aggregation object that is being executed

// // DOCUMENT MIDDLEWARE : runs before only .save() and .create()
// tourSchema.pre("save", function (next) {
//   this.slug = slugify(this.name, { lower: true });
//   console.log(this.slug);
//   next();
// });

// tourSchema.pre("save", function (next) {
//   console.log("Will save document...");
//   next();
// });

// tourSchema.post("save", function (doc, next) {
//   console.log(doc);
//   next();
// });
// logs the newly or we could say currently saved doc in the terminal
// 🔹 What is Document Middleware?
// to manupulate documents that are currently being saved to the database
// Document middleware in Mongoose is a function that runs before or after actions on a specific document.

// 👉 It is attached to document-level operations, like:

// .save()
// .create() (internally uses save)
// 🔥 Simple Definition:

// Document middleware = code that runs automatically when a document is saved or created.

// 🔹 Example (your Natours project 👇)
// tourSchema.pre('save', function () {
//   this.slug = slugify(this.name, { lower: true });
// });
// What’s happening here?
// pre('save') → runs before saving
// this → refers to the current document
// You are modifying the document before it goes to DB
// 🔹 Why do we use it?
// 1. ✅ Auto-modify data before saving

// Example:

// this.slug = slugify(this.name, { lower: true });

// 👉 You don’t need to manually set slug every time
// 👉 It happens automatically

// 2. ✅ Validation / Data cleaning
// userSchema.pre('save', function () {
//   this.email = this.email.toLowerCase();
// });

// 👉 Ensures consistency in DB

// 3. ✅ Security (VERY IMPORTANT 🔥)
// userSchema.pre('save', async function () {
//   this.password = await bcrypt.hash(this.password, 12);
// });

// 👉 Password gets hashed before saving
// 👉 You never store plain passwords

// 4. ✅ Trigger side effects
// schema.post('save', function (doc) {
//   console.log('New document created:', doc);
// });

// 👉 Runs after save

// 🔹 Types of Document Middleware
// 1. pre

// Runs before event

// schema.pre('save', function () {});
// 2. post

// Runs after event

// schema.post('save', function (doc) {});
// 🔹 IMPORTANT ⚠️ (This is where most people get confused)
// ❌ Document middleware DOES NOT run on:
// Model.find()
// Model.findById()
// Model.update()
// Model.delete()

// 👉 Because these are query middleware, not document middleware

// ✅ It ONLY works with:
// doc.save()
// Model.create()
// 🔹 Real-life analogy 🧠

// Think of document middleware like:

// "Before submitting a form, automatically clean and format the data"

// or

// "Before storing data, run checks and transformations"

// 🔹 Key takeaway (remember this 💡)
// Works on individual documents
// Uses this → refers to the document
// Runs on save/create

///////////////////////////////////////////////////////
// query middleware :
// Query middleware = code that runs automatically when you execute a query like find, update, delete.
