import express from 'express'
import AuthRoute  from './routes/authRoute.js'
import TodoRoute from './routes/todoRoute.js'
import dotenv from 'dotenv'
import { dbConfig } from './utils/connect.js'
import cookieParser from 'cookie-parser'
import cors from 'cors'
const app=express()
const PORT=3000

dotenv.config()
dbConfig()
app.use(express.json())
app.use(cookieParser())
app.use(
  cors({
    origin: "http://localhost:5173", // your frontend's URL
    credentials: true,               // allow sending cookies
  })
);
app.use('/user',AuthRoute);

app.use('/todos',TodoRoute)


//global error handler


app.use((err, req, res, next) => {
    const statusCode = err.statusCode || 500;
    const message = err.message || "Internal server error";
    res.status(statusCode).json({ error: message });
});
app.listen(PORT,()=>console.log(`server started in ${PORT}`))