const express = require("express");
const router = express.Router();
const { uploadImage } = require("../controllers/imageController");
const upload = require("../middlewares/upload.middleware");
const { isAuthenticated } = require("../middlewares/isValidAdmin");

router.post("/", isAuthenticated, upload.single("image"), uploadImage);

module.exports = router;
