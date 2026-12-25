const Joi = require('joi');

const validateMovieData = (req, res, next) => {
  const schema = Joi.object({
    title: Joi.string().trim().required(),
    director: Joi.string().trim().required(),
    releaseYear: Joi.number().integer().min(1800).max(2035).required(),
    genre: Joi.string().trim().allow('', null).optional(),
    rating: Joi.number().min(0).max(10).allow(null).optional(),
    description: Joi.string().trim().allow('', null).optional(),
    posterUrl: Joi.string().trim().allow('', null).optional(),
  });

  const { error } = schema.validate(req.body);
  if (error) {
    return res.status(400).json({
      message: error.details[0].message,
    });
  }
  next();
};

const validateUpdateMovieData = (req, res, next) => {
  const schema = Joi.object({
    title: Joi.string().trim().optional(),
    director: Joi.string().trim().optional(),
    releaseYear: Joi.number().integer().min(1800).max(2035).optional(),
    genre: Joi.string().trim().allow('', null).optional(),
    rating: Joi.number().min(0).max(10).allow('', null).optional(),
    description: Joi.string().trim().allow('', null).optional(),
    posterUrl: Joi.string().trim().allow('', null).optional(),
  }).min(1);

  const { error } = schema.validate(req.body);
  if (error) {
    return res.status(400).json({
      message: error.details[0].message,
    });
  }
  next();
};

module.exports = { validateMovieData, validateUpdateMovieData };