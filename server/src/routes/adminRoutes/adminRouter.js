const express = require("express");
const adminController = require("../../controllers/admin/adminController");
const blogController = require("../../controllers/admin/blogController");

const router = express.Router();

router.get("/", adminController.dashboard);
router.get("/enquiries", adminController.listEnquiries);
router.get("/enquiries/:id", adminController.showEnquiry);
router.get("/blogs", blogController.list);
router.post("/blogs", blogController.create);
router.post("/blogs/:id/delete", blogController.remove);

module.exports = router;
