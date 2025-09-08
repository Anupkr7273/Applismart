// backend/src/config/gemini.js
import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

if (!process.env.GEMINI_API_KEY) {
  throw new Error("❌ GEMINI_API_KEY not found in .env file");
}

export const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
