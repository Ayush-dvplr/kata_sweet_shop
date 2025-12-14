const express = require("express");
const router = express.Router();
const {
    searchSweets,
    getAllSweets,
    createSweet,
    getSweetById,
    updateSweet,
    deleteSweet,
    purchaseSweet,
    restockSweet
} = require("../controllers/sweetsController");
const { isAuthenticated, isValidAdmin } = require("../middlewares/isValidAdmin");

// Search Route (Must be before /:id to avoid conflict if id matches "search", though id is usually MongoID)
router.get("/search", isAuthenticated, searchSweets);

// Root Routes
router.route("/")
    .get(isAuthenticated, getAllSweets)
    .post(isAuthenticated, isValidAdmin, createSweet);

// Inventory Routes
router.post("/:id/purchase", isAuthenticated, purchaseSweet);
router.post("/:id/restock", isAuthenticated, isValidAdmin, restockSweet);

// ID-based Routes
router.route("/:id")
    .get(isAuthenticated, getSweetById)
    .put(isAuthenticated, isValidAdmin, updateSweet)
    .delete(isAuthenticated, isValidAdmin, deleteSweet);

module.exports = router;
