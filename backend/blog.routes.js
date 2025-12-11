import express from "express";
import Blog from "./blog.model.js";
import { addReplyToComment } from "./findAndReply.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const blog = await Blog.create(req.body);
    res.json(blog);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get("/", async (req, res) => {
  const blogs = await Blog.find();
  res.json(blogs);
});

router.get("/:id", async (req, res) => {
  const blog = await Blog.findById(req.params.id);
  res.json(blog);
});

router.post("/:id/comment", async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    blog.comments.push(req.body);
    await blog.save();
    res.json(blog);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.post("/:blogId/comment/:commentId/reply", async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.blogId);

    const reply = req.body;

    addReplyToComment(blog.comments, req.params.commentId, reply);

    await blog.save();

    res.json(blog);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router;
