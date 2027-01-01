import express from "express";
import { isAuthenticated } from "../middleware/authMiddleware.js";
import { createOrder } from "../controller/paymentController.js";
import { verifyPayment } from "../controller/paymentController.js";

const router = express.Router();


router.post("/create", isAuthenticated, createOrder);
router.post("/verify", isAuthenticated, verifyPayment);

export default router;