const Joi = require("joi");

const passwordRegex = /(?=.*[A-Z])(?=.*[!@#$%^&*(),.?\":{}|<>])/;

const signup = Joi.object({
  name: Joi.string().min(20).max(60).required(),
  email: Joi.string().email().required(),
  address: Joi.string().max(400).allow("", null),
  password: Joi.string().min(8).max(16).pattern(passwordRegex).required(),
});

const login = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

module.exports = { signup, login };
