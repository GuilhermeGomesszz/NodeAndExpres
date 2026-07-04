import express from "express";
import { getCategories } from "../Controller/categories.js";
import { authMiddleware } from "../middleware/middleware.js";

const router = express.Router();
router.use(authMiddleware)
router.get("/categories", getCategories);

export default router;
