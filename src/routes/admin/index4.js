const express = require('express');
const authRouter = express.Router();
const controller = require('./controller')

authRouter.post('/',
    controller.admindashbord,

);

module.exports=authRouter;
