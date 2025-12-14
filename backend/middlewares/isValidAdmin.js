const jwt = require("jsonwebtoken");
const User = require("../models/users.model");

const isAuthenticated = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ error: "Unauthorized: No token provided" });
        }

        const token = authHeader.split(" ")[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET || "fallback_secret");

        const user = await User.findById(decoded.id);
        if (!user) {
            return res.status(401).json({ error: "Unauthorized: User not found" });
        }

        req.user = user;
        next();
    } catch (error) {
        return res.status(401).json({ error: "Unauthorized: Invalid token" });
    }
};

const isValidAdmin = (req, res, next) => {
    // This expects isAuthenticated to have run first
    if (!req.user || req.user.role !== "admin") {
        return res.status(401).json({ error: "Unauthorized: Admin access required" });
    }
    next();
};

module.exports = { isAuthenticated, isValidAdmin };
