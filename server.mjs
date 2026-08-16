import "dotenv/config"
import express from "express"
import{ postRoutes } from "./routes/index.mjs"
import cors from "cors"
import { connect_datebase } from "./libs/mongodb.mjs"

const app = express()

// Body Parser
app.use(express.json())

// Cors
app.use(cors({
    origin: "http://localhost:5001",
    methods: "*"
}))

const PORT = process.env.PORT || 5001

app.get("/", (req , res) => {
    res.send("Hello World Server")
})

app.use("/api/v1", postRoutes)

app.listen(PORT, () => {
    console.log("Server is runnning....")
    connect_datebase()
})