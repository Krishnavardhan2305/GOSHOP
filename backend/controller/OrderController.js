import mongoose from "mongoose";
import Order from "../model/Order.js";
import Product from "../model/Product.js";
import User from "../model/User.js";
import { sendEmail } from "../utils/sendEmail.js";

export const addOrderItems = async (req, res) => {
    try {
        const { items, address, paymentId } = req.body;

        // Check whether items are provided
        if (!items || items.length === 0) {
            return res.status(400).json({
                success: false,
                message: "No order items"
            });
        }

        // Get user details
        const user = await User.findById(req.id);
        console.log(user.email);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        let totalAmount = 0;
        const orderItems = [];

        for (const item of items) {
            const product = await Product.findById(item.productId);
            if (!product) {
                return res.status(404).json({
                    success: false,
                    message: "Product not found"
                });
            }
            if (item.qty <= 0 || item.qty > product.stock) {
                return res.status(400).json({
                    success: false,
                    message: `Invalid quantity for ${product.name}`
                });
            }
            orderItems.push({
                productId: product._id,
                qty: item.qty,
                price: product.price
            });
            totalAmount += product.price * item.qty;
            product.stock -= item.qty;
            await product.save();
        }

        // Create order
        const order = await Order.create({
            userId: req.id,
            items: orderItems,
            totalAmount,
            address,
            paymentId
        });

        try 
        {
            const message = ` 
                <h2>Order Confirmation</h2>
                <p>Hello ${user.name},</p>
                <p>Thank you for shopping with us!</p>
                <p>Your order has been placed successfully.</p>
                <p><strong>Order ID:</strong> ${order._id}</p>
                <p><strong>Total Amount:</strong> ₹${totalAmount}</p>
                <p>We'll notify you when your order is shipped.</p>
                <p>Thank you for choosing GoShop!</p>
            `;
            await sendEmail(
                user.email,
                "Order Confirmation - GoShop",
                message
            );
        } catch (emailError) {
            console.log("Email sending failed:", emailError.message);
        } 
        return res.status(201).json({
            success: true,
            message: "Order placed successfully",
            order
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


export const getMyOrders = async (req, res) => {
    try {
        const userId = req.id;
        const orders = await Order.find({ userId })
            .populate("items.productId", "name imageUrl price")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            orders
        });

    } catch (error) {
        console.error("Get my orders error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch your orders"
        });
    }
};

export const getOrders = async (req, res) => {
    try {
        const orders = await Order.find({})
            .populate("userId", "name email")
            .populate("items.productId", "name imageUrl")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            orders
        });

    } catch (error) {
        console.error("Get all orders error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch orders"
        });
    }
};


export const updateOrderStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid order ID"
            });
        }

        const allowedStatuses = [
            "Pending",
            "Shipped",
            "Delivered"
        ];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid order status"
            });
        }

        const order = await Order.findById(id);

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found"
            });
        }

        order.status = status;

        const updatedOrder = await order.save();

        return res.status(200).json({
            success: true,
            message: "Order status updated successfully",
            order: updatedOrder
        });

    } catch (error) {
        console.error("Update order status error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to update order status"
        });
    }
};