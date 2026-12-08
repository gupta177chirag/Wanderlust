require("dotenv").config();
const mongoose = require("mongoose");
const Listing = require("./models/listing.js");

async function createIndex() {
  await mongoose.connect(process.env.ATLASDB_URL);
  console.log("Connected to DB");
  
  await Listing.collection.createIndex({ geometry: "2dsphere" });
  console.log("2dsphere index created successfully!");
  
  mongoose.connection.close();
}

createIndex();