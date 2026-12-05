const express = require("express");
const ContactSubmission = require("../models/ContactSubmission");
const createMailer = require("../utils/mailer");

const router = express.Router();
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function readText(value) {
  return typeof value === "string" ? value.trim() : "";
}

router.post("/", async (req, res, next) => {
  const submission = {
    name: readText(req.body?.name),
    email: readText(req.body?.email).toLowerCase(),
    phone: readText(req.body?.phone),
    organization: readText(req.body?.organization),
    region: readText(req.body?.region),
    service: readText(req.body?.service),
    message: readText(req.body?.message),
  };

  if (!submission.name || submission.name.length > 120) {
    return res.status(400).json({ error: "Enter a name of 1 to 120 characters." });
  }
  if (submission.email.length > 254 || !emailPattern.test(submission.email)) {
    return res.status(400).json({ error: "Enter a valid email address." });
  }
  if (submission.phone.length > 40 || submission.organization.length > 160) {
    return res.status(400).json({ error: "A contact field exceeds its allowed length." });
  }
  if (submission.region.length > 100 || submission.service.length > 100) {
    return res.status(400).json({ error: "Choose a valid destination and service." });
  }
  if (submission.message.length < 10 || submission.message.length > 4000) {
    return res.status(400).json({ error: "Project details must be between 10 and 4000 characters." });
  }

  try {
    const savedSubmission = await ContactSubmission.create(submission);
    let notification = "not-configured";
    const mailConfigured = Boolean(
      process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS,
    );

    if (mailConfigured) {
      try {
        const mailer = createMailer();
        await mailer.sendMail({
          from: process.env.SMTP_FROM || process.env.SMTP_USER,
          to: process.env.SMTP_TO || process.env.SMTP_USER,
          replyTo: submission.email,
          subject: "New website project enquiry",
          text: [
            `Name: ${submission.name}`,
            `Email: ${submission.email}`,
            `Phone: ${submission.phone || "Not provided"}`,
            `Company: ${submission.organization || "Not provided"}`,
            `Destination: ${submission.region || "Not provided"}`,
            `Service: ${submission.service || "Not provided"}`,
            "",
            submission.message,
          ].join("\n"),
        });
        notification = "sent";
      } catch (error) {
        console.error("Could not send contact notification:", error.message);
        notification = "failed";
      }
    }

    return res.status(201).json({
      data: { id: savedSubmission.id },
      notification,
    });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
