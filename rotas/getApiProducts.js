import express from "express";
import { getProducts } from "../Controller/productsController.js";
import { updateProduct, deleteProduct } from "../Controller/atualizarControlller.js";
import { authMiddleware } from "../middleware/middleware.js";

const router = express.Router();

router.use(authMiddleware);
router.get("/products", getProducts);
router.put("/products/:id", updateProduct);
router.delete("/products/:id", deleteProduct);

export default router;