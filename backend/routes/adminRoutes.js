import {createAdmin, login }from "../controllers/adminController.js";
import express from "express";

const router = express.Router()

router.post("/register", createAdmin);
router.post("/login", login);

export default router;