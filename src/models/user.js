const mongoose = require('mongoose');
const timestamp = require('mongoose-timestamp')
const userSchema = new mongoose.Schema({
    email : {type : String , required: true , unique : true},
    first_name :{type : String , required:true , minlenght:3 , maxlenght:20},
    last_name : {type : String , required : true , minlenght:3 , maxlenght:30},
    password : {type : String , required : true},
    is_admin : { type : Boolean , default:false}
});

userSchema.plugin(timestamp);
const User = mongoose.model('User' , userSchema);


module.exports=User;
