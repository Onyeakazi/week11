const mongoose = require('mongoose');
const bcryptjs = require('bcryptjs');

const userScheme = new mongoose.Schema({
    name: {type: String, required: true},
    email: {type: String, unique: true, required: true},
    password: {type: String, required: true}
});

userScheme.pre('save', async function(next){
    if(!this.isModified('password')){
        return next();
    }

    const salt =  await bcryptjs.genSalt(10);
    this.password = await bcryptjs.hash(this.password, salt);
    next();
});

module.exports = mongoose.model('User', userScheme);