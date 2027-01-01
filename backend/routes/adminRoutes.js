import express from "express";
const router = express.Router();
import { getAdminStats } from "../controller/adminController.js";
import { isAdmin, isAuthenticated } from "../middleware/authMiddleware.js";
router.get("/stats", isAuthenticated, isAdmin, getAdminStats);
export default router;