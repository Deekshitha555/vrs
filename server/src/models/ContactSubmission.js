const mongoose = require("mongoose");

const contactSubmissionSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254 },
    phone: { type: String, trim: true, maxlength: 40, default: "" },
    organization: { type: String, trim: true, maxlength: 160, default: "" },
    region: { type: String, trim: true, maxlength: 100, default: "" },
    service: { type: String, trim: true, maxlength: 100, default: "" },
    message: { type: String, required: true, trim: true, minlength: 10, maxlength: 4000 },
  },
  { timestamps: true },
);

module.exports = mongoose.model("ContactSubmission", contactSubmissionSchema);
