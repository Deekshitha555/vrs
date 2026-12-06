const mongoose = require("mongoose");

const blogPostSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 160 },
    slug: { type: String, required: true, unique: true, trim: true },
    category: { type: String, required: true, trim: true, maxlength: 60 },
    excerpt: { type: String, required: true, trim: true, maxlength: 300 },
    image: { type: String, required: true, trim: true, maxlength: 2000 },
    content: { type: String, required: true, trim: true, maxlength: 5000 },
    published: { type: Boolean, default: true },
  },
  { timestamps: true },
);

module.exports = mongoose.model("BlogPost", blogPostSchema);
