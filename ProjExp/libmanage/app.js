const express = require('express');
const bcryptjs = require('bcryptjs');

const session = require('express-session');
const Method = require('method-override');
const { connectDB } = require('./db');
const userRouter = require('./Routing/userRouting');
const app = express();

connectDB()
app.use(express.json())
app.use(express.urlencoded({extended:true}))


app.set("view engine", "ejs")

app.use("/", userRouter)

app.listen(3000, (req, resp)=> {
  console.log("Running on Port 3000");
})