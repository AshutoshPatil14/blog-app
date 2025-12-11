import React, { useState } from "react";
import api from "../api";

export default function CreateBlog() {
  const [form, setForm] = useState({ title: "", blogText: "", user: "" });

  const submit = async () => {
    await api.post("/", form);
    alert("Blog Created!");
  };

  return (
    <div>
      <h2>Create Blog</h2>

      <input
        placeholder="Title"
        onChange={(e) => setForm({ ...form, title: e.target.value })}
      />

      <textarea
        placeholder="Blog Text"
        onChange={(e) => setForm({ ...form, blogText: e.target.value })}
      />

      <input
        placeholder="User Name"
        onChange={(e) => setForm({ ...form, user: e.target.value })}
      />

      <button onClick={submit}>Submit</button>
    </div>
  );
}
