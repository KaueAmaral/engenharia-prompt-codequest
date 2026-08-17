const { GoogleGenAI } = require("@google/genai");

async function main() {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY não foi definida.");
  }

  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
  });

  const response = await ai.models.generateContent({
    model: "gemini-3.6-flash",
    contents: "Responda apenas: teste funcionando.",
  });

  console.log("===== RESPOSTA =====");
  console.log(response.text);

  console.log("\n===== USAGE METADATA =====");
  console.log(response.usageMetadata);
}

main().catch((error) => {
  console.error("\n===== ERRO =====");
  console.error(error.message);
  process.exit(1);
});