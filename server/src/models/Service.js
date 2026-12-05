const mongoose = require("mongoose");

const serviceSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true },
    description: { type: String, required: true, trim: true },
    active: { type: Boolean, default: true },
    order: { type: Number, required: true },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Service", serviceSchema);
