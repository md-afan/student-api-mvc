const express = require("express");

const studentRoutes = require(
    "./routes/studentRoutes"
);

const app = express();

// JSON middleware
app.use(express.json());

// Home route
app.get("/", (req, res) => {

    res.status(200).json({
        message: "Student API is running"
    });

});

// Student routes
app.use("/students", studentRoutes);

// Unknown route
app.use((req, res) => {

    res.status(404).json({
        message: "Route not found"
    });

});

// Error handling
app.use((err, req, res, next) => {

    if (res.headersSent) {
        return next(err);
    }

    if (err.type === "entity.parse.failed") {

        return res.status(400).json({
            message: "Invalid JSON body"
        });

    }

    if (err.status >= 400 && err.status < 500) {

        return res.status(err.status).json({
            message: "Invalid request"
        });

    }

    console.error(err);

    res.status(500).json({
        message: "Internal server error"
    });

});

module.exports = app;