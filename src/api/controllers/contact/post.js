const {
  contactValidationSchema,
} = require("../../validations/contact.validation");
const Contact = require("../../models/contact.model.js");
const { reserveContact } = require("../../models/contact-budget");

module.exports = {
  postContact: async (req, res) => {
    try {
      const validatedRequest = await contactValidationSchema.validateAsync(
        req.body
      );

      if (!(await reserveContact())) {
        return res.status(429).json({ message: "Contact limit reached. Please try again later." });
      }
      const message = await Contact.create(validatedRequest);
      return res.send(message);
    } catch (error) {
      if (error.isJoi) return res.status(400).json({ message: "Invalid contact details." });
      return res.status(503).json({ message: "Contact delivery is unavailable." });
    }
  },
};
