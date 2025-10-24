const expressValidator = require('express-validator');
const check = expressValidator.check;


module.exports=new class{
    registerValidator(){
   return[
         check('email')
        .isEmail()
        .withMessage('email is not empty'),

        check('first_name')
        .not().isEmpty()
        .withMessage('first_name is not empty '),

          check('last_name')
        .not().isEmpty()
        .withMessage('last_name is not empty '),

        check('password')
        .not().isEmpty()
        .withMessage('password is not empty'),
   ]
    }
    
    loginValidator() {
    return [
             check('email')
        .isEmail()
        .withMessage('email is not empty'),

         check('password')
        .not().isEmpty()
        .withMessage('password is not empty')
    ]
    }
    
    
}