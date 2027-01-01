import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

import User from "../model/User.js";
import Product from "../model/Product.js";

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connected");

        // 1. Create dummy customer
        const email = "demo.user@gmail.com";

        let user = await User.findOne({ email });

        if (!user) {
            const hashedPassword = await bcrypt.hash("User@123", 10);

            user = await User.create({
                name: "Demo User",
                email,
                password: hashedPassword,
                role: "user",
                isVerified: true
            });

            console.log("Dummy customer created");
        } else {
            console.log("Dummy customer already exists");
        }

        // 2. Create dummy products
        const products = [
            {
                name: "Wireless Headphones",
                description: "Premium wireless headphones with noise cancellation.",
                price: 2499,
                category: "Electronics",
                stock: 20,
                imageUrl: "https://placehold.co/600x400?text=Headphones",
                rating: 4.5,
                numReviews: 10
            },
            {
                name: "Mechanical Keyboard",
                description: "RGB mechanical keyboard with blue switches.",
                price: 3499,
                category: "Electronics",
                stock: 15,
                imageUrl: "https://placehold.co/600x400?text=Keyboard",
                rating: 4.2,
                numReviews: 8
            },
            {
                name: "Smart Watch",
                description: "Smart watch with fitness tracking and heart rate monitoring.",
                price: 4999,
                category: "Electronics",
                stock: 12,
                imageUrl: "https://placehold.co/600x400?text=Smart+Watch",
                rating: 4.7,
                numReviews: 15
            },
            {
                name: "Running Shoes",
                description: "Comfortable lightweight running shoes.",
                price: 1999,
                category: "Fashion",
                stock: 25,
                imageUrl: "https://placehold.co/600x400?text=Shoes",
                rating: 4.1,
                numReviews: 5
            },
            {
                name: "Backpack",
                description: "Water-resistant backpack suitable for everyday use.",
                price: 1299,
                category: "Accessories",
                stock: 30,
                imageUrl: "https://placehold.co/600x400?text=Backpack",
                rating: 4.3,
                numReviews: 7
            }
        ];

        for (const productData of products) {
            const existingProduct = await Product.findOne({
                name: productData.name
            });

            if (!existingProduct) {
                await Product.create(productData);
                console.log(`${productData.name} created`);
            } else {
                console.log(`${productData.name} already exists`);
            }
        }

        console.log("\nDummy data seeding completed!");

        console.log("\nCustomer login credentials:");
        console.log("Email: demo.user@gmail.com");
        console.log("Password: User@123");

    } catch (error) {
        console.error("Seeding error:", error);
    } finally {
        await mongoose.disconnect();
    }
};

seedData();