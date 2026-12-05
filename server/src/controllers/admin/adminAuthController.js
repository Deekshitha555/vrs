const {
  safeEqualText,
  verifyAdminPassword,
} = require("../../utils/adminPassword");

function renderLogin(res, { status = 200, error = "", email = "", message = "" } = {}) {
  return res.status(status).render("auth/login", {
    title: "Admin sign in",
    error,
    email,
    message,
  });
}

function showLogin(req, res) {
  if (req.session?.admin) return res.redirect("/admin");
  return renderLogin(res, {
    message: req.query.loggedOut === "1" ? "You have been signed out." : "",
  });
}

async function login(req, res, next) {
  const configuredEmail = (process.env.ADMIN_EMAIL || "").trim().toLowerCase();
  const configuredHash = process.env.ADMIN_PASSWORD_HASH || "";
  if (
    !configuredEmail ||
    !/^scrypt\$[a-f\d]{32}\$[a-f\d]{128}$/.test(configuredHash)
  ) {
    return renderLogin(res, {
      status: 503,
      error: "Admin credentials are missing or invalid. Generate ADMIN_PASSWORD_HASH with the setup command in README.",
    });
  }

  const email = typeof req.body.email === "string"
    ? req.body.email.trim().toLowerCase()
    : "";
  const password = typeof req.body.password === "string" ? req.body.password : "";

  if (email.length > 254 || password.length > 1024) {
    return renderLogin(res, {
      status: 400,
      error: "Enter a valid email address and password.",
    });
  }

  try {
    const emailMatches = safeEqualText(email, configuredEmail);
    const passwordMatches = await verifyAdminPassword(password, configuredHash);
    if (!emailMatches || !passwordMatches) {
      return renderLogin(res, {
        status: 401,
        error: "Email or password is incorrect.",
        email,
      });
    }

    return req.session.regenerate((error) => {
      if (error) return next(error);

      req.session.isAuth = true;
      req.session.admin = {
        email: configuredEmail,
        role: "admin",
        status: "Active",
      };

      return req.session.save((saveError) => {
        if (saveError) return next(saveError);
        return res.redirect("/admin");
      });
    });
  } catch (error) {
    return next(error);
  }
}

function logout(req, res, next) {
  const isProduction = process.env.NODE_ENV === "production";
  req.session.destroy((error) => {
    if (error) return next(error);
    res.clearCookie("vrs.admin.sid", {
      httpOnly: true,
      path: "/",
      sameSite: "lax",
      secure: isProduction,
    });
    return res.redirect("/auth/login?loggedOut=1");
  });
}

module.exports = { login, logout, showLogin };
