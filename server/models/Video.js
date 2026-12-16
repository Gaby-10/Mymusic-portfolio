
const mongoose = require("mongoose");

const videoSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,         //means the field must be provided
      trim: true,             //removes unnecessary spaces around text
    },

    artist: {
      type: String,
      default: "Gabriel",      // supplies a value when you don't provide one
    },

    category: {
      type: String,
      required: true,
    },

    videoUrl: {
      type: String,
      required: true,
    },

    publicId: {
      type: String,
      required: true,
    },

    thumbnailUrl: {
      type: String,
      default: "",
    },

    isFeatured: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,                        //automatically creates createdAt and updatedAt
  }
);

module.exports = mongoose.model("Video", videoSchema);
