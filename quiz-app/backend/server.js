const path = require("path");
const fs = require("fs");
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config({ path: path.join(__dirname, ".env") });

const app = express();

const corsOptions = process.env.CORS_ORIGIN
  ? {
      origin: process.env.CORS_ORIGIN.split(",").map((origin) => origin.trim()),
    }
  : undefined;

app.use(cors(corsOptions));
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// Ensure MongoDB is connected before handling API data routes (supports Vercel serverless)
app.use("/api", async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    console.error("MongoDB connection error:", err.message);
    res.status(500).json({ message: "Database connection failed" });
  }
});

// Routes
app.use("/api/quiz", require("./routes/quizRoutes"));
app.use("/api/review", require("./routes/reviewRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));

// Serve built frontend when running as a single Node server (local prod / Render)
const frontendDistPath = path.join(__dirname, "..", "frontend", "dist");
if (!process.env.VERCEL && fs.existsSync(frontendDistPath)) {
  app.use(express.static(frontendDistPath));
  app.get("*", (req, res) => {
    res.sendFile(path.join(frontendDistPath, "index.html"));
  });
} else {
  app.get("/", (req, res) => {
    res.send("API Running...");
  });
}

if (require.main === module) {
  connectDB().catch((err) => {
    console.error("MongoDB connection error:", err.message);
    console.error(
      "Tip: Start local MongoDB or set your MongoDB Atlas URI in backend/.env"
    );
  });

  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

module.exports = app;
