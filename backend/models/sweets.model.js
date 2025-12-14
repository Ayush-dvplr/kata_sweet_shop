const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const sweetSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    price: Number,
    salePrice: Number,
    description: String,
    images: [String],
    category: String,
    stock: Number,
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Sweet", sweetSchema);