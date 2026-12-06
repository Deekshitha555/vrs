const path = require("node:path");
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const mongoose = require("mongoose");
const { engine } = require("express-handlebars");
const expressSession = require("express-session");
const registerHelpers = require("./helpers/helpers");
const servicesRouter = require("./routes/services");
const contactRouter = require("./routes/contact");
const blogsRouter = require("./routes/blogs");
const adminAuthRouter = require("./routes/adminRoutes/adminAuthRouter");
const adminRouter = require("./routes/adminRoutes/adminRouter");
const isAdmin = require("./middleWare/isAdmin");

function createApp({ sessionStore, initialize, app: appInstance }) {
  const sessionSecret = process.env.SESSION_SECRET;
  if (!sessionStore) {
    throw new Error("A MongoDB session store is required to start the admin app.");
  }
  if (
    !sessionSecret ||
    sessionSecret.length < 32 ||
    sessionSecret === "replace-this-with-a-long-random-secret"
  ) {
    throw new Error("Set a unique SESSION_SECRET of at least 32 characters in server/.env.");
  }

  const app = appInstance || express();
  const viewsDirectory = path.join(__dirname, "views", "admin");
  const partialsDirectory = path.join(__dirname, "views", "partials");
  const publicDirectory = path.join(__dirname, "public");
  const allowedOrigins = (
    process.env.ALLOWED_ORIGINS ||
    process.env.CLIENT_ORIGIN ||
    "http://localhost:5173"
  ).split(",").map((origin) => origin.trim()).filter(Boolean);
  const isDevelopment = process.env.NODE_ENV === "development";

  app.set("trust proxy", 1);
  app.set("views", viewsDirectory);
  app.set("view engine", "hbs");
  app.engine("hbs", engine({
    extname: ".hbs",
    partialsDir: partialsDirectory,
    defaultLayout: false,
    helpers: registerHelpers(),
  }));

  app.use(helmet());
  app.use(cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
      if (isDevelopment) {
        try {
          const parsedOrigin = new URL(origin);
          if (
            parsedOrigin.protocol === "http:" &&
            ["localhost", "127.0.0.1", "[::1]"].includes(parsedOrigin.hostname)
          ) {
            return callback(null, true);
          }
        } catch {
          return callback(null, false);
        }
      }

      const error = new Error("Origin is not allowed by the API CORS policy.");
      error.status = 403;
      return callback(error);
    },
    credentials: true,
  }));
  app.use(express.json({ limit: "10kb" }));
  app.use(express.urlencoded({ extended: false, limit: "10kb" }));
  app.use(express.static(publicDirectory));
  app.use((req, res, next) => {
    res.locals.publicSiteUrl = process.env.PUBLIC_SITE_URL || process.env.CLIENT_ORIGIN || "/";
    next();
  });
  if (initialize) {
    app.use((req, res, next) => {
      Promise.resolve()
        .then(initialize)
        .then(() => next(), next);
    });
  }
  app.use(expressSession({
    name: "vrs.admin.sid",
    secret: sessionSecret,
    store: sessionStore,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 1000 * 60 * 60 * 24,
    },
  }));

  app.get("/api/health", (req, res) => {
    res.json({
      status: "ok",
      database: mongoose.connection.readyState === 1 ? "connected" : "disconnected",
    });
  });

  app.use("/api/services", servicesRouter);
  app.use("/api/blogs", blogsRouter);
  app.use("/api/contact", contactRouter);
  app.use("/auth", adminAuthRouter);
  app.use("/admin", isAdmin, adminRouter);
  app.get("/", (req, res) => res.redirect("/auth/login"));

  app.use((req, res) => {
    res.status(404).json({ error: "Route not found." });
  });

  app.use((error, req, res, next) => {
    if (res.headersSent) return next(error);
    const status = Number.isInteger(error.status) && error.status >= 400 && error.status < 500
      ? error.status
      : 500;
    if (status >= 500) console.error(error);
    const message = status === 400
      ? "Invalid request body."
      : status === 413
        ? "Request body is too large."
        : status === 403
          ? "Origin is not allowed by the API CORS policy."
        : "An unexpected server error occurred.";
    res.status(status).json({ error: message });
  });

  return app;
}

module.exports = createApp;
