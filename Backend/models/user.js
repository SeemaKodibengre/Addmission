const mongoose = require("mongoose");


const userSchema = new mongoose.Schema({
  name: String,
  email: String,

  role: {
    type: String,
    enum: ["Admin", "Officer", "Management"],
    required: true
  }

}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);