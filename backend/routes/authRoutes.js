import express from "express";
import { getCurrentUser, getUsers, Login, logout, registerUser, verifyOTP} from "../controller/authController.js";
import  { isAdmin, isAuthenticated } from "../middleware/AuthMiddleware.js";
const router = express.Router();

router.post("/register", registerUser);
router.post("/login",Login);
router.post("/verify-otp", verifyOTP);
router.get("/users",isAuthenticated,isAdmin,getUsers);
router.get("/me", isAuthenticated, getCurrentUser);
router.post("/logout", logout);

export default router;