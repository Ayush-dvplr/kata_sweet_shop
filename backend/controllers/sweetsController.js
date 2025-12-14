const Sweet = require("../models/sweets.model");

const SweetCategory = {
    CHOCOLATE: "chocolate",
    CANDY: "candy",
    COOKIES: "cookies",
    CAKES: "cakes",
    PASTRIES: "pastries",
    ICE_CREAM: "ice cream",
    MILK_MADE: "milk made",
    DRY_FRUITS: "dry fruits",
    BAKED: "baked",
    OTHERS: "others"
};

const createSweet = async (req, res) => {
    try {
        let { name, price, salePrice, description, images, category, stock } = req.body;

        if (!name || price === undefined || stock === undefined) {
            return res.status(400).json({ error: "Name, price, and stock are required" });
        }

        if (price < 0 || stock < 0) {
            return res.status(400).json({ error: "Price and stock cannot be negative" });
        }

        if (!category) {
            category = SweetCategory.OTHERS;
        }

        if (category && !Object.values(SweetCategory).includes(category)) {
            return res.status(400).json({ error: "Invalid category" });
        }

        if (!salePrice) salePrice = price;
        if (!images) images = [];

        const sweet = await Sweet.create({
            name,
            price,
            salePrice,
            description,
            images,
            category,
            stock
        });

        res.status(201).json(sweet);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getAllSweets = async (req, res) => {
    try {
        const sweets = await Sweet.find();
        res.status(200).json(sweets);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getSweetById = async (req, res) => {
    try {
        const sweet = await Sweet.findById(req.params.id);
        if (!sweet) return res.status(404).json({ error: "Sweet not found" });
        res.status(200).json(sweet);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const updateSweet = async (req, res) => {
    try {
        const { id } = req.params;
        const sweet = await Sweet.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
        if (!sweet) return res.status(404).json({ error: "Sweet not found" });
        res.status(200).json(sweet);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const deleteSweet = async (req, res) => {
    try {
        const { id } = req.params;
        const sweet = await Sweet.findByIdAndDelete(id);
        if (!sweet) return res.status(404).json({ error: "Sweet not found" });
        res.status(200).json({ message: "Sweet deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const searchSweets = async (req, res) => {
    try {
        const { query, category, minPrice, maxPrice } = req.query;
        let filter = {};

        if (query) {
            filter.name = { $regex: query, $options: "i" };
        }
        if (category) {
            filter.category = category;
        }
        if (minPrice || maxPrice) {
            filter.price = {};
            if (minPrice) filter.price.$gte = Number(minPrice);
            if (maxPrice) filter.price.$lte = Number(maxPrice);
        }

        const sweets = await Sweet.find(filter);
        res.status(200).json(sweets);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const purchaseSweet = async (req, res) => {
    try {
        const { id } = req.params;
        const sweet = await Sweet.findById(id);
        
        if (!sweet) return res.status(404).json({ error: "Sweet not found" });
        if (sweet.stock <= 0) return res.status(400).json({ error: "Out of stock" });

        sweet.stock -= 1;
        await sweet.save();
        
        res.status(200).json(sweet);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const restockSweet = async (req, res) => {
    try {
        const { id } = req.params;
        const { quantity } = req.body;
        
        if (!quantity || quantity <= 0) return res.status(400).json({ error: "Valid quantity required" });

        const sweet = await Sweet.findById(id);
        if (!sweet) return res.status(404).json({ error: "Sweet not found" });

        sweet.stock += Number(quantity);
        await sweet.save();

        res.status(200).json(sweet);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    createSweet,
    getAllSweets,
    getSweetById,
    updateSweet,
    deleteSweet,
    searchSweets,
    purchaseSweet,
    restockSweet
};