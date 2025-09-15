import express from "express"
import dotenv from "dotenv"
import connectDB from "./config/dbConnection.js"
import cookieParser from "cookie-parser"

import entryRouter from "./routes/entries.routes.js"
import userRouter from "./routes/user.routes.js"
import authRouter from "./routes/auth.routes.js"

dotenv.config()

const app = express()
const PORT = process.env.PORT || 8000

//Middleware
app.use(express.json())
app.use(cookieParser())
app.use("/api", entryRouter);
app.use("/api/user", userRouter);
app.use("/api/auth", authRouter);

//Connect to database
connectDB()

//Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})
