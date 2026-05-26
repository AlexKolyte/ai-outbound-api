import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});
console.log("emailGenerator loaded");

export async function generateEmail(input: {
  name: string;
  role: string;
  company: string;
  context: string;
  goal: string;
}) {
  const prompt = `
Write a short outbound email:

Name: ${input.name}
Role: ${input.role}
Company: ${input.company}
Context: ${input.context}
Goal: ${input.goal}

Rules:
- under 120 words
- natural tone
`;

  const res = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
  });

  const text = res.choices?.[0]?.message?.content;

  if (!text) throw new Error("No response from OpenAI");

  return text;
}