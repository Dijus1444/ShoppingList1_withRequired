const mongoose = require('mongoose');

const MONGO_URI = "mongodb+srv://dijusbubnys144_db_user:Sjrh1Gu88NO2w9JG@cluster0.nvd5lau.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"; // paste your real URI here

mongoose.connect(MONGO_URI)
  .then(() => console.log("Connected to MongoDB"))
  .catch(err => console.log("MongoDB connection error:", err));

module.exports = mongoose;
