import dotenv from 'dotenv'
dotenv.config();
import express from 'express'
import cors from 'cors'
import {getGeminiResponse} from './services/gemini.js';


const app = express();
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://rohit62033.github.io",
      "https://rohit62033.github.io/gemini-clone",
      "https://rohit62033.github.io/gemini-clone/",
    ],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);
app.use(express.json());

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})



app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body;

    const reply = await getGeminiResponse(message);

    res.json({ reply });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Gemini request failed" });
  }
});