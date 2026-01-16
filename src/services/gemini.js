import dotenv from 'dotenv';
dotenv.config();
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// helper sleep
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const getGeminiResponse = async (prompt) => {
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

  const maxRetries = 5;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const result = await model.generateContent(prompt);
      return result.response.text();
    } catch (err) {
      const status = err?.status;

      // ✅ Retry ONLY for overload + temporary failures
      const retryable = status === 503 || status === 429;

      if (!retryable || attempt === maxRetries) {
        throw err;
      }

      // exponential backoff: 1s, 2s, 4s, 8s...
      const delay = 1000 * Math.pow(2, attempt - 1);

      console.log(`⚠️ Gemini overloaded. Retry ${attempt}/${maxRetries} after ${delay}ms`);
      await sleep(delay);
    }
  }
};
