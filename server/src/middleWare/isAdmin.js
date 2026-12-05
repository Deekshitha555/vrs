function isAdmin(req, res, next) {
  if (
    req.session?.isAuth !== true ||
    !req.session.admin ||
    req.session.admin.status !== "Active"
  ) {
    return res.redirect("/auth/login");
  }

  res.locals.admin = req.session.admin;
  return next();
}

module.exports = isAdmin;
