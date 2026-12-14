
const express = require("express");
const testRoutes = require("./routes/test.routes");
const app = express();
// Middleware
app.use(express.json());
app.use("/api/test", testRoutes);

// GET API
app.get("/", (req, res) => {
    res.send("Real Estate Backend is running!");
});

// POST API
app.post("/api/test", (req, res) => {
    const receivedData = req.body;

    res.status(201).json({
        message: "Data received successfully!",
        data: receivedData
    });
});

module.exports = app;
