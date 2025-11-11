import { FastifyInstance } from "fastify";
import { z } from "zod";
import { verifyApiKey } from "../../middlewares/apikey";
import Coin from "./coin.model";
import { Types } from "mongoose";
import { mintNow } from "../transaction/transaction.service";
import ca from "zod/v4/locales/ca.js";
import { getPlatformPublicKey } from "../../solana/signer";
import { PublicKey } from "@solana/web3.js";
import { setMintAuthority } from "../../solana/token";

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
                authorities: {
                    mint: getPlatformPublicKey().toBase58(),
                    freeze: getPlatformPublicKey().toBase58(),
                },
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

    app.post("/v1/coins/transfer-ownership", async (req, reply) => {
        const Body = z.object({
            coinId: z.string(),
            newMintAuthority: z.string().nullable().optional(),
        });

        const parsed = Body.safeParse(req.body);
        if (!parsed.success) {
            return reply.status(400).send({ error: "Invalid body", details: parsed.error.flatten() });
        }

        const { coinId, newMintAuthority } = parsed.data;

        try {
            const coin = await Coin.findById(coinId);

            if (!coin) {
                return reply.status(404).send({ error: "Coin not found" });
            }

            const platformPK = getPlatformPublicKey().toBase58();

            if (coin.authorities.mint && coin.authorities.mint !== platformPK) {
                return reply.status(400).send({ error: "Cannot transfer ownership of a coin with a custom mint authority" });
            }

            const mint = new PublicKey(coin.mintAddress!);
            const txSignature : {mintAuthority?: string; freezeAuthority?: string} = {};

            if (newMintAuthority){
                const newMintAuthPK = new PublicKey(newMintAuthority);

                const sig = await setMintAuthority({
                    mint,
                    newAuthority: newMintAuthPK,
                    type: "MintTokens",
                });

                txSignature["mintAuthority"] = sig;
            }

            await Coin.findByIdAndUpdate(coinId, {
                authorities: {
                    mint: txSignature.mintAuthority,
                    freeze: coin.authorities.freeze,
                },
            });

            return reply.status(200).send({ message: "Ownership transferred", transactionSignatures: txSignature });
        } catch (err: any) {
            req.log.error({ err }, "Failed to transfer coin ownership");
            return reply.status(500).send({ error: "Internal Server Error" });
        }
    });
}