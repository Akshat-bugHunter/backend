import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import router from "./routes/userRoutes.js";
import { errorMiddleware } from "./middleware/errorMiddleware.js";
dotenv.config();
const app = express();

app.use(express.json());
connectDB();
app.use("/api/users", router);

const PORT = process.env.PORT;
app.get("/", (req, res) => {
  res.json({
    message: "Backend is working",
  });
});
app.use(errorMiddleware);
app.listen(PORT, () => {
  console.log("Server running on port 5000");
});
