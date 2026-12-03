const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "..", ".env") });

const { GoogleGenAI } = require("@google/genai");

function getClient() {
  const apiKey = process.env.GEMINI_API || process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("Missing GEMINI_API or GEMINI_API_KEY in environment.");
  }
  return new GoogleGenAI({ apiKey });
}

async function summarizeTask(task) {
  if (!task || !String(task).trim()) {
    throw new Error("Task text is required.");
  }

  const ai = getClient();
  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: `Summarize this task in 2 sentences: ${task}`
  });

  return response.text;
}

if (require.main === module) {
  const taskArg =
    process.argv.slice(2).join(" ") ||
    "Build a MERN authentication app with bcrypt password hashing, JWT cookies, and role-based access.";

  summarizeTask(taskArg)
    .then((summary) => {
      console.log(summary);
    })
    .catch((error) => {
      console.error("Gemini error:", error.message);
      process.exit(1);
    });
}

module.exports = { summarizeTask };
