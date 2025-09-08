import express from "express";
import Interview from "../models/Interview.js";
import { generateQuestions, evaluateAnswer } from "../utils/aiService.js";
import { upload } from "../middleware/upload.js";
import { uploadAudioController } from "../controllers/interviewController.js";

const router = express.Router();

/**
 * Start a new interview
 */
router.post("/start", async (req, res) => {
  try {
    const { userId, jobDescription, role, questions } = req.body;

    const newInterview = new Interview({
      userId,
      jobDescription,
      role,
      questions,
      evaluations: [], // empty initially
    });

    await newInterview.save();
    res.status(201).json(newInterview);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/**
 * Save user answer (with audio + transcript)
 */
router.post("/:id/answer", async (req, res) => {
  try {
    const { id } = req.params;
    const { question, audioUrl, transcript, answerText } = req.body;

    const interview = await Interview.findById(id);
    if (!interview) return res.status(404).json({ error: "Interview not found" });

    // create evaluation entry
    const evaluation = {
      question,
      audioUrl,              // stored temporarily
      isAudioStored: true,   // default = true
      transcript,            // permanent
      answerText,
    };

    interview.evaluations.push(evaluation);
    await interview.save();

    res.json(interview);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/**
 * Complete the interview (cleanup audios)
 */
router.post("/:id/complete", async (req, res) => {
  try {
    const { id } = req.params;
    const interview = await Interview.findById(id);
    if (!interview) return res.status(404).json({ error: "Interview not found" });

    // loop through evaluations and clear audio URLs
    interview.evaluations.forEach(evalItem => {
      evalItem.audioUrl = "";      // remove the audio link
      evalItem.isAudioStored = false; 
    });

    interview.status = "completed";
    await interview.save();

    res.json({ message: "Interview completed. Audio removed.", interview });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Generate questions from JD
router.post("/generate-questions", async (req, res) => {
  try {
    const { jobDescription } = req.body;
    const questionsText = await generateQuestions(jobDescription);
    const questions = questionsText.split("\n").filter(q => q.trim() !== "");
    res.json({ questions });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Evaluate answer with AI
router.post("/:id/evaluate", async (req, res) => {
  try {
    const { id } = req.params;
    const { question, transcript } = req.body;

    const evaluationText = await evaluateAnswer(question, transcript);

    let evaluationObj;
    try {
      evaluationObj = JSON.parse(evaluationText);
    } catch (e) {
      // fallback in case AI returns extra text
      evaluationObj = { raw: evaluationText };
    }

    res.json({ evaluation: evaluationObj });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/:id/upload-audio", upload.single("audioFile"), uploadAudioController);

export default router;
