exports.validate = (schema) => ( req, res, next) => {
  try {
    const res = schema.parse(req.body);
    next();
  } catch (err) {
    return res.status(400).json({
      message: "Validation failed",
      errors: err.errors
    });
  }
};
