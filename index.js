const express = require('express');
const app = express();
const mongoose = require('mongoose');
const debug = require('debug')('app:main');
const config = require('config');

const router = require('./src/routes/index1')

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static('public'));


mongoose.connect(config.get('db.address'))
.then(()=>debug('connect to mongodb '))
.catch(()=>debug('con not connectto mongodb :('))

app.use('/api',router);
app.listen(3000,console.log('listening port 3000 . . . ')); 