import express from "express";

import {authLogin, authRegister, logout} from "../Controller/authController.js"

const router = express.Router();
router.post("/registrar", authRegister)
router.post("/login", authLogin)
router.post("/logout", logout)


export default router;