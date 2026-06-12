require('dotenv').config() //TO CONNEC THE VARIABLES OF .ENV FILE
const express = require('express') //saving the installed dependecies in a variable 
// import express from "express" // another way of writing it
const app = express()
const port = 3000 // the server will listen somewhere it wont be the air, so in ports server listens the requests

app.get('/', (req, res) => {
  res.send('Hello World!')
}) 
//listen the home route "/" and in response send Hello World, similarly we can handle the other requests also
app.get('/twitter', (req,res)=>{
    res.send("arnab")
})

app.get('/login',(req,res)=>{
    res.send("<h1>PLease log into your account :)</h1>")
}) 

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${process.env.PORT}`)
})

//it's that simple we have made a server listening on localhost:3000 !!!!!!!!!





// notes
// We need to restart the server after making changes to the code.
// Saving the file updates the code on the computer, but the running
// Node.js server does not automatically reload those changes.
// After restarting the server (or using nodemon), the changes are
// reflected on localhost.

// Why?
// When you save the file, the changes are stored on your computer.
// The Node.js server is already running with the old version of the code in memory.
// Until you restart the server, localhost continues to serve the old code.
// Tools like nodemon automatically restart the server whenever you save changes, so you don't need to restart it manually.

// 2)
// when we need to convert this code for production based deployment then it can happen that the port which we are using is free but on other's computer somwe thr port number may be free
// we need to learn about .env package
