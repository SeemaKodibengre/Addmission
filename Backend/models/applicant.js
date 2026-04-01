const mongoose = require("mongoose");

const applicantSchema = new mongoose.Schema({
  // Basic Details (keep within 15 fields)
  name: { type: String, required: true },
  email: { type: String },
  phone: { type: String },
  gender: { type: String },
  dob: { type: Date },

  // Academic Details
  marks: { type: Number }, // qualifying exam marks

  // Category
  category: {
    type: String,
    enum: ["GM", "SC", "ST", "OBC"],
    required: true
  },

  // Entry Type
  entryType: {
    type: String,
    enum: ["Regular", "Lateral"],
    required: true
  },

  // Quota Type
  quotaType: {
    type: String,
    enum: ["KCET", "COMEDK", "Management"],
    required: true
  },

  // Link to Program
  programId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Program",
    required: true
  },

  // Document Status
  documentStatus: {
    type: String,
    enum: ["Pending", "Submitted", "Verified"],
    default: "Pending"
  },

  // Seat + Admission Tracking
  seatAllocated: {
    type: Boolean,
    default: false
  },

  feeStatus: {
    type: String,
    enum: ["Pending", "Paid"],
    default: "Pending"
  },

  admissionNumber: {
    type: String,
    default: null
  }

}, { timestamps: true });

module.exports = mongoose.model("Applicant", applicantSchema);