import express from "express";
const router = express.Router();

import {
    createProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct,
    searchProduct,
    filterCategory
} from "../controller/product.controller.js";

router.post("/", createProduct);
router.get("/", getProducts);
router.get("/search", searchProduct);
router.get("/category", filterCategory);
router.get("/:id", getProductById);
router.put("/:id", updateProduct);
router.delete("/:id", deleteProduct);

export default router;
