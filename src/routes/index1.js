const express = require('express');
const router = express.Router();
const authRouter = require('./auth/index2')
const userRouter = require('./user/index3')
const adminRouter = require('./admin/index4')

const{isloggined , Admin }=require('./../middlewares/auth')




router.use('/auth',authRouter);
router.use('/user',isloggined,userRouter);
router.use('/admin',isloggined,Admin,adminRouter);

module.exports=router;