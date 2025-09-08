// backend/src/index.js
import express from "express";
import cors from "cors"
import path from "path"
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import interviewRoutes from "./routes/interviewRoutes.js";

dotenv.config();
connectDB();

const app = express();
app.use(cors())
app.use(express.json());

// Routes
app.use("/api/interview", interviewRoutes);
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
