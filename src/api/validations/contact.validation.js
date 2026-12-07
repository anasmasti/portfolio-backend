const Joi = require("joi");

const contactValidationSchema = Joi.object({
  first_name: Joi.string().trim().max(100).required(),
  last_name: Joi.string().trim().max(100).required(),
  phone: Joi.string().trim().max(40).allow("").pattern(/^\+?(?=(?:\D*\d){7,15}\D*$)[0-9() .-]+$/),
  email: Joi.string().trim().max(254).email({ tlds: { allow: false } }).required(),
  message: Joi.string().trim().min(10).max(5000).required(),
  topic: Joi.string().valid("Job offer", "Project", "Collab", "Just hi"),
});

module.exports = { contactValidationSchema };
