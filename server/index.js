import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const API_KEY = process.env.GEMINI_API_KEY;

if (!API_KEY) {
  console.error("❌ No API key found. Please check your .env file.");
  process.exit(1);
}

const genAI = new GoogleGenerativeAI(API_KEY);

// ✅ Test route
app.get("/", (req, res) => {
  res.send("✅ Gemini 2.5 server is running correctly!");
});

// ✅ Chat route
app.post("/chat", async (req, res) => {
  try {
    const userMessage = req.body.message || "Hello!";
    console.log("📩 Received:", userMessage);

    // Using the working model
    const model = genAI.getGenerativeModel({ model: "models/gemini-2.5-flash" });

    const result = await model.generateContent(userMessage);
    const text = result.response.text();

    console.log("🤖 Reply:", text);
    res.json({ reply: text });
  } catch (error) {
    console.error("❌ Gemini API Error:", error);
    res.status(500).json({
      reply: "Sorry, I’m having trouble connecting right now 😔",
    });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
