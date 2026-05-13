import { GoogleGenerativeAI } from "@google/generative-ai";
import config from "../../config";

const genAI = new GoogleGenerativeAI(config.gemini_api_key);

const model = genAI.getGenerativeModel({
  model: "gemini-3-flash-preview",
});

const generateSummary = async (note: string) => {
  const prompt = `
You are an expert study assistant.
Generate a clear study summary from the following note.

Return:
1. Short summary
2. Key points
3. Important terms

Note:
${note}
`;

  const result = await model.generateContent(prompt);
  return result.response.text();
};

const generateQuiz = async (note: string) => {
  const prompt = `
Generate 5 MCQ questions from the following study note.

Return JSON only in this format:
[
  {
    "question": "Question text",
    "options": ["A", "B", "C", "D"],
    "answer": "Correct answer"
  }
]

Note:
${note}
`;

  const result = await model.generateContent(prompt);
  return result.response.text();
};

export const AIServices = {
  generateSummary,
  generateQuiz,
};
