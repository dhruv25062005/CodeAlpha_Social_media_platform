
const express = require("express");
const Post = require("../models/Post");
const multer = require("multer");
const path = require("path");

const router = express.Router();

// Multer Storage

const storage = multer.diskStorage({

  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  filename: (req, file, cb) => {
    cb(
      null,
      Date.now() +
      path.extname(file.originalname)
    );
  }

});

const upload = multer({
  storage
});

// Get all posts

router.get("/", async (req, res) => {

  try {

    const posts =
      await Post.find()
      .sort({ createdAt: -1 });

    res.json(posts);

  } catch (err) {

    res.status(500).json({
      message: "Server Error"
    });

  }

});

// Create Post

router.post(
  "/",
  upload.single("media"),
  async (req, res) => {

    try {

      const post = new Post({

        username:
          req.body.username,

        content:
          req.body.content,

        media:
          req.file
            ? "/uploads/" +
              req.file.filename
            : "",

        mediaType:
          req.file
            ? req.file.mimetype
            : ""

      });

      await post.save();

      res.status(201).json(post);

    } catch (err) {

      console.log(err);

      res.status(500).json({
        message: "Server Error"
      });

    }

  }
);

// Like

router.put("/like/:id", async (req, res) => {

  try {

    const { username } =
      req.body;

    const post =
      await Post.findById(
        req.params.id
      );

    if (!post) {

      return res.status(404)
      .json({
        message:
        "Post not found"
      });

    }

    if (
      !post.likes.includes(
        username
      )
    ) {

      post.likes.push(
        username
      );

      post.dislikes =
        post.dislikes.filter(
          user =>
          user !== username
        );

      await post.save();

    }

    res.json(post);

  } catch (err) {

    res.status(500).json({
      message: "Server Error"
    });

  }

});

// Dislike

router.put("/dislike/:id", async (req, res) => {

  try {

    const { username } =
      req.body;

    const post =
      await Post.findById(
        req.params.id
      );

    if (!post) {

      return res.status(404)
      .json({
        message:
        "Post not found"
      });

    }

    if (
      !post.dislikes.includes(
        username
      )
    ) {

      post.dislikes.push(
        username
      );

      post.likes =
        post.likes.filter(
          user =>
          user !== username
        );

      await post.save();

    }

    res.json(post);

  } catch (err) {

    res.status(500).json({
      message: "Server Error"
    });

  }

});

// Comment

router.put("/comment/:id", async (req, res) => {

  try {

    const post =
      await Post.findById(
        req.params.id
      );

    if (!post) {

      return res.status(404)
      .json({
        message:
        "Post not found"
      });

    }

    post.comments.push(
      req.body.comment
    );

    await post.save();

    res.json(post);

  } catch (err) {

    res.status(500).json({
      message:
      "Server Error"
    });

  }

});

module.exports = router;

