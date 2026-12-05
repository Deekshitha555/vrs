const express = require("express");
const adminAuthController = require("../../controllers/admin/adminAuthController");
const isAdmin = require("../../middleWare/isAdmin");

const router = express.Router();

router.get("/login", adminAuthController.showLogin);
router.post("/login", adminAuthController.login);
router.post("/logout", isAdmin, adminAuthController.logout);

module.exports = router;
