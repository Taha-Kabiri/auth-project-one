const express = require('express');
const authRouter = express.Router();
const controller = require('./controller')

authRouter.post('/',
    controller.dashbord
);

authRouter.post('/me',
    controller.me
);

module.exports=authRouter;
