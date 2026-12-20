import express from "express";
import jwt from "jsonwebtoken";
import { registerUser, loginUser } from "../service/UserService.js";

const router = express.Router();

const createToken = (user) => {
    return jwt.sign(
        { id: user.id, email: user.email },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
    );
};

const handleError = (res, err) => {
    console.error(err);
    if (err.status) {
        return res.status(err.status).json({ message: err.message });
    }
    return res.status(500).json({ message: "Internal server error" });
};

router.post("/register", async (req, res) => {
    try {
        const { name, email, password } = req.body ?? {};

        if (typeof name !== "string" || typeof email !== "string" || typeof password !== "string") {
            return res.status(400).json({ message: "Name, email and password are required" });
        }

        const trimmedName = name.trim();
        const normalizedEmail = email.trim().toLowerCase();

        if (!trimmedName || !normalizedEmail || !password) {
            return res.status(400).json({ message: "Name, email and password are required" });
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
            return res.status(400).json({ message: "Please provide a valid email address" });
        }

        if (password.length < 6) {
            return res.status(400).json({ message: "Password must be at least 6 characters long" });
        }

        const user = await registerUser({
            name: trimmedName,
            email: normalizedEmail,
            password,
        });
        const token = createToken(user);

        return res.status(201).json({
            message: "User registered successfully",
            user,
            token,
        });
    } catch (err) {
        return handleError(res, err);
    }
});

router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body ?? {};

        if (typeof email !== "string" || typeof password !== "string") {
            return res.status(400).json({ message: "Email and password are required" });
        }

        const normalizedEmail = email.trim().toLowerCase();
        const user = await loginUser(normalizedEmail, password);
        const token = createToken(user);

        return res.status(200).json({
            message: "Login successful",
            user,
            token,
        });
    } catch (err) {
        return handleError(res, err);
    }
});

export default router;
