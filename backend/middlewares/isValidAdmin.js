const { User } = require("../models/users.model");


const isValidAdmin = async (req, res, next) => {
    try {
        //check if user is admin from jwt in header
        const token = req.headers.authorization.split(" ")[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        if (decoded.role !== "admin") {
            return res.status(401).json({ error: "Unauthorized" });
        }
        //also verify if user exists and is admin
        const user = await User.findById(decoded.id);
        if (!user) {
            return res.status(401).json({ error: "Unauthorized" });
        }
        if (user.role !== "admin") {
            return res.status(401).json({ error: "Unauthorized" });
        }
        next();
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

module.exports = isValidAdmin;

