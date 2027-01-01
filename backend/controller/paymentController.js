import Razorpay from "razorpay";
import crypto from "crypto";
import dotenv from "dotenv"
dotenv.config();
// const razorpay = new Razorpay({
//     key_id: process.env.RAZORPAY_KEY_ID,
//     key_secret: process.env.RAZORPAY_KEY_SECRET
// });

export const createOrder = async (req, res) => {
    try {
        const { amount } = req.body;
        if (!amount || amount <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid amount"
            });
        }
        const options = {
            amount: Math.round(amount * 100),
            currency: "INR"
        };
        const order = await razorpay.orders.create(options);
        return res.status(200).json({
            success: true,
            order
        });
    } catch (error) {
        console.error("Create payment order error:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to create payment order"
        });
    }
};

export const verifyPayment = async (req, res) => {
    try {
        const {razorpay_order_id,razorpay_payment_id,razorpay_signature} = req.body;
        if (!razorpay_order_id ||!razorpay_payment_id ||!razorpay_signature) 
        {
            return res.status(400).json({
                success: false,
                message: "Payment details are missing"
            });
        }
        const sign = razorpay_order_id + "|" + razorpay_payment_id;
        const expectedSign = crypto.createHmac("sha256", process.env.RAZORPAY_KEY_SECRET).update(sign).digest("hex");
        
        const signatureBuffer = Buffer.from(razorpay_signature, "hex");
        const expectedBuffer = Buffer.from(expectedSign, "hex");
        const isAuthentic =signatureBuffer.length === expectedBuffer.length &&crypto.timingSafeEqual(signatureBuffer, expectedBuffer);
        if (!isAuthentic) 
        {
            return res.status(400).json({
                success: false,
                message: "Invalid payment signature"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Payment verified successfully"
        });

    } 
    catch (error) {
        console.error("Payment verification error:", error);

        return res.status(500).json({
            success: false,
            message: "Payment verification failed"
        });
    }
};