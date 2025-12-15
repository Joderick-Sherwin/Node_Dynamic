import express from 'express'
const app=express()

app.get("/",(req,res)=>{
    res.send("Welcome to my webpage")
})

app.get("/api",(req,res)=>{
    res.send("Welcome to my mobile webpage")
})

app.get("/api/about",(req,res)=>{
    res.send(`Hello , I am ${req.query.name}`)
})

app.get("/contact/:first",(req,res)=>{
    res.send(`First name : ${req.params.first}`)
})

app.post("/api",(req,res)=>{
    res.send("Insert request")
})
app.put("/api",(req,res)=>{
    res.send("Update request")
})
app.patch("/api",(req,res)=>{
    res.send("Patch request")
})
app.delete("/api",(req,res)=>{
    res.send("Delete request")
})
app.listen(8080,()=>{
    console.log("Connected")
})