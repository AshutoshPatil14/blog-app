import mongoose from "mongoose";

const recursiveReplySchema = new mongoose.Schema({
  user: String,
  comment: String,
  replies: Array
});

const commentSchema = new mongoose.Schema({
  user: String,
  comment: String,
  replies: [recursiveReplySchema]
});

const blogSchema = new mongoose.Schema({
  title: String,
  blogText: String,
  user: String,
  comments: [commentSchema]
});

export default mongoose.model("Blog", blogSchema);
