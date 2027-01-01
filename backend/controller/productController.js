import Product from "../model/Product.js";
import getDataUri from "../config/dataUri.js";
import cloudinary from "../config/cloudinary.js";
export const getProducts = async (req, res) => {
    try {
        const products = await Product.find({}).sort({ createdAt: -1 });
        return res.status(200).json({
            success: true,
            products
        });
    } catch (error) {
        console.error("Get products error:", error.message);
        return res.status(500).json({
            success: false,
            message: "Failed to fetch products"
        });
    }
};


export const getProductById = async (req, res) => {
    try {
        const { id } = req.params;
        const product = await Product.findById(id);
        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }
        return res.status(200).json({
            success: true,
            product
        });
    } catch (error) {
        return res.status(400).json({
            success: false,
            message: "Invalid product ID"
        });
    }
};

export const createProduct = async (req, res) => {
    try {
        const { name, description, price, category, stock } = req.body;

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload a product image"
            });
        }

        const fileUri = getDataUri(req.file);
        const result = await cloudinary.uploader.upload(fileUri.content);
        const product = await Product.create({
            name,
            description,
            price: Number(price),
            category,
            stock: Number(stock),
            imageUrl: result.secure_url
        });

        return res.status(201).json({
            success: true,
            message: "Product created successfully",
            product
        });

    } catch (error) {
        console.log("Upload error:", error.message);
        console.log("HTTP code:", error.http_code);
        console.log("Detailed error:", error.error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


export const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const product = await Product.findById(id);
        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }
        const {
            name,
            description,
            price,
            category,
            stock
        } = req.body;

        if (name !== undefined) product.name = name;
        if (description !== undefined) product.description = description;
        if (price !== undefined) product.price = Number(price);
        if (category !== undefined) product.category = category;
        if (stock !== undefined) product.stock = Number(stock);

        if (req.file) {
            const result = await cloudinary.uploader.upload(req.file.path);
            product.imageUrl = result.secure_url;
        }

        await product.save();
        return res.status(200).json({
            success: true,
            message: "Product updated successfully",
            product
        });

    }
    catch (error) {
        console.error("Update product error:", error.message);
        return res.status(500).json({
            success: false,
            message: "Failed to update product"
        });
    }
};

export const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const product = await Product.findById(id);
        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }
        await Product.findByIdAndDelete(id);
        return res.status(200).json({
            success: true,
            message: "Product deleted successfully"
        });

    } catch (error) {
        console.error("Delete product error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to delete product"
        });
    }
};