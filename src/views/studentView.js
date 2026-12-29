function studentView(student) {

    return {
        id: student.id,
        name: student.name,
        course: student.course
    };

}

module.exports = studentView;   