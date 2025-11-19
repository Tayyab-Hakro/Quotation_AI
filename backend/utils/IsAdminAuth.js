import jwt from "jsonwebtoken";

export const isLoggedAdmin = async (req, res, next) => {
  try {
    const token = req.cookies?.adminToken;

    if (!token) {
      return res.status(401).json({ success: false, message: "Admin not authenticated" });
    }

    const decoded = jwt.verify(token, process.env.ADMIN_SECRET_KEY); //token me admin id and role

    req.admin = decoded;
    console.log("Admin verified:", req.admin);

    next();
  } catch (error) {
    console.error(error);
    return res.status(401).json({ success: false, message: "Invalid or expired token" });
  }
};
