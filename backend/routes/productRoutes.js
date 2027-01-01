import express from "express";

import { getProducts, getProductById, createProduct, updateProduct, deleteProduct } from "../controller/productController.js"
import { isAuthenticated, isAdmin } from "../middleware/AuthMiddleware.js"
import { Upload } from "../middleware/multer.js";

const router = express.Router();

router.get("/", getProducts);
router.get("/:id", getProductById);

router.post("/create",isAuthenticated,isAdmin,Upload,createProduct);
router.put("/:id", isAuthenticated, isAdmin, Upload, updateProduct);
router.delete("/:id", isAuthenticated, isAdmin, deleteProduct);

export default router;