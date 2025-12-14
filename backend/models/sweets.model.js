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
    category: {
        type: String,
        enum: ["chocolate", "candy", "cookies", "cakes", "pastries","ice cream","milk made","dry fruits","baked", "others"],
        default: "others"
    },
    stock: Number,
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Sweet", sweetSchema);