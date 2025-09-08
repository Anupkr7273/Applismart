// backend/src/models/Interview.js
import mongoose from "mongoose";

const EvaluationSchema = new mongoose.Schema({
  question: { type: String, required: true },
  answerText: { type: String, default: "" },
  audioUrl: { type: String, default: "" },   // path or cloud URL
  isAudioStored: { type: Boolean, default: true }, 
  transcript: { type: String, default: "" },
  technical: { type: String, default: "" },
  clarity: { type: String, default: "" },
  technique: { type: String, default: "" },
  improvement: { type: String, default: "" },
  rating: { type: Number, default: null },
  followUpAsked: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

const InterviewSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  jobDescription: { type: String, required: true },
  role: { type: String, default: "" },
  questions: [{ type: String }],            // list of questions
  evaluations: [EvaluationSchema],          // filled as user answers
  currentIndex: { type: Number, default: 0 },
  finalScore: { type: Number, default: null },
  status: { type: String, enum: ["ongoing","completed"], default: "ongoing" },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.models.Interview || mongoose.model("Interview", InterviewSchema);
