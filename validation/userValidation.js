const Joi = require("joi");

const registerUserValidation = (req, res, next) => {
    const schema = Joi.object({
    firstName: Joi.string().min(2).trim().regex(/^[A-Za-z]{3,}$/).required().messages({
          "any.required": "First Name is required",
          "string.empty": "First Name cannot be empty",
          "string.pattern.base": "First Name must be letters only either lowercase or uppercase and it must be at least 3 characters long.",
    }),
    lastName: Joi.string().min(2).trim().regex(/^[A-Za-z]{3,}$/).required().messages({
          "any.required": "Last Name is required",
          "string.empty": "Last Name cannot be empty",
          "string.pattern.base": "Last Name must be letters only either lowercase or uppercase and it must be at least 3 characters long.",
    }),
    email: Joi.string().email().trim().required().messages({
            "any.required": "Email is required",
            "string.empty": "Email cannot be empty",
            "string.email": "Email must be a valid email"
        }),

    password: Joi.string().min(8).pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/).required().messages({
            "any.required": "Password is required",
            "string.empty": "Password must not be empty",
            "string.pattern.base": "Password must contain at least lowercase, uppercase, digit and special character and must be minimum of 8 characters",
        }),

    confirmPassword: Joi.string().valid(Joi.ref("password")).required().messages({
            "any.only": "Passwords do not match"
        })

});

const { error } = schema.validate(req.body);
    if (error) {
        return res.status(400).json({
            message: error.details[0].message
        });
    }
    next();
}


const loginUserValidation = (req, res, next) => {
    const schema = Joi.object({
        email: Joi.string().email().trim().required().messages({
            "any.required": "Email is required",
            "string.empty": "Email cannot be empty",
            "string.email": "Email must be a valid email"
        }),
        password: Joi.string().min(8).pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/).required().messages({
            "any.required": "Password is required",
            "string.empty": "Password must not be empty",
            "string.pattern.base": "Password must contain at least lowercase, uppercase, digit and special character and must be minimum of 8 characters",
        }),
    })
    const { error } = schema.validate(req.body);
    if (error) {
        return res.status(400).json({
            message: error.details[0].message
        });
    }
    next();
}



const verifyEmailValidation = (req, res, next) => {
    const schema = Joi.object({
        email: Joi.string().email().trim().required().messages({
            "any.required": "Email is required",
            "string.empty": "Email cannot be empty",
            "string.email": "Email must be a valid email"
        }),
         otp: Joi.string().length(6).required()
        });
        const { error } = schema.validate(req.body);
    if (error) {
        return res.status(400).json({
            message: error.details[0].message
        });
    }
    next();
}

const forgotPasswordValidation = (req, res, next) => {
    const schema = Joi.object({
        email: Joi.string().email().trim().required().messages({
            "any.required": "Email is required",
            "string.empty": "Email cannot be empty",
            "string.email": "Email must be a valid email"
        })
    })
    const { error } = schema.validate(req.body);
    if (error) {
        return res.status(400).json({
            message: error.details[0].message
        });
    }
    next();
}
   

const resetPasswordValidation = (req, res, next) => {
    const schema = Joi.object({
         email: Joi.string().email().trim().required().messages({
            "any.required": "Email is required",
            "string.empty": "Email cannot be empty",
            "string.email": "Email must be a valid email"
        }),
        otp: Joi.string().length(6).required(),
        
        newPassword: Joi.string().min(8).pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/).required().messages({
            "any.required": "Password is required",
            "string.empty": "Password must not be empty",
            "string.pattern.base": "Password must contain at least lowercase, uppercase, digit and special character and must be minimum of 8 characters",
        }),
        confirmPassword: Joi.string().valid(Joi.ref("newPassword")).required().messages({
            "any.only": "Passwords do not match"
        }),
    });
    const { error } = schema.validate(req.body);
    if (error) {
        return res.status(400).json({
            message: error.details[0].message
        });
    }
    next();
}

const changePasswordValidation = (req, res, next) => {
    const schema = Joi.object({
    currentPassword: Joi.string().required().messages({
        "any.required": "Current Password is required",
        "string.empty": "Current Password must not be empty"
    }),
    newPassword: Joi.string().min(8).required().messages({
        "any.required": "New Password is required",
        "string.empty": "New Password must not be empty",
        "string.pattern.base": "New Password must contain at least lowercase, uppercase, digits, and special characters and must be a minimum of 8 characters",
        "string.min": "New Password must be at least 8 characters long"
    }),
    confirmNewPassword: Joi.string()
        .valid(Joi.ref('newPassword')).required().messages({
            "any.only": "Passwords do not match"
        })
    })
    const { error } = schema.validate(req.body);
    if (error) {
        return res.status(400).json({
            message: error.details[0].message
        });
    }
    next();
}


// const updateProfileValidation = (req, res, next) => {
//     const schema = Joi.object({
//         fullName: Joi.string().trim().min(3)}).min(1);
//         const { error } = schema.validate(req.body);
//     if (error) {
//         return res.status(400).json({
//             message: error.details[0].message
//         });
//     }
//     next();
// }

module.exports = {
    registerUserValidation,
    loginUserValidation,
    verifyEmailValidation,
    forgotPasswordValidation,
    resetPasswordValidation,
    changePasswordValidation
};