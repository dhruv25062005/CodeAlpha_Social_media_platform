const mongoose = require("mongoose");

const PostSchema = new mongoose.Schema(
{
    username: {
        type: String,
        required: true,
        trim: true
    },

    content: {
        type: String,
        default: "",
        trim: true
    },

    // Uploaded file path
    media: {
        type: String,
        default: ""
    },

    // image/jpeg, video/mp4, application/pdf, etc.
    mediaType: {
        type: String,
        default: ""
    },

    likes: {
        type: [String],
        default: []
    },

    dislikes: {
        type: [String],
        default: []
    },

    comments: {
        type: [String],
        default: []
    }
},
{
    timestamps: true
});

module.exports = mongoose.model("Post", PostSchema);