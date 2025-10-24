const User = require ('./../models/user');
const config = require('config');
const jwt = require('jsonwebtoken');

async function isloggined (req,res,next){
const token = req.header('kled-jwt');
if(!token)res.status(401).send('access denied');
try{
    const decoded = jwt.verify(token , config.get('jwt_key'));
    const user = await User.findById(decoded._id);
    console.log(user);
    req.user=user;
    next();
}catch(ex){
    res.status(400).send('invalid token . . . ')
}};
async function Admin(req,res,next){
if(!req.user.is_admin) return res.status(403).send(json({
    message: " your not admin ",
    data:null
}));
    next();
}
    

module.exports={
    isloggined,Admin
};