
const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload");
const { uploadVideo, getVideos } = require("../controllers/videoController");

// POST /api/videos/upload
router.post("/upload", upload.single("video"), uploadVideo);
router.get("/",getVideos);

module.exports = router;
