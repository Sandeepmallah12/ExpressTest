const express = require('express');
const { default: mongoose } = require('mongoose');
const { regForm, adduser, loginForm, login, dashboard, logout } = require('../Controller/userController');

const userRouter = express.Router()

userRouter.get("/", regForm)
userRouter.post("/adduser", adduser)

userRouter.get("/login", loginForm)
userRouter.post("/login", login)

userRouter.get("/dashboard", dashboard)
userRouter.post("/logout", logout)

module.exports = userRouter