import express from "express";
import {
  createUser,
  getUsers,
  getUser,
  updateUser,
  deleteUser,
  loginUser,
} from "../controllers/userController.js";
import { authmiddleware } from "../middleware/authMiddleware.js";
import { adminMiddleware } from "../middleware/adminMiddleware.js";

const router = express.Router();

router.post("/",authmiddleware,adminMiddleware, createUser);
router.get("/", getUsers);
router.get("/profile", authmiddleware, (req, res) => {
  res.json({
    message: "You are authenticated",
    userId: req.user,
  });
});
router.get("/:id", getUser);
router.put("/:id", authmiddleware, updateUser);
router.delete("/:id", authmiddleware, deleteUser);
router.post("/login", loginUser);
export default router;
