import { body, validationResult } from "express-validator";


const validation = (req, res, next) => {

  const errors = validationResult(req);

  if(!errors.isEmpty()) {
    
    const error = new Error("Validation Failed.");
    error.statusCode = 400;
    error.stack = errors.array();

    return next(error);
  };

  next();
}


export const signUpValidator = [

  body('username').isString().withMessage("Username must be a string.").notEmpty().withMessage("Username is required."),

  body('email').isEmail().withMessage("Invalid email format.").notEmpty().withMessage("Email is required."),

  body('password').isStrongPassword().withMessage("Password must be at least 8 characters long and include uppercase letters, lowercase letters, numbers, and symbols.").notEmpty().withMessage("Password is required."),

  validation
];