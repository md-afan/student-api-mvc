function validateStudent(req, res, next) {

    const body = req.body;

    const allowedFields = ["name", "course"];

    if (
        !body ||
        typeof body !== "object" ||
        Array.isArray(body)
    ) {

        return res.status(400).json({
            message: "Invalid request body"
        });

    }

    const keys = Object.keys(body);

    if (keys.length === 0) {

        return res.status(400).json({
            message: "Data is required"
        });

    }

    const invalidField = keys.some(
        key => !allowedFields.includes(key)
    );

    if (invalidField) {

        return res.status(400).json({
            message: "Only name and course are allowed"
        });

    }

    const fields = req.method === "PATCH"
        ? keys
        : allowedFields;

    for (const key of fields) {

        const value = body[key];

        if (
            typeof value !== "string" ||
            value.trim() === ""
        ) {

            return res.status(400).json({
                message: `${key} must be a non-empty string`
            });

        }

        body[key] = value.trim();
    }

    next();
}

module.exports = validateStudent;