// seedVehicles.js
const { MongoClient } = require("mongodb");
const fs = require("fs");
const path = require("path");
require("dotenv").config();

const uri = process.env.MONGO_URL;
const client = new MongoClient(uri);
const dbName = "ugadirahul";

async function seedVehicles() {
  try {
    await client.connect();
    console.log("Connected to MongoDB ✅");

    const db = client.db(dbName);
    const vehiclesCollection = db.collection("vehicles");

    // Load and parse vehicles.json
    const filePath = path.join(__dirname, "vehicles.json");
    const vehiclesData = JSON.parse(fs.readFileSync(filePath, "utf-8"));

    if (!Array.isArray(vehiclesData) || vehiclesData.length === 0) {
      console.error("❌ No valid data found in vehicles.json");
      return;
    }

    // Optional: clear existing records before seeding
    await vehiclesCollection.deleteMany({});
    console.log("Cleared old vehicles data 🧹");

    // Insert new records
    const result = await vehiclesCollection.insertMany(vehiclesData);
    console.log(`🚀 Successfully inserted ${result.insertedCount} vehicles!`);
  } catch (err) {
    console.error("Error seeding vehicles:", err);
  } finally {
    await client.close();
  }
}

seedVehicles();
