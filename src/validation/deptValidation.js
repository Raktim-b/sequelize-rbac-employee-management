const Joi = require("joi");

const departmentValidation = Joi.object({
  departmentName: Joi.string().trim().min(3).max(100).required().messages({
    "string.empty": "Department name is required",
    "string.min": "Department name must be at least 3 characters",
    "string.max": "Department name cannot exceed 100 characters",
    "any.required": "Department name is required",
  }),

  description: Joi.string().trim().max(500).allow("", null).messages({
    "string.max": "Description cannot exceed 500 characters",
  }),
});

module.exports = {
  departmentValidation,
};
