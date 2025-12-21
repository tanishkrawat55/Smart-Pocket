import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function listModels() {
  try {
    const result = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models?key=" + process.env.GEMINI_API_KEY
    );
    const data = await result.json();
    console.log("✅ Available models:\n");
    data.models.forEach((m) => console.log(m.name));
  } catch (err) {
    console.error("❌ Error listing models:", err);
  }
}

listModels();
