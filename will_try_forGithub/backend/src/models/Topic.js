import mongoose from "mongoose";

const topicSchema = new mongoose.Schema(
  {
    topicName: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    genre: {
      type: String,
      default: "General",
      trim: true,
    },
    governmentAuthority: {
      type: String,
      default: "Unknown Authority",
      trim: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

const Topic = mongoose.model("Topic", topicSchema);

export default Topic;
