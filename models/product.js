import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    productName: {
        type: String,
        required: true
    },

    productCode: {
        type: String,
        required: true,
        unique: true
    },

    category: {
        type: String
    },

    supplierName: {
        type: String,
        required: true
    },

    quantityInStock: {
        type: Number,
        min: 0
    },

    reorderLevel: {
        type: Number,
        min: 1
    },

    unitPrice: {
        type: Number,
        min: 1
    },

    manufactureDate: {
        type: Date
    },

    productType: {
        type: String,
        enum: ["Perishable", "Non-Perishable"]
    },

    status: {
        type: String,
        default: "Available"
    }

}, { timestamps: true });

const Product = mongoose.model("Product", productSchema, "mse_fsd_products");
export default Product;
