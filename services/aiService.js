import { GoogleGenerativeAI } from "@google/generative-ai";

function countWords(text) {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function limitTo25Words(text) {
  return text.trim().split(/\s+/).filter(Boolean).slice(0, 25).join(" ");
}

export async function generateAdvertisement(prompt, genere, history = []) {
  let advertisement = "";

  try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

    const model = genAI.getGenerativeModel({
      model: "gemini-2.0-flash",
    });

    const historyText = history
      .map((item, index) => `${index + 1}. ${item.prompt || item}`)
      .join("\n");

    const aiPrompt = `
Create a short advertisement.
Product/service: ${prompt}
Style: ${genere}
Previous prompts: ${historyText || "No previous prompts"}

Rules:
- Maximum 25 words
- Return only the advertisement text
`;

    const result = await model.generateContent(aiPrompt);
    advertisement = result.response.text();
  } catch (error) {
    advertisement = `Discover ${prompt} today with a ${genere} style! A perfect choice that grabs attention and makes people interested.`;
  }

  advertisement = limitTo25Words(advertisement);

  return {
    advertisement,
    wordCount: countWords(advertisement)
  };
}