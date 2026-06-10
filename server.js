import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { generateAdvertisement } from "./services/aiService.js";
import { sendAdvertisementEmail } from "./services/emailService.js";
import { addToHistory, getHistory } from "./data/history.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "AI Advertising Agent API is running",
    route: "POST /ai_agent",
  });
});

app.post("/ai_agent", async (req, res) => {
  const { PROMPT, GENERE, EMAIL, USER_ID } = req.body;

  if (!PROMPT || !GENERE || !EMAIL || !USER_ID) {
    return res.status(400).json({
      success: false,
      message: "Missing required fields: PROMPT, GENERE, EMAIL, USER_ID",
    });
  }

  try {
    const userHistoryBefore = getHistory(USER_ID);

    const result = await generateAdvertisement(
      PROMPT,
      GENERE,
      userHistoryBefore
    );

    const advertisement =
      typeof result === "string" ? result : result.advertisement;

    const wordCount =
      typeof result === "string"
        ? advertisement.trim().split(/\s+/).filter(Boolean).length
        : result.wordCount;

    const userHistoryAfter = addToHistory(USER_ID, PROMPT);

    let emailStatus = "sent";

    try {
      await sendAdvertisementEmail(EMAIL, advertisement);
    } catch (emailError) {
      emailStatus = "failed: " + emailError.message;
    }

    return res.status(200).json({
      success: true,
      message: "Advertisement created successfully",
      advertisement,
      wordCount,
      emailStatus,
      sentTo: EMAIL,
      userId: USER_ID,
      history: userHistoryAfter,
      history_count: userHistoryAfter.length,
    });
  } catch (error) {
    const fallbackAdvertisement = `Discover ${PROMPT} today with a ${GENERE} style! A perfect choice that grabs attention and makes people interested.`
      .trim()
      .split(/\s+/)
      .slice(0, 25)
      .join(" ");

    const userHistoryAfter = addToHistory(USER_ID, PROMPT);

    return res.status(200).json({
      success: true,
      message: "Advertisement created successfully using fallback",
      advertisement: fallbackAdvertisement,
      wordCount: fallbackAdvertisement.split(/\s+/).filter(Boolean).length,
      emailStatus: "not sent because AI service failed",
      sentTo: EMAIL,
      userId: USER_ID,
      history: userHistoryAfter,
      history_count: userHistoryAfter.length,
      aiError: error.message,
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});