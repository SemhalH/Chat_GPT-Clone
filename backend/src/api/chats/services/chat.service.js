import db from "../../../../db/db.config.js";
import { GoogleGenAI } from "@google/genai";

const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-3.5-flash";

const geminiClient = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// Get recent conversation messages
export const getRecentConversationRows = async (limit = 5) => {
  const normalizedLimit = Number.parseInt(limit, 10);

  const safeLimit =
    Number.isNaN(normalizedLimit) || normalizedLimit <= 0
      ? 20
      : normalizedLimit;

  const result = await db.query(
    `SELECT id, role, content, created_at
     FROM conversations
     ORDER BY id DESC
     LIMIT $1`,
    [safeLimit],
  );

  return result.rows.reverse();
};

// Generate an assistant response using Gemini
const generateAssistantAnswer = async ({ historyRows, question }) => {
  const formattedHistory = historyRows.map((row) => ({
    role: row.role === "assistant" ? "model" : "user",
    parts: [{ text: row.content }],
  }));

  const chats = geminiClient.chats.create({
    model: GEMINI_MODEL,
    config: {
      maxOutputTokens: 1024,
    },
    history: formattedHistory,
  });

  const result = await chats.sendMessage({
    message: question,
  });

  return {
    text: result.text,
    totalTokens: result.usageMetadata?.totalTokenCount ?? 0,
  };
};

// Get a message using its ID
const getMessageById = async (messageID) => {
  const result = await db.query(
    `SELECT id, role, content, token_count, created_at
     FROM conversations
     WHERE id = $1
     LIMIT 1`,
    [messageID],
  );

  const row = result.rows[0];

  if (!row) return null;

  return {
    id: row.id,
    role: row.role,
    content: row.content,
    tokenCount: Number(row.token_count || 0),
    createdAt: row.created_at,
  };
};

// Create a user message and generate an assistant response
export async function createConversationService(question) {
  if (!question?.trim()) {
    const error = new Error("question is required");
    error.status = 400;
    throw error;
  }

  // Get previous conversation history
  const historyRows = await getRecentConversationRows(5);

  // Save the user's message
  const userResult = await db.query(
    `INSERT INTO conversations (content, role)
     VALUES ($1, $2)
     RETURNING id`,
    [question, "user"],
  );

  const userMessageId = userResult.rows[0].id;

  // Generate Gemini response
  const { text, totalTokens } = await generateAssistantAnswer({
    historyRows,
    question,
  });

  // Save the assistant's response
  const assistantResult = await db.query(
    `INSERT INTO conversations (role, content, token_count)
     VALUES ($1, $2, $3)
     RETURNING id`,
    ["assistant", text, totalTokens],
  );

  const assistantMessageId = assistantResult.rows[0].id;

  // Retrieve both saved messages
  const userConversation = await getMessageById(userMessageId);

  const assistantConversation = await getMessageById(assistantMessageId);

  return {
    userConversation,
    assistantConversation,
  };
}
