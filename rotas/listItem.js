import express from "express";
import { listItems, updateCartItem, removeCartItem } from "../Controller/listaItem.js";
import { addToCart } from "../Controller/adicionar.js";
import { authMiddleware } from "../middleware/middleware.js";

const router = express.Router();

router.use(authMiddleware);
router.post("/cart", addToCart);
router.get("/cart", listItems);
router.put("/cart/:id", updateCartItem);
router.delete("/cart/:id", removeCartItem);

export default router;
