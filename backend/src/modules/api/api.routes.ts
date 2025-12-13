import { FastifyInstance } from "fastify";
import { verifyUserApiKey } from "../../middlewares/apikey";
import Transaction from "../transaction/transaction.model";
import { findCompanyByApiKey } from "../company/company.service";

export async function apiRoutes(app: FastifyInstance) {
    app.addHook("preHandler", verifyUserApiKey);

    app.post("/v1/transaction", async (req, reply) => {
        // Implementation for creating a transaction
        const apiKey = req.headers["x-api-key"];
        const body : any = req.body;

        if (!apiKey || typeof apiKey !== "string") {
            return reply.status(401).send({ error: "Missing x-api-key" });
        }

        const company = await findCompanyByApiKey(apiKey);

        if (!company) {
            return reply.status(401).send({ error: "Invalid API key" });
        }

        const signature = 'DUMMY_SIGNATURE';
        const idempotencyKey = `DUMMY_IDEMPOTENCY_${Date.now()}`

        const transaction = await Transaction.create({ 
            CompanyId: company._id,
            CoinId: body.CoinId,
            userWallet: body.userWallet,
            amount: body.amount,
            signature: signature,
            idempotencyKey: idempotencyKey
        });

        return reply.send({
            id: transaction._id,
            userWallet: transaction.userWallet,
            amount: transaction.amount,
            signature: transaction.signature,
            idempotencyKey: transaction.idempotencyKey,
            status: "Completed",
            createdAt: transaction.createdAt,
            updatedAt: transaction.updatedAt
        });
    });

    app.get("/v1/transaction", async (req, reply) => {
        // Implementation for listing transactions
        const apiKey = req.headers["x-api-key"];

        if (!apiKey || typeof apiKey !== "string") {
            return reply.status(401).send({ error: "Missing x-api-key" });
        }

        const company = await findCompanyByApiKey(apiKey);

        if (!company) {
            return reply.status(401).send({ error: "Invalid API key" });
        }

        const transactions = await Transaction.find({ CompanyId: company._id });

        return reply.send(transactions);
    });

    app.get("/v1/transaction/:id", async (req, reply) => {
        // Implementation for retrieving a specific transaction
        const { id } = req.params as { id: string };
        const apiKey = req.headers["x-api-key"];

        if (!apiKey || typeof apiKey !== "string") {
            return reply.status(401).send({ error: "Missing x-api-key" });
        }
        const company = await findCompanyByApiKey(apiKey);

        if (!company) {
            return reply.status(401).send({ error: "Invalid API key" });
        }
        const transaction = await Transaction.findOne({ _id: id, CompanyId: company._id });

        if (!transaction) {
            return reply.status(404).send({ error: "Transaction not found" });
        }
        return reply.send(transaction);
    });
}