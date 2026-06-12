const tourSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "A tour must have a name"],
    unique: true,
  },
  rating: {
    type: Number,
    default: 4.5,
  },
  price: {
    type: Number,
    required: true,
  },
});
const Tour = mongoose.model("Tour", tourSchema);

const testTour = new Tour({
  name: "The Forest Hiker",
  rating: 4.6,
  price: 499,
});

testTour
  .save()
  .then((doc) => {
    console.log(doc);
  })
  .catch((err) => {
    console.log("ERROR", err);
  });

// What Happens Internally (VERY IMPORTANT)
// When .save() runs:
// ✅ Mongoose validates:
// name exists?
// price exists?
// ✅ Applies defaults (if needed)
// ✅ Sends query:
// db.tours.insertOne({...})
// ✅ MongoDB stores document
// ✅ Returns saved doc
