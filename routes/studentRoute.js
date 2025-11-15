import express from "express";
import {
  createStudent,
  getAllStudents,
  getStudent,
  updateStudent,
  deleteStudent
} from "../controllers/studentController.js";

const router = express.Router();

router.post("/add", createStudent);
router.get("/all", getAllStudents);
router.get("/:id", getStudent);
router.put("/update/:id", updateStudent);
router.delete("/delete/:id", deleteStudent);

export default router;
