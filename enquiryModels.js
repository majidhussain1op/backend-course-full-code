const mongoose = require("mongoose");

const EnquireSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, required: true },
    message: { type: String },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Enquire", EnquireSchema);
