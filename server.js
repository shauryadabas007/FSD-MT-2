
const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/studentDB")
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        required: true
    },
    course: {
        type: String,
        required: true
    },
    branch: {
        type: String,
        required: true
    }
});

const Student = mongoose.model("Student", studentSchema);

app.post("/students", async (req, res) => {
    try {
        const student = new Student(req.body);
        await student.save();

        res.status(201).json(student);
    }
    catch (err) {
        res.status(400).json({ error: err.message });
    }
});

app.get("/students", async (req, res) => {
    try {
        const students = await Student.find();

        res.status(200).json(students);
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.put("/students/:id", async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            { new: true, runValidators: true }
        );

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json(student);
    }
    catch (err) {
        res.status(400).json({ error: err.message });
    }
});

app.delete("/students/:id", async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student deleted successfully"
        });
    }
    catch (err) {
        res.status(400).json({ error: err.message });
    }
});

mongoose.connection.once("open", () => {
    app.listen(3000, () => {
        console.log("Server running on port 3000");
    });
});
