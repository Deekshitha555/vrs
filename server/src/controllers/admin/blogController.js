const mongoose = require("mongoose");
const BlogPost = require("../../models/BlogPost");

async function renderBlogList(res, values, errorMessage, next) {
  try {
    const posts = await BlogPost.find()
      .select("title slug category createdAt")
      .sort({ createdAt: -1 })
      .lean();
    return res.render("blogs/index", {
      title: "Blog articles",
      pageTitle: "Blog articles",
      activePage: "blogs",
      posts,
      values,
      errorMessage,
      success: false,
    });
  } catch (error) {
    return next(error);
  }
}

async function list(req, res, next) {
  try {
    const posts = await BlogPost.find()
      .select("title slug category createdAt")
      .sort({ createdAt: -1 })
      .lean();
    return res.render("blogs/index", {
      title: "Blog articles",
      pageTitle: "Blog articles",
      activePage: "blogs",
      posts,
      values: {},
      errorMessage: "",
      success: req.query.created === "1",
    });
  } catch (error) {
    return next(error);
  }
}

async function create(req, res, next) {
  const values = {
    title: typeof req.body.title === "string" ? req.body.title.trim() : "",
    category: typeof req.body.category === "string" ? req.body.category.trim() : "",
    excerpt: typeof req.body.excerpt === "string" ? req.body.excerpt.trim() : "",
    image: typeof req.body.image === "string" ? req.body.image.trim() : "",
    content: typeof req.body.content === "string" ? req.body.content.trim() : "",
  };
  const slug = values.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  let validImageUrl = false;
  try {
    const imageUrl = new URL(values.image);
    validImageUrl = imageUrl.protocol === "http:" || imageUrl.protocol === "https:";
  } catch {
    validImageUrl = false;
  }

  if (
    !values.title || !values.category || !values.excerpt ||
    !validImageUrl || !values.content || !slug
  ) {
    return renderBlogList(res, values, "Complete every field and use a valid cover image URL.", next);
  }

  try {
    await BlogPost.create({ ...values, slug });
    return res.redirect("/admin/blogs?created=1");
  } catch (error) {
    if (error.code === 11000) {
      return renderBlogList(res, values, "A blog post with that title already exists. Change the title and try again.", next);
    }
    if (error instanceof mongoose.Error.ValidationError) {
      return renderBlogList(res, values, "Please check the field lengths and try again.", next);
    }
    return next(error);
  }
}

async function remove(req, res, next) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(404).render("errors/not-found", {
      title: "Blog post not found",
      pageTitle: "Blog post not found",
      activePage: "blogs",
      admin: req.session.admin,
    });
  }

  try {
    const post = await BlogPost.findByIdAndDelete(req.params.id);
    if (!post) {
      return res.status(404).render("errors/not-found", {
        title: "Blog post not found",
        pageTitle: "Blog post not found",
        activePage: "blogs",
        admin: req.session.admin,
      });
    }
    return res.redirect("/admin/blogs");
  } catch (error) {
    return next(error);
  }
}

module.exports = { list, create, remove };
