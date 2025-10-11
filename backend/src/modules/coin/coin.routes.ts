import { FastifyInstance } from "fastify";
import { z } from "zod";
import { verifyApiKey } from "../../middlewares/apikey";
import Coin from "./coin.model";
import { Types } from "mongoose";
import { mintNow } from "../transaction/transaction.service";

export async function coinRoutes(app: FastifyInstance) {
    app.addHook("preHandler", verifyApiKey);

    app.get("/v1/coins", async (req, reply) => {
        const companyId = new Types.ObjectId(req.company!.id);
        const list = await Coin.find({ companyId: companyId }).lean();
        return reply.send(list);
    });

    app.post("/v1/coins", async (req, reply) => {
        const Body = z.object({
            name: z.string().min(2).max(32),
            symbol: z.string().regex(/^[A-Z0-9]{2,10}$/),
            decimals: z.number().int().min(0).max(18).default(9),

            initialSupply: z.string().default("0"),
            maxSupply: z.string().nullable().optional(),
            metadataUri: z.string().url().nullable().optional(),

            network: z.enum(["devnet", "mainnet-beta"]).default("devnet"),
        });

        const parsed = Body.safeParse(req.body);
        if (!parsed.success) {
            return reply.status(400).send({ error: "Invalid body", details: parsed.error.flatten() });
        }

        try {
            const companyId = new Types.ObjectId(req.company!.id);
            const coin = await Coin.create({
                companyId,
                ...parsed.data,
                currentSupply: parsed.data.initialSupply ?? "0",
                status: "draft",
            });

            return reply.status(201).send({
                id: coin._id,
                name: coin.name,
                symbol: coin.symbol,
                network: coin.network,
                decimals: coin.decimals,
                status: coin.status,
            });
        } catch (err: any) {
            if (err?.name === "MongoServerError" && err?.code === 11000) {
                return reply.status(409).send({ error: "Duplicate coin symbol for this company" });
            }
            if (err?.name === "ValidationError" || err?.name === "CastError") {
                return reply.status(400).send({ error: err.message });
            }
            req.log.error({ err }, "Failed to create coin");
            return reply.status(500).send({ error: "Internal Server Error" });
        }
    });

    app.post("/v1/coins/mint", async (req, reply) => {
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

        const res = await mintNow(parsed.data);
        return reply.status(200).send(res);
    });
}