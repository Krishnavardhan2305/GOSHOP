import jwt from "jsonwebtoken";
import User from "../model/User.js";
import dotenv from "dotenv"
dotenv.config();
export const isAuthenticated = (req, res, next) => {
    try {
        // console.log("Cookie header:", req.headers.cookie);
        // console.log("Parsed cookies:", req.cookies);
        // console.log("Token:", !!req.cookies?.token);
        const token = req.cookies?.token;
        if (!token) {
            return res.status(401).json({
                success: false,
                message: "User not authenticated"
            });
        }
        const decode = jwt.verify(token, process.env.SECRET_KEY);
        req.id = decode.userId;
        req.role = decode.role;
        next();
    } catch (error) {
        console.error("Authentication error:", error.message);
        return res.status(401).json({
            success: false,
            message: "Invalid or expired token"
        });
    }
};

export const isAdmin = (req, res, next) => {
    if (req.role !== "admin") {
        return res.status(403).json({
            success: false,
            message: "Access denied. Admin only."
        });
    }
    next();
};