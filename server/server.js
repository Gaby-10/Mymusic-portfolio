
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const cloudinary = require("./config/cloudinary");
const videoRoutes = require("./routes/videoRoutes");
const authRoutes = require("./routes/authRoutes");
const connectDB = require("./config/db");

const app = express();

// Middleware
app.use(cors({
  origin: "http://localhost:5173"
}));

app.use(express.json());

// Register video routes
app.use("/api/videos", videoRoutes);

//Admin authentication
app.use("/api/auth", authRoutes);


// Basic route
app.get("/", (req, res) => {
  res.send("Gabriel Music Portfolio API is running!");
});

// Cloudinary connection test
app.get("/api/cloudinary-test", async (req, res) => {
  try {
    const result = await cloudinary.api.ping();

    res.status(200).json({
      success: true,
      message: "Cloudinary connected successfully!",
      cloudinaryStatus: result.status
    });

  } catch (error) {
    console.error("Cloudinary connection failed:", error.message);

    res.status(500).json({
      success: false,
      message: "Cloudinary connection failed"
    });
  }
});

// Start server
const PORT = process.env.PORT || 5000;

connectDB();

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
