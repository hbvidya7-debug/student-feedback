const express = require("express");
const path = require("path");

const app = express();

app.use(express.json());
app.use(express.static("public"));

let feedbacks = [];

app.get("/api/feedback", (req, res) => {
    res.json(feedbacks);
});

app.post("/api/feedback", (req, res) => {
    feedbacks.push(req.body);
    res.json({ message: "Feedback Submitted Successfully" });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});