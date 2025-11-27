// src/utils/validators.js
const Joi = require('joi');

const registerSchema = Joi.object({
  name: Joi.string().max(100).allow('', null),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required()
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});

const habitSchema = Joi.object({
  title: Joi.string().max(100).required(),
  description: Joi.string().allow('', null),
  category: Joi.string().max(50).allow('', null),
  frequency: Joi.object().optional(), // free-form json: {type: 'daily'} or {type:'weekly', days: [1,3,5]}
  status: Joi.string().valid('active', 'paused', 'completed').optional(),
  start_date: Joi.date().required()
});

const habitUpdateSchema = Joi.object({
  title: Joi.string().max(100).optional(),
  description: Joi.string().allow('', null).optional(),
  category: Joi.string().max(50).allow('', null).optional(),
  frequency: Joi.object().optional(),
  status: Joi.string().valid('active','paused','completed').optional(),
  start_date: Joi.date().optional()
});

const trackSchema = Joi.object({
  date: Joi.date().required(), // expect YYYY-MM-DD or full iso
  completed: Joi.boolean().required()
});

module.exports = {
  registerSchema,
  loginSchema,
  habitSchema,
  habitUpdateSchema,
  trackSchema
};
