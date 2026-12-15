import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic(); // lee ANTHROPIC_API_KEY
const text = process.argv.slice(2).join(" ");

const response = await client.messages.create({
    model: "claude-sonnet-5-5",
    max_tokens: 1500,
    messages: [{ role: "user", content: `Resumí en 3 líneas:\n\n${text}` }],
});

const summarize = response.content
    .filter((b) => b.type === "text")
    .map((b) => b.text)
    .join("\n");

console.log(summarize || "(sin texto)");
console.log("\nTipos de bloque:", response.content.map((b) => b.type));
console.log("Motivo de fin:", response.stop_reason);