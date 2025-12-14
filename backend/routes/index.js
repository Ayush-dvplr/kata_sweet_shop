const express = require("express");
const router = express.Router();
const authRoutes = require("./auth.routes");

const sweetsRoutes = require("./sweets.routes");

router.use("/auth", authRoutes);
router.use("/sweets", sweetsRoutes);

module.exports = router;
