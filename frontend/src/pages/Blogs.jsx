import React, { useEffect, useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";

export default function Blogs() {
    const nav = useNavigate();
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    api.get("/").then((res) => setBlogs(res.data));
  }, []);

  return (
    <div>
      <div>
        <h1>All Blogs</h1>
        <button onClick={() => nav("/create")}>Create New Blog</button>
      </div>
      {blogs.map((b) => (
        <div key={b._id} style={{ border: "1px solid #ccc", padding: 10 }}>
          <h3>{b.title}</h3>
          <p>By: {b.user}</p>
          <a href={`/blog/${b._id}`}>View Blog</a>
        </div>
      ))}
    </div>
  );
}

