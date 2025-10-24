const controller = require('./../controller')
const _ = require('lodash');
const bcrypt = require ('bcrypt');
const jwt = require('jsonwebtoken');

module.exports = new (class extends controller{
    async admindashbord(req,res){
        res.send('your admin - dashbord');
    };

})();
