import AuthModel from "../models/AuthModel.js";
import bcrypt from 'bcrypt';

export const AddUser = async (req, res) => {
    try {
        const { username, email, password, role } = req.body;

        // Check if the request is from an admin
        if (role !== "admin") {
            return res.status(401).json({ success: false, message: "Login as Admin first" });
        }

        // Validate required fields
        if (!username || !email || !password || !role) {
            return res.status(400).json({ success: false, message: "Fill all the fields" });
        }

        // Check if the email is already registered
        const isExisting = await AuthModel.findOne({ email });
        if (isExisting) {
            return res.status(409).json({ success: false, message: "Email is already registered" });
        }

        // Hash the password
        const hashps = await bcrypt.hash(password, 12);

        // Create new user
        const SaveUser = new AuthModel({
            username,
            email,
            password: hashps,
            role: "user",
            createBY: req.userId || "admin" // assuming you set req.userId from admin auth middleware
        });

        await SaveUser.save();

        return res.status(201).json({ success: true, message: "User added successfully" });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ success: false, message: "Server error" });
    }
};


export const AllUserprofile = async(req,res) =>{
    try {

        const getUsers = await AuthModel.find({role:"user"})
        return res.status(200).json({success : true , message:"data getting successfully" , getUsers})

    } catch (error) {
            console.log(error)
    }
}