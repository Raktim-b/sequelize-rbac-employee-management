const Joi = require("joi");

const registerValidation = Joi.object({
  name: Joi.string().trim().min(3).max(50).required().messages({
    "string.empty": "Name is required",
    "string.min": "Name must be at least 3 characters",
    "string.max": "Name cannot exceed 50 characters",
    "any.required": "Name is required",
  }),

  email: Joi.string().trim().email().required().messages({
    "string.empty": "Email is required",
    "string.email": "Please enter a valid email address",
    "any.required": "Email is required",
  }),

  password: Joi.string().min(6).max(20).required().messages({
    "string.empty": "Password is required",
    "string.min": "Password must be at least 6 characters",
    "string.max": "Password cannot exceed 20 characters",
    "any.required": "Password is required",
  }),
});

const loginValidation = Joi.object({
  email: Joi.string().trim().email().required().messages({
    "string.empty": "Email is required",
    "string.email": "Please enter a valid email address",
    "any.required": "Email is required",
  }),

  password: Joi.string().min(6).max(20).required().messages({
    "string.empty": "Password is required",
    "string.min": "Password must be at least 6 characters",
    "string.max": "Password cannot exceed 20 characters",
    "any.required": "Password is required",
  }),
});

const roleValidation = Joi.object({
  role: Joi.string().trim().min(3).max(30).required().messages({
    "string.empty": "Role name is required",
    "string.min": "Role name must be at least 3 characters",
    "string.max": "Role name cannot exceed 30 characters",
    "any.required": "Role name is required",
  }),
});

module.exports = { roleValidation, loginValidation, registerValidation };
