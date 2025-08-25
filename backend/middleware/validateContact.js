// middlewares/validateContact.js

module.exports = function validateContact(req, res, next) {
  const { fullname, email, message } = req.body;

  if (!fullname || fullname.trim() === "") {
    return res.status(400).json({ error: "Full name is required." });
  }
  if (!email || email.trim() === "") {
    return res.status(400).json({ error: "Email is required." });
  }
  // Simple email format check (optional, can improve with regex)
  if (!/\S+@\S+\.\S+/.test(email)) {
    return res.status(400).json({ error: "Invalid email format." });
  }
  if (!message || message.trim() === "") {
    return res.status(400).json({ error: "Message is required." });
  }

  // All validations passed
  next();
};
