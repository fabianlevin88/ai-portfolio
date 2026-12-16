import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic(); // reads ANTHROPIC_API_KEY from the environment
const text = process.argv.slice(2).join(" ");

const response = await client.messages.create({
    model: "claude-sonnet-5-5",
    max_tokens: 1500,
    messages: [{ role: "user", content: `Summarize in 3 lines:\n\n${text}` }],
});

// A response can contain several blocks (e.g. "thinking" and "text"), so collect every text block.
const summaryText = response.content
    .filter((block) => block.type === "text")
    .map((block) => block.text)
    .join("\n");

console.log(summaryText || "(no text returned)");
console.log("\nBlock types:", response.content.map((block) => block.type));
console.log("Stop reason:", response.stop_reason);
