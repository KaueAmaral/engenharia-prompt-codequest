const fs = require("fs");
const { GoogleGenAI } = require("@google/genai");

const MODEL = "gemini-3.6-flash";

async function main() {
  console.log("===== EXPERIMENTO ZERO-SHOT vs FEW-SHOT =====");

  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY não foi definida.");
  }

  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
  });

  const zeroShot = fs.readFileSync("zero-shot.txt", "utf8");
  const fewShot = fs.readFileSync("few-shot.txt", "utf8");

  console.log("\nArquivos carregados:");
  console.log(`Zero-shot: ${zeroShot.length} caracteres`);
  console.log(`Few-shot: ${fewShot.length} caracteres`);

  console.log("\nEnviando Zero-shot...");

  const zeroResponse = await ai.models.generateContent({
    model: MODEL,
    contents: zeroShot,
  });

  console.log("Zero-shot concluído.");

  console.log("\nEnviando Few-shot...");

  const fewResponse = await ai.models.generateContent({
    model: MODEL,
    contents: fewShot,
  });

  console.log("Few-shot concluído.");

  const zeroUsage = zeroResponse.usageMetadata || {};
  const fewUsage = fewResponse.usageMetadata || {};

  const results = {
    model: MODEL,
    zeroShot: {
      inputTokens: zeroUsage.promptTokenCount ?? null,
      outputTokens: zeroUsage.candidatesTokenCount ?? null,
      thinkingTokens: zeroUsage.thoughtsTokenCount ?? null,
      totalTokens: zeroUsage.totalTokenCount ?? null,
      serviceTier: zeroUsage.serviceTier ?? null,
    },
    fewShot: {
      inputTokens: fewUsage.promptTokenCount ?? null,
      outputTokens: fewUsage.candidatesTokenCount ?? null,
      thinkingTokens: fewUsage.thoughtsTokenCount ?? null,
      totalTokens: fewUsage.totalTokenCount ?? null,
      serviceTier: fewUsage.serviceTier ?? null,
    },
  };

  console.log("\n===== ZERO-SHOT =====");
  console.dir(results.zeroShot, { depth: null });

  console.log("\n===== FEW-SHOT =====");
  console.dir(results.fewShot, { depth: null });

  console.log("\n===== COMPARAÇÃO =====");

  console.table([
    {
      Técnica: "Zero-shot",
      "Input tokens": results.zeroShot.inputTokens,
      "Output tokens": results.zeroShot.outputTokens,
      "Thinking tokens": results.zeroShot.thinkingTokens,
      "Total tokens": results.zeroShot.totalTokens,
    },
    {
      Técnica: "Few-shot",
      "Input tokens": results.fewShot.inputTokens,
      "Output tokens": results.fewShot.outputTokens,
      "Thinking tokens": results.fewShot.thinkingTokens,
      "Total tokens": results.fewShot.totalTokens,
    },
  ]);

  fs.writeFileSync(
    "resultados.json",
    JSON.stringify(results, null, 2)
  );

  console.log("\nResultados salvos em resultados.json");
}

main().catch((error) => {
  console.error("\n===== ERRO =====");
  console.error(error);
});