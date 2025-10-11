import { FastifyInstance } from "fastify";
import { z } from "zod";
import { airdropIfNeeded } from "../../solana/signer";
import { createMintOnSolana, createATAIfMissing, mintTo } from "../../solana/token";
import { PublicKey } from "@solana/web3.js";
import { verifyApiKey } from "../../middlewares/apikey";

export async function solanaRoutes(app: FastifyInstance) {
    app.addHook("preHandler", verifyApiKey);

    app.post("/v1/solana/mints", async (req, reply) => {
        const Body = z.object({
            decimals: z.number().int().min(0).max(9).default(9),
            recipient: z.string().min(32),
            amount: z.string().regex(/^\d+$/).default("1000000000"),
            metadata: z.object({
                name: z.string().min(1),
                symbol: z.string().regex(/^[A-Z0-9]{2,10}$/),
                uri: z.string().url()
            }).optional()
        });

        const parsed = Body.safeParse(req.body);
        if (!parsed.success) {
            return reply.status(400).send({ error: "Invalid body", details: parsed.error.flatten() });
        }

        try {

            await airdropIfNeeded();

            // 2) Create mint
            const { mint } = await createMintOnSolana({ decimals: parsed.data.decimals });

            // 3) Ensure recipient ATA
            const owner = new PublicKey(parsed.data.recipient);
            const ata = await createATAIfMissing(owner, mint);

            // 4) Mint tokens
            const amount = BigInt(parsed.data.amount);
            const sigMint = await mintTo({ mint, destination: ata, amount });

            const resp = {
                mint: mint.toBase58(),
                ata: ata.toBase58(),
                txSigMint: sigMint,
            }

            req.log.info({ resp }, "responding");
            return reply.status(201).send(resp);

        } catch (err: any) {
            req.log.error({ err }, "solana mint route failed");
            return reply.status(500).send({ error: "Internal Server Error", detail: err?.message || String(err) });
        }
    });
}