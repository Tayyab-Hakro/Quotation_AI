import bcrypt from "bcrypt";
import { successreponse } from "../utils/helper.js";
import AuthModel from "../models/AuthModel.js";
import jwt from "jsonwebtoken";

// ================= CREATE ADMIN =================
export const CreateAdmin = async (req, res) => {
    try {
        const { username, role, email, companyname, password } = req.body;

        if (role !== "admin") {
            return res.status(400).json({ success: false, message: "Select role as admin" });
        }

        if (!username || !email || !companyname || !password) {
            return res.status(400).json({ success: false, message: "All fields are required" });
        }

        const CheckEmail = await AuthModel.findOne({ email });
        if (CheckEmail) {
            return res.status(400).json({ success: false, message: "This email is already available" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newAdmin = await AuthModel.create({
            username,
            role,
            email,
            companyname,
            password: hashedPassword
        });

        return successreponse(res, newAdmin);

    } catch (error) {
        console.log(error);
        return res.status(500).json({ success: false, message: "Server Error" });
    }
};

// ================= LOGIN ADMIN =================
export const LoginAdmin = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ success: false, message: "Fill all the fields" });
        }

        const admin = await AuthModel.findOne({ email });

        if (!admin) {
            return res.status(401).json({ success: false, message: "No account found with this email" });
        }

        if (admin.role !== "admin") {
            return res.status(403).json({ success: false, message: "Access denied" });
        }

        const isPasswordCorrect = await bcrypt.compare(password, admin.password);
        if (!isPasswordCorrect) {
            return res.status(401).json({ success: false, message: "Incorrect password" });
        }

        // Generate JWT token
        const token = jwt.sign(
            { id: admin._id, role: admin.role },
            process.env.ADMIN_SECRET_KEY,
            { expiresIn: "3d" }
        );

        // Set JWT in cookie
        res.cookie("adminToken", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/"
        });

        return res.json({
            success: true,
            message: "Logged in successfully"
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({ success: false, message: "Server Error" });
    }
};

// ================= LOGOUT ADMIN =================
export const LogoutAdmin = (req, res) => {
    try {
        res.clearCookie("adminToken");
        return res.json({ success: true, message: "Logged out successfully" });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ success: false, message: "Server Error" });
    }
};

// ================= GET ADMIN PROFILE =================
export const GetAdminProfile = async (req, res) => {
    try {
        const token = req.cookies.adminToken;
        if (!token) {
            return res.status(401).json({ success: false, message: "Not authenticated" });
        }

        const decoded = jwt.verify(token, process.env.ADMIN_SECRET_KEY);

        const getUser = await AuthModel.findById(decoded.id).select("-password");

        if (!getUser) {
            return res.status(404).json({ success: false, message: "User not found" });
        }

        return res.json({ success: true, data: getUser });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ success: false, message: "Server Error" });
    }
};
