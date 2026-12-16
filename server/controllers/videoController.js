
const cloudinary = require("../config/cloudinary");
const Video = require("../models/Video");

const uploadVideo = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please select a video to upload.",
      });
    }

    // Step 1: Upload video to Cloudinary
    const result = await new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: "gabriel-music-portfolio",
          resource_type: "video",
        },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }
      );

      uploadStream.end(req.file.buffer);
    });

    // Step 2: Save video details in MongoDB
    const newVideo = await Video.create({
      title: req.body.title,
      artist: req.body.artist || "Gabriel",
      category: req.body.category,
      videoUrl: result.secure_url,
      publicId: result.public_id,
      thumbnailUrl: "",
      isFeatured: req.body.isFeatured === "true",
    });

    // Step 3: Send success response
    return res.status(201).json({
      success: true,
      message: "Video uploaded and saved successfully!",
      video: newVideo,
    });

  } catch (error) {
    console.error("Video upload error:", error);

    return res.status(500).json({
      success: false,
      message: "Video upload failed.",
    });
  }
};


const getVideos = async (req, res) => {
  try {
    // Fetch all videos from MongoDB
    const videos = await Video.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: videos.length,
      videos: videos,
    });

  } catch (error) {
    console.error("Fetch videos error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch videos.",
    });
  }
};

module.exports = { uploadVideo, getVideos };