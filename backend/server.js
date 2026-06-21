import "dotenv/config"
import express from "express"
import cors from "cors"

import connectDB from "./config/db.js"

const app = express()
const PORT = 8000 || process.env.PORT

app.use(cors())
app.use(express.json())

await connectDB()
app.listen(PORT, ()=>{
    console.log("Server is running...")
})
