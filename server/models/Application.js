
const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    company: {
      type: String,
      required: true,
      trim: true,
    },
    role: {
      type: String,
      required: true,
      trim: true,
    },
    applicationDate: {
      type: Date,
      required: true,
    },
    status: {
      type: String,
      enum: ["Applied", "Assessment", "Interview", "Offered", "Rejected"],
      default: "Applied",
    },
    notes: {
      type: String,
      trim: true,
      default: "",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Application", applicationSchema);
