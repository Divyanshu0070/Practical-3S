const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  id: string,
  name: String,
  email: String,
  password: String,
  role: { type: String, default: "user" }
});

module.exports = mongoose.model("User", userSchema);