import express from "express";
import {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  partialUpdateStudent,
  deleteStudent,
  getStudentStats
} from "../controllers/studentController.js";

import validateStudent from "../middleware/validateStudent.js";


import validateStudentQuery from "../middleware/validateStudentQuery.js";

// Create an Express router
const router = express.Router();

// GET all students
router.get("/", validateStudentQuery, getAllStudents);

// GET one student by ID
router.get("/:id", getStudentById);

router.get("/stats", getStudentStats);

// Create a student with validation
router.post("/", validateStudent("create"), createStudent);

// Fully update a student with validation
router.put("/:id", validateStudent("replace"), updateStudent);

// Partially update a student with validation
router.patch("/:id", validateStudent("partial"), partialUpdateStudent);
// DELETE - Remove a student
router.delete("/:id", deleteStudent);


export default router;
