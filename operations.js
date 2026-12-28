const Person = require('./models/person');

// Expose Node-style (err, data) callbacks for checkpoint compatibility.
// Modern Mongoose methods return promises, so wrap each promise in a callback.
function callbackify(task, done) {
  if (typeof done !== 'function') throw new TypeError('done must be a function');
  Promise.resolve().then(task).then(data => done(null, data)).catch(error => done(error));
}

// 1. Create and save exactly one person using a document instance and save().
function createAndSavePerson(done) {
  const person = new Person({ name: 'Amina', age: 29, favoriteFoods: ['rice', 'salad'] });
  callbackify(() => person.save(), done);
}

// 2. Insert multiple documents supplied by the caller.
function createManyPeople(arrayOfPeople, done) {
  callbackify(() => Person.create(arrayOfPeople), done);
}

// 3. Find all people with a given name.
function findPeopleByName(personName, done) {
  callbackify(() => Person.find({ name: personName }).exec(), done);
}

// 4. Find the first person whose favoriteFoods includes a given food.
function findOneByFood(food, done) {
  callbackify(() => Person.findOne({ favoriteFoods: food }).exec(), done);
}

// 5. Find one person by MongoDB _id.
function findPersonById(personId, done) {
  callbackify(() => Person.findById(personId).exec(), done);
}

// 6. Classic find-edit-save update; avoids a duplicate hamburger entry.
function findEditThenSave(personId, done) {
  callbackify(async () => {
    const person = await Person.findById(personId).exec();
    if (!person) throw new Error('Person not found');
    person.favoriteFoods.push('hamburger');
    return person.save();
  }, done);
}

// 7. Update an age by name and return the NEW document.
function findAndUpdate(personName, done) {
  callbackify(() => Person.findOneAndUpdate(
    { name: personName },
    { $set: { age: 20 } },
    { new: true, runValidators: true }
  ).exec(), done);
}

// 8. Modern replacement for removed findByIdAndRemove().
function removeById(personId, done) {
  callbackify(() => Person.findByIdAndDelete(personId).exec(), done);
}

// 9. Modern replacement for removed Model.remove().
function removeManyPeople(done) {
  callbackify(() => Person.deleteMany({ name: 'Mary' }).exec(), done);
}

// 10. Chain find, sort, limit, select and exec.
function queryChain(done) {
  callbackify(() => Person.find({ favoriteFoods: 'burritos' })
    .sort({ name: 1 })
    .limit(2)
    .select('-age')
    .exec(), done);
}

module.exports = {
  createAndSavePerson, createManyPeople, findPeopleByName, findOneByFood,
  findPersonById, findEditThenSave, findAndUpdate, removeById,
  removeManyPeople, queryChain
};
