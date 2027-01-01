import express from "express";
import dotenv from "dotenv";
import cors from "cors"
import connectDb from "./config/db.js";
import cookieParser from "cookie-parser";
import authRouter from "./routes/authRoutes.js"
import productRouter from "./routes/productRoutes.js"
import orderRouter from "./routes/orderRoutes.js"
import paymentRouter from "./routes/paymentRoutes.js"
import adminRouter from "./routes/adminRoutes.js"
dotenv.config();
const app=express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
connectDb();
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "E-commerce API is running"
    });
});


app.use("/api/auth", authRouter);
app.use("/api/products",productRouter)
app.use("/api/order",orderRouter)
app.use("/api/payment",paymentRouter)
app.use("/api/admin",adminRouter)
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});