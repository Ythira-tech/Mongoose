// Import required packages
const mongoose = require("mongoose");
require("dotenv").config(); // To load .env file

// ✅ Connect to MongoDB Atlas using Mongoose
mongoose.connect(process.env.MONGO_URI, 
)
.then(() => console.log("✅ MongoDB Connected"))
.catch((err) => console.error(err));

/* -------------------------------
   Step 1: Create Schema & Model
---------------------------------*/

// Define Person schema
const personSchema = new mongoose.Schema({
  name: { type: String, required: true }, // required field
  age: Number,
  favoriteFoods: [String], // array of strings
});

// Create Model
const Person = mongoose.model("Person", personSchema);

/* -------------------------------
   Step 2: Create and Save Record
---------------------------------*/
const createAndSavePerson = () => {
  const person = new Person({
    name: "John Doe",
    age: 25,
    favoriteFoods: ["Pizza", "Pasta"],
  });

  person.save((err, data) => {
    if (err) return console.error(err);
    console.log("✅ Person saved:", data);
  });
};

/* -------------------------------
   Step 3: Create Many Records
---------------------------------*/
const arrayOfPeople = [
  { name: "Mary", age: 20, favoriteFoods: ["Burritos", "Salad"] },
  { name: "Ben", age: 30, favoriteFoods: ["Hamburger"] },
  { name: "Emilie", age: 40, favoriteFoods: ["Burritos", "Pasta"] },
];

const createManyPeople = () => {
  Person.create(arrayOfPeople, (err, people) => {
    if (err) return console.error(err);
    console.log("✅ Many people created:", people);
  });
};

/* -------------------------------
   Step 4: Find by Name
---------------------------------*/
const findPeopleByName = (personName) => {
  Person.find({ name: personName }, (err, data) => {
    if (err) return console.error(err);
    console.log("✅ Found people:", data);
  });
};

/* -------------------------------
   Step 5: Find One by Favorite Food
---------------------------------*/
const findOneByFood = (food) => {
  Person.findOne({ favoriteFoods: food }, (err, data) => {
    if (err) return console.error(err);
    console.log("✅ Found one person:", data);
  });
};

/* -------------------------------
   Step 6: Find by ID
---------------------------------*/
const findPersonById = (personId) => {
  Person.findById(personId, (err, data) => {
    if (err) return console.error(err);
    console.log("✅ Found by ID:", data);
  });
};

/* -------------------------------
   Step 7: Find, Edit, then Save
---------------------------------*/
const findEditThenSave = (personId) => {
  Person.findById(personId, (err, person) => {
    if (err) return console.error(err);

    person.favoriteFoods.push("Hamburger"); // Add hamburger
    person.save((err, updatedPerson) => {
      if (err) return console.error(err);
      console.log("✅ Updated Person:", updatedPerson);
    });
  });
};

/* -------------------------------
   Step 8: Find One and Update
---------------------------------*/
const findOneAndUpdate = (personName) => {
  Person.findOneAndUpdate(
    { name: personName },
    { age: 20 },
    { new: true }, // return updated doc
    (err, updatedDoc) => {
      if (err) return console.error(err);
      console.log("✅ Updated Age:", updatedDoc);
    }
  );
};

/* -------------------------------
   Step 9: Delete by ID
---------------------------------*/
const deleteById = (personId) => {
  Person.findByIdAndRemove(personId, (err, removedDoc) => {
    if (err) return console.error(err);
    console.log("✅ Deleted:", removedDoc);
  });
};

/* -------------------------------
   Step 10: Delete Many (Mary)
---------------------------------*/
const deleteManyPeople = () => {
  Person.remove({ name: "Mary" }, (err, result) => {
    if (err) return console.error(err);
    console.log("✅ Deleted many:", result);
  });
};

/* -------------------------------
   Step 11: Chain Query Helpers
---------------------------------*/
const chainSearch = () => {
  Person.find({ favoriteFoods: "Burritos" }) // people who like burritos
    .sort("name") // sort by name ascending
    .limit(2) // limit to 2
    .select("-age") // hide age field
    .exec((err, data) => {
      if (err) return console.error(err);
      console.log("✅ Chain search results:", data);
    });
};

/* -------------------------------
   Run functions to test
---------------------------------*/

// createAndSavePerson();
// createManyPeople();
// findPeopleByName("Mary");
// findOneByFood("Burritos");
// findPersonById("PUT_A_VALID_ID_HERE");
// findEditThenSave("PUT_A_VALID_ID_HERE");
// findOneAndUpdate("John Doe");
// deleteById("PUT_A_VALID_ID_HERE");
// deleteManyPeople();
// chainSearch();
