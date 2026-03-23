


const express = require("express")

const app = express()

const Port = 3001

app.use(function(req,res,next){
    
    next()
    
})

app.get("/" , function(req,res){
    res.send("hello this is home page")
})

app.get("/profile/:username" , function(req,res){
    res.send(`hello this is ${req.params.username} profile page...`)
})


app.get("/about" , function(req,res ){
    res.send(`hello this is about page`)
})


app.listen(Port , function(){
    console.log(`server runing at port http://localhost:${Port}`);
})