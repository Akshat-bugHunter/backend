import express from "express";
import { createPost,getPost,updatePost} from "../controllers/postController.js";
import { authmiddleware } from "../middleware/authMiddleware.js";

const postRoutes = express.Router();
postRoutes.post("/", authmiddleware, createPost);
postRoutes.get("/", authmiddleware, getPost);
postRoutes.put("/:id",authmiddleware,updatePost)
export default postRoutes
