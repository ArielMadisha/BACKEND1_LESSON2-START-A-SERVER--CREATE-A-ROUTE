//  EXPRESS.js = MINIMAL FRAMEWORK FOR BUILDING WEB SERVERS WITH NODEJS

const express = require('express');

const app = express()

// DEFINE A ROUTE

app.get("/", (req, res) =>{
    res.send("Hello from express")
})

// EASIER METHOD
app.listen(3000, () =>{
    console.log("Server is running on http://localhost:3000")
})

app.listen(8000)
