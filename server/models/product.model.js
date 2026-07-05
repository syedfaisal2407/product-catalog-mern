const mongoose = require('mongoose');
const ProductSchema = mongoose.Schema(
    {
        _id: Number,
        name: {
            type: String,
            required: [true, "Product name is mandatory"],
        },
        quantity: {
            type: Number,
            require: true,
            default: 0,
        },
        price: {
            type: Number,
            require: true,
            default: 0,
        },
        image:{
            type: String,
            required: false,
        },
        description: {
            type: String,
            required: false,
        }
    },
    {
        timestamps: true
    }
);

const Product = mongoose.model("Product", ProductSchema);
module.exports = Product;
