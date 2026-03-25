const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

require("dotenv").config();

const questionRoutes = require("./routes/question");
const quizRoutes = require("./routes/quiz");
const studentRoutes = require("./routes/student");
const teacherRoutes = require("./routes/teacher");
const reportRoutes = require("./routes/report");
const schoolRoutes = require("./routes/school");
const vocabRoutes = require("./routes/vocabularyRoutes");

const app = express();

// ======================
// MIDDLEWARE
// ======================
app.use(cors());
app.use(express.json());

// ======================
// MONGODB CONNECTION (LOCAL FIRST)
// ======================

// ⚠️ IMPORTANT:
// For .exe use LOCAL MongoDB
// const MONGO_URI = process.env.MONGO_URI;
const MONGO_URI = "mongodb://localhost:27017";

// If you still want dev mode support:
// const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/quizapp";

mongoose
  .connect(MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("✅ Connected to MongoDB (LOCAL)");
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err);
  });

// ======================
// STATIC FILES (IMAGES)
// ======================
app.use("/images", express.static(path.join(__dirname, "../uploads")));

// ======================
// ROUTES
// ======================
app.use("/questions", questionRoutes);
app.use("/quizzes", quizRoutes);
app.use("/students", studentRoutes);
app.use("/teachers", teacherRoutes);
app.use("/reports", reportRoutes);
app.use("/schools", schoolRoutes);
app.use("/vocab", vocabRoutes);

// ======================
// FRONTEND (REACT BUILD)
// ======================
app.use(express.static(path.join(__dirname, "../dist")));

app.get(/.*/, (req, res) => {
  res.sendFile(path.join(__dirname, "../dist/index.html"));
});

// ======================
// SERVER START (LAN ENABLED)
// ======================
const PORT = 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});