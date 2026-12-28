require('dotenv').config();
const mongoose = require('mongoose');
const operations = require('./operations');

// Promise-to-callback adapter for running checkpoint tasks one by one.
function call(operation, ...args) {
  return new Promise((resolve, reject) => {
    operation(...args, (err, data) => err ? reject(err) : resolve(data));
  });
}

async function main() {
  if (!process.env.MONGO_URI || process.env.MONGO_URI.includes('YOUR_CLUSTER')) {
    throw new Error('Set a real MONGO_URI in your private .env file before running.');
  }
  // Modern Mongoose connection: legacy useNewUrlParser/useUnifiedTopology removed.
  await mongoose.connect(process.env.MONGO_URI);
  console.log('MongoDB Atlas connected.');

  // Execute the create, read, update, delete and query tasks in assignment order.
  // Re-running this script changes database records again; use a dedicated test DB.
  const one = await call(operations.createAndSavePerson);
  console.log('1. Saved:', one.toObject());

  const many = await call(operations.createManyPeople, [
    { name: 'Mary', age: 23, favoriteFoods: ['burritos', 'pizza'] },
    { name: 'John', age: 31, favoriteFoods: ['burritos', 'pasta'] },
    { name: 'Mary', age: 26, favoriteFoods: ['salad'] },
    { name: 'Leila', age: 19, favoriteFoods: ['burritos'] }
  ]);
  console.log('2. Created:', many.length);

  console.log('3. Mary:', await call(operations.findPeopleByName, 'Mary'));
  console.log('4. Burritos fan:', await call(operations.findOneByFood, 'burritos'));
  console.log('5. Person by id:', await call(operations.findPersonById, one._id));
  console.log('6. Add hamburger:', await call(operations.findEditThenSave, one._id));
  console.log('7. Update John:', await call(operations.findAndUpdate, 'John'));
  console.log('8. Delete saved person:', await call(operations.removeById, one._id));
  console.log('9. Delete Mary:', await call(operations.removeManyPeople));
  console.log('10. Burritos query:', await call(operations.queryChain));
}

main()
  .catch(err => { console.error('Checkpoint failed:', err.message); process.exitCode = 1; })
  .finally(async () => { await mongoose.disconnect(); });
