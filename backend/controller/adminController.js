import Order from "../model/Order.js";
import Product from "../model/Product.js";
import User from "../model/User.js";

export const getAdminStats = async (req, res) => {
    try {
        const totalOrders = await Order.countDocuments({});
        const totalProducts = await Product.countDocuments({});
        const totalUsers = await User.countDocuments({
            role: "user"
        });
        const orders = await Order.find({});

        const totalRevenue = orders.reduce((acc, order) => acc + order.totalAmount,0);
        return res.status(200).json({
            success: true,
            totalOrders,
            totalProducts,
            totalUsers,
            totalRevenue
        });

    } catch (error) {
        console.error("Admin stats error:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to fetch admin statistics"
        });
    }
};