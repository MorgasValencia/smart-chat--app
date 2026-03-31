const express = require("express");
const dotenv = require("dotenv");
const Anthropic = require("@anthropic-ai/sdk");

dotenv.config();

const app = express();
app.use(express.json());
app.use(express.static("public"));

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

app.post("/chat", async (req, res) => {
  try {
    console.log("Message received:", req.body);
    const userMessage = req.body.message;

    const message = await client.messages.create({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 1024,
      messages: [{ role: "user", content: userMessage }],
    });

    const reply = message.content[0].text;
    console.log("Reply:", reply);
    res.json({ reply });
  } catch (error) {
    console.error("Error:", error.message);
    res.status(500).json({ reply: "Something went wrong: " + error.message });
  }
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
