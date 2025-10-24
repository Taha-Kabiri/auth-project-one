const{validationResult} = require('express-validator');
const autoBind = require('auto-bind')
const User = require ('./../models/user');
module.exports = class{
    constructor(){
        this.User = User; 
        autoBind(this);
    }
    validationBody(req,res){
       const result = validationResult(req);
       if(!result.isEmpty()){
        const error = result.array();
        const message = [] ;
        error.forEach(err=> message.push(err.msg));
        res.status(400).json({
            message: 'validation error' ,
            data:message
        });
        return false;
       }
       return true;
    };
    validate (req,res,next){
        if(!this.validationBody(req,res)){
            return;
        }
        next();
    }
    response({res,message, code=200,data={}}){
        res.status(code).json({
            message,
            data,
        }); 
    }
};