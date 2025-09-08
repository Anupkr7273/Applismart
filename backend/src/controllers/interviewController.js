// backend/src/controllers/interviewController.js
import path from "path";
import Interview from "../models/Interview.js";
import { genAI } from "../config/gemini.js"; // Gemini AI setup

// helper to safely extract JSON
function extractJSON(text) {
  const firstBrace = text.indexOf("{");
  const lastBrace = text.lastIndexOf("}");
  if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
    const jsonStr = text.substring(firstBrace, lastBrace + 1);
    try {
      return JSON.parse(jsonStr);
    } catch {
      return null;
    }
  }
  return null;
}

// ---------------- Start Interview ----------------
export const startInterview = async (req, res) => {
  try {
    const { userId, jobDescription, role } = req.body;
    if (!userId || !jobDescription) {
      return res.status(400).json({ error: "userId and jobDescription required" });
    }

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const prompt = `
      Generate 10 interview questions tailored to this JD.
      Output ONLY valid JSON:
      { "questions": ["q1","q2",...,"q10"] }

      JD: ${jobDescription}
    `;

    const generation = await model.generateContent(prompt);
    let raw = generation.response.text();
    raw = raw.replace(/```json|```/g, "").trim();

    let parsed = extractJSON(raw);
    let questions = parsed?.questions?.map(q => q.trim()) || [];

    if (questions.length === 0) {
      questions = [
        "Tell me about yourself.",
        "Why are you interested in this role?",
        "Explain a core skill mentioned in the JD."
      ];
    }

    const evaluations = questions.map(q => ({
      question: q,
      answerText: "",
      audioUrl: "",
      isAudioStored: false,
      transcript: "",
      technical: "",
      clarity: "",
      technique: "",
      improvement: "",
      rating: null,
      followUpAsked: false
    }));

    const interview = await Interview.create({
      userId,
      jobDescription,
      role,
      questions,
      evaluations,
      currentIndex: 0
    });

    res.json({
      interviewId: interview._id,
      question: interview.questions[0] || null,
      totalQuestions: interview.questions.length
    });
  } catch (err) {
    console.error("startInterview error:", err);
    res.status(500).json({ error: "Failed to start interview" });
  }
};

// ---------------- Upload Audio ----------------
export const uploadAudioController = async (req, res) => {
  try {
    const { id } = req.params; // Interview ID
    const { question } = req.body; // which question this audio belongs to
    const interview = await Interview.findById(id);
    if (!interview) return res.status(404).json({ error: "Interview not found" });
    if (!req.file) return res.status(400).json({ error: "No audio file uploaded" });
    if (!question) return res.status(400).json({ error: "Question required to attach audio" });

    const audioUrl = `/uploads/${req.file.filename}`; // local path (or cloud URL later)

    // Find the evaluation object for this question
    const evalObj = interview.evaluations.find(e => e.question === question);
    if (!evalObj) return res.status(404).json({ error: "Question evaluation not found" });

    evalObj.audioUrl = audioUrl;
    evalObj.isAudioStored = true;

    await interview.save();

    res.json({ message: "Audio uploaded successfully", audioUrl });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ---------------- Evaluate Answer ----------------
export const evaluateAnswerController = async (req, res) => {
  try {
    const { id } = req.params;
    const { question, transcript } = req.body;

    if (!question || !transcript) {
      return res.status(400).json({ error: "Question and transcript required" });
    }

    const interview = await Interview.findById(id);
    if (!interview) return res.status(404).json({ error: "Interview not found" });

    const evalObj = interview.evaluations.find(e => e.question === question);
    if (!evalObj) return res.status(404).json({ error: "Question evaluation not found" });

    // Call Gemini AI for evaluation
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const prompt = `
      You are an interview evaluator.
      Question: ${question}
      Candidate's Answer: ${transcript}

      Give feedback in JSON format:
      {
        "technical": "comment on technical knowledge",
        "clarity": "comment on clarity & speaking style",
        "technique": "comment on answering technique",
        "improvement": "how can this answer be improved",
        "rating": number (0-10)
      }
    `;

    const generation = await model.generateContent(prompt);
    let raw = generation.response.text();
    raw = raw.replace(/```json|```/g, "").trim();
    const aiEval = extractJSON(raw) || {};

    // Update evaluation object
    evalObj.technical = aiEval.technical || "";
    evalObj.clarity = aiEval.clarity || "";
    evalObj.technique = aiEval.technique || "";
    evalObj.improvement = aiEval.improvement || "";
    evalObj.rating = aiEval.rating ?? null;

    await interview.save();

    res.json({ evaluation: evalObj });
  } catch (err) {
    console.error("evaluateAnswer error:", err);
    res.status(500).json({ error: "Failed to evaluate answer" });
  }
};
