const mongoose = require('mongoose');

const userSchema = mongoose.Schema({
  name:{
    type:String,
    unique:true,
    requierd:true
  },

  email:{
    type:String,
    unique:true,
    requierd:true
  },

  password:{
    type:String,
    require:true
  }
})

const userModel = mongoose.model("user", userSchema)

module.exports = userModel