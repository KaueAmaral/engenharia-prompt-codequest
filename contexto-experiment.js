const fs = require("fs");
const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

const contextoCompleto = fs.readFileSync(
  "./contexto/contexto-completo.txt",
  "utf8"
);

const contextoRelevante = fs.readFileSync(
  "./contexto/contexto-relevante.txt",
  "utf8"
);

async function executar(nome, contexto) {
  console.log(`\nEnviando ${nome}...`);

  const prompt = `
${contexto}

Tarefa:
Implemente uma tela de Dashboard para o CodeQuest.

Explique quais componentes React seriam necessários e forneça uma implementação completa da tela utilizando React, TypeScript e Tailwind CSS.
`;

  const response = await ai.models.generateContent({
    model: "gemini-3.6-flash",
    contents: prompt
  });

  const usage = response.usageMetadata;

  const resultado = {
    inputTokens: usage.promptTokenCount,
    outputTokens: usage.candidatesTokenCount,
    thinkingTokens: usage.thoughtsTokenCount || 0,
    totalTokens: usage.totalTokenCount,
    serviceTier: usage.serviceTier
  };

  console.log(`${nome} concluído.`);
  console.log(resultado);

  return resultado;
}

async function main() {
  console.log("===== EXPERIMENTO DE CURADORIA DE CONTEXTO =====");

  console.log("\nTamanho dos contextos:");
  console.log(`Contexto completo: ${contextoCompleto.length} caracteres`);
  console.log(`Contexto relevante: ${contextoRelevante.length} caracteres`);

  const completo = await executar(
    "Contexto completo",
    contextoCompleto
  );

  const relevante = await executar(
    "Contexto relevante",
    contextoRelevante
  );

  const resultados = {
    contextoCompleto: completo,
    contextoRelevante: relevante
  };

  fs.writeFileSync(
    "./resultados-contexto.json",
    JSON.stringify(resultados, null, 2)
  );

  console.log("\n===== COMPARAÇÃO =====");

  console.table([
    {
      Técnica: "Contexto completo",
      "Input tokens": completo.inputTokens,
      "Output tokens": completo.outputTokens,
      "Thinking tokens": completo.thinkingTokens,
      "Total tokens": completo.totalTokens
    },
    {
      Técnica: "Contexto relevante",
      "Input tokens": relevante.inputTokens,
      "Output tokens": relevante.outputTokens,
      "Thinking tokens": relevante.thinkingTokens,
      "Total tokens": relevante.totalTokens
    }
  ]);

  console.log("\nResultados salvos em resultados-contexto.json");
}

main().catch((error) => {
  console.error("\n===== ERRO =====");
  console.error(error);
});