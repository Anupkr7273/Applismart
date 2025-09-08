import fetch from "node-fetch";
import dotenv from "dotenv";

dotenv.config();
console.log("Gemini API Key:", process.env.GEMINI_API_KEY);

const GEMINI_API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent";
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

/**
 * Generate interview questions from a job description
 */
export async function generateQuestions(jobDescription) {
  const prompt = `
  Generate 10 interview questions based on the following Job Description:
  ${jobDescription}

  Only return the questions in numbered list format.
  `;

  const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }]
    })
  });

  const data = await response.json();
  console.log("Gemini API Response:", JSON.stringify(data, null, 2));
  return data.candidates?.[0]?.content?.parts?.[0]?.text || "";
}

/**
 * Evaluate candidate answer
 */
export async function evaluateAnswer(question, transcript) {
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
    "rating": number (0–10)
  }
  `;

  const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }]
    })
  });

  const data = await response.json();
  return data.candidates?.[0]?.content?.parts?.[0]?.text || "";
}
