const fs = require('fs');

const envContent = `PORT=5000
MONGO_URI=mongodb+srv://kicitizen_db_user:DwpN85jTteCw8Qn@cluster0.wsncx7u.mongodb.net/studentDB?retryWrites=true&w=majority`;

const serverJsContent = `const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API is running...");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log("🚀 Server running on port " + PORT));`;

const dbJsContent = `const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB Connected: " + conn.connection.host);
  } catch (error) {
    console.error("❌ MongoDB connection error: " + error.message);
    process.exit(1);
  }
};

module.exports = connectDB;`;

fs.writeFileSync('.env', envContent);
fs.writeFileSync('server.js', serverJsContent);

if (!fs.existsSync('config')) {
  fs.mkdirSync('config');
}
fs.writeFileSync('config/db.js', dbJsContent);

console.log("🎉 files successfully ");