import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
  {
    // Chat this message belongs to
    chat: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Chat",
      required: true,
      index: true,
    },

    // User who sent the message
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    // Text content
    content: {
      type: String,
      default: "",
      trim: true,
    },

    // Message type
    type: {
      type: String,
      enum: [
        "text",
        "image",
        "file",
        "audio",
        "video",
      ],
      default: "text",
      index: true,
    },

    // URL of uploaded media
    mediaUrl: {
      type: String,
      default: "",
    },

    // Original file name
    fileName: {
      type: String,
      default: "",
    },

    // File size in bytes
    fileSize: {
      type: Number,
      default: 0,
    },

    // MIME type
    mimeType: {
      type: String,
      default: "",
    },

    // Optional thumbnail for videos/images
    thumbnailUrl: {
      type: String,
      default: "",
    },

    // Users who deleted this message for themselves
    deletedFor: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],

    // Users who have seen the message
    seenBy: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],

    // Users who received the message
    deliveredTo: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],

    // Message editing
    isEdited: {
      type: Boolean,
      default: false,
    },

    editedAt: {
      type: Date,
    },

    // Reactions
    reactions: [
      {
        user: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },

        emoji: {
          type: String,
          required: true,
        },
      },
    ],

    // Reply to another message
    replyTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Message",
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

const Message =
  mongoose.models.Message ||
  mongoose.model("Message", messageSchema);

export default Message;