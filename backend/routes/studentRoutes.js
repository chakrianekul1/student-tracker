import {createStudent, updateStudent, deleteStudent, searchStudent} from "../controllers/studentController.js";
import express from "express";

const router = express.Router();

router.get("/", searchStudent);
router.post("/enroll", createStudent);
router.put("/update", updateStudent);
router.delete("/delete", deleteStudent);

export default router;