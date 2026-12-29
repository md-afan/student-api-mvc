let students = [
    { id: 1, name: "Afan", course: "B.Tech" },
    { id: 2, name: "Rahul", course: "BCA" },
    { id: 3, name: "Ali", course: "MCA" }
];

let nextId = 4;

// Find All Students
function findAll({
    search = "",
    course = "",
    sort = "id",
    order = "asc"
} = {}) {

    const query = search.trim().toLowerCase();
    const selectedCourse = course.trim().toLowerCase();

    let result = students.filter(student =>
        student.name.toLowerCase().includes(query)
    );

    if (selectedCourse) {
        result = result.filter(student =>
            student.course.toLowerCase() === selectedCourse
        );
    }

    const direction = order === "asc" ? 1 : -1;

    result.sort((a, b) => {
        if (sort === "id") {
            return (a.id - b.id) * direction;
        }

        return a[sort].localeCompare(
            b[sort],
            "en",
            { sensitivity: "base" }
        ) * direction;
    });

    return result;
} // findAll ends here

// Find Student By ID
function findById(id) {
    return students.find(student =>
        student.id === id
    );
}

// Create Student
function create(data) {
    const student = {
        id: nextId++,
        name: data.name,
        course: data.course
    };

    students.push(student);
    return student;
}

// Update Student
function update(id, data) {
    const student = findById(id);

    if (!student) {
        return null;
    }

    if (data.name !== undefined) {
        student.name = data.name;
    }

    if (data.course !== undefined) {
        student.course = data.course;
    }

    return student;
}

// Delete Student
function remove(id) {
    const student = findById(id);

    if (!student) {
        return false;
    }

    students = students.filter(
        student => student.id !== id
    );

    return true;
}

// Export All Functions
module.exports = {
    findAll,
    findById,
    create,
    update,
    remove
};