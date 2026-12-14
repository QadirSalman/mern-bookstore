import express from "express"
import dotenv from "dotenv"
import mongoose from "mongoose"
import cors from "cors"
import bookRoute from "./route/book.route.js"
import userRoute from "./route/user.route.js"

dotenv.config()

const app = express()
app.disable("x-powered-by")
const origins = process.env.CLIENT_ORIGINS || "http://localhost:5173,http://127.0.0.1:5173,http://localhost:4173,http://127.0.0.1:4173"
app.use(cors({ origin: origins.split(",").map(origin => origin.trim()) }))
app.use(express.json())

const PORT = process.env.PORT || 4000
const URI = process.env.MONGO_DB_URI

// Connect to Mongo DB
try {
    await mongoose.connect(URI)
    console.log("DB Connected")
} catch {
    console.error("Database connection failed. Check MONGO_DB_URI and database availability.")
    process.exit(1)
}

app.use("/book",bookRoute)
app.use("/user",userRoute)

app.get('/', (req, res) => {
  res.send('Hello AQS!')
})

app.listen(PORT, () => {
  console.log(`Example app listening on port ${PORT}`)
})
