const express = require("express");
const cors = require("cors");
const skillRoutes = require("./routes/skillRoutes");
require("./config/database");

const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/skills", skillRoutes);
app.get("/", (req, res) => {
    res.send("SkillSwap Backend Running");
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});