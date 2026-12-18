const mongoose = require('mongoose');

const libSchema = mongoose.Schema({
  title:{
    type:String,
    min:3,
    required:true
  },

  author:{
    type:String,
    required:true
  },

  isbn:{
    type:String,
    unique:true,
   required:true
  },

  category:{
    type:String,
    required:true
  },

  price:{
    type:Number,
    min:1,
    required
  }
})

const libModel = mongoose.model("lib", libSchema)

module.exports = libModel