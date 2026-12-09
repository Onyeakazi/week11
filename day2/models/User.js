const mongoose = require('mongoose');
const bcryptjs = require('bcryptjs');

const userScheme = new mongoose.Schema({
    email: {type: String, unique: true, required: true},
    password: {type: String, required: true},
    role: {type: String, enum: ['user', 'admin'], default: 'user'},
});

userScheme.pre('save', async function(next){
    if(!this.isModified('password')){
        return next();
    }

    const salt =  await bcryptjs.genSalt(10);
    this.password = await bcryptjs.hash(this.password, salt);
    next();
});

// Method to compare entered password with hashed password
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userScheme);