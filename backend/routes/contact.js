const express = require("express");
const router = express.Router();
const Contact = require("../models/contact");
const transporter = require("../config/mailer");
const validateContact = require("../middleware/validateContact");

// Use validation middleware before handler
router.post("/", validateContact, async (req, res, next) => {
  const { fullname, email, reason, budget, message } = req.body;

  try {
    // Save contact message to DB
    const newContact = new Contact({ fullname, email, reason, budget, message });
    await newContact.save();

    // Prepare email to admins (multiple emails comma-separated in env)
    const adminMailOptions = {
      from: `"KreaTechHub Contact" <${process.env.ADMIN_EMAIL}>`,
      to: process.env.ADMIN_RECEIVER_EMAIL, // e.g. "admin1@example.com,admin2@example.com"
      subject: "New Contact Form Submission",
      html: `
        <h2>New Contact Submission</h2>
        <p><strong>Full Name:</strong> ${fullname}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Reason:</strong> ${reason}</p>
        <p><strong>Budget:</strong> Rs${budget.min} - Rs${budget.max}</p>
        <p><strong>Message:</strong><br>${message}</p>
      `,
    };

    // Send email to admins
    await transporter.sendMail(adminMailOptions);

    // Prepare confirmation email to user
    const userMailOptions = {
      from: `"KreaTechHub Team" <${process.env.ADMIN_EMAIL}>`,
      to: email,
      subject: "Thank you for contacting KreaTechHub!",
      html: `
        <p>Hi ${fullname},</p>
        <p>Thank you for reaching out to us. We have received your message and will get back to you shortly.</p>
        <h4>Your Submission Details:</h4>
        <p><strong>Reason:</strong> ${reason}</p>
        <p><strong>Budget:</strong> Rs${budget.min} - Rs${budget.max}</p>
        <p><strong>Message:</strong><br>${message}</p>
        <p>Best Regards,<br />KreaTechHub Team</p>
      `,
    };

    // Send confirmation email to user
    await transporter.sendMail(userMailOptions);

    res.status(201).json({ message: "Contact saved and emails sent!" });
  } catch (error) {
    console.error("Error in contact POST:", error);
    // Pass error to centralized error handler middleware if you have one
    next(error);
    // If you don't use error handler middleware, replace with:
    // res.status(500).json({ error: "Failed to save contact or send emails." });
  }
});

module.exports = router;
