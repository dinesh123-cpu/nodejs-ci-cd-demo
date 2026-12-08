
const express = require("express");

const app = express();

app.use(express.json());

// Home API
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Welcome to Node.js CI/CD Practice"
    });
});

// Addition API
app.get("/add", (req, res) => {
    const a = Number(req.query.a);
    const b = Number(req.query.b);

    res.json({
        result: a + b
    });
});

module.exports = app;
