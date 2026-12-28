# GOMYCODE: Mongoose checkpoint

This commented Node.js project implements all **10 requested Mongoose operations**. The task names and function signatures are preserved, while removed Mongoose methods and deprecated callback APIs are modernized.

## Setup

1. Ensure Node.js and npm are installed.
2. Run `npm install` in this folder.
3. Copy `.env.example` to `.env`.
4. Put your **MongoDB Atlas database user** connection string in `MONGO_URI` (for example, using a dedicated database `gomycode_mongoose`). Keep the URI inside quotes with no spaces around `=`.
5. Confirm Atlas network access permits your IP address, and run `npm start`.

> **Security:** Never push `.env` or a real password to GitHub. `.gitignore` excludes it. Percent-encode special characters in MongoDB URI passwords. Use a dedicated practice database, not the Lesotho/Somalia modelling databases.

## Checkpoint operations

1. Create/save one Person: `createAndSavePerson(done)`.
2. Insert many: `createManyPeople(arrayOfPeople, done)`.
3. Find by name: `findPeopleByName(personName, done)`.
4. Find one by food: `findOneByFood(food, done)`.
5. Find by ID: `findPersonById(personId, done)`.
6. Find, push hamburger, save: `findEditThenSave(personId, done)`.
7. Find/update age to 20, return new doc: `findAndUpdate(personName, done)`.
8. Delete by ID: `removeById(personId, done)`.
9. Delete all named Mary: `removeManyPeople(done)`.
10. Burritos + alphabetical sort + limit 2 + omit age: `queryChain(done)`.

The functions are exported from `operations.js` with Node-style `done(err, data)` callbacks, which matches the **course interface**, while internally using Promise-based Mongoose methods.

## Modern API differences

- `mongoose.connect(process.env.MONGO_URI)` replaces the deprecated connection options `useNewUrlParser` and `useUnifiedTopology`.
- `Person.findByIdAndDelete()` replaces removed `findByIdAndRemove()`.
- `Person.deleteMany()` replaces removed `Person.remove()` and returns a result containing `deletedCount`.
- Mongoose 7+ no longer supports passing callbacks directly into common model methods. We preserve Node-style callbacks at the checkpoint helper boundary rather than inside `save()` / `find()` / `exec()`.

## Verification and screenshots

Run `npm run check` to validate syntax. Run `npm start` to connect and execute the operations in order. Capture terminal output and MongoDB Atlas documents. This code has not been run against your live Atlas database without your credentials. Re-running `npm start` will create new documents, so avoid executing it multiple times against important data.
