const Student = require("../models/studentModel");

const studentView = require("../views/studentView");

function getAllStudents(req, res) {

    const {
        search = "",
        course = "",
        sort = "id",
        order = "asc"
    } = req.query;

    if (
        typeof search !== "string" ||
        typeof course !== "string"
    ) {
        return res.status(400).json({
            message: "Invalid search or course"
        });
    }

    const allowedSort = ["id", "name", "course"];

    const allowedOrder = ["asc", "desc"];

    if (
        !allowedSort.includes(sort) ||
        !allowedOrder.includes(order)
    ) {

        return res.status(400).json({
            message: "Invalid sorting parameters"
        });

    }

    const students = Student.findAll({
        search,
        course,
        sort,
        order
    });

    res.status(200).json(
        students.map(studentView)
    );
}

function getStudentById(req, res) {

    const id = Number(req.params.id);

    const student = Student.findById(id);

    if (!student) {

        return res.status(404).json({
            message: "Student not found"
        });

    }

    res.status(200).json(studentView(student));
}

function createStudent(req, res) {

    const student = Student.create(req.body);

    res.status(201).json(studentView(student));
}

function updateStudent(req, res) {

    const id = Number(req.params.id);

    const student = Student.update(id, req.body);

    if (!student) {

        return res.status(404).json({
            message: "Student not found"
        });

    }

    res.status(200).json(studentView(student));
}

function deleteStudent(req, res) {

    const id = Number(req.params.id);

    const deleted = Student.remove(id);

    if (!deleted) {

        return res.status(404).json({
            message: "Student not found"
        });

    }

    res.status(200).json({
        message: "Student deleted successfully"
    });
}

module.exports = {
    getAllStudents,
    getStudentById,
    createStudent,
    updateStudent,
    deleteStudent
};

