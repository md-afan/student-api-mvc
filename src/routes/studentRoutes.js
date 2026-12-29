const express = require("express");

const router = express.Router();

const controller = require(
    "../controllers/studentController"
);

const validateStudent = require(
    "../middleware/validateStudent"
);

// Validate student ID
router.param("id", (req, res, next, id) => {

    if (
        !/^[1-9]\d*$/.test(id) ||
        !Number.isSafeInteger(Number(id))
    ) {

        return res.status(404).json({
            message: "Student not found"
        });

    }

    next();
});

// GET all students
router.get(
    "/",
    controller.getAllStudents
);

// GET single student
router.get(
    "/:id",
    controller.getStudentById
);

// POST student
router.post(
    "/",
    validateStudent,
    controller.createStudent
);

// PUT student
router.put(
    "/:id",
    validateStudent,
    controller.updateStudent
);

// PATCH student
router.patch(
    "/:id",
    validateStudent,
    controller.updateStudent
);

// DELETE student
router.delete(
    "/:id",
    controller.deleteStudent
);

module.exports = router;