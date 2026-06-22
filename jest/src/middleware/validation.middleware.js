const{body,validationResult} = require("express-validator")


async function validateResult(req, res, next) {

    const errors = validateResult(req);

    if(!errors.isEmpty()){
        return res.status(400).json({
            errors: errors.array()
        })
    }    
    next();
}

const registerUserValidationRules = [
    body("username")
        .isString()
        .withMessage("username must be string")
        .isLength({min:3, max:20}) 
        .withMessage("username must be in between 3 and 20 characters"),

    validateResult       
]

module.exports = {
    validateResult
}