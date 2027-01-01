import express from "express";
import {addOrderItems,getOrders, getMyOrders,updateOrderStatus} from "../controller/orderController.js";
import { isAuthenticated, isAdmin } from "../middleware/AuthMiddleware.js"
const router = express.Router();

router.post("/", isAuthenticated, addOrderItems);
router.get("/myorders", isAuthenticated, getMyOrders);
router.get("/", isAuthenticated, isAdmin, getOrders);
router.put("/:id/status", isAuthenticated, isAdmin, updateOrderStatus);

export default router;