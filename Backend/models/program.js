const mongoose = require("mongoose");

const programSchema = new mongoose.Schema({
  // Institution & Campus
  institutionName: { type: String,
    default:'Indian Institute',
    required: true },


  programName: { type: String, required: true }, // CSE, ECE

  // Academic Details
  academicYear: { type: String, required: true },
  courseType: {
    type: String,
    enum: ["UG", "PG"],
    required: true
  },
  entryType: {
    type: String,
    enum: ["Regular", "Lateral"],
    required: true
  },
 

  // Seat & Quota
  totalSeats: { type: Number, required: true },

  quotas: {
    KCET: { type: Number, required: true },
    COMEDK: { type: Number, required: true },
    Management: { type: Number, required: true }
  },

  filledSeats: {
    KCET: { type: Number, default: 0 },
    COMEDK: { type: Number, default: 0 },
    Management: { type: Number, default: 0 }
  }

}, { timestamps: true });

module.exports = mongoose.model("Program", programSchema);