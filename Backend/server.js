require("dotenv").config()
const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
const authRoutes = require("./routes/authRoutes")
const app = express()
app.use(express.json())
app.use(cors())
const PORT = process.env.PORT
const MONGO_URL = process.env.MONGO_URL
mongoose.connect(MONGO_URL)
.then(()=>{
    console.log("Mongo Connected")
    app.listen(PORT,()=>{
        console.log(`Server started ${PORT}`)
    })
})
.catch(err=>console.log(err))
app.use("/auth",authRoutes)