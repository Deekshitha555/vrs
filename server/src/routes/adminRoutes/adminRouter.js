const express = require("express");
const adminController = require("../../controllers/admin/adminController");

const router = express.Router();

router.get("/", adminController.dashboard);
router.get("/enquiries", adminController.listEnquiries);
router.get("/enquiries/:id", adminController.showEnquiry);

module.exports = router;
