const express = require("express");
const BlogPost = require("../models/BlogPost");

const router = express.Router();

router.get("/", async (req, res, next) => {
  try {
    const posts = await BlogPost.find({ published: true })
      .select("title slug category excerpt image content createdAt")
      .sort({ createdAt: -1 })
      .lean();

    res.json({ data: posts });
  } catch (error) {
    next(error);
  }
});

router.get("/:slug", async (req, res, next) => {
  try {
    const post = await BlogPost.findOne({ slug: req.params.slug, published: true })
      .select("title slug category excerpt image content createdAt")
      .lean();

    if (!post) return res.status(404).json({ error: "Blog post not found." });
    return res.json({ data: post });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
