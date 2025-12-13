import { FastifyInstance } from "fastify";
import { z } from "zod";
import { verifyApiKey } from "../../middlewares/apikey";
import { transferNow, mintNow } from "./transaction.service";

// Transaction Routes
export async function awardRoutes(app: FastifyInstance) {
  app.addHook("preHandler", verifyApiKey);

  // Transfer Tokens Endpoint
  app.post("/v1/transactions/transfer", async (req, reply) => {

    const Body = z.object({
      coinId: z.string(),
      companyId: z.string(),
      amount: z.string(),
      userWallet: z.string(),
      idempotencyKey: z.string().min(10).max(100),
    });

    const parsed = Body.safeParse(req.body);
    if (!parsed.success) {
      return reply.status(400).send({ error: "Invalid body", details: parsed.error.flatten() });
    }

    const res = await transferNow(parsed.data);
    return reply.status(200).send(res);
  });
}