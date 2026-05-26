import Fastify from "fastify";
import "dotenv/config";
import { generateEmail } from "./services/emailGenerator";
const app = Fastify();

app.post("/outreach/send", async (req) => {
  const body = req.body as any;

  const emailText = await generateEmail(body);

  return {
    success: true,
    email: {
      subject: `Quick idea for ${body.company}`,
      body: emailText,
    },
  };
});
app.listen({ port: 3000 }, () => {
  console.log("Server running on http://localhost:3000");
});