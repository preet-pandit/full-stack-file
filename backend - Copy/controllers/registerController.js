const Student = require("../models/Student");

// Register Student
const registerStudent = async (req, res) => {
  try {
    const { name, age, email, phone, address, selectedClass } = req.body;

    // Simple validation
    if (!name || !age || !email || !phone || !address || !selectedClass) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Check if email exists
    const existingStudent = await Student.findOne({ email });
    if (existingStudent) {
      return res.status(400).json({ message: "Email already registered" });
    }

    const student = new Student({ name, age, email, phone, address, selectedClass });
    await student.save();

    res.status(201).json({ message: "Registration successful", student });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = { registerStudent };
