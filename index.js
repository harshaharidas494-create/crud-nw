require("dotenv").config()
const cors=require("cors")
const express = require("express")
require("./config/db")
const routes=require("./routes")


const server= express()

server.use(cors())
server.use(express.json())
server.use(routes)

const PORT = process.env.PORT || 3000

server.listen(PORT, () => {
    console.log(`server started on port ${PORT}`);
})
server.get("/",(req,res)=>{
    res.status(200).send(`<h1>server started</h1>`)
})