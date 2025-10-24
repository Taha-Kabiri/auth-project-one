const controller = require('./../controller')
const _ = require('lodash');
const bcrypt = require ('bcrypt');
const jwt = require('jsonwebtoken');

module.exports = new (class extends controller{
    async register(req,res){
        let user = await this.User.findOne({ email : req.body.email });
        if(user){
            return this.response({
                res,
                code:400,
                message:" this user registred ",
                data:null
            });
        }
        user = new this.User(_.pick(req.body , ["email","first_name","last_name","password"]));

        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(user.password , salt);


       await user.save();

       this.response({
        res,
        message:"save persone successfuly register",
        data: _.pick(user ,["_id" , "first_name" , "last_name" , "email"]),
    });
    };

    async login(req,res){
      const user = await this.User.findOne({email:req.body.email});
      if(!user){
            return this.response({
                res,
                code:400,
                message:`email or password is n't registred`,
                data : null
            });
      };
      const isValid = bcrypt.compare(req.body.password , user.password);
      if(!isValid){
            return this.response({
                res,
                code:400,
                message:`email or password is n't registered`,
                data:null

            }) ;
      };

      const token = jwt.sign({_id:user.id} , config.get('jwt-key'));
      this.response({
        res,
        message:` successfuly is login in :   `,
        data:{token},
      });
    };
})();