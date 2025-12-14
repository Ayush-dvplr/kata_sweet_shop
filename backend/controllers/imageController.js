const uploadImage = (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: "No image file provided" });
        }
        res.status(200).json({ url: req.file.path });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { uploadImage };
