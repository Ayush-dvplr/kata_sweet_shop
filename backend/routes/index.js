const express = require("express");
const router = express.Router();
const authRoutes = require("./auth.routes");

const sweetsRoutes = require("./sweets.routes");
const imageRoutes = require("./image.routes");

router.use("/auth", authRoutes);
router.use("/sweets", sweetsRoutes);
router.use("/upload", imageRoutes);

module.exports = router;
