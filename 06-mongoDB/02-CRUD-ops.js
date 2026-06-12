db.tours.insertOne({ name: "The Forest Hiker", price: 297, rating: 4.8 });
db.tours.insertMany([
  { name: "The Sea Explorer", price: 499, rating: 4.7 },
  { name: "The Snow Adventurer", price: 999, difficulty: "medium" },
]);

// to find specific documents in the collection, we can use the find() method with a query object as an argument.
db.tours.find({ name: "The Sea Explorer" });
// query object is used to specify the criteria for selecting documents from the collection.
db.tours.find({ price: { $gt: 500 } });
// gt means greater than and gte means greater than or equal to
db.tours.find({ price: { $lte: 500 } });
db.tours.find({ price: { $lte: 500 } }, { rating: { $gt: 4.5 } });
// querying using logical operators
db.tours.find({ $or: [{ price: { $gt: 500 } }, { rating: { $gt: 4.5 } }] });

// to update one
db.tours.updateOne({ name: "The Snow Adventurer" }, { $set: { price: 899 } });
db.tours.updateMany({ price: { $gt: 500 } }, { $set: { difficulty: "hard" } });

// to delete a document from the collection, we can use the deleteOne() method with a filter object as an argument.
db.tours.deleteOne({ name: "The Sea Explorer" });
db.tours.deleteMany({});
// to delelte all docs

// we could use compass for CRUD operations
