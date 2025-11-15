import Student from "../models/Student.js";

// CREATE Student
export const createStudent = async (req, res) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json({ message: "Student Added", student });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET all
export const getAllStudents = async (req, res) => {
  try {
    const data = await Student.find();
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET single
export const getStudent = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    res.status(200).json(student);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE
export const updateStudent = async (req, res) => {
  try {
    const updated = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json({ message: "Updated", updated });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE
export const deleteStudent = async (req, res) => {
  try {
    await Student.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Student Deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
