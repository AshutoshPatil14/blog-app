import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api";
import CommentTree from "./CommentTree";

export default function SingleBlog() {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [comment, setComment] = useState({ user: "", comment: "" });

  useEffect(() => {
    api.get(`/${id}`).then((res) => setBlog(res.data));
  }, [id]);

  const submitComment = async () => {
    await api.post(`/${id}/comment`, comment);
    window.location.reload();
  };

  if (!blog) return <h2>Loading...</h2>;

  return (
    <div>
      <h1>{blog.title}</h1>
      <p>{blog.blogText}</p>
      <p><b>By:</b> {blog.user}</p>

      <h3>Add Comment</h3>
      <input
        placeholder="Your Name"
        onChange={(e) => setComment({ ...comment, user: e.target.value })}
      />
      <input
        placeholder="Comment"
        onChange={(e) => setComment({ ...comment, comment: e.target.value })}
      />
      <button onClick={submitComment}>Submit</button>

      <h3>Comments</h3>
      <CommentTree comments={blog.comments} blogId={blog._id} />
    </div>
  );
}
