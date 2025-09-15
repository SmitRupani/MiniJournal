import express from "express"
import dotenv from "dotenv"
import connectDB from "./config/dbConnection.js"

dotenv.config()

const app = express()
const PORT = process.env.PORT || 8000

//Middleware
app.use(express.json())

connectDB()

//Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})
