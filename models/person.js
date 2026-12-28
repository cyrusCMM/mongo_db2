const mongoose = require('mongoose');

// A Person contains a required name, an optional age, and a list of food names.
const personSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  age: { type: Number, min: 0 },
  favoriteFoods: { type: [String], default: [] }
});

// Mongoose model backed by the 'people' collection.
module.exports = mongoose.model('Person', personSchema);
