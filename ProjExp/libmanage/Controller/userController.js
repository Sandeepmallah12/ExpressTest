const express = require('express');
const bcryptjs = require('bcryptjs');
const userModel = require('../Model/userModel');

const adduser = async (req, resp)=> {
  try {
    const {name, email, password} = req.body
    const hashPassword = await bcryptjs.hash(password,10)
    await userModel.create({name, email, password:hashPassword})
    resp.redirect("/login")
  } catch (error) {
    console.log(error);  
  }
}

const regForm = async (req, resp)=> {
  resp.render("register")
}

const loginForm = async (req, resp)=> {
  resp.render("login")
}

const login = async (req, resp)=> {
  try {
    const {name, password} = req.body
    const user = await userModel.findOne({name})
    if(user && await bcryptjs.compare(password, user.password)){
      req.session.name = req.body.name
       resp.redirect("/dashboard")
    }else{
      resp.redirect("/login")
    } 
  } catch (error) {
    console.log(error);
    
  }
}

const dashboard = async (req,resp) => {
    try {
        if (req.session.name) {
            const blog = await userModel.find()
            resp.render("dashboard",{name:req.session.name, user})
        } else {
            resp.redirect("/login")
        }
    } catch (error) {
        console.log(error);
    }
}

const logout = async (req, resp)=> {
 req.session.destroy(()=> {
  resp.redirect("/login")
 })
}



module.exports = {regForm, adduser, login, loginForm, dashboard, logout}
























