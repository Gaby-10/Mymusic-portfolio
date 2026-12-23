
const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload");
const { uploadVideo, getVideos } = require("../controllers/videoController");

const protect = require("../middleware/auth");

router.post("/upload", protect, upload.single("video"), uploadVideo);
router.get("/", getVideos);

module.exports = router;
