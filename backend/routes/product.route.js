import express from "express";
const router = express.Router();
import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/product.controller.js";

//Route to create products
router.get("/", getProducts);

//create a products
router.post("/", createProduct);

//Route to update products
router.put("/:id", updateProduct);

// Route to delete product
router.delete("/:id", deleteProduct);

export default router;
