const express = require('express');
const authRouter = express.Router();
const controller = require('./controller')
const validator = require('./validator')
authRouter.post(
    '/register',
    validator.registerValidator(),
    controller.validate,
    controller.register
);

authRouter.post(
    '/login',
    validator.loginValidator(),
    controller.validate,
    controller.login
);

module.exports=authRouter;
