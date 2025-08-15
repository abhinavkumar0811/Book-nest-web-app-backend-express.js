import joi from "joi";

// signup validation
const signupValidation = joi.object({
  userName: joi.string().alphanum().min(3).max(80).required().messages({
    "string.base": "user must be in string",
    "string.empty": "username is required",
    "string.min": "username should contain atleast 3 charactor",
    "string.max": "username must be less then 80 charactor",
    "any.required": "username is required",
  }),
  phoneNo: joi.number().min(10).required().messages({
    "number.base": "Phone number must be a number",
    "number.min": "Phone number must have 10 digits",
    "number.max": "Phone number must have 10 digits",
    "any.required": "Phone number is required",
  }),
  email: joi
    .string()
    .email({ minDomainSegments: 2, tlds: { allow: ["com", "net"] } })
    .required()
    .messages({
      "string.empty": "Email is required",
    }),
  name: joi.string().min(1).max(500).required().messages({
    "string.base": "Name must be a string",
    "string.empty": "Name is required",
    "string.min": "Name must contain at least 1 character",
    "string.max": "Name must be less than 500 characters",
    "any.required": "Name is required",
  }),
  password: joi
    .string()
    .pattern(new RegExp("^[a-zA-Z0-9]{6,30}$"))
    .required()
    .messages({
      "string.base": "Password must be a string",
      "string.empty": "Password is required",
      "string.pattern.base":
        "Password must be 6-30 characters and alphanumeric",
      "any.required": "Password is required",
    }),

  // confirmPassword: joi.any().valid(joi.ref("password")).required().messages({
  //   "any.only": "Confirm password does not match password",
  //   "any.required": "Confirm password is required",
  // }),
  dateOfBirth: joi.number().integer().min(1947).max(2025),

  
});

export { signupValidation };
