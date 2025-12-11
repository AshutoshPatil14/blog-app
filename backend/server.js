

import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import blogRoutes from "./blog.routes.js";

const app = express();
app.use(express.json());
app.use(cors());

mongoose
  .connect("mongodb://127.0.0.1:27017/blogdb")
  .then(() => console.log("MongoDB Connected"));

app.use("/blogs", blogRoutes);

app.listen(5000, () => console.log("Server running on port 5000"));
