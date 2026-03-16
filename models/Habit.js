const mongoose = require("mongoose");

const habitSchema = new mongoose.Schema({
  name: String,
  streak: { type: Number, default: 1 },
  completed: { type: Boolean, default: false }
});

module.exports = mongoose.model("Habit", habitSchema);