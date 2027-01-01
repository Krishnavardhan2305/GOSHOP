import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "../model/User.js";

const createAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connected");

        const email = process.env.ADMIN_MAIL;
        const password = process.env.ADMIN_PASS;
        const existingAdmin = await User.findOne({ email });
        if (existingAdmin) {
            console.log("Admin already exists!");
            existingAdmin.role = "admin";
            existingAdmin.isVerified = true;
            await existingAdmin.save();
            return;
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        await User.create({
            name: "Admin",
            email,
            password: hashedPassword,
            role: "admin",
            isVerified: true
        });

        console.log("Admin created successfully!");
    } catch (error) {
        console.error("Error creating admin:", error);
    } finally {
        await mongoose.disconnect();
    }
};

createAdmin();