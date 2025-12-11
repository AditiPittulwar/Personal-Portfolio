import { GoogleGenAI } from "@google/genai";

const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function askAI(req, res) {
  try {
    const question = req.body.question;

    const response = await genAI.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `
      You are a friendly MERN developer guide.
      Keep the answer short.
      Question: ${question}
      `
    });

    res.json({ answer: response.text() });
  } catch (err) {
    console.log("Error calling Gemini", err);
    res.status(500).json({ error: "AI error" });
  }
}
