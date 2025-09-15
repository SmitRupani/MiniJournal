import express from "express"
import dotenv from "dotenv"
import connectDB from "./config/dbConnection.js"

import entryRouter from "./routes/entries.routes.js"

dotenv.config()

const app = express()
const PORT = process.env.PORT || 8000

//Middleware
app.use(express.json())
app.use("/api", entryRouter);

connectDB()

//Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})
