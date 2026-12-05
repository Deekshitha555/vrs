const express = require("express");
const Service = require("../models/Service");

const router = express.Router();

router.get("/", async (req, res, next) => {
  try {
    const services = await Service.find({ active: true })
      .select("name slug description")
      .sort({ order: 1 })
      .lean();

    res.json({ data: services });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
