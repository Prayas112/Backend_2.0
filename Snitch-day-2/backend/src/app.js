import express from "express"
import cookieParser from "cookie-parser"
import morgan from "morgan"
import routes from "./routes/auth.routes"
import cors from "cors"

const app = express()

app.use(morgan("dev"))
app.use(express.json())
app.use(cookieParser())
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  }),
);

app.use("/api/auth", routes)


export default app