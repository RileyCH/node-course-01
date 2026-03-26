const { body, validationResult, param } = require("express-validator");

const createBookValidation = [
  body("bookName")
    .notEmpty()
    .withMessage("Book name is required")
    .isLength({ min: 3, max: 100 })
    .withMessage("Book name must be between 3 and 100 characters"),
];

const idValidation = [
  param("id").isMongoId().withMessage("Invalid book ID format"),
];

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

module.exports = { createBookValidation, handleValidationErrors, idValidation };
