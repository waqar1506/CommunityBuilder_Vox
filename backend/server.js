require("dotenv").config();
const cors = require("cors")
const express = require("express");
const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const postRoutes = require("./routes/postRoutes");
const commentRoute = require("./routes/commentRoute")
const app = express();

const PORT = process.env.PORT || 5000;
app.use(express.json());
app.use(cors())

connectDB();

app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/comments",commentRoute)
app.get("/api/test", (req, res) => {
    res.json({
        message: "Voxspace API is working"
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
});